# EMC · ฝ่ายโสตทัศนูปกรณ์

เว็บไซต์หน่วยบริการโสตทัศนูปกรณ์ โรงเรียนพระหฤทัยคอนแวนต์ (Praharuthai Convent School)

## โครงสร้าง

```
site-emc/
├── index.html      # โครงสร้างหน้าเว็บ (Hero + 4 Services + Footer)
├── styles.css      # สไตล์ + แอนิเมชัน (aurora, mockup, hover effects)
└── app.js          # Interactions (nav, scroll progress, reveal, meters, timecode)
```

## ฟีเจอร์

- **Hero Section** — หัวข้อ "ยืม จอง ซ่อม ถ่าย ครบที่ EMC" พร้อม Mockup Service Desk แอนิเมชัน
- **4 บริการ** — จองห้อง / ซ่อมบำรุง / ถ่ายภาพ / ถ่ายวิดีโอ (hover glow, icon rotate)
- **Marquee** — วิ่งข้อความบริการซ้ำ
- **Responsive** — รองรับมือถือ/เดสก์ท็อป
- **Reduced motion** — รองรับ `prefers-reduced-motion`

## ใช้งาน

เปิด `index.html` โดยตรงในเบราว์เซอร์ หรือรัน local server:

```bash
# Python
python -m http.server 8765

# หรือ Node
npx serve
```

## Deploy

- **OpenBot.site** — เผยแพร่แล้วที่ https://interactive-static-website-web-project-tq8rbjb4pd.openbot.site
- **GitHub Pages / Netlify / Vercel** — อัปโหลดโฟลเดอร์นี้ได้เลย

## หมายเหตุ

- อีเมลติดต่อ `emc@prahathai.ac.th` เป็นตัวอย่าง — ต้องเปลี่ยนเป็นอีเมลจริง
- ไม่มี backend / database — ฟอร์ม/การจองจริงต้องต่อระบบแยก