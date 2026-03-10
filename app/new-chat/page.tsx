"use client";

import { useState } from "react";
import { db } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  serverTimestamp
} from "firebase/firestore";
import { useRouter } from "next/navigation";
import { auth } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";

export default function NewChat() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const router = useRouter();
  const [currentUser] = useAuthState(auth);

  // Search user
  const searchUser = async () => {
    if (!search) return;

    const q = query(
      collection(db, "users"),
      where("email", "==", search)
    );

    const snapshot = await getDocs(q);

    const results = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    setUsers(results);
  };

  // Start chat
  const startChat = async (otherUserId: string) => {
    if (!currentUser) return;

    // Check existing chat
    const chatQuery = query(
      collection(db, "chats"),
      where("participants", "array-contains", currentUser.uid)
    );

    const snapshot = await getDocs(chatQuery);

    let existingChat: any = null;

    snapshot.forEach(doc => {
      const data = doc.data();

      if (
        data.participants.includes(otherUserId) &&
        data.participants.length === 2
      ) {
        existingChat = doc.id;
      }
    });

    // If chat exists → open it
    if (existingChat) {
      router.push(`/chat/${existingChat}`);
      return;
    }

    // Otherwise create new chat
    const docRef = await addDoc(collection(db, "chats"), {
      type: "private",
      participants: [currentUser.uid, otherUserId],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    router.push(`/chat/${docRef.id}`);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">

      <input
        className="w-full border p-3 rounded-lg"
        placeholder="Search user by email..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <button
        onClick={searchUser}
        className="mt-3 w-full bg-green-500 text-white p-2 rounded-lg"
      >
        Search
      </button>

      <div className="mt-6 space-y-3">
        {users.map(user => (
          <div
            key={user.id}
            className="p-3 border rounded-lg flex justify-between items-center"
          >
            <p className="text-black">{user.email}</p>

            <button
              className="bg-blue-500 text-white px-3 py-1 rounded"
              onClick={() => startChat(user.id)}
            >
              Chat
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}