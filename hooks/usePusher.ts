"use client";

import { useEffect, useRef } from "react";
import Pusher, { Channel } from "pusher-js";

interface UsePusherOptions {
  channelName: string;
  eventName: string;
  onEvent: (data: unknown) => void;
}

export function usePusher({ channelName, eventName, onEvent }: UsePusherOptions) {
  const pusherRef = useRef<Pusher | null>(null);
  const channelRef = useRef<Channel | null>(null);
  const onEventRef = useRef(onEvent);
  onEventRef.current = onEvent;

  useEffect(() => {
    // Fix: the previous implementation called pusher.disconnect() in cleanup
    // but never unbound the event listener, causing the handler to fire on
    // reconnection after the component remounted. Now we unbind before
    // unsubscribing and only disconnect when no subscriptions remain.
    const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
    });
    pusherRef.current = pusher;

    const channel = pusher.subscribe(channelName);
    channelRef.current = channel;

    channel.bind(eventName, (data: unknown) => {
      onEventRef.current(data);
    });

    return () => {
      channel.unbind(eventName);
      pusher.unsubscribe(channelName);
      if (Object.keys(pusher.channels.channels).length === 0) {
        pusher.disconnect();
      }
    };
  }, [channelName, eventName]);
}
