# Dunningrun — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | DunningrunFacade |
| โมดูล | FI |
| ตารางหลัก | `dunningrundunningrun` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `dunningrundunningrun` (UAT ~ไม่มีตาราง แถว)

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
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |

### InvoiceItem — `dunningrundunningruninvoiceitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| refdetailorderno | String | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง / refdetailorderno | labelText |  |  |
| m_txno | String | (ไม่มีคอลัมน์) |  |  |  | m_เลขที่เอกสาร / m_txno | labelText |  |  |
| m_txtype | String | (ไม่มีคอลัมน์) |  |  |  | m_ประเภทเอกสาร / m_txtype | labelText |  |  |
| m_remark | String | (ไม่มีคอลัมน์) |  |  |  | m_หมายเหตุ / m_remark | labelText |  |  |
| m_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | m_เลขที่อ้างอิง / m_refdocno | labelText |  |  |
| m_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | m_วันที่อ้างอิง / m_refdocdate | labelDate |  |  |
| m_flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | m_ประเภทเอกสารอ้างอิง / m_flow_refdoctype | labelText |  |  |
| m_flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | m_เลขที่เอกสารอ้างอิง / m_flow_refdocno | labelText |  |  |
| m_flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | m_วันที่อ้างอิง / m_flow_refdocdate | labelDate |  |  |
| m_external_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | m_เลขที่เอกสารอ้างอิงภายนอก / m_external_refdocno | labelText |  |  |
| m_external_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | m_ประเภทเอกสารอ้างอิงภายนอก / m_external_refdoctype | labelText |  |  |
| m_external_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | m_วันที่เอกสารอ้างอิงภายนอก / m_external_refdocdate | labelDate |  |  |
| m_collection_day | Integer | (ไม่มีคอลัมน์) |  |  |  | m_จำนวนวัน / m_collection_day | eba_labelNumberR |  |  |
| i_flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | i_ประเภทเอกสารอ้างอิง / i_flow_refdoctype | labelText |  |  |
| i_flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | i_เลขที่เอกสารอ้างอิง / i_flow_refdocno | labelText |  |  |
| i_flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | i_วันที่อ้างอิง / i_flow_refdocdate | labelDate |  |  |
| i_refdetailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  | i_ลำดับที่อ้างอิง / i_refdetailorderno | eba_labelNumberR |  |  |
| i_quantity | Double | (ไม่มีคอลัมน์) |  |  |  | i_ปริมาณ / i_quantity | eba_labelNumber2pR |  |  |
| i_price_per_unit | Double | (ไม่มีคอลัมน์) |  |  |  | i_ราคาต่อหน่วย / i_price_per_unit | eba_labelNumber2pR |  |  |
| i_amount | Double | (ไม่มีคอลัมน์) |  |  |  | i_มูลค่า / i_amount | eba_labelNumber2pR |  |  |
| i_discount_rate | Double | (ไม่มีคอลัมน์) |  |  |  | i_อัตราส่วนลด / i_discount_rate | eba_labelNumber2pR |  |  |
| i_discount_cash | Double | (ไม่มีคอลัมน์) |  |  |  | i_ส่วนลด(บาท) / i_discount_cash | eba_labelNumber2pR |  |  |
| i_discount_amount | Double | (ไม่มีคอลัมน์) |  |  |  | i_discount_amount / i_discount_amount | eba_labelNumber2pR |  |  |
| i_vat_rate | Double | (ไม่มีคอลัมน์) |  |  |  | i_vat_rate / i_vat_rate | eba_labelNumber2pR |  |  |
| i_witholdingtax_rate | Double | (ไม่มีคอลัมน์) |  |  |  | i_witholdingtax_rate / i_witholdingtax_rate | eba_labelNumber2pR |  |  |
| i_tolerantamount | Double | (ไม่มีคอลัมน์) |  |  |  | i_tolerantamount / i_tolerantamount | eba_labelNumber2pR |  |  |
| i_remark | String | (ไม่มีคอลัมน์) |  |  |  | i_remark / i_remark | labelText |  |  |
| m_customerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| m_customerCode | String | (ไม่มีคอลัมน์) |  |  |  | m_ลูกค้า / m_customer | labelText |  |  |
| m_customerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| m_payeeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| m_payeeCode | String | (ไม่มีคอลัมน์) |  |  |  | m_ชื่อที่ออกรายงานภาษี / m_payee | labelText |  |  |
| m_payeeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i_materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i_materialCode | String | (ไม่มีคอลัมน์) |  |  |  | i_รายการ / i_material | labelText |  |  |
| i_materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i_order_unitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i_order_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | i_หน่วยนับ / i_order_unit | labelText |  |  |
| i_order_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### PaymentItem — `dunningrundunningrunpaymentitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| refdetailorderno | String | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง / refdetailorderno | labelText |  |  |
| m_txno | String | (ไม่มีคอลัมน์) |  |  |  | m_เลขที่เอกสาร / m_txno | labelText |  |  |
| m_txtype | String | (ไม่มีคอลัมน์) |  |  |  | m_ประเภทเอกสาร / m_txtype | labelText |  |  |
| m_remark | String | (ไม่มีคอลัมน์) |  |  |  | m_หมายเหตุ / m_remark | labelText |  |  |
| m_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | m_เลขที่อ้างอิง / m_refdocno | labelText |  |  |
| m_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | m_วันที่อ้างอิง / m_refdocdate | labelDate |  |  |
| m_flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | m_ประเภทเอกสารอ้างอิง / m_flow_refdoctype | labelText |  |  |
| m_flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | m_เลขที่เอกสารอ้างอิง / m_flow_refdocno | labelText |  |  |
| m_flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | m_วันที่อ้างอิง / m_flow_refdocdate | labelDate |  |  |
| m_external_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | m_เลขที่เอกสารอ้างอิงภายนอก / m_external_refdocno | labelText |  |  |
| m_external_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | m_ประเภทเอกสารอ้างอิงภายนอก / m_external_refdoctype | labelText |  |  |
| m_external_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | m_วันที่เอกสารอ้างอิงภายนอก / m_external_refdocdate | labelDate |  |  |
| m_collection_day | Integer | (ไม่มีคอลัมน์) |  |  |  | m_จำนวนวัน / m_collection_day | eba_labelNumberR |  |  |
| i_flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | i_ประเภทเอกสารอ้างอิง / i_flow_refdoctype | labelText |  |  |
| i_flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | i_เลขที่เอกสารอ้างอิง / i_flow_refdocno | labelText |  |  |
| i_flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | i_วันที่อ้างอิง / i_flow_refdocdate | labelDate |  |  |
| i_refdetailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  | i_ลำดับที่อ้างอิง / i_refdetailorderno | eba_labelNumberR |  |  |
| i_quantity | Double | (ไม่มีคอลัมน์) |  |  |  | i_ปริมาณ / i_quantity | eba_labelNumber2pR |  |  |
| i_price_per_unit | Double | (ไม่มีคอลัมน์) |  |  |  | i_ราคาต่อหน่วย / i_price_per_unit | eba_labelNumber2pR |  |  |
| i_amount | Double | (ไม่มีคอลัมน์) |  |  |  | i_มูลค่า / i_amount | eba_labelNumber2pR |  |  |
| i_discount_rate | Double | (ไม่มีคอลัมน์) |  |  |  | i_อัตราส่วนลด / i_discount_rate | eba_labelNumber2pR |  |  |
| i_discount_cash | Double | (ไม่มีคอลัมน์) |  |  |  | i_ส่วนลด(บาท) / i_discount_cash | eba_labelNumber2pR |  |  |
| i_discount_amount | Double | (ไม่มีคอลัมน์) |  |  |  | i_discount_amount / i_discount_amount | eba_labelNumber2pR |  |  |
| i_vat_rate | Double | (ไม่มีคอลัมน์) |  |  |  | i_vat_rate / i_vat_rate | eba_labelNumber2pR |  |  |
| i_witholdingtax_rate | Double | (ไม่มีคอลัมน์) |  |  |  | i_witholdingtax_rate / i_witholdingtax_rate | eba_labelNumber2pR |  |  |
| i_tolerantamount | Double | (ไม่มีคอลัมน์) |  |  |  | i_tolerantamount / i_tolerantamount | eba_labelNumber2pR |  |  |
| i_remark | String | (ไม่มีคอลัมน์) |  |  |  | i_remark / i_remark | labelText |  |  |
| p_paymentmethod | String | (ไม่มีคอลัมน์) |  |  |  | p_วิธีการชำระเงิน / p_paymentmethod | select |  | opt: p_paymentmethod |
| p_cheque_lotno | String | (ไม่มีคอลัมน์) |  |  |  | p_เล่มที่เช็ค / p_cheque_lotno | labelText |  |  |
| p_paymedium_type | String | (ไม่มีคอลัมน์) |  |  |  | p_ประเภทเช็ค / p_paymedium_type | select |  | opt: p_paymedium_type |
| p_paymedium_code | String | (ไม่มีคอลัมน์) |  |  |  | p_เลขที่เช็ค / p_paymedium_code | labelText |  |  |
| p_paymedium_date | Date | (ไม่มีคอลัมน์) |  |  |  | p_วันที่เอกสาร / p_paymedium_date | labelDate |  |  |
| p_creditcardtype | String | (ไม่มีคอลัมน์) |  |  |  | p_ประเภทบัตรเครดิต / p_creditcardtype | select |  | opt: p_creditcardtype |
| p_creditcardno | String | (ไม่มีคอลัมน์) |  |  |  | p_หมายเลขบัตรเครดิต / p_creditcardno | labelText |  |  |
| p_payer_bankbranch | String | (ไม่มีคอลัมน์) |  |  |  | p_สาขาธนาคารผู้ชำระเงิน / p_payer_bankbranch | labelText |  |  |
| p_payer_bankbook_type | String | (ไม่มีคอลัมน์) |  |  |  | p_ประเภทบัญชีผู้ชำระเงิน / p_payer_bankbook_type | select |  | opt: p_payer_bankbook_type |
| p_payee_bankbook_type | String | (ไม่มีคอลัมน์) |  |  |  | p_ประเภทบัญชีผู้รับเงิน / p_payee_bankbook_type | select |  | opt: p_payee_bankbook_type |
| p_amount | Double | (ไม่มีคอลัมน์) |  |  |  | p_จำนวนเงิน / p_amount | eba_labelNumber2pR |  |  |
| p_cash_in | String | (ไม่มีคอลัมน์) |  |  |  | p_เงินสดรับ / p_cash_in | labelText |  |  |
| p_status | String | (ไม่มีคอลัมน์) |  |  |  | p_สถานะ / p_status | labelText |  |  |
| p_remark | String | (ไม่มีคอลัมน์) |  |  |  | p_หมายเหตุ / p_remark | labelText |  |  |
| p_receive_date | Date | (ไม่มีคอลัมน์) |  |  |  | p_receive_date / p_receive_date | labelDate |  |  |
| m_customerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| m_customerCode | String | (ไม่มีคอลัมน์) |  |  |  | m_ลูกค้า / m_customer | labelText |  |  |
| m_customerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| m_payeeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| m_payeeCode | String | (ไม่มีคอลัมน์) |  |  |  | m_ชื่อที่ออกรายงานภาษี / m_payee | labelText |  |  |
| m_payeeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i_materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i_materialCode | String | (ไม่มีคอลัมน์) |  |  |  | i_รายการ / i_material | labelText |  |  |
| i_materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i_order_unitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| i_order_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | i_หน่วยนับ / i_order_unit | labelText |  |  |
| i_order_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| p_payer_bankbookID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| p_payer_bankbookCode | String | (ไม่มีคอลัมน์) |  |  |  | p_เลขที่บัญชีธนาคารผู้ชำระเงิน / p_payer_bankbook | labelText |  |  |
| p_payer_bankbookName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| p_creditcardbankID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| p_creditcardbankCode | String | (ไม่มีคอลัมน์) |  |  |  | p_ธนาคารผู้ออกบัตร / p_creditcardbank | labelText |  |  |
| p_creditcardbankName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| p_payerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| p_payerCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้ชำระเงิน / p_payer | labelText |  |  |
| p_payerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| p_payer_bankID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| p_payer_bankCode | String | (ไม่มีคอลัมน์) |  |  |  | ธนาคารผู้ชำระเงิน / p_payer_bank | labelText |  |  |
| p_payer_bankName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| p_payeeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| p_payeeCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้รับเงิน / p_payee | labelText |  |  |
| p_payeeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| p_payee_bankID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| p_payee_bankCode | String | (ไม่มีคอลัมน์) |  |  |  | ธนาคารผู้รับเงิน / p_payee_bank | labelText |  |  |
| p_payee_bankName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| p_payee_bankbookID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| p_payee_bankbookCode | String | (ไม่มีคอลัมน์) |  |  |  | p_เลขที่บัญชีธนาคารผู้รับเงิน / p_payee_bankbook | labelText |  |  |
| p_payee_bankbookName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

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

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Dunningrun
  standard
    states
    task-list
  business-document name=Dunningrun type=Dunningrun version=1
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

