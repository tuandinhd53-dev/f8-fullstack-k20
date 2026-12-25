import { z } from "zod";

const bookFields = {
    title: z.string().trim().min(1).max(200),
    author: z.string().trim().min(1).max(100),
    pages: z.number().int().positive(),
    quantity: z.number().int().positive(),
};

export const createBookSchema = z.strictObject({
    title: bookFields.title,
    author: bookFields.author,
    pages: bookFields.pages,
    quantity: bookFields.quantity.optional().default(1),
});

export const updateBookSchema = z.strictObject(bookFields).partial();
