DROP TABLE IF EXISTS books;

CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL CHECK (title <> ''),
  author TEXT NOT NULL CHECK (author <> ''),
  pages INTEGER CHECK (pages > 0) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO books(title , author ,pages) VALUES
 ('Harry Potter and the Philosopher''s Stone', 'J.K. Rowling', 309),
  ('Animal Farm', 'George Orwell', 112),
  ('SQL Pocket Guide', 'Jonathan Gennick', 180);
