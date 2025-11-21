# Database Setup Guide

## 1. Get Neon Database Credentials
1. Go to [Neon Console](https://console.neon.tech/).
2. Create a new project (or select an existing one).
3. On the **Dashboard**, look for the **Connection Details** section.
4. Select **Pooled connection** (recommended for serverless).
5. Copy the connection string. It should look like:
   `postgres://user:password@ep-cool-project.region.aws.neon.tech/neondb?sslmode=require`

## 2. Create Environment File
1. In the root of your project (where `package.json` is), create a new file named `.env`.
   *(Note: This file is hidden by default in some editors and ignored by git)*
2. Paste your connection string into the file like this:

```env
DATABASE_URL="postgres://user:password@ep-cool-project.region.aws.neon.tech/neondb?sslmode=require"
```

## 3. Verify
Once you've saved the `.env` file, let me know, and I will run the database migrations.
