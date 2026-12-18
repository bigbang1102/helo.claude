# Helpdeskitem — helpdeskitem / helpdeskitem

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | HelpdeskitemFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `helpdeskitemhelpdeskitem` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `helpdeskitemhelpdeskitem` (UAT ~0 แถว)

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
| codecompany | String | varchar(64) | YES |  |  | รหัสหน่วยงาน | text | Y |  |
| namecompany | String | varchar(64) | NO |  |  | ชื่อหน่วยงาน | labelTextL |  |  |
| username | String | varchar(64) | NO |  |  | ชื่อ-สกุล ผู้แจ้ง | text |  |  |
| telno | String | varchar(64) | NO |  |  | เบอร์ติดต่อกลับ | labelTextL |  |  |
| email | String | varchar(64) | NO |  |  | e-mail | labelTextL |  |  |
| address | String | varchar(64) | NO |  |  | ที่อยู่ | text |  |  |
| severity | String | varchar(64) | NO |  |  | รายละเอียดปัญหา | radio |  | opt: severity |
| helptypeID | Integer | decimal(10,0) | YES | 0 |  | รายการปัญหา | labelNumberR | Y |  |
| helptypeCode | String | varchar(64) | YES |  |  | รายการปัญหา | labelTextL | Y |  |
| helptypeName | String | varchar(64) | YES |  |  | รายการปัญหา | labelTextL | Y |  |
| detail | String | varchar(64) | NO |  |  | รายละเอียด | text |  |  |
| note | String | varchar(64) | NO |  |  | หมายเหตุ | text |  |  |
| date1 | Date | date | YES |  |  | วันที่รับแจ้ง | textDate | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE helpdeskitemhelpdeskitem_UIL(TXNO
)

### RepairItem — `helpdeskitemhelpdeskitemrepairitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| order1 | String | varchar(64) | YES |  |  | ลำดับที่ | labelText | Y |  |
| worker | String | varchar(64) | NO |  |  | ผู้ปฏิบัติงาน | labelText |  |  |
| section | String | varchar(64) | NO |  |  | กลุ่มงาน | labelText |  |  |
| analyte | String | varchar(64) | NO |  |  | วิเคราะห์ปัญหา | labelText |  |  |
| improve | String | varchar(64) | NO |  |  | การแก้ไข | labelText |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| dateofcomplete | Date | date | NO |  |  | วันส่งงาน | labelDate |  |  |
| salary | Integer | decimal(10,0) | YES | 0 |  | ค่าปฏิบัติงาน | eba_labelNumberR | Y |  |
| workday | Integer | decimal(10,0) | YES | 0 |  | จำนวนวันที่ทำงาน | eba_labelNumberR | Y |  |
| sumsalary | Long | decimal(10,0) | NO | 0 |  | ค่าปฏิบัติงานที่ได้รับ | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `HELPDESKITEMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE HELPDESKITEM_UIL(HELPDESKITEMID
,DETAILORDERNO
) · UNIQUE PRIMARY(HELPDESKITEMID
,DETAILORDERNO
)

### toolvalue — `helpdeskitemhelpdeskitemtoolvalue` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| codetool | String | varchar(64) | YES |  |  | รหัสอุปกรณ์ | labelText | Y |  |
| toolname | String | varchar(64) | NO |  |  | ชื่ออุปกรณ์ | labelText |  |  |
| price | Long | decimal(10,0) | NO | 0 |  | ราคาอุปกรณ์ | labelText |  |  |
| amount | Long | decimal(10,0) | NO | 0 |  | ราคารวม | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `HELPDESKITEMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE HELPDESKITEM_UIL(HELPDESKITEMID
,DETAILORDERNO
) · UNIQUE PRIMARY(HELPDESKITEMID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function HelpdeskitemRepairItemHelpdeskitemRepairItemsumsalary(){_setValue_From_Field('sumsalary', (_getValue_From_Field('salary')*1.0)*(_getValue_From_Field('workday')*1.0));}

function HelpdeskitemRepairItemHelpdeskitemRepairItemsumsalaryconstrain(){if(_getValue_From_Field('salary')*_getValue_From_Field('workday')){removeConstrainError('RepairItem.sumsalary','$salary$*$workday$');}else{addConstrainError('RepairItem.sumsalary','$salary$*$workday$');}}

function HelpdeskitemtoolvalueHelpdeskitemtoolvalueamount(){_setValue_From_Field('amount', _get_Summation_Field('price','DeleteItemFormRepairItem'));}

function recal(field) {if(field=='all'){try {HelpdeskitemtoolvalueHelpdeskitemtoolvalueamount(); }catch(Exception){}try {HelpdeskitemRepairItemHelpdeskitemRepairItemsumsalary(); }catch(Exception){}}if(field == 'DeleteItemFormRepairItem.workday'){HelpdeskitemRepairItemHelpdeskitemRepairItemsumsalary();}if(field == 'DeleteItemFormRepairItem.salary'){HelpdeskitemRepairItemHelpdeskitemRepairItemsumsalary();}if(field == 'DeleteItemFormRepairItem.price'){HelpdeskitemtoolvalueHelpdeskitemtoolvalueamount();} 
 
 try { flushAllField('DeleteItemFormRepairItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormRepairItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
HelpdeskitemRepairItemHelpdeskitemRepairItemsumsalaryconstrain();}
 function viewConstain() {
}

function recal(field) {if(field=='all'){try {HelpdeskitemRepairItemHelpdeskitemRepairItemsumsalary(); }catch(Exception){}}if(field == 'updateMaster.workday'){HelpdeskitemRepairItemHelpdeskitemRepairItemsumsalary();}if(field == 'updateMaster.salary'){HelpdeskitemRepairItemHelpdeskitemRepairItemsumsalary();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
 function validateConstain() {
HelpdeskitemRepairItemHelpdeskitemRepairItemsumsalaryconstrain();}
 function viewConstain() {
}

function recal(field) {if(field=='all'){try {HelpdeskitemtoolvalueHelpdeskitemtoolvalueamount(); }catch(Exception){}}if(field == 'DeleteItemFormRepairItem.price'){HelpdeskitemtoolvalueHelpdeskitemtoolvalueamount();} 
 
 try { flushAllField('DeleteItemFormRepairItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormRepairItem'); } catch (Exception){ } 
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
business-documents type=Helpdeskitem
  standard
    states
    task-list
  business-document name=Helpdeskitem type=Helpdeskitem version=1
    states
    validation enable=true end-date=unbound start-date=22/06/2015 suspend=false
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

