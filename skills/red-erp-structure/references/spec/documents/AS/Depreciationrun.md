# Depreciationrun — AS-DepreciationRun / ใบคำนวณค่าเสื่อมราคาทรัพย์สิน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | DepreciationrunFacade |
| โมดูล | AS |
| ตารางหลัก | `depreciationrundepreciationrun` (UAT ~1 แถว) |
| รุ่นย่อย (businessdocumentextend) | ASD,Depreciationrun |
| ใช้ใน BP | GEN_AS_009, GEN_AS_009_depreciationrun |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `depreciationrundepreciationrun` (UAT ~1 แถว)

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
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| from_period | Integer | decimal(10,0) | NO | 0 |  | จากเดือน / from_period | labelNumberR |  |  |
| from_fiscalyears | Integer | decimal(10,0) | NO | 0 |  | จากปีบัญชี / from_fiscalyears | labelNumberR |  |  |
| to_period | Integer | decimal(10,0) | NO | 0 |  | ถึงเดือน / to_period | labelNumberR |  |  |
| to_fiscalyears | Integer | decimal(10,0) | NO | 0 |  | ถึงปีบัญชี / to_fiscalyears | labelNumberR |  |  |
| book_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปัจจุบัน / book_value | textNumber2p |  |  |
| depreciation_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเสื่อม / depreciation_amount | textNumber2p |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / project | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | YES |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | YES |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| coscenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| coscenterCode | String | varchar(50) | NO |  |  | coscenter / costcenter | text |  |  |
| coscenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(50) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(50) | NO |  |  | รหัสแผนก / departmentCode | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / departmentName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COSTCENTERID` decimal(10,0), `COSTCENTERCODE` varchar(50), `COSTCENTERNAME` varchar(64), `PRICE_ASSETS` decimal(21,5), `PRICE_DEPRECIATION` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · depreciationrun_refdocno_idx(REFDOCNO
) · depreciationrun_status_idx(STATUS
) · depreciationrun_txdate_idx(TXDATE
) · depreciationrun_txno_idx(TXNO
) · depreciationrun_txtype_idx(TXTYPE
) · UNIQUE depreciationrundepreciationrun_UIL(TXNO
)

### DrepreciationGLItem — `depreciationrundepreciationrundrepreciationglitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | หมายเลขบัญชีค่าเสื่อม / Drepeciation_GL | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DEPRECIATIONRUNID` decimal(10,0), `FLOW_REFDOCTYPE` varchar(64), `FLOW_REFDOCNO` varchar(64), `FLOW_REFDETAILORDERNO` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DEPRECIATIONRUN_UIL(DEPRECIATIONRUNID
,DETAILORDERNO
) · UNIQUE PRIMARY(DEPRECIATIONRUNID
,DETAILORDERNO
)

### AssetsclassItem — `depreciationrundepreciationrunassetsclassitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| remark | String | varchar(64) | YES |  |  | หมายเหต / Remark | textarea | Y |  |
| assetsclassID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| assetsclassCode | String | varchar(50) | NO |  |  | กลุ่มสินทรัพย์ / assetsclass | labelText | Y |  |
| assetsclassName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DEPRECIATIONRUNID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DEPRECIATIONRUN_UIL(DEPRECIATIONRUNID
,DETAILORDERNO
) · UNIQUE PRIMARY(DEPRECIATIONRUNID
,DETAILORDERNO
)

### DepreciationAssetItem — `depreciationrundepreciationrundepreciationassetitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| from_date | Date | date | NO |  |  | คิดตั้งแต่วันที่ / from_date | labelDate |  |  |
| to_date | Date | date | NO |  |  | คิดถึงวันที่ / to_date | labelDate |  |  |
| book_value | Double | decimal(21,5) | YES | 0.00000 |  | มูลค่าปัจจุบัน / book_value | textNumber2p |  |  |
| depreciation_amount | Double | decimal(21,5) | YES | 0.00000 |  | ค่าเสื่อม / depreciation_amount | textNumber2p |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea | Y |  |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsCode | String | varchar(50) | NO |  |  | รายการสินทรัพย์ / assets | labelText |  |  |
| assetsName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| assetsclassID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsclassCode | String | varchar(50) | NO |  |  | กลุ่มสินทรัพย์ / assetsclass | labelText | Y |  |
| assetsclassName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DEPRECIATIONRUNID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DEPRECIATIONRUN_UIL(DEPRECIATIONRUNID
,DETAILORDERNO
) · UNIQUE PRIMARY(DEPRECIATIONRUNID
,DETAILORDERNO
)

### AttachItem — `depreciationrundepreciationrunattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DEPRECIATIONRUNID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DEPRECIATIONRUN_UIL(DEPRECIATIONRUNID
,DETAILORDERNO
) · UNIQUE PRIMARY(DEPRECIATIONRUNID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Depreciationrundepreciation_amount(){_setValue_From_Field('depreciation_amount', _get_Round_Number(_get_Summation_Field('depreciation_amount','DeleteItemFormDepreciationAssetItem')));}

/*calculate*/function Depreciationrunbook_value(){_setValue_From_Field('book_value', _get_Round_Number(_get_Summation_Field('book_value','DeleteItemFormDepreciationAssetItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Depreciationrunbook_value(); }catch(Exception){}try {Depreciationrundepreciation_amount(); }catch(Exception){}}if(field == 'DeleteItemFormDepreciationAssetItem.book_value'){Depreciationrunbook_value();}if(field == 'DeleteItemFormDepreciationAssetItem.depreciation_amount'){Depreciationrundepreciation_amount();} 
 
 try { flushAllField('DeleteItemFormDepreciationAssetItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDepreciationAssetItem'); } catch (Exception){ } 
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
business-documents type=Depreciationrun
  standard
    states
    task-list
  business-document name=Depreciationrun type=Depreciationrun version=1
    states
    validation enable=true end-date=unbound start-date=09/09/2015 suspend=false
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
  business-document name=ASD type=ASD version=1
    states
    validation enable=true end-date=unbound start-date=09/09/2015 suspend=false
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
      init-attribute-member data-type=red.inf.depreciationrun.depreciationrun.DepreciationrunModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")
        attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=departmentCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("departmentCode")
        attribute data-to=departmentName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("departmentName")
        predefine-mappings
          predefine-mapping ⇒ GEN_AS_INITIAL_DEPRECIATIONRUN
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_67_01_01_Update_AssetsItem`, `F_68_Update_Asset`, `GEN_AS_INITIAL_DEPRECIATIONRUN`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

