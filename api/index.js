import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

const trips = [
  {
    id: 1,
    name: "นั่งเรือชมบึงหยงหลำ",
    province: "ยะลา",
    days: 1,
    price: 500,
    spots: ["บึงหยงหลำ", "มัสยิดกลางจังหวัดยะลา"],
    plan: [
      { time: "เช้า", activity: "เดินวนบึงถ่ายรูปสะพานไม้" },
      { time: "บ่าย", activity: "นั่งเรือชมบึงหยงหลำ" },
      { time: "เย็น", activity: "กินอาหารเมืองยะลา" },
    ],
    costs: { "ค่าเดินทาง": 200, "ค่าที่พัก": 0, "ค่าอาหาร": 200, "ค่ากิจกรรม": 100 },
  },
  {
    id: 2,
    name: "ไหว้พระวัดพระมหาธาตุ",
    province: "นครศรีธรรมราช",
    days: 1,
    price: 600,
    spots: ["วัดพระมหาธาตุวรมหาวิหาร", "ตลาดเก่าใกล้วัด"],
    plan: [
      { time: "เช้า", activity: "ไหว้พระมหาธาตุ" },
      { time: "กลางวัน", activity: "กินอาหารท้องถิ่นนครศรีธรรมราช" },
      { time: "บ่าย", activity: "เดินเที่ยวตลาดเก่า" },
    ],
    costs: { "ค่าเดินทาง": 250, "ค่าที่พัก": 0, "ค่าอาหาร": 250, "ค่ากิจกรรม": 100 },
  },
  {
    id: 3,
    name: "ล่องเรือทะเลน้อย",
    province: "พัทลุง",
    days: 1,
    price: 700,
    spots: ["ทะเลน้อย", "เขาอกยาย"],
    plan: [
      { time: "เช้า", activity: "ล่องเรือชมบัวและวัวน้ำ" },
      { time: "บ่าย", activity: "ขึ้นเขาอกยายชมวิว" },
    ],
    costs: { "ค่าเดินทาง": 250, "ค่าที่พัก": 0, "ค่าอาหาร": 200, "ค่ากิจกรรม": 250 },
  },
  {
    id: 4,
    name: "เดินเล่นหาดสมิหลา",
    province: "สงขลา",
    days: 1,
    price: 800,
    spots: ["หาดสมิหลา", "แหลมสมิหลา", "รูปปั้นนางเงือก"],
    plan: [
      { time: "เช้า", activity: "ถ่ายรูปนางเงือกที่แหลมสมิหลา" },
      { time: "บ่าย", activity: "เดินเล่นริมหาดสมิหลา" },
      { time: "เย็น", activity: "กินอาหารทะเลริมหาด" },
    ],
    costs: { "ค่าเดินทาง": 300, "ค่าที่พัก": 0, "ค่าอาหาร": 350, "ค่ากิจกรรม": 150 },
  },
  {
    id: 5,
    name: "แช่น้ำแร่ร้อนระนอง",
    province: "ระนอง",
    days: 1,
    price: 900,
    spots: ["บ่อน้ำพุร้อนระนอง"],
    plan: [
      { time: "เช้า", activity: "แช่น้ำแร่ร้อนธรรมชาติ" },
      { time: "กลางวัน", activity: "กินอาหารริมน้ำ" },
      { time: "บ่าย", activity: "เดินชมเมืองระนอง" },
    ],
    costs: { "ค่าเดินทาง": 400, "ค่าที่พัก": 0, "ค่าอาหาร": 250, "ค่ากิจกรรม": 250 },
  },
  {
    id: 6,
    name: "พักริมหาดทุ่งวัวแล่น",
    province: "ชุมพร",
    days: 2,
    price: 1200,
    spots: ["หาดทุ่งวัวแล่น", "อุทยานแห่งชาติหมู่เกาะชุมพร"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "เดินทางไปถึง เล่นน้ำที่หาด" },
      { time: "วันที่ 1 เย็น", activity: "กินอาหารทะเลริมหาด" },
      { time: "วันที่ 2 เช้า", activity: "เดินชายหาดแล้วเดินทางกลับ" },
    ],
    costs: { "ค่าเดินทาง": 400, "ค่าที่พัก": 400, "ค่าอาหาร": 300, "ค่ากิจกรรม": 100 },
  },
  {
    id: 7,
    name: "ไหว้ขอพรมัสยิดกรือเซะ",
    province: "ปัตตานี",
    days: 1,
    price: 700,
    spots: ["มัสยิดกรือเซะ", "หาดตานี"],
    plan: [
      { time: "เช้า", activity: "ไหว้ขอพรที่มัสยิดกรือเซะ" },
      { time: "บ่าย", activity: "เล่นน้ำที่หาดตานี" },
      { time: "เย็น", activity: "กินอาหารทะเลก่อนกลับ" },
    ],
    costs: { "ค่าเดินทาง": 300, "ค่าที่พัก": 0, "ค่าอาหาร": 250, "ค่ากิจกรรม": 150 },
  },
  {
    id: 8,
    name: "เที่ยวตลาดท่าเรือบ้านตากใบ",
    province: "นราธิวาส",
    days: 1,
    price: 900,
    spots: ["ตลาดท่าเรือปลายทางบ้านตากใบ", "หาดนราธิวาส"],
    plan: [
      { time: "เช้า", activity: "เดินเที่ยวตลาดท่าเรือปลายทางบ้านตากใบ" },
      { time: "บ่าย", activity: "เดินเล่นริมหาดนราธิวาส" },
      { time: "เย็น", activity: "กินอาหารท้องถิ่นแล้วกลับ" },
    ],
    costs: { "ค่าเดินทาง": 400, "ค่าที่พัก": 0, "ค่าอาหาร": 300, "ค่ากิจกรรม": 200 },
  },
  {
    id: 9,
    name: "เที่ยวเมืองเบตง",
    province: "ยะลา",
    days: 1,
    price: 1500,
    spots: ["หอนาฬิกาเบตง", "ตลาดเช้าเบตง"],
    plan: [
      { time: "เช้า", activity: "นั่งรถตู้จากเมืองยะลาไปเบตง" },
      { time: "กลางวัน", activity: "ชมหอนาฬิกา กินอาหารและของฝาก" },
      { time: "เย็น", activity: "นั่งรถตู้กลับ" },
    ],
    costs: { "ค่าเดินทาง": 900, "ค่าที่พัก": 0, "ค่าอาหาร": 300, "ค่ากิจกรรม": 300 },
  },
  {
    id: 10,
    name: "เมืองเก่าภูเก็ต",
    province: "ภูเก็ต",
    days: 2,
    price: 2500,
    spots: ["เมืองเก่าภูเก็ต", "วัดฉลอง", "พระใหญ่เมืองภูเก็ต", "จุดชมวิวเขารัง"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "เที่ยวเมืองเก่า ถ่ายรูปบ้านเก่า" },
      { time: "วันที่ 1 เย็น", activity: "ชมวิวเมืองที่จุดชมวิวเขารัง" },
      { time: "วันที่ 2 เช้า", activity: "ไหว้พระวัดฉลอง ขึ้นชมพระใหญ่" },
    ],
    costs: { "ค่าเดินทาง": 900, "ค่าที่พัก": 700, "ค่าอาหาร": 600, "ค่ากิจกรรม": 300 },
  },
  {
    id: 11,
    name: "ถ้ำมรกตและเกาะกระดาน",
    province: "ตรัง",
    days: 2,
    price: 2800,
    spots: ["เกาะมุก", "ถ้ำมรกต", "เกาะกระดาน"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "นั่งเรือไปเกาะมุก ลอยน้ำเข้าถ้ำมรกต" },
      { time: "วันที่ 1 เย็น", activity: "พักและกินข้าวริมทะเล" },
      { time: "วันที่ 2 เช้า", activity: "ไปเล่นน้ำเกาะกระดาน แล้วกลับ" },
    ],
    costs: { "ค่าเดินทาง": 800, "ค่าที่พัก": 800, "ค่าอาหาร": 600, "ค่ากิจกรรม": 600 },
  },
  {
    id: 12,
    name: "ปีนหน้าผาอ่าวไร่เลย์",
    province: "กระบี่",
    days: 2,
    price: 3000,
    spots: ["อ่าวไร่เลย์", "หาดอ่าวนาง", "ถ้ำพระนาง"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "นั่งเรือจากอ่าวนางไปอ่าวไร่เลย์" },
      { time: "วันที่ 1 บ่าย", activity: "ปีนหน้าผาชมวิวอ่าว" },
      { time: "วันที่ 2 เช้า", activity: "พายเรือคายัคเข้าถ้ำพระนาง" },
    ],
    costs: { "ค่าเดินทาง": 700, "ค่าที่พัก": 1000, "ค่าอาหาร": 600, "ค่ากิจกรรม": 700 },
  },
  {
    id: 13,
    name: "เกาะสมุย 2 วัน 1 คืน",
    province: "สุราษฎร์ธานี",
    days: 2,
    price: 3500,
    spots: ["หาดเฉวง", "หาดละไม", "หินตาหินยา"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "นั่งเรือไปเกาะสมุย เช่ามอเตอร์ไซค์" },
      { time: "วันที่ 1 บ่าย", activity: "เล่นน้ำที่หาดเฉวง" },
      { time: "วันที่ 1 เย็น", activity: "ชมหินตาหินยาที่หาดละไม" },
      { time: "วันที่ 2 เช้า", activity: "ขับรถชมวิวรอบเกาะ แล้วกลับ" },
    ],
    costs: { "ค่าเดินทาง": 800, "ค่าที่พัก": 1200, "ค่าอาหาร": 800, "ค่ากิจกรรม": 700 },
  },
  {
    id: 14,
    name: "ดำน้ำเกาะพีพี",
    province: "กระบี่",
    days: 2,
    price: 4200,
    spots: ["เกาะพีพีดอน", "เกาะพีพีเล", "อ่าวมาหยา"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "นั่งเรือจากท่าเรือกระบี่ไปเกาะพีพี" },
      { time: "วันที่ 1 เย็น", activity: "เดินชมหาดและร้านอาหารบนเกาะ" },
      { time: "วันที่ 2 เช้า", activity: "ทริปดำน้ำชมอ่าวมาหยา" },
    ],
    costs: { "ค่าเดินทาง": 1200, "ค่าที่พัก": 1200, "ค่าอาหาร": 700, "ค่ากิจกรรม": 1100 },
  },
  {
    id: 15,
    name: "คอร์สดำน้ำเกาะเต่า",
    province: "สุราษฎร์ธานี",
    days: 2,
    price: 5000,
    spots: ["เกาะเต่า", "เกาะนางยวน"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "นั่งเรือไปเกาะเต่า เรียนทฤษฎีดำน้ำ" },
      { time: "วันที่ 1 บ่าย", activity: "ฝึกทักษะในสระ" },
      { time: "วันที่ 2 เช้า", activity: "ดำน้ำจริงในทะเล แล้วกลับ" },
    ],
    costs: { "ค่าเดินทาง": 1100, "ค่าที่พัก": 1400, "ค่าอาหาร": 700, "ค่ากิจกรรม": 1800 },
  },
  {
    id: 16,
    name: "ดำน้ำหมู่เกาะสิมิลัน",
    province: "พังงา",
    days: 1,
    price: 5500,
    spots: ["หมู่เกาะสิมิลัน", "เกาะตะชั่ว"],
    plan: [
      { time: "เช้า", activity: "นั่งเรือจากท่าเรือทับลามู" },
      { time: "กลางวัน", activity: "ดำน้ำน้ำตื้น 2 จุด" },
      { time: "เย็น", activity: "นั่งเรือกลับ" },
    ],
    costs: { "ค่าเดินทาง": 2000, "ค่าที่พัก": 0, "ค่าอาหาร": 500, "ค่ากิจกรรม": 3000 },
  },
  {
    id: 17,
    name: "เกาะหลีเป๊ะ 3 วัน 2 คืน",
    province: "สตูล",
    days: 3,
    price: 6500,
    spots: ["เกาะหลีเป๊ะ", "หมู่เกาะอาดัง-ราวี"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "นั่งเรือจากท่าเรือปากบาราไปเกาะหลีเป๊ะ" },
      { time: "วันที่ 2 เช้า", activity: "เดินป่าชมวิวบนเกาะอาดัง" },
      { time: "วันที่ 3 เช้า", activity: "เล่นน้ำชายหาด แล้วกลับ" },
    ],
    costs: { "ค่าเดินทาง": 1500, "ค่าที่พัก": 2500, "ค่าอาหาร": 1200, "ค่ากิจกรรม": 1300 },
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

