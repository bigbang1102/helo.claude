# Propertyconsignment — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | PropertyconsignmentFacade |
| โมดูล | CRM |
| ตารางหลัก | `propertyconsignmentpropertyconsignment` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `propertyconsignmentpropertyconsignment` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(250) | YES |  | UNI | รหัสทรัพย์ / code | labelTextLH | Y | opt: code |
| name | String | varchar(250) | NO |  |  | ชื่อทรัพย์ / name | labelTextL |  |  |
| property_category | String | varchar(250) | NO |  |  | ประเภททรัพย์ / property_category | labelTextL |  | opt: property_category |
| property_type | String | varchar(250) | NO |  |  | ประเภทอสังหาฯ / property_type | labelTextL |  | opt: property_type |
| province | String | varchar(250) | NO |  |  | จังหวัด / province | labelTextL |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price | labelNumber2pR |  |  |
| installment_per_month | Double | decimal(21,5) | NO | 0.00000 |  | ผ่อน/เดือน / installment_per_month | labelNumber2pR |  |  |
| save_date | Date | date | NO |  |  | วันที่บันทึก / save_date | labelDate |  |  |
| description | String | text | NO |  |  | รายละเอียด / description | labelTextL |  |  |
| area_sqm | String | varchar(250) | NO |  |  | พื้นที่(ตร.ว.) / area_sqm | labelTextL |  |  |
| bedroom | String | varchar(250) | NO |  |  | ห้องนอน / bedroom | labelTextL |  |  |
| bathroom | String | varchar(250) | NO |  |  | ห้องน้ำ / bathroom | labelTextL |  |  |
| parking | String | varchar(250) | NO |  |  | ที่จอดรถ / parking | labelTextL |  |  |
| publish | String | varchar(250) | NO |  |  | เผยแพร่บนแอพ / publish | labelTextL |  | opt: publish |
| consignmenstatus | String | varchar(250) | NO |  |  | สถานะฝากขายทรัพย์ / consignmenstatus | labelTextL |  | opt: consignmenstatus |
| is_interest | String | varchar(250) | NO |  |  | ทรัพย์น่าสนใจ / is_interest | labelTextL |  | opt: is_interest |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| prospectCode | String | varchar(250) | NO |  |  | รหัสชื่อลูกค้า / prospectCode | labelTextL |  |  |
| prospectName | String | varchar(250) | NO |  |  | ชื่อชื่อลูกค้า / prospectName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(ID
) · UNIQUE propertyconsignmentpropertyconsignment_UIL(CODE
)

### AttachItem — `propertyconsignmentpropertyconsignmentattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attach_type | String | varchar(250) | NO |  |  | ประเภทไฟล์แนบ / attach_type | select |  | opt: attach_type |
| imageattach | String | varchar(250) | NO |  |  | รายการภาพประกอบ / imageattach | upload |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROPERTYCONSIGNMENTID` decimal(10,0)

index: UNIQUE PRIMARY(PROPERTYCONSIGNMENTID
,DETAILORDERNO
) · UNIQUE PROPERTYCONSIGNMENT_UIL(PROPERTYCONSIGNMENTID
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
business-documents type=Propertyconsignment
  standard
    states
    task-list
  business-document name=Propertyconsignment type=Propertyconsignment version=1
    states
    validation enable=true end-date=unbound start-date=26/11/2025 suspend=false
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
      init-attribute-member data-type=red.inf.propertyconsignment.propertyconsignment.PropertyconsignmentModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SUN_INITIAL_PROPERTYCONSIGNMENT
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SUN_INITIAL_PROPERTYCONSIGNMENT`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

