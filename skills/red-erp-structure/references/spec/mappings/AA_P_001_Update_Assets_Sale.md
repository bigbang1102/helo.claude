# mapping AA_P_001_Update_Assets_Sale

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AA_P_001_Update_Assets_Sale.xml`

- จาก `-` → `Giassets`
- description: update ÁÙÅ¤èÒ»Ñ¨¨ØºÑ¹ áÅÐ reference material  ã¹ item giassets

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Giassets`

- **ตารางลูก `outbouddeliveryItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ChangeStateItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `reminderItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `TransportItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$M.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `($DESTITEM.getInt("detailOrderNo") == $ITEM.getInt("detailOrderNo"))` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| book_value | `$F.{"AssetsFacade",$ITEM.getProperty("assetsCode")}.getProperty("book_value")` |  |  |
| materialCode | `$F.{"AssetsFacade",$ITEM.getProperty("assetsCode")}.getProperty("materialCode")` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `AssetsFacade`: `book_value`, `materialCode`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**MaterialItem** — refMasterField=GIASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| assetsID | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsCode | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsName | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**ChangeStateItem** — refMasterField=GIASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| action_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| action_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| action_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**reminderItem** — refMasterField=GIASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**TransportItem** — refMasterField=GIASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| transportID | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
| transportCode | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
| transportName | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |

**outbouddeliveryItem** — refMasterField=GIASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
