const trips = [];

const budgetBox = document.getElementById("budget");
const daysBox = document.getElementById("days");
const dayList = document.getElementById("dayList");
const provinceBox = document.getElementById("province");
const resultBox = document.getElementById("result");
const placeTitle = document.getElementById("placeTitle");
const placeBox = document.getElementById("placeBox");
const suggestTitle = document.getElementById("suggestTitle");
const suggestBox = document.getElementById("suggestBox");
const stayTitle = document.getElementById("stayTitle");
const stayBox = document.getElementById("stayBox");
const routeTitle = document.getElementById("routeTitle");
const routeBox = document.getElementById("routeBox");

const navbar = document.getElementById("navbar");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const toTopBtn = document.getElementById("toTop");
const destGrid = document.getElementById("destGrid");
const gemsGrid = document.getElementById("gemsGrid");

function daysText(days) {
  return days === 1 ? "1 วัน" : `${days} วัน ${days - 1} คืน`;
}

function updateDayOptions() {
  const budget = Math.max(0, Number(budgetBox.value) || 0);
  let pool = trips;
  if (budget > 0) pool = trips.filter((t) => t.price <= budget);
  const seen = [];
  for (const trip of pool) {
    if (!seen.includes(trip.days)) seen.push(trip.days);
  }
  seen.sort((a, b) => a - b);
  let html = "";
  for (const d of seen) {
    html += `<option value="${d}">${daysText(d)}</option>`;
  }
  dayList.innerHTML = html;
}

function detailHtml(trip) {
  let plan = "";
  for (const step of trip.plan || []) {
    plan += `<tr><td>${step.time}</td><td>${step.activity}</td></tr>`;
  }
  if (plan === "") plan = `<tr><td colspan="2">ยังไม่มีตารางเที่ยว</td></tr>`;
  let costs = "";
  let total = 0;
  const costObj = trip.costs || {};
  for (const key in costObj) {
    costs += `<tr><td>${key}</td><td>${costObj[key].toLocaleString("th-TH")} บาท</td></tr>`;
    total += costObj[key];
  }
  if (costs === "") costs = `<tr><td>ยังไม่มีข้อมูลค่าใช้จ่าย</td><td>-</td></tr>`;
  costs += `<tr><td><b>รวมต่อคน</b></td><td><b>${total.toLocaleString("th-TH")} บาท</b></td></tr>`;
  let staySection = "";
  if (trip.days > 1) {
    let stayList = "";
    for (const stay of stays) {
      if (stay.province !== trip.province) continue;
      stayList += `<li>${stay.name} · ${stay.area} · เช็คอิน ${stay.checkin} เช็คเอาท์ ${stay.checkout} · ประมาณ ${stay.price.toLocaleString("th-TH")} บาท/คืน</li>`;
    }
    if (stayList === "") stayList = "<li>ยังไม่มีที่พักแนะนำในจังหวัดนี้</li>";
    staySection = `<h4>ที่พักแนะนำในจังหวัด${trip.province}</h4><ul>${stayList}</ul>`;
  }
  return `<h4>ตารางเที่ยว</h4><table>${plan}</table>
          <h4>ค่าใช้จ่ายแยกหมวด (ต่อคน)</h4><table>${costs}</table>
          <h4>สถานที่ท่องเที่ยวในจังหวัด${trip.province}</h4>${placeTableHtml(trip.province)}
          ${staySection}`;
}

function toggleDetail(btn) {
  const box = btn.closest(".card").querySelector(".detail");
  const open = box.classList.toggle("open");
  btn.textContent = open ? "ปิดรายละเอียด" : "ดูรายละเอียด";
}

function show() {
  renderPlaces();
  renderStays();
  renderRoutes();
  const budget = Math.max(0, Number(budgetBox.value) || 0);
  const province = provinceBox.value;
  if (province === "" && budget === 0) {
    document.getElementById("list").innerHTML = "";
    resultBox.textContent = "เลือกจังหวัด หรือใส่งบ แล้วกดค้นหา";
    return;
  }
  let html = "";
  let count = 0;
  for (const trip of trips) {
    if (province !== "" && trip.province !== province) continue;
    if (budget > 0 && trip.price > budget) continue;
    count++;
    const spotText = (trip.spots || [])
      .map((spot) => `<a href="https://www.google.com/search?q=${encodeURIComponent(spot)}" target="_blank" rel="noopener">${spot}</a>`)
      .join(", ");
    html += `<div class="card" style="animation-delay: ${(count - 1) * 70}ms">
      <h3>${trip.name} · ${trip.province}</h3>
      <p class="price">ประมาณ ${trip.price.toLocaleString("th-TH")} บาท/คน · ${daysText(trip.days)}</p>
      <p class="spots">สถานที่: ${spotText === "" ? "ยังไม่ระบุ" : spotText}</p>
      <div class="btns">
        <button class="detail-btn" onclick="toggleDetail(this)">ดูรายละเอียด</button>
        <button class="detail-btn edit" onclick="startEdit(${trip.id})">แก้ไข</button>
        <button class="detail-btn del" onclick="deleteTrip(${trip.id})">ลบ</button>
      </div>
      <div class="detail">${detailHtml(trip)}</div>
    </div>`;
  }
  document.getElementById("list").innerHTML = html;
  const provinceText = province === "" ? "ทุกจังหวัด" : `จังหวัด${province}`;
  const budgetText = budget > 0 ? `งบไม่เกิน ${budget.toLocaleString("th-TH")} บาท` : "ทุกงบ";
  if (count === 0) {
    resultBox.textContent = `${provinceText}ยังไม่มีทริปที่ตรงกับงบ ลองแก้ตัวเลขดู`;
  } else {
    resultBox.textContent = `${provinceText} · ${budgetText} · เจอ ${count} ทริป`;
  }
}

document.getElementById("searchBtn").addEventListener("click", show);
budgetBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") show();
});
budgetBox.addEventListener("input", updateDayOptions);
daysBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") show();
});
daysBox.addEventListener("change", show);
provinceBox.addEventListener("change", show);

