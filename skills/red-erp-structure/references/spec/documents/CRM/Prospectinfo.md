# Prospectinfo — ProspectInfo / ข้อมูลลูกค้าเป้าหมาย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ProspectinfoFacade |
| โมดูล | CRM |
| ตารางหลัก | `prospectinfoprospectinfo` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `prospectinfoprospectinfo` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสข้อมูลเพิ่มเติม / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อข้อมูลเพิ่มเติม / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| purchase_pattern | String | varchar(64) | NO |  |  | ประเภทการซื้อรถสำหรับผู้แทนฯ / purchase_pattern | radio |  | opt: purchase_pattern |
| remark | String | varchar(64) | NO |  |  | รายละเอียดเพิ่มเติม / remark | textarea |  |  |
| serialnumber | String | varchar(64) | YES |  |  | เลขที่ตัวถัง / serialnumber | text | Y |  |
| delivery_date | String | varchar(64) | NO |  |  | วันที่ส่งมอบรถใหม่ / delivery_date | text |  |  |
| loan_type | String | varchar(64) | NO |  |  | ประเภทสินเชื่อ / loan_type | text |  |  |
| loan_company | String | varchar(64) | NO |  |  | บริษัทสินเชื่อ / loan_company | text |  |  |
| loan_period | String | varchar(64) | NO |  |  | ระยะเวลาผ่าน / loan_period | text |  |  |
| insurance_type | String | varchar(64) | NO |  |  | ประเภทประกันภัย / insurance_type | text |  |  |
| insurance_company | String | varchar(64) | NO |  |  | บริษัทประกันภัย / insurance_company | text |  |  |
| insurance_startdate | String | varchar(64) | NO |  |  | วันที่เริ่มประกันภัย / insurance_startdate | text |  |  |
| insurance_repairtype | String | varchar(64) | NO |  |  | รูปแบบการซ่อม / insurance_repairtype | radio |  | opt: insurance_repairtype |
| registration_type | String | varchar(64) | NO |  |  | ประเภทการจดทะเบียน / registration_type | text |  |  |
| registration_place | String | varchar(64) | NO |  |  | สถานที่จดทะเบียน / registration_place | text |  |  |
| redlabel_no | String | varchar(64) | NO |  |  | เลขที่ป้ายแดงที่ยืม / redlabel_no | text |  |  |
| redlabel_province | String | varchar(64) | NO |  |  | จังหวัด / redlabel_province | text |  |  |
| redlabel_back | Date | date | NO |  |  | วันที่คืนป้ายแดง / redlabel_back | textDate |  |  |
| redlabel_registration | Date | date | NO |  |  | วันที่จดทะเบียนป้าย / redlabel_registration | textDate |  |  |
| label_no | String | varchar(64) | NO |  |  | เลขทะเบียน / label_no | text |  |  |
| label_province | String | varchar(64) | NO |  |  | จังหวัด / label_province | text |  |  |
| label_receivedate | Date | date | NO |  |  | วันที่ได้รับป้าย / label_receivedate | textDate |  |  |
| no_of_family | String | varchar(64) | NO |  |  | จำนวนสมาชิกในครอบครัว / no_of_family | text |  |  |
| fav_music | String | varchar(64) | NO |  |  | แนวเพลงที่ชอบ / fav_music | select |  | opt: fav_music |
| fav_event | String | varchar(64) | NO |  |  | Event ที่ชอบ / fav_event | select |  | opt: fav_event |
| fav_sport | String | varchar(64) | NO |  |  | กีฬาที่ชอบ / fav_sport | text |  |  |
| fav_hobby | String | varchar(64) | NO |  |  | งานอดิเรก / fav_hobby | text |  |  |
| fav_foodtype | String | varchar(64) | NO |  |  | ประเภทอาหารที่ชอบ / fav_foodtype | text |  |  |
| character_car | String | varchar(64) | NO |  |  | ลักษณะการใช้รถ / character_car | select |  | opt: character_car |
| distance_car | String | varchar(64) | NO |  |  | ระยะทางที่ขับ / distance_car | select |  | opt: distance_car |
| remark_car | String | varchar(64) | NO |  |  | รายละเอียดรถเพิ่มเติม / remark_car | text |  |  |
| color_car | String | varchar(64) | NO |  |  | สีรถที่ชอบ / color_car | text |  |  |
| no_passenger | String | varchar(64) | NO |  |  | จำนวนผู้โดยสาร / no_passenger | text |  |  |
| factor_purchase | String | varchar(64) | NO |  |  | ปัจจัยในการซื้อรถ / factor_purchase | select |  | opt: factor_purchase |
| wifi | String | varchar(64) | NO |  |  | Wifi / wifi | radio |  | opt: wifi |
| fav_drink | String | varchar(64) | NO |  |  | เครื่องดื่มที่ชอบ / fav_drink | text |  |  |
| fav_food | String | varchar(64) | NO |  |  | อาหารที่ชอบ / fav_food | text |  |  |
| fav_book | String | varchar(64) | NO |  |  | หนังสือที่ชอบ / fav_book | text |  |  |
| fav_inarea | String | varchar(64) | NO |  |  | ใช้รถในเขตผู้แทนจำหน่าย / fav_inarea | radio |  | opt: fav_inarea |
| service_date | String | varchar(64) | NO |  |  | วันที่สะดวกเข้ารับบริการ / service_date | select |  | opt: service_date |
| remark_service | String | varchar(64) | NO |  |  | รายละเอียดเพิ่มเติม / remark_service | text |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salepersonCode | String | varchar(64) | NO |  |  | ผู้บันทึก / saleperson | text |  |  |
| salepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| prospectCode | String | varchar(64) | NO |  |  | ลูกค้า / prospect | text | Y |  |
| prospectName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE prospectinfoprospectinfo_UIL(CODE
)

### MaterialItem — `prospectinfoprospectinfomaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| car_type | String | varchar(64) | NO |  |  | ประเภทรถที่ชอบ / car_type | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROSPECTINFOID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROSPECTINFOID
,DETAILORDERNO
) · UNIQUE PROSPECTINFO_UIL(PROSPECTINFOID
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
business-documents type=Prospectinfo
  standard
    states
    task-list
  business-document name=Prospectinfo type=Prospectinfo version=1
    states
    validation enable=true end-date=unbound start-date=06/09/2022 suspend=false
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
      init-attribute-member data-type=red.inf.prospectinfo.prospectinfo.ProspectinfoModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CO_INITIAL_PROSPECTINFO
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CO_INITIAL_PROSPECTINFO`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

