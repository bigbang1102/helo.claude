# mapping FI_Initial_Reservation_ContractItem_By_Businesssection

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/FI_Initial_Reservation_ContractItem_By_Businesssection.xml`

- จาก `-` → `Reservation`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Reservation`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| total_bail_amount | `GETSUMVALUE($M.{"ReservationReserveItem"} , "amount" )*$M.getProperty("period_bail_quantity")` |  |  |

- **ตารางลูก `ReservationContractItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$M.getProperty("period_bail_quantity")` |  |  |
| price | `GETSUMVALUE($M.{"ReservationReserveItem"} , "amount" )*0.6` |  |  |
| amount | `GETSUMVALUE($M.{"ReservationReserveItem"} , "amount" )*0.6*$M.getProperty("period_bail_quantity")` |  |  |
| netamount | `GETSUMVALUE($M.{"ReservationReserveItem"} , "amount" )*0.6*$M.getProperty("period_bail_quantity")` |  |  |
| materialCode | `"22-11-03-001"` |  |  |
| materialName | `"เงินประกันการเช่า"` |  |  |
| roomCode | `$M.getProperty("room1Code")` |  |  |
| roomName | `$M.getProperty("room1Name")` |  |  |

  - กลุ่ม `2` — order-no `2` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$M.getProperty("period_bail_quantity")` |  |  |
| price | `GETSUMVALUE($M.{"ReservationReserveItem"} , "amount" )*0.428` |  |  |
| amount | `GETSUMVALUE($M.{"ReservationReserveItem"} , "amount" )*0.428*$M.getProperty("period_bail_quantity")` |  |  |
| netamount | `GETSUMVALUE($M.{"ReservationReserveItem"} , "amount" )*0.428*$M.getProperty("period_bail_quantity")` |  |  |
| materialCode | `"22-11-21-001"` |  |  |
| materialName | `"เงินประกันค่าบริการ"` |  |  |
| roomCode | `$M.getProperty("room1Code")` |  |  |
| roomName | `$M.getProperty("room1Name")` |  |  |

  - กลุ่ม `3` — order-no `3` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity |  | `1` |  |
| price | `$M.getProperty("interior_bail_amount")` |  |  |
| amount | `$M.getProperty("interior_bail_amount")` |  |  |
| netamount | `$M.getProperty("interior_bail_amount")` |  |  |
| materialCode | `"22-11-04-001"` |  |  |
| materialName | `"เงินค้ำประกัน - ตกแต่ง"` |  |  |
| roomCode | `$M.getProperty("room1Code")` |  |  |
| roomName | `$M.getProperty("room1Name")` |  |  |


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
