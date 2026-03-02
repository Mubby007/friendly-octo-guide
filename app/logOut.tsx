"use client"

import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { auth } from "./firebase";

export default function LogOut() {
    const router = useRouter(); 

    const handleLogout = async () => {
        try {
            await signOut(auth);  
            
            await fetch("/api/auth/logout", {
                method: "POST",
            }); 

            router.push("/");
        } catch (error) {
            console.error("Logout failed:", error);
        }       

    }
    return (
        <button
            onClick={handleLogout} 
            className="bg-red-600 text-white px-4 py-2 rounded-lg" >Logout</button>)}