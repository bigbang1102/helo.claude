# Suncriticalinfo — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SuncriticalinfoFacade |
| โมดูล | CRM |
| ตารางหลัก | `suncriticalinfosuncriticalinfo` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `suncriticalinfosuncriticalinfo` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(250) | NO |  | UNI | รหัสข้อมูลบัญชี / name | labelTextLH |  | opt: code |
| name | String | varchar(250) | NO |  |  | ชื่อข้อมูลบัญชี / name | labelTextL |  |  |
| usagestatus | String | varchar(250) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| deposit_acc_num | String | varchar(250) | NO |  |  | เลขที่บัญชีเงินกู้ / loanname | labelTextL |  |  |
| loanname | String | varchar(250) | NO |  |  | ชื่อสินเชื่อ / purpose | labelTextL |  |  |
| purpose | String | varchar(250) | NO |  |  | วัตถุประสงค์ / borrower_name | labelTextL |  |  |
| borrower_name | String | varchar(250) | NO |  |  | ชื่อผู้กู้ / loanamount | labelTextL |  |  |
| loanamount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินสินเชื่อ / payment_term | labelNumber2pR |  |  |
| payment_term | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาผ่อนชำระ(ปี) / interestrate_text1 | labelNumber2pR |  |  |
| interestrate_text1 | String | varchar(250) | NO |  |  | ดอกเบี้ยชุดที่ 1 / interestrate_text2 | labelTextL |  |  |
| interestrate_text2 | String | varchar(250) | NO |  |  | ดอกเบี้ยชุดที่ 2 / interestrate_text3 | text |  |  |
| interestrate_text3 | String | varchar(250) | NO |  |  | ดอกเบี้ยชุดที่ 3 / interestrate_text4 | text |  |  |
| interestrate_text4 | String | varchar(250) | NO |  |  | ดอกเบี้ยชุดที่ 4 / interestrate_text4 | text |  |  |
| interestrate_text5 | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันทีเก็บเงิน preloan / interestrate_text5 | textDateTimeHMS |  |  |
| interestrate_text6 | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันทีเก็บเงิน loanfee / interestrate_text6 | textDateTimeHMS |  |  |
| interestrate_text7 | String | (ไม่มีคอลัมน์) |  |  |  | สภาพทรัพย์ / interestrate_text7 | select |  | opt: interestrate_text7 |
| interestrate_text8 | String | (ไม่มีคอลัมน์) |  |  |  | ประเภททรัพย์ / interestrate_text8 | select |  | opt: interestrate_text8 |
| interestrate_text9 | String | (ไม่มีคอลัมน์) |  |  |  | ซื้อต่อจากญาติ / interestrate_text9 | select |  | opt: interestrate_text9 |
| interestrate_text10 | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อโครงการ / interestrate_text10 | text |  |  |
| interestrate_text11 | String | (ไม่มีคอลัมน์) |  |  |  | ข้อมูลผู้ขาย / interestrate_text11 | select |  | opt: interestrate_text11 |
| interestrate_text12 | String | (ไม่มีคอลัมน์) |  |  |  | จังหวัด / interestrate_text12 | text |  |  |
| interestrate_text13 | String | (ไม่มีคอลัมน์) |  |  |  | อำเภอ / interestrate_text13 | text |  |  |
| interestrate_text14 | String | (ไม่มีคอลัมน์) |  |  |  | สถานะทรัพย์ / interestrate_text14 | select |  | opt: interestrate_text14 |
| interestrate_text15 | String | (ไม่มีคอลัมน์) |  |  |  | Buyer Type / interestrate_text15 | select |  | opt: interestrate_text15 |
| interestrate_text16 | String | (ไม่มีคอลัมน์) |  |  |  | ความพร้อมเข้า PLS / interestrate_text16 | select |  | opt: interestrate_text16 |
| interestrate_text17 | String | (ไม่มีคอลัมน์) |  |  |  | โอกาสเข้าทรัพย์บริษัท / interestrate_text17 | select |  | opt: interestrate_text17 |
| interestrate_text18 | String | (ไม่มีคอลัมน์) |  |  |  | ความสนใจทรัพย์ / interestrate_text18 | select |  | opt: interestrate_text18 |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| prospectCode | String | varchar(250) | NO |  |  | รหัสลูกค้าเป้าหมาย / deposit_acc_numCode | labelTextL |  |  |
| prospectName | String | varchar(250) | NO |  |  | ชื่อลูกค้าเป้าหมาย / deposit_acc_numName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(ID
) · UNIQUE suncriticalinfosuncriticalinfo_UIL(CODE
)

### AttachItem — `suncriticalinfosuncriticalinfoattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(250) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(250) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(250) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SUNCRITICALINFOID` decimal(10,0)

index: UNIQUE PRIMARY(SUNCRITICALINFOID
,DETAILORDERNO
) · UNIQUE SUNCRITICALINFO_UIL(SUNCRITICALINFOID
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
business-documents type=Suncriticalinfo
  standard
    states
    task-list
  business-document name=Suncriticalinfo type=Suncriticalinfo version=1
    states
    validation enable=true end-date=unbound start-date=17/12/2025 suspend=false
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
      init-attribute-member data-type=red.inf.suncriticalinfo.suncriticalinfo.SuncriticalinfoModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SUN_INITIAL_SUNCRITICALINFO
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SUN_INITIAL_SUNCRITICALINFO`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

