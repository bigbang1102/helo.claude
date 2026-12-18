# Registerinformation — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | RegisterinformationFacade |
| โมดูล | CRM |
| ตารางหลัก | `registerinformationregisterinformation` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | RIF,Registerinformation |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `registerinformationregisterinformation` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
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
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| titlename | String | varchar(64) | YES |  |  | คำนำหน้าชื่อ(ไทย) / titlename | select | Y | opt: titlename |
| name | String | varchar(64) | YES |  |  | registerinformation / Registerinformation | labelTextL | Y |  |
| lastname | String | varchar(64) | YES |  |  | นามสกุล / lastname | text | Y |  |
| password | String | varchar(64) | YES |  |  | รหัสผ่าน / password | text | Y |  |
| confirm_password | String | varchar(64) | YES |  |  | ยืนยันรหัสผ่าน / confirm_password | labelTextL | Y |  |
| mobile | String | varchar(64) | YES |  |  | เบอร์โทรศัพท์มือถือ / mobile | text | Y |  |
| email | String | varchar(64) | YES |  |  | อีเมล / email | labelTextL | Y |  |
| birthdate | Date | date | YES |  |  | วัน เดือน ปีเกิด / birthdate | labelDate | Y |  |
| facebook | String | varchar(64) | YES |  |  | Facebook / facebook | text | Y |  |
| lineid | String | varchar(64) | YES |  |  | Line id / lineid | text | Y |  |
| nationality | String | varchar(64) | YES |  |  | สัญชาติ / nationality | text | Y |  |
| is_home | Boolean | char(1) | NO | N |  | ตามทะเบียนตาม / is_home | boolean |  |  |
| address_building | String | varchar(64) | NO |  |  | อาคาร / address_building | text |  |  |
| address_no | String | varchar(64) | NO |  |  | เลขที่ / address_no | text |  |  |
| address_floor | String | varchar(64) | NO |  |  | ชั้นที่ / address_floor | text |  |  |
| address_village | String | varchar(64) | NO |  |  | หมู่บ้าน / address_village | text |  |  |
| address_moo | String | varchar(64) | NO |  |  | หมู่ที่ / address_moo | text |  |  |
| address_soi | String | varchar(64) | NO |  |  | ตรอก/ซอย / address_soi | text |  |  |
| address_road | String | varchar(64) | NO |  |  | ถนน / address_road | labelTextL |  |  |
| address_postal | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / address_postal | text |  |  |
| homeregis_building | String | varchar(64) | NO |  |  | อาคาร / homeregis_building | text |  |  |
| homeregis_no | String | varchar(64) | NO |  |  | เลขที่ / homeregis_no | text |  |  |
| homeregis_floor | String | varchar(64) | NO |  |  | ชั้นที่ / homeregis_floor | text |  |  |
| homeregis_village | String | varchar(64) | NO |  |  | หมู่บ้าน / homeregis_village | labelTextL |  |  |
| homeregis_moo | String | varchar(64) | NO |  |  | หมู่ที่ / homeregis_moo | labelTextL |  |  |
| homeregis_soi | String | varchar(64) | NO |  |  | ตรอก/ซอย / homeregis_soi | labelTextL |  |  |
| homeregis_road | String | varchar(64) | NO |  |  | ถนน / homeregis_road | labelTextL |  |  |
| homeregis_postal | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / homeregis_postal | labelTextL |  |  |
| work_building | String | varchar(64) | NO |  |  | อาคาร / work_building | text |  |  |
| work_no | String | varchar(64) | NO |  |  | เลขที่ / work_no | text |  |  |
| work_postal | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / work_postal | text |  |  |
| address_countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| address_countryCode | String | varchar(64) | NO |  |  | ประเทศ / address_country | text |  |  |
| address_countryName | String | varchar(64) | NO |  |  |  |  |  |  |
| homeregis_countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| homeregis_countryCode | String | varchar(64) | NO |  |  | ประเทศ / homeregis_country | text |  |  |
| homeregis_countryName | String | varchar(64) | NO |  |  |  |  |  |  |
| work_countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| work_countryCode | String | varchar(64) | NO |  |  | ประเทศ / work_country | text |  |  |
| work_countryName | String | varchar(64) | NO |  |  |  |  |  |  |
| address_subdistrictID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| address_subdistrictCode | String | varchar(64) | NO |  |  | ตำบล/แขวง / address_subdistrict | text |  |  |
| address_subdistrictName | String | varchar(64) | NO |  |  |  |  |  |  |
| homeregis_subdistrictID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| homeregis_subdistrictCode | String | varchar(64) | NO |  |  | รหัสตำบล/แขวง / homeregis_subdistrictCode | labelTextL |  |  |
| homeregis_subdistrictName | String | varchar(64) | NO |  |  | ชื่อตำบล/แขวง / homeregis_subdistrictName | labelTextL |  |  |
| work_subdistrictID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| work_subdistrictCode | String | varchar(64) | NO |  |  | ตำบล/แขวง / work_subdistrict | text |  |  |
| work_subdistrictName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| address_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| address_districtCode | String | varchar(64) | NO |  |  | รหัสอำเภอ/เขต / address_districtCode | labelTextL |  |  |
| address_districtName | String | varchar(64) | NO |  |  | ชื่ออำเภอ/เขต / address_districtName | labelTextL |  |  |
| homeregis_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| homeregis_districtCode | String | varchar(64) | NO |  |  | อำเภอ/เขต / homeregis_district | text |  |  |
| homeregis_districtName | String | varchar(64) | NO |  |  |  |  |  |  |
| work_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| work_districtCode | String | varchar(64) | NO |  |  | อำเภอ/เขต / work_district | text |  |  |
| work_districtName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| address_provinceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| address_provinceCode | String | varchar(64) | NO |  |  | จังหวัด / address_province | text |  |  |
| address_provinceName | String | varchar(64) | NO |  |  |  |  |  |  |
| homeregis_provinceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| homeregis_provinceCode | String | varchar(64) | NO |  |  | จังหวัด / homeregis_province | text |  |  |
| homeregis_provinceName | String | varchar(64) | NO |  |  |  |  |  |  |
| work_provinceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| work_provinceCode | String | varchar(64) | NO |  |  | จังหวัด / work_province | text |  |  |
| work_provinceName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `ADDRESS_SUBDISTRICT` varchar(64), `ADDRESS_DISTRICT` varchar(64), `ADDRESS_PROVINCE` varchar(64), `ADDRESS_COUNTRY` varchar(64), `HOMEREGIS_SUBDISTRICT` varchar(64), `HOMEREGIS_DISTRICT` varchar(64), `HOMEREGIS_PROVINCE` varchar(64), `HOMEREGIS_COUNTRY` varchar(64), `WORK_SUBDISTRICT` varchar(64), `WORK_DISTRICT` varchar(64), `WORK_PROVINCE` varchar(64), `WORK_COUNTRY` varchar(64), `IDCARD` varchar(64), `ISSUEDPLACE` varchar(64), `ISSUEDDATE` varchar(64), `EXPIREDDATE` varchar(64), `IDCARD_PIC` varchar(64), `DOWNLOADIDCARD_PIC` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE registerinformationregisterinformation_UIL(TXNO
)

