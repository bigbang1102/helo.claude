# Countingassets — as-CountingAsset / ใบตรวจนับสินทรัพย์

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | CountingassetsFacade |
| โมดูล | AS |
| ตารางหลัก | `countingassetscountingassets` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | ASC,Countingassets |
| ใช้ใน BP | AA_009_CountingAssets, GEN_AS_008, GEN_AS_008_countingassets |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `countingassetscountingassets` (UAT ~0 แถว)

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
| remark | String | varchar(50) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารอ้างอิงต้นทาง / flow_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(40) | NO |  |  | เลขที่เอกสารอ้างอิงต้นทาง / flow_refdocno | labelText |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | labelTextL |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / project | labelTextL |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | labelTextL |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | labelTextL |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| price_assets | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินทรัพย์ / price_assets | eba_labelNumber2pR |  |  |
| price_depreciation | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่คิดค่าเสื่อมได้ / price_depreciation | eba_labelNumber2pR |  |  |
| coscenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| coscenterCode | String | varchar(50) | NO |  |  | coscenter / costcenter | text |  |  |
| coscenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | NO |  |  | สาขาที่ถือสินทรัพย์ / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(50) | NO |  |  | ประเภทการเคลื่อนไหว / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| createbyCode | String | varchar(50) | NO |  |  | ผู้จัดทำ / createby | text | Y |  |
| createbyName | String | varchar(64) | NO |  |  |  |  | Y |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(50) | NO |  |  | ผู้ถือครองสินทรัพย์ / employee | text |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| employee_countingID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employee_countingCode | String | varchar(50) | NO |  |  | ผู้ตรวจนับ / employee_counting | text |  |  |
| employee_countingName | String | varchar(64) | NO |  |  |  |  |  |  |
| employee_examinerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employee_examinerCode | String | varchar(50) | NO |  |  | ผู้ตรวจสอบ / employee_examiner | text |  |  |
| employee_examinerName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(50) | NO |  |  | สถานที่จัดเก็บสินทรัพย์ / storagelocation | text |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(50) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COSTCENTERID` decimal(10,0), `COSTCENTERCODE` varchar(50), `COSTCENTERNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · countingassets_refdocno_idx(REFDOCNO
) · countingassets_status_idx(STATUS
) · countingassets_txdate_idx(TXDATE
) · countingassets_txno_idx(TXNO
) · countingassets_txtype_idx(TXTYPE
) · UNIQUE countingassetscountingassets_UIL(TXNO
)

### AssetItem — `countingassetscountingassetsassetitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| total_assets | Integer | decimal(10,0) | NO | 0 |  | ยอดตามบัญชี / total_assets | eba_labelNumberR |  |  |
| status_assets | String | varchar(64) | NO |  |  | สถานะตามบัญชี / status_assets | select |  | opt: status_assets |
| total_count | Integer | decimal(10,0) | NO | 0 |  | ยอดตรวจนับ / total_count | eba_labelNumberR |  |  |
| status_assets_count | String | varchar(64) | NO |  |  | สถานะการตรวจนับ / status_assets_count | select |  | opt: status_assets_count |
| difference | Integer | decimal(10,0) | NO | 0 |  | ผลต่าง / difference | eba_labelNumberR |  |  |
| status_counting | String | varchar(64) | NO |  |  | สถานะการตรวจ / status_counting | select |  | opt: status_counting |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารอ้างอิงต้นทาง / flow_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(40) | NO |  |  | เลขที่เอกสารอ้างอิงต้นทาง / flow_refdocno | labelText |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| price_assets | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินทรัพย์ / price_assets | eba_labelNumber2pR |  |  |
| price_depreciation | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่คิดค่าเสื่อมได้ / price_depreciation | eba_labelNumber2pR |  |  |
| assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsCode | String | varchar(50) | NO |  |  | สินทรัพย์ / assets | labelText |  |  |
| assetsName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COUNTINGASSETSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COUNTINGASSETS_UIL(COUNTINGASSETSID
,DETAILORDERNO
) · UNIQUE PRIMARY(COUNTINGASSETSID
,DETAILORDERNO
)

### AttachItem — `countingassetscountingassetsattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COUNTINGASSETSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COUNTINGASSETS_UIL(COUNTINGASSETSID
,DETAILORDERNO
) · UNIQUE PRIMARY(COUNTINGASSETSID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function CountingassetsAssetItemCountingassetsAssetItemtotal_count(){_setValue_From_Field('total_count', (((_getValue_From_Field('total_count')*1.0)-(_getValue_From_Field('total_assets')*1.0))*1.0)-(_getValue_From_Field('total_assets')*1.0));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {CountingassetsAssetItemCountingassetsAssetItemtotal_count(); }catch(Exception){}try {Countingassetsprice_depreciation(); }catch(Exception){}try {Countingassetsprice_assets(); }catch(Exception){}}if(field == 'DeleteItemFormAssetItem.total_assets'){CountingassetsAssetItemCountingassetsAssetItemtotal_count();}if(field == 'DeleteItemFormAssetItem.price_assets'){Countingassetsprice_assets();}if(field == 'DeleteItemFormAssetItem.price_depreciation'){Countingassetsprice_depreciation();} 
 
 try { flushAllField('DeleteItemFormAssetItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormAssetItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*calculate*/function Countingassetsprice_depreciation(){_setValue_From_Field('price_depreciation', _get_Round_Number(_get_Summation_Field('price_depreciation','DeleteItemFormAssetItem')));}

/*calculate*/function Countingassetsprice_assets(){_setValue_From_Field('price_assets', _get_Round_Number(_get_Summation_Field('price_assets','DeleteItemFormAssetItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {CountingassetsAssetItemCountingassetsAssetItemtotal_count(); }catch(Exception){}}if(field == 'updateMaster.total_assets'){CountingassetsAssetItemCountingassetsAssetItemtotal_count();} 
 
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
business-documents type=Countingassets
  standard
    states
    task-list
  business-document name=Countingassets type=Countingassets version=1
    states
    validation enable=true end-date=unbound start-date=13/02/2015 suspend=false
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
  business-document name=ASC type=ASC version=1
    states
    validation enable=true end-date=unbound start-date=13/02/2015 suspend=false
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
      init-attribute-member data-type=red.inf.countingassets.countingassets.CountingassetsModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")
        attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=departmentCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("departmentCode")
        attribute data-to=departmentName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("departmentName")
```

## lookup (lookupdocument) — การเติมค่าเมื่อเลือกข้อมูลอ้างอิง

### Countingassets_ProjectNo.xml

```
lookup name=Countingassets
  sent
    attribute-member data-type=red.inf.countingassets.countingassets.CountingassetsModel
      attributes class-name=red.inf.countingassets.countingassets.CountingassetsAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.countingassets.countingassets.CountingassetsAssetItemModel fill-type=append name=AssetItem
  get
    attribute-member data-type=red.inf.countingassets.countingassets.CountingassetsModel lookup=QUERYDATA("select txno from jobformjobform where status= 'active' ","")
      attribute data-type=java.lang.String name=projectno process-expression=$RESULT.{"txno"} value-type=formula
      attributes class-name=red.inf.countingassets.countingassets.CountingassetsAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.countingassets.countingassets.CountingassetsAssetItemModel fill-type=append name=AssetItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`AA_P_016_Update_Assets_In_CountingAssets`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

