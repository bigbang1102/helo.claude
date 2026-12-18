# Contactaddressbook — ContactAddressBook / CR-ผู้ติดต่อ(ContactAddressBook)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ContactaddressbookFacade |
| โมดูล | CR |
| ตารางหลัก | `contactaddressbookcontactaddressbook` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `contactaddressbookcontactaddressbook` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสผู้ติดต่อ / code | labelTextLH |  | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| position | String | varchar(64) | NO |  |  | ตำแหน่ง / address | text |  |  |
| tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / tel | text |  |  |
| mobile | String | varchar(64) | NO |  |  | มือถือ / fax | text |  |  |
| fax | String | varchar(64) | NO |  |  | เบอร์แฟกซ์ / fax | text |  |  |
| working_hours | String | varchar(64) | NO |  |  | เวลาทำงาน / description | text |  |  |
| email | String | varchar(64) | NO |  |  | อีเมล์ / description | text |  |  |
| social_network | String | varchar(64) | NO |  |  | Social_Network / social_network | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| contactaddressbooktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| contactaddressbooktypeCode | String | varchar(64) | NO |  |  | ประเภทผู้ติดต่อ / contactaddressbooktype | text |  |  |
| contactaddressbooktypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE contactaddressbookcontactaddressbook_UIL(CODE
)

### BusinesspartnerItem — `contactaddressbookcontactaddressbookbusinesspartneritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | บริษัทที่สังกัด / businesspartner | labelText |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONTACTADDRESSBOOKID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CONTACTADDRESSBOOK_UIL(CONTACTADDRESSBOOKID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONTACTADDRESSBOOKID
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
business-documents type=Contactaddressbook
  standard
    states
    task-list
  business-document name=Contactaddressbook type=Contactaddressbook version=1
    states
    validation enable=true end-date=unbound start-date=09/10/2015 suspend=false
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
      init-attribute-member data-type=red.inf.contactaddressbook.contactaddressbook.ContactaddressbookModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_CONTACTADDRESSBOOK
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_CONTACTADDRESSBOOK`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

