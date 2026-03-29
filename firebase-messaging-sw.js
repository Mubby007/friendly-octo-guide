'use client'

import { useState } from "react";
import { getMessaging, getToken } from "firebase/messaging";

export default function NotificationSetup() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  const requestPermission = async () => {
    setStatus("loading");
    setError(null);

    try {
      const permission = await Notification.requestPermission();

      if (permission !== "granted") {
        setStatus("error");
        setError("Notification permission denied");
        return;
      }

      const messaging = getMessaging();

      const currentToken = await getToken(messaging, {
        vapidKey: "BH3VQhi3_ePn0EvIpRY_3g_Bq9AElw_ultYqvbVm7sJT27b0zwM9nJC-qtNZ1Mf8zGYab9v41_M87Du9R4-9gIk",
      });

      if (currentToken) {
        setStatus("success");

        console.log("Token:", currentToken);
      } else {
        setStatus("error");
        setError("No token received");
      }
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-amber-50 p-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md space-y-4">

        <h2 className="text-xl font-semibold text-gray-800">
          🔔 Enable Notifications
        </h2>

        <p className="text-sm text-gray-500">
          Stay updated with real-time messages and alerts.
        </p>

        <button
          onClick={requestPermission}
          disabled={status === "loading"}
          className={`w-full py-2 rounded-xl text-white 
            ${status === "loading"
              ? "bg-gray-400"
              : "bg-amber-500 hover:bg-amber-600"}
          `}
        >
          {status === "loading" ? "Requesting..." : "Enable Notifications"}
        </button>

        {status === "success" && (
          <p className="text-green-600 text-sm">
            Notifications enabled ✅
          </p>
        )}

        {status === "error" && (
          <p className="text-red-600 text-sm">
            {error}
          </p>
        )}

      </div>
    </div>
  );
}