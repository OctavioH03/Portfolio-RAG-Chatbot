import { useEffect } from "react";
import { RiDeleteBin6Fill } from "react-icons/ri";
import type { ChatState } from "../hooks/useChatStream";
import { ChatHeader } from "./ChatHeader";
import { Conversation } from "./Conversation";
import { ChatInput } from "./ChatInput";

type ChatWindowProps = {
    isOpen: boolean;
    onClose: () => void;
    chat: ChatState;
};

export function ChatPanel({ isOpen, onClose, chat }: ChatWindowProps) {
    const { messages, isStreaming, error, sendMessage, retryLastSend, stopStream, clearHistory } = chat;

    // Escape closes the window, but only while it is open
    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isOpen, onClose]);

    const handleSubmit = (input: string) => {
        if (isStreaming || !input.trim()) return;
        sendMessage(input);
    };

    const position = isOpen ? "visible translate-x-0" : "invisible translate-x-full";

    return (
        <aside
            role="dialog"
            aria-label="Chat"
            aria-hidden={!isOpen}
            className={`fixed right-0 top-0 z-50 flex h-dvh w-full sm:w-7/9 xl:w-5/9 flex-col border-l border-accent-secondary/30 bg-background text-text-primary shadow-xl transition-[transform,visibility] duration-300 ease-out motion-reduce:transition-none ${position}`}
        >
            <ChatHeader onClose={onClose} />

            <Conversation
                messages={messages}
                isStreaming={isStreaming}
                streamError={error}
                onRetry={retryLastSend}
            />

            <footer className="flex shrink-0 flex-col gap-2 border-t border-accent-secondary/30 p-3 pb-6 overflow-y-auto overscroll-contain">
                <button
                    type="button"
                    onClick={clearHistory}
                    disabled={messages.length === 0}
                    className="flex items-center justify-center h-5 gap-1 rounded-md px-2 text-sm text-red-600 hover:cursor-pointer hover:bg-red-600/10 disabled:opacity-40 disabled:hover:bg-transparent"
                >
                    <RiDeleteBin6Fill size={16} aria-hidden />
                    Clear
                </button>
                <ChatInput
                    isStreaming={isStreaming}
                    handleSubmit={handleSubmit}
                    stopStream={stopStream}
                />
            </footer>
        </aside>
    );
}
