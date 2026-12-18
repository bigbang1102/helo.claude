# Goldassociationprice — GoldAssociationPrice / GoldAssociationPrice

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | GoldassociationpriceFacade |
| โมดูล | GOLD |
| ตารางหลัก | `goldassociationpricegoldassociationprice` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `goldassociationpricegoldassociationprice` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | NO |  | UNI | Code / code | labelTextLH |  | opt: code |
| name | String | varchar(250) | NO |  |  | Name / name | labelTextL |  |  |
| usagestatus | String | varchar(20) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | text | NO |  |  | รายละเอียด / description | textarea |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| valid_from | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  | เริ่มใช้ตั้งแต่ / goldbar_buyprice | textDateTimeHMS |  |  |
| goldbar_buyprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาซื้อ ทองแท่ง / goldbar_sellprice | textNumber2p |  |  |
| goldbar_sellprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขาย ทองแท่ง / goldbar_weightunit | textNumber2p |  |  |
| goldornament_buyprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาซื้อ ทองรูปพรรณ / goldornament_sellprice | textNumber2p |  |  |
| goldornament_sellprice | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขาย ทองรูปพรรณ / goldornament_weightunit | textNumber2p |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| goldbar_weightunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| goldbar_weightunitCode | String | varchar(250) | NO |  |  | หน่วยทองแท่ง / goldornament_buyprice | text |  |  |
| goldbar_weightunitName | String | varchar(250) | NO |  |  |  |  |  |  |
| goldornament_weightunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| goldornament_weightunitCode | String | varchar(250) | NO |  |  | หน่วยทองรูปพรรณ / goldornament_weightunit | text |  |  |
| goldornament_weightunitName | String | varchar(250) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(250) | NO |  |  | ผู้จัดทำ / valid_from | text |  |  |
| createbyName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE goldassociationpricegoldassociationprice_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Goldassociationprice
  standard
    states
    task-list
  business-document name=Goldassociationprice type=Goldassociationprice version=1
    states
    validation enable=true end-date=unbound start-date=26/11/2018 suspend=false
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
      init-attribute-member data-type=red.inf.goldassociationprice.goldassociationprice.GoldassociationpriceModel
        predefine-mappings
          predefine-mapping ⇒ GEN_GOLD_INITIAL_GOLDASSOCIATIONPRICE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_GOLD_INITIAL_GOLDASSOCIATIONPRICE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

