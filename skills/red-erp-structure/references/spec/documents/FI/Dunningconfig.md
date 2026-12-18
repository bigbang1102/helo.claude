# Dunningconfig — dunningconfig / dunningconfig

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | DunningconfigFacade |
| โมดูล | FI |
| ตารางหลัก | `dunningconfigdunningconfig` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `dunningconfigdunningconfig` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | (ไม่มีคอลัมน์) |  |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | (ไม่มีคอลัมน์) |  |  |  | รหัส | labelTextLH | Y | opt: code |
| name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อ / Dunningconfig | labelTextL | Y |  |
| c_master_txtype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสาร | text |  |  |
| f_master_txtype | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_master_txtype |
| c_master_remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหตุ | text |  |  |
| f_master_remark | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_master_remark |
| f_master_flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทใบเอกสารอ้างอิงภายใน | select |  | opt: f_master_flow_refdoctype |
| f_master_flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิงภายใน | select |  | opt: f_master_flow_refdocno |
| f_master_flow_refdocdate | String | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิงภายใน | select |  | opt: f_master_flow_refdocdate |
| f_master_external_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิงภายนอก | select |  | opt: f_master_external_refdocno |
| f_master_external_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิงภายนอก | select |  | opt: f_master_external_refdoctype |
| f_master_external_refdocdate | String | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิงภายนอก | select |  | opt: f_master_external_refdocdate |
| f_master_customerCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_master_customerCode |
| f_master_payeeCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_master_payeeCode |
| c_master_collection_day | Integer | (ไม่มีคอลัมน์) |  |  |  | เครดิตเทอม | textNumber |  |  |
| f_master_collection_day | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_master_collection_day |
| create_invitem1 | String | (ไม่มีคอลัมน์) |  |  |  | สร้าง Invoice1 | select |  | opt: create_invitem1 |
| c_invitem1_flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารต้นทาง | text |  |  |
| f_invitem1_flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem1_flow_refdoctype |
| f_invitem1_flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารต้นทาง | select |  | opt: f_invitem1_flow_refdocno |
| c_invitem1_flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารต้นทาง | textDate |  |  |
| f_invitem1_flow_refdocdate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem1_flow_refdocdate |
| f_invitem1_refdetailorderno | String | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง | select |  | opt: f_invitem1_refdetailorderno |
| c_invitem1_quantity | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวน | textNumber2p |  |  |
| f_invitem1_quantity | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem1_quantity |
| c_invitem1_price_per_unit | Double | (ไม่มีคอลัมน์) |  |  |  | ราคาต่อหน่วย | textNumber2p |  |  |
| f_invitem1_price_per_unit | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem1_price_per_unit |
| c_invitem1_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ยอดเงินที่เรียกเก็บ | textNumber2p |  |  |
| f_invitem1_amount | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem1_amount |
| c_invitem1_discount_rate | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด (%) | textNumber2p |  |  |
| f_invitem1_discount_rate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem1_discount_rate |
| c_invitem1_discount_cash | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด (จำนวนเงิน) | textNumber2p |  |  |
| f_invitem1_discount_cash | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem1_discount_cash |
| c_invitem1_vat_rate | Double | (ไม่มีคอลัมน์) |  |  |  | ภาษีมูลค่าเพิ่ม | textNumber2p |  |  |
| f_invitem1_vat_rate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem1_vat_rate |
| c_invitem1_witholdingtax_rate | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราภาษีหักณ.ที่จ่าย | textNumber2p |  |  |
| f_invitem1_witholdingtax_rate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem1_witholdingtax_rate |
| c_invitem1_tolerantamount | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลดรับ | textNumber2p |  |  |
| f_invitem1_tolerantamount | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem1_tolerantamount |
| c_invitem1_remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหตุ | text |  |  |
| f_invitem1_remark | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem1_remark |
| f_invitem1_materialCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem1_materialCode |
| f_invitem1_order_unitCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem1_order_unitCode |
| create_invitem2 | String | (ไม่มีคอลัมน์) |  |  |  | สร้าง Invoice2 | select |  | opt: create_invitem2 |
| c_invitem2_flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารต้นทาง | text |  |  |
| f_invitem2_flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem2_flow_refdoctype |
| f_invitem2_flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารต้นทาง | select |  | opt: f_invitem2_flow_refdocno |
| c_invitem2_flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารต้นทาง | textDate |  |  |
| f_invitem2_flow_refdocdate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem2_flow_refdocdate |
| f_invitem2_refdetailorderno | String | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง | select |  | opt: f_invitem2_refdetailorderno |
| c_invitem2_quantity | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวน | textNumber2p |  |  |
| f_invitem2_quantity | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem2_quantity |
| c_invitem2_price_per_unit | Double | (ไม่มีคอลัมน์) |  |  |  | ราคาต่อหน่วย | textNumber2p |  |  |
| f_invitem2_price_per_unit | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem2_price_per_unit |
| c_invitem2_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ยอดเงินที่เรียกเก็บ | textNumber2p |  |  |
| f_invitem2_amount | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem2_amount |
| c_invitem2_discount_rate | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด (%) | textNumber2p |  |  |
| f_invitem2_discount_rate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem2_discount_rate |
| c_invitem2_discount_cash | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด (จำนวนเงิน) | textNumber2p |  |  |
| f_invitem2_discount_cash | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem2_discount_cash |
| c_invitem2_vat_rate | Double | (ไม่มีคอลัมน์) |  |  |  | ภาษีมูลค่าเพิ่ม | textNumber2p |  |  |
| f_invitem2_vat_rate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem2_vat_rate |
| c_invitem2_witholdingtax_rate | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราภาษีหักณ.ที่จ่าย | textNumber2p |  |  |
| f_invitem2_witholdingtax_rate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem2_witholdingtax_rate |
| c_invitem2_tolerantamount | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลดรับ | textNumber2p |  |  |
| f_invitem2_tolerantamount | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem2_tolerantamount |
| c_invitem2_remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหตุ | text |  |  |
| f_invitem2_remark | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem2_remark |
| f_invitem2_materialCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem2_materialCode |
| f_invitem2_order_unitCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem2_order_unitCode |
| create_invitem3 | String | (ไม่มีคอลัมน์) |  |  |  | สร้าง Invoice3 | select |  | opt: create_invitem3 |
| c_invitem3_flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารต้นทาง | text |  |  |
| f_invitem3_flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem3_flow_refdoctype |
| f_invitem3_flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารต้นทาง | select |  | opt: f_invitem3_flow_refdocno |
| c_invitem3_flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารต้นทาง | textDate |  |  |
| f_invitem3_flow_refdocdate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem3_flow_refdocdate |
| f_invitem3_refdetailorderno | String | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง | select |  | opt: f_invitem3_refdetailorderno |
| c_invitem3_quantity | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวน | textNumber2p |  |  |
| f_invitem3_quantity | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem3_quantity |
| c_invitem3_price_per_unit | Double | (ไม่มีคอลัมน์) |  |  |  | ราคาต่อหน่วย | textNumber2p |  |  |
| f_invitem3_price_per_unit | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem3_price_per_unit |
| c_invitem3_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ยอดเงินที่เรียกเก็บ | textNumber2p |  |  |
| f_invitem3_amount | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem3_amount |
| c_invitem3_discount_rate | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด (%) | textNumber2p |  |  |
| f_invitem3_discount_rate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem3_discount_rate |
| c_invitem3_discount_cash | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด (จำนวนเงิน) | textNumber2p |  |  |
| f_invitem3_discount_cash | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem3_discount_cash |
| c_invitem3_vat_rate | Double | (ไม่มีคอลัมน์) |  |  |  | ภาษีมูลค่าเพิ่ม | textNumber2p |  |  |
| f_invitem3_vat_rate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem3_vat_rate |
| c_invitem3_witholdingtax_rate | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราภาษีหักณ.ที่จ่าย | textNumber2p |  |  |
| f_invitem3_witholdingtax_rate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem3_witholdingtax_rate |
| c_invitem3_tolerantamount | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลดรับ | textNumber2p |  |  |
| f_invitem3_tolerantamount | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem3_tolerantamount |
| c_invitem3_remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหตุ | text |  |  |
| f_invitem3_remark | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem3_remark |
| f_invitem3_materialCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem3_materialCode |
| f_invitem3_order_unitCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem3_order_unitCode |
| create_invitem4 | String | (ไม่มีคอลัมน์) |  |  |  | สร้าง Invoice4 | select |  | opt: create_invitem4 |
| c_invitem4_flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารต้นทาง | text |  |  |
| f_invitem4_flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem4_flow_refdoctype |
| f_invitem4_flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารต้นทาง | select |  | opt: f_invitem4_flow_refdocno |
| c_invitem4_flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารต้นทาง | textDate |  |  |
| f_invitem4_flow_refdocdate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem4_flow_refdocdate |
| f_invitem4_refdetailorderno | String | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง | select |  | opt: f_invitem4_refdetailorderno |
| c_invitem4_quantity | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวน | textNumber2p |  |  |
| f_invitem4_quantity | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem4_quantity |
| c_invitem4_price_per_unit | Double | (ไม่มีคอลัมน์) |  |  |  | ราคาต่อหน่วย | textNumber2p |  |  |
| f_invitem4_price_per_unit | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem4_price_per_unit |
| c_invitem4_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ยอดเงินที่เรียกเก็บ | textNumber2p |  |  |
| f_invitem4_amount | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem4_amount |
| c_invitem4_discount_rate | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด (%) | textNumber2p |  |  |
| f_invitem4_discount_rate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem4_discount_rate |
| c_invitem4_discount_cash | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด (จำนวนเงิน) | textNumber2p |  |  |
| f_invitem4_discount_cash | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem4_discount_cash |
| c_invitem4_vat_rate | Double | (ไม่มีคอลัมน์) |  |  |  | ภาษีมูลค่าเพิ่ม | textNumber2p |  |  |
| f_invitem4_vat_rate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem4_vat_rate |
| c_invitem4_witholdingtax_rate | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราภาษีหักณ.ที่จ่าย | textNumber2p |  |  |
| f_invitem4_witholdingtax_rate | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem4_witholdingtax_rate |
| c_invitem4_tolerantamount | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลดรับ | textNumber2p |  |  |
| f_invitem4_tolerantamount | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem4_tolerantamount |
| c_invitem4_remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหตุ | text |  |  |
| f_invitem4_remark | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem4_remark |
| f_invitem4_materialCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem4_materialCode |
| f_invitem4_order_unitCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_invitem4_order_unitCode |
| create_payitem | String | (ไม่มีคอลัมน์) |  |  |  | สร้าง Payment | select |  | opt: create_payitem |
| c_payitem_paymentmethod | String | (ไม่มีคอลัมน์) |  |  |  | วิธีการชำระเงิน | select |  | opt: c_payitem_paymentmethod |
| f_payitem_paymentmethod | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_paymentmethod |
| c_cheque_lotno | String | (ไม่มีคอลัมน์) |  |  |  | เล่มที่เช็ค | text |  |  |
| f_cheque_lotno | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_cheque_lotno |
| c_payitem_paymedium_type | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเช็ค | select |  | opt: c_payitem_paymedium_type |
| f_payitem_paymedium_type | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_paymedium_type |
| c_payitem_paymedium_code | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เช็ค | text |  |  |
| f_payitem_paymedium_code | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_paymedium_code |
| c_payitem_paymedium_date | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสาร | textDate |  |  |
| f_payitem_paymedium_date | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_paymedium_date |
| c_payitem_creditcardno | String | (ไม่มีคอลัมน์) |  |  |  | หมายเลขบัตรเครดิต | text |  |  |
| f_payitem_creditcardno | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_creditcardno |
| c_payitem_creditcardtype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทบัตรเครดิต | select |  | opt: c_payitem_creditcardtype |
| f_payitem_creditcardtype | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_creditcardtype |
| f_payitem_payer_bankbookCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_payer_bankbookCode |
| c_payitem_bankbook_type | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทบัญชีผู้ชำระเงิน | select |  | opt: c_payitem_bankbook_type |
| f_payitem_bankbook_type | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_bankbook_type |
| c_payitem_payer_bankbranch | String | (ไม่มีคอลัมน์) |  |  |  | สาขาธนาคารผู้ชำระเงิน | text |  |  |
| f_payitem_payer_bankbranch | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_payer_bankbranch |
| c_payitem_amount | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนเงิน | textNumber2p |  |  |
| f_payitem_amount | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_amount |
| c_payitem_cash_in | Double | (ไม่มีคอลัมน์) |  |  |  | เงินสดรับ | textNumber2p |  |  |
| f_payitem_cash_in | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_cash_in |
| c_payitem_remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหตุ | text |  |  |
| f_payitem_remark | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_remark |
| c_payitem_status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ | text |  |  |
| f_payitem_status | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_status |
| f_payitem_creditcardbankCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_creditcardbankCode |
| f_payitem_payerCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_payerCode |
| f_payitem_payer_bankCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_payer_bankCode |
| f_payitem_payee_bankCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_payee_bankCode |
| f_payitem_payee_bankbookCode | String | (ไม่มีคอลัมน์) |  |  |  |  | select |  | opt: f_payitem_payee_bankbookCode |
| c_payitem_creditcardbankID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_payitem_creditcardbankCode | String | (ไม่มีคอลัมน์) |  |  |  | ธนาคารผู้ออกบัตร | text |  |  |
| c_payitem_creditcardbankName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_payitem_payer_bankID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_payitem_payer_bankCode | String | (ไม่มีคอลัมน์) |  |  |  | ธนาคารผู้ชำระเงิน | text |  |  |
| c_payitem_payer_bankName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_payitem_payee_bankID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_payitem_payee_bankCode | String | (ไม่มีคอลัมน์) |  |  |  | ธนาคารผู้รับเงิน | text |  |  |
| c_payitem_payee_bankName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_payitem_payer_bankbookID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_payitem_payer_bankbookCode | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่บัญชีธนาคารผู้ชำระเงิน | text |  |  |
| c_payitem_payer_bankbookName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_payitem_payee_bankbookID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_payitem_payee_bankbookCode | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่บัญชีธนาคารผู้รับเงิน | text |  |  |
| c_payitem_payee_bankbookName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem1_order_unitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem1_order_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับ | text |  |  |
| c_invitem1_order_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem2_order_unitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem2_order_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับ | text |  |  |
| c_invitem2_order_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem3_order_unitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem3_order_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับ | text |  |  |
| c_invitem3_order_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem4_order_unitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem4_order_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับ | text |  |  |
| c_invitem4_order_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem1_materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem1_materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า | text |  |  |
| c_invitem1_materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem2_materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem2_materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า | text |  |  |
| c_invitem2_materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem3_materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem3_materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า | text |  |  |
| c_invitem3_materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem4_materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_invitem4_materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า | text |  |  |
| c_invitem4_materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_master_customerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_master_customerCode | String | (ไม่มีคอลัมน์) |  |  |  | ลูกค้า | text |  |  |
| c_master_customerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_master_payeeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_master_payeeCode | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อที่ออกรายงานภาษี | text |  |  |
| c_master_payeeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_payitem_payerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| c_payitem_payerCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้ชำระเงิน | text |  |  |
| c_payitem_payerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### ConditionItem — `dunningconfigdunningconfigconditionitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| data_name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อข้อมูล | select |  | opt: data_name |
| operand | String | (ไม่มีคอลัมน์) |  |  |  | เงื่อนไข | select |  | opt: operand |
| value | String | (ไม่มีคอลัมน์) |  |  |  | ค่าข้อมูล | labelText |  |  |

