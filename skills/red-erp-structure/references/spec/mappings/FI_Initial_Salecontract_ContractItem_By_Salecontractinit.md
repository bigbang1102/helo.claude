# mapping FI_Initial_Salecontract_ContractItem_By_Salecontractinit

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/FI_Initial_Salecontract_ContractItem_By_Salecontractinit.xml`

- จาก `-` → `Salecontract`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Salecontract`

- **ตารางลูก `SalecontractRentItem`** ← จาก `SalecontractRoomItem` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `QUERYDATA("select e.formula as receivebase ,c.receivetype as receivetype ,c.receiverate as receiverate ,a.code as roomCode,a.name as roomName,d.code as materialCode,d.name as materialName,c.unit as unit,c.price as price,c.amount as amount,c.vat_rate as vatrate,c.vat_amount as vatamount,c.net_amount as netamount ,c.description as description from roomroom as a ,roomtyperoomtype as b,roomtyperoomtypereceivelistrentitem as c,materialmaterial as d,datadictdatadict as e where a.code='"+$ITEM.{"roomCode"}+"' and a.roomtypeid=b.id and b.id=c.roomtypeid and c.materialid=d.id and c.receivebaseid=e.id","")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| startdate | `$F.{"SalecontractinitFacade",$M.{"refDocNo"}}.getProperty("fromdate")` |  |  |
| enddate | `$F.{"SalecontractinitFacade",$M.{"refDocNo"}}.getProperty("todate")` |  |  |
| receivetype | `$RESULT.{"RECEIVETYPE"}` |  |  |
| receiverate | `$RESULT.{"RECEIVETYPE"}.equals("ratio")?((Double)eval("$F.getModel(\"RoomFacade\",$ITEM.getProperty(\"roomCode\")).getProperty(\"month_rate\")")).doubleValue()*(new Double($RESULT.{"RECEIVERATE"})).doubleValue():$RESULT.{"RECEIVERATE"}` |  |  |
| receivebase | `$RESULT.{"RECEIVEBASE"}` |  |  |
| roomCode | `$RESULT.{"ROOMCODE"}` |  |  |
| roomName | `$RESULT.{"ROOMNAME"}` |  |  |
| materialCode | `$RESULT.{"MATERIALCODE"}` |  |  |
| materialName | `$RESULT.{"MATERIALNAME"}` |  |  |

- **ตารางลูก `SalecontractContractItem`** ← จาก `SalecontractRoomItem` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `QUERYDATA("select a.code as roomCode,a.name as roomName,d.code as materialCode,d.name as materialName,c.unit as unit,c.price as price,c.amount as amount,c.vat_rate as vatrate,c.vat_amount as vatamount,c.net_amount as netamount ,c.description as description from roomroom as a ,roomtyperoomtype as b,roomtyperoomtypereceivelistcontractitem as c,materialmaterial as d where a.code='"+$ITEM.{"roomCode"}+"' and a.roomtypeid=b.id and b.id=c.roomtypeid and c.materialid=d.id","")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| unit | `$RESULT.{"UNIT"}` |  |  |
| price | `$RESULT.{"PRICE"}` |  |  |
| amount | `$RESULT.{"AMOUNT"}` |  |  |
| vat_rate | `$RESULT.{"VATRATE"}` |  |  |
| vat_amount | `$RESULT.{"VATAMOUNT"}` |  |  |
| net_amount | `$RESULT.{"NETAMOUNT"}` |  |  |
| description | `$RESULT.{"DESCRIPTION"}` |  |  |
| roomCode | `$RESULT.{"ROOMCODE"}` |  |  |
| roomName | `$RESULT.{"ROOMNAME"}` |  |  |
| materialCode | `$RESULT.{"MATERIALCODE"}` |  |  |
| materialName | `$RESULT.{"MATERIALNAME"}` |  |  |

- **ตารางลูก `SalecontractUtilityItem`** ← จาก `SalecontractRoomItem` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `QUERYDATA("select e.formula as receivebase ,c.receivetype as receivetype ,c.receiverate as receiverate ,a.code as roomCode,a.name as roomName,d.code as materialCode,d.name as materialName,c.unit as unit,c.price as price,c.amount as amount,c.vat_rate as vatrate,c.vat_amount as vatamount,c.net_amount as netamount ,c.description as description from roomroom as a ,roomtyperoomtype as b,roomtyperoomtypereceivelistutilityitem as c,materialmaterial as d,datadictdatadict as e where a.code='"+$ITEM.{"roomCode"}+"' and a.roomtypeid=b.id and b.id=c.roomtypeid and c.materialid=d.id and c.receivebaseid=e.id","")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| unit | `$RESULT.{"UNIT"}` |  |  |
| price | `$RESULT.{"PRICE"}` |  |  |
| amount | `$RESULT.{"AMOUNT"}` |  |  |
| vat_rate | `$RESULT.{"VATRATE"}` |  |  |
| vat_amount | `$RESULT.{"VATAMOUNT"}` |  |  |
| net_amount | `$RESULT.{"NETAMOUNT"}` |  |  |
| description | `$RESULT.{"DESCRIPTION"}` |  |  |
| materialCode | `$RESULT.{"MATERIALCODE"}` |  |  |
| materialName | `$RESULT.{"MATERIALNAME"}` |  |  |

- **ตารางลูก `SalecontractServiceItem`** ← จาก `SalecontractRoomItem` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `QUERYDATA("select e.formula as receivebase ,c.receivetype as receivetype ,c.receiverate as receiverate ,a.code as roomCode,a.name as roomName,d.code as materialCode,d.name as materialName,c.unit as unit,c.price as price,c.amount as amount,c.vat_rate as vatrate,c.vat_amount as vatamount,c.net_amount as netamount ,c.description as description from roomroom as a ,roomtyperoomtype as b,roomtyperoomtypereceivelistserviceitem as c,materialmaterial as d,datadictdatadict as e where a.code='"+$ITEM.{"roomCode"}+"' and a.roomtypeid=b.id and b.id=c.roomtypeid and c.materialid=d.id and c.receivebaseid=e.id","")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| startdate | `$F.{"SalecontractinitFacade",$M.{"refDocNo"}}.getProperty("fromdate")` |  |  |
| enddate | `$F.{"SalecontractinitFacade",$M.{"refDocNo"}}.getProperty("todate")` |  |  |
| receivetype | `$RESULT.{"RECEIVETYPE"}` |  |  |
| receiverate | `$RESULT.{"RECEIVETYPE"}.equals("ratio")?((Double)eval("$F.getModel(\"RoomFacade\",$ITEM.getProperty(\"roomCode\")).getProperty(\"month_rate\")")).doubleValue()*(new Double($RESULT.{"RECEIVERATE"})).doubleValue():$RESULT.{"RECEIVERATE"}` |  |  |
| receivebase | `$RESULT.{"RECEIVEBASE"}` |  |  |
| roomCode | `$RESULT.{"ROOMCODE"}` |  |  |
| roomName | `$RESULT.{"ROOMNAME"}` |  |  |
| materialCode | `$RESULT.{"MATERIALCODE"}` |  |  |
| materialName | `$ITEM.{"roomCode"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `SalecontractinitFacade`: `fromdate`, `todate`, `fromdate`, `todate`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesssectionID | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
| businesssectionCode | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
| businesssectionName | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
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
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**SalecontractRentItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**SalecontractServiceItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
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

