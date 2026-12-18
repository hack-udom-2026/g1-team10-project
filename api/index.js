import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

const trips = [
  {
    id: 1,
    name: "ยามเย็นริมทะเลสาบน้ำจืดสงขลา",
    province: "สงขลา",
    days: 1,
    price: 600,
    spots: ["ทะเลสาบน้ำจืดสงขลา", "เกาะยอ"],
    plan: [
      { time: "บ่าย", activity: "นั่งเรือชมวิวรอบทะเลสาบ" },
      { time: "เย็น", activity: "กินข้าวแกงกะหรี่ที่เกาะยอ" },
    ],
    costs: { "ค่าเดินทาง": 200, "ค่าที่พัก": 0, "ค่าอาหาร": 250, "ค่ากิจกรรม": 150 },
  },
  {
    id: 2,
    name: "ไหว้พระวัดวังเขียว",
    province: "พัทลุง",
    days: 1,
    price: 500,
    spots: ["วัดวังเขียว", "ทะเลน้อย"],
    plan: [
      { time: "เช้า", activity: "ไหว้พระและเดินชมถ้ำในวัด" },
      { time: "บ่าย", activity: "แวะชมบัวที่ทะเลน้อย" },
    ],
    costs: { "ค่าเดินทาง": 200, "ค่าที่พัก": 0, "ค่าอาหาร": 150, "ค่ากิจกรรม": 150 },
  },
  {
    id: 3,
    name: "พักบ้านตากอากาศเกาะยาว",
    province: "พังงา",
    days: 2,
    price: 3800,
    spots: ["เกาะยาวใหญ่", "เกาะยาวน้อย"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "นั่งเรือจากท่าเรือเกาะยาว" },
      { time: "วันที่ 1 บ่าย", activity: "ปั่นจักรยานรอบเกาะ" },
      { time: "วันที่ 2 เช้า", activity: "พายเรือคายัครอบเกาะยาวน้อย" },
    ],
    costs: { "ค่าเดินทาง": 900, "ค่าที่พัก": 1600, "ค่าอาหาร": 700, "ค่ากิจกรรม": 600 },
  },
];

app.get("/api/tripmate", (req, res) => {
  const budget = Number(req.query.budget) || 0;
  if (budget > 0) {
    res.json(trips.filter((trip) => trip.price <= budget));
    return;
  }
  res.json(trips);
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
