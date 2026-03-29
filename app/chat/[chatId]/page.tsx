'use client'

import MessageWindow from "@/app/component/Chatwindow";
import MessageInput from "@/app/component/MessageInput";
import React from "react";


interface Props {
  params: {
    chatId:  Promise<string>;
  };
};

export default function ChatPage({ params }: Props) {
  const chatId = React.use(params.chatId)
  return (
    <div className="flex flex-col h-screen bg-amber-50">
      {/* Chat Messages */}
      <MessageWindow chatId={chatId} />

      {/* Input Box */}
      <MessageInput chatId={chatId} />
    </div>
  );
}









