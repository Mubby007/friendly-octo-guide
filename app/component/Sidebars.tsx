"use client";

import { useEffect, useState } from "react";
import { collection, query, where, orderBy, onSnapshot, Timestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";
import { useRouter } from "next/navigation";

type Chat = {
  id: string;
  type: "private" | "group";
  participants: string[];
  groupName?: string;
  lastMessage?: string;
  updatedAt?: Timestamp;
};

function Sidebar() {
  const [user] = useAuthState(auth);
  const [chats, setChats] = useState<Chat[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "chats"),
      where("participants", "array-contains", user.uid),
      orderBy("updatedAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const chatList: Chat[] = snapshot.docs.map((doc) => {
        const data = doc.data();

        return {
          id: doc.id,
          type: data.type,
          participants: data.participants,
          groupName: data.groupName,
          lastMessage: data.lastMessage,
          updatedAt: data.updatedAt,
        };
      });

      setChats(chatList);
    });

    return () => unsubscribe();
  }, [user]);

  return (
    <div className="md:w-80 w-50 bg-white border-r h-screen flex flex-col">
      <div className="md:p-4 p-0 border-b font-semibold text-lg">
        Chats
      </div>

      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => router.push(`/chat/${chat.id}`)}
            className="p-4 hover:bg-gray-100 cursor-pointer border-b"
          >
            <p className="font-medium">
              {chat.type === "group"
                ? chat.groupName
                : "Private Chat"}
            </p>

            <p className="text-sm text-gray-500 truncate">
              {chat.lastMessage || "No messages yet"}
            </p>
          </div>
        ))}

        {chats.length === 0 && (
          <p className="p-4 text-gray-400 text-sm">
            No chats yet
          </p>
        )}
      </div>
      <button
  className="p-3 bg-green-500 text-white w-full"
  onClick={() => router.push("/new-chat")}
>
  + New Chat
</button>
    </div>
  );
}

export default Sidebar;