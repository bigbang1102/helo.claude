# Mps — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | MpsFacade |
| โมดูล | MM |
| ตารางหลัก | `mpsmps` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `mpsmps` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| code | String | (ไม่มีคอลัมน์) |  |  |  | รหัสกลุ่มผลิตภัณฑ์ / code | labelTextLH | Y | opt: code |
| name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อกลุ่มผลิตภัณฑ์ / name | labelTextL | Y |  |
| isactive | String | (ไม่มีคอลัมน์) |  |  |  | ใช้งาน / isactive | select |  | opt: isactive |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | text |  |  |
| base_unitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| base_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับหลัก / base_unit | text |  |  |
| base_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### MemberItem — `mpsmpsmemberitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| membertype | String | (ไม่มีคอลัมน์) |  |  |  | ชนิดสมาชิก / membertype | select |  | opt: membertype |
| proportion | Integer | (ไม่มีคอลัมน์) |  |  |  | สัดส่วน (%) / proportion | eba_labelNumberR |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | text |  |  |
| saleproductgroupID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| saleproductgroupCode | String | (ไม่มีคอลัมน์) |  |  |  | กลุ่มผลิตภัณฑ์ / saleproductgroup | labelText |  |  |
| saleproductgroupName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | ผลิตภัณฑ์ / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}
```

