"use client";

import { useState } from "react";
import { db, auth } from "../firebase";
import {
  addDoc,
  collection,
  serverTimestamp,
  updateDoc,
  doc,
} from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";

type Props = {
  chatId: string;
};

export default function MessageInput({ chatId }: Props) {
  const [text, setText] = useState("");
  const [user] = useAuthState(auth);

  const sendMessage = async () => {
    if (!text.trim() || !user) return;

    try {
      // Save message
      await addDoc(
        collection(db, "chats", chatId, "messages"),
        {
          text,
          senderId: user.uid,
          createdAt: serverTimestamp(),
        }
      );

      // Update chat metadata
      await updateDoc(doc(db, "chats", chatId), {
        lastMessage: text,
        updatedAt: serverTimestamp(),
      });

      setText("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="border-t p-3 flex gap-2 bg-white">
      <input
        className="flex-1 border rounded-lg px-4 py-2 focus:outline-none"
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />

      <button
        onClick={sendMessage}
        className="bg-green-500 text-white px-4 rounded-lg hover:bg-green-600"
      >
        Send
      </button>
    </div>
  );
}