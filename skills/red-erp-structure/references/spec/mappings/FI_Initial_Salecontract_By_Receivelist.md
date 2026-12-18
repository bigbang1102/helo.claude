# mapping FI_Initial_Salecontract_By_Receivelist

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/FI_Initial_Salecontract_By_Receivelist.xml`

- จาก `-` → `Salecontract`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Salecontract`

- **ตารางลูก `SalecontractRentItem`** ← แถวต้นทาง = `$F.{"ReceivelistFacade","R01122009"}.getProperty("ReceiveListRentItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| unit | `$ITEM.{"unit"}` |  |  |
| price | `$ITEM.{"price"}` |  |  |
| amount | `$ITEM.{"amount"}` |  |  |
| vat_rate | `$ITEM.{"vat_rate"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| net_amount | `$ITEM.{"net_amount"}` |  |  |
| description | `$ITEM.{"description"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| materialName | `$ITEM.{"materialName"}` |  |  |

- **ตารางลูก `SalecontractContractItem`** ← แถวต้นทาง = `$F.{"ReceivelistFacade","R01122009"}.getProperty("ReceiveListContractItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| unit | `$ITEM.{"unit"}` |  |  |
| price | `$ITEM.{"price"}` |  |  |
| amount | `$ITEM.{"amount"}` |  |  |
| vat_rate | `$ITEM.{"vat_rate"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| net_amount | `$ITEM.{"net_amount"}` |  |  |
| description | `$ITEM.{"description"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| materialName | `$ITEM.{"materialName"}` |  |  |

- **ตารางลูก `SalecontractRoomItem`** ← แถวต้นทาง = `$F.{"ReservationFacade", $M.getProperty("flow_refdocno")}.getProperty("ReservationRoomItem")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| project | `$ITEM.{"project"}` |  |  |
| roomCode | `$ITEM.{"roomCode"}` |  |  |

- **ตารางลูก `SalecontractUtilityItem`** ← แถวต้นทาง = `$F.{"ReceivelistFacade","R01122009"}.getProperty("ReceiveListUtilityItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| unit | `$ITEM.{"unit"}` |  |  |
| price | `$ITEM.{"price"}` |  |  |
| amount | `$ITEM.{"amount"}` |  |  |
| vat_rate | `$ITEM.{"vat_rate"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| net_amount | `$ITEM.{"net_amount"}` |  |  |
| description | `$ITEM.{"description"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| materialName | `$ITEM.{"materialName"}` |  |  |

- **ตารางลูก `SalecontractServiceItem`** ← แถวต้นทาง = `$F.{"ReceivelistFacade","R01122009"}.getProperty("ReceiveListServiceItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| unit | `$ITEM.{"unit"}` |  |  |
| price | `$ITEM.{"price"}` |  |  |
| amount | `$ITEM.{"amount"}` |  |  |
| vat_rate | `$ITEM.{"vat_rate"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| net_amount | `$ITEM.{"net_amount"}` |  |  |
| description | `$ITEM.{"description"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| materialName | `$ITEM.{"materialName"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `ReservationFacade`: `ReservationRoomItem`
- `ReceivelistFacade`: `ReceiveListRentItem`, `ReceiveListContractItem`, `ReceiveListUtilityItem`, `ReceiveListServiceItem`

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
| tenanterID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenanterCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenanterName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**SalecontractRoomItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |

**SalecontractContractItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**SalecontractRentItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**SalecontractServiceItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**SalecontractUtilityItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**SalecontractLedgerItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**SalecontractActivityItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| activitytypeID | (ชื่อเดียวกัน) |  |  | reference=activitytypeactivitytype referenceName=activitytype |
| activitytypeCode | (ชื่อเดียวกัน) |  |  | reference=activitytypeactivitytype referenceName=activitytype |
| activitytypeName | (ชื่อเดียวกัน) |  |  | reference=activitytypeactivitytype referenceName=activitytype |

**SalecontractOtherItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**SalecontractDocItem** — refMasterField=SALECONTRACTID

