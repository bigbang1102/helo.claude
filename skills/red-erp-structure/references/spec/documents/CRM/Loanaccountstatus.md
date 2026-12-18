# Loanaccountstatus — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | LoanaccountstatusFacade |
| โมดูล | CRM |
| ตารางหลัก | `loanaccountstatusloanaccountstatus` (UAT ~0 แถว) |
| ใช้ใน BP | GEN_SUN_003_LoanAccountStatus |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `loanaccountstatusloanaccountstatus` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(250) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `CURRENTINSTALLMENT` decimal(21,5), `PRINCIPALBALANCE` decimal(21,5), `LOANAMOUNT` decimal(21,5), `IS_CUTOFF` date, `CONTRACTDATE` date, `OUTSTANDINGDEBT` decimal(21,5), `NEWCUSTOMER` varchar(250), `FULLNAMEID` decimal(10,0), `PURPOSE` text, `FULLNAMENAME` varchar(250), `IS_CLOSED_ACC` varchar(250), `DEPOSIT_ACC_NUM` varchar(250), `FULLNAMECODE` varchar(250), `DOCNO` decimal(10,0)

index: UNIQUE PRIMARY(id
) · UNIQUE loanaccountstatusloanaccountstatus_UIL(TXNO
)

### accountdataitem — `loanaccountstatusloanaccountstatusaccountdataitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| deposit_acc_num | String | varchar(250) | NO |  |  | เลขที่บัญชีเงินกู้ / deposit_acc_num | labelText |  |  |
| purpose | String | text | NO |  |  | วัตถุประสงค์ / purpose | textarea |  |  |
| contractdate | Date | date | YES |  |  | วันทำสัญญา  / contractdate | labelDate | Y |  |
| payment_status | String | varchar(250) | NO |  |  | สถานะการผ่อนชำระ / payment_status | labelText |  |  |
| loanamount | Double | decimal(21,5) | NO | 0.00000 |  | วงเงินกู้ / loanamount | eba_labelNumber2pR |  |  |
| currentinstallment | Double | decimal(21,5) | NO | 0.00000 |  | เงินงวดปัจจุบัน / currentinstallment | eba_labelNumber2pR |  |  |
| principalbalance | Double | decimal(21,5) | NO | 0.00000 |  | เงินต้นคงเหลือ / principalbalance | eba_labelNumber2pR |  |  |
| remark | String | varchar(250) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| outstandingdebt | Double | decimal(21,5) | NO | 0.00000 |  | ค่างวดค้างชำระ / outstandingdebt | eba_labelNumber2pR |  |  |
| status_account | String | varchar(250) | NO |  |  | สถานะลูกค้า / status_account | labelText |  |  |
| is_newcustomer | String | varchar(250) | NO |  |  | ลูกค้าใหม่ของเดือนนี้ / is_newcustomer | select |  | opt: is_newcustomer |
| cutoffdate | Date | date | NO |  |  | วันที่ตัดยอด / cutoffdate | labelDate |  |  |
| is_closed | String | varchar(250) | NO |  |  | ปิดบัญชีงวดที่แล้ว / is_closed | select |  | opt: is_closed |
| prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| prospectCode | String | varchar(250) | NO |  |  | ชื่อ-สกุล / prospect | labelText | Y |  |
| prospectName | String | varchar(250) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOANACCOUNTSTATUSID` decimal(10,0)

index: UNIQUE LOANACCOUNTSTATUS_UIL(LOANACCOUNTSTATUSID
,DETAILORDERNO
) · UNIQUE PRIMARY(LOANACCOUNTSTATUSID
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
business-documents type=Loanaccountstatus
  standard
    states
    task-list
  business-document name=Loanaccountstatus type=Loanaccountstatus version=1
    states
    validation enable=true end-date=unbound start-date=17/11/2025 suspend=false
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

