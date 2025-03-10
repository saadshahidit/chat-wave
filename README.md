# ChatWave — Real-Time Chat App

![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-4-010101?style=for-the-badge&logo=socket.io&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

A full-stack real-time chat app built with React, Node.js, Express, PostgreSQL, and Socket.io. Register or log in, join named rooms, send messages instantly, and see who's currently online.

![ChatWave Screenshot](docs/images/screenshot.png)

---

## Features

- **JWT Authentication** — register, log in, persistent sessions via localStorage
- **Multiple Rooms** — join existing rooms or create your own
- **Real-Time Messaging** — messages delivered instantly via WebSockets
- **Live Presence** — see who is online in each room, updates in real time
- **Message History** — last 50 messages loaded when you join a room
- **Responsive UI** — fully responsive; online users drawer on mobile

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite 7, TypeScript 5 |
| Styling | Tailwind CSS 4 (CSS-first config) |
| Real-time | Socket.io 4 |
| HTTP Client | Axios 1 |
| Backend | Node.js 20, Express 5, TypeScript 5 |
| Auth | bcrypt 5, jsonwebtoken 9 |
| Database | PostgreSQL 17, pg 8 |

---

## Project Structure

```
├── server/                        # Express API + Socket.io
│   ├── src/
│   │   ├── db/
│   │   │   ├── pool.ts            # pg Pool instance
│   │   │   ├── migrate.ts         # Runs SQL migrations
│   │   │   ├── seed.ts            # Seeds users, rooms, messages
│   │   │   └── migrations/
│   │   │       └── 001_init.sql   # users, rooms, messages schema
│   │   ├── routes/
│   │   │   ├── auth.ts            # POST /auth/register, /auth/login
│   │   │   ├── rooms.ts           # GET /rooms, POST /rooms
│   │   │   └── messages.ts        # GET /rooms/:id/messages
│   │   ├── services/              # roomService, messageService
│   │   ├── socket/
│   │   │   ├── index.ts           # Composes all socket handlers
│   │   │   ├── store.ts           # In-memory room/presence state
│   │   │   ├── roomHandlers.ts    # join_room, leave_room, disconnect
│   │   │   └── messageHandlers.ts # send_message
│   │   └── index.ts               # Express + Socket.io entry
│   ├── .env.example
│   └── package.json
│
├── client/                        # React + Vite frontend
│   ├── src/
│   │   ├── views/
│   │   │   ├── ChatApp.tsx        # Top-level screen state manager
│   │   │   ├── Join/              # Login / sign up view
│   │   │   ├── Rooms/             # Room list view
│   │   │   └── Chat/              # Chat view + MessageList, MessageInput, OnlineUsers
│   │   ├── components/            # Shared Button, Input, Textarea
│   │   ├── hooks/                 # useRoom, useSocket
│   │   ├── lib/                   # socket.ts, http.ts, storage.ts
│   │   └── config.ts              # App-wide constants
│   ├── .env.example
│   └── package.json
│
├── docs/images/                   # Screenshots
├── docker-compose.yml             # PostgreSQL 17 via Docker
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js v20+ (tested on v22.14.0)](https://nodejs.org)
- [Docker](https://www.docker.com) — for PostgreSQL (or PostgreSQL installed locally)

### 1. Clone the repository

```bash
git clone https://github.com/saadshahidit/chat-wave.git
cd chat-wave
```

---

### 2. Set up environment variables

**server/.env:**

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/chat_wave
PORT=3000
CLIENT_ORIGIN=http://localhost:5173
JWT_SECRET=your_long_random_secret_here
NODE_ENV=development
```

**client/.env:**

```env
VITE_SERVER_URL=http://localhost:3000
```

---

### 3. Start PostgreSQL

**Option A — Docker (recommended):**

```bash
docker compose up -d
```

**Option B — Local PostgreSQL:** Make sure PostgreSQL is running and the `chat_wave` database exists.

---

### 4. Install dependencies and start

```bash
# Server
cd server
npm install
npm run migrate
npm run dev

# Client (new terminal)
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

### 5. Seed demo data (optional)

```bash
cd server && npm run seed
```

Demo accounts (password: `password123`):

| Username |
|---|
| alice |
| bob |
| carol |
| dave |

---

## API Reference

### Auth — `/api/auth`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new user, returns JWT |
| POST | `/login` | Log in and receive a JWT |

### Rooms — `/api/rooms`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | List all rooms |
| POST | `/` | Create a new room |

### Messages — `/api/rooms`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/:id/messages` | Get last 50 messages for a room |

---

## Deployment

| Part | Platform |
|---|---|
| Frontend | [Vercel](https://vercel.com) |
| Backend | [Render](https://render.com) |
| Database | [Neon](https://neon.tech) |

When deploying, set environment variables on each platform:
- On Render: set `DATABASE_URL`, `PORT`, `CLIENT_ORIGIN`, `JWT_SECRET`, `NODE_ENV`
- On Vercel: set `VITE_SERVER_URL` to your live Render backend URL (e.g. `https://your-app.onrender.com`)

---

## License

MIT
