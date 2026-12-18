# Arsubledgerupdate — arsubledgerupdate / ใบบันทึกลูกหนี้รายตัว (ARU)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ArsubledgerupdateFacade |
| โมดูล | AC |
| ตารางหลัก | `arsubledgerupdatearsubledgerupdate` (UAT ~8 แถว) |
| รุ่นย่อย (businessdocumentextend) | ARU,Arsubledgerupdate |
| ใช้ใน BP | GEN_FI_011_ARUpdate |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `arsubledgerupdatearsubledgerupdate` (UAT ~8 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| fiscalyears | Integer | decimal(10,0) | NO | 0 |  | ปีภาษี / accountfiscalyear | labelNumberR |  |  |
| period | Integer | decimal(10,0) | NO | 0 |  | Period / period | labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | textarea |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| internal_refdoctype | String | varchar(64) | NO |  | MUL | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | labelTextL |  |  |
| businessentityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businessentityCode | String | (ไม่มีคอลัมน์) |  |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL |  |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสชื่อลูกหนี้ / businesspartnerCode | labelTextL |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อชื่อลูกหนี้ / businesspartnerName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการย่อย / document_categoryCode | labelTextL |  |  |
| document_categoryName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการย่อย / document_categoryName | labelTextL |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · arsubledgerupdate_index_createbyname(CREATEBYNAME
) · arsubledgerupdate_index_flowrefdocno(FLOW_REFDOCNO
) · arsubledgerupdate_index_status(STATUS
) · arsubledgerupdate_index_txdate(TXDATE
) · arsubledgerupdate_index_txtype(TXTYPE
) · arsubledgerupdate_intrefdoctype_intrefdocno_index(INTERNAL_REFDOCTYPE
,INTERNAL_REFDOCNO
) · UNIQUE arsubledgerupdatearsubledgerupdate_UIL(TXNO
)

### GLAccountItem — `arsubledgerupdatearsubledgerupdateglaccountitem` (UAT ~7 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dr | eba_labelNumber2pR |  |  |
| cr | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cr | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | textarea |  |  |
| internal_refdoctype | String | varchar(64) | NO |  | MUL | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| material_list | String | varchar(64) | NO |  |  | รหัสสินค้าอ้างอิง / material_list | labelText |  |  |
| doc_dr | Double | decimal(21,5) | NO | 0.00000 |  | Dr ตามเอกสาร / doc_dr | eba_labelNumber2pR |  |  |
| doc_cr | Double | decimal(21,5) | NO | 0.00000 |  | Cr ตามเอกสาร / doc_cr | eba_labelNumber2pR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | ลูกค้า / businesspartner | labelText |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ARSUBLEDGERUPDATEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ARSUBLEDGERUPDATE_UIL(ARSUBLEDGERUPDATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(ARSUBLEDGERUPDATEID
,DETAILORDERNO
) · arsubledgerupdate_arsubledgerupdateid_partnerid_glaccountid(ARSUBLEDGERUPDATEID
,GLACCOUNTID
,VAT_BUSINESSPARTNERID
) · arsubledgerupdate_intrefdoctype_intrefdocno(INTERNAL_REFDOCTYPE
,INTERNAL_REFDOCNO
,GLACCOUNTID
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
business-documents type=Arsubledgerupdate
  standard
    states
    task-list
  business-document name=Arsubledgerupdate type=Arsubledgerupdate version=1
    states
    validation enable=true end-date=unbound start-date=25/11/2015 suspend=false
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
  business-document name=ARU type=ARU version=1
    states
    validation enable=true end-date=unbound start-date=25/11/2015 suspend=false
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
      init-attribute-member data-type=red.inf.arsubledgerupdate.arsubledgerupdate.ArsubledgerupdateModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_ARSUBLEDGERUPDATE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_41_04_01_CreateARU_AP`, `F_41_04_01_CreateARU_AR`, `F_41_04_01_CreateARU_CAP`, `F_41_04_01_CreateARU_CAR`, `F_41_04_01_CreateARU_GL`, `F_41_04_01_CreateARU_GL_new`, `F_41_04_01_CreateARU_PV`, `F_41_04_01_CreateARU_RV`, `F_41_05_01_CreateARU_Revert_GL`, `GEN_AC_P_ARU_LoadARU`, `GEN_AC_P_ARU_Update_RemarkCancel`, `GEN_AC_P_GL_Create_ARU_Reverse`, `GEN_GGW_WEBHOOK_ARU`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

