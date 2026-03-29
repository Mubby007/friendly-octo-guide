"use client";

import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "firebase/auth";

import { auth, db } from "./firebase";
import { useRouter } from "next/navigation";
import { setDoc, doc } from "firebase/firestore";



export default function Home() {
   const router = useRouter();


  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  interface formData {
    name: string;
    email: string;
    password: string;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    try { 

      let userCredential;
      if (isLogin) {
       userCredential = await signInWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );

        alert("Login successful!");
      }  else {
  userCredential = await createUserWithEmailAndPassword(
    auth,
    formData.email,
    formData.password
  );

  const user = userCredential.user;

  // Save user to Firestore
  console.log("Saving user to Firestore...");
  await setDoc(doc(db, "users", user.uid), {
    name: formData.name,
    email: formData.email,
    uid: user.uid,
    createdAt: new Date()
  });
  console.log("User saved");

  alert("Account created successfully!");
}
      const user = userCredential.user;
      const token = await user.getIdToken();

      await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });

       // ✅ Redirect to dynamic dashboard
      router.push(`/dashboard/${user.uid}`);


    } catch (error) {
      alert((error as Error).message);
    }
  };

  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h2 className="text-2xl font-bold text-center mb-6">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition"
          >
            {isLogin ? "Login" : "Create Account"}
          </button>

        </form>

        <p
          className="text-center text-blue-600 cursor-pointer mt-6 text-sm hover:underline"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "Don't have an account? Sign Up"
            : "Already have an account? Login"}
        </p>

      </div>
    </div>
  );
}