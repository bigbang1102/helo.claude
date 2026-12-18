# Specialledgerupdate — AC-SpecialLedgerUpdate / ใบบันทึกรายการแยกประเภทย่อย (SPL)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | SpecialledgerupdateFacade |
| โมดูล | AC |
| ตารางหลัก | `specialledgerupdatespecialledgerupdate` (UAT ~2 แถว) |
| รุ่นย่อย (businessdocumentextend) | SLU,Specialledgerupdate |
| ใช้ใน BP | GEN_AC_007_SpecialLedger, Test_GL, Test_GL_AP, Test_GL_AR, Test_GL_AR2, Test_Settlement |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `specialledgerupdatespecialledgerupdate` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(20) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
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
| fiscalyears | Integer | decimal(10,0) | NO | 0 | MUL | ปีภาษี / accountfiscalyear | textNumber |  |  |
| period | Integer | decimal(10,0) | NO | 0 | MUL | Period / period | textNumber |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | textarea |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(50) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · specialledgerupdate_fiscalyears_idx(FISCALYEARS
) · specialledgerupdate_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · specialledgerupdate_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · specialledgerupdate_index_createbyname(CREATEBYNAME
) · specialledgerupdate_index_flowrefdocno(FLOW_REFDOCNO
) · specialledgerupdate_index_status(STATUS
) · specialledgerupdate_index_txdate(TXDATE
) · specialledgerupdate_index_txtype(TXTYPE
) · specialledgerupdate_period_idx(PERIOD
) · specialledgerupdate_refdocno_idx(REFDOCNO
) · UNIQUE specialledgerupdatespecialledgerupdate_UIL(TXNO
)

### GLAccountItem — `specialledgerupdatespecialledgerupdateglaccountitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | Double | decimal(21,5) | NO |  |  | DR / dr | eba_labelNumber2pR |  |  |
| cr | Double | decimal(21,5) | NO |  |  | CR / cr | eba_labelNumber2pR |  |  |
| specialledgerview | String | varchar(64) | NO |  |  | ประเภทข้อมูล / specialledgerview | select |  | opt: specialledgerview |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(50) | NO |  |  | หมายเลขรายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialledgerCode | String | varchar(50) | NO |  |  | ค่าข้อมูล / specialledger | labelText |  |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SPECIALLEDGERUPDATEID` decimal(10,0), `BRANCHID` decimal(10,0), `BRANCHCODE` varchar(50), `BRANCHNAME` varchar(64), `CUSTOMERGROUPID` decimal(10,0), `CUSTOMERGROUPCODE` varchar(50), `CUSTOMERGROUPNAME` varchar(64), `MATERIALGROUPID` decimal(10,0), `MATERIALGROUPCODE` varchar(50), `MATERIALGROUPNAME` varchar(64), `VENDORGROUPID` decimal(10,0), `VENDORGROUPCODE` varchar(50), `VENDORGROUPNAME` varchar(64), `BUSINESSPARTNERID` decimal(10,0), `BUSINESSPARTNERCODE` varchar(50), `BUSINESSPARTNERNAME` varchar(64), `DEPARTMENTCODE` varchar(50), `DEPARTMENTNAME` varchar(64), `DEPARTMENTID` decimal(10,0), `CUSTOMERTYPENAME` varchar(64), `PROJECTNO` varchar(64), `MATERIALNAME` varchar(64), `VENDORTYPEID` decimal(10,0), `VENDORTYPECODE` varchar(50), `DIVISIONCODE` varchar(50), `INTERNALORDER` varchar(64), `DIVISIONID` decimal(10,0), `VENDORTYPENAME` varchar(64), `MATERIALID` decimal(10,0), `DIVISIONNAME` varchar(64), `OUTLETCODE` varchar(50), `CUSTOMERTYPECODE` varchar(20), `MATERIALCODE` varchar(64), `MATERIALTYPENAME` varchar(64), `OUTLETID` decimal(10,0), `CUSTOMERTYPEID` decimal(10,0), `OUTLETNAME` varchar(64), `MATERIALTYPEID` decimal(10,0), `MATERIALTYPECODE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SPECIALLEDGERUPDATEID
,DETAILORDERNO
) · UNIQUE SPECIALLEDGERUPDATE_UIL(SPECIALLEDGERUPDATEID
,DETAILORDERNO
) · specialledgerupdate_SPECIALLEDGERUPDATEID_idx(SPECIALLEDGERUPDATEID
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
business-documents type=Specialledgerupdate
  standard
    states
    task-list
  business-document name=Specialledgerupdate type=Specialledgerupdate version=1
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
  business-document name=SLU type=SLU version=1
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
      init-attribute-member data-type=red.inf.specialledgerupdate.specialledgerupdate.SpecialledgerupdateModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_INITIAL_SPEICALLEDGERUPDATE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_49_04_01_CreateSLU_GL`, `F_49_05_01_CreateSLU_Revert_GL`, `F_49_07_01_LoadSpecialledgerUpdate`, `F_49_07_02_Create_SpecialledgerUpdate_Reverse`, `GEN_AC_INITIAL_SPEICALLEDGERUPDATE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

