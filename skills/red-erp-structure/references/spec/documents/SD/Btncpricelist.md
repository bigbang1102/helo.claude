# Btncpricelist — BtncPriceList / CR-Pricelist

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | BtncpricelistFacade |
| โมดูล | SD |
| ตารางหลัก | `btncpricelistbtncpricelist` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `btncpricelistbtncpricelist` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสราคาสินค้า / code | labelTextLH |  | opt: code |
| name | String | varchar(64) | NO |  |  | คำอธิบายราคาสินค้า / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| material_barcode | String | varchar(64) | NO |  | MUL | บาร์โค้ด / material_barcode | text |  |  |
| valid_from_date | Date | date | NO |  |  | วันที่มีผล / valid_from_date | textDate |  |  |
| psale2 | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขาย (ไม่รวม Vat) / psale2 | textNumber2p |  |  |
| includevat | Integer | decimal(10,0) | NO | 0 |  | ราคารวมภาษีมูลค่าเพิ่ม / includevat | radio |  | opt: includevat |
| vatrate | Double | decimal(21,5) | NO |  |  | อัตราภาษี / vatrate | textNumber2p |  |  |
| material_cost | Double | decimal(21,5) | NO |  |  | ราคาทุน (ไม่รวม Vat) / material_cost | textNumber2p |  |  |
| material_price | Double | decimal(21,5) | NO |  |  | ราคาป้าย (ไม่รวม Vat) / material_price | textNumber2p |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO |  |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | text |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · btncpricelist_material_barcode_index(MATERIAL_BARCODE
) · UNIQUE btncpricelistbtncpricelist_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Btncpricelist
  standard
    states
    task-list
  business-document name=Btncpricelist type=Btncpricelist version=1
    states
    validation enable=true end-date=unbound start-date=09/11/2015 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
        tasks
      action name=newfrom
        tasks
      action name=update
        tasks
      action name=confirm
        tasks
      action name=changestate
        tasks
      action name=approve
        tasks
      action name=approvetime
        tasks
      action name=lock
        tasks
      action name=unlock
        tasks
      action name=createByModelList
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
    init-attribute
      init-attribute-member data-type=red.inf.btncpricelist.btncpricelist.BtncpricelistModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_BTNCPRICELIST
```

