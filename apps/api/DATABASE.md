# Database Setup with Drizzle ORM

This project uses Drizzle ORM for database operations. Drizzle is a lightweight, type-safe ORM that works with existing databases without modifying them.

## Environment Setup

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Update the database credentials in `.env`:
   ```
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=presensi_db
   ```

## Available Scripts

- `pnpm db:generate` - Generate migrations from schema changes
- `pnpm db:migrate` - Run migrations
- `pnpm db:push` - Push schema changes directly to database (for development)
- `pnpm db:studio` - Open Drizzle Studio for database GUI
- `pnpm db:introspect` - Introspect existing database and generate schema

## Working with Existing Database

Since this project works with an existing database (from CI4 legacy app), use introspection:

```bash
# Introspect the existing database
pnpm db:introspect
```

This will generate schema files from your existing tables without modifying the database structure.

## Creating New Tables

1. Define your schema in `src/database/schema/`:

```typescript
import { mysqlTable, int, varchar, timestamp } from 'drizzle-orm/mysql-core';

export const yourTable = mysqlTable('your_table', {
  id: int('id').primaryKey().autoincrement(),
  name: varchar('name', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});
```

2. Export from `src/database/schema/index.ts`:

```typescript
export * from './your-table.schema';
```

## Using in Services

Inject the `DATABASE_CONNECTION` in your services:

```typescript
import { Injectable, Inject } from '@nestjs/common';
import { DATABASE_CONNECTION } from './database/database.constants';
import { users } from './database/schema';

@Injectable()
export class UsersService {
  constructor(
    @Inject(DATABASE_CONNECTION) private readonly db: any,
  ) {}

  async findAll() {
    return await this.db.select().from(users);
  }
}
```

## Important Notes

- **Drizzle is NOT a migration tool** - it works with existing databases
- Use `db:push` only in development for rapid prototyping
- For production, consider using proper migrations
- The schema definitions must match your existing table structure
- Never use `db:push` on production databases with existing data
