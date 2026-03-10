"use client";

import { useEffect, useState, useRef } from "react";
import { db, auth } from "../firebase";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";

type Message = {
  id: string;
  text: string;
  senderId: string;
  createdAt?: any;
};

type Props = {
  chatId: string;
};

export default function MessageWindow({ chatId }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [user] = useAuthState(auth);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!chatId) return;

    const q = query(
      collection(db, "chats", chatId, "messages"),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Message[];

      setMessages(msgs);
    });

    return () => unsubscribe();
  }, [chatId]);

  // Auto scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto p-4 bg-[#efeae2]">

      {messages.map((msg) => {
        const isMe = msg.senderId === user?.uid;

        return (
          <div
            key={msg.id}
            className={`flex mb-2 ${
              isMe ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-4 py-2 rounded-lg max-w-xs shadow
              ${isMe ? "bg-green-500 text-white" : "bg-white"}`}
            >
              <p className="text-sm wrap-break-words">{msg.text}</p>
            </div>
          </div>
        );
      })}

      <div ref={bottomRef} />
    </div>
  );
}