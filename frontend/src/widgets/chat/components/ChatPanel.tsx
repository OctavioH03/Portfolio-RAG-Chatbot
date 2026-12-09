// // ChatPanel widget — floating/side-panel chat UI that wraps features/chat
// import { useChatStream } from "../hooks/useChatStream";
// import { ChatInput } from "./ChatInput";
// import { Conversation } from "./Conversation";
// import { RiDeleteBin6Fill } from "react-icons/ri";
// import { Button } from "../../../shared/ui/Button";

// // Throwaway test panel. Only wires the hook to a basic UI so you can check:
// //   1. tokens stream in
// //   2. reload mid-conversation restores history
// //   3. Stop before the first token leaves no blank bubble
// // Inline styles are on purpose so there is nothing to set up. Replace later.

// export function ChatPanel() {
//     const { messages, isStreaming, error, sendMessage, stopStream, clearHistory } =
//         useChatStream();

//     // Input text is UI state, so it lives in the component, not in the hook.
//     // Architecture note: the hook owns conversation + transport, the component
//     // owns anything about typing and layout.
//     // const [input, setInput] = useState("");

//     // Auto-scroll to the newest message.
//     // Improvement: only scroll if the user is already near the bottom, otherwise
//     // this fights them when they scroll up to read while a response streams.
//     // const bottomRef = useRef<HTMLDivElement | null>(null);
//     // useEffect(() => {
//     //     bottomRef.current?.scrollIntoView({ behavior: "smooth" });
//     // }, [messages]);

//     const handleSubmit = (input: string) => {
//         // useChatStream hook also guards against sending mid-stream (controllerRef check).
//         // This one is just so the input doesn't clear when the send is ignored.
//         if (isStreaming || !input.trim()) return;

//         sendMessage(input);
//     };

//     return (
//         <section
//             className="min-h-3/4 fixed bottom-0 right-0 bg-background border-l border-t border-accent-secondary/70 flex flex-col text-text-primary"
//         >
//             {/* Message list */}
//             <Conversation isStreaming={isStreaming} messages={messages} />

//             {/* Error line. Improvement: dismiss button, and a Retry that resends
//                 the last user message. */}
//             {error && <div style={{ color: "crimson", padding: "0 12px" }}>{error}</div>}
//             <footer className="flex flex-col items-center">
//                 <Button
//                     variantStyle="ghost"
//                     size="sm"
//                     onClick={clearHistory}
//                     className="text-red-600"
//                 >
//                     Clear <RiDeleteBin6Fill />
//                 </Button>
//                 <ChatInput
//                     handleSubmit={handleSubmit}
//                     isStreaming={isStreaming}
//                     stopStream={stopStream}
//                 />
//             </footer>

//         </section>
//     );
// }

// // Where to mount it: drop <ChatPanel /> into App.tsx or any route for testing.
// //
// // Later architecture options:
// // - Split into MessageList, MessageBubble, and ChatInput once the styling grows.
// // - If other components need the same conversation (a floating launcher, a
// //   header badge), lift the hook into a context provider so there is one
// //   connection and one source of truth.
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
            className={`fixed right-0 top-0 z-50 flex h-screen sm:h- w-full sm:w-1/2 md:w-4/9 flex-col border-l border-accent-secondary/30 bg-background text-text-primary shadow-xl transition-[transform,visibility] duration-300 ease-out motion-reduce:transition-none lg:w-1/3 lg:min-w-96 ${position}`}
        >
            <ChatHeader onClose={onClose} />

            <Conversation
                messages={messages}
                isStreaming={isStreaming}
                streamError={error}
                onRetry={retryLastSend}
            />

            <footer className="flex shrink-0 flex-col gap-2 border-t border-accent-secondary/30 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                <button
                    type="button"
                    onClick={clearHistory}
                    disabled={messages.length === 0}
                    className="flex items-center h-5 gap-1 rounded-md px-2 text-sm text-red-600 hover:cursor-pointer hover:bg-red-600/10 disabled:opacity-40 disabled:hover:bg-transparent"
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