import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

let tablesReady = null;

function ensureTables() {
  if (!tablesReady) {
    tablesReady = Promise.all([
      env.DB.prepare(
        "CREATE TABLE IF NOT EXISTS trips (" +
          "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
          "name TEXT NOT NULL, " +
          "province TEXT NOT NULL, " +
          "days INTEGER NOT NULL DEFAULT 1, " +
          "price INTEGER NOT NULL, " +
          "spots TEXT NOT NULL DEFAULT '[]', " +
          "plan TEXT NOT NULL DEFAULT '[]', " +
          "costs TEXT NOT NULL DEFAULT '{}')"
      ).run(),
      env.DB.prepare(
        "CREATE TABLE IF NOT EXISTS places (" +
          "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
          "province TEXT NOT NULL, " +
          "name TEXT NOT NULL, " +
          "hours TEXT NOT NULL DEFAULT '', " +
          "fee INTEGER NOT NULL DEFAULT 0)"
      ).run(),
    ]);
  }
  return tablesReady;
}

function rowToTrip(row) {
  return {
    id: row.id,
    name: row.name,
    province: row.province,
    days: row.days,
    price: row.price,
    spots: JSON.parse(row.spots || "[]"),
    plan: JSON.parse(row.plan || "[]"),
    costs: JSON.parse(row.costs || "{}"),
  };
}

const fakeTrips = [
  {
    id: 101,
    name: "ชิมอาหารเมืองหาดใหญ่",
    province: "สงขลา",
    days: 1,
    price: 300,
    spots: ["ถนนนครินทร์", "สระแก้ว"],
    plan: [
      { time: "เช้า", activity: "กินข้าวต้มปลาร้านเก่า" },
      { time: "บ่าย", activity: "เดินชิมของกินถนนนครินทร์" },
      { time: "เย็น", activity: "เดินเล่นสวนสระแก้วแล้วกลับ" },
    ],
    costs: { "ค่าเดินทาง": 120, "ค่าที่พัก": 0, "ค่าอาหาร": 130, "ค่ากิจกรรม": 50 },
  },
  {
    id: 102,
    name: "ล่องเรือชมป่าชายเลนอ่าวพังงา",
    province: "พังงา",
    days: 1,
    price: 1000,
    spots: ["อ่าวพังงา"],
    plan: [
      { time: "เช้า", activity: "ล่องเรือชมป่าชายเลนในอ่าวพังงา" },
      { time: "กลางวัน", activity: "กินอาหารท้องถิ่นริมอ่าว" },
      { time: "บ่าย", activity: "เยี่ยมหมู่บ้านประมงก่อนกลับ" },
    ],
    costs: { "ค่าเดินทาง": 400, "ค่าที่พัก": 0, "ค่าอาหาร": 300, "ค่ากิจกรรม": 300 },
  },
  {
    id: 103,
    name: "ชมพระอาทิตย์แหลมพรหมเทพ",
    province: "ภูเก็ต",
    days: 1,
    price: 2000,
    spots: ["หาดในหาน", "หาดราไวย์", "แหลมพรหมเทพ"],
    plan: [
      { time: "เช้า", activity: "เล่นน้ำที่หาดในหาน" },
      { time: "กลางวัน", activity: "กินอาหารทะเลที่หาดราไวย์" },
      { time: "เย็น", activity: "ชมพระอาทิตย์ตกที่แหลมพรหมเทพ" },
    ],
    costs: { "ค่าเดินทาง": 800, "ค่าที่พัก": 0, "ค่าอาหาร": 700, "ค่ากิจกรรม": 500 },
  },
];

app.get("/api/tripmate", async (req, res) => {
  try {
    await ensureTables();
    const budget = Number(req.query.budget) || 0;
    let result;
    if (budget > 0) {
      result = await env.DB.prepare("SELECT * FROM trips WHERE price <= ? ORDER BY id").bind(budget).all();
    } else {
      result = await env.DB.prepare("SELECT * FROM trips ORDER BY id").all();
    }
    res.json(result.results.map(rowToTrip));
  } catch (err) {
    res.status(500).json({ error: "อ่านข้อมูลจากฐานข้อมูลไม่สำเร็จ" });
  }
});

