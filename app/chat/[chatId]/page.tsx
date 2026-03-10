"use client";

import MessageWindow from "@/app/component/Chatwindow";
import MessageInput from "@/app/component/MessageInput";

type Props = {
  params: {
    chatId: string;
  };
};

export default function ChatPage({ params }: Props) {
  return (
    <div className="flex flex-col h-screen">
      {/* Chat Messages */}
      <MessageWindow chatId={params.chatId} />

      {/* Input Box */}
      <MessageInput chatId={params.chatId} />
    </div>
  );
}