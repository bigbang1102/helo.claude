# Bannerconfig — BannerConfig / BannerConfig

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | BannerconfigFacade |
| โมดูล | CR |
| ตารางหลัก | `bannerconfigbannerconfig` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `bannerconfigbannerconfig` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(250) | YES |  | UNI | รหัส Banner / name | labelTextLH |  | opt: code |
| name | String | varchar(250) | YES |  |  | ชื่อ Banner / name | labelTextL |  |  |
| usagestatus | String | varchar(250) | NO |  |  | สถานะการใช้งาน / description | labelTextL |  | opt: usagestatus |
| valid_from | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เริ่มใช้ตั้งแต่ / valid_from | textDateTimeHMS |  |  |
| screen_code | String | varchar(250) | NO |  |  | สำหรับหน้าจอ / screen_code | text |  |  |
| screen_image | String | varchar(250) | NO |  |  | รูปภาพหน้าจอ / screen_image | upload |  |  |
| downloadscreen_image | String | varchar(250) | NO |  |  | downloadรูปภาพหน้าจอ / downloadscreen_image | downloadfromupload |  | opt: downloadscreen_image |
| screen_image_en | String | varchar(250) | NO |  |  | รูปภาพหน้าจอ (EN) / screen_image_en | upload |  |  |
| downloadscreen_image_en | String | varchar(250) | NO |  |  | downloadรูปภาพหน้าจอ (EN) / downloadscreen_image_en | downloadfromupload |  | opt: downloadscreen_image_en |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE bannerconfigbannerconfig_UIL(CODE
)

### AdvertiseItem — `bannerconfigbannerconfigadvertiseitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| seq_order | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่แสดงผล / seq_order | eba_labelNumberR |  |  |
| customertype | String | varchar(250) | NO |  |  | ประเภทลูกค้าที่แสดง / customertype | select |  | opt: customertype |
| remark | String | varchar(250) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| bannerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bannerCode | String | varchar(250) | NO |  |  | รูปโฆษณา / banner | labelText |  |  |
| bannerName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BANNERCONFIGID` decimal(10,0), `ADVERTISE_PICTURE` varchar(250), `DESCRIPTION` varchar(250)

index: UNIQUE BANNERCONFIG_UIL(BANNERCONFIGID
,DETAILORDERNO
) · UNIQUE PRIMARY(BANNERCONFIGID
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
business-documents type=Bannerconfig
  standard
    states
    task-list
  business-document name=Bannerconfig type=Bannerconfig version=1
    states
    validation enable=true end-date=unbound start-date=24/08/2023 suspend=false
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
      init-attribute-member data-type=red.inf.bannerconfig.bannerconfig.BannerconfigModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_BANNERCONFIG
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_BANNERCONFIG`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

