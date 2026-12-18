# calculations/ — สูตรคำนวณและกลไกฝั่ง server

| ไฟล์ | เรื่อง | ที่มา |
|---|---|---|
| `01-document-line-amounts.md` | ยอดต่อแถว: ราคา×จำนวน, ส่วนลดบาท/%, ส่วนลดท้ายบิล, VAT แยก/รวม/ไม่มี, ปรับเศษ, รวมขึ้นหัว | `ui-js/myJSFunction.src.js` |
| `02-posting-engine.md` | ลงบัญชี/สต็อก/ต้นทุน: เอกสาร update → movement → summary, กลับรายการแล้วลงใหม่, ยกยอดรายเดือน, ตาราง movement/summary ทั้งหมด | `PostingProcess`, `Post*SummaryEJB` |
| `02b-documentmapping.md` | กฎแปลงเอกสาร → movement ทั้ง 51 ชุด (ฟิลด์ต่อฟิลด์) | `conf/red/workflow/documentmapping` |
| `03-numbering.md` | รูปแบบเลขที่เอกสาร (redsystemtxnopattern), running number, รหัส master | `TransactionDAO2`, `GenKey` |
| `04-expression-language.md` | ตัวแปร/ไวยากรณ์/ฟังก์ชันที่ใช้ในสูตร workflow ทั้งหมด | `REDScriptParser/Executor/Calculate` |
| `backend/FI-AC.md` | สร้าง GL, ปิดงวด/ล็อกงวด, ค่าเสื่อม, งบประมาณ, ศูนย์ต้นทุน/กำไร, WHT, clearing | `FIFunction`, `fi/ActionList`, `ACFunction`, `MonthEndFunction`, `AAFunction` … |
| `backend/MM-stock-cost.md` | ต้นทุนเฉลี่ย/มาตรฐาน, แปลงหน่วย, ตรวจสต็อก/batch/serial, GR/GI, tolerance | `MMFunction`, `MSFunction`, `CalculateFunction` … |
| `backend/GOLD-KYC-API.md` | ราคาทอง, ออมทอง, สต็อกทอง, KYC, API ภายนอก, แต้มสมาชิก | `KYCCorporation`, `GoldFunction`, `APIRestfulConnector` … |
| `backend/CORE-pricing-promotion.md` | ฟังก์ชันกลาง (flow value, ตรวจก่อนสร้างลูก, ยกเลิก), pricing procedure, โปรโมชั่น/ส่วนลด | `CoreFunction`, `PromotionFunction`, `REDScriptCalculatePlugin` … |
| `ui-js/*.src.js` | JS กลางของหน้าจอฉบับเต็ม | `red.war/WEB-INF/jsp/util/display/` |

สูตรเฉพาะเอกสาร (บนหน้าจอ) อยู่ในการ์ดเอกสาร หัวข้อ "สูตรคำนวณ / เงื่อนไขบนหน้าจอ"; สูตรตอนสร้างเอกสารต่อ อยู่ใน `../mappings/`; เงื่อนไข/ลำดับ action อยู่ใน `../processes/`

โค้ด Java เต็มของทุกฟังก์ชัน: `../../raw/java-decompiled.tar.gz` (โฟลเดอร์ `java/lib/red-plugin-core/red/plugin/core/`)
