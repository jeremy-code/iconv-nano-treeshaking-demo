import iconv from "iconv-lite";

// "48656c6c6f20776f726c6421"
console.log(iconv.encode("Hello world!", "ascii").toString("hex"));
// "Hello world!"
console.log(
  iconv.decode(Buffer.from("48656c6c6f20776f726c6421", "hex"), "ascii"),
);

// "3dd805de"
console.log(iconv.encode("😅", "utf16le").toString("hex"));
// "😅"
console.log(iconv.decode(Buffer.from("3dd805de", "hex"), "utf16le"));

// "95b68e9a89bb82af"
console.log(iconv.encode("文字化け", "shiftjis").toString("hex"));
// "文字化け"
console.log(iconv.decode(Buffer.from("95b68e9a89bb82af", "hex"), "shiftjis"));
