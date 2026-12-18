# mapping SD_Initial_Salecontract_By_Reservation

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SD_Initial_Salecontract_By_Reservation.xml`

- จาก `-` → `Salecontract`
- description: SD_Initial_Salecontract_By_Reservation

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Salecontract`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| total_room | `$M.getProperty("RoomItem").size()` |  |  |
| tenant_name | `($M.getProperty("tenant_name").equals(""))?($M.getProperty("tenant_company_director")):($M.getProperty("tenantName"))` |  |  |
| tenant_race | `($M.getProperty("tenant_name").equals(""))?"":"ไทย"` |  |  |
| tenant_nationality | `($M.getProperty("tenant_name").equals(""))?"":"ไทย"` |  |  |
| tenant_company_nationality | `($M.getProperty("tenant_company_name").equals(""))?"":"ไทย"` |  |  |
| rental_contract_age | `$M.getProperty("rental_period")` |  |  |
| rental_contract_startdate | `new java.sql.Date(112, 11, 1)` |  |  |
| rental_contract_enddate | `DATE_ADD(DATE_ADD("M",new java.sql.Date(112, 11, 1),$M.getProperty("rental_period")),-1)` |  |  |
| rental_contract_rate1 | `$M.getProperty("total_price")*0.6` |  |  |
| rental_contract_rate2 | `($M.getProperty("rental_period")>12)?($M.getProperty("total_price")*0.6*1.05):0` |  |  |
| rental_contract_rate3 | `($M.getProperty("rental_period")>24)?($M.getProperty("total_price")*0.6*1.1025):0` |  |  |
| rental_contract_billing_period | `$M.getProperty("rental_period")` |  |  |
| rental_contract_percent_place |  | `30` |  |
| rental_contract_edge_length |  | `0.2` |  |
| rental_contract_show_length |  | `0.2` |  |
| service_contract_age | `$M.getProperty("rental_period")` |  |  |
| service_contract_startdate | `new java.sql.Date(112, 11, 1)` |  |  |
| service_contract_enddate | `DATE_ADD(DATE_ADD("M",new java.sql.Date(112, 11, 1),$M.getProperty("rental_period")),-1)` |  |  |
| service_contract_rate1 | `$M.getProperty("total_price")*0.428` |  |  |
| service_contract_rate2 | `($M.getProperty("rental_period")>12)?($M.getProperty("total_price")*0.428*1.05):0` |  |  |
| service_contract_rate3 | `($M.getProperty("rental_period")>12)?($M.getProperty("total_price")*0.428*1.1025):0` |  |  |
| service_contract_billing_period | `$M.getProperty("rental_period")` |  |  |
| utility_contract_age | `$M.getProperty("rental_period")` |  |  |
| utility_contract_startdate | `new java.sql.Date(112, 11, 1)` |  |  |
| utility_contract_enddate | `DATE_ADD(DATE_ADD("M",new java.sql.Date(112, 11, 1),$M.getProperty("rental_period")),-1)` |  |  |
| utility_contract_rate1 | `$M.getDouble("total_area")*400` |  |  |
| utility_contract_rate2 | `$M.getDouble("total_area")*400` |  |  |
| utility_contract_billing_period | `$M.getProperty("rental_period")` |  |  |

- **ตารางลูก `RoomItem`** ← จาก `RoomItem` 
  - กลุ่ม `1` — order-no `1` ; condition `$ITEM.getProperty("detailOrderNo").equals($DESTITEM.getProperty("detailOrderNo"))` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| area | `$F.getModel("ReservationFacade", $M.getProperty("flow_refdocno")).getProperty("ReservationRoomItem[detailOrderNo="+$ITEM.getProperty("detailOrderNo")+"]").getProperty("area")` |  |  |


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

**RoomItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |

**RentalItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| unitofmeasureID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**ServiceItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| unitofmeasureID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**UtilityItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| unitofmeasureID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**AttachItem** — refMasterField=SALECONTRACTID

