CREATE TABLE "books" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"author" text NOT NULL,
	"pages" integer NOT NULL,
	"create_at" timestamp DEFAULT now() NOT NULL
);
