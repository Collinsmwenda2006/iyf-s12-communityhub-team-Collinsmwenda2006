# CommunityHub API

Backend for CommunityHub (IYF Season 12, Week 10), built with Node.js and Express.

## Setup

Needs Node.js 18 or newer and a MongoDB connection string. From this folder:

```bash
npm install
cp .env.example .env     # Windows PowerShell: Copy-Item .env.example .env
npm start                # http://localhost:3000
```

- Set `MONGODB_URI` in `.env` to your MongoDB connection string before starting.
- `npm run dev` restarts the server when files change (Node 18.11+)
- `npm test` runs the automated tests

## Endpoints

| Method | URL | Purpose |
|---|---|---|
| GET | `/`, `/about` | Welcome and about text |
| GET | `/api/health`, `/api/time` | Status and current time |
| GET | `/api/posts` | List posts |
| GET | `/api/posts/:id` | Single post |
| POST | `/api/posts` | Create (`title`, `content`, `author`) |
| PUT | `/api/posts/:id` | Update `title` and/or `content` |
| DELETE | `/api/posts/:id` | Delete post and its comments |
| PATCH | `/api/posts/:id/like` | Like a post |
| GET | `/api/posts/:id/comments` | List comments stored in MongoDB |
| POST | `/api/posts/:id/comments` | Add comment (`author`, `text`) to MongoDB |
| DELETE | `/api/posts/:id/comments/:commentId` | Delete comment |
| GET | `/api/users`, `/api/users/:id` | List or get users stored in MongoDB |
| POST | `/api/users` | Create (`name`, `email`) |
| GET | `/api/protected` | Needs an `Authorization` header (presence only) |
| GET | `/api/error-test`, `/api/async-error-test` | Error handling demos |

Query options for `/api/posts`: `author`, `search` (title), `sort` (`newest`, `oldest`, `popular`), `page`, `limit` (default 10, maximum 100). The total number of matches is in the `X-Total-Count` header.

## Structure

```
server.js            starts the server
src/app.js           middleware and routes
src/routes/          URL definitions
src/controllers/     request logic
src/middleware/      logger, validation, auth, errors
src/data/store.js    in-memory posts
src/models/          MongoDB User and Comment schemas
src/config/database.js connects to MongoDB
src/utils/           shared helpers
exercises/           individual Node exercises
tests/               automated tests
```

## Exercises

```bash
node exercises/Collinsmwenda2006/hello.js arg1 arg2
node exercises/Collinsmwenda2006/modules.js
node exercises/Collinsmwenda2006/server-basic.js        # stop npm start first (same port)
node exercises/Collinsmwenda2006/request-response.js    # stop npm start first (same port)
```

## Notes

- Posts are kept in memory and reset when the server restarts. Users and comments are stored in MongoDB.
- Requests are logged to the console and to `logs/requests.log`.
- Never commit `.env`.
- `CommunityHub.postman_collection.json` can be imported into Postman.
