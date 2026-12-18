# mapping FI_Initial_SalecontractInit_RoomItem_By_Receivelist

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/FI_Initial_SalecontractInit_RoomItem_By_Receivelist.xml`

- จาก `-` → `Salecontractinit`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Salecontractinit`

- **ตารางลูก `SalecontractInitRoomItem`** ← แถวต้นทาง = `$F.{"ReservationFacade", $M.getProperty("flow_refdocno")}.getProperty("ReservationRoomItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| roomCode | `$ITEM.{"roomCode"}` |  |  |
| roomName | `$ITEM.{"roomName"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `ReservationFacade`: `ReservationRoomItem`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesssectionID | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
| businesssectionCode | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
| businesssectionName | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
| tenantID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenantCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenantName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**SalecontractInitRoomItem** — refMasterField=SALECONTRACTINITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| receivebaseID | (ชื่อเดียวกัน) |  |  | reference=datadictdatadict referenceName=datadict |
| receivebaseCode | (ชื่อเดียวกัน) |  |  | reference=datadictdatadict referenceName=datadict |
| receivebaseName | (ชื่อเดียวกัน) |  |  | reference=datadictdatadict referenceName=datadict |
