import fs from "node:fs";

let numbers = [];
const hashMap = {};

const readFile = () => {
  fs.readFile("./ids.txt", "utf8", (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    populateHashMap(data);
  });
};

const populateHashMap = (data) => {
  numbers = data.split("\n").map(Number);
  for (const num of numbers) {
    hashMap[num] = (hashMap[num] || 0) + 1;
  }
};

readFile();
