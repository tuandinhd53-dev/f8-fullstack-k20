import { formatBook } from "./format.mjs";
import moment from "moment";

const book = {
    id: 1,
    title: "Dế Mèn phiêu lưu ký",
    author: "Tô Hoài",
};

console.log(formatBook(book));
console.log(moment().format("DD/MM/YYYY"));
