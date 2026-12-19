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

function isValidMovies(body) {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return "Dữ liệu phim không hợp lệ";
    }

    const { title, year } = body;

    if (typeof title !== "string" || title.trim() === "") {
        return "title phải là chuỗi khác rỗng";
    }

    if (!Number.isInteger(year) || year < 1888) {
        return "year phải là số nguyên từ 1888 trở lên";
    }

    return null;
}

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

// Trả về một phim theo id; trả 404 JSON nếu id không hợp lệ hoặc không tồn tại
app.get("/movies/:id", (req, res) => {
    const movieId = Number(req.params.id);

    if (!Number.isInteger(movieId) || movieId <= 0) {
        return res.status(404).json({ message: "Không tìm thấy phim" });
    }

    const movie = movies.find((movie) => movie.id === movieId);

    if (!movie) {
        return res.status(404).json({ message: "Không tìm thấy phim" });
    }
    return res.status(200).json(movie);
});

// Kiểm tra dữ liệu đầu vào, cấp id không trùng trên RAM và thêm phim mới (trả 201 hoặc 400 JSON)
app.post("/movies", (req, res) => {
    const nextId = movies.length
        ? Math.max(...movies.map((movie) => movie.id)) + 1
        : 1;

    const error = isValidMovies(req.body);

    if (error) {
        return res.status(400).json({ message: error });
    }

    const { title, year } = req.body;

    const newMovie = {
        id: nextId,
        title: title.trim(),
        year,
    };
    movies.push(newMovie);
    return res.status(201).json(newMovie);
});

// Cập nhật thông tin phim theo id sau khi kiểm tra tồn tại và tính hợp lệ của dữ liệu gửi lên
app.put("/movies/:id", (req, res) => {
    const idMovie = Number(req.params.id);
    const movie = movies.find((movie) => movie.id === idMovie);

    if (!movie) {
        return res.status(404).json({ message: "Không tìm thấy phim" });
    }

    const error = isValidMovies(req.body);

    if (error) {
        return res.status(400).json({ message: error });
    }

    movie.title = req.body.title.trim();
    movie.year = req.body.year;

    return res.status(200).json(movie);
});

// Xóa phim theo id khỏi mảng trên RAM; trả 404 nếu không tồn tại hoặc 204 không nội dung nếu xóa thành công
app.delete("/movies/:id", (req, res) => {
    const idMovie = Number(req.params.id);
    const indexMovie = movies.findIndex((movie) => movie.id === idMovie);

    if (indexMovie === -1) {
        return res.status(404).json({ message: "Không tìm thấy phim" });
    }

    movies.splice(indexMovie, 1);
    return res.status(204).send();
});

// Demo lỗi bất ngờ trong route async
app.get("/boom", async (req, res) => {
    throw new Error("Lỗi giả lập để kiểm tra error handling");
});

app.use((req, res) => {
    res.status(404).json({ message: "Không tìm thấy đường dẫn" });
});

app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(500).json({ message: "Lỗi server" });
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
