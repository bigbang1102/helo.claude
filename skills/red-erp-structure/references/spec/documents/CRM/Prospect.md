# Prospect — Prospect / ลูกค้าเป้าหมาย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ProspectFacade |
| โมดูล | CRM |
| ตารางหลัก | `prospectprospect` (UAT ~53 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `prospectprospect` (UAT ~53 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสลูกค้า / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อลูกค้า / name | labelTextL | Y |  |
| customertype | String | varchar(64) | NO |  |  | บุคคลธรรมดา/นิติบุคคล / customertype | radio |  | opt: customertype |
| customertel | String | varchar(64) | NO |  |  | เบอร์โทร / customertel | text |  |  |
| convenient_time | Date | date | NO |  |  | วันเวลาสะดวกให้ติดต่อ / convenient_time | textDate |  |  |
| convenient | String | text | YES |  |  | วันเวลาสะดวกให้ติดต่อ / convenient | textarea |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| contact_date | Date | date | NO |  |  | วันที่ติดต่อครั้งแรก / contact_date | textDate |  |  |
| country | String | varchar(64) | NO |  |  | ประเทศ / country | text |  |  |
| remark | String | text | NO |  |  | หมายเหตุ / remark | labelTextL |  |  |
| prospect_phone1 | String | varchar(64) | NO |  |  | เบอร์มือถือ #1 / prospect_phone1 | labelTextL |  |  |
| prospect_phone2 | String | varchar(64) | NO |  |  | เบอร์มือถือ #2 / prospect_phone2 | text |  |  |
| prospect_phone3 | String | varchar(64) | NO |  |  | เบอร์มือถือ #3 / prospect_phone3 | text |  |  |
| prospect_tel1 | String | varchar(64) | NO |  |  | เบอร์โทร #1 / prospect_tel1 | text |  |  |
| prospect_tel2 | String | varchar(64) | NO |  |  | เบอร์โทร #2 / prospect_tel2 | text |  |  |
| prospect_tel3 | String | varchar(64) | NO |  |  | เบอร์โทร #3 / prospect_tel3 | text |  |  |
| prospect_fax | String | varchar(64) | NO |  |  | เบอร์แฟกซ์ / prospect_fax | text |  |  |
| prospect_email | String | varchar(64) | NO |  |  | Email / prospect_email | text |  |  |
| prospect_line | String | varchar(64) | NO |  |  | ID Line / prospect_line | text |  |  |
| prospect_facebook | String | varchar(64) | NO |  |  | Facebook / prospect_facebook | text |  |  |
| prospect_twitter | String | varchar(64) | NO |  |  | Twitter / prospect_twitter | text |  |  |
| prospect_instragram | String | varchar(64) | NO |  |  | Instragram / prospect_instragram | text |  |  |
| id_card | String | varchar(64) | NO |  |  | เลขที่บัตรประชาชน / id_card | text |  |  |
| birthdate | Date | date | NO |  |  | วัน/เดือน/ปีเกิด / birthdate | textDate |  |  |
| sex | String | varchar(64) | YES |  |  | เพศ / sex | select |  | opt: sex |
| age | Double | decimal(21,5) | NO | 0.00000 |  | อายุ / age | textNumber2p |  |  |
| nationality | String | varchar(64) | NO |  |  | สัญชาติ / nationality | text |  |  |
| refferal | String | varchar(64) | NO |  |  | บุคคลอ้างอิง / refferal | text |  |  |
| referral_tel | String | varchar(64) | NO |  |  | เบอร์ติดต่อบุคคลอ้างอิง / referral_tel | text |  |  |
| workplace_name | String | varchar(64) | NO |  |  | ชื่อสถานที่ทำงาน / workplace_name | text |  |  |
| workplace_position | String | varchar(64) | NO |  |  | ตำแหน่ง / workplace_position | text |  |  |
| workplace_address | String | varchar(64) | NO |  |  | ที่อยู่ที่ทำงาน / workplace_address | text |  |  |
| workplace_tel | String | varchar(64) | NO |  |  | เบอร์โทรที่ทำงาน / workplace_tel | text |  |  |
| referral_relate | String | varchar(64) | NO |  |  | เกี่ยวข้องเป็น / referral_relate | text |  |  |
| taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / taxid | text |  |  |
| taxbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / taxbranch | text |  |  |
| contact_business | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อของบริษัท / contact_business | text |  |  |
| contact_position | String | varchar(64) | NO |  |  | ตำแหน่งของผู้ติดต่อ / contact_position | text |  |  |
| current_address | String | text | NO |  |  | ที่อยู่ปัจจุบัน / current_address | textarea |  |  |
| current_district | String | varchar(64) | YES |  |  | เขต/อำเภอ / current_district | text |  |  |
| current_city | String | varchar(64) | YES |  |  | จังหวัด / current_city | text |  |  |
| current_postid | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / current_postid | text |  |  |
| current_country | String | varchar(64) | NO |  |  | ประเทศ / current_country | text |  |  |
| senddoc_address | String | text | NO |  |  | ที่อยู่ส่งเอกสาร / senddoc_address | textarea |  |  |
| senddoc_district | String | varchar(64) | YES |  |  | เขต/อำเภอ / senddoc_district | text |  |  |
| senddoc_city | String | varchar(64) | YES |  |  | จังหวัด / senddoc_city | text |  |  |
| senddoc_postid | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / senddoc_postid | text |  |  |
| senddoc_country | String | varchar(64) | NO |  |  | ประเทศ / senddoc_country | text |  |  |
| timeline_define | String | varchar(250) | NO |  |  | timeline define / timeline_define | radio |  | opt: timeline_define |
| priority | String | varchar(250) | NO |  |  | priority / priority | select |  | opt: priority |
| timelinemonthID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| timelinemonthCode | String | varchar(250) | NO |  |  | timeline month / timelinemonth | text |  |  |
| timelinemonthName | String | varchar(250) | NO |  |  |  |  |  |  |
| sale_personID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| sale_personCode | String | varchar(64) | NO |  |  | พนักงานขาย / sale_person | text |  |  |
| sale_personName | String | varchar(64) | NO |  |  |  |  |  |  |
| contact_backID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| contact_backCode | String | varchar(64) | NO |  |  | รหัสวิธีที่สะดวกให้ติดต่อ / contact_backCode | labelTextL |  |  |
| contact_backName | String | varchar(64) | NO |  |  | ชื่อวิธีที่สะดวกให้ติดต่อ / contact_backName | labelTextL |  |  |
| occupationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| occupationCode | String | varchar(64) | NO |  |  | อาชีพ / occupation | text |  |  |
| occupationName | String | varchar(64) | NO |  |  |  |  |  |  |
| current_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| current_districtCode | String | varchar(64) | NO |  |  | เขต/อำเภอ(อ้างอิง) / current_district | text |  |  |
| current_districtName | String | varchar(64) | NO |  |  |  |  |  |  |
| senddoc_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| senddoc_districtCode | String | varchar(64) | NO |  |  | เขต/อำเภอ(อ้างอิง) / senddoc_district | text |  |  |
| senddoc_districtName | String | varchar(64) | NO |  |  |  |  |  |  |
| current_cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| current_cityCode | String | varchar(64) | NO |  |  | จังหวัด(อ้างอิง) / current_city | text |  |  |
| current_cityName | String | varchar(64) | NO |  |  |  |  |  |  |
| senddoc_cityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| senddoc_cityCode | String | varchar(64) | NO |  |  | จังหวัด(อ้างอิง) / senddoc_city | text |  |  |
| senddoc_cityName | String | varchar(64) | NO |  |  |  |  |  |  |
| maincustomerkeyID | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| maincustomerkeyCode | String | varchar(64) | YES | 0 |  | maincustomerkey / maincustomerkey | text |  |  |
| maincustomerkeyName | String | varchar(64) | YES | 0 |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text | Y |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  | Y |  |
| countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| countryCode | String | varchar(64) | NO |  |  | รหัสประเทศ(อ้างอิง) / countryCode | labelTextL |  |  |
| countryName | String | varchar(64) | NO |  |  | ชื่อประเทศ(อ้างอิง) / countryName | labelTextL |  |  |
| current_countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| current_countryCode | String | varchar(64) | NO |  |  | ประเทศ(อ้างอิง) / current_country | text |  |  |
| current_countryName | String | varchar(64) | NO |  |  |  |  |  |  |
| senddoc_countryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| senddoc_countryCode | String | varchar(64) | NO |  |  | รหัสประเทศ(อ้างอิง) / senddoc_countryCode | labelTextL |  |  |
| senddoc_countryName | String | varchar(64) | NO |  |  | ชื่อประเทศ(อ้างอิง) / senddoc_countryName | labelTextL |  |  |
| timelineyearID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| timelineyearCode | String | varchar(250) | NO |  |  | timeline year / timelineyear | text |  |  |
| timelineyearName | String | varchar(250) | NO |  |  |  |  |  |  |
| procedureID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| procedureCode | String | varchar(250) | NO |  |  | ขั้นตอนล่าสุด / procedure | text |  |  |
| procedureName | String | varchar(250) | NO |  |  |  |  |  |  |
| proceduregroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| proceduregroupCode | String | varchar(250) | NO |  |  | กลุ่มขั้นตอนล่าสุด / proceduregroup | text |  |  |
| proceduregroupName | String | varchar(250) | NO |  |  |  |  |  |  |
| businesstypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesstypeCode | String | varchar(64) | NO |  |  | ประเภทธุรกิจ / businesstype | text |  |  |
| businesstypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salepersonCode | String | varchar(64) | NO |  |  |  |  |  |  |
| salepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| marketingchanelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| marketingchanelCode | String | varchar(64) | NO |  |  | แหล่งที่มา / marketingchanel | text |  |  |
| marketingchanelName | String | varchar(64) | NO |  |  |  |  |  |  |
| sale_groupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| sale_groupCode | String | varchar(64) | NO |  |  | รหัสSale Team / sale_groupCode | labelTextL |  |  |
| sale_groupName | String | varchar(64) | NO |  |  | ชื่อSale Team / sale_groupName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp, `MAINCUSTOMERKEY` varchar(64), `ASSIGN_TOID` decimal(10,0), `ASSIGN_TOCODE` varchar(250), `ASSIGN_TONAME` varchar(250), `PREV_LEAD` varchar(150), `CHANGEDATE` timestamp, `EMP_LOGINID` decimal(10,0), `EMP_LOGINCODE` varchar(250), `EMP_LOGINNAME` varchar(250), `EMPLOYEEID` decimal(10,0), `EMPLOYEECODE` varchar(250), `EMPLOYEENAME` varchar(250)

index: UNIQUE PRIMARY(id
) · UNIQUE prospectprospect_UIL(CODE
)

### SocialItem — `prospectprospectsocialitem` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| social_key | String | varchar(64) | NO |  |  | ชื่อ social / social_key | select |  | opt: social_key |
| social_id | String | varchar(64) | NO |  |  | เลขที่ id / social_id | labelText |  |  |
| page_id | String | varchar(64) | YES |  |  | page id / page_id | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROSPECTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROSPECTID
,DETAILORDERNO
) · UNIQUE PROSPECT_UIL(PROSPECTID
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
business-documents type=Prospect
  standard
    states
    task-list
  business-document name=Prospect type=Prospect version=1
    states
    validation enable=true end-date=unbound start-date=19/05/2022 suspend=false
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
      init-attribute-member data-type=red.inf.prospect.prospect.ProspectModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_PROSPECT
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_PROSPECT`, `GEN_GGW_001_CreateProspect`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

