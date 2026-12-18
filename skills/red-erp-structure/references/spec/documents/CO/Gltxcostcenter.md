# Gltxcostcenter —  ใบปรับปรุงศูนย์ต้นทุน (CostCenter)   / ใบปรับปรุงศูนย์ต้นทุน (CostCenter)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GltxcostcenterFacade |
| โมดูล | CO |
| ตารางหลัก | `gltxcostcentergltxcostcenter` (UAT ~27 แถว) |
| รุ่นย่อย (businessdocumentextend) | GLC,Gltxcostcenter |
| ใช้ใน BP | GEN_AC_008_GltxCenter, GEN_CO_003, Special_Create_GLC_GLP |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `gltxcostcentergltxcostcenter` (UAT ~27 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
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
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / vat_businesspartner_name | text |  |  |
| postingtype | String | varchar(64) | NO |  |  | ประเภทการลงบัญชี / postingtype | text |  |  |
| fiscalyears | Integer | decimal(10,0) | NO | 0 | MUL | ปีภาษี / fiscalyears | labelNumberR | Y |  |
| period | Integer | decimal(10,0) | NO | 0 | MUL | Period / period | labelNumberR | Y |  |
| totaldr | Double | decimal(21,5) | NO | 0.00000 |  | Total Dr. / totaldr | textNumber2p |  |  |
| totalcr | Double | decimal(21,5) | NO | 0.00000 |  | Total Cr. / totalcr | textNumber2p |  |  |
| post_remark | String | varchar(64) | NO |  |  | คำอธิบายรายการลงบัญชี / post_remark | labelTextL |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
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
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| flow_movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| flow_movementtypeCode | String | varchar(50) | NO |  |  | ประเภทรายการต้นทาง / flow_movementtype | text |  |  |
| flow_movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| journalID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| journalCode | String | varchar(50) | NO |  |  | สมุดรายวัน / journal | text |  |  |
| journalName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  |  | รหัสคู่ค้า / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| flow_document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| flow_document_categoryCode | String | varchar(50) | NO |  |  | ประเภทงานเอกสารต้นทาง / flow_document_category | text |  |  |
| flow_document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · gltxcostcenter_fiscalyears_idx(FISCALYEARS
) · gltxcostcenter_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · gltxcostcenter_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · gltxcostcenter_index_createbyname(CREATEBYNAME
) · gltxcostcenter_index_flowrefdocno(FLOW_REFDOCNO
) · gltxcostcenter_index_parentrefdocno(PARENT_REFDOCNO
) · gltxcostcenter_index_status(STATUS
) · gltxcostcenter_index_txdate(TXDATE
) · gltxcostcenter_index_txtype(TXTYPE
) · gltxcostcenter_period_idx(PERIOD
) · gltxcostcenter_refdocno_idx(REFDOCNO
) · UNIQUE gltxcostcentergltxcostcenter_UIL(TXNO
)

### GLAccountItem — `gltxcostcentergltxcostcenterglaccountitem` (UAT ~72 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(50) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(50) | NO |  |  | CostCenter / costcenter | labelText |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| costcenterviewCode | String | varchar(50) | NO |  |  | CostCenterView / costcenterview | labelText | Y |  |
| costcenterviewName | String | varchar(64) | NO |  |  |  |  | Y |  |
| costcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| costcenterhierarchy1Code | String | varchar(50) | NO |  |  | costcenter 1 / costcenterhierarchy1 | labelText | Y |  |
| costcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  | Y |  |
| costcenterhierarchy2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy2Code | String | varchar(50) | NO |  |  | costcenter 2 / costcenterhierarchy2 | labelText |  |  |
| costcenterhierarchy2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy3ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy3Code | String | varchar(50) | NO |  |  | costcenter 3 / costcenterhierarchy3 | labelText |  |  |
| costcenterhierarchy3Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy4ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy4Code | String | varchar(50) | NO |  |  | costcenter 4 / costcenterhierarchy4 | labelText |  |  |
| costcenterhierarchy4Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy5ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy5Code | String | varchar(50) | NO |  |  | costcenter 5 / costcenterhierarchy5 | labelText |  |  |
| costcenterhierarchy5Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy6ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy6Code | String | varchar(50) | NO |  |  | costcenter 6 / costcenterhierarchy6 | labelText |  |  |
| costcenterhierarchy6Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy7ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy7Code | String | varchar(50) | NO |  |  | costcenter 7 / costcenterhierarchy7 | labelText |  |  |
| costcenterhierarchy7Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy8ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy8Code | String | varchar(50) | NO |  |  | costcenter 8 / costcenterhierarchy8 | labelText |  |  |
| costcenterhierarchy8Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy9ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy9Code | String | varchar(50) | NO |  |  | costcenter 9 / costcenterhierarchy9 | labelText |  |  |
| costcenterhierarchy9Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy10ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy10Code | String | varchar(50) | NO |  |  | costcenter 10 / costcenterhierarchy10 | labelText |  |  |
| costcenterhierarchy10Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy11ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy11Code | String | varchar(50) | NO |  |  | costcenter 11 / costcenterhierarchy11 | labelText |  |  |
| costcenterhierarchy11Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy12ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy12Code | String | varchar(50) | NO |  |  | costcenter 12 / costcenterhierarchy12 | labelText |  |  |
| costcenterhierarchy12Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy13ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy13Code | String | varchar(50) | NO |  |  | costcenter 13 / costcenterhierarchy13 | labelText |  |  |
| costcenterhierarchy13Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy14ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy14Code | String | varchar(50) | NO |  |  | costcenter 14 / costcenterhierarchy14 | labelText |  |  |
| costcenterhierarchy14Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy15ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy15Code | String | varchar(50) | NO |  |  | costcenter 15 / costcenterhierarchy15 | labelText |  |  |
| costcenterhierarchy15Name | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXCOSTCENTERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTXCOSTCENTER_UIL(GLTXCOSTCENTERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXCOSTCENTERID
,DETAILORDERNO
)

### AttachItem — `gltxcostcentergltxcostcenterattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXCOSTCENTERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTXCOSTCENTER_UIL(GLTXCOSTCENTERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXCOSTCENTERID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Gltxcostcentertotaldr(){_setValue_From_Field('totaldr', _get_Round_Number(_get_Summation_Field('dramount','DeleteItemFormGLAccountItem')));}

/*calculate*/function Gltxcostcentertotalcr(){_setValue_From_Field('totalcr', _get_Round_Number(_get_Summation_Field('cramount','DeleteItemFormGLAccountItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Gltxcostcentertotaldr(); }catch(Exception){}try {Gltxcostcentertotalcr(); }catch(Exception){}}if(field == 'DeleteItemFormGLAccountItem.dramount'){Gltxcostcentertotaldr();}if(field == 'DeleteItemFormGLAccountItem.cramount'){Gltxcostcentertotalcr();} 
 
 try { flushAllField('DeleteItemFormGLAccountItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormGLAccountItem'); } catch (Exception){ } 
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
business-documents type=Gltxcostcenter
  standard
    states
    task-list
  business-document name=Gltxcostcenter type=Gltxcostcenter version=1
    states
    validation enable=true end-date=unbound start-date=19/02/2016 suspend=false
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
  business-document name=GLC type=GLC version=1
    states
    validation enable=true end-date=unbound start-date=19/02/2016 suspend=false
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
      init-attribute-member data-type=red.inf.gltxcostcenter.gltxcostcenter.GltxcostcenterModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CO_INITIAL_GLTXCOSTCENTER
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_58_05_01_LoadGltxCostcenter`, `F_58_05_02_Create_Gltxcostcenter_Reverse`, `F_58_06_CreateGltxcostcenter`, `F_58_06_UpdatePathGltxcostcenter`, `GEN_CO_INITIAL_GLTXCOSTCENTER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

