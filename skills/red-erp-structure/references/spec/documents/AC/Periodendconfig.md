# Periodendconfig — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | PeriodendconfigFacade |
| โมดูล | AC |
| ตารางหลัก | `periodendconfigperiodendconfig` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `periodendconfigperiodendconfig` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | รายละเอียด / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| valid_from_period | Integer | decimal(10,0) | NO | 0 |  | Period ที่เริ่มใช้ / valid_from_period | labelNumberR |  |  |
| check_assets | Boolean | char(1) | NO | N |  | ตรวจสอบทรัพย์สิน / check_assets | boolean |  |  |
| check_inventory | Boolean | char(1) | NO | N |  | ตรวจสอบสินค้าคงเหลือ / check_inventory | boolean |  |  |
| check_arsubledger | Boolean | char(1) | NO | N |  | ตรวจสอบลูกหนี้รายตัว / check_arsubledger | boolean |  |  |
| check_apsubledger | Boolean | char(1) | NO | N |  | ตรวจสอบเจ้าหนี้รายตัว / check_apsubledger | boolean |  |  |
| check_specialledger | Boolean | char(1) | NO | N |  | ตรวจสอบบัญชีแยกประเภทพิเศษ / check_specialledger | boolean |  |  |
| check_costcenter | Boolean | char(1) | NO | N |  | ตรวจสอบรายการบัญชีศูนย์ต้นทุน / check_costcenter | boolean |  |  |
| check_profitcenter | Boolean | char(1) | NO | N |  | ตรวจสอบรายการบัญชีศูนย์กำไร / check_profitcenter | boolean |  |  |
| profit_loss_period_glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profit_loss_period_glaccountCode | String | varchar(64) | NO |  |  | รหัสหมายเลขบัญชีกำไรขาดทุน รายงวด / profit_loss_period_glaccountCode | labelTextL |  |  |
| profit_loss_period_glaccountName | String | varchar(64) | NO |  |  | ชื่อหมายเลขบัญชีกำไรขาดทุน รายงวด / profit_loss_period_glaccountName | labelTextL |  |  |
| profit_loss_fiscalyears_glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profit_loss_fiscalyears_glaccountCode | String | varchar(64) | NO |  |  | รหัสหมายเลขบัญชีกำไรขาดทุน รายปี / profit_loss_fiscalyears_glaccountCode | labelTextL |  |  |
| profit_loss_fiscalyears_glaccountName | String | varchar(64) | NO |  |  | ชื่อหมายเลขบัญชีกำไรขาดทุน รายปี / profit_loss_fiscalyears_glaccountName | labelTextL |  |  |
| retain_earning_glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| retain_earning_glaccountCode | String | varchar(64) | NO |  |  | รหัสหมายเลขบัญชีกำไรขาดทุนสะสม / retain_earning_glaccountCode | labelTextL |  |  |
| retain_earning_glaccountName | String | varchar(64) | NO |  |  | ชื่อหมายเลขบัญชีกำไรขาดทุนสะสม / retain_earning_glaccountName | labelTextL |  |  |
| valid_from_fiscalyearsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| valid_from_fiscalyearsCode | String | varchar(64) | NO |  |  | รหัสปีภาษี ที่เริ่มใช้ / valid_from_fiscalyearsCode | labelTextL |  |  |
| valid_from_fiscalyearsName | String | varchar(64) | NO |  |  | ชื่อปีภาษี ที่เริ่มใช้ / valid_from_fiscalyearsName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE periodendconfigperiodendconfig_UIL(CODE
)

### DoctypeItem — `periodendconfigperiodendconfigdoctypeitem` (UAT ~37 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| doctype | String | varchar(64) | NO |  |  | ประเภทเอกสาร / doctype | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PERIODENDCONFIGID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PERIODENDCONFIG_UIL(PERIODENDCONFIGID
,DETAILORDERNO
) · UNIQUE PRIMARY(PERIODENDCONFIGID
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
business-documents type=Periodendconfig
  standard
    states
    task-list
  business-document name=Periodendconfig type=Periodendconfig version=1
    states
    validation enable=true end-date=unbound start-date=21/06/2017 suspend=false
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
```

