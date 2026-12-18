# mapping FI_Initial_Reservation_From_Reservationinit

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/FI_Initial_Reservation_From_Reservationinit.xml`

- จาก `-` → `Reservation`
- description: FI_Initial_Reservation_From_Reservationinit

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Reservation`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| remark_other | `""` |  |  |
| contactwithin | `red.kernel.util.MyDate.dateAdd($M.getDate("txDate"),7)` |  |  |
| period_bail_quantity | `($M.getProperty("rental_period")==36)?"6":(($M.getProperty("rental_period")==12)?"3":(($M.getProperty("rental_period")==6)?"2":"1"))` |  |  |
| bail_amount_detail | `"ชำระครั้งเดียวในวันที่ทำสัญญา"` |  |  |
| interior_bail_amount | `($M.getProperty("rental_period")==36)?50000:(($M.getProperty("rental_period")==12)?15000:(($M.getProperty("rental_period")==6)?15000:5000))` |  |  |
| usefor_type | `"other"` |  |  |
| product_source | `"Other"` |  |  |
| profile_status | `"pass"` |  |  |
| tenant_road | `""` |  |  |
| contact_road | `""` |  |  |
| contact_country | `""` |  |  |
| room1Code | `$M.getProperty("initvaluedetail")` |  |  |
| room1Name | `$M.getProperty("initvaluedetail")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| room1ID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| room1Code | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| room1Name | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| room2ID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| room2Code | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| room2Name | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| room3ID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| room3Code | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| room3Name | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| tenant_businesssectionID | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
| tenant_businesssectionCode | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
| tenant_businesssectionName | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
| tenant_businesstypeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| tenant_businesstypeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| tenant_businesstypeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| tenantID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenantCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenantName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**ReservationRoomItem** — refMasterField=RESERVATIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |

**ReservationReserveItem** — refMasterField=RESERVATIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| pricingmethodID | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |
| pricingmethodCode | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |
| pricingmethodName | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |

**ReservationContractItem** — refMasterField=RESERVATIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| pricingmethodID | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |
| pricingmethodCode | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |
| pricingmethodName | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |
