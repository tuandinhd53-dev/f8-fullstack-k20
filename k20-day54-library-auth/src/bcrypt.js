import bcrypt from "bcrypt";

const saltRounds = 10;
const password = "f8-123";
const incorrectPassword = "f8-124";

async function main() {
    const passwordHash1 = await bcrypt.hash(password, saltRounds);
    const passwordHash2 = await bcrypt.hash(password, saltRounds);

    console.log("Hash 1:", passwordHash1);
    console.log("Hash 2:", passwordHash2);
    console.log("Hai mã băm khác nhau:", passwordHash1 !== passwordHash2);

    const correctPassword = await bcrypt.compare(password, passwordHash1);
    const incorrectPasswordMatch = await bcrypt.compare(
        incorrectPassword,
        passwordHash1,
    );

    console.log("Mật khẩu đúng:", correctPassword);
    console.log("Mật khẩu sai:", incorrectPasswordMatch);
}

main().catch((error) => {
    console.error("Lỗi khi chạy script bcrypt:", error);
    process.exitCode = 1;
});