const stays = [
  { name: "โฮมสเตย์ริมบึงหยงหลำ", province: "ยะลา", area: "อ.เมือง", type: "โฮมสเตย์", price: 600, checkin: "13:00", checkout: "11:00" },
  { name: "โรงแรมใจกลางเมืองเบตง", province: "ยะลา", area: "อ.เบตง", type: "โรงแรม", price: 900, checkin: "14:00", checkout: "12:00" },
  { name: "โรงแรมใกล้วัดพระมหาธาตุ", province: "นครศรีธรรมราช", area: "อ.เมือง", type: "โรงแรม", price: 700, checkin: "14:00", checkout: "12:00" },
  { name: "รีสอร์ตหาดขนอม", province: "นครศรีธรรมราช", area: "อ.ขนอม", type: "รีสอร์ต", price: 1200, checkin: "15:00", checkout: "12:00" },
  { name: "โฮมสเตย์ทะเลน้อย", province: "พัทลุง", area: "อ.ควนขนุน", type: "โฮมสเตย์", price: 500, checkin: "13:00", checkout: "11:00" },
  { name: "โรงแรมตลาดเมืองพัทลุง", province: "พัทลุง", area: "อ.เมือง", type: "โรงแรม", price: 600, checkin: "14:00", checkout: "12:00" },
  { name: "โรงแรมริมหาดสมิหลา", province: "สงขลา", area: "อ.เมือง", type: "โรงแรม", price: 1200, checkin: "14:00", checkout: "12:00" },
  { name: "โฮมสเตย์เกาะยอ", province: "สงขลา", area: "เกาะยอ", type: "โฮมสเตย์", price: 800, checkin: "13:00", checkout: "11:00" },
  { name: "รีสอร์ตบ่อน้ำพุร้อน", province: "ระนอง", area: "อ.เมือง", type: "รีสอร์ต", price: 1000, checkin: "15:00", checkout: "12:00" },
  { name: "โฮมสเตย์เกาะกำ", province: "ระนอง", area: "เกาะกำ", type: "โฮมสเตย์", price: 700, checkin: "13:00", checkout: "11:00" },
  { name: "รีสอร์ตหาดทุ่งวัวแล่น", province: "ชุมพร", area: "หาดทุ่งวัวแล่น", type: "รีสอร์ต", price: 900, checkin: "15:00", checkout: "12:00" },
  { name: "โฮมสเตย์ใกล้ตัวเมืองชุมพร", province: "ชุมพร", area: "อ.เมือง", type: "โฮมสเตย์", price: 500, checkin: "13:00", checkout: "11:00" },
  { name: "รีสอร์ตหาดปากเมนง", province: "ตรัง", area: "หาดปากเมนง", type: "รีสอร์ต", price: 1000, checkin: "15:00", checkout: "12:00" },
  { name: "โรงแรมตัวเมืองตรัง", province: "ตรัง", area: "อ.เมือง", type: "โรงแรม", price: 700, checkin: "14:00", checkout: "12:00" },
  { name: "โรงแรมหาดป่าตอง", province: "ภูเก็ต", area: "หาดป่าตอง", type: "โรงแรม", price: 2000, checkin: "14:00", checkout: "12:00" },
  { name: "โฮสเทลเมืองเก่าภูเก็ต", province: "ภูเก็ต", area: "เมืองเก่าภูเก็ต", type: "โฮสเทล", price: 700, checkin: "ตลอด 24 ชม.", checkout: "12:00" },
  { name: "รีสอร์ตเกาะยาว", province: "พังงา", area: "เกาะยาว", type: "รีสอร์ต", price: 1800, checkin: "15:00", checkout: "12:00" },
  { name: "โฮมสเตย์อ่าวพังงา", province: "พังงา", area: "อ.เมือง", type: "โฮมสเตย์", price: 800, checkin: "13:00", checkout: "11:00" },
  { name: "โรงแรมอ่าวนาง", province: "กระบี่", area: "อ.เมือง", type: "โรงแรม", price: 1500, checkin: "14:00", checkout: "12:00" },
  { name: "รีสอร์ตอ่าวไร่เลย์", province: "กระบี่", area: "อ่าวไร่เลย์", type: "รีสอร์ต", price: 2000, checkin: "15:00", checkout: "12:00" },
  { name: "รีสอร์ตหาดเฉวง", province: "สุราษฎร์ธานี", area: "เกาะสมุย", type: "รีสอร์ต", price: 2500, checkin: "15:00", checkout: "12:00" },
  { name: "โฮสเทลเกาะพะงัน", province: "สุราษฎร์ธานี", area: "เกาะพะงัน", type: "โฮสเทล", price: 800, checkin: "ตลอด 24 ชม.", checkout: "12:00" },
  { name: "รีสอร์ตเกาะหลีเป๊ะ", province: "สตูล", area: "เกาะหลีเป๊ะ", type: "รีสอร์ต", price: 2500, checkin: "15:00", checkout: "12:00" },
  { name: "โฮมสเตย์ท่าเรือปากบารา", province: "สตูล", area: "ท่าเรือปากบารา", type: "โฮมสเตย์", price: 900, checkin: "13:00", checkout: "11:00" },
  { name: "โฮมสเตย์ริมหาดตานี", province: "ปัตตานี", area: "หาดตานี", type: "โฮมสเตย์", price: 600, checkin: "13:00", checkout: "11:00" },
  { name: "โรงแรมตัวเมืองปัตตานี", province: "ปัตตานี", area: "อ.เมือง", type: "โรงแรม", price: 700, checkin: "14:00", checkout: "12:00" },
  { name: "โรงแรมใกล้หาดนราธิวาส", province: "นราธิวาส", area: "อ.เมือง", type: "โรงแรม", price: 800, checkin: "14:00", checkout: "12:00" },
  { name: "โฮมสเตย์บ้านตากใบ", province: "นราธิวาส", area: "อ.ตากใบ", type: "โฮมสเตย์", price: 600, checkin: "13:00", checkout: "11:00" },
  { name: "โรงแรมริมสวนสาธารณะ", province: "ยะลา", area: "อ.เมือง", type: "โรงแรม", price: 800, checkin: "14:00", checkout: "12:00" },
  { name: "โฮมสเตย์เชิงเขาเบตง", province: "ยะลา", area: "อ.เบตง", type: "โฮมสเตย์", price: 700, checkin: "13:00", checkout: "11:00" },
  { name: "โฮสเทลใกล้สถานีรถไฟ", province: "นครศรีธรรมราช", area: "อ.เมือง", type: "โฮสเทล", price: 450, checkin: "ตลอด 24 ชม.", checkout: "12:00" },
  { name: "รีสอร์ตเชิงเขาหลวง", province: "นครศรีธรรมราช", area: "อ.ลานสกา", type: "รีสอร์ต", price: 1100, checkin: "15:00", checkout: "12:00" },
  { name: "บ้านพักวิวทะเลน้อย", province: "พัทลุง", area: "อ.ควนขนุน", type: "โฮมสเตย์", price: 650, checkin: "13:00", checkout: "11:00" },
  { name: "โรงแรมใกล้สถานีขนส่งพัทลุง", province: "พัทลุง", area: "อ.เมือง", type: "โรงแรม", price: 550, checkin: "14:00", checkout: "12:00" },
  { name: "โฮสเทลย่านเมืองเก่า", province: "สงขลา", area: "อ.เมือง", type: "โฮสเทล", price: 500, checkin: "ตลอด 24 ชม.", checkout: "12:00" },
  { name: "รีสอร์ตชายหาดแหลมสมิหลา", province: "สงขลา", area: "อ.สิงหนคร", type: "รีสอร์ต", price: 1400, checkin: "15:00", checkout: "12:00" },
  { name: "โรงแรมริมน้ำระนอง", province: "ระนอง", area: "อ.เมือง", type: "โรงแรม", price: 850, checkin: "14:00", checkout: "12:00" },
  { name: "บ้านพักเชิงเขาอุทยาน", province: "ระนอง", area: "อ.เมือง", type: "โฮมสเตย์", price: 600, checkin: "13:00", checkout: "11:00" },
  { name: "โรงแรมใกล้สถานีชุมพร", province: "ชุมพร", area: "อ.เมือง", type: "โรงแรม", price: 600, checkin: "14:00", checkout: "12:00" },
  { name: "บ้านพักริมหาดไร่เสมา", province: "ชุมพร", area: "หาดไร่เสมา", type: "โฮมสเตย์", price: 700, checkin: "13:00", checkout: "11:00" },
  { name: "โฮสเทลกลางเมืองตรัง", province: "ตรัง", area: "อ.เมือง", type: "โฮสเทล", price: 450, checkin: "ตลอด 24 ชม.", checkout: "12:00" },
  { name: "รีสอร์ตเกาะมุก", province: "ตรัง", area: "เกาะมุก", type: "รีสอร์ต", price: 1300, checkin: "15:00", checkout: "12:00" },
  { name: "รีสอร์ตหาดกะตะ", province: "ภูเก็ต", area: "หาดกะตะ", type: "รีสอร์ต", price: 1600, checkin: "15:00", checkout: "12:00" },
  { name: "โรงแรมใกล้สนามบินภูเก็ต", province: "ภูเก็ต", area: "ใกล้สนามบิน", type: "โรงแรม", price: 1000, checkin: "14:00", checkout: "12:00" },
  { name: "โรงแรมเมืองพังงา", province: "พังงา", area: "อ.เมือง", type: "โรงแรม", price: 700, checkin: "14:00", checkout: "12:00" },
  { name: "บ้านพักเชิงเขาสะพานสารสิน", province: "พังงา", area: "อ.ทับปุด", type: "โฮมสเตย์", price: 600, checkin: "13:00", checkout: "11:00" },
  { name: "โฮสเทลอ่าวนาง", province: "กระบี่", area: "อ.เมือง", type: "โฮสเทล", price: 500, checkin: "ตลอด 24 ชม.", checkout: "12:00" },
  { name: "รีสอร์ตหาดคลองม่วง", province: "กระบี่", area: "หาดคลองม่วง", type: "รีสอร์ต", price: 1200, checkin: "15:00", checkout: "12:00" },
  { name: "โรงแรมใกล้สถานีรถไฟสุราษฎร์ธานี", province: "สุราษฎร์ธานี", area: "อ.เมือง", type: "โรงแรม", price: 700, checkin: "14:00", checkout: "12:00" },
  { name: "รีสอร์ตหาดละไม", province: "สุราษฎร์ธานี", area: "เกาะสมุย", type: "รีสอร์ต", price: 1800, checkin: "15:00", checkout: "12:00" },
  { name: "โรงแรมเมืองสตูล", province: "สตูล", area: "อ.เมือง", type: "โรงแรม", price: 650, checkin: "14:00", checkout: "12:00" },
  { name: "บ้านพักริมหาดเกาะหลีเป๊ะ", province: "สตูล", area: "เกาะหลีเป๊ะ", type: "โฮมสเตย์", price: 1200, checkin: "13:00", checkout: "11:00" },
  { name: "โฮสเทลย่านตลาดกลางปัตตานี", province: "ปัตตานี", area: "อ.เมือง", type: "โฮสเทล", price: 450, checkin: "ตลอด 24 ชม.", checkout: "12:00" },
  { name: "บ้านพักเชิงทะเลยะหริ่ง", province: "ปัตตานี", area: "ยะหริ่ง", type: "โฮมสเตย์", price: 550, checkin: "13:00", checkout: "11:00" },
  { name: "โฮมสเตย์ริมแม่น้ำบางนรา", province: "นราธิวาส", area: "อ.เมือง", type: "โฮมสเตย์", price: 650, checkin: "13:00", checkout: "11:00" },
  { name: "โรงแรมย่านสุไหงโก-ลก", province: "นราธิวาส", area: "อ.สุไหงโก-ลก", type: "โรงแรม", price: 750, checkin: "14:00", checkout: "12:00" },
];

