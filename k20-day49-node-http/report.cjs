const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { formatBook } = require("./format.cjs");

const dataPath = path.join(__dirname, "data", "books.json");

async function main() {
    try {
        // Đọc dữ liệu sách
        const contentData = await fs.readFile(dataPath, "utf8");
        const books = JSON.parse(contentData);

        // Format dữ liệu sách
        const formattedBooks =
            books
                .map((book) => {
                    return formatBook(book);
                })
                .join("\n") + "\n";

        // Tạo thư mục tạm riêng

        const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "books-report-"));

        //  Tạo đường dẫn report.txt
        const reportPath = path.join(tempDir, "report.txt");

        // Ghi nội dung sách vào report.txt
        await fs.writeFile(reportPath, formattedBooks, "utf8");

        // Ghi nối thông tin hệ điều hành
        await fs.appendFile(
            reportPath,
            `Operating System: ${os.platform()}\n`,
            "utf8",
        );

        // Đọc lại file và in kết quả
        const savedReport = await fs.readFile(reportPath, "utf8");
        console.log(savedReport);
    } catch (error) {
        if (error.code === "ENOENT") {
            console.log(error.code);
            process.exitCode = 1;
            return;
        }

        console.error(error.code || error.message);
        process.exitCode = 1;
        return;
    }
}
main();
