# mapping FI_Initial_Reservation_RoomItem_Price

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/FI_Initial_Reservation_RoomItem_Price.xml`

- จาก `-` → `Reservation`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Reservation`

- **ตารางลูก `ReservationRoomItem`** ← แถวต้นทาง = `DIRECTLOOKUP("RoomFacade","(code="+GETVALUELISTBYMODELS(($M.{"ReservationRoomItem"}),"roomCode") +")=>month_rate\|code","")` 
  - กลุ่ม `1` — order-no `1` ; condition `$DESTITEM.{"roomCode"}.equals($ITEM.{"code"})` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| totalamount | `$ITEM.{"month_rate"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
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
