# Taxinvoiceinfo — customerinfo / ข้อมูลออกใบกำกับ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | TaxinvoiceinfoFacade |
| โมดูล | CRM |
| ตารางหลัก | `taxinvoiceinfotaxinvoiceinfo` (UAT ~2 แถว) |
| ใช้ใน BP | CR_001_KycCustomer, PDPA_Customer |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `taxinvoiceinfotaxinvoiceinfo` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสลูกค้า / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อลูกค้า / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / address | labelTextL |  | opt: usagestatus |
| reportname | String | varchar(64) | YES |  |  | ชื่อในรายงาน / reportname | text | Y |  |
| taxid_expire_date | Date | date | NO |  |  | วันที่หมดอายุบัตร / description | textDate |  |  |
| taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษีอากร / taxid | text |  |  |
| phone | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / phone | text |  |  |
| mobile | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์มือถือ / mobile | text |  |  |
| fax | String | varchar(64) | NO |  |  | แฟกซ์ / fax | text |  |  |
| email | String | varchar(64) | NO |  |  | email / email | text |  |  |
| address | String | text | NO |  |  | ที่อยู่ / address | textarea |  |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| city | String | varchar(64) | NO |  |  | จังหวัด / city | text |  |  |
| country | String | varchar(64) | NO |  |  | ประเทศ / country | text |  |  |
| branchno | String | varchar(64) | NO |  |  | ลำดับที่สาขา / branchno | text |  |  |
| branchname | String | varchar(64) | NO |  |  | ชื่อสาขา / branchname | text |  |  |
| facebook | String | varchar(64) | NO |  |  | facebook / facebook | text |  |  |
| lineid | String | varchar(64) | NO |  |  | lineid / lineid | text |  |  |
| twitter | String | varchar(64) | NO |  |  | twitter / twitter | text |  |  |
| instagram | String | varchar(64) | NO |  |  | instagram / instagram | text |  |  |
| social1 | String | varchar(64) | NO |  |  | social1 / social1 | text |  |  |
| social2 | String | varchar(64) | NO |  |  | social2 / social2 | text |  |  |
| social3 | String | varchar(64) | NO |  |  | social3 / social3 | text |  |  |
| image | String | varchar(64) | NO |  |  | รูปภาพ / image | image |  | opt: calendar_taxid_expire_date |
| downloadimage | String | varchar(64) | NO |  |  | downloadรูปภาพ / downloadimage | downloadfromupload |  | opt: downloadimage |
| citizenID | String | varchar(64) | NO |  |  | เลขบัตรประจำตัวประชาชน / citizenID | text |  |  |
| nameEN_Prefix | String | varchar(64) | NO |  |  | คำนำหน้าชื่อ(EN) / nameEN_Prefix | text |  |  |
| nameEN_FirstName | String | varchar(64) | NO |  |  | ชื่อ(EN) / nameEN_FirstName | text |  |  |
| nameEN_MiddleName | String | varchar(64) | NO |  |  | ชื่อกลาง(EN) / nameEN_MiddleName | text |  |  |
| nameEN_SurName | String | varchar(64) | NO |  |  | นามสกุล(EN) / nameEN_SurName | text |  |  |
| nameTH_Prefix | String | varchar(64) | NO |  |  | คำนำหน้าชื่อ(TH) / nameTH_Prefix | text |  |  |
| nameTH_FirstName | String | varchar(64) | NO |  |  | ชื่อ(TH) / nameTH_FirstName | text |  |  |
| nameTH_MiddleName | String | varchar(64) | NO |  |  | ชื่อกลาง(TH) / nameTH_MiddleName | text |  |  |
| nameTH_SurName | String | varchar(64) | NO |  |  | นามสกุล(TH) / nameTH_SurName | text |  |  |
| sex | String | varchar(64) | NO |  |  | เพศ / sex | select |  | opt: sex |
| birthDate | Date | date | YES |  |  | วันเกิด / birthDate | textDate |  |  |
| age | Integer | decimal(10,0) | NO | 0 |  | อายุ / age | textNumber |  |  |
| occupation | String | varchar(64) | NO |  |  | อาชีพ / occupation | text |  |  |
| income | String | varchar(64) | NO |  |  | รายได้ / income | select |  | opt: income |
| address_fromIDcard | String | varchar(64) | NO |  |  | ที่อยู่ / address_fromIDcard | textarea |  |  |
| address_No | String | varchar(64) | NO |  |  | เลขที่บ้าน / address_No | text |  |  |
| address_Moo | String | varchar(64) | NO |  |  | หมู่ / address_Moo | text |  |  |
| address_Tumbol | String | varchar(64) | NO |  |  | ตำบล / address_Tumbol | text |  |  |
| address_Amphur | String | varchar(64) | NO |  |  | อำเภอ / address_Amphur | text |  |  |
| address_Province | String | varchar(64) | NO |  |  | จังหวัด / address_Province | text |  |  |
| issueDate | Date | date | NO |  |  | วันออกบัตร / issueDate | textDate |  |  |
| expireDate | Date | date | NO |  |  | วันหมดอายุบัตร / expireDate | textDate |  |  |
| pdpatxno | String | varchar(64) | NO |  |  | เลขที่ PDPA / pdpatxno | text |  |  |
| pdpatxtype | String | varchar(64) | NO |  |  | ประเภท PDPA / pdpatxtype | text |  |  |
| agreement_message | String | text | NO |  |  | ข้อความตกลง / agreement_message | textarea |  |  |
| ext_data1 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม1 / ext_data1 | text |  |  |
| ext_data2 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม2 / ext_data2 | text |  |  |
| ext_data3 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม3 / ext_data3 | text |  |  |
| ext_data4 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม4 / ext_data4 | text |  |  |
| kyctxno | String | varchar(64) | NO |  |  | เลขที่ KYC / kyctxno | text |  |  |
| kyctxtype | String | varchar(64) | NO |  |  | ประเภท KYC / kyctxtype | text |  |  |
| current_address | String | text | NO |  |  | ทิ่อยู่ปัจจุบัน / current_address | textarea |  |  |
| workplace_address | String | text | NO |  |  | ที่อยู่ที่ทำงาน / workplace_address | textarea |  |  |
| workplace_name | String | varchar(64) | NO |  |  | ชื่อสถานที่ทำงาน / workplace_name | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| countryCode | String | varchar(64) | NO |  |  | ประเทศ(อ้างอิง) / country | text |  |  |
| countryName | String | varchar(64) | NO |  |  |  |  |  |  |
| address_AmphurID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| address_AmphurCode | String | varchar(64) | NO |  |  | อำเภอ(อ้างอิง) / address_Amphur | text |  |  |
| address_AmphurName | String | varchar(64) | NO |  |  |  |  |  |  |
| occupationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| occupationCode | String | varchar(64) | NO |  |  | อาชีพ(อ้างอิง) / occupation | text |  |  |
| occupationName | String | varchar(64) | NO |  |  |  |  |  |  |
| address_TumbolID | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| address_TumbolCode | String | varchar(64) | YES |  |  | ตำบล(อ้างอิง) / address_Tumbol | text |  |  |
| address_TumbolName | String | varchar(64) | YES |  |  |  |  |  |  |
| cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cityCode | String | varchar(64) | NO |  |  | จังหวัด(อ้างอิง) / city | text |  |  |
| cityName | String | varchar(64) | NO |  |  |  |  |  |  |
| address_ProvinceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| address_ProvinceCode | String | varchar(64) | NO |  |  | จังหวัด(อ้างอิง) / address_Province | text |  |  |
| address_ProvinceName | String | varchar(64) | NO |  |  |  |  |  |  |
| maincustomerkeyID | Integer | decimal(10,0) | NO |  |  |  |  |  |  |
| maincustomerkeyCode | String | varchar(64) | NO |  |  | maincustomerkey / maincustomerkey | text |  |  |
| maincustomerkeyName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `SALEPERSONID` decimal(10,0), `SALEPERSONNAME` varchar(64), `SALEPERSONCODE` varchar(64), `DISTRICTID` decimal(10,0), `MARKETINGCHANELCODE` varchar(64), `MARKETINGCHANELNAME` varchar(64), `BUSINESSTYPENAME` varchar(64), `MARKETINGCHANELID` decimal(10,0), `DISTRICTNAME` varchar(64), `BUSINESSTYPECODE` varchar(64), `DISTRICTCODE` varchar(64), `BUSINESSTYPEID` decimal(10,0), `customertype` varchar(50), `CONTACT_DATE` date, `MODIFIEDTIMESTAMP` timestamp, `MAINCUSTOMERKEY` varchar(64), `STANDARD_CATALOG` char(1)

index: UNIQUE PRIMARY(id
) · UNIQUE taxinvoiceinfotaxinvoiceinfo_UIL(CODE
)

### ProductItem — `taxinvoiceinfotaxinvoiceinfoproductitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| productbrand | String | varchar(64) | NO |  |  | ยี่ห้อรถยนต์ / productbrand | labelText |  |  |
| producttype | String | varchar(64) | NO |  |  | ประเภทรถยนต์ / producttype | labelText |  |  |
| productmodel | String | varchar(64) | NO |  |  | รุ่นรถยนต์ / productmodel | labelText |  |  |
| productcolor | String | varchar(64) | NO |  |  | สีรถยนต์ / productcolor | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TAXINVOICEINFOID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TAXINVOICEINFOID
,DETAILORDERNO
) · UNIQUE TAXINVOICEINFO_UIL(TAXINVOICEINFOID
,DETAILORDERNO
)

### ShippingItem — `taxinvoiceinfotaxinvoiceinfoshippingitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| tag_address | String | varchar(64) | NO |  |  | ประเภทที่อยู่ / tag_address | select |  | opt: tag_address |
| receive_name | String | varchar(64) | NO |  |  | ชื่อผู้รับ / receive_name | labelText |  |  |
| tel | String | varchar(64) | NO |  |  | เบอร์ติดต่อ / tel | labelText |  |  |
| address | String | varchar(64) | NO |  |  | ที่อยู่ / address | textarea |  |  |
| subdistrict | String | varchar(64) | NO |  |  | ตำบล / subdistrict | labelText |  |  |
| district | String | varchar(64) | YES |  |  | อำเภอ / district | labelText |  |  |
| province | String | varchar(64) | YES |  |  | จังหวัด / province | labelText |  |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| country | String | varchar(64) | YES |  |  | ประเทศ / country | text |  |  |
| set_default | String | varchar(64) | NO |  |  | ตั้งเป็นค่าเริ่มต้น / set_default | select |  | opt: set_default |
| subdistrictID | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| subdistrictCode | String | varchar(64) | YES |  |  | ตำบล(อ้างอิง) / subdistrict | labelText |  |  |
| subdistrictName | String | varchar(64) | YES |  |  |  |  |  |  |
| districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| districtCode | String | varchar(64) | NO |  |  | อำเภอ(อ้างอิง) / district | labelText |  |  |
| districtName | String | varchar(64) | NO |  |  |  |  |  |  |
| provinceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| provinceCode | String | varchar(64) | NO |  |  | จังหวัด(อ้างอิง) / province | labelText |  |  |
| provinceName | String | varchar(64) | NO |  |  |  |  |  |  |
| countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| countryCode | String | varchar(64) | NO |  |  | ประเทศ(อ้างอิง) / country | text |  |  |
| countryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TAXINVOICEINFOID` decimal(10,0)

index: UNIQUE PRIMARY(TAXINVOICEINFOID
,DETAILORDERNO
) · UNIQUE TAXINVOICEINFO_UIL(TAXINVOICEINFOID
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
business-documents type=Taxinvoiceinfo
  standard
    states
    task-list
  business-document name=Taxinvoiceinfo type=Taxinvoiceinfo version=1
    states
    validation enable=true end-date=unbound start-date=07/02/2019 suspend=false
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
      init-attribute-member data-type=red.inf.taxinvoiceinfo.taxinvoiceinfo.TaxinvoiceinfoModel
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_TAXINVOICEINFO
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MM_INITIAL_TAXINVOICEINFO`, `update_taxinvoiceinfo_by_kyc`, `update_taxinvoiceinfo_by_pdpa`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

