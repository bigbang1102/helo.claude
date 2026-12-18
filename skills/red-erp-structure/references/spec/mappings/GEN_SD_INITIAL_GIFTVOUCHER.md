# mapping GEN_SD_INITIAL_GIFTVOUCHER

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_SD_INITIAL_GIFTVOUCHER.xml`

- จาก `-` → `Giftvoucher`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Giftvoucher`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| for_membertypeID | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| for_membertypeCode | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| for_membertypeName | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| for_customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| for_customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| for_customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| for_memberID | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| for_memberCode | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| for_memberName | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
