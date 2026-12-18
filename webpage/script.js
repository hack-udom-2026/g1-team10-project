// JavaScript: สิ่งที่เกิดขึ้นตอนกด

const trips = [
  {
    name: "นั่งเรือชมบึงหยงหลำ", province: "ยะลา", days: 1, price: 500, img: "images/yala-lake.svg",
    spots: ["บึงหยงหลำ", "มัสยิดกลางจังหวัดยะลา"],
    plan: [
      { time: "เช้า", activity: "เดินวนบึงถ่ายรูปสะพานไม้" },
      { time: "บ่าย", activity: "นั่งเรือชมบึงหยงหลำ" },
      { time: "เย็น", activity: "กินอาหารเมืองยะลา" },
    ],
    costs: { "ค่าเดินทาง": 200, "ค่าที่พัก": 0, "ค่าอาหาร": 200, "ค่ากิจกรรม": 100 },
  },
  {
    name: "ไหว้พระวัดพระมหาธาตุ", province: "นครศรีธรรมราช", days: 1, price: 600, img: "images/nakhon-temple.svg",
    spots: ["วัดพระมหาธาตุวรมหาวิหาร", "ตลาดเก่าใกล้วัด"],
    plan: [
      { time: "เช้า", activity: "ไหว้พระมหาธาตุ" },
      { time: "กลางวัน", activity: "กินอาหารท้องถิ่นนครศรีธรรมราช" },
      { time: "บ่าย", activity: "เดินเที่ยวตลาดเก่า" },
    ],
    costs: { "ค่าเดินทาง": 250, "ค่าที่พัก": 0, "ค่าอาหาร": 250, "ค่ากิจกรรม": 100 },
  },
  {
    name: "ล่องเรือทะเลน้อย", province: "พัทลุง", days: 1, price: 700, img: "images/phatthalung-lake.svg",
    spots: ["ทะเลน้อย", "เขาอกยาย"],
    plan: [
      { time: "เช้า", activity: "ล่องเรือชมบัวและวัวน้ำ" },
      { time: "บ่าย", activity: "ขึ้นเขาอกยายชมวิว" },
    ],
    costs: { "ค่าเดินทาง": 250, "ค่าที่พัก": 0, "ค่าอาหาร": 200, "ค่ากิจกรรม": 250 },
  },
  {
    name: "เดินเล่นหาดสมิหลา", province: "สงขลา", days: 1, price: 800, img: "images/songkhla-beach.svg",
    spots: ["หาดสมิหลา", "แหลมสมิหลา", "รูปปั้นนางเงือก"],
    plan: [
      { time: "เช้า", activity: "ถ่ายรูปนางเงือกที่แหลมสมิหลา" },
      { time: "บ่าย", activity: "เดินเล่นริมหาดสมิหลา" },
      { time: "เย็น", activity: "กินอาหารทะเลริมหาด" },
    ],
    costs: { "ค่าเดินทาง": 300, "ค่าที่พัก": 0, "ค่าอาหาร": 350, "ค่ากิจกรรม": 150 },
  },
  {
    name: "แช่น้ำแร่ร้อนระนอง", province: "ระนอง", days: 1, price: 900, img: "images/ranong-onsen.svg",
    spots: ["บ่อน้ำพุร้อนระนอง"],
    plan: [
      { time: "เช้า", activity: "แช่น้ำแร่ร้อนธรรมชาติ" },
      { time: "กลางวัน", activity: "กินอาหารริมน้ำ" },
      { time: "บ่าย", activity: "เดินชมเมืองระนอง" },
    ],
    costs: { "ค่าเดินทาง": 400, "ค่าที่พัก": 0, "ค่าอาหาร": 250, "ค่ากิจกรรม": 250 },
  },
  {
    name: "พักริมหาดทุ่งวัวแล่น", province: "ชุมพร", days: 2, price: 1200, img: "images/chumphon-bungalow.svg",
    spots: ["หาดทุ่งวัวแล่น", "อุทยานแห่งชาติหมู่เกาะชุมพร"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "เดินทางไปถึง เล่นน้ำที่หาด" },
      { time: "วันที่ 1 เย็น", activity: "กินอาหารทะเลริมหาด" },
      { time: "วันที่ 2 เช้า", activity: "เดินชายหาดแล้วเดินทางกลับ" },
    ],
    costs: { "ค่าเดินทาง": 400, "ค่าที่พัก": 400, "ค่าอาหาร": 300, "ค่ากิจกรรม": 100 },
  },
  {
    name: "เที่ยวเมืองเบตง", province: "ยะลา", days: 1, price: 1500, img: "images/betong-clock.svg",
    spots: ["หอนาฬิกาเบตง", "ตลาดเช้าเบตง"],
    plan: [
      { time: "เช้า", activity: "นั่งรถตู้จากเมืองยะลาไปเบตง" },
      { time: "กลางวัน", activity: "ชมหอนาฬิกา กินอาหารและของฝาก" },
      { time: "เย็น", activity: "นั่งรถตู้กลับ" },
    ],
    costs: { "ค่าเดินทาง": 900, "ค่าที่พัก": 0, "ค่าอาหาร": 300, "ค่ากิจกรรม": 300 },
  },
  {
    name: "ไหว้ขอพรมัสยิดกรือเซะ", province: "ปัตตานี", days: 1, price: 700,
    spots: ["มัสยิดกรือเซะ", "หาดตานี"],
    plan: [
      { time: "เช้า", activity: "ไหว้ขอพรที่มัสยิดกรือเซะ" },
      { time: "บ่าย", activity: "เล่นน้ำที่หาดตานี" },
      { time: "เย็น", activity: "กินอาหารทะเลก่อนกลับ" },
    ],
    costs: { "ค่าเดินทาง": 300, "ค่าที่พัก": 0, "ค่าอาหาร": 250, "ค่ากิจกรรม": 150 },
  },
  {
    name: "เที่ยวตลาดท่าเรือบ้านตากใบ", province: "นราธิวาส", days: 1, price: 900,
    spots: ["ตลาดท่าเรือปลายทางบ้านตากใบ", "หาดนราธิวาส"],
    plan: [
      { time: "เช้า", activity: "เดินเที่ยวตลาดท่าเรือปลายทางบ้านตากใบ" },
      { time: "บ่าย", activity: "เดินเล่นริมหาดนราธิวาส" },
      { time: "เย็น", activity: "กินอาหารท้องถิ่นแล้วกลับ" },
    ],
    costs: { "ค่าเดินทาง": 400, "ค่าที่พัก": 0, "ค่าอาหาร": 300, "ค่ากิจกรรม": 200 },
  },
  {
    name: "เมืองเก่าภูเก็ต", province: "ภูเก็ต", days: 2, price: 2500, img: "images/phuket-oldtown.svg",
    spots: ["เมืองเก่าภูเก็ต", "วัดฉลอง", "พระใหญ่เมืองภูเก็ต", "จุดชมวิวเขารัง"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "เที่ยวเมืองเก่า ถ่ายรูปบ้านเก่า" },
      { time: "วันที่ 1 เย็น", activity: "ชมวิวเมืองที่จุดชมวิวเขารัง" },
      { time: "วันที่ 2 เช้า", activity: "ไหว้พระวัดฉลอง ขึ้นชมพระใหญ่" },
    ],
    costs: { "ค่าเดินทาง": 900, "ค่าที่พัก": 700, "ค่าอาหาร": 600, "ค่ากิจกรรม": 300 },
  },
  {
    name: "ถ้ำมรกตและเกาะกระดาน", province: "ตรัง", days: 2, price: 2800, img: "images/trang-cave.svg",
    spots: ["เกาะมุก", "ถ้ำมรกต", "เกาะกระดาน"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "นั่งเรือไปเกาะมุก ลอยน้ำเข้าถ้ำมรกต" },
      { time: "วันที่ 1 เย็น", activity: "พักและกินข้าวริมทะเล" },
      { time: "วันที่ 2 เช้า", activity: "ไปเล่นน้ำเกาะกระดาน แล้วกลับ" },
    ],
    costs: { "ค่าเดินทาง": 800, "ค่าที่พัก": 800, "ค่าอาหาร": 600, "ค่ากิจกรรม": 600 },
  },
  {
    name: "ปีนหน้าผาอ่าวไร่เลย์", province: "กระบี่", days: 2, price: 3000, img: "images/krabi-cliff.svg",
    spots: ["อ่าวไร่เลย์", "หาดอ่าวนาง", "ถ้ำพระนาง"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "นั่งเรือจากอ่าวนางไปอ่าวไร่เลย์" },
      { time: "วันที่ 1 บ่าย", activity: "ปีนหน้าผาชมวิวอ่าว" },
      { time: "วันที่ 2 เช้า", activity: "พายเรือคายัคเข้าถ้ำพระนาง" },
    ],
    costs: { "ค่าเดินทาง": 700, "ค่าที่พัก": 1000, "ค่าอาหาร": 600, "ค่ากิจกรรม": 700 },
  },
  {
    name: "เกาะสมุย 2 วัน 1 คืน", province: "สุราษฎร์ธานี", days: 2, price: 3500, img: "images/samui-palm.svg",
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
    name: "ดำน้ำเกาะพีพี", province: "กระบี่", days: 2, price: 4200, img: "images/phi-phi-dive.svg",
    spots: ["เกาะพีพีดอน", "เกาะพีพีเล", "อ่าวมาหยา"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "นั่งเรือจากท่าเรือกระบี่ไปเกาะพีพี" },
      { time: "วันที่ 1 เย็น", activity: "เดินชมหาดและร้านอาหารบนเกาะ" },
      { time: "วันที่ 2 เช้า", activity: "ทริปดำน้ำชมอ่าวมาหยา" },
    ],
    costs: { "ค่าเดินทาง": 1200, "ค่าที่พัก": 1200, "ค่าอาหาร": 700, "ค่ากิจกรรม": 1100 },
  },
  {
    name: "คอร์สดำน้ำเกาะเต่า", province: "สุราษฎร์ธานี", days: 2, price: 5000, img: "images/ko-tao-dive.svg",
    spots: ["เกาะเต่า", "เกาะนางยวน"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "นั่งเรือไปเกาะเต่า เรียนทฤษฎีดำน้ำ" },
      { time: "วันที่ 1 บ่าย", activity: "ฝึกทักษะในสระ" },
      { time: "วันที่ 2 เช้า", activity: "ดำน้ำจริงในทะเล แล้วกลับ" },
    ],
    costs: { "ค่าเดินทาง": 1100, "ค่าที่พัก": 1400, "ค่าอาหาร": 700, "ค่ากิจกรรม": 1800 },
  },
  {
    name: "ดำน้ำหมู่เกาะสิมิลัน", province: "พังงา", days: 1, price: 5500, img: "images/similan.svg",
    spots: ["หมู่เกาะสิมิลัน", "เกาะตะชั่ว"],
    plan: [
      { time: "เช้า", activity: "นั่งเรือจากท่าเรือทับลามู" },
      { time: "กลางวัน", activity: "ดำน้ำน้ำตื้น 2 จุด" },
      { time: "เย็น", activity: "นั่งเรือกลับ" },
    ],
    costs: { "ค่าเดินทาง": 2000, "ค่าที่พัก": 0, "ค่าอาหาร": 500, "ค่ากิจกรรม": 3000 },
  },
  {
    name: "เกาะหลีเป๊ะ 3 วัน 2 คืน", province: "สตูล", days: 3, price: 6500, img: "images/lipe-sunset.svg",
    spots: ["เกาะหลีเป๊ะ", "หมู่เกาะอาดัง-ราวี"],
    plan: [
      { time: "วันที่ 1 เช้า", activity: "นั่งเรือจากท่าเรือปากบาราไปเกาะหลีเป๊ะ" },
      { time: "วันที่ 2 เช้า", activity: "เดินป่าชมวิวบนเกาะอาดัง" },
      { time: "วันที่ 3 เช้า", activity: "เล่นน้ำชายหาด แล้วกลับ" },
    ],
    costs: { "ค่าเดินทาง": 1500, "ค่าที่พัก": 2500, "ค่าอาหาร": 1200, "ค่ากิจกรรม": 1300 },
  },
];

