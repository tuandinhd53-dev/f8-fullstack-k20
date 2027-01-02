import { z } from "zod";

const bookFields = {
    title: z.string().trim().min(1).max(200),
    author: z.string().trim().min(1).max(100),
    price: z.number().int().nonnegative(),
};

export const createBookSchema = z.strictObject({
    title: bookFields.title,
    author: bookFields.author,
    price: bookFields.price,
});

export const updateBookSchema = z.strictObject(bookFields).partial();
