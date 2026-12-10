import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatRequest, StreamEvent } from "../../../shared/api/types";
import { generateChatStream } from "../../../shared/api/chatClient";
import type { ChatMessageUi } from "../types";

export type ChatState = ReturnType<typeof useChatStream>;

const STORAGE_KEY = "portfolio_chat_session";

function loadSessionMessages(): ChatMessageUi[] {
    try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        if (!raw) return [];

        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];

        return parsed
            .filter(
                (msg): msg is ChatMessageUi =>
                    Boolean(msg) &&
                    (msg.role === "user" || msg.role === "assistant") &&
                    typeof msg.content === "string"
            )
            .filter((msg) => !(msg.role === "assistant" && msg.content.length === 0));
    } catch (error) {
        console.error(`Message session error: `, error)
        return [];
    }
}

function dropChatResponse(prev: ChatMessageUi[]): ChatMessageUi[] {
    if (prev.length === 0) return prev;
    const last = prev[prev.length - 1];
    if (last.role === "assistant" && last.content.length === 0) {
        return prev.slice(0, -1);
    }
    return prev;
}

export const useChatStream = () => {
    const controllerRef = useRef<AbortController | null>(null)
    const [messages, setMessages] = useState<ChatMessageUi[]>(loadSessionMessages);
    const [isStreaming, setIsStreaming] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Abort an in-flight stream if the hook unmounts
    useEffect(() => {
        return () => {
            controllerRef.current?.abort();
        }
    }, []);

    const stopStream = useCallback(() => {
        controllerRef.current?.abort();
    }, []);

    const clearHistory = useCallback(() => {
        controllerRef.current?.abort();
        setMessages([]);
        setError(null);
    }, []);

    // save the messages to session
    useEffect(() => {
        if (isStreaming) return;
        try {
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
        } catch {
            // Ignore storage errors
        }
    }, [isStreaming, messages]);

    const sendMessage = useCallback(
        async (query: string) => {
            if (controllerRef.current) return;

            const trimmed = query.trim();
            if (!trimmed) return;

            const request: ChatRequest = {
                query: trimmed,
                history: messages
                    .filter((m) => m.content.length > 0)
                    .slice(0, 8)    // send over only the last 8 messages 
                    .map(({ role, content }) => ({ role, content }))
            }

            setError(null);
            const controller = new AbortController();
            controllerRef.current = controller

            setMessages((prev) => [
                ...prev,
                { role: "user", content: trimmed },
                { role: "assistant", content: "" },
            ]);

            const finalizeAssistant = (updater: (last: ChatMessageUi) => ChatMessageUi) => {
                setMessages((prev) => {
                    if (prev.length === 0) return prev;
                    const updated = [...prev];
                    const last = updated[updated.length - 1];
                    if (last.role === "assistant") {
                        updated[updated.length - 1] = updater(last);
                    }
                    return updated;
                });
            };

            let isStreamDone = false;
            try {
                setIsStreaming(true);
                await generateChatStream(
                    {
                        request,
                        signal: controller.signal,
                        onEvent: (event: StreamEvent) => {
                            switch (event.type) {
                                case "delta":
                                    finalizeAssistant((last) => ({
                                        ...last,
                                        content: last.content + event.content,
                                    }));
                                    break;
                                case "done":
                                    finalizeAssistant((last) => ({
                                        ...last,
                                        sources: event.sources,
                                    }));
                                    isStreamDone = true
                                    break;
                                case "error":
                                    throw new Error(event.message);
                            }
                        },
                    },
                );
                if (!isStreamDone) {
                    setMessages((prev) => prev.at(-1)?.role === "assistant" ? prev.slice(0, -1) : prev);
                    throw new Error("Unable to complete chat generation")
                }
            } catch (error) {
                setMessages(dropChatResponse);

                if (error instanceof DOMException && error.name === "AbortError") {
                    return;
                }

                const message =
                    error instanceof Error ? error.message : "Failed to stream response.";
                setError(message);

            } finally {
                if (controllerRef.current === controller) {
                    controllerRef.current = null;
                    setIsStreaming(false);
                }
            }
        }, [messages]);

    const retryLastSend = useCallback(() => {
        const failed = messages.at(-1);
        if (failed?.role !== "user") return;
        setMessages((prev) => prev.slice(0, -1))
        sendMessage(failed.content);
    }, [messages]);

    return {
        messages,
        isStreaming,
        error,
        sendMessage,
        stopStream,
        clearHistory,
        retryLastSend
    }
}