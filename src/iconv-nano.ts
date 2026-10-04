import * as iconv from "iconv-nano";

// "48656c6c6f20776f726c6421"
console.log(iconv.ascii.encode("Hello world!").toHex());
// "Hello wolrd!"
console.log(iconv.ascii.decode(Uint8Array.fromHex("48656c6c6f20776f726c6421")));

// "3dd805de"
console.log(iconv.utf16.encode("😅", { endianness: "little-endian" }).toHex());
// "😅"
console.log(iconv.utf16.decode(Uint8Array.fromHex("3dd805de")));

// "95b68e9a89bb82af"
console.log(iconv.shift_jis.encode("文字化け").toHex());
// "文字化け"
console.log(iconv.shift_jis.decode(Uint8Array.fromHex("95b68e9a89bb82af")));
