import { integer, serial, timestamp, pgTable, text } from "drizzle-orm/pg-core";

export const books = pgTable("books", {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    author: text("author").notNull(),
    price: integer("price").notNull(),
    create_at: timestamp("create_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
});
