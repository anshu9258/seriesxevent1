# SeriesX Events

Next.js 15 + TypeScript version of the SeriesX Events website.
The design and content come from the earlier Spring Boot version.

## Run

```bash
npm install
cp .env.example .env    # then fill in the values
npm run db:push         # creates the tables (new, empty database only)
npm run dev
```

The page works without a database; the contact and newsletter forms need one.

## API

Public: `POST /api/contact`, `POST /api/newsletter/subscribe`,
`POST /api/newsletter/unsubscribe`, `GET /api/events`, `GET /api/events/featured`,
`GET /api/events/{id}`.

Admin (send the `x-admin-key` header): `GET /api/contact`, `GET /api/contact/new`,
`GET /api/contact/count`, `PATCH /api/contact/{id}/status?status=READ`,
`GET /api/newsletter/count`, `POST /api/events`, `PUT` and `DELETE /api/events/{id}`.

## Deploy on Vercel

Import the repository and add the variables from `.env.example`.
The MySQL database must be reachable from the internet.
