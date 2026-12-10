export interface ChatMessage {
    role: "user" | "assistant";
    content: string;
}

export interface ChatRequest {
    query: string;
    history: ChatMessage[];
}

export interface ChatResponse {
    // request: ChatRequest;
    response: string;
    sources: string[][];
}

export type StreamEvent =
    | { type: "delta"; content: string }
    | { type: "done"; sources: string[][] }
    | { type: "error"; message: string };

export interface ChatStreamProps {
    request: ChatRequest;
    signal?: AbortSignal;
    onEvent: (event: StreamEvent) => void
}