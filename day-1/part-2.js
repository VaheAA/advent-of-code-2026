import fs from "node:fs";

let numbers = [];
const hashMap = {};

const readFile = () => {
  fs.readFile("./ids.txt", "utf8", (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    computeLargestNumbers(data);
  });
};

const computeLargestNumbers = (data) => {
  numbers = data
    .split("\n")
    .map((num) => (num !== "" ? Number(num) : null))
    .filter((num) => num !== null);

  for (const num of numbers) {
    hashMap[num] = (hashMap[num] || 0) + 1;
  }

  const threeLargest = Object.entries(hashMap)
    .map(([key, value]) => {
      return { key: Number(key), value: Number(value) };
    })
    .sort((a, b) => b.value - a.value)
    .slice(1)
    .slice(-3);

  const keys = threeLargest.map((item) => item.key);

  const result = keys.reduce((acc, key) => acc * key, 1);
  console.log(result);
};

readFile();
