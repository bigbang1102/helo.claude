# mapping GEN_CR_INITIAL_SERIALPROFILE

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_SERIALPROFILE.xml`

- จาก `-` → `Serialprofile`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Serialprofile`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businesspartnerCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| range_min | (ชื่อเดียวกัน) |  | Y |  |
| range_max | (ชื่อเดียวกัน) |  | Y |  |
| manufacturer | (ชื่อเดียวกัน) |  | Y |  |
| serialprofiletype | (ชื่อเดียวกัน) |  | Y |  |
| do_purchasewarranty | (ชื่อเดียวกัน) |  | Y |  |
| do_salewarranty | (ชื่อเดียวกัน) |  | Y |  |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
