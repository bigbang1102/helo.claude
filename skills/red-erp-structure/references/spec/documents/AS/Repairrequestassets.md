# Repairrequestassets — as-RepairRequestAsset / ใบแจ้งซ่อมสินทรัพย์

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | RepairrequestassetsFacade |
| โมดูล | AS |
| ตารางหลัก | `repairrequestassetsrepairrequestassets` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | ASQ,Repairrequestassets |
| ใช้ใน BP | AA_006_RepairRequestAssets, GEN_AS_005, GEN_AS_005_repairrequestassets |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `repairrequestassetsrepairrequestassets` (UAT ~0 แถว)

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
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / project | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | labelTextL |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | labelTextL |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | labelTextL |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | labelDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / amount | text |  |  |
| caller | String | varchar(64) | NO |  |  | ผู้แจ้ง / caller | text |  |  |
| callback | String | varchar(64) | NO |  |  | เบอร์ติดต่อกลับ / callback | text |  |  |
| calldate | Date | date | NO |  |  | วันที่ติดต่อ / calldate | textDate |  |  |
| calltime | Time | time | NO |  |  | เวลาที่ติดต่อ / calltime | textTimeHMS |  |  |
| priority_work | Integer | decimal(10,0) | NO | 0 |  | ระดับปัญหา / priority_work | radio |  | opt: priority_work |
| problemlist | String | varchar(64) | NO |  |  | อาการเบื้องต้น / problemlist | text |  |  |
| problemlist_remark | String | varchar(64) | NO |  |  | หมายเหตุอาการเสีย / problemlist_remark | text |  |  |
| other_remark | String | varchar(64) | NO |  |  | หมายเหตุเพิ่มเติม / other_remark | text |  |  |
| assign_employee | String | varchar(64) | NO |  |  | ระบุผู้รับผิดชอบ / assign_employee | radio |  | opt: assign_employee |
| price_assets | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินทรัพย์ / price_assets | textNumber2p |  |  |
| price_depreciation | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่คิดค่าเสื่อมได้ / price_depreciation | textNumber2p |  |  |
| coscenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| coscenterCode | String | varchar(50) | NO |  |  | coscenter / costcenter | text |  |  |
| coscenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | NO |  |  | สาขาที่ถือสินทรัพย์ / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(50) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| createbyCode | String | varchar(50) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL | Y |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL | Y |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(50) | NO |  |  | ผู้ถือครองสินทรัพย์ / employee | text |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| employee_requestID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employee_requestCode | String | varchar(50) | NO |  |  | ผู้แจ้งซ่อม / employee_request | text |  |  |
| employee_requestName | String | varchar(64) | NO |  |  |  |  |  |  |
| employee_repairorderID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employee_repairorderCode | String | varchar(50) | NO |  |  | ผู้รับแจ้ง / employee_repairorder | text |  |  |
| employee_repairorderName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(50) | NO |  |  | ผู้ที่ติดต่อ / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsCode | String | varchar(50) | NO |  |  | สินทรัพย์ / assets | text |  |  |
| assetsName | String | varchar(64) | NO |  |  |  |  |  |  |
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
) · repairrequestassets_refdocno_idx(REFDOCNO
) · repairrequestassets_status_idx(STATUS
) · repairrequestassets_txdate_idx(TXDATE
) · repairrequestassets_txtype_idx(TXTYPE
) · UNIQUE repairrequestassetsrepairrequestassets_UIL(TXNO
)

### AttachItem — `repairrequestassetsrepairrequestassetsattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / amount | text |  |  |
| price_assets | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินทรัพย์ / price_assets | textNumber2p |  |  |
| price_depreciation | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่คิดค่าเสื่อมได้ / price_depreciation | textNumber2p |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `REPAIRREQUESTASSETSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(REPAIRREQUESTASSETSID
,DETAILORDERNO
) · UNIQUE REPAIRREQUESTASSETS_UIL(REPAIRREQUESTASSETSID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Repairrequestassetsprice_depreciation(){_setValue_From_Field('price_depreciation', _get_Round_Number(_get_Summation_Field('price_depreciation','DeleteItemFormAssetItem')));}

/*calculate*/function Repairrequestassetsprice_assets(){_setValue_From_Field('price_assets', _get_Round_Number(_get_Summation_Field('price_assets','DeleteItemFormAssetItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Repairrequestassetsprice_depreciation(); }catch(Exception){}try {Repairrequestassetsprice_assets(); }catch(Exception){}}if(field == 'DeleteItemFormAssetItem.price_assets'){Repairrequestassetsprice_assets();}if(field == 'DeleteItemFormAssetItem.price_depreciation'){Repairrequestassetsprice_depreciation();} 
 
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
business-documents type=Repairrequestassets
  standard
    states
    task-list
  business-document name=Repairrequestassets type=Repairrequestassets version=1
    states
    validation enable=true end-date=unbound start-date=19/11/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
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
  business-document name=ASQ type=ASQ version=1
    validation enable=true end-date=unbound start-date=19/11/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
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
      attribute-member data-type=red.inf.repairrequestassets.repairrequestassets.RepairrequestassetsModel
        attributes class-name=red.inf.repairrequestassets.repairrequestassets.RepairrequestassetsAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.repairrequestassets.repairrequestassets.RepairrequestassetsModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")
        attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=departmentCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("departmentCode")
        attribute data-to=departmentName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("departmentName")
```

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/repairrequestassets/form/repairrequestassets/repairrequestassets/repairrequestassetsrepairrequestassets_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, BCODE, BNAME, CALLER

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,B.CODE AS BCODE,B.NAME AS BNAME,A.CALLER FROM  repairrequestassetsrepairrequestassets A , employeeemployee B, assetsassets C WHERE  A.ASSETSID = C.ID AND  A.EMPLOYEE_REQUESTID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/repairrequestassets/form/repairrequestassets/repairrequestassets/repairrequestassetsrepairrequestassets_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, BCODE, BNAME, CALLER
- query: เหมือน `WEB-INF/jsp/repairrequestassets/form/repairrequestassets/repairrequestassets/repairrequestassetsrepairrequestassets_L.jrxml`

### `WEB-INF/jsp/repairrequestassets/report/repairrequestassets/repairrequestassets/repairrequestassetsrepairrequestassets_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, BCODE, BNAME, CALLER
- query: เหมือน `WEB-INF/jsp/repairrequestassets/form/repairrequestassets/repairrequestassets/repairrequestassetsrepairrequestassets_L.jrxml`

### `WEB-INF/jsp/repairrequestassets/report/repairrequestassets/repairrequestassets/repairrequestassetsrepairrequestassets_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, BCODE, BNAME, CALLER
- query: เหมือน `WEB-INF/jsp/repairrequestassets/form/repairrequestassets/repairrequestassets/repairrequestassetsrepairrequestassets_L.jrxml`

