const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const csvPath = path.join(__dirname, "data.csv");

const result = [];

fs.createReadStream(csvPath)
  .pipe(csv())
  .on("data", (data) => result.push(data))
  .on("end", () => {
    const jsonFilePath = path.join(__dirname, "data.json");

    try {
      fs.writeFileSync(jsonFilePath, JSON.stringify(result, null, 2));
    } catch (error) {
      console.log("Error writing the JSON file", error);
    }
  })
  .on("error", (error) => {
    console.error("Error reading the csv file:", error);
  });
