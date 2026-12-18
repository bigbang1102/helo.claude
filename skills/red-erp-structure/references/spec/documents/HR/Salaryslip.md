# Salaryslip — SalarySlip / SalarySlip

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | SalaryslipFacade |
| โมดูล | HR |
| ตารางหลัก | `salaryslipsalaryslip` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `salaryslipsalaryslip` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | text |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| period | Integer | decimal(10,0) | NO | 0 |  | งวดที่ / period | labelNumberR |  |  |
| salaryamount | Double | decimal(21,5) | NO | 0.00000 |  | เงินเดือน / salaryamount | textNumber2p |  |  |
| fundamount | Double | decimal(21,5) | NO | 0.00000 |  | กองทุน / fundamount | textNumber2p |  |  |
| taxamount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษี / taxamount | textNumber2p |  |  |
| totalincome | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่นๆ / totalincome | textNumber2p |  |  |
| totalexpen | Double | decimal(21,5) | NO | 0.00000 |  | รายจ่าย / totalexpen | textNumber2p |  |  |
| totalot | Double | decimal(21,5) | NO | 0.00000 |  | ค่าล่วงเวลา / totalot | textNumber2p |  |  |
| netamount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินสุทธิ / netamount | labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| processdate | Date | date | NO |  |  | วันที่สลิป / processdate | labelDate |  |  |
| workdate | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนวันทำงาน / workdate | textNumber2p |  |  |
| flowrefdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flowrefdocno | text |  |  |
| flowrefdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flowrefdoctype | text |  |  |
| flowrefdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flowrefdocdate | textDate |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | พนักงาน / employee | text |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE salaryslipsalaryslip_UIL(TXNO
)

### Incomedetail — `salaryslipsalaryslipincomedetail` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / amount | eba_labelNumber2pR |  |  |
| netamount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินสุทธิ / netamount | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | text |  |  |
| incomeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| incomeCode | String | varchar(64) | NO |  |  | รายการ / income | labelText |  |  |
| incomeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALARYSLIPID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SALARYSLIPID
,DETAILORDERNO
) · UNIQUE SALARYSLIP_UIL(SALARYSLIPID
,DETAILORDERNO
)

### Expendetail — `salaryslipsalaryslipexpendetail` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / amount | eba_labelNumber2pR |  |  |
| netamount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินสุทธิ / netamount | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | text |  |  |
| incomeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| incomeCode | String | varchar(64) | NO |  |  | รายการ / income | labelText |  |  |
| incomeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALARYSLIPID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SALARYSLIPID
,DETAILORDERNO
) · UNIQUE SALARYSLIP_UIL(SALARYSLIPID
,DETAILORDERNO
)

### Otdetail — `salaryslipsalaryslipotdetail` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / amount | eba_labelNumber2pR |  |  |
| netamount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินสุทธิ / netamount | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | text |  |  |
| incomeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| incomeCode | String | varchar(64) | NO |  |  | รายการ / income | labelText |  |  |
| incomeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALARYSLIPID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SALARYSLIPID
,DETAILORDERNO
) · UNIQUE SALARYSLIP_UIL(SALARYSLIPID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Salarysliptotalexpen(){_setValue_From_Field('totalexpen', _get_Summation_Field('netamount','DeleteItemFormExpendetail'));}

function Salaryslipnetamount(){_setValue_From_Field('netamount', (_getValue_From_Field('salaryamount')*1.0)+_get_Summation_Field('netamount','DeleteItemFormIncomedetail')+_get_Summation_Field('netamount','DeleteItemFormOtdetail')-_get_Summation_Field('netamount','DeleteItemFormExpendetail')-(_getValue_From_Field('fundamount')*1.0)-(_getValue_From_Field('taxamount')*1.0)-(_getValue_From_Field('totalincome')*1.0));}

function Salarysliptotalincome(){_setValue_From_Field('totalincome', _get_Summation_Field('netamount','DeleteItemFormIncomedetail'));}

function Salarysliptotalot(){_setValue_From_Field('totalot', _get_Summation_Field('netamount','DeleteItemFormOtdetail'));}

function recal(field) {if(field=='all'){try {Salarysliptotalincome(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}}if(field == 'updateMaster.taxamount'){Salaryslipnetamount();}if(field == 'updateMaster.salaryamount'){Salaryslipnetamount();}if(field == 'DeleteItemFormExpendetail.netamount'){Salarysliptotalexpen();Salaryslipnetamount();}if(field == 'DeleteItemFormOtdetail.netamount'){Salaryslipnetamount();Salarysliptotalot();}if(field == 'DeleteItemFormIncomedetail.netamount'){Salaryslipnetamount();Salarysliptotalincome();}if(field == 'updateMaster.fundamount'){Salaryslipnetamount();} 
 
 try { flushAllField('DeleteItemFormIncomedetail'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormOtdetail'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormExpendetail'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormIncomedetail'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormOtdetail'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormExpendetail'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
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
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Salaryslip
  standard
    states
    task-list
  business-document name=Salaryslip type=Salaryslip version=1
    states
    validation enable=true end-date=unbound start-date=06/12/2013 suspend=false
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

