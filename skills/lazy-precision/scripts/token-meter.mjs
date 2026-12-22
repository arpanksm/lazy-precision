const input = process.argv.slice(2).join(" ");
const bytes = Buffer.byteLength(input, "utf8");
const approxTokens = Math.ceil(bytes / 4);

console.log(JSON.stringify({ bytes, approxTokens }, null, 2));