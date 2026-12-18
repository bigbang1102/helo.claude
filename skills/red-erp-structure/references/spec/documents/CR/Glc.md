# Glc — glc / glc

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GlcFacade |
| โมดูล | CR |
| ตารางหลัก | `glcglc` (UAT ~- แถว) |
| ใช้ใน BP | GEN_AC_008_GltxCenter, GEN_CO_003 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `glcglc` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | (ไม่มีคอลัมน์) |  |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| confirmBy | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| confirmTime | Timestamp | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| isApprove | Boolean | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| approveBy | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| approveTime | Timestamp | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| createtime | Timestamp | (ไม่มีคอลัมน์) |  |  |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | (ไม่มีคอลัมน์) |  |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | (ไม่มีคอลัมน์) |  |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | (ไม่มีคอลัมน์) |  |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | (ไม่มีคอลัมน์) |  |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| post_remark | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบายรายการลงบัญชี / post_remark | text |  |  |
| fiscalyears | Integer | (ไม่มีคอลัมน์) |  |  |  | ปีภาษี / fiscalyears | labelNumberR |  |  |
| period | Integer | (ไม่มีคอลัมน์) |  |  |  | Period / period | textNumber |  |  |
| postingtype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทการลงบัญชี / postingtype | text |  |  |
| totaldr | Double | (ไม่มีคอลัมน์) |  |  |  | Total Dr. / totaldr | textNumber2p |  |  |
| totalcr | Double | (ไม่มีคอลัมน์) |  |  |  | Total Cr. / totalcr | textNumber2p |  |  |
| internal_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| vat_businesspartner_name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อผู้ขาย / vat_businesspartner_name | text |  |  |
| flow_document_categoryID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| flow_document_categoryCode | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทงานเอกสารต้นทาง / flow_document_category | text |  |  |
| flow_document_categoryName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| branchID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| branchCode | String | (ไม่มีคอลัมน์) |  |  |  | สาขา / branch | text |  |  |
| branchName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| movementtypeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| movementtypeCode | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| flow_movementtypeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| flow_movementtypeCode | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทรายการต้นทาง / flow_movementtype | text |  |  |
| flow_movementtypeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| journalID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| journalCode | String | (ไม่มีคอลัมน์) |  |  |  | สมุดรายวัน / journal | text |  |  |
| journalName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| createbyID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| createbyCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| vat_businesspartnerCode | String | (ไม่มีคอลัมน์) |  |  |  | ลูกค้า / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| document_categoryID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| document_categoryCode | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### GLAccountItem — `glcglcglaccountitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdetailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| dramount | Double | (ไม่มีคอลัมน์) |  |  |  | Dr / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | (ไม่มีคอลัมน์) |  |  |  | Cr / cramount | eba_labelNumber2pR |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบายรายการ / description | labelText |  |  |
| itemcategoryID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| itemcategoryCode | String | (ไม่มีคอลัมน์) |  |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| glaccountID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| glaccountCode | String | (ไม่มีคอลัมน์) |  |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterCode | String | (ไม่มีคอลัมน์) |  |  |  | CostCenter / costcenter | labelText |  |  |
| costcenterName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterviewID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterviewCode | String | (ไม่มีคอลัมน์) |  |  |  | CostCenterView / costcenterview | labelText |  |  |
| costcenterviewName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy1ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy1Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 1 / costcenterhierarchy1 | labelText |  |  |
| costcenterhierarchy1Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy2ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy2Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 2 / costcenterhierarchy2 | labelText |  |  |
| costcenterhierarchy2Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy3ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy3Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 3 / costcenterhierarchy3 | labelText |  |  |
| costcenterhierarchy3Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy4ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy4Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 4 / costcenterhierarchy4 | labelText |  |  |
| costcenterhierarchy4Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy5ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy5Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 5 / costcenterhierarchy5 | labelText |  |  |
| costcenterhierarchy5Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy6ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy6Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 6 / costcenterhierarchy6 | labelText |  |  |
| costcenterhierarchy6Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy7ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy7Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 7 / costcenterhierarchy7 | labelText |  |  |
| costcenterhierarchy7Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy8ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy8Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 8 / costcenterhierarchy8 | labelText |  |  |
| costcenterhierarchy8Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy9ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy9Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 9 / costcenterhierarchy9 | labelText |  |  |
| costcenterhierarchy9Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy10ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy10Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 10 / costcenterhierarchy10 | labelText |  |  |
| costcenterhierarchy10Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy11ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy11Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 11 / costcenterhierarchy11 | labelText |  |  |
| costcenterhierarchy11Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy12ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy12Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 12 / costcenterhierarchy12 | labelText |  |  |
| costcenterhierarchy12Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy13ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy13Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 13 / costcenterhierarchy13 | labelText |  |  |
| costcenterhierarchy13Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy14ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy14Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 14 / costcenterhierarchy14 | labelText |  |  |
| costcenterhierarchy14Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy15ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterhierarchy15Code | String | (ไม่มีคอลัมน์) |  |  |  | costcenter 15 / costcenterhierarchy15 | labelText |  |  |
| costcenterhierarchy15Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### AttachItem — `glcglcattachitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | (ไม่มีคอลัมน์) |  |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบายรายการ / description | labelText |  |  |
| attachfiletypeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| attachfiletypeCode | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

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

