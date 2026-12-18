# สร้างข้อมูลใน references/data ใหม่ (เมื่อระบบเดิมเปลี่ยน)

ทุกขั้นตอนอ่านอย่างเดียว (SELECT / อ่านไฟล์) — ห้ามเขียน DB หรือไฟล์บน 233

1. ดึง workflow config จาก 233 (~144 MB, ~5 นาที):
   `scp -r -q red233:E:/redr2_uat/wildfly-30.0.0.Final/standalone/deployments/redjaka.ear/conf/red/workflow <scratch>/erp233/`
2. Query DB (ค่า connection อยู่ใน environment.md ส่วนตัว — ดู skill `red-erp-environment`; ตั้ง env `RED_DB_URL`, `RED_DB_USER`, `RED_DB_PASS` ใน shell ชั่วคราว):
   แยก `queries.sql` เป็น 4 ไฟล์ตามหัวข้อ `-- s6/s7/s8/s10` (แต่ละไฟล์คั่น statement ด้วย `;` + ขึ้นบรรทัดใหม่) แล้วรัน
   `javac QueryRed.java && java -cp ".:<wildfly>/modules/com/mysql/main/mysql-connector-j-8.4.0.jar" QueryRed s6.sql s6.out UTF-8`
   (ตาราง tis620 เช่น wfdrilldownreport ใช้ `TIS620`)
3. แปลง:
   - `perl bp_flows.pl <scratch>/erp233/workflow/businessprocess > bp_flows.txt`
   - edges: ดูคำสั่ง perl ใน SKILL.md หัวข้อ "สร้างข้อมูลใหม่"
   - `perl menu_tree.pl s6.out 285 > tree_285.md` และ `... 5 > tree_5.md`
   - `perl doctypes.pl <scratch>/erp233/workflow/documenttype > doctypes.tsv`
   - variants: ดู SKILL.md
   - `perl build_catalogs.pl <dir ที่มีไฟล์ข้างบน> ~/.claude/skills/red-erp-structure` และ `perl build_bp_and_menu.pl ...` (สคริปต์คาดชื่อไฟล์ s7.out, s8.out, s10.out, doctypes.tsv, bd_variants.tsv, bp_flows.txt, bp_graph.txt, tree_285.md, tree_5.md)
4. ข้อควรระวังเครื่องนี้: ไม่มี python (ใช้ perl/java), classpath ใน Git Bash ใช้ `:`, ไฟล์ skill ต้องเป็น LF
