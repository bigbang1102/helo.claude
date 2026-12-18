# Sopplan — SOPplan / SOPplan

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SopplanFacade |
| โมดูล | SD |
| ตารางหลัก | `sopplansopplan` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `sopplansopplan` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(250) | YES |  | UNI | รหัสแผน / name | labelTextLH | Y | opt: code |
| name | String | varchar(250) | YES |  |  | ชื่อแผน / name | labelTextL | Y |  |
| usagestatus | String | varchar(20) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| fiscalyears | Integer | decimal(10,0) | NO | 0 |  | ปี / fiscalmonth | labelNumberR |  |  |
| fiscalmonth | Integer | decimal(10,0) | NO | 0 |  | เดือน / fiscalmonth | labelNumberR |  |  |
| period_type | String | varchar(20) | NO |  |  | ช่วงเวลา / description | select |  | opt: period_type |
| description | String | varchar(250) | NO |  |  | คำอธิบาย / description | text |  |  |
| distribute_type | String | varchar(20) | NO |  |  | รูปแบบการปันส่วน / distribute_type | select |  | opt: distribute_type |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| sopcenterhierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| sopcenterhierarchyCode | String | varchar(250) | NO |  |  | รหัสsopcenter / Code | labelTextL |  |  |
| sopcenterhierarchyName | String | varchar(250) | NO |  |  | ชื่อsopcenter / Name | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE sopplansopplan_UIL(CODE
)

### PlantItem — `sopplansopplanplantitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount_1 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่1 / amount_1 | eba_labelNumber2pR |  |  |
| amount_2 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่2 / amount_2 | eba_labelNumber2pR |  |  |
| amount_3 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่3 / amount_3 | eba_labelNumber2pR |  |  |
| amount_4 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่4 / amount_4 | eba_labelNumber2pR |  |  |
| amount_5 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่5 / amount_5 | eba_labelNumber2pR |  |  |
| amount_6 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่6 / amount_6 | eba_labelNumber2pR |  |  |
| amount_7 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่7 / amount_7 | eba_labelNumber2pR |  |  |
| amount_8 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่8 / amount_8 | eba_labelNumber2pR |  |  |
| amount_9 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่9 / amount_9 | eba_labelNumber2pR |  |  |
| amount_10 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่10 / amount_10 | eba_labelNumber2pR |  |  |
| amount_11 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่11 / amount_11 | eba_labelNumber2pR |  |  |
| amount_12 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่12 / amount_12 | eba_labelNumber2pR |  |  |
| amount_13 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่13 / amount_13 | eba_labelNumber2pR |  |  |
| amount_14 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่14 / amount_14 | eba_labelNumber2pR |  |  |
| amount_15 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่15 / amount_15 | eba_labelNumber2pR |  |  |
| amount_16 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่16 / amount_16 | eba_labelNumber2pR |  |  |
| amount_17 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่17 / amount_17 | eba_labelNumber2pR |  |  |
| amount_18 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่18 / amount_18 | eba_labelNumber2pR |  |  |
| amount_19 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่19 / amount_19 | eba_labelNumber2pR |  |  |
| amount_20 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่20 / amount_20 | eba_labelNumber2pR |  |  |
| amount_21 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่21 / amount_21 | eba_labelNumber2pR |  |  |
| amount_22 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่22 / amount_22 | eba_labelNumber2pR |  |  |
| amount_23 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่23 / amount_23 | eba_labelNumber2pR |  |  |
| amount_24 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่24 / amount_24 | eba_labelNumber2pR |  |  |
| amount_25 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่25 / amount_25 | eba_labelNumber2pR |  |  |
| amount_26 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่26 / amount_26 | eba_labelNumber2pR |  |  |
| amount_27 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่27 / amount_27 | eba_labelNumber2pR |  |  |
| amount_28 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่28 / amount_28 | eba_labelNumber2pR |  |  |
| amount_29 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่29 / amount_29 | eba_labelNumber2pR |  |  |
| amount_30 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่30 / amount_30 | eba_labelNumber2pR |  |  |
| amount_31 | Double | decimal(21,5) | NO | 0.00000 |  | งวดที่31 / amount_31 | eba_labelNumber2pR |  |  |
| plantype | String | varchar(64) | NO |  |  | ประเภทรายการ / Plantype | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| orderunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| orderunitCode | String | varchar(64) | NO |  |  | หน่วยนับ / orderunit | labelText |  |  |
| orderunitName | String | varchar(64) | NO |  |  |  |  |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(64) | NO |  |  | PromotionCode / PromotionCode | labelText |  |  |
| promotionName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SOPPLANID` decimal(10,0), `MATERIALVIEWID` decimal(10,0), `MATERIALVIEWCODE` varchar(64), `MATERIALVIEWNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SOPPLANID
,DETAILORDERNO
) · UNIQUE SOPPLAN_UIL(SOPPLANID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*RecalMaster*/function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Sopplan
  standard
    states
    task-list
  business-document name=Sopplan type=Sopplan version=1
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
      init-attribute-member data-type=red.inf.sopplan.sopplan.SopplanModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SOP_INITIAL_SOPPLAN
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SOP_INITIAL_SOPPLAN`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