### GroupItem — `dunningconfigdunningconfiggroupitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| data_name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อข้อมูล | select |  | opt: data_name |
| is_group | String | (ไม่มีคอลัมน์) |  |  |  | GroupBy | select |  | opt: is_group |
| is_summary | String | (ไม่มีคอลัมน์) |  |  |  | Summary | select |  | opt: is_summary |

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
business-documents type=Dunningconfig
  standard
    states
    task-list
  business-document name=Dunningconfig type=Dunningconfig version=1
    states
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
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
```

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/dunningconfig/form/dunningconfig/dunningconfig/dunningconfigdunningconfig_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  dunningconfigdunningconfig A , businesspartnerbusinesspartner B, bankbank M, materialmaterial D, bankbookbankbook L, unitofmeasureunitofmeasure E, bankbank O, unitofmeasureunitofmeasure K, materialmaterial H, businesspartnerbusinesspartner C, bankbank P, bankbookbankbook Q, unitofmeasureunitofmeasure G, unitofmeasureunitofmeasure I, materialmaterial F, materialmaterial J, businesspartnerbusinesspartner N WHERE  A.C_INVITEM1_MATERIALID = D.ID AND  A.C_PAYITEM_PAYER_BANKID = O.ID AND  A.C_INVITEM4_ORDER_UNITID = K.ID AND  A.C_INVITEM3_MATERIALID = H.ID AND  A.C_MASTER_PAYEEID = C.ID AND  A.C_PAYITEM_PAYEE_BANKID = P.ID AND  A.C_MASTER_CUSTOMERID = B.ID AND  A.C_PAYITEM_PAYEE_BANKBOOKID = Q.ID AND  A.C_PAYITEM_PAYER_BANKBOOKID = L.ID AND  A.C_INVITEM2_ORDER_UNITID = G.ID AND  A.C_INVITEM3_ORDER_UNITID = I.ID AND  A.C_PAYITEM_CREDITCARDBANKID = M.ID AND  A.C_INVITEM2_MATERIALID = F.ID AND  A.C_INVITEM4_MATERIALID = J.ID AND  A.C_PAYITEM_PAYERID = N.ID AND  A.C_INVITEM1_ORDER_UNITID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/dunningconfig/form/dunningconfig/dunningconfig/dunningconfigdunningconfig_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/dunningconfig/form/dunningconfig/dunningconfig/dunningconfigdunningconfig_L.jrxml`

