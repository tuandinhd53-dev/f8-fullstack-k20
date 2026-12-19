const express = require("express");

const app = express();
const port = 3000;

app.use(express.json());

app.use((req, res, next) => {
    console.log(req.method, req.originalUrl);
    next();
});
const movies = [
    { id: 1, title: "Mắt Biếc", year: 2019 },
    { id: 2, title: "Bố Già", year: 2021 },
    { id: 3, title: "Mai", year: 2024 },
];

app.get("/", (req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <title>Kho phim</title>
</head>
<body>
  <h1>Kho phim</h1>
</body>
</html>`);
});

// Trả danh sách phim; khi có query title thì lọc theo từ khóa
app.get("/movies", (req, res) => {
    const { title } = req.query;

    if (typeof title === "string" && title.trim() !== "") {
        const keyword = title.toLowerCase().trim();
        const result = movies.filter((movie) =>
            movie.title.toLowerCase().includes(keyword),
        );
        return res.status(200).json(result);
    }
    return res.status(200).json(movies);
});


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
