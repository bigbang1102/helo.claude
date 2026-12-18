# Socialsecurity — socialsecurity / ข้อมูลประกันสังคม

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SocialsecurityFacade |
| โมดูล | HR |
| ตารางหลัก | `socialsecuritysocialsecurity` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `socialsecuritysocialsecurity` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(250) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / Socialsecurity | labelTextL | Y |  |
| effectivedate | Date | date | NO |  |  | วันที่เริ่มใช้ | labelDate |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย | text |  |  |
| social_bookbank | String | varchar(64) | NO |  |  | เลขบัญชีประกันสังคมนำส่ง | text |  |  |
| social_branchbank | String | varchar(64) | NO |  |  | สาขาธนาคารนำส่ง | text |  |  |
| social_branchno | String | varchar(64) | NO |  |  | เลขที่สาขา | text |  |  |
| min_amount | Double | decimal(21,5) | NO | 0.00000 |  | เงินขั้นต่ำที่คำนวณ | textNumber2p |  |  |
| max_amount | Double | decimal(21,5) | NO | 0.00000 |  | เงินสูงสุดที่คำนวณ | textNumber2p |  |  |
| rate_employee | Double | decimal(21,5) | NO | 0.00000 |  | อัตราหักเงินประกันสังคม | textNumber2p |  |  |
| reate_company | Double | decimal(21,5) | NO | 0.00000 |  | อัตรานายจ้างสมทบ | textNumber2p |  |  |
| social_bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| social_bankCode | String | varchar(64) | NO |  |  | ธนาคารประกันสังคมนำส่ง | text |  |  |
| social_bankName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `MODIFIEDTIMESTAMP` timestamp, `TXTYPE` varchar(250)

index: UNIQUE PRIMARY(id
) · UNIQUE socialsecuritysocialsecurity_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Socialsecurity
  standard
    states
    task-list
  business-document name=Socialsecurity type=Socialsecurity version=1
    states
    validation enable=true end-date=unbound start-date=12/12/2013 suspend=false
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
    init-attribute
      init-attribute-member data-type=red.inf.socialsecurity.socialsecurity.SocialsecurityModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_SOCIALSECURITY
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_SOCIALSECURITY`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

