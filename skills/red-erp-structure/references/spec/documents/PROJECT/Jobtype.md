# Jobtype — jobtype / ประเภทโปรเจค

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | JobtypeFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `jobtypejobtype` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `jobtypejobtype` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสประเภทโปรเจค / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| leadtime | Double | decimal(10,2) | YES | 0.00 |  | ระยะเวลาดำเนินการ / leadtime | textNumber2p |  |  |
| unit_leadtime | String | varchar(64) | NO |  |  | หน่วย / unit_leadtime | selectsmall |  | opt: unit_leadtime |
| calculate_leadtime | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาดำเนินการ (ชม.) / calculate_leadtime | textNumber2p |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `DURATION` decimal(10,0), `CHECK_END` decimal(10,0), `CHECK_START` decimal(10,0), `LEADTIME_DAY` decimal(21,5), `LEADTIME_HOUR` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp, `USAGESTATUS` varchar(10)

index: UNIQUE PRIMARY(ID
) · UNIQUE jobtypejobtype_UIL(CODE
)

### JobstatusItem — `jobtypejobtypejobstatusitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| step_status | Integer | decimal(10,0) | NO | 0 |  | ใช้เป็นสถานะ (ชม) / step_status | select |  | opt: step_status |
| is_moniter | Boolean | char(1) | NO | N |  | แจ้งเตือนล่าช้า / is_moniter | labelText |  |  |
| moniter_leadtime | Double | decimal(21,5) | NO | 0.00000 |  | แจ้งเตือนเมื่อล่าช้าเกิน (วัน) / moniter_leadtime | eba_labelNumber2pR |  |  |
| unit_moniter_leadtime | String | varchar(64) | NO |  |  | หน่วย / unit_moniter_leadtime | select |  | opt: unit_moniter_leadtime |
| calculate_moniter_leadtime | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาที่ใช้ (ชม) / calculate_moniter_leadtime | eba_labelNumber2pR |  |  |
| leadtime | Double | decimal(10,2) | NO | 0.00 |  | ระยะเวลาดำเนินการ / leadtime | textNumber2p |  |  |
| unit_leadtime | String | varchar(64) | NO |  |  | หน่วย / unit_leadtime | selectsmall |  | opt: unit_leadtime |
| calculate_leadtime | Double | decimal(21,5) | NO | 0.00000 |  | ระยะเวลาดำเนินการ (ชม.) / calculate_leadtime | textNumber2p |  |  |
| jobstatusID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| jobstatusCode | String | varchar(64) | NO |  |  | สถานะโปรเจค / jobstatus | labelText |  |  |
| jobstatusName | String | varchar(64) | NO |  |  |  |  |  |  |
| moniter_reporttoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| moniter_reporttoCode | String | varchar(64) | NO |  |  | แจ้งเตือนไปยัง / moniter_reportto | labelText |  |  |
| moniter_reporttoName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `JOBTYPEID` decimal(10,0), `MONITER_DAY` decimal(10,0), `START_STATUS` decimal(10,0), `END_STATUS` decimal(10,0), `LEADTIME_DAY` decimal(21,5), `LEADTIME_HOUR` decimal(21,5), `CALCULATE_MONITOR_LEADTIME` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE JOBTYPE_UIL(JOBTYPEID
,DETAILORDERNO
) · UNIQUE PRIMARY(JOBTYPEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*function*/function Jobtypecalculate_leadtime(){_setValue_From_Field('calculate_leadtime', calculateToHour(_getValue_From_Field('leadtime')*1.0,_getValue_From_Field('unit_leadtime')));}

/*function*/function JobtypeJobstatusItemJobtypeJobstatusItemcalculate_moniter_leadtime(){_setValue_From_Field('calculate_moniter_leadtime', calculateToHour(_getValue_From_Field('moniter_leadtime')*1.0,_getValue_From_Field('unit_moniter_leadtime')));}

/*function*/function JobtypeJobstatusItemJobtypeJobstatusItemcalculate_leadtime(){_setValue_From_Field('calculate_leadtime', calculateToHour(_getValue_From_Field('leadtime')*1.0,_getValue_From_Field('unit_leadtime')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {JobtypeJobstatusItemJobtypeJobstatusItemcalculate_leadtime(); }catch(Exception){}try {JobtypeJobstatusItemJobtypeJobstatusItemcalculate_moniter_leadtime(); }catch(Exception){}try {Jobtypecalculate_leadtime(); }catch(Exception){}}if(field == 'DeleteItemFormJobstatusItem.unit_moniter_leadtime'){JobtypeJobstatusItemJobtypeJobstatusItemcalculate_moniter_leadtime();}if(field == 'DeleteItemFormJobstatusItem.leadtime'){JobtypeJobstatusItemJobtypeJobstatusItemcalculate_leadtime();}if(field == 'updateMaster.leadtime'){Jobtypecalculate_leadtime();}if(field == 'updateMaster.unit_leadtime'){Jobtypecalculate_leadtime();}if(field == 'DeleteItemFormJobstatusItem.moniter_leadtime'){JobtypeJobstatusItemJobtypeJobstatusItemcalculate_moniter_leadtime();}if(field == 'DeleteItemFormJobstatusItem.unit_leadtime'){JobtypeJobstatusItemJobtypeJobstatusItemcalculate_leadtime();} 
 
 try { flushAllField('DeleteItemFormJobstatusItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormJobstatusItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormJobstatusItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormJobstatusItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {JobtypeJobstatusItemJobtypeJobstatusItemcalculate_leadtime(); }catch(Exception){}try {JobtypeJobstatusItemJobtypeJobstatusItemcalculate_moniter_leadtime(); }catch(Exception){}}if(field == 'updateMaster.unit_moniter_leadtime'){JobtypeJobstatusItemJobtypeJobstatusItemcalculate_moniter_leadtime();}if(field == 'updateMaster.moniter_leadtime'){JobtypeJobstatusItemJobtypeJobstatusItemcalculate_moniter_leadtime();}if(field == 'updateMaster.leadtime'){JobtypeJobstatusItemJobtypeJobstatusItemcalculate_leadtime();}if(field == 'updateMaster.unit_leadtime'){JobtypeJobstatusItemJobtypeJobstatusItemcalculate_leadtime();} 
 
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
business-documents type=Jobtype
  standard
    states
    task-list
  business-document name=Jobtype type=Jobtype version=1
    states
    validation enable=true end-date=unbound start-date=17/03/2015 suspend=false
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

