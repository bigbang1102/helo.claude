# raw/ — ไฟล์ต้นฉบับจาก UAT 233 (สำรองไว้ใช้เมื่อสเปกใน `spec/` ไม่พอ)

ดึงแบบอ่านอย่างเดียวเมื่อ 2026-12-18 จาก `E:\redr2_uat\wildfly-30.0.0.Final\standalone\deployments\redjaka.ear` บนเครื่อง 233 (UAT ไม่ใช่ production)

| ไฟล์ | ข้างใน | ไฟล์ | ขนาดเมื่อแตก |
|---|---|---|---|
| `workflow-config.tar.gz` | `workflow/` = `conf/red/workflow` ทั้งหมด: documenttype, businessdocument, businessdocumentextend, businessprocess, predefineaction, predefinemapping, documentmapping, lookupdocument, bpbdview, filterworklist, … | 7,265 | 144 MB |
| `ear-conf.tar.gz` | `conf/` = `conf/red` ส่วนอื่น (security/workflowsecurity, undoworkflowsecurity, util/approve*, display, layout, mdb, report, themelist) + `*.properties`, `red.xml` — เฉพาะไฟล์ข้อความ (ไม่มีรูป/ฟอนต์) | 1,918 | 30 MB |
| `red-war-sources.tar.gz` | `war/` = `red.war` เฉพาะ `.jsp .js .jrxml .xml .rxml .css` (หน้าจอ `*-webinterface.xml`, JSP, รายงาน jrxml, JS) | 9,817 | 480 MB |
| `java-decompiled.tar.gz` | `java/ejb/` = EJB หลัก 7 jar, `java/lib/` = 665 jar ของระบบ (red-*, kernel, wf, plugin …) ถอดด้วย Fernflower (IntelliJ) — ชื่อตัวแปรบางที่เป็น var1/var2 | 6,754 | 62 MB |

แตกไฟล์:

```powershell
tar -xzf workflow-config.tar.gz -C <โฟลเดอร์ปลายทาง>
```

## สิ่งที่ถูกแก้ก่อนบีบอัด

- รหัสผ่าน / token / API key / private key / user:pass ใน URL / รหัสผ่าน DB ถูกแทนด้วย `[REDACTED]` (สคริปต์ `scripts/spec/redact.pl`, ~230 จุดใน 137 ไฟล์ + token/apikey/password ใน query string ของ URL อีก 119 ไฟล์ เช่น LINE Notify, SSO) — โค้ดส่วนนั้นจึงรันตรงๆ ไม่ได้ ต้องใส่ค่าใหม่ของระบบใหม่เอง
- ไม่มีข้อมูลธุรกรรมจาก DB ในโฟลเดอร์นี้ (ข้อมูลตั้งค่าอยู่ `spec/config-data/`)
- ไม่มี jar ของ third-party (1,449 jar ใน `lib/`) — ชื่อและเวอร์ชันดูได้จาก `00-architecture.md`

## ข้อควรระวัง

- เป็นซอร์สและ config ของบริษัท — เก็บเป็นส่วนตัว ห้ามเผยแพร่
- โค้ดที่ถอดอาจไม่ตรงซอร์สเดิม 100% (decompiler) แต่พฤติกรรมเหมือนกัน
- ใช้ `spec/` เป็นหลัก — เปิด raw เฉพาะเมื่ออยากเห็นไฟล์เต็มหรือเจอสิ่งที่สเปกไม่ได้อธิบาย