const routes = [
  { from: "กรุงเทพฯ", to: "กระบี่", type: "รถบัส", price: 850 },
  { from: "กรุงเทพฯ", to: "กระบี่", type: "เครื่องบิน", price: 1600 },
  { from: "หาดใหญ่", to: "กระบี่", type: "รถตู้", price: 350 },
  { from: "กรุงเทพฯ", to: "ชุมพร", type: "รถบัส", price: 550 },
  { from: "กรุงเทพฯ", to: "ชุมพร", type: "เครื่องบิน", price: 1200 },
  { from: "สุราษฎร์ธานี", to: "ชุมพร", type: "รถตู้", price: 200 },
  { from: "กรุงเทพฯ", to: "ตรัง", type: "รถบัส", price: 750 },
  { from: "กรุงเทพฯ", to: "ตรัง", type: "เครื่องบิน", price: 1500 },
  { from: "หาดใหญ่", to: "ตรัง", type: "รถตู้", price: 300 },
  { from: "กรุงเทพฯ", to: "นครศรีธรรมราช", type: "รถบัส", price: 800 },
  { from: "กรุงเทพฯ", to: "นครศรีธรรมราช", type: "เครื่องบิน", price: 1400 },
  { from: "หาดใหญ่", to: "นครศรีธรรมราช", type: "รถตู้", price: 150 },
  { from: "กรุงเทพฯ", to: "นราธิวาส", type: "รถบัส", price: 950 },
  { from: "กรุงเทพฯ", to: "นราธิวาส", type: "เครื่องบิน", price: 1800 },
  { from: "หาดใหญ่", to: "นราธิวาส", type: "รถตู้", price: 150 },
  { from: "กรุงเทพฯ", to: "ปัตตานี", type: "รถบัส", price: 900 },
  { from: "กรุงเทพฯ", to: "ปัตตานี", type: "เครื่องบิน", price: 1700 },
  { from: "หาดใหญ่", to: "ปัตตานี", type: "รถตู้", price: 100 },
  { from: "กรุงเทพฯ", to: "พังงา", type: "รถบัส", price: 800 },
  { from: "กรุงเทพฯ", to: "พังงา", type: "เครื่องบิน", price: 1500 },
  { from: "ภูเก็ต", to: "พังงา", type: "รถตู้", price: 150 },
  { from: "กรุงเทพฯ", to: "พัทลุง", type: "รถบัส", price: 750 },
  { from: "กรุงเทพฯ", to: "พัทลุง", type: "รถไฟ", price: 500 },
  { from: "หาดใหญ่", to: "พัทลุง", type: "รถตู้", price: 100 },
  { from: "กรุงเทพฯ", to: "ภูเก็ต", type: "รถบัส", price: 900 },
  { from: "กรุงเทพฯ", to: "ภูเก็ต", type: "เครื่องบิน", price: 1500 },
  { from: "สุราษฎร์ธานี", to: "ภูเก็ต", type: "รถตู้", price: 200 },
  { from: "กรุงเทพฯ", to: "ระนอง", type: "รถบัส", price: 750 },
  { from: "กรุงเทพฯ", to: "ระนอง", type: "เครื่องบิน", price: 1400 },
  { from: "ชุมพร", to: "ระนอง", type: "รถตู้", price: 150 },
  { from: "กรุงเทพฯ", to: "สงขลา", type: "รถบัส", price: 850 },
  { from: "กรุงเทพฯ", to: "สงขลา", type: "เครื่องบิน (ลงหาดใหญ่)", price: 1800 },
  { from: "นครศรีธรรมราช", to: "สงขลา", type: "รถตู้", price: 150 },
  { from: "กรุงเทพฯ", to: "สตูล", type: "รถบัส", price: 950 },
  { from: "หาดใหญ่", to: "สตูล", type: "รถตู้", price: 250 },
  { from: "ภูเก็ต", to: "สตูล", type: "รถตู้", price: 350 },
  { from: "กรุงเทพฯ", to: "สุราษฎร์ธานี", type: "รถบัส", price: 600 },
  { from: "กรุงเทพฯ", to: "สุราษฎร์ธานี", type: "เครื่องบิน", price: 1200 },
  { from: "ดอนสัก", to: "สุราษฎร์ธานี", type: "เรือเร็ว (ไปเกาะสมุย)", price: 250 },
  { from: "กรุงเทพฯ", to: "ยะลา", type: "รถบัส", price: 900 },
  { from: "หาดใหญ่", to: "ยะลา", type: "รถตู้", price: 120 },
  { from: "ปัตตานี", to: "ยะลา", type: "รถตู้", price: 100 },
];