app.get("/api/tripmate/suggest", (req, res) => {
  const budget = Number(req.query.budget) || 0;
  if (budget > 0) {
    res.json(fakeTrips.filter((trip) => trip.price <= budget));
    return;
  }
  res.json(fakeTrips);
});

app.get("/api/places", async (req, res) => {
  try {
    await ensureTables();
    const province = req.query.province;
    let result;
    if (province) {
      result = await env.DB.prepare("SELECT * FROM places WHERE province = ? ORDER BY id").bind(province).all();
    } else {
      result = await env.DB.prepare("SELECT * FROM places ORDER BY id").all();
    }
    res.json(result.results);
  } catch (err) {
    res.status(500).json({ error: "อ่านข้อมูลสถานที่จากฐานข้อมูลไม่สำเร็จ" });
  }
});

app.post("/api/tripmate", async (req, res) => {
  try {
    await ensureTables();
    const { name, province, days, price, spots, plan, costs } = req.body || {};
    if (!name || !province || !price) {
      res.status(400).json({ error: "ต้องกรอก name, province และ price" });
      return;
    }
    const row = await env.DB.prepare(
      "INSERT INTO trips (name, province, days, price, spots, plan, costs) " +
        "VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING *"
    )
      .bind(
        name,
        province,
        Number(days) || 1,
        Number(price),
        JSON.stringify(Array.isArray(spots) ? spots : []),
        JSON.stringify(Array.isArray(plan) ? plan : []),
        JSON.stringify(costs && typeof costs === "object" ? costs : {})
      )
      .first();
    res.status(201).json(rowToTrip(row));
  } catch (err) {
    res.status(500).json({ error: "บันทึกข้อมูลไม่สำเร็จ" });
  }
});

app.put("/api/tripmate/:id", async (req, res) => {
  try {
    await ensureTables();
    const id = Number(req.params.id);
    const old = await env.DB.prepare("SELECT * FROM trips WHERE id = ?").bind(id).first();
    if (!old) {
      res.status(404).json({ error: "ไม่พบทริปนี้" });
      return;
    }
    const { name, province, days, price, spots, plan, costs } = req.body || {};
    const nextSpots = spots !== undefined ? (Array.isArray(spots) ? spots : []) : JSON.parse(old.spots || "[]");
    const nextPlan = plan !== undefined ? (Array.isArray(plan) ? plan : []) : JSON.parse(old.plan || "[]");
    const nextCosts = costs !== undefined && typeof costs === "object" ? costs : JSON.parse(old.costs || "{}");
    const row = await env.DB.prepare(
      "UPDATE trips SET name = ?, province = ?, days = ?, price = ?, spots = ?, plan = ?, costs = ? " +
        "WHERE id = ? RETURNING *"
    )
      .bind(
        name !== undefined ? name : old.name,
        province !== undefined ? province : old.province,
        days !== undefined ? Number(days) || 1 : old.days,
        price !== undefined ? Number(price) : old.price,
        JSON.stringify(nextSpots),
        JSON.stringify(nextPlan),
        JSON.stringify(nextCosts),
        id
      )
      .first();
    res.json(rowToTrip(row));
  } catch (err) {
    res.status(500).json({ error: "แก้ไขข้อมูลไม่สำเร็จ" });
  }
});

app.delete("/api/tripmate/:id", async (req, res) => {
  try {
    await ensureTables();
    const { meta } = await env.DB.prepare("DELETE FROM trips WHERE id = ?").bind(Number(req.params.id)).run();
    if (meta.changes === 0) {
      res.status(404).json({ error: "ไม่พบทริปนี้" });
      return;
    }
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: "ลบข้อมูลไม่สำเร็จ" });
  }
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