trips.sort((a, b) => a.price - b.price);

const budgetBox = document.getElementById("budget");
const daysBox = document.getElementById("days");
const provinceBox = document.getElementById("province");
const resultBox = document.getElementById("result");

function daysText(days) {
  return days === 1 ? "1 วัน" : `${days} วัน ${days - 1} คืน`;
}

function detailHtml(trip) {
  let plan = "";
  for (const step of trip.plan) {
    plan += `<tr><td>${step.time}</td><td>${step.activity}</td></tr>`;
  }
  let costs = "";
  let total = 0;
  for (const key in trip.costs) {
    costs += `<tr><td>${key}</td><td>${trip.costs[key].toLocaleString("th-TH")} บาท</td></tr>`;
    total += trip.costs[key];
  }
  costs += `<tr><td><b>รวมต่อคน</b></td><td><b>${total.toLocaleString("th-TH")} บาท</b></td></tr>`;
  let stayList = "";
  for (const stay of stays) {
    if (stay.province !== trip.province) continue;
    stayList += `<li>${stay.name} · ${stay.area} · ประมาณ ${stay.price.toLocaleString("th-TH")} บาท/คืน</li>`;
  }
  if (stayList === "") stayList = "<li>ยังไม่มีที่พักแนะนำในจังหวัดนี้</li>";
  let placeList = "";
  for (const province of places) {
    if (province.name !== trip.province) continue;
    for (const spot of province.spots) {
      placeList += `<li><a href="https://www.google.com/search?q=${encodeURIComponent(spot)}" target="_blank" rel="noopener">${spot}</a></li>`;
    }
  }
  if (placeList === "") placeList = "<li>ยังไม่มีข้อมูลสถานที่ในจังหวัดนี้</li>";
  return `<h4>ตารางเที่ยว</h4><table>${plan}</table>
          <h4>ค่าใช้จ่ายแยกหมวด (ต่อคน)</h4><table>${costs}</table>
          <h4>สถานที่ท่องเที่ยวในจังหวัด${trip.province}</h4><ul>${placeList}</ul>
          <h4>ที่พักแนะนำในจังหวัด${trip.province}</h4><ul>${stayList}</ul>`;
}

