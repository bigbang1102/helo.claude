# Mrpinit — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | MrpinitFacade |
| โมดูล | MM |
| ตารางหลัก | `mrpinitmrpinit` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `mrpinitmrpinit` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / status | labelTextL |  |  |
| txType | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหต / Remark | text |  |  |
| isConfirm | Boolean | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| confirmBy | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| confirmTime | Timestamp | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| isApprove | Boolean | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| approveBy | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| approveTime | Timestamp | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทใบเอกสารอ้างอิงภายใน / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิงภายใน / flow_refdocno | text |  |  |
| flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิงภายใน / flow_refdocdate | textDate |  |  |
| external_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| create_date | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันเวลาสร้างรายการ / create_date | textDateTimeHMS |  |  |
| update_date | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันเวลาเปลี่ยนรายการ / update_date | textDateTimeHMS |  |  |

### PPReqItem — `mrpinitmrpinitppreqitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทใบเอกสารอ้างอิงภายใน / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิงภายใน / flow_refdocno | text |  |  |
| flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิงภายใน / flow_refdocdate | textDate |  |  |
| parent_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารต้นทาง / parent_refdoctype | labelText |  |  |
| parent_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารต้นทาง / parent_refdocno | labelText |  |  |
| parent_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารต้นทาง / parent_refdocdate | labelDate |  |  |
| parent_orderdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทการสั่งต้นทาง / parent_orderdoctype | labelText |  |  |
| parent_orderdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่การสั่งต้นทาง / parent_orderdocno | labelText |  |  |
| parent_orderdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่การสั่งต้นทาง / parent_orderdocdate | labelDate |  |  |
| requirement_type | String | (ไม่มีคอลัมน์) |  |  |  | ชนิดรายการความต้องการ / requirement_type | select |  | opt: requirement_type |
| requirement_quantity | Double | (ไม่มีคอลัมน์) |  |  |  | ปริมาณความต้องการ / requirement_quantity | eba_labelNumber2pR |  |  |
| requirement_date | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่ความต้องการ / requirement_date | labelDate |  |  |
| material_lot | String | (ไม่มีคอลัมน์) |  |  |  | หมายเลขล็อตสินค้า / material_lot | labelText |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | labelText |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสสินค้าวางแผนผลิต / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| requirement_unitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| requirement_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยปริมาณความต้องการ / requirement_unit | labelText |  |  |
| requirement_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### DependentPPReqItem — `mrpinitmrpinitdependentppreqitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdetailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง | eba_labelNumberR |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทใบเอกสารอ้างอิงภายใน / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิงภายใน / flow_refdocno | text |  |  |
| flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิงภายใน / flow_refdocdate | textDate |  |  |
| parent_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารต้นทาง / parent_refdoctype | labelText |  |  |
| parent_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารต้นทาง / parent_refdocno | labelText |  |  |
| parent_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารต้นทาง / parent_refdocdate | labelDate |  |  |
| requirement_type | String | (ไม่มีคอลัมน์) |  |  |  | ชนิดรายการความต้องการ / requirement_type | select |  | opt: requirement_type |
| requirement_quantity | Double | (ไม่มีคอลัมน์) |  |  |  | ปริมาณความต้องการ / requirement_quantity | eba_labelNumber2pR |  |  |
| requirement_date | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่ความต้องการ / requirement_date | labelDate |  |  |
| material_lot | String | (ไม่มีคอลัมน์) |  |  |  | หมายเลขล็อตสินค้า / material_lot | labelText |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | labelText |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสสินค้าวางแผนผลิต / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| requirement_unitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| requirement_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยปริมาณความต้องการ / requirement_unit | labelText |  |  |
| requirement_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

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

