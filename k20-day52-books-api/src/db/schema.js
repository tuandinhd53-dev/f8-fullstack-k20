import { integer, serial, text, pgTable, timestamp } from "drizzle-orm/pg-core";

export const books = pgTable("books", {
    id: serial("id").primaryKey(),
    title: text("name").notNull(),
    author: text("author").notNull(),
    pages: integer("pages").notNull(),
    quantity:integer("quantity").default(1).notNull(),
    create_at: timestamp("create_at").defaultNow().notNull(),
});
