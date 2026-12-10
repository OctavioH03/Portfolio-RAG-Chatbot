// MessageBubble: one message, styled by role.
// User: right aligned, accent color. Assistant: left aligned, neutral surface.
import Markdown from "react-markdown";
import type { ChatMessageUi } from "../types";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

type MessageBubbleProps = {
    message: ChatMessageUi;
    isLive: boolean;
};

const base =
    "max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2 text-sm leading-relaxed";

const bubbleByRole = {
    user: "rounded-br-sm bg-accent text-background",
    assistant: "rounded-bl-sm bg-background-secondary text-text-primary",
} as const;

export function MessageBubble({ message, isLive }: MessageBubbleProps) {
    const isUser = message.role === "user";
    // const hasSources = !isUser && message.sources && message.sources.length > 0;

    return (
        <div className={`flex flex-col gap-1 ${isUser ? "items-end" : "items-start"}`}>
            <div className={`${base} ${bubbleByRole[message.role]}`}>
                {isUser ? (
                    message.content
                ) : (
                    <div className="prose prose-invert assistant-markdown">
                        <Markdown
                            remarkPlugins={[remarkGfm]}
                            rehypePlugins={[
                                rehypeSanitize,
                                rehypeHighlight
                            ]}
                        >
                            {message.content}
                        </Markdown>
                    </div>
                )}
                {isLive && (
                    <span aria-hidden="true" className="ml-0.5 inline-block animate-pulse">
                        ▍
                    </span>
                )}
            </div>
            {/* TODO: 
                - route sources to appropriate components if project, experience, or about-me info
                - dispaly unique sources only and collapse into larger headers with expanding sections
            */}
            {/* {hasSources && (
                <ul className="flex max-w-[85%] flex-wrap gap-1">
                    {message.sources!.map((path, i) => (
                        <li
                            key={i}
                            className="max-w-full truncate rounded-full bg-background-secondary px-2 py-0.5 text-xs text-text-primary/70"
                        >
                            {path.join(">")}
                        </li>
                    ))}
                </ul>
            )} */}
        </div>
    );
}