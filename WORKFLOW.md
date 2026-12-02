# วิธีแก้เว็บ manabkk.com (ฉบับย่อ)

## ภาพรวม

```
แก้ไฟล์ในเครื่อง → push ขึ้น GitHub → Vercel deploy ให้เอง → manabkk.com อัปเดต
```

- **ต้นฉบับมีที่เดียว:** GitHub repo `Khatawutt/manabkk` (branch `main`)
- **Vercel project ที่คุมโดเมน:** `mana-group-hub` (manabkk.com / www.manabkk.com)
- **โฟลเดอร์งานในเครื่อง:** `C:\Users\Khatawutt's PC\Projects\manabkk-site`
  (อย่าเก็บ git repo ไว้ใน Google Drive เพราะ Drive ทำให้ git พัง)
- **ห้ามอัปโหลดตรงเข้า Vercel** (`vercel --prod` จากเครื่อง) อีก ไม่อย่างนั้นเว็บจริงกับ GitHub จะไม่ตรงกันอีก

## ขั้นตอนทุกครั้งที่จะแก้เว็บ

1. ดึงของล่าสุดก่อนเริ่ม
   ```
   git checkout main
   git pull
   ```
2. แตก branch ใหม่ ตั้งชื่อตามงาน
   ```
   git checkout -b แก้เมนู-garden
   ```
3. แก้ไฟล์ แล้วบันทึก
   ```
   git add -A
   git commit -m "อธิบายสั้นๆ ว่าแก้อะไร"
   git push -u origin HEAD
   ```
4. เปิด Pull Request บน GitHub (หรือ `gh pr create`)
   Vercel จะคอมเมนต์ **ลิงก์ Preview** ใน PR ให้กดดูหน้าตาก่อนขึ้นจริง
5. ดูแล้วโอเค กด **Merge** ใน GitHub
   Vercel จะ deploy ขึ้น manabkk.com ให้เองภายใน 1–2 นาที

## ถ้าขึ้นเว็บแล้วพัง

เข้า Vercel → project `mana-group-hub` → Deployments → เลือกเวอร์ชันก่อนหน้า → **Promote to Production**
(ย้อนกลับได้ทันที แล้วค่อยแก้ใน GitHub ตามขั้นตอนปกติ)

## โครงสร้างไฟล์

| ไฟล์ / โฟลเดอร์ | คือหน้าไหน |
|---|---|
| `index.html` | หน้าแรก (ไทย) |
| `garden.html`, `ratchayothin.html`, `faq.html` | หน้าร้าน / คำถามที่พบบ่อย (ไทย) |
| `promotions.html` | หน้ารวมโปรโมชั่น (แท็บ "โปรโมชั่น") |
| `banquet.html` | หน้า "ห้องจัดเลี้ยง" (Private Events) ข้อมูล 2 สาขา ตารางเปรียบเทียบ ขั้นตอนจอง FAQ (แก้ทั้ง 3 ภาษา) |
| `catering.html` | หน้า MANA Catering ชุดข้าวกล่องออฟฟิศ / Meeting Tray (ชื่อชุด ราคา เงื่อนไข แก้ที่ไฟล์นี้ทั้ง 3 ภาษา) |
| `fathers-day.html` | หน้ารายละเอียดโปรวันพ่อ 2569 (ใช้เป็นต้นแบบหน้าโปรใหม่ได้) |
| `en/`, `zh/` | ภาษาอังกฤษ / จีน (ชื่อไฟล์เหมือนกัน) |
| `css/styles.css` | สไตล์ทั้งเว็บ |
| `js/xmas.js` | ธีมคริสต์มาส + หิมะตก (ปิดเองอัตโนมัติ 1 ม.ค. 2570 เวลาไทย แก้วันที่ได้ที่บรรทัด `END`) |
| `img/` | รูปทั้งหมด |
| `vercel.json` | ตั้งค่า URL สวย (`/garden` แทน `/garden.html`), redirect, cache |
| `sitemap.xml`, `robots.txt` | สำหรับ Google |
| `drafts/` | งานร่างที่ **ยังไม่ขึ้นเว็บ** (Vercel ไม่ deploy โฟลเดอร์นี้) |

> แก้ข้อความหน้าไหน อย่าลืมแก้ทั้ง 3 ภาษา (ไทย / `en/` / `zh/`)

## วิธีเพิ่มโปรโมชั่นใหม่

1. ใส่รูปโปรใน `img/` ตั้งชื่อ `promo-<ชื่อโปร>.webp` (เช่น `promo-newyear-2027.webp`)
2. เปิด `promotions.html`, `en/promotions.html`, `zh/promotions.html`
3. คัดลอก `<article class="promo-card" ...>` 1 ใบ วางไว้**บนสุด**ของรายการ แล้วแก้รูป ชื่อโปร วันที่ รายละเอียด และลิงก์ปุ่ม
4. ตั้ง `data-until="2027-01-02T00:00:00+07:00"` เป็นวัน-เวลาที่โปรหมดอายุ (เวลาไทย) เมื่อถึงเวลา การ์ดจะหายจากเว็บเอง
   - ถ้าไม่มีการ์ดเหลือเลย หน้าจะขึ้นข้อความ "ยังไม่มีโปรโมชั่นในตอนนี้" ให้อัตโนมัติ
5. ถ้าโปรต้องมีหน้ารายละเอียดของตัวเอง ให้คัดลอก `fathers-day.html` (ทั้ง 3 ภาษา) เป็นต้นแบบ แล้วเพิ่ม URL ใหม่ใน `sitemap.xml`
6. ทำตาม "ขั้นตอนทุกครั้งที่จะแก้เว็บ" ด้านบน (branch → PR → ดู Preview → merge)
