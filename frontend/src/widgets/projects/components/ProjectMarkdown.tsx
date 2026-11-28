import Markdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";

interface Props {
    content: string;
}

export function ProjectMarkdown({ content }: Props) {
    return (
        <div className="prose prose-invert max-w-none prose-headings:text-text-primary prose-headings:font-display">
            <Markdown
                rehypePlugins={[
                    rehypeRaw,
                    rehypeSanitize  // helps prevent using markdown rendering for XSS
                ]}
            >
                {content}
            </Markdown>
        </div>
    );
}