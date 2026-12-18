# Budgetupdate —  ใบบันทึกงบประมาณ (BGU) / ใบบันทึกงบประมาณ (BGU)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | BudgetupdateFacade |
| โมดูล | CO |
| ตารางหลัก | `budgetupdatebudgetupdate` (UAT ~170 แถว) |
| รุ่นย่อย (businessdocumentextend) | BGU,Budgetupdate |
| ใช้ใน BP | GEN_CO_002_BudgetUpdate |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `budgetupdatebudgetupdate` (UAT ~170 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  | MUL | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| budgetyear | Integer | decimal(10,0) | NO | 0 |  | ปีงบประมาณ / budgetyear | textNumber |  |  |
| budgetmonth | Integer | decimal(10,0) | NO | 0 |  | เดือนงบประมาณ / budgetmonth | textNumber |  |  |
| doctype | String | varchar(64) | NO |  |  | ประเภทเอกสารที่ตัดงบประมาณ / doctype | text |  |  |
| doc_status | String | varchar(64) | NO |  |  | สถานะเอกสาร / doc_status | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(50) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(50) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COST_ASSIGNMENT` varchar(64), `DISTRIBUTE_COST` varchar(64), `INTERNALORDER` varchar(64), `PROJECTNO` varchar(64), `COSTCENTERID` decimal(10,0), `COSTCENTERCODE` varchar(50), `COSTCENTERNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · budgetupdate_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · budgetupdate_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · budgetupdate_index_createbyname(CREATEBYNAME
) · budgetupdate_index_flowrefdocno(FLOW_REFDOCNO
) · budgetupdate_index_status(STATUS
) · budgetupdate_index_txdate(TXDATE
) · budgetupdate_index_txtype(TXTYPE
) · budgetupdate_refdocno_idx(REFDOCNO
) · UNIQUE budgetupdatebudgetupdate_UIL(TXNO
)

### BudgetItem — `budgetupdatebudgetupdatebudgetitem` (UAT ~47 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | Double | decimal(21,5) | NO | 0.00000 |  | งบประมาณใช้ไป / dr | eba_labelNumber2pR |  |  |
| cr | Double | decimal(21,5) | NO | 0.00000 |  | คืนงบประมาณ / cr | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| budgetdate | Date | date | NO |  |  | วันที่ตัดงบประมาณ / budgetdate | labelDate |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(50) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(50) | NO |  |  | กลุ่มสินค้า / materialgroup | labelText |  |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUDGETUPDATEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUDGETUPDATE_UIL(BUDGETUPDATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUDGETUPDATEID
,DETAILORDERNO
)

### AttachItem — `budgetupdatebudgetupdateattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BUDGETUPDATEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BUDGETUPDATE_UIL(BUDGETUPDATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(BUDGETUPDATEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*function*/function BudgetupdateBudgetItemBudgetupdateBudgetItembudgetdate(){_setValue_From_Field('budgetdate', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {BudgetupdateBudgetItemBudgetupdateBudgetItembudgetdate(); }catch(Exception){}}if(field == 'DeleteItemFormBudgetItem.quantity'){BudgetupdateBudgetItemBudgetupdateBudgetItembudgetdate();}if(field == 'DeleteItemFormBudgetItem.price_per_unit'){BudgetupdateBudgetItemBudgetupdateBudgetItembudgetdate();} 
 
 try { flushAllField('DeleteItemFormBudgetItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormBudgetItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {BudgetupdateBudgetItemBudgetupdateBudgetItembudgetdate(); }catch(Exception){}}if(field == 'updateMaster.quantity'){BudgetupdateBudgetItemBudgetupdateBudgetItembudgetdate();}if(field == 'updateMaster.price_per_unit'){BudgetupdateBudgetItemBudgetupdateBudgetItembudgetdate();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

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
business-documents type=Budgetupdate
  standard
    states
    task-list
  business-document name=Budgetupdate type=Budgetupdate version=1
    validation enable=true end-date=unbound start-date=10/11/2015 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.budgetupdate.budgetupdate.BudgetupdateModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=parent_refdoctype
        attribute hiddentype=hide name=parent_refdocno
        attribute hiddentype=hide name=internal_refdoctype
        attribute hiddentype=hide name=internal_refdocno
        attributes class-name=red.inf.budgetupdate.budgetupdate.BudgetupdateBudgetItemModel name=BudgetItem
        attributes class-name=red.inf.budgetupdate.budgetupdate.BudgetupdateAttachItemModel name=AttachItem
  business-document name=BGU type=BGU version=1
    validation enable=true end-date=unbound start-date=10/11/2015 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.budgetupdate.budgetupdate.BudgetupdateModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=parent_refdoctype
        attribute hiddentype=hide name=parent_refdocno
        attribute hiddentype=hide name=internal_refdoctype
        attribute hiddentype=hide name=internal_refdocno
        attributes class-name=red.inf.budgetupdate.budgetupdate.BudgetupdateBudgetItemModel name=BudgetItem
        attributes class-name=red.inf.budgetupdate.budgetupdate.BudgetupdateAttachItemModel name=AttachItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CO_FTP_002_POST_DR`, `GEN_CO_FTP_002_POST_DR_AP`, `GEN_CO_FTP_002_POST_DR_AP_notRef`, `GEN_CO_FTP_002_POST_DR_PR`, `GEN_CO_FTP_003_POST_CR`, `GEN_CO_FTP_004_LOAD_BGU`, `GEN_CO_FTP_004_REVERT_REF`, `GEN_CO_FTP_004_UNREVERT_REF`, `GEN_CO_FTP_005_POST_CN`, `GEN_CO_FTP_005_POST_DN`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

