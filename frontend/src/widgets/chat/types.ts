import type { ChatMessage } from "../../api/types";

export interface ChatMessageUi extends ChatMessage{
    sources?: string[][]
}