function toggleDetail(btn) {
  const box = btn.parentElement.querySelector(".detail");
  const open = box.classList.toggle("open");
  btn.textContent = open ? "ปิดรายละเอียด" : "ดูรายละเอียด";
}

function show() {
  const budget = Math.max(0, Number(budgetBox.value) || 0);
  const days = Number(daysBox.value);
  const province = provinceBox.value;
  if (province === "") {
    document.getElementById("list").innerHTML = "";
    resultBox.textContent = "เลือกจังหวัดด้านบนก่อน แล้วทริปกับรายละเอียดจะขึ้นมาเอง";
    return;
  }
  let html = "";
  let count = 0;
  for (const trip of trips) {
    if (trip.province !== province) continue;
    if (budget > 0 && trip.price > budget) continue;
    if (days > 0 && trip.days > days) continue;
    count++;
    html += `<div class="card" style="animation-delay: ${(count - 1) * 70}ms">
      <h3>${trip.name} · ${trip.province}</h3>
      <p class="price">ประมาณ ${trip.price.toLocaleString("th-TH")} บาท/คน · ${daysText(trip.days)}</p>
      <p class="spots">สถานที่: ${trip.spots
        .map((spot) => `<a href="https://www.google.com/search?q=${encodeURIComponent(spot)}" target="_blank" rel="noopener">${spot}</a>`)
        .join(", ")}</p>
      <button class="detail-btn" onclick="toggleDetail(this)">ดูรายละเอียด</button>
      <div class="detail">${detailHtml(trip)}</div>
    </div>`;
  }
  document.getElementById("list").innerHTML = html;
  const budgetText = budget > 0 ? `งบไม่เกิน ${budget.toLocaleString("th-TH")} บาท` : "ทุกงบ";
  const daysText2 = days > 0 ? `มีเวลาไม่เกิน ${days} วัน` : "ทุกจำนวนวัน";
  if (count === 0) {
    resultBox.textContent = `จังหวัด${province}ยังไม่มีทริปที่ตรงกับงบหรือจำนวนวัน ลองแก้ตัวเลขดู`;
  } else {
    resultBox.textContent = `จังหวัด${province} · ${budgetText} · ${daysText2} เจอ ${count} ทริป`;
  }
}

