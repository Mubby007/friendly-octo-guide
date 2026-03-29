'use client'

import MessageWindow from "@/app/component/Chatwindow";
import MessageInput from "@/app/component/MessageInput";
import React from "react";


interface Props {
  params: Promise<{
    chatId: string;
  }>;
}
export default function ChatPage({ params }: Props) {
  const {chatId} = React.use(params) 
  return (
    <div className="flex flex-col h-screen">
      {/* Chat Messages */}
      <MessageWindow chatId={chatId} />

      {/* Input Box */}
      <MessageInput chatId={chatId} />
    </div>
  );
}









