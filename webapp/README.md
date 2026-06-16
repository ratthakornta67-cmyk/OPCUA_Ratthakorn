PLC Network Simulator Web App

นี่คือเว็บแอปง่ายๆ สำหรับจำลองการส่งข้อมูลระหว่าง PLC หลายตัว

ไฟล์หลัก:
- `index.html` — หน้าเว็บหลัก
- `styles.css` — สไตล์ UI
- `script.js` — งานจำลองและการอัปเดต UI
- `run-webapp.bat` — เปิดเว็บแอปด้วยคลิกเดียว

วิธีใช้งาน:
1. เปิดโฟลเดอร์ `c:\Users\Student\Downloads\guss\OPCUA_Ratthakorn\webapp`
2. ดับเบิลคลิก `serve-webapp.bat`
3. หากเครื่องไม่พบ Python หรือไม่สามารถเปิด browser ให้นำลิงก์นี้ไปวางเอง:

```text
http://localhost:8080
```

ถ้าคุณต้องการรันผ่าน PowerShell ด้วยตัวเอง ให้ใช้คำสั่งนี้จากโฟลเดอร์ `webapp`:

```powershell
python -m http.server 8080
```

จากนั้นเปิด:

```text
http://localhost:8080
```

หากยังมีปัญหา ให้บอกผมว่า "เปิดไม่ได้ยังไง" (เช่น ขึ้นอะไร, Chrome หรือ Edge, หรือไม่มี Python) แล้วผมจะช่วยแก้ทันที.