### IdcardItem — `registerinformationregisterinformationidcarditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| idcard | String | varchar(64) | YES |  |  | เลขที่บัตรประชาชน/หนังสือเดินทางเลขที่ / idcard | labelText | Y |  |
| issuedplace | String | varchar(64) | NO |  |  | สถานที่ออก / issuedplace | labelText |  |  |
| issueddate | Date | date | YES |  |  | วันที่ออก / issueddate | labelDate | Y |  |
| expireddate | Date | date | NO |  |  | วันที่หมดอายุ / expireddate | labelDate |  |  |
| idcard_pic | String | varchar(64) | NO |  |  | แนบรูปบัตรประชาชน / idcard_pic | upload |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `REGISTERINFORMATIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(REGISTERINFORMATIONID
,DETAILORDERNO
) · UNIQUE REGISTERINFORMATION_UIL(REGISTERINFORMATIONID
,DETAILORDERNO
)

### AttachItem — `registerinformationregisterinformationattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attach_file | String | varchar(64) | NO |  |  | ไฟล์แนบ / attach_file | upload |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| attach_date | Date | date | NO |  |  | วันที่แนบ / attach_date | labelDate |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `REGISTERINFORMATIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(REGISTERINFORMATIONID
,DETAILORDERNO
) · UNIQUE REGISTERINFORMATION_UIL(REGISTERINFORMATIONID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*RecalMaster*/function recal(field) {if(field=='all'){try {Registerinformationaddress_village(); }catch(Exception){}try {Registerinformationaddress_moo(); }catch(Exception){}try {Registerinformationnationality(); }catch(Exception){}try {Registerinformationaddress_floor(); }catch(Exception){}try {Registerinformationis_home(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.amount'){Registerinformationnationality();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Registerinformationaddress_village();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){Registerinformationis_home();}if(field == 'DeleteItemFormMaterialItem.netamount_after_vat'){Registerinformationaddress_moo();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Registerinformationaddress_floor();} 
 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*calculate*/function Registerinformationaddress_village(){_setValue_From_Field('address_village', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Registerinformationaddress_floor(){_setValue_From_Field('address_floor', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Registerinformationis_home(){_setValue_From_Field('is_home', _get_Round_Number(_get_Summation_Field('discount_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Registerinformationaddress_moo(){_setValue_From_Field('address_moo', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function Registerinformationnationality(){_setValue_From_Field('nationality', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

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
business-documents type=Registerinformation
  standard
    states
    task-list
  business-document name=Registerinformation type=Registerinformation version=1
    states
    validation enable=true end-date=unbound start-date=21/05/2020 suspend=false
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
  business-document name=RIF type=RIF version=1
    validation enable=true end-date=unbound start-date=21/05/2020 suspend=false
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
      attribute-member data-type=red.inf.registerinformation.registerinformation.RegisterinformationModel
    init-attribute
      init-attribute-member data-type=red.inf.registerinformation.registerinformation.RegisterinformationModel inittype=many2one
        attribute data-to=txType data-type=java.lang.String default-value=RIF isGroup=false
        attribute data-to=address_countryCode data-type=java.lang.String default-value=BKK isGroup=false
        attribute data-to=homeregis_countryCode data-type=java.lang.String default-value=BKK isGroup=false
        attribute data-to=work_countryCode data-type=java.lang.String default-value=BKK isGroup=false
```

