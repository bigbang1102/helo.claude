# Createbusinesspartner — ใบสร้างข้อมูลคู่ค้า / ใบสร้างข้อมูลคู่ค้า

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | CreatebusinesspartnerFacade |
| โมดูล | CR |
| ตารางหลัก | `createbusinesspartnercreatebusinesspartner` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | CBP,Createbusinesspartner |
| ใช้ใน BP | GEN_GGW_002_CREATEBUSINESSPARTNER |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `createbusinesspartnercreatebusinesspartner` (UAT ~0 แถว)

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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| prospect_name | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / prospect_name | labelTextL |  |  |
| prospect_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / prospect_taxid | text |  |  |
| prospect_address | String | text | NO |  |  | ที่อยู่คู่ค้า / prospect_address | textarea |  |  |
| prospect_city | String | varchar(64) | NO |  |  | จังหวัด / prospect_city | text |  |  |
| prospect_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / prospect_zipcode | text |  |  |
| prospect_country | String | varchar(64) | NO |  |  | ประเทศ / prospect_country | text |  |  |
| prospect_tel | String | varchar(64) | NO |  |  | เบอร์โทร / prospect_tel | text |  |  |
| prospect_email | String | varchar(64) | NO |  |  | Email / prospect_email | text |  |  |
| prospect_fax | String | varchar(64) | NO |  |  | เบอร์แฟกซ์ / prospect_fax | text |  |  |
| contact_addressbook_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_position | String | varchar(64) | NO |  |  | ตำแหน่ง / contact_position | text |  |  |
| contact_addressbook_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_addressbook_address | textarea |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| branchno | String | varchar(64) | NO |  |  | ลำดับที่สาขา / branchno | text |  |  |
| branchname | String | varchar(64) | NO |  |  | ชื่อสาขา / branchname | text |  |  |
| is_vatregistration | String | varchar(64) | NO |  |  | จดทะเบียนภาษีมูลค่าเพิ่ม / is_vatregistration | select |  | opt: is_vatregistration |
| lineid | String | varchar(64) | NO |  |  | lineid / lineid | text |  |  |
| instagram | String | varchar(64) | NO |  |  | instagram / instagram | select |  | opt: instagram |
| social1 | String | varchar(64) | NO |  |  | social1 / social1 | select |  | opt: social1 |
| isvendor | String | varchar(64) | NO |  |  | ผู้ขาย / isvendor | select |  | opt: isvendor |
| iscustomer | String | varchar(64) | NO |  |  | ลูกค้า / iscustomer | select |  | opt: iscustomer |
| sale_termofpayment | String | varchar(64) | NO |  |  | เทอมการชำระเงิน / sale_termofpayment | text |  |  |
| sale_creditterm | Double | decimal(21,5) | NO | 0.00000 |  | เครดิตเทอม / sale_creditterm | textNumber2p |  |  |
| begindate | Date | date | NO |  |  | วันที่เริ่มติดต่อ / begindate | textDate |  |  |
| purchase_termofpayment | String | varchar(64) | NO |  |  | เทอมการชำระเงิน / purchase_termofpayment | text |  |  |
| purchase_creditterm | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม / purchase_creditterm | textNumber |  |  |
| witholdingtax_condition | String | varchar(64) | NO |  |  | การหักภาษีเงินได้หักณ.ที่จ่าย / witholdingtax_condition | select |  | opt: witholdingtax_condition |
| createby_salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createby_salepersonCode | String | varchar(64) | NO |  |  | พนักงานขายที่เปิดลูกค้า / createby_saleperson | text |  |  |
| createby_salepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salepersonCode | String | varchar(64) | NO |  |  | พนักงานขายที่รับผิดชอบ / saleperson | text |  |  |
| salepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendor_tolerancegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendor_tolerancegroupCode | String | varchar(64) | NO |  |  | Vendor Tolerance / vendor_tolerancegroup | text |  |  |
| vendor_tolerancegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnertypeCode | String | varchar(64) | NO |  |  | รหัสBusiness Partner Type / businesspartnertypeCode | labelTextL | Y |  |
| businesspartnertypeName | String | varchar(64) | NO |  |  | ชื่อBusiness Partner Type / businesspartnertypeName | labelTextL | Y |  |
| prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| prospectCode | String | varchar(64) | NO |  |  | รหัสคู่ค้า / prospectCode | labelTextL | Y |  |
| prospectName | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / prospectName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| customertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customertypeCode | String | varchar(64) | NO |  |  | ประเภทลูกค้า* / customertype | text |  |  |
| customertypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| facebookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| facebookCode | String | varchar(64) | NO |  |  | facebook / facebook | text |  |  |
| facebookName | String | varchar(64) | NO |  |  |  |  |  |  |
| customergroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customergroupCode | String | varchar(64) | NO |  |  | กลุ่มลูกค้า / customergroup | text |  |  |
| customergroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendortypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendortypeCode | String | varchar(64) | NO |  |  | ประเภทผู้ขาย* / vendortype | text |  |  |
| vendortypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| twitterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| twitterCode | String | varchar(64) | NO |  |  | twitter / twitter | text |  |  |
| twitterName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendorgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorgroupCode | String | varchar(64) | NO |  |  | กลุ่มผู้ขาย / vendorgroup | text |  |  |
| vendorgroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `ISHEADQUARTER` varchar(64), `CREDITTERM` varchar(64), `TERMOFPAYMENT` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE createbusinesspartnercreatebusinesspartner_UIL(TXNO
)

### AttachItem — `createbusinesspartnercreatebusinesspartnerattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText | Y |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CREATEBUSINESSPARTNERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CREATEBUSINESSPARTNER_UIL(CREATEBUSINESSPARTNERID
,DETAILORDERNO
) · UNIQUE PRIMARY(CREATEBUSINESSPARTNERID
,DETAILORDERNO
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
business-documents type=Createbusinesspartner
  standard
    states
    task-list
  business-document name=Createbusinesspartner type=Createbusinesspartner version=1
    states
    validation enable=true end-date=unbound start-date=25/05/2022 suspend=false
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
  business-document name=CBP type=CBP version=1
    states
    validation enable=true end-date=unbound start-date=25/05/2022 suspend=false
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
      init-attribute-member data-type=red.inf.createbusinesspartner.createbusinesspartner.CreatebusinesspartnerModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="CBP-01"
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-CBP-01"
```

