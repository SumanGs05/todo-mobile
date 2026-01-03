# Minimalist Todo

A mobile todo application built with React Native and Expo for Android. Features a pure black monochromatic design with no visual clutter. Tasks contain Todos in a hierarchical structure. All animations run on the native UI thread at 60fps using React Native's native driver. Interactions include double-tap to complete, long-press to delete, and pull-to-refresh. Progress tracking includes animated circular rings, a GitHub-style activity heatmap, and streak counting.

## Tech Stack

- Frontend: React Native, Expo SDK 54, React Navigation, React Native Reanimated, Axios
- Backend: Node.js, Express.js, MongoDB, Mongoose

## Installation

### Backend

```bash
cd backend
npm install
```

Create `config.env`:

```
MONGODB_URI=your_mongodb_connection_string
PORT=3000
```

### Mobile

```bash
cd mobile
npm install
```

Update `app.json` with your IP in `expo.extra.apiUrl`.

## Run

```bash
# Backend
cd backend && npm run dev

# Mobile
cd mobile && npx expo start
```

Scan QR with Expo Go.

## API

```
GET    /api/todos/categories
GET    /api/todos/category/:name
POST   /api/todos
PATCH  /api/todos/:id/toggle
DELETE /api/todos/:id
DELETE /api/todos/category/:name
GET    /api/progress/stats
GET    /api/progress/heatmap
GET    /api/progress/streak
```
