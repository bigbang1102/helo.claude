# Repairwork — RepairWork / RepairWork

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | RepairworkFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `repairworkrepairwork` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `repairworkrepairwork` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัสประเภทงานซ่อม / name | labelTextLH | Y | opt: code |
| name | String | varchar(250) | YES |  |  | ชื่อประเภทงานซ่อม / name | labelTextL | Y |  |
| usagestatus | String | varchar(20) | YES |  |  | สถานะการใช้งาน / usagestatus | labelTextL | Y | opt: usagestatus |
| additional | String | text | NO |  |  | คำอธิบายเพิ่มเติม / additional | textarea |  |  |
| hr_car_body | String | varchar(150) | NO |  |  | ชั่วโมงตัวถัง/GS / hr_car_body | text |  |  |
| hr_paint_job | String | varchar(150) | NO |  |  | ชั่วโมงงานสี / hr_paint_job | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(250) | NO |  |  | สินค้างานซ่อม / material | text |  |  |
| materialName | String | varchar(250) | NO |  |  |  |  |  |  |
| wageID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| wageCode | String | varchar(250) | NO |  |  | ค่าแรง / wage | text |  |  |
| wageName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE repairworkrepairwork_UIL(CODE
)

### SparepartItem — `repairworkrepairworksparepartitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| sparepart_quantity | String | varchar(80) | NO |  |  | จำนวน / sparepart_quantity | labelText |  |  |
| sparepart_price_per_unit | String | varchar(80) | NO |  |  | ราคาต่อหน่วย / sparepart_price_per_unit | labelText |  |  |
| sparepart_groupID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| sparepart_groupCode | String | varchar(250) | NO |  |  | กลุ่มอะไหล่ / sparepart_group | labelText | Y |  |
| sparepart_groupName | String | varchar(250) | NO |  |  |  |  | Y |  |
| sparepart_codeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| sparepart_codeCode | String | varchar(250) | NO |  |  | หมายเลขอะไหล่ / sparepart_code | labelText | Y |  |
| sparepart_codeName | String | varchar(250) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `REPAIRWORKID` decimal(10,0)

index: UNIQUE PRIMARY(REPAIRWORKID
,DETAILORDERNO
) · UNIQUE REPAIRWORK_UIL(REPAIRWORKID
,DETAILORDERNO
)

### PlanminutesItem — `repairworkrepairworkplanminutesitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| car_body | Double | decimal(21,5) | NO | 0.00000 |  | ตัวถัง/GS Sup / car_body | eba_labelNumber2pR |  |  |
| prepare_bg | Double | decimal(21,5) | NO | 0.00000 |  | เตรียมพื้น / prepare_bg | eba_labelNumber2pR |  |  |
| stick_paper | Double | decimal(21,5) | NO | 0.00000 |  | ติดกระดาษ / stick_paper | eba_labelNumber2pR |  |  |
| steamcolor | Double | decimal(21,5) | NO | 0.00000 |  | พ่นสี/อบสี / steamcolor | eba_labelNumber2pR |  |  |
| assemble | Double | decimal(21,5) | NO | 0.00000 |  | ประกอบ/GS Sup / assemble | eba_labelNumber2pR |  |  |
| polish | Double | decimal(21,5) | NO | 0.00000 |  | ขัดสี / polish | eba_labelNumber2pR |  |  |
| car_wash | Double | decimal(21,5) | NO | 0.00000 |  | ล้างรถ / car_wash | eba_labelNumber2pR |  |  |
| check_work | Double | decimal(21,5) | NO | 0.00000 |  | เก็บงาน / check_work | eba_labelNumber2pR |  |  |
| check_final | Double | decimal(21,5) | NO | 0.00000 |  | ตรวจสอบขั้นตอนสุดท้าย / check_final | eba_labelNumber2pR |  |  |
| deliver | Double | decimal(21,5) | NO | 0.00000 |  | เตรียมส่งมอบ / deliver | eba_labelNumber2pR |  |  |
| total_repair_time | Double | decimal(21,5) | NO | 0.00000 |  | เวลาซ่อมรวม / total_repair_time | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `REPAIRWORKID` decimal(10,0)

index: UNIQUE PRIMARY(REPAIRWORKID
,DETAILORDERNO
) · UNIQUE REPAIRWORK_UIL(REPAIRWORKID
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