### `WEB-INF/jsp/dunningrun/form/dunningrun/dunningrun/dunningrundunningrun_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  dunningrundunningrun A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/dunningrun/form/dunningrun/dunningrun/dunningrundunningrun_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/dunningrun/form/dunningrun/dunningrun/dunningrundunningrun_L.jrxml`

### `WEB-INF/jsp/dunningrun/form/dunningrun/dunningrun/dunningrundunningruninvoiceitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.dunningrunID  FROM  dunningrundunningruninvoiceitem A , businesspartnerbusinesspartner B, materialmaterial D, unitofmeasureunitofmeasure E, businesspartnerbusinesspartner C WHERE  A.I_MATERIALID = D.ID AND  A.M_PAYEEID = C.ID AND  A.M_CUSTOMERID = B.ID AND  A.I_ORDER_UNITID = E.ID AND DUNNINGRUNID=$P{masterid}
```

### `WEB-INF/jsp/dunningrun/form/dunningrun/dunningrun/dunningrundunningruninvoiceitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dunningrun/form/dunningrun/dunningrun/dunningrundunningruninvoiceitem_L.jrxml`

### `WEB-INF/jsp/dunningrun/form/dunningrun/dunningrun/dunningrundunningrunpaymentitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.dunningrunID  FROM  dunningrundunningrunpaymentitem A , businesspartnerbusinesspartner B, bankbank G, materialmaterial D, bankbookbankbook F, unitofmeasureunitofmeasure E, bankbank I, bankbank K, businesspartnerbusinesspartner H, businesspartnerbusinesspartner J, businesspartnerbusinesspartner C, bankbookbankbook L WHERE  A.P_PAYER_BANKID = I.ID AND  A.I_MATERIALID = D.ID AND  A.P_PAYEE_BANKID = K.ID AND  A.P_PAYER_BANKBOOKID = F.ID AND  A.P_PAYERID = H.ID AND  A.P_PAYEEID = J.ID AND  A.M_PAYEEID = C.ID AND  A.M_CUSTOMERID = B.ID AND  A.P_PAYEE_BANKBOOKID = L.ID AND  A.P_CREDITCARDBANKID = G.ID AND  A.I_ORDER_UNITID = E.ID AND DUNNINGRUNID=$P{masterid}
```

### `WEB-INF/jsp/dunningrun/form/dunningrun/dunningrun/dunningrundunningrunpaymentitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dunningrun/form/dunningrun/dunningrun/dunningrundunningrunpaymentitem_L.jrxml`

### `WEB-INF/jsp/dunningrun/report/dunningrun/dunningrun/dunningrundunningrun_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/dunningrun/form/dunningrun/dunningrun/dunningrundunningrun_L.jrxml`

### `WEB-INF/jsp/dunningrun/report/dunningrun/dunningrun/dunningrundunningrun_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/dunningrun/form/dunningrun/dunningrun/dunningrundunningrun_L.jrxml`

### `WEB-INF/jsp/dunningrun/report/dunningrun/dunningrun/dunningrundunningruninvoiceitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.DUNNINGRUNID  FROM  dunningrundunningruninvoiceitem A , businesspartnerbusinesspartner B, materialmaterial D, unitofmeasureunitofmeasure E, businesspartnerbusinesspartner C WHERE  A.I_MATERIALID = D.ID AND  A.M_PAYEEID = C.ID AND  A.M_CUSTOMERID = B.ID AND  A.I_ORDER_UNITID = E.ID AND DUNNINGRUNID=$P{masterid}
```

### `WEB-INF/jsp/dunningrun/report/dunningrun/dunningrun/dunningrundunningruninvoiceitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dunningrun/report/dunningrun/dunningrun/dunningrundunningruninvoiceitem_L.jrxml`

