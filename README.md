# Nikimod

A small full-stack website for a beauty clinic, with online appointment booking. Built as a bootcamp project with Next.js, Prisma and PostgreSQL. The UI is in Persian (RTL) and fully responsive.

## What it does

- Public pages: home, about, contact and booking
- Booking works without an account. Logged-in users get their details prefilled and can see their own appointments
- Users can register and log in with a phone number and password
- One admin account (credentials come from environment variables) who can:
  - see every appointment and confirm or cancel it
  - block and unblock individual hours for any day
- Already taken hours are greyed out on the booking page, and double booking is blocked at the database level
- Contact form messages are saved in the database

🔗 **Live demo:** [https://nikimod-clinic.vercel.app/]

![viewfinal](https://github.com/user-attachments/assets/ca1d9997-2b79-403f-ab57-0bd4fcb24da5)
![viewfinal](https://github.com/user-attachments/assets/83bff517-3946-4595-a61c-4d4b1d58dae2)
![viewfinal](https://github.com/user-attachments/assets/4b3bad68-6379-4d9c-bcfb-4b5845c00855)
![viewfinal](https://github.com/user-attachments/assets/da24d330-95ef-45e4-9f96-42c3718034b4)

## Tech stack

| Part | Choice |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 |
| Database | PostgreSQL on [Neon](https://neon.com) |
| ORM | Prisma 5 |
| Auth | JWT in an httpOnly cookie (`jose`), passwords hashed with `bcryptjs` |
| Styling | Plain CSS (`app/globals.css`) |
| Hosting | Vercel |

## Getting started

You need Node.js 20.9 or newer and a free Neon account.

```bash
# 1. install dependencies
npm install

# 2. create your env file and fill it in (see the table below)
cp .env.example .env

# 3. create the tables in your database
npx prisma db push

# 4. add the initial list of services
npm run seed

# 5. start the dev server
npm run dev
```

Then open http://localhost:3000.

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.

### Environment variables

| Name | What it is |
|---|---|
| `DATABASE_URL` | Neon connection string. Use the direct one (turn off connection pooling in the Neon console) |
| `AUTH_SECRET` | Long random string used to sign the login cookie. Generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `ADMIN_USER` | Username of the admin |
| `ADMIN_PASS` | Password of the admin |

Never commit your real `.env`. It is already listed in `.gitignore`.

## Project structure

```
app/
  page.js, about/, contact/, booking/   public pages
  login/, mine/, admin/                 login, user appointments, admin panel
  api/                                  all backend routes
components/                             client components (forms, navbar, admin panel)
lib/                                    prisma client, auth helpers, shared utils
prisma/
  schema.prisma                         database tables
  seed.js                               initial services
public/icons/                           svg icons
```

## API routes

| Method | Route | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | public | create a user account |
| POST | `/api/auth/login` | public | log in as user or admin |
| POST | `/api/auth/logout` | public | clear the session cookie |
| GET | `/api/slots?date=YYYY-MM-DD` | public | hours that are not available on a day |
| POST | `/api/appointments` | public | create an appointment |
| POST | `/api/contact` | public | save a contact message |
| PATCH | `/api/admin/appointments/:id` | admin | confirm or cancel an appointment |
| POST | `/api/admin/slots` | admin | block or unblock an hour |

## How double booking is prevented

Each active appointment stores a `slotKey` like `2026-12-05_10:00`, and that column has a unique index. If two people try to book the same hour at the same time, the database rejects the second one and the API answers with a 409. When an appointment is canceled, `slotKey` is set to `null`, so the hour becomes free again.

## Deploying to Vercel

1. Push the repo to GitHub.
2. Import it in Vercel.
3. Add the four environment variables from above in the project settings before the first deploy.
4. Deploy.

Run `npx prisma db push` and `npm run seed` once against the database you are using. If your local `.env` and Vercel point to the same Neon database, this is already done.

## Notes

- Dates are stored as plain `YYYY-MM-DD` strings (Gregorian) and shown as Jalali dates in the UI.
- There is no SMS verification, phone numbers are only checked for format.
- Ideas for later: let users cancel their own appointments, an admin view for contact messages, SMS reminders.

## Author

Yasin Torkzaban