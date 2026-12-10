import type { ChatMessage } from "../../shared/api/types";

export interface ChatMessageUi extends ChatMessage{
    sources?: string[][]
}