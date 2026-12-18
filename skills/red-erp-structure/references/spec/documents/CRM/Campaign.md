# Campaign — Campaign / SD-ข้อมูลCampaign

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | CampaignFacade |
| โมดูล | CRM |
| ตารางหลัก | `campaigncampaign` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `campaigncampaign` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(250) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(250) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(100) | NO |  |  | รหัส Campaign / code | labelTextLH |  | opt: code |
| name | String | varchar(100) | NO |  |  | ชื่อ Campaign / name | labelTextL |  |  |
| usagestatus | String | varchar(250) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | text | NO |  |  | คำอธิบาย / description | text |  |  |
| valid_from | Date | date | NO |  |  | เริ่มใช้ตั้งแต่ / valid_from | labelDate |  |  |
| have_valid_to | String | varchar(250) | NO |  |  | ระบุวันที่สิ้นสุดใช้งาน / have_valid_to | select |  | opt: have_valid_to |
| valid_to | Date | date | NO |  |  | ใช้ถึงวันที่ / valid_to | textDate |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TXTYPE` varchar(250), `REMOVESTATUS` varchar(250), `LOCKSTATUS` varchar(250), `CREATEBY` decimal(10,0)

index: UNIQUE PRIMARY(id
)

### PromotionItem — `campaigncampaignpromotionitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | text | NO |  |  | คำอธิบาย / description | text |  |  |
| promotionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| promotionCode | String | varchar(250) | NO |  |  | รายการโปรโมชั่น / promotion | labelText |  |  |
| promotionName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CAMPAIGNID` decimal(10,0)

index: UNIQUE CAMPAIGN_UIL(CAMPAIGNID
,DETAILORDERNO
) · UNIQUE PRIMARY(CAMPAIGNID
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
business-documents type=Campaign
  standard
    states
    task-list
  business-document name=Campaign type=Campaign version=1
    states
    validation enable=true end-date=unbound start-date=04/11/2015 suspend=false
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
      init-attribute-member data-type=red.inf.campaign.campaign.CampaignModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_CAMPAIGN
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SD_INITIAL_CAMPAIGN`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

