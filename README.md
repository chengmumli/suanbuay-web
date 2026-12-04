# เว็บสวนบ๊วยคุณพ่ออุหลง

เว็บหน้าเดียวของสวนบ๊วยคุณพ่ออุหลง อำเภอแม่สรวย จังหวัดเชียงราย สลับภาษาไทย/อังกฤษได้

## เข้าเว็บ

🌐 **https://chengmumli.github.io/suanbuay-web/**

- เปิดได้ทั้งมือถือและคอม ไม่ต้องติดตั้งอะไร
- กดปุ่ม **EN / ไทย** มุมขวาบนเพื่อสลับภาษา (เว็บจะจำภาษาที่เลือกไว้)
- ลิงก์ตรงไปแต่ละส่วน (เอาไปแชร์ได้เลย)
  - เกี่ยวกับสวน: https://chengmumli.github.io/suanbuay-web/#about
  - เช่าชุด: https://chengmumli.github.io/suanbuay-web/#rental
  - สินค้า: https://chengmumli.github.io/suanbuay-web/#products
  - การเดินทาง / แผนที่: https://chengmumli.github.io/suanbuay-web/#visit
  - ติดต่อ: https://chengmumli.github.io/suanbuay-web/#contact
- นำทางไปสวน: https://maps.app.goo.gl/i3JLpcFbzTwnshoj7

> แก้ไขแล้วเว็บจะอัปเดตภายใน 1–2 นาที ถ้ายังเห็นของเก่า ให้รีเฟรชหน้า (มือถือ: ดึงหน้าจอลง)

## ไฟล์ในโปรเจกต์

| ไฟล์ | ใช้ทำอะไร |
|---|---|
| `index.html` | เนื้อหาทั้งหมดของเว็บ (ข้อความไทยอยู่ใน `data-th` อังกฤษอยู่ใน `data-en`) |
| `style.css` | สี ฟอนต์ และการจัดหน้า |
| `script.js` | ปุ่มสลับภาษาไทย/อังกฤษ |
| `images/web/` | รูปที่ใช้บนเว็บจริง (ย่อขนาดแล้ว) รวมโลโก้และ favicon |
| `images/` | รูปต้นฉบับ |

## สิ่งที่ยังรอใส่

- [x] แผนที่ Google Maps และปุ่มนำทาง
- [x] วัน-เวลาเปิด: ทุกวัน 09:00–16:00 น. เริ่ม 12 ธ.ค. 2026
- [ ] เบอร์โทร
- [x] ลิงก์ TikTok (@kodchanipa193), Facebook และ Instagram (@ulong_plumgarden)
- [ ] ลิงก์ YouTube
- [ ] รูปสินค้า: บ๊วยดอง, บ๊วยหวาน, เหล้าบ๊วย, ไซรัปบ๊วย

## หมายเหตุ

- เว็บนี้เผยแพร่ด้วย GitHub Pages จากสาขา `main` (โฟลเดอร์ root)
- ไฟล์ตัวหลักอยู่บน GitHub แล้ว ถ้าจะแก้ในคอม (`C:\VideoAI\web`) ให้ดึงเวอร์ชันล่าสุดก่อนทุกครั้ง
  - ครั้งแรกครั้งเดียว: `git remote add origin https://github.com/chengmumli/suanbuay-web`
  - ทุกครั้งก่อนแก้: `git pull origin main`
- ภาพในเว็บ: เครดิต "พาเธอเที่ยว"
