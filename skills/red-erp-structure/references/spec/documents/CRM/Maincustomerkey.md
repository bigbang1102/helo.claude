# Maincustomerkey — maincustomerkey / maincustomerkey

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | MaincustomerkeyFacade |
| โมดูล | CRM |
| ตารางหลัก | `maincustomerkeymaincustomerkey` (UAT ~4 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `maincustomerkeymaincustomerkey` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสลูกค้า / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อลูกค้า / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| channel | String | varchar(64) | NO |  |  | update จาก / channel | labelTextL |  | opt: channel |
| taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษีอากร / taxid | text |  |  |
| phone | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / phone | text |  |  |
| branchno | String | varchar(64) | NO |  |  | ลำดับที่สาขา / branchno | text |  |  |
| branchname | String | varchar(64) | NO |  |  | ชื่อสาขา / branchname | text |  |  |
| begindate | Date | date | NO |  |  | วันที่เริ่มติดต่อ / begindate | textDate |  |  |
| issueDate | Date | date | NO |  |  | วันออกบัตร / issueDate | textDate |  |  |
| expireDate | Date | date | NO |  |  | วันหมดอายุบัตร / expireDate | textDate |  |  |
| sex | String | varchar(64) | NO |  |  | เพศ / sex | select |  | opt: sex |
| birthDate | Date | date | NO |  |  | วันเกิด / birthDate | textDate |  |  |
| income | String | varchar(64) | NO |  |  | รายได้ / income | select |  | opt: income |
| age | Double | decimal(21,5) | NO | 0.00000 |  | อายุ / age | textNumber2p |  |  |
| fax | String | varchar(64) | NO |  |  | แฟกซ์ / fax | text |  |  |
| email | String | varchar(64) | NO |  |  | email / email | text |  |  |
| facebook | String | varchar(64) | NO |  |  | facebook / facebook | text |  |  |
| facebookid | String | varchar(64) | NO |  |  | facebookid / facebookid | text |  |  |
| lineid | String | varchar(64) | NO |  |  | lineid / lineid | text |  |  |
| uid | String | varchar(64) | NO |  |  | uid / uid | text |  |  |
| twitter | String | varchar(64) | NO |  |  | twitter / twitter | text |  |  |
| twitterid | String | varchar(64) | NO |  |  | twitterid / twitterid | text |  |  |
| instagram | String | varchar(64) | NO |  |  | instagram / instagram | text |  |  |
| instagramid | String | varchar(64) | NO |  |  | instagramid / instagramid | text |  |  |
| address | String | text | NO |  |  | ที่อยู่ / address | textarea |  |  |
| district | String | varchar(64) | YES |  |  | เขต/อำเภอ / district | text |  |  |
| city | String | varchar(64) | YES |  |  | จังหวัด / city | text |  |  |
| country | String | varchar(64) | NO |  |  | ประเทศ / country | text |  |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| image | String | varchar(64) | NO |  |  | รูปภาพ / image | image |  | opt: calendar_begindate |
| downloadimage | String | varchar(64) | NO |  |  | downloadรูปภาพ / downloadimage | downloadfromupload |  | opt: downloadimage |
| current_address | String | text | YES |  |  | ที่อยู่ปัจจุบัน / current_address | textarea |  |  |
| workplace_address | String | text | YES |  |  | ที่อยู่ที่ทำงาน / workplace_address | textarea |  |  |
| workplace_name | String | varchar(64) | YES |  |  | ชื่อสถานที่ทำงาน / workplace_name | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| countryCode | String | varchar(64) | NO |  |  | ประเทศ(อ้างอิง) / country | text |  |  |
| countryName | String | varchar(64) | NO |  |  |  |  |  |  |
| districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| districtCode | String | varchar(64) | NO |  |  | เขต/อำเภอ(อ้างอิง) / district | text |  |  |
| districtName | String | varchar(64) | NO |  |  |  |  |  |  |
| occupationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| occupationCode | String | varchar(64) | NO |  |  | อาชีพ / occupation | text |  |  |
| occupationName | String | varchar(64) | NO |  |  |  |  |  |  |
| prospectID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| prospectCode | String | varchar(64) | NO |  | MUL | prospect / prospect | text |  |  |
| prospectName | String | varchar(64) | NO |  |  |  |  |  |  |
| cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cityCode | String | varchar(64) | NO |  |  | จังหวัด(อ้างอิง) / city | text |  |  |
| cityName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  | MUL | รหัสbusinesspartner / businesspartnerCode | labelTextL |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อbusinesspartner / businesspartnerName | labelTextL |  |  |
| memberID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| memberCode | String | varchar(64) | NO |  | MUL | รหัสmember / memberCode | labelTextL |  |  |
| memberName | String | varchar(64) | NO |  |  | ชื่อmember / memberName | labelTextL |  |  |
| taxinvoiceinfoID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| taxinvoiceinfoCode | String | varchar(64) | NO |  | MUL | รหัสtaxinvoiceinfo / taxinvoiceinfoCode | labelTextL |  |  |
| taxinvoiceinfoName | String | varchar(64) | NO |  |  | ชื่อtaxinvoiceinfo / taxinvoiceinfoName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `STANDARD_CATALOG` char(1), `MODIFIEDTIMESTAMP` timestamp

index: BUSINESSPARTNERCODE_idx(BUSINESSPARTNERCODE
) · BUSINESSPARTNERID_idx(BUSINESSPARTNERID
) · MEMBERCODE_idx(MEMBERCODE
) · MEMBERID_idx(MEMBERID
) · UNIQUE PRIMARY(id
) · PROSPECTCODE_idx(PROSPECTCODE
) · PROSPECTID_idx(PROSPECTID
) · TAXINVOICEINFOCODE_idx(TAXINVOICEINFOCODE
) · TAXINVOICEINFOID_idx(TAXINVOICEINFOID
) · UNIQUE maincustomerkeymaincustomerkey_UIL(CODE
)

### HistoryItem — `maincustomerkeymaincustomerkeyhistoryitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| channel | String | varchar(64) | NO |  |  | update จาก / channel | labelTextL |  | opt: channel |
| name | String | varchar(64) | NO |  |  | ชื่อลูกค้า / name | labelTextL | Y |  |
| taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษีอากร / taxid | text |  |  |
| phone | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / phone | text |  |  |
| branchno | String | varchar(64) | NO |  |  | ลำดับที่สาขา / branchno | text |  |  |
| branchname | String | varchar(64) | NO |  |  | ชื่อสาขา / branchname | text |  |  |
| begindate | Date | date | NO |  |  | วันที่เริ่มติดต่อ / begindate | textDate |  |  |
| issueDate | Date | date | NO |  |  | วันออกบัตร / issueDate | textDate |  |  |
| expireDate | Date | date | NO |  |  | วันหมดอายุบัตร / expireDate | textDate |  |  |
| sex | String | varchar(64) | NO |  |  | เพศ / sex | select |  | opt: sex |
| birthDate | Date | date | NO |  |  | วันเกิด / birthDate | textDate |  |  |
| current_address | String | text | YES |  |  | ที่อยู่ปัจจุบัน / current_address | textarea |  |  |
| workplace_address | String | text | YES |  |  | ที่อยู่ที่ทำงาน / workplace_address | textarea |  |  |
| workplace_name | String | varchar(64) | YES |  |  | ชื่อสถานที่ทำงาน / workplace_name | text |  |  |
| income | String | varchar(64) | NO |  |  | รายได้ / income | select |  | opt: income |
| age | Double | decimal(21,5) | NO | 0.00000 |  | อายุ / age | textNumber2p |  |  |
| fax | String | varchar(64) | NO |  |  | แฟกซ์ / fax | text |  |  |
| email | String | varchar(64) | NO |  |  | email / email | text |  |  |
| facebook | String | varchar(64) | NO |  |  | facebook / facebook | text |  |  |
| lineid | String | varchar(64) | NO |  |  | lineid / lineid | text |  |  |
| twitter | String | varchar(64) | NO |  |  | twitter / twitter | text |  |  |
| instagram | String | varchar(64) | NO |  |  | instagram / instagram | text |  |  |
| address | String | text | NO |  |  | ที่อยู่ / address | textarea |  |  |
| district | String | varchar(64) | YES |  |  | เขต/อำเภอ / district | text |  |  |
| city | String | varchar(64) | YES |  |  | จังหวัด / city | text |  |  |
| country | String | varchar(64) | NO |  |  | ประเทศ / country | text |  |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| image | String | varchar(64) | NO |  |  | รูปภาพ / image | image |  | opt: calendar_begindate |
| prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| prospectCode | String | varchar(64) | NO |  |  | prospect / prospect | text |  |  |
| prospectName | String | varchar(64) | NO |  |  |  |  |  |  |
| memberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| memberCode | String | varchar(64) | NO |  |  | รหัสmember / memberCode | labelTextL |  |  |
| memberName | String | varchar(64) | NO |  |  | ชื่อmember / memberName | labelTextL |  |  |
| taxinvoiceinfoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoiceinfoCode | String | varchar(64) | NO |  |  | รหัสtaxinvoiceinfo / taxinvoiceinfoCode | labelTextL |  |  |
| taxinvoiceinfoName | String | varchar(64) | NO |  |  | ชื่อtaxinvoiceinfo / taxinvoiceinfoName | labelTextL |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสbusinesspartner / businesspartnerCode | labelTextL |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อbusinesspartner / businesspartnerName | labelTextL |  |  |
| occupationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| occupationCode | String | varchar(64) | NO |  |  | อาชีพ / occupation | text |  |  |
| occupationName | String | varchar(64) | NO |  |  |  |  |  |  |
| districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| districtCode | String | varchar(64) | NO |  |  | เขต/อำเภอ(อ้างอิง) / district | text |  |  |
| districtName | String | varchar(64) | NO |  |  |  |  |  |  |
| cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cityCode | String | varchar(64) | NO |  |  | จังหวัด(อ้างอิง) / city | text |  |  |
| cityName | String | varchar(64) | NO |  |  |  |  |  |  |
| countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| countryCode | String | varchar(64) | NO |  |  | ประเทศ(อ้างอิง) / country | text |  |  |
| countryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MAINCUSTOMERKEYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MAINCUSTOMERKEY_UIL(MAINCUSTOMERKEYID
,DETAILORDERNO
) · UNIQUE PRIMARY(MAINCUSTOMERKEYID
,DETAILORDERNO
)

### AttachItem — `maincustomerkeymaincustomerkeyattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MAINCUSTOMERKEYID` decimal(10,0)

index: UNIQUE MAINCUSTOMERKEY_UIL(MAINCUSTOMERKEYID
,DETAILORDERNO
) · UNIQUE PRIMARY(MAINCUSTOMERKEYID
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
business-documents type=Maincustomerkey
  standard
    states
    task-list
  business-document name=Maincustomerkey type=Maincustomerkey version=1
    states
    validation enable=true end-date=unbound start-date=18/10/2023 suspend=false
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
      init-attribute-member data-type=red.inf.maincustomerkey.maincustomerkey.MaincustomerkeyModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_MAINCUSTOMERKEY
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_MAINCUSTOMERKEY`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

