"use client";

import { useState } from "react";
import { Bell, BellDot, Check, CheckCheck, Info, AlertTriangle, AlertCircle, CheckCircle } from "lucide-react";
import { useNotifications } from "@/hooks/useNotifications";

const TYPE_ICONS = {
  info:    { icon: Info,          className: "text-blue-500" },
  warning: { icon: AlertTriangle, className: "text-yellow-500" },
  error:   { icon: AlertCircle,  className: "text-red-500" },
  success: { icon: CheckCircle,  className: "text-green-500" }
};

export function NotificationBell({ userId }: { userId: string }) {
  const [open, setOpen] = useState(false);
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications(userId);

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="relative p-2 rounded-full hover:bg-accent">
        {unreadCount > 0 ? <BellDot className="h-5 w-5" /> : <Bell className="h-5 w-5" />}
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-popover border rounded-lg shadow-lg z-50">
          <div className="flex items-center justify-between p-3 border-b">
            <span className="font-semibold">Notifications</span>
            {unreadCount > 0 && (
              <button onClick={markAllAsRead} className="text-xs text-primary flex items-center gap-1 hover:underline">
                <CheckCheck size={12} /> Mark all read
              </button>
            )}
          </div>
          <div className="max-h-80 overflow-y-auto divide-y">
            {notifications.length === 0 ? (
              <p className="p-4 text-center text-sm text-muted-foreground">No notifications</p>
            ) : notifications.map(n => {
              const { icon: Icon, className } = TYPE_ICONS[n.type];
              return (
                <div key={n.id} className={`flex gap-3 p-3 hover:bg-muted/50 ${!n.readAt ? "bg-blue-50/50" : ""}`}>
                  <Icon size={16} className={`mt-0.5 shrink-0 ${className}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{n.body}</p>
                  </div>
                  {!n.readAt && (
                    <button onClick={() => markAsRead(n.id)} className="text-muted-foreground hover:text-primary"><Check size={14} /></button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
