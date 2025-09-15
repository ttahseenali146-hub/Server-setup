import express from "express";
import cors from "cors";

const app = express();
app.use(cors()); // ✅ allow all origins

app.get("/percentage-calculator", (req, res) => {
  const { obtMarks, totalMarks } = req.query;
  const percentage = (Number(obtMarks) / Number(totalMarks)) * 100;
  res.send(`Your percentage is ${percentage.toFixed(2)}%`);
});
app.get("/percentage-calculator", (req, res) => {
  const { obtMarks, totalMarks } = req.query;
  const percentage = (Number(obtMarks) / Number(totalMarks)) * 100;
  res.json({ percentage: percentage.toFixed(2) + "%" }); // ✅ JSON response
});

app.listen(5050, () => {
  console.log("✅ Server is running on port 5050");
});
