# AirNav Content Hub

A centralized web-based Content Hub for AirNav Indonesia to manage, organize, and distribute internal information efficiently. 

This project is built using Next.js, Prisma ORM, and MySQL, featuring role-based access control for managing internal content and resources.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Set up your `.env` file with the database configuration.

Push the database schema and seed the initial users:

```bash
npx prisma db push
npx prisma db seed
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
