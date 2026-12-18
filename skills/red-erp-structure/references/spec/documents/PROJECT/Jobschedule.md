# Jobschedule — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | JobscheduleFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `jobschedulejobschedule` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `jobschedulejobschedule` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / status | labelTextL |  | opt: status |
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
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | textDate |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | text |  |  |

### ScheduleItem — `jobschedulejobschedulescheduleitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdetailorderno | String | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง / refdetailorderno | labelText |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / status | labelTextL |  | opt: status |
| planstartdate | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันที่เริ่มตามแผน / planstartdate | eba_textDateTimeHMS |  |  |
| actualstartdate | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันที่เริ่มตามจริง / actualstartdate | eba_textDateTimeHMS |  |  |
| planfinishdate | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันที่เสร็จตามแผน / planfinishdate | eba_textDateTimeHMS |  |  |
| actualfinishdate | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันที่เสร็จตามจริง / actualfinishdate | eba_textDateTimeHMS |  |  |
| planmachinehr | Double | (ไม่มีคอลัมน์) |  |  |  | ชั่วโมงทำงานเครื่องจักรตามแผน / planmachinehr | eba_labelNumber2pR |  |  |
| actualmachinehr | Double | (ไม่มีคอลัมน์) |  |  |  | ชั่วโมงทำงานเครื่องจักรตามจริง / actualmachinehr | eba_labelNumber2pR |  |  |
| planlabourhr | Double | (ไม่มีคอลัมน์) |  |  |  | ชั่วโมงทำงานแรงงานตามแผน / planlabourhr | eba_labelNumber2pR |  |  |
| actuallabourhr | Double | (ไม่มีคอลัมน์) |  |  |  | ชั่วโมงทำงานแรงงานตามจริง / actuallabourhr | eba_labelNumber2pR |  |  |
| order_quantity | Double | (ไม่มีคอลัมน์) |  |  |  | ยอดสั่งผลิต / order_quantity | eba_labelNumber2pR |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | text |  |  |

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

