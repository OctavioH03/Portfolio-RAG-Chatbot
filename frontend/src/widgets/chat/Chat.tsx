import { useCallback, useState } from "react";
import { ChatLauncher } from "./components/ChatLauncher";
import { ChatPanel } from "./components/ChatPanel";
import { useChatStream } from "./hooks/useChatStream";

export function Chat() {
    const [isOpen, setIsOpen] = useState(false);
    const chat = useChatStream();

    const open = useCallback(() => setIsOpen(true), []);
    const close = useCallback(() => setIsOpen(false), []);

    return (
        <>
            <ChatLauncher isOpen={isOpen} onOpen={open} />
            <ChatPanel isOpen={isOpen} onClose={close} chat={chat} />
        </>
    );
}