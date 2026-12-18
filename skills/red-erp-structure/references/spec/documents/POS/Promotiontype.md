# Promotiontype — รูปแบบโปรโมชั่น / รูปแบบโปรโมชั่น

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | PromotiontypeFacade |
| โมดูล | POS |
| ตารางหลัก | `promotiontypepromotiontype` (UAT ~42 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `promotiontypepromotiontype` (UAT ~42 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสรูปแบบโปรโมชั่น / code | labelTextLH |  | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อรูปแบบโปรโมชั่น / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelTextL |  |  |
| extra_discount_cash_by_qty | Boolean | char(1) | NO | N |  | ส่วนลดมูลค่าทั้งใบตามจำนวน / extra_discount_cash_by_qty | boolean |  |  |
| extra_discount_cash_by_amount | Boolean | char(1) | NO | N |  | ส่วนลดมูลค่าทั้งใบตามมูลค่า / extra_discount_cash_by_amount | boolean |  |  |
| extra_discount_unit_by_qty | Boolean | char(1) | NO | N |  | ส่วนลดจำนวนชิ้นทั้งใบตามจำนวน / extra_discount_unit_by_qty | boolean |  |  |
| extra_discount_rate_by_qty | Boolean | char(1) | NO | N |  | ส่วนลดเปอร์เซ็นทั้งใบตามจำนวน / extra_discount_rate_by_qty | boolean |  |  |
| extra_discount_rate_by_amount | Boolean | char(1) | NO | N |  | ส่วนลดเปอร์เซ็นทั้งใบตามมูลค่า / extra_discount_rate_by_amount | boolean |  |  |
| price_by_qty | Boolean | char(1) | NO | N |  | ราคาตามจำนวน / price_by_qty | boolean |  |  |
| price_by_amount | Boolean | char(1) | NO | N |  | ราคาตามมูลค่า / price_by_amount | boolean |  |  |
| item_discount_rate_by_qty | Boolean | char(1) | NO | N |  | ส่วนลดเปอร์เซ็นรายการย่อยตามจำนวน / item_discount_rate_by_qty | boolean |  |  |
| item_discount_rate_by_amount | Boolean | char(1) | NO | N |  | ส่วนลดเปอร์เซ็นรายการย่อยตามมูลค่า / item_discount_rate_by_amount | boolean |  |  |
| item_discount_cash_by_qty | Boolean | char(1) | NO | N |  | ส่วนลดมูลค่ารายการย่อยตามจำนวน / item_discount_cash_by_qty | boolean |  |  |
| item_discount_cash_by_amount | Boolean | char(1) | NO | N |  | ส่วนลดมูลค่ารายการย่อยตามมูลค่า / item_discount_cash_by_amount | boolean |  |  |
| freegift_by_qty | Boolean | char(1) | NO | N |  | ของแถมตามจำนวนชิ้น / freegift_by_qty | boolean |  |  |
| freegift_by_amount | Boolean | char(1) | NO | N |  | ของแถมตามมูลค่า / freegift_by_amount | boolean |  |  |
| waranty | Boolean | char(1) | NO | N |  | การรับประกัน / waranty | boolean |  |  |
| agreementgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| agreementgroupCode | String | varchar(64) | NO |  |  | กลุ่มโปรโมชั่น / agreementgroup | text |  |  |
| agreementgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE promotiontypepromotiontype_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Promotiontype
  standard
    states
    task-list
  business-document name=Promotiontype type=Promotiontype version=1
    states
    validation enable=true end-date=unbound start-date=14/07/2017 suspend=false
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
      init-attribute-member data-type=red.inf.promotiontype.promotiontype.PromotiontypeModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_PROMOTIONTYPE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SD_INITIAL_PROMOTIONTYPE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

