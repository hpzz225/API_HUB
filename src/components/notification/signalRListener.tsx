/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef } from "react";
import { connection } from "@/lib/signalR-client";
import { toast } from "@/hooks/use-toast";
import { store } from "@/store/store";

// 🔐 Lấy token từ Redux store
const getAuthToken = () => {
  return store.getState().auth.token;
};

// 🔍 Decode JWT để lấy userId
const getUserIdFromToken = (): string | null => {
  try {
    const token = getAuthToken();
    if (!token) return null;

    const base64Url = token.split(".")[1];
    if (!base64Url) return null;

    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );

    const payload = JSON.parse(jsonPayload);

    // Ưu tiên các trường phổ biến chứa userId
    return (
      payload.userId || payload.nameid || payload.sub || payload.id || null
    );
  } catch (err) {
    console.error("❌ Error decoding JWT:", err);
    return null;
  }
};

export default function SignalRListener() {
  const isHandlerAttached = useRef(false);

  useEffect(() => {
    const connect = async () => {
      if (connection.state === "Disconnected") {
        try {
          await connection.start();
          console.log("✅ Connected to SignalR");
        } catch (err) {
          console.error("❌ SignalR connection failed:", err);
        }
      }
    };

    connect();

    if (!isHandlerAttached.current) {
      connection.on("ReceiveNotification", handleReceiveNotification);
      connection.on(
        "ReceiveReadedNotification",
        handleReceiveReadedNotification
      );
      isHandlerAttached.current = true;
    }

    return () => {
      connection.off("ReceiveNotification", handleReceiveNotification);
      connection.off(
        "ReceiveReadedNotification",
        handleReceiveReadedNotification
      );
      isHandlerAttached.current = false;
    };
  }, []);

  const handleReceiveNotification = (noti: any) => {
    const currentUserId = getUserIdFromToken();

    if (noti.sender === currentUserId) {
      // ⛔ Bỏ qua nếu là noti do chính mình gửi
      return;
    }
    console.log("📬 New notification received:", noti);
    toast({
      title: noti.header || "Notification",
      description: noti.message || "Don't forget to check your notifications!",
      duration: 5000,
    });
  };

  const handleReceiveReadedNotification = (noti: any) => {
    console.log("👁️ Notification read event:", noti);
  };

  return null;
}