document.getElementById("searchBtn").addEventListener("click", show);
budgetBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") show();
});
daysBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") show();
});
provinceBox.addEventListener("change", show);

const stays = [
  { name: "โฮมสเตย์ริมบึงหยงหลำ", province: "ยะลา", area: "อ.เมือง", type: "โฮมสเตย์", price: 600 },
  { name: "โรงแรมใจกลางเมืองเบตง", province: "ยะลา", area: "อ.เบตง", type: "โรงแรม", price: 900 },
  { name: "โรงแรมใกล้วัดพระมหาธาตุ", province: "นครศรีธรรมราช", area: "อ.เมือง", type: "โรงแรม", price: 700 },
  { name: "รีสอร์ตหาดขนอม", province: "นครศรีธรรมราช", area: "อ.ขนอม", type: "รีสอร์ต", price: 1200 },
  { name: "โฮมสเตย์ทะเลน้อย", province: "พัทลุง", area: "อ.ควนขนุน", type: "โฮมสเตย์", price: 500 },
  { name: "โรงแรมตลาดเมืองพัทลุง", province: "พัทลุง", area: "อ.เมือง", type: "โรงแรม", price: 600 },
  { name: "โรงแรมริมหาดสมิหลา", province: "สงขลา", area: "อ.เมือง", type: "โรงแรม", price: 1200 },
  { name: "โฮมสเตย์เกาะยอ", province: "สงขลา", area: "เกาะยอ", type: "โฮมสเตย์", price: 800 },
  { name: "รีสอร์ตบ่อน้ำพุร้อน", province: "ระนอง", area: "อ.เมือง", type: "รีสอร์ต", price: 1000 },
  { name: "โฮมสเตย์เกาะกำ", province: "ระนอง", area: "เกาะกำ", type: "โฮมสเตย์", price: 700 },
  { name: "รีสอร์ตหาดทุ่งวัวแล่น", province: "ชุมพร", area: "หาดทุ่งวัวแล่น", type: "รีสอร์ต", price: 900 },
  { name: "โฮมสเตย์ใกล้ตัวเมืองชุมพร", province: "ชุมพร", area: "อ.เมือง", type: "โฮมสเตย์", price: 500 },
  { name: "รีสอร์ตหาดปากเมนง", province: "ตรัง", area: "หาดปากเมนง", type: "รีสอร์ต", price: 1000 },
  { name: "โรงแรมตัวเมืองตรัง", province: "ตรัง", area: "อ.เมือง", type: "โรงแรม", price: 700 },
  { name: "โรงแรมหาดป่าตอง", province: "ภูเก็ต", area: "หาดป่าตอง", type: "โรงแรม", price: 2000 },
  { name: "โฮสเทลเมืองเก่าภูเก็ต", province: "ภูเก็ต", area: "เมืองเก่าภูเก็ต", type: "โฮสเทล", price: 700 },
  { name: "รีสอร์ตเกาะยาว", province: "พังงา", area: "เกาะยาว", type: "รีสอร์ต", price: 1800 },
  { name: "โฮมสเตย์อ่าวพังงา", province: "พังงา", area: "อ.เมือง", type: "โฮมสเตย์", price: 800 },
  { name: "โรงแรมอ่าวนาง", province: "กระบี่", area: "อ.เมือง", type: "โรงแรม", price: 1500 },
  { name: "รีสอร์ตอ่าวไร่เลย์", province: "กระบี่", area: "อ่าวไร่เลย์", type: "รีสอร์ต", price: 2000 },
  { name: "รีสอร์ตหาดเฉวง", province: "สุราษฎร์ธานี", area: "เกาะสมุย", type: "รีสอร์ต", price: 2500 },
  { name: "โฮสเทลเกาะพะงัน", province: "สุราษฎร์ธานี", area: "เกาะพะงัน", type: "โฮสเทล", price: 800 },
  { name: "รีสอร์ตเกาะหลีเป๊ะ", province: "สตูล", area: "เกาะหลีเป๊ะ", type: "รีสอร์ต", price: 2500 },
  { name: "โฮมสเตย์ท่าเรือปากบารา", province: "สตูล", area: "ท่าเรือปากบารา", type: "โฮมสเตย์", price: 900 },
  { name: "โฮมสเตย์ริมหาดตานี", province: "ปัตตานี", area: "หาดตานี", type: "โฮมสเตย์", price: 600 },
  { name: "โรงแรมตัวเมืองปัตตานี", province: "ปัตตานี", area: "อ.เมือง", type: "โรงแรม", price: 700 },
  { name: "โรงแรมใกล้หาดนราธิวาส", province: "นราธิวาส", area: "อ.เมือง", type: "โรงแรม", price: 800 },
  { name: "โฮมสเตย์บ้านตากใบ", province: "นราธิวาส", area: "อ.ตากใบ", type: "โฮมสเตย์", price: 600 },
];