### `WEB-INF/jsp/dunningconfig/form/dunningconfig/dunningconfig/dunningconfigdunningconfigconditionitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.dunningconfigID  FROM  dunningconfigdunningconfigconditionitem A  WHERE DUNNINGCONFIGID=$P{masterid}
```

### `WEB-INF/jsp/dunningconfig/form/dunningconfig/dunningconfig/dunningconfigdunningconfigconditionitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dunningconfig/form/dunningconfig/dunningconfig/dunningconfigdunningconfigconditionitem_L.jrxml`

### `WEB-INF/jsp/dunningconfig/form/dunningconfig/dunningconfig/dunningconfigdunningconfiggroupitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.dunningconfigID  FROM  dunningconfigdunningconfiggroupitem A  WHERE DUNNINGCONFIGID=$P{masterid}
```

### `WEB-INF/jsp/dunningconfig/form/dunningconfig/dunningconfig/dunningconfigdunningconfiggroupitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dunningconfig/form/dunningconfig/dunningconfig/dunningconfigdunningconfiggroupitem_L.jrxml`

### `WEB-INF/jsp/dunningconfig/report/dunningconfig/dunningconfig/dunningconfigdunningconfigconditionitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.DUNNINGCONFIGID  FROM  dunningconfigdunningconfigconditionitem A  WHERE DUNNINGCONFIGID=$P{masterid}
```

### `WEB-INF/jsp/dunningconfig/report/dunningconfig/dunningconfig/dunningconfigdunningconfigconditionitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dunningconfig/report/dunningconfig/dunningconfig/dunningconfigdunningconfigconditionitem_L.jrxml`

### `WEB-INF/jsp/dunningconfig/report/dunningconfig/dunningconfig/dunningconfigdunningconfiggroupitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.DUNNINGCONFIGID  FROM  dunningconfigdunningconfiggroupitem A  WHERE DUNNINGCONFIGID=$P{masterid}
```

### `WEB-INF/jsp/dunningconfig/report/dunningconfig/dunningconfig/dunningconfigdunningconfiggroupitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dunningconfig/report/dunningconfig/dunningconfig/dunningconfigdunningconfiggroupitem_L.jrxml`

