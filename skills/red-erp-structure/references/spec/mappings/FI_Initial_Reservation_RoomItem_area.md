# mapping FI_Initial_Reservation_RoomItem_area

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/FI_Initial_Reservation_RoomItem_area.xml`

- จาก `-` → `Reservation`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Reservation`

- **ตารางลูก `ReservationRoomItem`** ← จาก `ReservationRoomItem` 
  - กลุ่ม `1` — order-no `1` ; condition `$DESTITEM.{"roomCode"}.equals($ITEM.{"roomCode"})` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| area | `$F.{"RoomFacade",$ITEM.{"roomCode"}}.getProperty("area")` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `RoomFacade`: `area`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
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
