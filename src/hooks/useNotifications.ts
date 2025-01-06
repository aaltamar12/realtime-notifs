"use client";

import { useState, useEffect, useCallback } from "react";
import Pusher from "pusher-js";

export interface Notification {
  id: string;
  type: "info" | "warning" | "error" | "success";
  title: string;
  body: string;
  href?: string;
  readAt: string | null;
  createdAt: string;
}

export function useNotifications(userId: string) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/notifications").then(r => r.json()).then(data => {
      setNotifications(data);
      setLoading(false);
    });

    const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!
    });

    const channel = pusher.subscribe(`private-user-${userId}`);
    channel.bind("notification", (data: Notification) => {
      setNotifications(prev => [data, ...prev]);
    });

    return () => { channel.unbind_all(); pusher.unsubscribe(`private-user-${userId}`); };
  }, [userId]);

  const markAsRead = useCallback(async (id: string) => {
    await fetch(`/api/notifications/${id}/read`, { method: "PATCH" });
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, readAt: new Date().toISOString() } : n));
  }, []);

  const markAllAsRead = useCallback(async () => {
    await fetch("/api/notifications/read-all", { method: "PATCH" });
    setNotifications(prev => prev.map(n => ({ ...n, readAt: n.readAt ?? new Date().toISOString() })));
  }, []);

  const unreadCount = notifications.filter(n => !n.readAt).length;
  return { notifications, unreadCount, loading, markAsRead, markAllAsRead };
}
