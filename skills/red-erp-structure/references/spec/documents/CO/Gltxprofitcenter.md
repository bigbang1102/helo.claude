# Gltxprofitcenter —  ใบปรับปรุงศูนย์กำไร (ProfitCenter) / ใบปรับปรุงศูนย์กำไร (ProfitCenter)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GltxprofitcenterFacade |
| โมดูล | CO |
| ตารางหลัก | `gltxprofitcentergltxprofitcenter` (UAT ~7 แถว) |
| รุ่นย่อย (businessdocumentextend) | GLP,Gltxprofitcenter |
| ใช้ใน BP | GEN_CO_004_GLProfitCenter, Special_Create_GLC_GLP |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `gltxprofitcentergltxprofitcenter` (UAT ~7 แถว)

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
| postingtype | String | varchar(64) | NO |  |  | ประเภทการลงบัญชี / postingtype | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อผู้ขาย / vat_businesspartner_name | text |  |  |
| fiscalyears | Integer | decimal(10,0) | NO | 0 | MUL | ปีภาษี / fiscalyears | labelNumberR | Y |  |
| period | Integer | decimal(10,0) | NO | 0 | MUL | Period / period | labelNumberR | Y |  |
| post_remark | String | varchar(64) | NO |  |  | คำอธิบายรายการลงบัญชี / post_remark | labelTextL |  |  |
| totaldr | Double | decimal(21,5) | NO | 0.00000 |  | Total Dr. / totaldr | textNumber2p |  |  |
| totalcr | Double | decimal(21,5) | NO | 0.00000 |  | Total Cr. / totalcr | textNumber2p |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | labelTextL |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(250) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| journalID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| journalCode | String | varchar(50) | NO |  |  | สมุดรายวัน / journal | text |  |  |
| journalName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  |  | ลูกค้า / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `FLOW_DOCUMENT_CATEGORYID` decimal(10,0), `FLOW_DOCUMENT_CATEGORYCODE` varchar(50), `FLOW_DOCUMENT_CATEGORYNAME` varchar(64), `FLOW_MOVEMENTTYPEID` decimal(10,0), `FLOW_MOVEMENTTYPECODE` varchar(50), `FLOW_MOVEMENTTYPENAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · gltxprofitcenter_fiscalyears_idx(FISCALYEARS
) · gltxprofitcenter_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · gltxprofitcenter_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · gltxprofitcenter_index_createbyname(CREATEBYNAME
) · gltxprofitcenter_index_flowrefdocno(FLOW_REFDOCNO
) · gltxprofitcenter_index_status(STATUS
) · gltxprofitcenter_index_txdate(TXDATE
) · gltxprofitcenter_index_txtype(TXTYPE
) · gltxprofitcenter_period_idx(PERIOD
) · gltxprofitcenter_refdocno_idx(REFDOCNO
) · UNIQUE gltxprofitcentergltxprofitcenter_UIL(TXNO
)

### GLAccountItem — `gltxprofitcentergltxprofitcenterglaccountitem` (UAT ~24 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(50) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(50) | NO |  |  | ProfitCenter / profitcenter | labelText |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| profitcenterviewCode | String | varchar(50) | NO |  |  | ProfitCenterView / profitcenterview | labelText | Y |  |
| profitcenterviewName | String | varchar(64) | NO |  |  |  |  | Y |  |
| profitcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| profitcenterhierarchy1Code | String | varchar(50) | NO |  |  | profitcenter 1 / profitcenterhierarchy1 | labelText | Y |  |
| profitcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  | Y |  |
| profitcenterhierarchy2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy2Code | String | varchar(50) | NO |  |  | profitcenter 2 / profitcenterhierarchy2 | labelText |  |  |
| profitcenterhierarchy2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy3ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy3Code | String | varchar(50) | NO |  |  | profitcenter 3 / profitcenterhierarchy3 | labelText |  |  |
| profitcenterhierarchy3Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy4ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy4Code | String | varchar(50) | NO |  |  | profitcenter 4 / profitcenterhierarchy4 | labelText |  |  |
| profitcenterhierarchy4Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy5ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy5Code | String | varchar(50) | NO |  |  | profitcenter 5 / profitcenterhierarchy5 | labelText |  |  |
| profitcenterhierarchy5Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy6ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy6Code | String | varchar(50) | NO |  |  | profitcenter 6 / profitcenterhierarchy6 | labelText |  |  |
| profitcenterhierarchy6Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy7ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy7Code | String | varchar(50) | NO |  |  | profitcenter 7 / profitcenterhierarchy7 | labelText |  |  |
| profitcenterhierarchy7Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy8ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy8Code | String | varchar(50) | NO |  |  | profitcenter 8 / profitcenterhierarchy8 | labelText |  |  |
| profitcenterhierarchy8Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy9ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy9Code | String | varchar(50) | NO |  |  | profitcenter 9 / profitcenterhierarchy9 | labelText |  |  |
| profitcenterhierarchy9Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy10ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy10Code | String | varchar(50) | NO |  |  | profitcenter 10 / profitcenterhierarchy10 | labelText |  |  |
| profitcenterhierarchy10Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy11ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy11Code | String | varchar(50) | NO |  |  | profitcenter 11 / profitcenterhierarchy11 | labelText |  |  |
| profitcenterhierarchy11Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy12ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy12Code | String | varchar(50) | NO |  |  | profitcenter 12 / profitcenterhierarchy12 | labelText |  |  |
| profitcenterhierarchy12Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy13ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy13Code | String | varchar(50) | NO |  |  | profitcenter 13 / profitcenterhierarchy13 | labelText |  |  |
| profitcenterhierarchy13Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy14ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy14Code | String | varchar(50) | NO |  |  | profitcenter 14 / profitcenterhierarchy14 | labelText |  |  |
| profitcenterhierarchy14Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy15ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy15Code | String | varchar(50) | NO |  |  | profitcenter 15 / profitcenterhierarchy15 | labelText |  |  |
| profitcenterhierarchy15Name | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXPROFITCENTERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTXPROFITCENTER_UIL(GLTXPROFITCENTERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXPROFITCENTERID
,DETAILORDERNO
)

### AttachItem — `gltxprofitcentergltxprofitcenterattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXPROFITCENTERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTXPROFITCENTER_UIL(GLTXPROFITCENTERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXPROFITCENTERID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Gltxprofitcentertotaldr(){_setValue_From_Field('totaldr', _get_Round_Number(_get_Summation_Field('dramount','DeleteItemFormGLAccountItem')));}

/*calculate*/function Gltxprofitcentertotalcr(){_setValue_From_Field('totalcr', _get_Round_Number(_get_Summation_Field('cramount','DeleteItemFormGLAccountItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Gltxprofitcentertotaldr(); }catch(Exception){}try {Gltxprofitcentertotalcr(); }catch(Exception){}}if(field == 'DeleteItemFormGLAccountItem.dramount'){Gltxprofitcentertotaldr();}if(field == 'DeleteItemFormGLAccountItem.cramount'){Gltxprofitcentertotalcr();} 
 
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
business-documents type=Gltxprofitcenter
  standard
    states
    task-list
  business-document name=Gltxprofitcenter type=Gltxprofitcenter version=1
    states
    validation enable=true end-date=unbound start-date=06/03/2016 suspend=false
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
  business-document name=GLP type=GLP version=1
    states
    validation enable=true end-date=unbound start-date=06/03/2016 suspend=false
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
      init-attribute-member data-type=red.inf.gltxprofitcenter.gltxprofitcenter.GltxprofitcenterModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CO_INITIAL_GLTXPROFITCENTER
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_58_06_CreateGltxprofitcenter`, `F_58_06_UpdatePathGltxprofitcenter`, `F_59_05_01_LoadGltxprofitCenter`, `F_59_05_02_Create_GltxprofitCenter_Reverse`, `GEN_CO_INITIAL_GLTXPROFITCENTER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

