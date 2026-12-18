# Fistatementrepfmt — fistatementrepfmt / รูปแบบงบการเงิน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | FistatementrepfmtFacade |
| โมดูล | AC |
| ตารางหลัก | `fistatementrepfmtfistatementrepfmt` (UAT ~6 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `fistatementrepfmtfistatementrepfmt` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสรูปแบบงบ / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อรูปแบบงบ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| reporttype | String | varchar(64) | NO |  |  | ประเภทงบ / reporttype | select |  | opt: reporttype |
| enable | String | varchar(64) | NO |  |  | สถานะการใช้งาน / enable | select |  | opt: enable |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| fistatementrepID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| fistatementrepCode | String | varchar(64) | NO |  |  | ชื่องบการเงิน / fistatementrep | text |  |  |
| fistatementrepName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| centerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| centerCode | String | varchar(64) | NO |  |  | ข้อมูลเซ็นเตอร์ / center | text |  |  |
| centerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE fistatementrepfmtfistatementrepfmt_UIL(CODE
)

### DetailItem — `fistatementrepfmtfistatementrepfmtdetailitem` (UAT ~898 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| lineorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับบรรทัด / lineorderno | eba_labelNumberR |  |  |
| textvalue | String | varchar(64) | NO |  |  | หัวข้อ / textvalue | labelText |  |  |
| textstyle | String | varchar(64) | NO |  |  | รูปแบบหัวข้อ / textstyle | select |  | opt: textstyle |
| numberstyle | String | varchar(64) | NO |  |  | รูปแบบตัวเลข / numberstyle | select |  | opt: numberstyle |
| indentsize | Integer | decimal(10,0) | NO | 0 |  | ระยะแท็ป / indentsize | eba_labelNumberR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `FISTATEMENTREPFMTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE FISTATEMENTREPFMT_UIL(FISTATEMENTREPFMTID
,DETAILORDERNO
) · UNIQUE PRIMARY(FISTATEMENTREPFMTID
,DETAILORDERNO
)

### ValueItem — `fistatementrepfmtfistatementrepfmtvalueitem` (UAT ~1735 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| reflineorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับบรรทัดอ้างอิง / reflineorderno | eba_labelNumberR |  |  |
| valuetype | String | varchar(64) | NO |  |  | ประเภทค่าข้อมูล / valuetype | select |  | opt: valuetype |
| valuekey | Integer | decimal(10,0) | NO | 0 |  | ค่าข้อมูลอ้างอิงรายการ / valuekey | eba_labelNumberR |  |  |
| valuesign | Integer | decimal(10,0) | NO | 0 |  | ค่าเครื่องหมาย / valuesign | eba_labelNumberR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | หมายเลขบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialledgerCode | String | varchar(64) | NO |  |  | หมายเลขบัญชีพิเศษ / specialledger | labelText |  |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterID | Integer | decimal(10,0) | NO |  |  |  |  |  |  |
| profitcenterCode | String | varchar(64) | NO |  |  | ศูนย์กำไร / profitcenter | labelText |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO |  |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | ศูนย์ต้นทุน / costcenter | labelText |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `FISTATEMENTREPFMTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE FISTATEMENTREPFMT_UIL(FISTATEMENTREPFMTID
,DETAILORDERNO
) · UNIQUE PRIMARY(FISTATEMENTREPFMTID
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
business-documents type=Fistatementrepfmt
  standard
    states
    task-list
  business-document name=Fistatementrepfmt type=Fistatementrepfmt version=1
    states
    validation enable=true end-date=unbound start-date=28/07/2014 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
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
```

