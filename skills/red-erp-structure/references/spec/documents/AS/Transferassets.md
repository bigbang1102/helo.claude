# Transferassets — as-TransferAsset / ใบโอนย้ายทรัพย์สิน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | TransferassetsFacade |
| โมดูล | AS |
| ตารางหลัก | `transferassetstransferassets` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | AST,TA,Transferassets |
| ใช้ใน BP | GEN_AS_002, GEN_AS_002_transferassets |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `transferassetstransferassets` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงต้นทาง / parent_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงต้นทาง / parent_refdocno | labelText |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | YES |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| price_assets_gi | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินทรัพย์เบิกออก / price_assets_gi | textNumber2p |  |  |
| price_depreciation_gi | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่คิดค่าเสื่อมได้(เบิกออก) / price_depreciation_gi | textNumber2p |  |  |
| price_assets_gr | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินทรัพย์รับเข้า / price_assets_gr | textNumber2p |  |  |
| price_depreciation_gr | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่คิดค่าเสื่อมได้(รับเข้า) / price_depreciation_gr | textNumber2p |  |  |
| lifetime | Integer | decimal(10,0) | NO | 0 |  | อายุการใช้งาน / lifetime | textNumber |  |  |
| lifetime_depreciation | Integer | decimal(10,0) | NO | 0 |  | อายุการใช้งาน (คำนวณค่าเสื่อม) / lifetime_depreciation | textNumber |  |  |
| coscenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| coscenterCode | String | varchar(50) | NO |  |  | coscenter / costcenter | text |  |  |
| coscenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | NO |  |  | รหัสสาขา / branchCode | labelTextL |  |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| branch_destinationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branch_destinationCode | String | varchar(50) | NO |  |  | สาขาที่ถือครองสินทรัพย์ใหม่ / branch_destination | text |  |  |
| branch_destinationName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| employee_destinationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employee_destinationCode | String | varchar(50) | NO |  | MUL | ผู้ถือครองสินทรัพย์ใหม่ / employee_destination | text |  |  |
| employee_destinationName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(50) | NO |  |  | รหัสหน่วยงาน / departmentCode | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อหน่วยงาน / departmentName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `INTERNALORDER` varchar(64), `DESCRIPTION` varchar(64), `COSTCENTERID` decimal(10,0), `COSTCENTERCODE` varchar(50), `COSTCENTERNAME` varchar(64), `PRICE_ASSETS` decimal(21,5), `PRICE_DEPRECIATION` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · transferassets_employee_destinationcode_idx(EMPLOYEE_DESTINATIONCODE
) · transferassets_refdocno_idx(REFDOCNO
) · transferassets_status_idx(STATUS
) · transferassets_txdate_idx(TXDATE
) · transferassets_txno_idx(TXNO
) · transferassets_txtype_idx(TXTYPE
) · UNIQUE transferassetstransferassets_UIL(TXNO
)

### GiassetsItem — `transferassetstransferassetsgiassetsitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงต้นทาง / parent_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงต้นทาง / parent_refdocno | labelText |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / parent_refdetailorderno | labelText |  |  |
| price_assets | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินทรัพย์ / price_assets | eba_labelNumber2pR |  |  |
| price_depreciation | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่คิดค่าเสื่อมได้ / price_depreciation | eba_labelNumber2pR |  |  |
| price_assets_period_before | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าวันสุดท้ายของรอบบัญชีก่อน / price_assets_period_before | eba_labelNumber2pR |  |  |
| price_assets_period | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเสื่อมที่หักในรอบบัญชีนี้ / price_assets_period | eba_labelNumber2pR |  |  |
| acc_depreciation | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเสื่อมสะสม / acc_depreciation | eba_labelNumber2pR |  |  |
| book_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปัจจุบัน / book_value | eba_labelNumber2pR |  |  |
| assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| assetsCode | String | varchar(64) | NO |  |  | สินทรัพย์ / assets | labelText | Y |  |
| assetsName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERASSETSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERASSETSID
,DETAILORDERNO
) · UNIQUE TRANSFERASSETS_UIL(TRANSFERASSETSID
,DETAILORDERNO
)

### GrassetsItem — `transferassetstransferassetsgrassetsitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงต้นทาง / parent_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงต้นทาง / parent_refdocno | labelText |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / parent_refdetailorderno | labelText |  |  |
| price_assets | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินทรัพย์ / price_assets | eba_labelNumber2pR |  |  |
| price_depreciation | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่คิดค่าเสื่อมได้ / price_depreciation | eba_labelNumber2pR |  |  |
| assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| assetsCode | String | varchar(64) | NO |  |  | สินทรัพย์ / assets | labelText | Y |  |
| assetsName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERASSETSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERASSETSID
,DETAILORDERNO
) · UNIQUE TRANSFERASSETS_UIL(TRANSFERASSETSID
,DETAILORDERNO
)