const places = [
  { name: "กระบี่", spots: ["อ่าวไร่เลย์", "เกาะพีพี", "ถ้ำพระนาง", "หาดอ่าวนาง", "เกาะฮ่องอิสลานด์", "เกาะปอดะ", "ธารโบกขรณี"] },
  { name: "ชุมพร", spots: ["หาดทุ่งวัวแล่น", "เกาะลางกากาว", "น้ำตกเหวน้ำเย็น", "อุทยานแห่งชาติหมู่เกาะชุมพร", "อนุสาวรีย์พระยาชุมพร"] },
  { name: "ตรัง", spots: ["เกาะมุก (ถ้ำมรกต)", "สะพานท่าแหลม", "เกาะกระดาน", "เกาะรอก", "หาดปากเมนง", "ถ้ำเล"] },
  { name: "นครศรีธรรมราช", spots: ["วัดพระมหาธาตุวรมหาวิหาร", "อุทยานแห่งชาติเขาหลวง", "หาดขนอม", "อุทยานแห่งชาติหาดขนอม-หมู่เกาะทะเลใต้"] },
  { name: "นราธิวาส", spots: ["หาดนราธิวาส", "มัสยิดจามียาอิสลามีเยาะ", "ตลาดท่าเรือปลายทางบ้านตากใบ", "ตลาดชายแดนสุไหงโก-ลก"] },
  { name: "ปัตตานี", spots: ["มัสยิดกรือเซะ", "หาดตานี"] },
  { name: "พังงา", spots: ["อ่าวพังงา", "เกาะเจมส์บอนด์ (เขาพิงกัน)", "หมู่เกาะสิมิลัน", "เกาะตะชั่ว", "หมู่เกาะสุริน", "เกาะยาว", "อุทยานแห่งชาติศรีพังงา"] },
  { name: "พัทลุง", spots: ["ทะเลน้อย", "เขาอกยาย", "วัดวังเขียว", "อุทยานแห่งชาติเขาปู่-เขาย่า"] },
  { name: "ภูเก็ต", spots: ["หาดป่าตอง", "หาดกะตะ", "หาดกะรน", "หาดในหาน", "พระใหญ่เมืองภูเก็ต", "วัดฉลอง", "วัดพระทอง", "เมืองเก่าภูเก็ต", "จุดชมวิวเขารัง"] },
  { name: "ระนอง", spots: ["บ่อน้ำพุร้อนระนอง", "เกาะกำ", "หาดแหลมงอบ"] },
  { name: "สงขลา", spots: ["หาดสมิหลา", "แหลมสมิหลา (รูปปั้นนางเงือก)", "เกาะยอ", "ทะเลสาบน้ำจืดสงขลา", "สระแก้ว", "สวนสัตว์กาญจนาภิเษก", "ถนนนครินทร์", "เมืองเก่าสงขลา"] },
  { name: "สตูล", spots: ["เกาะหลีเป๊ะ", "หมู่เกาะอาดัง-ราวี", "เกาะตะรุเตา", "เกาะไข่", "อุทยานแห่งชาติตะรุเตา"] },
  { name: "สุราษฎร์ธานี", spots: ["เกาะสมุย", "หาดเฉวง", "หาดละไม", "หินตาหินยา", "เกาะพะงัน", "เกาะเต่า", "เกาะนางยวน", "อุทยานแห่งชาติหมู่เกาะอ่างทอง", "วัดพระบรมธาตุไชยา"] },
  { name: "ยะลา", spots: ["บึงหยงหลำ", "มัสยิดกลางจังหวัดยะลา", "ถ้ำลับแล", "เมืองเบตง", "หอนาฬิกาเบตง"] },
];

show();

const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  themeBtn.textContent = dark ? "โหมดกลางวัน" : "โหมดกลางคืน";
});
