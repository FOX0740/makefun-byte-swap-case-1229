import { readdirSync, readFileSync, writeFileSync } from "fs";
const [name] = readdirSync("/input");
writeFileSync("/output/" + name.slice(0, -2) + "out",
  readFileSync("/input/" + name, "utf8").replace(/[a-zA-Z]/g,
    (letter) => String.fromCharCode(letter.charCodeAt(0) ^ 32)));