### AttachItem — `transferassetstransferassetsattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TRANSFERASSETSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TRANSFERASSETSID
,DETAILORDERNO
) · UNIQUE TRANSFERASSETS_UIL(TRANSFERASSETSID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*RecalMaster*/function recal(field) {if(field=='all'){try {Transferassetsprice_assets_gr(); }catch(Exception){}try {Transferassetsprice_depreciation_gr(); }catch(Exception){}try {Transferassetsprice_assets_gi(); }catch(Exception){}try {Transferassetsprice_depreciation_gi(); }catch(Exception){}}if(field == 'DeleteItemFormGiassetsItem.price_assets'){Transferassetsprice_assets_gi();}if(field == 'DeleteItemFormGrassetsItem.price_depreciation'){Transferassetsprice_depreciation_gr();}if(field == 'DeleteItemFormGiassetsItem.price_depreciation'){Transferassetsprice_depreciation_gi();}if(field == 'DeleteItemFormGrassetsItem.price_assets'){Transferassetsprice_assets_gr();} 
 
 try { flushAllField('DeleteItemFormGiassetsItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormGrassetsItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormGiassetsItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormGrassetsItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*calculate*/function Transferassetsprice_assets_gr(){_setValue_From_Field('price_assets_gr', _get_Round_Number(_get_Summation_Field('price_assets','DeleteItemFormGrassetsItem')));}

/*calculate*/function Transferassetsprice_depreciation_gr(){_setValue_From_Field('price_depreciation_gr', _get_Round_Number(_get_Summation_Field('price_depreciation','DeleteItemFormGrassetsItem')));}

/*calculate*/function Transferassetsprice_depreciation_gi(){_setValue_From_Field('price_depreciation_gi', _get_Round_Number(_get_Summation_Field('price_depreciation','DeleteItemFormGiassetsItem')));}

/*calculate*/function Transferassetsprice_assets_gi(){_setValue_From_Field('price_assets_gi', _get_Round_Number(_get_Summation_Field('price_assets','DeleteItemFormGiassetsItem')));}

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
business-documents type=Transferassets
  standard
    states
    task-list
  business-document name=Transferassets type=Transferassets version=1
    validation enable=true end-date=unbound start-date=10/04/2012 suspend=false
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
      attribute-member data-type=red.inf.transferassets.transferassets.TransferassetsModel
        attributes class-name=red.inf.transferassets.transferassets.TransferassetsAssetItemModel name=AssetItem
  business-document name=TA type=TA version=1
    validation enable=true end-date=unbound start-date=10/04/2012 suspend=false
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
      attribute-member data-type=red.inf.transferassets.transferassets.TransferassetsModel
        attributes class-name=red.inf.transferassets.transferassets.TransferassetsAssetItemModel name=AssetItem
        attributes class-name=red.inf.transferassets.transferassets.TransferassetsreminderItemModel name=reminderItem
  business-document name=AST type=AST version=1
    validation enable=true end-date=unbound start-date=10/04/2012 suspend=false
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
      attribute-member data-type=red.inf.transferassets.transferassets.TransferassetsModel
        attributes class-name=red.inf.transferassets.transferassets.TransferassetsAssetItemModel name=AssetItem
        attributes class-name=red.inf.transferassets.transferassets.TransferassetsAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.transferassets.transferassets.TransferassetsModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")
        attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchname")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=departmentCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("departmentCode")
        attribute data-to=departmentName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("departmentName")
```

## lookup (lookupdocument) — การเติมค่าเมื่อเลือกข้อมูลอ้างอิง

### Transferassets_ProjectNo.xml

```
lookup name=Transferassets
  sent
    attribute-member data-type=red.inf.transferassets.transferassets.TransferassetsModel
      attributes class-name=red.inf.transferassets.transferassets.TransferassetsAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.transferassets.transferassets.TransferassetsAssetItemModel fill-type=append name=AssetItem
  get
    attribute-member data-type=red.inf.transferassets.transferassets.TransferassetsModel lookup=QUERYDATA("select txno from jobformjobform where status= 'active' ","")
      attribute data-type=java.lang.String name=projectno process-expression=$RESULT.{"txno"} value-type=formula
      attributes class-name=red.inf.transferassets.transferassets.TransferassetsAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.transferassets.transferassets.TransferassetsAssetItemModel fill-type=append name=AssetItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`AA_P_008_Update_Default_Location_In_TransferAssets`, `AA_P_009_Update_Default_Employee_In_TransferAssets`, `AA_P_013_Update_From_EmployeeLocation_In_TransferAssets`, `AA_P_014_Update_From_User_Approve_In_TransferAssets`, `AS_P_002_Update_Transferasset_storagelocation`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/transferassets/form/transferassets/transferassets/transferassetstransferassets_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  transferassetstransferassets A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/transferassets/form/transferassets/transferassets/transferassetstransferassets_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/transferassets/form/transferassets/transferassets/transferassetstransferassets_L.jrxml`

### `WEB-INF/jsp/transferassets/form/transferassets/transferassets/transferassetstransferassetsassetitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.transferassetsID  FROM  transferassetstransferassetsassetitem A , employeeemployee D, locationlocation C, assetsassets B WHERE  A.TO_EMPLOYEEID = D.ID AND  A.TO_LOCATIONID = C.ID AND  A.ASSETSID = B.ID AND TRANSFERASSETSID=$P{masterid}
```

### `WEB-INF/jsp/transferassets/form/transferassets/transferassets/transferassetstransferassetsassetitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/transferassets/form/transferassets/transferassets/transferassetstransferassetsassetitem_L.jrxml`

### `WEB-INF/jsp/transferassets/report/transferassets/transferassets/transferassetstransferassets_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/transferassets/form/transferassets/transferassets/transferassetstransferassets_L.jrxml`

### `WEB-INF/jsp/transferassets/report/transferassets/transferassets/transferassetstransferassets_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/transferassets/form/transferassets/transferassets/transferassetstransferassets_L.jrxml`

### `WEB-INF/jsp/transferassets/report/transferassets/transferassets/transferassetstransferassetsassetitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.TRANSFERASSETSID  FROM  transferassetstransferassetsassetitem A , employeeemployee D, locationlocation C, assetsassets B WHERE  A.TO_EMPLOYEEID = D.ID AND  A.TO_LOCATIONID = C.ID AND  A.ASSETSID = B.ID AND TRANSFERASSETSID=$P{masterid}
```

### `WEB-INF/jsp/transferassets/report/transferassets/transferassets/transferassetstransferassetsassetitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/transferassets/report/transferassets/transferassets/transferassetstransferassetsassetitem_L.jrxml`

