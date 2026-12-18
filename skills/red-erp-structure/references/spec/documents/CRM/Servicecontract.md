# Servicecontract — servicecontract / servicecontract

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ServicecontractFacade |
| โมดูล | CRM |
| ตารางหลัก | `servicecontractservicecontract` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | SC,Servicecontract |
| ใช้ใน BP | CRM_ServiceContract |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `servicecontractservicecontract` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| receive_date | Date | date | NO |  |  | วันที่รับเอกสาร / receive_date | labelDate | Y |  |
| status_doc | String | varchar(64) | NO |  |  | สถานะงาน / status_doc | radio |  | opt: status_doc |
| description | String | text | NO |  |  | รายละเอียด / description | textareamid |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| exists_txno | String | varchar(64) | NO |  |  | เลขที่เอกสารที่เคยสร้าง / exists_txno | text |  |  |
| parent_role_owner | String | varchar(64) | NO |  |  | สิทธิ์เอกสารต้นทาง / parent_role_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิ์ผู้เพิ่มทะเบียน / role_owner | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| customerinterID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customerinterCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / customerinterCode | labelTextL | Y |  |
| customerinterName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / customerinterName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(250) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(250) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| receive_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receive_byCode | String | varchar(64) | NO |  |  | รหัสผู้รับเอกสาร / receive_byCode | labelTextL |  |  |
| receive_byName | String | varchar(64) | NO |  |  | ชื่อผู้รับเอกสาร / receive_byName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(250) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `CUS_CODE` varchar(64), `CUS_NAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE servicecontractservicecontract_UIL(TXNO
)

### attachItem — `servicecontractservicecontractattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | รายการเอกสาร | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textareamid |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SERVICECONTRACTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SERVICECONTRACTID
,DETAILORDERNO
) · UNIQUE SERVICECONTRACT_UIL(SERVICECONTRACTID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*constrain*/function Servicecontractexists_txnoconstrain(){
try {
 if((_getValue_From_Field('exists_txno'))==''){
  removeConstrainError('exists_txno','($exists_txno$)==''');
 }else{
  addConstrainError('exists_txno','($exists_txno$)==''');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*RecalMaster*/function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.exists_txno') {
  Servicecontractexists_txnoconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
Servicecontractexists_txnoconstrain();/*validate*/}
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
business-documents type=Servicecontract
  standard
    states
    task-list
  business-document name=Servicecontract type=Servicecontract version=1
    states
    validation enable=true end-date=unbound start-date=22/01/2015 suspend=false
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
  business-document name=SC type=SC version=1
    validation enable=true end-date=unbound start-date=22/01/2015 suspend=false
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
      init-attribute-member businessdocument-from=CS data-type=red.inf.servicecontract.servicecontract.ServicecontractModel documenttype-from=Formcustomer inittype=one2one item-from=Master
        attribute data-to=status_doc data-type=java.lang.String isGroup=false process-expression="1"
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=role_owner data-to=parent_role_owner data-type=java.lang.String isGroup=false
        attribute data-from=cus_code data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=receive_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=receive_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_Initial_Servicecontract_exists_txno
    states
    hidden
      attribute-member data-type=red.inf.servicecontract.servicecontract.ServicecontractModel
        attributes class-name=red.inf.servicecontract.servicecontract.ServicecontractattachItemModel name=attachItem
    init-attribute
      init-attribute-member data-type=red.inf.servicecontract.servicecontract.ServicecontractModel
        predefine-mappings
          predefine-mapping ⇒ GEN_INITIAL_SERVICECONTRACT
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`CRM_Initial_Servicecontract_exists_txno`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

