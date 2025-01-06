# Realtime Notifications — Next.js + Pusher

Real-time notification system with read/unread state, notification bell, and SSE fallback.

## Stack
- Next.js 14 (App Router)
- Pusher Channels (WebSocket)
- Prisma + PostgreSQL (persistence)
- Server-Sent Events (SSE) fallback

## Features
- Bell icon with unread count badge
- Mark as read (individual + bulk)
- Notification types: info, warning, error, success
- Deep links to relevant resources
- 30-day retention with cleanup job

## Setup
```bash
npm install
PUSHER_APP_ID=xxx PUSHER_KEY=xxx PUSHER_SECRET=xxx npm run dev
```
