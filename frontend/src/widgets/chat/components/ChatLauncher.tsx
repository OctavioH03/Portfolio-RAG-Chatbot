// ChatBubble — renders a single user or assistant message bubble

import { RiChatSmileAi3Fill } from "react-icons/ri"

type ChatLauncherProps = {
    isOpen: boolean;
    onOpen: () => void;
};


export function ChatLauncher({ isOpen, onOpen }: ChatLauncherProps) {
    if (isOpen) return null;

    return (
        <button
            type="button"
            aria-label="Open chat"
            title="Chat"
            onClick={onOpen}
            className="fixed bottom-4 right-4 z-40 flex size-12 items-center justify-center rounded-full bg-accent/90 text-background shadow-lg transition hover:scale-105 hover:cursor-pointer hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
        >
            <RiChatSmileAi3Fill size={28} aria-hidden />
        </button>
    );
}