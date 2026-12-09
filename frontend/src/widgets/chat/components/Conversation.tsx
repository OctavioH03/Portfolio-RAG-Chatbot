// import { useEffect, useRef } from "react";
// import type { ChatMessageUi } from "../types"

// type ConversationProps = {
//     messages: ChatMessageUi[]
//     isStreaming: boolean
// }

// export function Conversation({ messages, isStreaming }: ConversationProps) {
//     const bottomRef = useRef<HTMLDivElement | null>(null);
//     useEffect(() => {
//         bottomRef.current?.scrollIntoView({behavior: "smooth"})
//     }, [messages])

//     return (
//         <div>
//             {messages.map((msg, idx) => {
//                 // Only assistant message can be live
//                 const isLive = isStreaming && idx === messages.length - 1;

//                 return (
//                     <div>
//                         <div className="pre-wrap">
//                             {msg.content}
//                             {isLive && " ▍"}
//                         </div>

//                         {msg.sources && msg.sources.length > 0 && (
//                             <ul className="flex flex-row">
//                                 {msg.sources.map((path, j) => (
//                                     <li key={j}>{path.join(" > ")}</li>
//                                 ))}
//                             </ul>
//                         )}
//                     </div>


//                 )
//             })}
//             <div ref={bottomRef} />
//         </div>
//     )
// }
// Conversation: the scrollable message list.
// This component owns the scroll container, so the header and input stay fixed.
import { useEffect, useRef } from "react";
import type { ChatMessageUi } from "../types";
import { MessageBubble } from "./MessageBubble";
import { RiResetLeftFill } from "react-icons/ri";

type ConversationProps = {
    messages: ChatMessageUi[];
    isStreaming: boolean;
    streamError: string | null;
    onRetry: () => void;
};

const NEAR_BOTTOM_PX = 80;

export function Conversation({ messages, isStreaming, streamError, onRetry }: ConversationProps) {
    const containerRef = useRef<HTMLDivElement | null>(null);

    // Whether automatic scrolling should remain enabled.
    const stickToBottomRef = useRef(true);

    // Tracks whether a new message has been added.
    const prevLengthRef = useRef(messages.length);

    // Detect whether the user is at or near the bottom.
    const handleScroll = () => {
        const el = containerRef.current;
        if (!el) return;

        const distanceFromBottom =
            el.scrollHeight - el.scrollTop - el.clientHeight;

        stickToBottomRef.current =
            distanceFromBottom <= NEAR_BOTTOM_PX;
    };

    // Automatically follow new content while the user is at the bottom.
    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const added = messages.length > prevLengthRef.current;
        prevLengthRef.current = messages.length;

        // A newly added message should start at the bottom.
        if (added) {
            stickToBottomRef.current = true;
        }

        if (stickToBottomRef.current) {
            el.scrollTop = el.scrollHeight;
        }
    }, [messages]);

    // Observe actual content-size changes, including streamed text
    // and layout changes caused by rendered content.
    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const observer = new ResizeObserver(() => {
            if (stickToBottomRef.current) {
                el.scrollTop = el.scrollHeight;
            }
        });

        observer.observe(el);

        // Observe the inner content as well.
        if (el.firstElementChild) {
            observer.observe(el.firstElementChild);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={containerRef}
            onScroll={handleScroll}
            role="log"
            aria-live="polite"
            aria-busy={isStreaming}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain scrollbar-thin scrollbar-thumb-accent-secondary px-4 py-3"
        >
            {messages.length === 0 ? (
                <p className="mt-6 text-center text-sm text-text-primary/60">
                    Ask about my projects, experience, or background.
                </p>
            ) : (
                <div className="flex flex-col gap-3">
                    {messages.map((msg, idx) => {
                        const last = messages.at(-1);
                        const needsRetry = !isStreaming && last?.role === "user";

                        return (
                            <>
                                <MessageBubble
                                    key={idx}
                                    message={msg}
                                    // Only the last message can be the live assistant reply.
                                    isLive={isStreaming && idx === messages.length - 1}
                                />
                                {idx === messages.length - 1 && needsRetry && (
                                    <div
                                        role="alert"
                                        className="flex items-center gap-2 text-xs text-red-600 self-end"
                                    >
                                        <span className="font-semibold">
                                            {streamError ?? "No response"}
                                        </span>
                                        <button
                                            onClick={onRetry}
                                            className="flex gap-2 justify-center items-center h-5 px-2 rounded-md hover:cursor-pointer"
                                        >
                                            Retry
                                            <RiResetLeftFill size={14} />
                                        </button>
                                    </div>
                                )}
                            </>

                        )
                    })}
                </div>
            )}
        </div>
    );
}