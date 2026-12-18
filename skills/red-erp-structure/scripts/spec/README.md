# สร้าง `references/spec/` และ `references/raw/` ใหม่

ทุกขั้นตอนอ่านอย่างเดียวกับระบบเดิม (SELECT / อ่านไฟล์ / ดึงไฟล์ลงเครื่อง) — ห้ามเขียน DB หรือไฟล์บน 233
ค่า connection DB อยู่ใน environment.md ส่วนตัว (skill `red-erp-environment`) — สคริปต์ในนี้ไม่มีรหัสผ่าน; query ใช้ `../QueryRed.java` ที่อ่าน env `RED_DB_URL/RED_DB_USER/RED_DB_PASS`

ตัวแปรที่สคริปต์รับ: `OLD` = โฟลเดอร์ที่มี `erp233/workflow/` และ `q/` (bp_flows.txt, doctypes.tsv …), `SP` = โฟลเดอร์ทำงาน (มี `lib.pl`, `w233/`, `ear233/`, `db/`, `jsrc/`), `K` = โฟลเดอร์ skill

| ลำดับ | สคริปต์ | ทำอะไร | ต้องมี |
|---|---|---|---|
| 1 | (scp/tar ผ่าน `ssh red233`) | ดึง workflow, red.war (เฉพาะไฟล์ข้อความ), ear (conf + jar) ลงเครื่อง | ดูตัวอย่างใน SKILL.md หัวข้อ "สร้างข้อมูลใหม่" |
| 2 | `rps.sh` | รัน PowerShell บน 233 แบบ EncodedCommand (อ่านอย่างเดียว) | ssh alias `red233` |
| 3 | QueryRed + SQL ใน `gen_db.pl` / `gen_config.pl` | dump information_schema / ตารางตั้งค่า → `SP/db/*.out` | DB อ่านได้ — **ห้ามใช้ ORDER BY** ตอน disk ของ DB เต็ม (errno 28) |
| 4 | `gen_docs.pl OLD SP K` | การ์ดเอกสาร 642 ใบ (`spec/documents/`) | 1, 3 |
| 5 | `gen_procs.pl OLD SP K` | การ์ด BP 339 ใบ (`spec/processes/`) — จากนั้นรัน 6 ทับไฟล์ mapping | 1 |
| 6 | `gen_maps.pl OLD SP K` | การ์ด mapping 1,946 ใบ พร้อมสูตรเติมค่า (`spec/mappings/`) | 1 |
| 7 | `add_security.pl SP K` | ต่อท้ายการ์ด BP ด้วยสิทธิ์ต่อขั้น/สายอนุมัติ | 1 (ear conf) |
| 8 | `gen_docmap.pl <workflow>/documentmapping > spec/calculations/02b-documentmapping.md` | กฎแปลงเอกสาร → movement | 1 |
| 9 | `gen_db.pl`, `gen_config.pl`, `gen_reports.pl` | `spec/database/`, `spec/config-data/` (ลบความลับ), `spec/reports/` | 1, 3 |
| 9b | `gen_pages.pl SP <war-stage> K` | แคตตาล็อกหน้า JSP ที่เขียนเอง (`spec/pages/`) — ใช้สำเนา red.war ที่ผ่าน redact แล้ว + `SP/db/tables.tsv` | 1, 3, 11 |
| 10 | `decomp.sh` | ถอด jar → Java (ต้อง Java 21+ เช่น JBR ของ Android Studio + `java-decompiler.jar`) | 1 |
| 11 | `redact.pl <stage-dir> [Q.java]` | ลบรหัสผ่าน/token/key ในสำเนาก่อนบีบอัดเป็น `references/raw/*.tar.gz` | สำเนาไฟล์ทั้งหมดใน stage-dir |

หลังสร้างใหม่ทุกครั้ง: สแกนความลับทั้ง skill (`grep -rIiE 'password|token|apikey|AIza|BEGIN .*PRIVATE KEY'`), เช็คว่าไฟล์เป็น LF, และเทียบจำนวนการ์ดกับรอบก่อน
ไฟล์ `calculations/01,02,03,04*.md` และ `calculations/backend/*.md` เขียนด้วยมือ/ผู้ช่วยจากโค้ดที่ถอด — ต้องแก้ด้วยมือเมื่อระบบเดิมเปลี่ยน
