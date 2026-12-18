# Od — od / od

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | OdFacade |
| โมดูล | FI |
| ตารางหลัก | `odod` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `odod` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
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
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| withdraw_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดโอน / withdraw_amount | labelNumber2pR |  |  |
| withdraw_fee | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียมการโอน / withdraw_fee | labelNumber2pR |  |  |
| deposit_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรับโอน / deposit_amount | labelNumber2pR |  |  |
| deposit_fee | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียมรับโอน / deposit_fee | labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE odod_UIL(TXNO
)

### WithdrawItem — `ododwithdrawitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / amount | eba_labelNumber2pR |  |  |
| fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / fee_amount | eba_labelNumber2pR |  |  |
| bankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankbookCode | String | varchar(64) | NO |  |  | บัญชีธนาคาร / bankbook | labelText |  |  |
| bankbookName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ODID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OD_UIL(ODID
,DETAILORDERNO
) · UNIQUE PRIMARY(ODID
,DETAILORDERNO
)

### DepositItem — `ododdeposititem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / amount | eba_labelNumber2pR |  |  |
| fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / fee_amount | eba_labelNumber2pR |  |  |
| bankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankbookCode | String | varchar(64) | NO |  |  | บัญชีธนาคาร / bankbook | labelText |  |  |
| bankbookName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ODID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OD_UIL(ODID
,DETAILORDERNO
) · UNIQUE PRIMARY(ODID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Oddeposit_fee(){_setValue_From_Field('deposit_fee', _get_Summation_Field('fee_amount','DeleteItemFormDepositItem'));}

function Odwithdraw_fee(){_setValue_From_Field('withdraw_fee', _get_Summation_Field('fee_amount','DeleteItemFormWithdrawItem'));}

function Odwithdraw_amount(){_setValue_From_Field('withdraw_amount', _get_Summation_Field('amount','DeleteItemFormWithdrawItem'));}

function Oddeposit_amount(){_setValue_From_Field('deposit_amount', _get_Summation_Field('amount','DeleteItemFormDepositItem'));}

function recal(field) {if(field=='all'){try {Odwithdraw_amount(); }catch(Exception){}try {Oddeposit_fee(); }catch(Exception){}try {Odwithdraw_fee(); }catch(Exception){}try {Oddeposit_amount(); }catch(Exception){}}if(field == 'DeleteItemFormDepositItem.amount'){Oddeposit_amount();}if(field == 'DeleteItemFormDepositItem.fee_amount'){Oddeposit_fee();}if(field == 'DeleteItemFormWithdrawItem.fee_amount'){Odwithdraw_fee();}if(field == 'DeleteItemFormWithdrawItem.amount'){Odwithdraw_amount();} 
 
 try { flushAllField('DeleteItemFormWithdrawItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDepositItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormWithdrawItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDepositItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Od
  standard
    states
    task-list
  business-document name=Od type=Od version=1
    states
    validation enable=true end-date=unbound start-date=04/12/2014 suspend=false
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