const places = [
  {
    name: "กระบี่",
    spots: [
      { name: "อ่าวไร่เลย์", hours: "ทุกวัน 06:00–18:00", fee: 100 },
      { name: "เกาะพีพี", hours: "ทุกวัน 08:00–17:00", fee: 200 },
      { name: "ถ้ำพระนาง", hours: "ทุกวัน 08:00–17:00", fee: 300 },
      { name: "หาดอ่าวนาง", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "เกาะฮ่องอิสลานด์", hours: "ทุกวัน 08:00–16:00", fee: 300 },
      { name: "เกาะปอดะ", hours: "ทุกวัน 08:00–16:00", fee: 300 },
      { name: "ธารโบกขรณี", hours: "ทุกวัน 08:00–17:00", fee: 100 },
      { name: "สระน้ำมรกต", hours: "ทุกวัน 08:00–17:00", fee: 200 },
      { name: "บ่อน้ำพุร้อนคลองถ้ำ", hours: "ทุกวัน 08:00–18:00", fee: 0 },
      { name: "อุทยานแห่งชาติเขาพนมเบงจา", hours: "ทุกวัน 08:00–16:00", fee: 100 },
      { name: "ถ้ำผีแม่", hours: "ทุกวัน 08:00–17:00", fee: 20 },
      { name: "หาดคลองม่วง", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
    ],
  },
  {
    name: "ชุมพร",
    spots: [
      { name: "หาดทุ่งวัวแล่น", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "เกาะลางกากาว", hours: "ทุกวัน 08:00–17:00", fee: 200 },
      { name: "น้ำตกเหวน้ำเย็น", hours: "ทุกวัน 08:00–16:30", fee: 100 },
      { name: "อุทยานแห่งชาติหมู่เกาะชุมพร", hours: "ทุกวัน 08:00–17:00", fee: 200 },
      { name: "อนุสาวรีย์พระยาชุมพร", hours: "ทุกวัน 08:30–16:30", fee: 0 },
      { name: "เกาะมาด", hours: "ทุกวัน 08:00–16:00", fee: 200 },
      { name: "หาดไร่เสมา", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
    ],
  },
  {
    name: "ตรัง",
    spots: [
      { name: "เกาะมุก (ถ้ำมรกต)", hours: "ทุกวัน 08:00–17:00", fee: 300 },
      { name: "สะพานท่าแหลม", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "เกาะกระดาน", hours: "ทุกวัน 08:00–16:00", fee: 300 },
      { name: "เกาะรอก", hours: "ทุกวัน 08:00–16:00", fee: 200 },
      { name: "หาดปากเมนง", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "ถ้ำเล", hours: "ทุกวัน 08:00–16:30", fee: 0 },
      { name: "เกาะเจ้าใน-เจ้าไม้", hours: "ทุกวัน 08:00–16:00", fee: 200 },
      { name: "หาดยาว", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "ย่านเมืองเก่ากันตัง", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
    ],
  },
  {
    name: "นครศรีธรรมราช",
    spots: [
      { name: "วัดพระมหาธาตุวรมหาวิหาร", hours: "ทุกวัน 08:00–17:00", fee: 0 },
      { name: "อุทยานแห่งชาติเขาหลวง", hours: "ทุกวัน 08:00–16:00", fee: 100 },
      { name: "หาดขนอม", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "อุทยานแห่งชาติหาดขนอม-หมู่เกาะทะเลใต้", hours: "ทุกวัน 08:00–17:00", fee: 100 },
      { name: "น้ำตกกโรง", hours: "ทุกวัน 08:00–16:00", fee: 100 },
      { name: "เกาะมะพลับ", hours: "ทุกวัน 08:00–17:00", fee: 100 },
      { name: "หาดปากพนัง", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "สวนสัตว์นครศรีธรรมราช", hours: "ทุกวัน 08:00–18:00", fee: 50 },
    ],
  },
  {
    name: "นราธิวาส",
    spots: [
      { name: "หาดนราธิวาส", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "มัสยิดจามียาอิสลามีเยาะ", hours: "ทุกวัน 06:00–18:00", fee: 0 },
      { name: "ตลาดท่าเรือปลายทางบ้านตากใบ", hours: "ทุกวัน 06:00–12:00", fee: 0 },
      { name: "ตลาดชายแดนสุไหงโก-ลก", hours: "ทุกวัน 06:00–18:00", fee: 0 },
      { name: "แหลมตาเนาะปูโย", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
    ],
  },
  {
    name: "ปัตตานี",
    spots: [
      { name: "มัสยิดกรือเซะ", hours: "ทุกวัน 08:00–17:00", fee: 0 },
      { name: "หาดตานี", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "หาดบาหมา", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "ย่านเมืองเก่ายะหริ่ง", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
    ],
  },
  {
    name: "พังงา",
    spots: [
      { name: "อ่าวพังงา", hours: "ทุกวัน 08:00–17:00", fee: 300 },
      { name: "เกาะเจมส์บอนด์ (เขาพิงกัน)", hours: "ทุกวัน 08:00–16:30", fee: 300 },
      { name: "หมู่เกาะสิมิลัน", hours: "ต.ค.–พ.ค. 08:00–16:00", fee: 500 },
      { name: "เกาะตะชั่ว", hours: "ต.ค.–พ.ค. 08:00–16:00", fee: 300 },
      { name: "หมู่เกาะสุริน", hours: "พ.ย.–เม.ย. 08:00–16:00", fee: 500 },
      { name: "เกาะยาว", hours: "ทุกวัน 08:00–17:00", fee: 150 },
      { name: "อุทยานแห่งชาติศรีพังงา", hours: "ทุกวัน 08:00–17:00", fee: 100 },
      { name: "สะพานสารสิน", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
    ],
  },
  {
    name: "พัทลุง",
    spots: [
      { name: "ทะเลน้อย", hours: "ทุกวัน 08:00–17:00", fee: 100 },
      { name: "เขาอกยาย", hours: "ทุกวัน 08:00–17:00", fee: 0 },
      { name: "วัดวังเขียว", hours: "ทุกวัน 08:00–17:00", fee: 0 },
      { name: "อุทยานแห่งชาติเขาปู่-เขาย่า", hours: "ทุกวัน 08:00–17:00", fee: 100 },
      { name: "เขาบรรทัด", hours: "ทุกวัน 08:00–17:00", fee: 0 },
    ],
  },
  {
    name: "ภูเก็ต",
    spots: [
      { name: "หาดป่าตอง", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "หาดกะตะ", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "หาดกะรน", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "หาดในหาน", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "พระใหญ่เมืองภูเก็ต", hours: "ทุกวัน 06:00–19:00", fee: 0 },
      { name: "วัดฉลอง", hours: "ทุกวัน 08:00–17:30", fee: 0 },
      { name: "วัดพระทอง", hours: "ทุกวัน 08:00–17:00", fee: 0 },
      { name: "เมืองเก่าภูเก็ต", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "จุดชมวิวเขารัง", hours: "ทุกวัน 08:00–19:00", fee: 0 },
      { name: "หาดสุริน", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "หาดบางเทา", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "หาดราไวย์", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "แหลมพรหมเทพ", hours: "ทุกวัน 06:00–19:00", fee: 0 },
    ],
  },
  {
    name: "ระนอง",
    spots: [
      { name: "บ่อน้ำพุร้อนระนอง", hours: "ทุกวัน 08:00–18:00", fee: 0 },
      { name: "เกาะกำ", hours: "ทุกวัน 08:00–17:00", fee: 150 },
      { name: "หาดแหลมงอบ", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "ย่านเมืองเก่าระนอง", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "อุทยานแห่งชาติหมู่เกาะลำปี", hours: "ทุกวัน 08:00–17:00", fee: 100 },
    ],
  },
  {
    name: "สงขลา",
    spots: [
      { name: "หาดสมิหลา", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "แหลมสมิหลา (รูปปั้นนางเงือก)", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "เกาะยอ", hours: "ทุกวัน 08:00–17:00", fee: 60 },
      { name: "ทะเลสาบน้ำจืดสงขลา", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "สระแก้ว", hours: "ทุกวัน 06:00–19:00", fee: 0 },
      { name: "สวนสัตว์กาญจนาภิเษก", hours: "ทุกวัน 08:00–18:00", fee: 100 },
      { name: "ถนนนครินทร์", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "เมืองเก่าสงขลา", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "เขาตังกวย", hours: "ทุกวัน 08:30–18:00", fee: 30 },
      { name: "ตลาดกิ่งเหนือ", hours: "ทุกวัน 05:00–13:00", fee: 0 },
      { name: "เขาแดง", hours: "ทุกวัน 08:00–18:00", fee: 0 },
    ],
  },
  {
    name: "สตูล",
    spots: [
      { name: "เกาะหลีเป๊ะ", hours: "พ.ย.–เม.ย. 08:00–17:00", fee: 200 },
      { name: "หมู่เกาะอาดัง-ราวี", hours: "พ.ย.–เม.ย. 08:00–17:00", fee: 200 },
      { name: "เกาะตะรุเตา", hours: "พ.ย.–เม.ย. 08:00–17:00", fee: 200 },
      { name: "เกาะไข่", hours: "พ.ย.–เม.ย. 08:00–17:00", fee: 200 },
      { name: "อุทยานแห่งชาติตะรุเตา", hours: "ทุกวัน 08:00–17:00", fee: 200 },
      { name: "เกาะบุโลน", hours: "พ.ย.–เม.ย. 08:00–17:00", fee: 200 },
      { name: "หาดปากบารา", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
    ],
  },
  {
    name: "สุราษฎร์ธานี",
    spots: [
      { name: "เกาะสมุย", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "หาดเฉวง", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "หาดละไม", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "หินตาหินยา", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "เกาะพะงัน", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "เกาะเต่า", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "เกาะนางยวน", hours: "ทุกวัน 08:00–17:00", fee: 150 },
      { name: "อุทยานแห่งชาติหมู่เกาะอ่างทอง", hours: "ทุกวัน 08:00–17:00", fee: 300 },
      { name: "วัดพระบรมธาตุไชยา", hours: "ทุกวัน 08:00–17:00", fee: 0 },
      { name: "น้ำตกนาเมือง", hours: "ทุกวัน 08:00–17:00", fee: 0 },
    ],
  },
  {
    name: "ยะลา",
    spots: [
      { name: "บึงหยงหลำ", hours: "ทุกวัน 08:00–18:00", fee: 20 },
      { name: "มัสยิดกลางจังหวัดยะลา", hours: "ทุกวัน 06:00–18:00", fee: 0 },
      { name: "ถ้ำลับแล", hours: "ทุกวัน 08:00–17:00", fee: 0 },
      { name: "เมืองเบตง", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "หอนาฬิกาเบตง", hours: "ทุกวัน ตลอด 24 ชม.", fee: 0 },
      { name: "สวนดอกไม้เมืองเบตง", hours: "ทุกวัน 08:00–18:00", fee: 0 },
    ],
  },
];

function feeText(fee) {
  return fee ? `ประมาณ ${fee.toLocaleString("th-TH")} บาท` : "ฟรี";
}

function placeTableHtml(provinceName) {
  const province = places.find((p) => p.name === provinceName);
  if (!province) return `<table><tr><td>ยังไม่มีข้อมูลสถานที่ในจังหวัดนี้</td></tr></table>`;
  let rows = "";
  for (const spot of province.spots) {
    rows += `<tr>
      <td><a href="https://www.google.com/search?q=${encodeURIComponent(spot.name)}" target="_blank" rel="noopener">${spot.name}</a></td>
      <td>${spot.hours}</td>
      <td>${feeText(spot.fee)}</td>
    </tr>`;
  }
  return `<table>
    <thead><tr><th>สถานที่</th><th>เวลาเปิด-ปิด</th><th>ค่าบริการ</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>`;
}

function renderPlaces() {
  const province = provinceBox.value;
  if (province === "") {
    placeTitle.hidden = true;
    placeBox.hidden = true;
    return;
  }
  placeTitle.textContent = `สถานที่ท่องเที่ยวในจังหวัด${province}`;
  placeBox.innerHTML = placeTableHtml(province);
  placeTitle.hidden = false;
  placeBox.hidden = false;
}

function stayTableHtml(provinceName) {
  let rows = "";
  let found = false;
  for (const stay of stays) {
    if (stay.province !== provinceName) continue;
    found = true;
    rows += `<tr>
      <td>${stay.name}</td>
      <td>${stay.area}</td>
      <td>${stay.checkin}</td>
      <td>${stay.checkout}</td>
      <td>ประมาณ ${stay.price.toLocaleString("th-TH")} บาท/คืน</td>
    </tr>`;
  }
  if (!found) return `<table><tr><td>ยังไม่มีที่พักในจังหวัดนี้</td></tr></table>`;
  return `<table>
    <thead><tr><th>ที่พัก</th><th>พื้นที่</th><th>เช็คอิน</th><th>เช็คเอาท์</th><th>ราคา</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>`;
}

function renderStays() {
  const province = provinceBox.value;
  if (province === "") {
    stayTitle.hidden = true;
    stayBox.hidden = true;
    return;
  }
  stayTitle.textContent = `ที่พักในจังหวัด${province}`;
  stayBox.innerHTML = stayTableHtml(province);
  stayTitle.hidden = false;
  stayBox.hidden = false;
}

function routeTableHtml(provinceName) {
  let rows = "";
  let found = false;
  for (const route of routes) {
    if (route.to !== provinceName) continue;
    found = true;
    rows += `<tr>
      <td>${route.from}</td>
      <td>${route.to}</td>
      <td>${route.type}</td>
      <td>ประมาณ ${route.price.toLocaleString("th-TH")} บาท/คน</td>
    </tr>`;
  }
  if (!found) return `<table><tr><td>ยังไม่มีข้อมูลเส้นทางมายังจังหวัดนี้</td></tr></table>`;
  return `<table>
    <thead><tr><th>จาก</th><th>ถึง</th><th>ด้วย</th><th>ค่าโดยสาร</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>`;
}

function renderRoutes() {
  const province = provinceBox.value;
  if (province === "") {
    routeTitle.hidden = true;
    routeBox.hidden = true;
    return;
  }
  routeTitle.textContent = `ค่าเดินทางมายังจังหวัด${province}`;
  routeBox.innerHTML = routeTableHtml(province);
  routeTitle.hidden = false;
  routeBox.hidden = false;
}

const tripForm = document.getElementById("tripForm");
const nameBox = document.getElementById("tripName");
const provinceFormBox = document.getElementById("tripProvince");
const daysFormBox = document.getElementById("tripDays");
const priceFormBox = document.getElementById("tripPrice");
const spotsFormBox = document.getElementById("tripSpots");
const submitBtn = document.getElementById("tripSubmit");
const cancelBtn = document.getElementById("tripCancel");
let editingId = null;

tripForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const trip = {
    name: nameBox.value.trim(),
    province: provinceFormBox.value,
    days: Number(daysFormBox.value) || 1,
    price: Number(priceFormBox.value) || 0,
    spots: spotsFormBox.value.split(",").map((s) => s.trim()).filter((s) => s !== ""),
  };
  if (trip.name === "" || trip.province === "" || trip.price <= 0) {
    alert("กรอกชื่อทริป เลือกจังหวัด และใส่ราคาให้ครบก่อนนะ");
    return;
  }
  const url = editingId === null ? "/api/tripmate" : `/api/tripmate/${editingId}`;
  fetch(url, {
    method: editingId === null ? "POST" : "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(trip),
  })
    .then((res) => {
      if (!res.ok) throw new Error("save failed");
      resetForm();
      loadTrips();
    })
    .catch(() => alert("บันทึกไม่สำเร็จ ลองอีกครั้ง"));
});

function resetForm() {
  editingId = null;
  tripForm.reset();
  submitBtn.textContent = "เพิ่มทริป";
  cancelBtn.hidden = true;
}

function startEdit(id) {
  const trip = trips.find((t) => t.id === id);
  if (!trip) return;
  editingId = id;
  nameBox.value = trip.name;
  provinceFormBox.value = trip.province;
  daysFormBox.value = trip.days;
  priceFormBox.value = trip.price;
  spotsFormBox.value = (trip.spots || []).join(", ");
  submitBtn.textContent = "บันทึกการแก้ไข";
  cancelBtn.hidden = false;
  tripForm.scrollIntoView({ behavior: "smooth" });
}

function deleteTrip(id) {
  if (!confirm("ลบทริปนี้ออกจากรายการ?")) return;
  fetch(`/api/tripmate/${id}`, { method: "DELETE" })
    .then((res) => {
      if (!res.ok) throw new Error("delete failed");
      if (editingId === id) resetForm();
      loadTrips();
    })
    .catch(() => alert("ลบไม่สำเร็จ ลองอีกครั้ง"));
}

function loadTrips() {
  fetch("/api/tripmate")
    .then((res) => res.json())
    .then((data) => {
      trips.length = 0;
      trips.push(...data);
      trips.sort((a, b) => a.price - b.price);
      updateDayOptions();
      show();
    })
    .catch(() => {
      resultBox.textContent = "โหลดข้อมูลจาก API ไม่ได้ ลองรัน npm run dev ใหม่";
    });
}

function suggestHtml(list) {
  let html = "";
  let count = 0;
  for (const trip of list) {
    count++;
    const spotText = (trip.spots || [])
      .map((spot) => `<a href="https://www.google.com/search?q=${encodeURIComponent(spot)}" target="_blank" rel="noopener">${spot}</a>`)
      .join(", ");
    html += `<div class="card" style="animation-delay: ${(count - 1) * 70}ms">
      <h3>${trip.name} · ${trip.province}</h3>
      <p class="price">ประมาณ ${trip.price.toLocaleString("th-TH")} บาท/คน · ${daysText(trip.days)}</p>
      <p class="spots">สถานที่: ${spotText === "" ? "ยังไม่ระบุ" : spotText}</p>
      <div class="btns">
        <button class="detail-btn" onclick="toggleDetail(this)">ดูรายละเอียด</button>
      </div>
      <div class="detail">${detailHtml(trip)}</div>
    </div>`;
  }
  return html;
}

function loadSuggest() {
  fetch("/api/tripmate/suggest")
    .then((res) => res.json())
    .then((data) => {
      suggestTitle.hidden = false;
      suggestBox.hidden = false;
      suggestBox.innerHTML = suggestHtml(data);
    })
    .catch(() => {});
}

cancelBtn.addEventListener("click", resetForm);

const photoBase = "https://images.unsplash.com/";

function photo(id, w) {
  return `${photoBase}${id}?auto=format&fit=crop&w=${w}&q=70`;
}

const destinations = [
  {
    province: "ภูเก็ต",
    en: "PHUKET",
    tag: "ANDAMAN PEARL",
    img: "photo-1571896349842-33c89424de2d",
    desc: "หาดทรายระดับโลก เมืองเก่าสไตล์โคโลเนียล และครัวริมทะเลที่ราคาเป็นมิตรกว่าที่คิด เที่ยวหรูหราได้โดยไม่ต้องเปลืองงบ",
    hl: ["หาดกะตะ–กะรน", "เมืองเก่าภูเก็ต", "แหลมพรหมเทพ"],
  },
  {
    province: "กระบี่",
    en: "KRABI",
    tag: "LIMESTONE REALM",
    img: "photo-1552465011-b4e21bf6e79a",
    desc: "เมืองหินปูนและทะเลใสสีมรกต อ่าวไร่เลย์ เกาะพีพี และบ่อน้ำพุร้อนธรรมชาติ เหมาะทั้งผู้รักผจญภัยและความสงบ",
    hl: ["อ่าวไร่เลย์", "เกาะพีพี", "บ่อน้ำพุร้อนคลองถ้ำ"],
  },
  {
    province: "พังงา",
    en: "PHANG NGA",
    tag: "BAY OF MANGROVES",
    img: "photo-1528181304800-259b08848526",
    desc: "ล่องเรือหางยาวทะลุป่าชายเลนสู่เขาพิงกันและเกาะยาว พร้อมสวรรค์ดำน้ำอย่างหมู่เกาะสิมิลันในฤดูกาล",
    hl: ["อ่าวพังงา", "เขาพิงกัน", "หมู่เกาะสิมิลัน"],
  },
  {
    province: "ตรัง",
    en: "TRANG",
    tag: "THE QUIET ANDAMAN",
    img: "photo-1519046904884-53103b34b206",
    desc: "เมืองเก่ากันตัง เกาะมุกถ้ำมรกต และหาดที่เงียบกว่าเพื่อนบ้าน เลือกได้ทั้งแบบพรีเมียมและแบบประหยัด",
    hl: ["ถ้ำมรกตเกาะมุก", "เกาะกระดาน", "ย่านเมืองเก่ากันตัง"],
  },
  {
    province: "สตูล",
    en: "SATUN",
    tag: "THAI MALDIVES",
    img: "photo-1540541338287-41700207dee6",
    desc: "เกาะหลีเป๊ะทรายขาวละเอียดนวล ทะเลสีมรกต และบรรยากาศสโมสรชายหาดที่สงบสุดขอบน่านน้ำไทย",
    hl: ["เกาะหลีเป๊ะ", "อาดัง–ราวี", "หาดปากบารา"],
  },
  {
    province: "สุราษฎร์ธานี",
    en: "SURAT THANI",
    tag: "GULF OF ISLES",
    img: "photo-1520250497591-112f2f40a3f4",
    desc: "สมุยหรูครบ พะงันผูกพันศิลปะ และเกาะเต่าจุดดำน้ำอันดับต้น ๆ ของโลก — อ่าวไทยที่มีทุกระดับงบ",
    hl: ["หาดเฉวง", "หินตา–หินยา", "หมู่เกาะอ่างทอง"],
  },
  {
    province: "สงขลา",
    en: "SONGKHLA",
    tag: "TWIN-CULTURE PORT",
    img: "photo-1501785888041-af3ef285b470",
    desc: "เมืองเก่าสีพาสเทล หาดสมิหลา และเกาะยอ ปิดท้ายด้วยความอร่อยแบบหาดใหญ่ที่ใคร ๆ กล่าวขวัญ",
    hl: ["หาดสมิหลา", "เมืองเก่าสงขลา", "เกาะยอ"],
  },
  {
    province: "ระนอง",
    en: "RANONG",
    tag: "MIST & HOTSPRING",
    img: "photo-1573843981267-be1999ff37cd",
    desc: "เมืองฝนหมอกสุดแหลมอันดามัน น้ำพุร้อนธรรมชาติ และหมู่เกาะกำที่ยังคงความบริสุทธิ์เกินกว่าจะพรรณนา",
    hl: ["เกาะกำ", "บ่อน้ำพุร้อนระนอง", "แหลมงอบ"],
  },
  {
    province: "นครศรีธรรมราช",
    en: "NAKHON SI THAMMARAT",
    tag: "ANCIENT KINGDOM",
    img: "photo-1508264165352-258db2c8b59b",
    desc: "พระบรมธาตุพันปีบนเส้นทางประวัติศาสตร์สายใต้ ก่อนล่องสู่หาดขนอมและยอดเขาหลวงเหนือเมฆทะเล",
    hl: ["วัดพระมหาธาตุ", "หาดขนอม", "อุทยานเขาหลวง"],
  },
];

function spotCount(provinceName) {
  const province = places.find((p) => p.name === provinceName);
  return province ? province.spots.length : 0;
}

function renderDest() {
  let html = "";
  let count = 0;
  for (const d of destinations) {
    count++;
    const chips = d.hl.map((h) => `<li>${h}</li>`).join("");
    html += `<article class="dest-card reveal" style="transition-delay: ${count * 70}ms">
      <div class="dest-media">
        <img src="${photo(d.img, 900)}" alt="${d.province}" loading="lazy" onerror="this.remove()">
        <span class="dest-tag">${d.tag}</span>
      </div>
      <div class="dest-body">
        <h3 class="dest-title">${d.province}<span>${d.en}</span></h3>
        <p class="dest-desc">${d.desc}</p>
        <ul class="dest-hl">${chips}</ul>
        <div class="dest-foot">
          <span class="dest-count">${spotCount(d.province)} แห่งน่าไปในจังหวัดนี้</span>
          <button class="dest-btn" type="button" data-province="${d.province}">วางแผนทริปนี้</button>
        </div>
      </div>
    </article>`;
  }
  destGrid.innerHTML = html;
}

destGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".dest-btn");
  if (!btn) return;
  const provinceName = btn.dataset.province;
  const exists = [...provinceBox.options].some((o) => o.value === provinceName);
  if (!exists) return;
  provinceBox.value = provinceName;
  show();
  document.getElementById("search").scrollIntoView({ behavior: "smooth" });
});

const gems = [
  {
    name: "ถ้ำมรกต เกาะมุก",
    province: "ตรัง",
    img: "photo-1518495973542-4542c06a5843",
    hook: "ว่ายน้ำลัดอุโมงค์มืดราว 80 เมตร แล้วโผล่สู่ลากูนลับกลางเกาะ แสงสีมรกตซึมลงมาจากเพดานถ้ำเหมือนโรงละครใต้หิน — ประสบการณ์ที่นิตยสารท่องเที่ยวทั่วโลกพูดถึง แต่คนไทยยังไปเองน้อยมาก",
  },
  {
    name: "ทะเลน้อย",
    province: "พัทลุง",
    img: "photo-1476514525535-07fb3b4ae5f1",
    hook: "ทะเลสาบน้ำจืดใหญ่ที่สุดของไทย พายเรือผักไผ่ลัดแอ่งบัวหลวง ยามเช้าหมอกบาง ๆ และฝูงนกนางนวลนับหมื่นบินปกคลุมฟ้า ช่างเป็นภาพถ่ายมืออาชีพแม้แต่กล้องมือสมัครเล่น",
  },
  {
    name: "ยอดเขาหลวง",
    province: "นครศรีธรรมราช",
    img: "photo-1500530855697-b586d89ba3ee",
    hook: "ดินแดนเมฆทะเลสูง 1,835 เมตร เดินป่าร่มเย็นผ่านมอสและกล้วยไม้ป่า อากาศหนาวถึงระดับ 10 องศา — ไฮไลต์แบบ “หนาวในเมืองไทย” ที่คนส่วนใหญ่ยังไม่เคยลอง",
  },
  {
    name: "เกาะกำ–เกาะกัง",
    province: "ระนอง",
    img: "photo-1441974231531-c6227db76b6e",
    hook: "หมู่เกาะเงียบริมอันดามัน ป่าดิบชื้นคลุมถึงชายหาด มีที่พักเพียงไม่กี่หลัง บางคืนเต่าทะเลขึ้นวางไข่ และนกอพยพมาเยือนมากกว่านักท่องเที่ยว",
  },
  {
    name: "เมืองเบตง",
    province: "ยะลา",
    img: "photo-1470071459604-3b5ec3a7fe05",
    hook: "เมืองหนาวไกลสุดเส้นแดนใต้ อุโมงค์ดอกซากุระกลางเมือง หอนาฬิกาเบตงที่ใหญ่ที่สุดในไทย และกลิ่นกาแฟโบราณหอมฟุ้งท่ามกลางไอหมอกยามเช้า",
  },
  {
    name: "หมู่เกาะชุมพร",
    province: "ชุมพร",
    img: "photo-1559339352-11d035aa65de",
    hook: "แนวปะการังน้ำตื้นที่สมบูรณ์สุดของอ่าวไทย เกาะลางกากาว น้ำตกเหวน้ำเย็นกลางป่าดิบ และหาดที่เก้าอี้ยังมากกว่าคน — แหล่งดำน้ำลับของนักเดินทางตัวจริง",
  },
];

function renderGems() {
  let html = "";
  let count = 0;
  for (const g of gems) {
    count++;
    html += `<div class="gem-row reveal" style="transition-delay: ${(count % 2) * 120}ms">
      <div class="gem-media">
        <img src="${photo(g.img, 1000)}" alt="${g.name}" loading="lazy" onerror="this.remove()">
        <span class="gem-badge">${g.province}</span>
      </div>
      <div class="gem-body">
        <span class="gem-no">NO. ${String(count).padStart(2, "0")}</span>
        <h3 class="gem-title">${g.name}</h3>
        <p class="gem-desc">${g.hook}</p>
        <a class="gem-link" href="https://www.google.com/search?q=${encodeURIComponent(g.name)}" target="_blank" rel="noopener">สำรวจที่นี่บน Google</a>
      </div>
    </div>`;
  }
  gemsGrid.innerHTML = html;
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add("visible");
        window.setTimeout(() => {
          el.classList.remove("reveal", "visible");
          el.style.transitionDelay = "";
        }, 1000);
        revealObserver.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
);

function watchReveals() {
  document.querySelectorAll(".reveal:not(.visible)").forEach((el) => revealObserver.observe(el));
}

function runCounter(el) {
  const target = Number(el.dataset.count) || 0;
  const suffix = el.dataset.suffix || "";
  const start = performance.now();
  const duration = 1600;
  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(target * eased).toLocaleString("th-TH") + suffix;
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.5 }
);

document.querySelectorAll("[data-count]").forEach((el) => counterObserver.observe(el));

function onScroll() {
  const y = window.scrollY;
  navbar.classList.toggle("scrolled", y > 40);
  toTopBtn.classList.toggle("show", y > 620);
}

window.addEventListener("scroll", onScroll, { passive: true });

toTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

menuBtn.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

navLinks.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    document.body.classList.remove("menu-open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  themeBtn.textContent = dark ? "โหมดกลางวัน" : "โหมดกลางคืน";
});

renderDest();
renderGems();
watchReveals();
onScroll();
show();
loadTrips();
loadSuggest();
