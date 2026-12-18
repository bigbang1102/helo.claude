# Servicebomdetail — ServicebomDetail / ServicebomDetail

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ServicebomdetailFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `servicebomdetailservicebomdetail` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `servicebomdetailservicebomdetail` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัส Servicebom / name | labelTextLH | Y | opt: code |
| name | String | varchar(150) | YES |  |  | ชื่อ Servicebom / name | labelTextL | Y |  |
| usagestatus | String | varchar(20) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| additional | String | text | YES |  |  | คำอธิบายเพิ่มเติม / additional | labelTextL | Y |  |
| hr_car_body | String | varchar(80) | NO |  |  | ชั่วโมงตัวถัง/GS / hr_car_body | text |  |  |
| hr_paint_job | String | varchar(80) | NO |  |  | ชั่วโมงงานสี / hr_paint_job | text |  |  |
| service_detail | String | varchar(20) | NO |  |  | ระบุรายละเอียด / service_detail | select |  | opt: service_detail |
| car_body | Double | decimal(21,5) | NO | 0.00000 |  | ตัวถัง/GS Sup / car_body | textNumber2p |  |  |
| prepare_bg | Double | decimal(21,5) | NO | 0.00000 |  | เตรียมพื้น / prepare_bg | textNumber2p |  |  |
| stick_paper | Double | decimal(21,5) | NO | 0.00000 |  | ตัดกระดาษ / stick_paper | textNumber2p |  |  |
| steamcolor | Double | decimal(21,5) | NO | 0.00000 |  | พ่นสี/อบสี / steamcolor | textNumber2p |  |  |
| assemble | Double | decimal(21,5) | NO | 0.00000 |  | ประกอบ/GS Sup / assemble | textNumber2p |  |  |
| polish | Double | decimal(21,5) | NO | 0.00000 |  | ขัดสี / polish | textNumber2p |  |  |
| car_wash | Double | decimal(21,5) | NO | 0.00000 |  | ล้างรถ / car_wash | textNumber2p |  |  |
| check_Work | Double | decimal(21,5) | NO | 0.00000 |  | เก็บงาน / check_Work | textNumber2p |  |  |
| check_final | Double | decimal(21,5) | NO | 0.00000 |  | ตรวจสอบขั้นตอนสุดท้าย / check_final | textNumber2p |  |  |
| deliver | Double | decimal(21,5) | NO | 0.00000 |  | เตรียมส่งมอบ / deliver | textNumber2p |  |  |
| total_repair_time | Double | decimal(21,5) | NO | 0.00000 |  | เวลาซ่อมรวม / total_repair_time | textNumber2p |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| wageID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| wageCode | String | varchar(250) | NO |  |  | รหัสค่าแรง / wageCode | labelTextL |  |  |
| wageName | String | varchar(250) | NO |  |  | ชื่อค่าแรง / wageName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE servicebomdetailservicebomdetail_UIL(CODE
)

### SparepartItem — `servicebomdetailservicebomdetailsparepartitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | text | NO |  |  | คำอธิบาย / description | textarea |  |  |
| sparepart_codeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| sparepart_codeCode | String | varchar(250) | NO |  |  | สินค้าอะไหล่ / sparepart_code | labelText |  |  |
| sparepart_codeName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SERVICEBOMDETAILID` decimal(10,0)

index: UNIQUE PRIMARY(SERVICEBOMDETAILID
,DETAILORDERNO
) · UNIQUE SERVICEBOMDETAIL_UIL(SERVICEBOMDETAILID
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

