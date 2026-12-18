# mapping GEN_FI_P_Medium_002_Update_Armedium_macthno

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_P_Medium_002_Update_Armedium_macthno.xml`

- จาก `-` → `Armedium`
- description: FI_Create_Armedium_macthno_macthtype

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Armedium`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| matchno | `$P.{"txNo"}` |  |  |
| matchtype | `$P.{"txType"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| mediumdate | (ชื่อเดียวกัน) |  | Y |  |
| paymenttype | (ชื่อเดียวกัน) |  | Y |  |
| mediumbankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| mediumbankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| mediumbankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
