# Registercustomer — RegisterCustomer / RegisterCustomer

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | RegistercustomerFacade |
| โมดูล | CRM |
| ตารางหลัก | `registercustomerregistercustomer` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `registercustomerregistercustomer` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสลูกค้า / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อ / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| mobile | String | varchar(64) | YES |  |  | เบอร์โทรศัพท์มือถือ / mobile | text | Y |  |
| email | String | varchar(64) | YES |  |  | อีเมล / email | text | Y |  |
| titlename | String | varchar(64) | YES |  |  | คำนำหน้าชื่อ / titlename | text | Y |  |
| lastname | String | varchar(64) | YES |  |  | นามสกุล / lastname | text | Y |  |
| password | String | varchar(64) | YES |  |  | รหัสผ่าน / password | text | Y |  |
| confirm_password | String | varchar(64) | YES |  |  | ยืนยันรหัสผ่าน / confirm_password | text | Y |  |
| birthdate | Date | date | YES |  |  | วัน เดือน ปีเกิด / Birthdate | textDate | Y |  |
| facebook | String | varchar(64) | YES |  |  | Facebook / facebook | text | Y |  |
| lineid | String | varchar(64) | YES |  |  | Line id / lineid | text | Y |  |
| nationality | String | varchar(64) | YES |  |  | สัญชาติ / nationality | text | Y |  |
| address_building | String | varchar(64) | NO |  |  | อาคาร / address_building | text |  |  |
| address_no | String | varchar(64) | NO |  |  | เลขที่ / address_no | text |  |  |
| address_floor | String | varchar(64) | NO |  |  | ชั้นที่ / address_floor | text |  |  |
| address_village | String | varchar(64) | NO |  |  | หมู่บ้าน / address_village | text |  |  |
| address_moo | String | varchar(64) | NO |  |  | หมู่ที่ / address_moo | text |  |  |
| address_soi | String | varchar(64) | NO |  |  | ตรอก/ซอย / address_soi | text |  |  |
| address_road | String | varchar(64) | NO |  |  | ถนน / address_road | text |  |  |
| address_subdistrict | String | varchar(64) | NO |  |  | ตำบล/แขวง / address_subdistrict | text |  |  |
| address_district | String | varchar(64) | NO |  |  | อำเภอ/เขต / address_district | text |  |  |
| address_province | String | varchar(64) | NO |  |  | จังหวัด / address_province | text |  |  |
| address_postal | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / address_postal | text |  |  |
| address_country | String | varchar(64) | NO |  |  | ประเทศ / address_country | text |  |  |
| homeregis_building | String | varchar(64) | NO |  |  | อาคาร / homeregis_building | text |  |  |
| homeregis_no | String | varchar(64) | NO |  |  | เลขที่ / homeregis_no | text |  |  |
| homeregis_floor | String | varchar(64) | NO |  |  | ชั้นที่ / homeregis_floor | text |  |  |
| homeregis_village | String | varchar(64) | NO |  |  | หมู่บ้าน / homeregis_village | text |  |  |
| homeregis_moo | String | varchar(64) | NO |  |  | หมู่ที่ / homeregis_moo | text |  |  |
| homeregis_soi | String | varchar(64) | NO |  |  | ตรอก/ซอย / homeregis_soi | text |  |  |
| homeregis_road | String | varchar(64) | NO |  |  | ถนน / homeregis_road | text |  |  |
| homeregis_subdistrict | String | varchar(64) | NO |  |  | ตำบล/แขวง / homeregis_subdistrict | text |  |  |
| homeregis_district | String | varchar(64) | NO |  |  | อำเภอ/เขต / homeregis_district | text |  |  |
| homeregis_province | String | varchar(64) | NO |  |  | จังหวัด / homeregis_province | text |  |  |
| homeregis_postal | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / homeregis_postal | text |  |  |
| homeregis_country | String | varchar(64) | NO |  |  | ประเทศ / homeregis_country | text |  |  |
| work_building | String | varchar(64) | NO |  |  | อาคาร / work_building | text |  |  |
| work_no | String | varchar(64) | NO |  |  | เลขที่ / work_no | text |  |  |
| work_subdistrict | String | varchar(64) | NO |  |  | ตำบล/แขวง / work_subdistrict | text |  |  |
| work_district | String | varchar(64) | NO |  |  | อำเภอ/เขต / work_district | text |  |  |
| work_province | String | varchar(64) | NO |  |  | จังหวัด / work_province | text |  |  |
| work_postal | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / work_postal | text |  |  |
| work_country | String | varchar(64) | NO |  |  | ประเทศ / work_country | text |  |  |
| idcard | String | varchar(64) | NO |  |  | เลขที่บัตรประชาชน/หนังสือเดินทางเลขที่ / idcard | text |  |  |
| issuedplace | String | varchar(64) | NO |  |  | สถานที่ออก / issuedplace | text |  |  |
| issueddate | Date | date | NO |  |  | วันที่ออก / issueddate | textDate |  |  |
| expireddate | Date | date | NO |  |  | วันที่หมดอายุ / expireddate | textDate |  |  |
| idcard_pic | String | varchar(64) | NO |  |  | แนบรูปบัตรประชาชน / idcard_pic | upload |  |  |
| downloadidcard_pic | String | varchar(64) | NO |  |  | downloadแนบรูปบัตรประชาชน / downloadidcard_pic | downloadfromupload |  | opt: downloadidcard_pic |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE registercustomerregistercustomer_UIL(CODE
)

### BankItem — `registercustomerregistercustomerbankitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| bookno | String | varchar(64) | NO |  |  | เลขที่บัญชีธนาคาร / bookno | labelText |  |  |
| bookname | String | varchar(64) | NO |  |  | ชื่อบัญชีธนาคาร / bookname | labelText |  |  |
| booktype | String | varchar(64) | NO |  |  | ประเภทบัญชี / booktype | labelText |  |  |
| branch | String | varchar(64) | NO |  |  | สาขา / branch | labelText |  |  |
| bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankCode | String | varchar(64) | NO |  |  | ธนาคาร / bank | labelText |  |  |
| bankName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `REGISTERCUSTOMERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(REGISTERCUSTOMERID
,DETAILORDERNO
) · UNIQUE REGISTERCUSTOMER_UIL(REGISTERCUSTOMERID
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
business-documents type=Registercustomer
  standard
    states
    task-list
  business-document name=Registercustomer type=Registercustomer version=1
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
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_REGISTERCUSTOMER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

