import type { ChatRequest, ChatResponse, ChatStreamProps, StreamEvent } from "./types";

const BASE_URL = "https://my-portfolio-rag-chatbot.fly.dev";

export async function generateChat(
    request: ChatRequest,
    signal?: AbortSignal
): Promise<ChatResponse> {
    const response = await fetch(`${BASE_URL}/api/chat`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(request),
        signal,
    });

    if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        throw new Error(errorBody?.detail ?? `Request failed (${response.status})`);
    }
    return response.json() as Promise<ChatResponse>;
}

export async function generateChatStream({
    request,
    signal,
    onEvent
}: ChatStreamProps): Promise<void> {
    const stream = await fetch(`${BASE_URL}/api/chat/stream`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(request),
        signal,
    });

    if (!stream.ok || !stream.body) {
        // TODO: better error message
        throw new Error(`HTTP error: ${stream.status}`)
    }

    const reader = stream.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    try {
        while (true) {
            const { value, done } = await reader.read();
            if (done) {
                break;
            }

            buffer += decoder.decode(value, { stream: true });
            const chunks = buffer.split("\n\n")
            buffer = chunks.pop() ?? "";
            for (const chunk of chunks) {
                if (!chunk.startsWith("data: ")) continue;
                const event: StreamEvent = JSON.parse(chunk.slice(6)); // 6 = "data: "
                onEvent(event);
            }
        }
    } finally {
        await reader.cancel().catch(() => { });
        reader.releaseLock();
    }
}