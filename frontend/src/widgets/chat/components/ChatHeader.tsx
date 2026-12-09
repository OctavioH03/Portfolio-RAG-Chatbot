import { RiCloseLine } from "react-icons/ri";

type ChatHeaderProps = {
    onClose: () => void;
};

export function ChatHeader({ onClose }: ChatHeaderProps) {
    return (
        <header className="flex shrink-0 items-center justify-between border-b border-accent-secondary/30 px-4 py-2">
            <h2 className="text-sm font-semibold">Chat</h2>
            <button
                type="button"
                aria-label="Close chat"
                onClick={onClose}
                className="flex size-10 items-center justify-center rounded-md hover:cursor-pointer hover:bg-accent/10"
            >
                <RiCloseLine size={22} aria-hidden />
            </button>
        </header>
    );
}