# Goldinstallmentconfig — goldinstallmentconfig / goldinstallmentconfig

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | GoldinstallmentconfigFacade |
| โมดูล | GOLD |
| ตารางหลัก | `goldinstallmentconfiggoldinstallmentconfig` (UAT ~2 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `goldinstallmentconfiggoldinstallmentconfig` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | NO |  | UNI | รหัส / code | labelTextLH |  | opt: code |
| name | String | varchar(150) | NO |  |  | ชื่อ / name | labelTextL |  |  |
| usagestatus | String | varchar(20) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| effectivedate | Date | date | NO |  |  | วันที่มีผลบังคับใช้ / effectivedate | labelDate |  |  |
| description | String | varchar(250) | NO |  |  | คำอธิบาย / description | labelTextL |  |  |
| use_goldx | Boolean | char(1) | NO | N |  | ใช้ goldx หรือไม่ / use_goldx | boolean |  |  |
| max_duration_months | Integer | decimal(10,0) | NO | 0 |  | ระยะเวลาสูงสุด / max_duration_months | textNumber |  |  |
| min_pay_percent | Double | decimal(21,5) | NO | 0.00000 |  | ขั้นต่ำต่อครั้ง / min_pay_percent | labelNumber2pR |  |  |
| late_penalty_percent_month | Double | decimal(21,5) | NO | 0.00000 |  | % ค่าปรับล่าช้า/เดือน / late_penalty_percent_month | textNumber2p |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `OPEN_CONTRACT_FEE` decimal(21,5)

index: UNIQUE PRIMARY(ID
) · UNIQUE goldinstallmentconfiggoldinstallmentconfig_UIL(CODE
)

### FeeItem — `goldinstallmentconfiggoldinstallmentconfigfeeitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| weight_from | Double | (ไม่มีคอลัมน์) |  |  |  | น้ำหนักตั้งแต่ (กรัม)  / weight_from | eba_labelNumber2pR |  |  |
| fee | Double | (ไม่มีคอลัมน์) |  |  |  | ค่าธรรมเนียม / fee | eba_labelNumber2pR |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบาย / description | labelTextL |  |  |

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