app.post("/api/tripmate", (req, res) => {
  const { name, province, days, price, spots, plan, costs } = req.body || {};
  if (!name || !province || !price) {
    res.status(400).json({ error: "ต้องกรอก name, province และ price" });
    return;
  }
  const trip = {
    id: trips.length > 0 ? Math.max(...trips.map((t) => t.id)) + 1 : 1,
    name,
    province,
    days: Number(days) || 1,
    price: Number(price),
    spots: Array.isArray(spots) ? spots : [],
    plan: Array.isArray(plan) ? plan : [],
    costs: costs && typeof costs === "object" ? costs : {},
  };
  trips.push(trip);
  res.status(201).json(trip);
});

app.put("/api/tripmate/:id", (req, res) => {
  const trip = trips.find((t) => t.id === Number(req.params.id));
  if (!trip) {
    res.status(404).json({ error: "ไม่พบทริปนี้" });
    return;
  }
  const { name, province, days, price, spots, plan, costs } = req.body || {};
  if (name !== undefined) trip.name = name;
  if (province !== undefined) trip.province = province;
  if (days !== undefined) trip.days = Number(days) || 1;
  if (price !== undefined) trip.price = Number(price);
  if (spots !== undefined) trip.spots = Array.isArray(spots) ? spots : trip.spots;
  if (plan !== undefined) trip.plan = Array.isArray(plan) ? plan : trip.plan;
  if (costs !== undefined && typeof costs === "object") trip.costs = costs;
  res.json(trip);
});

app.delete("/api/tripmate/:id", (req, res) => {
  const index = trips.findIndex((t) => t.id === Number(req.params.id));
  if (index === -1) {
    res.status(404).json({ error: "ไม่พบทริปนี้" });
    return;
  }
  trips.splice(index, 1);
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
