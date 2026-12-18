# mapping GEN_AC_P_AP_006_Load_Apopenitem

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_AP_006_Load_Apopenitem.xml`

- จาก `-` → `Apopenitem`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Apopenitem`


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner |

**GLAccountItem** — refMasterField=APOPENITEMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount |
