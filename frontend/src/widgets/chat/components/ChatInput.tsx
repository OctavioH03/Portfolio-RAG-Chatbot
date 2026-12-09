import { useState } from "react"
import { RiCornerDownLeftFill, RiStopCircleFill } from "react-icons/ri";

type ChatInputProps = {
    isStreaming: boolean;
    handleSubmit: (input: string) => void;
    stopStream: () => void;
}

export function ChatInput({ isStreaming, handleSubmit, stopStream }: ChatInputProps) {
    const [input, setInput] = useState<string>("")

    const buttonField = "shrink-0 cursor-pointer rounded-full p-1"

    const sumbit = () => {
        handleSubmit(input)
        setInput("")
    }
    return (
        <div className="flex items-end gap-2 px-4">
            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                    if (!e.shiftKey && e.key === "Enter") sumbit();
                }}
                placeholder="Ask something about me"
                rows={1}
                className="flex field-sizing-content max-h-36 sm:max-h-42 flex-1 resize-none overflow-y-auto rounded-xl scrollbar-thin scrollbar-gutter-stable scrollbar-thumb-background-secondary border border-accent-secondary/50 bg-transparent px-3 py-2 text-sm sm:text-base leading-5 outline-none  focus:border-accent-secondary "
            />
            {isStreaming ? (
                <button
                    // variantStyle="ghost"
                    // size="sm"
                    onClick={stopStream}
                    className={`${buttonField} text-red-600 hover:bg-red-600/10`}
                >
                    <RiStopCircleFill size={20} />
                </button>
            ) : (
                <button
                    // variantStyle="ghost"
                    // color="secondary"
                    // size="xs"
                    onClick={sumbit}
                    disabled={!input.trim()}
                    className={`${buttonField} bg-accent text-background hover:bg-accent/90 disabled:cursor-default disabled:opacity-40`}
                >
                    <RiCornerDownLeftFill size={28} />
                </button>
            )}
        </div>
    )
}