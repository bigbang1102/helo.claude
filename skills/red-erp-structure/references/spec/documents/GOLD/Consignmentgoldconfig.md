# Consignmentgoldconfig — Config ขายฝากทอง / ตั้งค่าขายฝากทอง

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ConsignmentgoldconfigFacade |
| โมดูล | GOLD |
| ตารางหลัก | `consignmentgoldconfigconsignmentgoldconfig` (UAT ~2 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `consignmentgoldconfigconsignmentgoldconfig` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัส / name | labelTextLH |  | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อ / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / effectivedate | labelTextL |  | opt: usagestatus |
| effectivedate | Date | date | NO |  |  | วันที่มีผลบังคับใช้ / effectivedate | labelDate |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelTextL |  |  |
| interest_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราค่าตอบแทนทั้งหมด / interest_rate | labelNumber2pR |  |  |
| interest_law | Double | decimal(21,5) | NO | 0.00000 |  | อัตราค่าตอบแทนสูงสุดตามกฎหมาย / interest_law | textNumber2p |  |  |
| interest_min | Double | decimal(21,5) | NO | 0.00000 |  | ดอกเบี้ยขั้นต่ำ / interest_min | labelNumber2pR |  |  |
| penalty_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราเบี้ยปรับล่าช้า / penalty_rate | labelNumber2pR |  |  |
| installment_period | Integer | decimal(10,0) | YES | 0 |  | ระยะเวลาผ่อนชำระ / installment_period | textNumber |  |  |
| grace_period | Integer | decimal(10,0) | NO |  |  | ระยะเวลาผ่อนผัน(ไถ่ถอน) / grace_period | textNumber |  |  |
| grace_period_installment | Integer | decimal(10,0) | NO | 0 |  | ระยะเวลาผ่อนผัน(ค่างวด) / grace_period_installment | textNumber |  |  |
| consignment_period | Integer | decimal(10,0) | YES | 0 |  | ระยะเวลาขายฝาก(เริ่มต้น) / consignment_period | textNumber |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | textarea |  |  |
| cal_fraction | String | varchar(64) | NO |  |  | วิธีคำนวณค่างวด / cal_fraction | select |  | opt: cal_fraction |
| cal_fraction_of_day | String | varchar(64) | YES |  |  | เศษของวันคิดเป็น / cal_fraction_of_day | select |  | opt: cal_fraction_of_day |
| cal_frantion_interest | Boolean | char(1) | YES | N |  | เปิดการใช้งานตั้งค่าอัตราค่าตอบแทน ตามเงินต้น / cal_frantion_interest | boolean |  |  |
| cal_frantion_interest_of_day | Boolean | char(1) | YES | N |  | เปิดใช้งานวิธีคิด เศษของเดือน ตาม user / cal_frantion_interest_of_day | boolean |  |  |
| can_edit_interest_rate | Boolean | char(1) | NO | N |  | ไม่ให้ user แก้ไขอัตราค่าตอบแทนได้ / can_edit_interest_rate | boolean |  |  |
| can_choose_retro_day | Boolean | char(1) | NO |  |  | ไม่ให้ user เลือกวันที่ย้อนหลังได้ / can_choose_retro_day | boolean |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| material_feeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_feeCode | String | varchar(64) | NO |  |  | ชื่อรายการส่วนต่างค่าตอบแทน / material_fee | text |  |  |
| material_feeName | String | varchar(64) | NO |  |  |  |  |  |  |
| forfeit_storagelocationID | Integer | decimal(10,0) | YES |  |  |  |  |  |  |
| forfeit_storagelocationCode | String | varchar(64) | YES |  |  | คลังริบสินไถ่ / forfeit_storagelocation | text |  |  |
| forfeit_storagelocationName | String | varchar(64) | YES |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE consignmentgoldconfigconsignmentgoldconfig_UIL(CODE
)

### InterestItem — `consignmentgoldconfigconsignmentgoldconfiginterestitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าไม่เกิน / amount | eba_labelNumber2pR |  |  |
| interest_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราค่าตอบแทนทั้งหมด / interest_rate | labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONSIGNMENTGOLDCONFIGID` decimal(10,0)

index: UNIQUE CONSIGNMENTGOLDCONFIG_UIL(CONSIGNMENTGOLDCONFIGID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONSIGNMENTGOLDCONFIGID
,DETAILORDERNO
)

### InterestfractionItem — `consignmentgoldconfigconsignmentgoldconfiginterestfractionitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าไม่เกิน / amount | eba_labelNumber2pR |  |  |
| fromdate | Integer | decimal(10,0) | NO | 0 |  | จำนวนวัน(ตั้งแต่) / fromdate | eba_labelNumberR |  |  |
| todate | Integer | decimal(10,0) | NO | 0 |  | จำนวนวัน(ถึง) / todate | eba_labelNumberR |  |  |
| interest_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราค่าตอบแทนทั้งหมด / interest_rate | labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONSIGNMENTGOLDCONFIGID` decimal(10,0)

index: UNIQUE CONSIGNMENTGOLDCONFIG_UIL(CONSIGNMENTGOLDCONFIGID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONSIGNMENTGOLDCONFIGID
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
business-documents type=Consignmentgoldconfig
  standard
    states
    task-list
  business-document name=Consignmentgoldconfig type=Consignmentgoldconfig version=1
    states
    validation enable=true end-date=unbound start-date=11/10/2021 suspend=false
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
      init-attribute-member data-type=red.inf.consignmentgoldconfig.consignmentgoldconfig.ConsignmentgoldconfigModel
        predefine-mappings
          predefine-mapping ⇒ GEN_POS_INITIAL_CONSIGNMENTGOLDCONFIG
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_POS_INITIAL_CONSIGNMENTGOLDCONFIG`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

