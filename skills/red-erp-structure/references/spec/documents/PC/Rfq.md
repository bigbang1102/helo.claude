# Rfq — rfq / rfq

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | RfqFacade |
| โมดูล | PC |
| ตารางหลัก | `rfqrfq` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `rfqrfq` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| autoclose | String | (ไม่มีคอลัมน์) |  |  |  | ปิดอัตโนมัติ / autoclose | select |  | opt: autoclose |
| incoterm | String | (ไม่มีคอลัมน์) |  |  |  | ข้อตกลงในการส่งสินค้า / delivery terms | text |  |  |
| invoice_receipt | String | (ไม่มีคอลัมน์) |  |  |  | รับพร้อมใบ Invoice / invoice_receipt | select |  | opt: invoice_receipt |
| keep_in_warehouse | String | (ไม่มีคอลัมน์) |  |  |  | รับของเข้าคลังหรือไม่ / keep_in_warehouse | select |  | opt: keep_in_warehouse |
| before_expire_reminder | String | (ไม่มีคอลัมน์) |  |  |  | แจ้งเตือนก่อนถึงวันสิ้นสุด / before_expire_reminder | select |  | opt: before_expire_reminder |
| day_before_remind | Integer | (ไม่มีคอลัมน์) |  |  |  | จำนวนวันแจ้งเตือนก่อนสิ้นสุด / day_before_remind | textNumber |  |  |
| after_expire_reminder | String | (ไม่มีคอลัมน์) |  |  |  | แจ้งเตือนหลังวันสิ้นสุด / after_expire_reminder | select |  | opt: after_expire_reminder |
| day_after_remind | Integer | (ไม่มีคอลัมน์) |  |  |  | จำนวนวันแจ้งเตือนหลังวันสิ้นสุด / day_after_remind | textNumber |  |  |
| value_reminder | String | (ไม่มีคอลัมน์) |  |  |  | แจ้งเตือนมูลค่า / value_reminder | select |  | opt: value_reminder |
| available_value_volume | Double | (ไม่มีคอลัมน์) |  |  |  | ระดับมูลค่าที่ต้องการแจ้งเตือน / available_value_volume | textNumber2p |  |  |
| flow_parentrefdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิงหลักภายใน / flow_parentrefdocno | text |  |  |
| flow_parentrefdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิงหลักภายใน / flow_parentrefdoctype | text |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิงภายใน / internal_refdocdate | textDate |  |  |
| external_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| external_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| vendor_name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อผู้ขาย / vendor_name | text |  |  |
| vendor_taxno | String | (ไม่มีคอลัมน์) |  |  |  | เลขประจำตัวผู้เสียภาษี / vendor_taxno | text |  |  |
| vendor_address | String | (ไม่มีคอลัมน์) |  |  |  | ที่อยู่ผู้ขาย / vendor_address | text |  |  |
| vendor_road | String | (ไม่มีคอลัมน์) |  |  |  | ถนน / vendor_road | text |  |  |
| vendor_subtistrict | String | (ไม่มีคอลัมน์) |  |  |  | แขวง / vendor_subtistrict | text |  |  |
| vendor_district | String | (ไม่มีคอลัมน์) |  |  |  | แขต / vendor_district | text |  |  |
| vendor_city | String | (ไม่มีคอลัมน์) |  |  |  | จังหวัด / vendor_city | text |  |  |
| vendor_zipcode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสไปรษณีย์ / vendor_zipcode | text |  |  |
| vendor_country | String | (ไม่มีคอลัมน์) |  |  |  | ประเทศ / vendor_country | text |  |  |
| contact_name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อผู้ติดต่อ / contact_name | text |  |  |
| contact_address | String | (ไม่มีคอลัมน์) |  |  |  | ที่อยู่ผู้ติดต่อ / contact_address | text |  |  |
| contract_road | String | (ไม่มีคอลัมน์) |  |  |  | ถนน / contract_road | text |  |  |
| contract_subtistrict | String | (ไม่มีคอลัมน์) |  |  |  | แขวง / contract_subtistrict | text |  |  |
| contract_district | String | (ไม่มีคอลัมน์) |  |  |  | เขต / contract_district | text |  |  |
| contract_city | String | (ไม่มีคอลัมน์) |  |  |  | จังหวัด / contract_city | text |  |  |
| contract_zipcode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสไปรษณีย์ / contract_zipcode | text |  |  |
| contract_country | String | (ไม่มีคอลัมน์) |  |  |  | ประเทศ / contract_country | text |  |  |
| payee_name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อผู้รับเงิน / payee_name | text |  |  |
| payee_taxno | String | (ไม่มีคอลัมน์) |  |  |  | เลขประจำตัวผู้เสียภาษี / payee_taxno | text |  |  |
| payee_address | String | (ไม่มีคอลัมน์) |  |  |  | ที่อยู่ผู้ชำระเงิน / payee_address | text |  |  |
| payee_road | String | (ไม่มีคอลัมน์) |  |  |  | ถนน / payee_road | text |  |  |
| payee_subtistrict | String | (ไม่มีคอลัมน์) |  |  |  | แขวง / payee_subtistrict | text |  |  |
| payee_district | String | (ไม่มีคอลัมน์) |  |  |  | แขต / payee_district | text |  |  |
| payee_city | String | (ไม่มีคอลัมน์) |  |  |  | จังหวัด / payee_city | text |  |  |
| payee_zipcode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสไปรษณีย์ / payee_zipcode | text |  |  |
| payee_country | String | (ไม่มีคอลัมน์) |  |  |  | ประเทศ / payee_country | text |  |  |
| collection_type | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| collection_day | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| collection_remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหตุ / collection_remark | text |  |  |
| amount | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่า / amount | eba_labelNumber2pR |  |  |
| exchangerate | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราแลกเปลี่ยน / exchangerate | eba_labelNumber2pR |  |  |
| fixrate | String | (ไม่มีคอลัมน์) |  |  |  | Fix อัตราแลกเปลี่ยน / fixrate | select |  | opt: fixrate |
| after_exchange_amount | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่า (สกุลเงินหลัก) / after_exchange_amount | eba_labelNumber2pR |  |  |
| discount_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด (บาท) / discount_amount | eba_labelNumber2pR |  |  |
| after_exchange_discount | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด (มูลค่าตามสกุลเงินหลัก) / after_exchange_discount | eba_labelNumber2pR |  |  |
| extra_discount_rate | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลดเพิ่มเติม (%) / extra_discount_rate | textNumber2p |  |  |
| extra_discount_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลดเพิ่มเติม (บาท) / extra_discount_amount | textNumber2p |  |  |
| after_exchange_extra_discount | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลดเพิ่มเติม (มูลค่าตามสกุลเงินหลัก) / after_exchange_extra_discount | textNumber2p |  |  |
| netamount_before_vat | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าสุทธิก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| after_exchange_netamount_before_vat | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าสุทธิก่อนภาษี (มูลค่าตามสกุลเงินหลัก) / after_exchange_netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ภาษีมูลค่าเพิ่ม / vat_amount | eba_labelNumber2pR |  |  |
| after_exchange_vat_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ภาษีมูลค่าเพิ่ม (มูลค่าตามสกุลเงินหลัก) / after_exchange_vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าสุทธิหลังภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| after_exchange_netamount_after_vat | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าสุทธิหลังภาษี (มูลค่าตามสกุลเงินหลัก) / after_exchange_netamount_after_vat | eba_labelNumber2pR |  |  |
| over_tolerance_amount | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนที่ยอมให้สูงกว่าได้ (มูลค่า) / over_tolerance_amount | eba_labelNumber2pR |  |  |
| under_tolerance_amount | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนที่ยอมให้ต่ำกว่าได้ (มูลค่า) / under_tolerance_amount | eba_labelNumber2pR |  |  |
| warehouseID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| warehouseCode | String | (ไม่มีคอลัมน์) |  |  |  | คลังสินค้า / warehouse | text |  |  |
| warehouseName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| purchasegroupID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| purchasegroupCode | String | (ไม่มีคอลัมน์) |  |  |  | กลุ่มการซื้อ / purchasegroup | labelText |  |  |
| purchasegroupName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| purchase_personID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| purchase_personCode | String | (ไม่มีคอลัมน์) |  |  |  | พนักงานซื้อ / purchase_person | text |  |  |
| purchase_personName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyCode | String | (ไม่มีคอลัมน์) |  |  |  | สกุลเงิน / currency | labelText |  |  |
| currencyName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| vendorID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| vendorCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้ขาย / vendor | text |  |  |
| vendorName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| payeeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| payeeCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้รับเงิน / payee | text |  |  |
| payeeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REFTYPE` varchar(50), `REFID` decimal(10,0), `NEW_TXNO` varchar(64), `PRESENT_TO` varchar(64), `PC_SPECIAL` varchar(64), `VALUE_AMOUNT` decimal(21,5), `ATTACH_DATA1` varchar(64), `DOWNLOADATTACH_DATA1` varchar(64), `ATTACH_DATA2` varchar(64), `DOWNLOADATTACH_DATA2` varchar(64), `ATTACH_DATA3` varchar(64), `DOWNLOADATTACH_DATA3` varchar(64), `ATTACH_DATA4` varchar(64), `DOWNLOADATTACH_DATA4` varchar(64), `ATTACH_DATA5` varchar(64), `DOWNLOADATTACH_DATA5` varchar(64), `DEPARTMENTID` decimal(10,0), `EMPLOYEEID` decimal(10,0), `MARKETLISTID` decimal(10,0), `REMOVESTATUS` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE rfqrfq_UIL(TXNO
)

### MaterialItem — `rfqrfqmaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | YES | 0.00000 |  | ปริมาณสินค้าที่สั่ง / quantity | eba_labelNumber2pR |  |  |
| free_item | String | (ไม่มีคอลัมน์) |  |  |  | สินค้าของแถม / free_item | select |  | opt: free_item |
| info_record | String | (ไม่มีคอลัมน์) |  |  |  | บันทึก info record / info_record | select |  | opt: info_record |
| barcode | String | (ไม่มีคอลัมน์) |  |  |  | BarCode / barcode | labelText |  |  |
| serialno | String | (ไม่มีคอลัมน์) |  |  |  | Serial No. / serialno | labelText |  |  |
| weight | Double | (ไม่มีคอลัมน์) |  |  |  | น้ำหนักรวม / weight | eba_labelNumber2pR |  |  |
| handling_quantity | Double | (ไม่มีคอลัมน์) |  |  |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price | eba_labelNumber2pR |  |  |
| amount | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่า / amount | eba_labelNumber2pR |  |  |
| exchangerate | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราแลกเปลี่ยน / exchangerate | eba_labelNumber2pR |  |  |
| fixrate | String | (ไม่มีคอลัมน์) |  |  |  | Fix อัตราแลกเปลี่ยน / fixrate | select |  | opt: fixrate |
| after_exchange_amount | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่า (สกุลเงินหลัก) / after_exchange_amount | eba_labelNumber2pR |  |  |
| discount_rate | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด (%) / discount_rate | eba_labelNumber2pR |  |  |
| discount_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด (บาท) / discount_amount | eba_labelNumber2pR |  |  |
| after_exchange_discount | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด (มูลค่าตามสกุลเงินหลัก) / after_exchange_discount | eba_labelNumber2pR |  |  |
| discount_unit | Double | (ไม่มีคอลัมน์) |  |  |  | ส่วนลด (จำนวน) / discount_unit | eba_labelNumber2pR |  |  |
| discount_value | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าส่วนลดรวม / discount_value | eba_labelNumber2pR |  |  |
| after_exchange_discount_value | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าส่วนลดรวม (มูลค่าตามสกุลเงินหลัก) / after_exchange_discount_value | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าสุทธิก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| after_exchange_netamount_before_vat | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าสุทธิก่อนภาษี (มูลค่าตามสกุลเงินหลัก) / after_exchange_netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_rate | Double | (ไม่มีคอลัมน์) |  |  |  | ภาษีมูลค่าเพิ่ม (%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ภาษีมูลค่าเพิ่ม / vat_amount | eba_labelNumber2pR |  |  |
| after_exchange_vat_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ภาษีมูลค่าเพิ่ม (มูลค่าตามสกุลเงินหลัก) / after_exchange_vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าสุทธิหลังภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| after_exchange_netamount_after_vat | Double | (ไม่มีคอลัมน์) |  |  |  | มูลค่าสุทธิหลังภาษี (มูลค่าตามสกุลเงินหลัก) / after_exchange_netamount_after_vat | eba_labelNumber2pR |  |  |
| over_tolerance | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนที่ยอมให้สูงกว่าได้ (จำนวน) / over_tolerance | eba_labelNumber2pR |  |  |
| over_tolerance_percentage | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนที่ยอมให้สูงกว่าได้ (%) / over_tolerance_percentage | eba_labelNumber2pR |  |  |
| over_tolerance_amount | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนที่ยอมให้สูงกว่าได้ (มูลค่า) / over_tolerance_amount | eba_labelNumber2pR |  |  |
| under_tolerance | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนที่ยอมให้ต่ำกว่าได้ (จำนวน) / under_tolerance | eba_labelNumber2pR |  |  |
| under_tolerance_percentage | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนที่ยอมให้ต่ำกว่าได้ (%) / under_tolerance_percentage | eba_labelNumber2pR |  |  |
| under_tolerance_amount | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนที่ยอมให้ต่ำกว่าได้ (มูลค่า) / under_tolerance_amount | eba_labelNumber2pR |  |  |
| receive_unlimit | String | (ไม่มีคอลัมน์) |  |  |  | สามารถรับของเกินไม่จำกัดได้ / receive_unlimit | select |  | opt: receive_unlimit |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับสั่งซื้อ / order_unit | labelText |  |  |
| order_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialtypeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialtypeCode | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทสินค้า / materialtype | labelText |  |  |
| materialtypeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| purchaseorgranizationID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| purchaseorgranizationCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยงานซื้อ / purchaseorgranization | labelText |  |  |
| purchaseorgranizationName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| purchansedivisionID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| purchansedivisionCode | String | (ไม่มีคอลัมน์) |  |  |  | แผนกซื้อ / purchansedivision | labelText |  |  |
| purchansedivisionName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| purchasegroupID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| purchasegroupCode | String | (ไม่มีคอลัมน์) |  |  |  | กลุ่มการซื้อ / purchasegroup | labelText |  |  |
| purchasegroupName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| requisition_departmentID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| requisition_departmentCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยงานที่ร้องขอ / requisition_department | labelText |  |  |
| requisition_departmentName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| requisitionerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| requisitionerCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้สั่งรายการ / requisitioner | labelText |  |  |
| requisitionerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| batchprofileID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| batchprofileCode | String | (ไม่มีคอลัมน์) |  |  |  | Batch Profile / batchprofile | labelText |  |  |
| batchprofileName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| serialprofileID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| serialprofileCode | String | (ไม่มีคอลัมน์) |  |  |  | Serial No. Profile / serialprofile | labelText |  |  |
| serialprofileName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| weight_unitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| weight_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยน้ำหนัก / weight_unit | labelText |  |  |
| weight_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| handling_unitID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| handling_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| unitofmeasureID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| unitofmeasureCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับ / unitofmeasure | labelText |  |  |
| unitofmeasureName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyCode | String | (ไม่มีคอลัมน์) |  |  |  | สกุลเงิน / currency | labelText |  |  |
| currencyName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RFQID` decimal(10,0), `REQUIRE_DATE` date, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RFQID
,DETAILORDERNO
) · UNIQUE RFQ_UIL(RFQID
,DETAILORDERNO
)

### ChangeStateItem — `rfqrfqchangestateitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / refdoctype | labelText |  |  |
| refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| change_date | Date | date | NO |  |  | วันที่ทำรายการ / action date | labelDate |  |  |
| change_time | Time | time | NO |  |  | เวลาที่ทำรายการ / action time | eba_textTimeHMS |  |  |
| change_status | String | varchar(64) | NO |  |  | ผลการทำรายการ / outcome | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| action_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| action_byCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้ทำรายการ / action_by | labelText |  |  |
| action_byName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RFQID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RFQID
,DETAILORDERNO
) · UNIQUE RFQ_UIL(RFQID
,DETAILORDERNO
)

### PrintItem — `rfqrfqprintitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| copy_number | Integer | decimal(10,0) | NO | 0 |  | ครั้งที่พิมพ์ / copy_number | eba_labelNumberR |  |  |
| printing_date | Date | date | NO |  |  | วันที่พิมพ์ / printing_date | labelDate |  |  |
| printing_time | Time | time | NO |  |  | เวลาพิมพ์ / printing_time | eba_textTimeHMS |  |  |
| print_status | String | varchar(64) | NO |  |  | สถานะการพิมพ์ / print_status | labelText |  |  |
| print_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| print_byCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้พิมพ์ / print_by | labelText |  |  |
| print_byName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RFQID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RFQID
,DETAILORDERNO
) · UNIQUE RFQ_UIL(RFQID
,DETAILORDERNO
)

### CollectionItem — `rfqrfqcollectionitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| instalment | Integer | decimal(10,0) | NO | 0 |  | งวดที่ / instalment | eba_labelNumberR |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนดชำระ / duedate | labelDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| colletion_category | String | varchar(64) | NO |  |  | ประเภทเงินที่เรียกเก็บ / collection category | select |  | opt: colletion_category |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | eba_labelNumber2pR |  |  |
| after_exchange_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า (สกุลเงินหลัก) / after_exchange_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RFQID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RFQID
,DETAILORDERNO
) · UNIQUE RFQ_UIL(RFQID
,DETAILORDERNO
)

### HistoryItem — `rfqrfqhistoryitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / refdoctype | labelText |  |  |
| refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| reserve_value | Double | decimal(21,5) | NO | 0.00000 |  | ยอดจองมูลค่า / reserve_value | eba_labelNumber2pR |  |  |
| used_value | Double | decimal(21,5) | NO | 0.00000 |  | ยอดใช้งานมูลค่า / used_value | eba_labelNumber2pR |  |  |
| available_value | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงเหลือมูลค่า / available_value | eba_labelNumber2pR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่สั่ง / quantity | eba_labelNumber2pR |  |  |
| reserve_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณการจอง / reserve_quantity | eba_labelNumber2pR |  |  |
| remain_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าค้างรับ / remain_quantity | eba_labelNumber2pR |  |  |
| actual_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณที่รับสินค้าจริง / actual_quantity | eba_labelNumber2pR |  |  |
| return_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่ส่งคืน / return_quantity | eba_labelNumber2pR |  |  |
| balance_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าคงเหลือในคลัง / balance_quantity | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RFQID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RFQID
,DETAILORDERNO
) · UNIQUE RFQ_UIL(RFQID
,DETAILORDERNO
)

### SubContractGRItem — `rfqrfqsubcontractgritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่สั่ง / quantity | eba_labelNumber2pR |  |  |
| remain_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าค้างรับ / remain_quantity | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| unitofmeasureID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| unitofmeasureCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับ / unitofmeasure | labelText |  |  |
| unitofmeasureName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RFQID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RFQID
,DETAILORDERNO
) · UNIQUE RFQ_UIL(RFQID
,DETAILORDERNO
)

### SubContractGIItem — `rfqrfqsubcontractgiitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่สั่ง / quantity | eba_labelNumber2pR |  |  |
| remain_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าค้างรับ / remain_quantity | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| unitofmeasureID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| unitofmeasureCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับ / unitofmeasure | labelText |  |  |
| unitofmeasureName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RFQID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RFQID
,DETAILORDERNO
) · UNIQUE RFQ_UIL(RFQID
,DETAILORDERNO
)

### ShippingItem — `rfqrfqshippingitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่สั่ง / quantity | eba_labelNumber2pR |  |  |
| shipping_date | Date | date | NO |  |  | วันที่ส่งสินค้า / shipping_date | labelDate |  |  |
| delivery_place | String | varchar(64) | NO |  |  | สถานที่ส่งสินค้า / delivery_place | labelText |  |  |
| road | String | varchar(64) | NO |  |  | ถนน / road | labelText |  |  |
| subtistrict | String | varchar(64) | NO |  |  | แขวง / subtistrict | labelText |  |  |
| district | String | varchar(64) | NO |  |  | แขต / district | labelText |  |  |
| city | String | varchar(64) | NO |  |  | จังหวัด / city | labelText |  |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | labelText |  |  |
| country | String | varchar(64) | NO |  |  | ประเทศ / country | labelText |  |  |
| delivery_status | Date | date | NO |  |  | สถานะการรับสินค้า / delivery_status | labelDate |  |  |
| remain_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าค้างรับ / remain_quantity | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| base_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| base_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับฐาน / base_unit | labelText |  |  |
| base_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| consigneeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| consigneeCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้รับสินค้า / consignee | labelText |  |  |
| consigneeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RFQID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RFQID
,DETAILORDERNO
) · UNIQUE RFQ_UIL(RFQID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function RfqMaterialItemRfqMaterialItemdiscount_value(){_setValue_From_Field('discount_value', ((_getValue_From_Field('price')*1.0)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('discount_rate')*1.0)*0.01)+((_getValue_From_Field('discount_unit')*1.0)*(_getValue_From_Field('price')*1.0)));}

function RfqMaterialItemRfqMaterialItemamount(){_setValue_From_Field('amount', (_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0));}

function RfqMaterialItemRfqMaterialItemafter_exchange_netamount_before_vat(){_setValue_From_Field('after_exchange_netamount_before_vat', (((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0))-(((_getValue_From_Field('price')*1.0)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('discount_rate')*1.0)*0.01)+((_getValue_From_Field('discount_unit')*1.0)*(_getValue_From_Field('price')*1.0))))*(_getValue_From_Field('exchangerate')*1.0));}

function RfqMaterialItemRfqMaterialItemvat_amount(){_setValue_From_Field('vat_amount', (((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0))-(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0)*(_getValue_From_Field('discount_rate')*0.01))+((_getValue_From_Field('price')*1.0)*(_getValue_From_Field('discount_unit')*1.0))))*(_getValue_From_Field('vat_rate')*0.01));}

function RfqMaterialItemRfqMaterialItemafter_exchange_discount(){_setValue_From_Field('after_exchange_discount', (_getValue_From_Field('price')*1.0)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('discount_rate')*1.0)*0.01*(_getValue_From_Field('exchangerate')*1.0));}

function RfqMaterialItemRfqMaterialItemafter_exchange_discount_value(){_setValue_From_Field('after_exchange_discount_value', (((_getValue_From_Field('price')*1.0)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('discount_rate')*1.0)*0.01)+((_getValue_From_Field('discount_unit')*1.0)*(_getValue_From_Field('price')*1.0)))*(_getValue_From_Field('exchangerate')*1.0));}

function RfqMaterialItemRfqMaterialItemdiscount_amount(){_setValue_From_Field('discount_amount', (_getValue_From_Field('price')*1.0)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('discount_rate')*1.0)*0.01);}

function RfqMaterialItemRfqMaterialItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', ((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0))-(((_getValue_From_Field('price')*1.0)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('discount_rate')*1.0)*0.01)+((_getValue_From_Field('discount_unit')*1.0)*(_getValue_From_Field('price')*1.0))));}

function RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat(){_setValue_From_Field('after_exchange_netamount_after_vat', ((((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0))-(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0)*(_getValue_From_Field('discount_rate')*0.01))+((_getValue_From_Field('price')*1.0)*(_getValue_From_Field('discount_unit')*1.0))))+((((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0))-(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0)*(_getValue_From_Field('discount_rate')*0.01))+((_getValue_From_Field('price')*1.0)*(_getValue_From_Field('discount_unit')*1.0))))*(_getValue_From_Field('vat_rate')*0.01)))*(_getValue_From_Field('exchangerate')*1.0));}

function RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount(){_setValue_From_Field('after_exchange_vat_amount', (((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0))-(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0)*(_getValue_From_Field('discount_rate')*0.01))+((_getValue_From_Field('price')*1.0)*(_getValue_From_Field('discount_unit')*1.0))))*(_getValue_From_Field('vat_rate')*0.01)*(_getValue_From_Field('exchangerate')*1.0));}

function RfqMaterialItemRfqMaterialItemafter_exchange_amount(){_setValue_From_Field('after_exchange_amount', (_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0)*(_getValue_From_Field('exchangerate')*1.0));}

function RfqMaterialItemRfqMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', (((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0))-(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0)*(_getValue_From_Field('discount_rate')*0.01))+((_getValue_From_Field('price')*1.0)*(_getValue_From_Field('discount_unit')*1.0))))+((((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0))-(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0)*(_getValue_From_Field('discount_rate')*0.01))+((_getValue_From_Field('price')*1.0)*(_getValue_From_Field('discount_unit')*1.0))))*(_getValue_From_Field('vat_rate')*0.01)));}

function recal(field) {if(field=='all'){try {RfqMaterialItemRfqMaterialItemnetamount_after_vat(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemafter_exchange_discount_value(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemafter_exchange_discount(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemamount(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemdiscount_value(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemafter_exchange_amount(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemvat_amount(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemnetamount_before_vat(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemafter_exchange_netamount_before_vat(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemdiscount_amount(); }catch(Exception){}try {Rfqafter_exchange_discount(); }catch(Exception){}try {Rfqafter_exchange_vat_amount(); }catch(Exception){}try {Rfqafter_exchange_amount(); }catch(Exception){}try {Rfqafter_exchange_extra_discount(); }catch(Exception){}try {Rfqdiscount_amount(); }catch(Exception){}try {Rfqamount(); }catch(Exception){}try {Rfqextra_discount_amount(); }catch(Exception){}try {Rfqvat_amount(); }catch(Exception){}try {Rfqafter_exchange_netamount_before_vat(); }catch(Exception){}try {Rfqnetamount_before_vat(); }catch(Exception){}try {Rfqnetamount_after_vat(); }catch(Exception){}try {Rfqafter_exchange_netamount_after_vat(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.quantity'){RfqMaterialItemRfqMaterialItemdiscount_value();RfqMaterialItemRfqMaterialItemamount();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_before_vat();RfqMaterialItemRfqMaterialItemvat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_discount();RfqMaterialItemRfqMaterialItemafter_exchange_discount_value();RfqMaterialItemRfqMaterialItemdiscount_amount();RfqMaterialItemRfqMaterialItemnetamount_before_vat();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat();RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_amount();RfqMaterialItemRfqMaterialItemnetamount_after_vat();Rfqafter_exchange_vat_amount();Rfqamount();Rfqafter_exchange_netamount_before_vat();Rfqnetamount_before_vat();Rfqdiscount_amount();Rfqafter_exchange_discount();Rfqafter_exchange_amount();Rfqafter_exchange_netamount_after_vat();Rfqnetamount_after_vat();Rfqvat_amount();Rfqextra_discount_amount();Rfqafter_exchange_extra_discount();}if(field == 'DeleteItemFormMaterialItem.exchangerate'){RfqMaterialItemRfqMaterialItemafter_exchange_netamount_before_vat();RfqMaterialItemRfqMaterialItemafter_exchange_discount();RfqMaterialItemRfqMaterialItemafter_exchange_discount_value();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat();RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_amount();Rfqafter_exchange_vat_amount();Rfqafter_exchange_discount();Rfqafter_exchange_amount();Rfqafter_exchange_netamount_after_vat();}if(field == 'updateMaster.exchangerate'){Rfqafter_exchange_extra_discount();Rfqafter_exchange_netamount_before_vat();Rfqafter_exchange_netamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.discount_rate'){RfqMaterialItemRfqMaterialItemdiscount_value();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_before_vat();RfqMaterialItemRfqMaterialItemvat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_discount();RfqMaterialItemRfqMaterialItemafter_exchange_discount_value();RfqMaterialItemRfqMaterialItemdiscount_amount();RfqMaterialItemRfqMaterialItemnetamount_before_vat();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat();RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount();RfqMaterialItemRfqMaterialItemnetamount_after_vat();Rfqafter_exchange_vat_amount();Rfqafter_exchange_netamount_before_vat();Rfqdiscount_amount();Rfqnetamount_before_vat();Rfqafter_exchange_discount();Rfqafter_exchange_netamount_after_vat();Rfqnetamount_after_vat();Rfqvat_amount();Rfqextra_discount_amount();Rfqafter_exchange_extra_discount();}if(field == 'updateMaster.extra_discount_rate'){Rfqextra_discount_amount();Rfqafter_exchange_extra_discount();Rfqafter_exchange_netamount_before_vat();Rfqnetamount_before_vat();Rfqafter_exchange_netamount_after_vat();Rfqnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.price'){RfqMaterialItemRfqMaterialItemdiscount_value();RfqMaterialItemRfqMaterialItemamount();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_before_vat();RfqMaterialItemRfqMaterialItemvat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_discount();RfqMaterialItemRfqMaterialItemafter_exchange_discount_value();RfqMaterialItemRfqMaterialItemdiscount_amount();RfqMaterialItemRfqMaterialItemnetamount_before_vat();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat();RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_amount();RfqMaterialItemRfqMaterialItemnetamount_after_vat();Rfqafter_exchange_vat_amount();Rfqamount();Rfqafter_exchange_netamount_before_vat();Rfqnetamount_before_vat();Rfqdiscount_amount();Rfqafter_exchange_discount();Rfqafter_exchange_amount();Rfqafter_exchange_netamount_after_vat();Rfqnetamount_after_vat();Rfqvat_amount();Rfqextra_discount_amount();Rfqafter_exchange_extra_discount();}if(field == 'DeleteItemFormMaterialItem.vat_rate'){RfqMaterialItemRfqMaterialItemvat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat();RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount();RfqMaterialItemRfqMaterialItemnetamount_after_vat();Rfqafter_exchange_vat_amount();Rfqafter_exchange_netamount_after_vat();Rfqnetamount_after_vat();Rfqvat_amount();}if(field == 'DeleteItemFormMaterialItem.discount_unit'){RfqMaterialItemRfqMaterialItemdiscount_value();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_before_vat();RfqMaterialItemRfqMaterialItemvat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_discount_value();RfqMaterialItemRfqMaterialItemnetamount_before_vat();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat();RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount();RfqMaterialItemRfqMaterialItemnetamount_after_vat();Rfqafter_exchange_vat_amount();Rfqafter_exchange_netamount_before_vat();Rfqdiscount_amount();Rfqnetamount_before_vat();Rfqafter_exchange_discount();Rfqafter_exchange_netamount_after_vat();Rfqnetamount_after_vat();Rfqvat_amount();Rfqextra_discount_amount();Rfqafter_exchange_extra_discount();} 
 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function Rfqextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')*(_getValue_From_Field('extra_discount_rate')*0.01));}

function Rfqamount(){_setValue_From_Field('amount', _get_Summation_Field('amount','DeleteItemFormMaterialItem'));}

function Rfqafter_exchange_extra_discount(){_setValue_From_Field('after_exchange_extra_discount', _get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')*(_getValue_From_Field('extra_discount_rate')*0.01)*(_getValue_From_Field('exchangerate')*1.0));}

function Rfqafter_exchange_netamount_before_vat(){_setValue_From_Field('after_exchange_netamount_before_vat', (_get_Summation_Field('amount','DeleteItemFormMaterialItem')-_get_Summation_Field('discount_value','DeleteItemFormMaterialItem')-(_get_Summation_Field('amount','DeleteItemFormMaterialItem')*(_getValue_From_Field('extra_discount_rate')*0.01)))*(_getValue_From_Field('exchangerate')*1.0));}

function Rfqvat_amount(){_setValue_From_Field('vat_amount', _get_Summation_Field('vat_amount','DeleteItemFormMaterialItem'));}

function Rfqafter_exchange_discount(){_setValue_From_Field('after_exchange_discount', _get_Summation_Field('after_exchange_discount_value','DeleteItemFormMaterialItem'));}

function Rfqdiscount_amount(){_setValue_From_Field('discount_amount', _get_Summation_Field('discount_value','DeleteItemFormMaterialItem'));}

function Rfqnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Summation_Field('amount','DeleteItemFormMaterialItem')-_get_Summation_Field('discount_value','DeleteItemFormMaterialItem')-(_get_Summation_Field('amount','DeleteItemFormMaterialItem')*(_getValue_From_Field('extra_discount_rate')*0.01)));}

function Rfqafter_exchange_netamount_after_vat(){_setValue_From_Field('after_exchange_netamount_after_vat', _get_Summation_Field('after_exchange_netamount_after_vat','DeleteItemFormMaterialItem')-((_getValue_From_Field('extra_discount_amount')*1.0)*(_getValue_From_Field('exchangerate')*1.0)));}

function Rfqafter_exchange_vat_amount(){_setValue_From_Field('after_exchange_vat_amount', _get_Summation_Field('after_exchange_vat_amount','DeleteItemFormMaterialItem'));}

function Rfqafter_exchange_amount(){_setValue_From_Field('after_exchange_amount', _get_Summation_Field('after_exchange_amount','DeleteItemFormMaterialItem'));}

function Rfqnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem')-(_getValue_From_Field('extra_discount_amount')*1.0));}

function recal(field) {if(field=='all'){try {RfqMaterialItemRfqMaterialItemdiscount_value(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemnetamount_after_vat(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemafter_exchange_discount_value(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemafter_exchange_amount(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemafter_exchange_discount(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemvat_amount(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemnetamount_before_vat(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemafter_exchange_netamount_before_vat(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemamount(); }catch(Exception){}try {RfqMaterialItemRfqMaterialItemdiscount_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){RfqMaterialItemRfqMaterialItemvat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat();RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount();RfqMaterialItemRfqMaterialItemnetamount_after_vat();}if(field == 'updateMaster.price'){RfqMaterialItemRfqMaterialItemdiscount_value();RfqMaterialItemRfqMaterialItemamount();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_before_vat();RfqMaterialItemRfqMaterialItemvat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_discount();RfqMaterialItemRfqMaterialItemafter_exchange_discount_value();RfqMaterialItemRfqMaterialItemdiscount_amount();RfqMaterialItemRfqMaterialItemnetamount_before_vat();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat();RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_amount();RfqMaterialItemRfqMaterialItemnetamount_after_vat();}if(field == 'updateMaster.discount_rate'){RfqMaterialItemRfqMaterialItemdiscount_value();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_before_vat();RfqMaterialItemRfqMaterialItemvat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_discount();RfqMaterialItemRfqMaterialItemafter_exchange_discount_value();RfqMaterialItemRfqMaterialItemdiscount_amount();RfqMaterialItemRfqMaterialItemnetamount_before_vat();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat();RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount();RfqMaterialItemRfqMaterialItemnetamount_after_vat();}if(field == 'updateMaster.exchangerate'){RfqMaterialItemRfqMaterialItemafter_exchange_netamount_before_vat();RfqMaterialItemRfqMaterialItemafter_exchange_discount();RfqMaterialItemRfqMaterialItemafter_exchange_discount_value();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat();RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_amount();}if(field == 'updateMaster.quantity'){RfqMaterialItemRfqMaterialItemdiscount_value();RfqMaterialItemRfqMaterialItemamount();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_before_vat();RfqMaterialItemRfqMaterialItemvat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_discount();RfqMaterialItemRfqMaterialItemafter_exchange_discount_value();RfqMaterialItemRfqMaterialItemdiscount_amount();RfqMaterialItemRfqMaterialItemnetamount_before_vat();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat();RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_amount();RfqMaterialItemRfqMaterialItemnetamount_after_vat();}if(field == 'updateMaster.discount_unit'){RfqMaterialItemRfqMaterialItemdiscount_value();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_before_vat();RfqMaterialItemRfqMaterialItemvat_amount();RfqMaterialItemRfqMaterialItemafter_exchange_discount_value();RfqMaterialItemRfqMaterialItemnetamount_before_vat();RfqMaterialItemRfqMaterialItemafter_exchange_netamount_after_vat();RfqMaterialItemRfqMaterialItemafter_exchange_vat_amount();RfqMaterialItemRfqMaterialItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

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
business-documents type=Rfq
  standard
    states
    task-list
  business-document name=Rfq type=Rfq version=1
    states
    validation enable=true end-date=unbound start-date=17/03/2009 suspend=false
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
    init-attribute
      init-attribute-member businessdocument-from=Pr data-type=red.inf.rfq.rfq.RfqModel documenttype-from=Pr inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rfq.rfq.RfqMaterialItemModel
    init-attribute
      init-attribute-member businessdocument-from=Prerfq data-type=red.inf.rfq.rfq.RfqModel documenttype-from=Prerfq inittype=one2many item-from=Master
        attribute data-from=flow_refdocno data-to=flow_parentrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=flow_parentrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=MaterialItem data-to=MaterialItem data-type=red.inf.rfq.rfq.RfqMaterialItemModel
```

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfq_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  rfqrfq A , employeeemployee C, businesspartnerbusinesspartner E, purchansegrouppurchansegroup B, warehousewarehouse D, currencycurrency G, businesspartnerbusinesspartner F WHERE  A.WAREHOUSEID = D.ID AND  A.PAYEEID = F.ID AND  A.PURCHASE_PERSONID = C.ID AND  A.PURCHASEGROUPID = B.ID AND  A.CURRENCYID = G.ID AND  A.VENDORID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfq_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfq_L.jrxml`

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqchangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rfqID  FROM  rfqrfqchangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqchangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqchangestateitem_L.jrxml`

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqcollectionitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rfqID  FROM  rfqrfqcollectionitem A  WHERE RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqcollectionitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqcollectionitem_L.jrxml`

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqhistoryitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rfqID  FROM  rfqrfqhistoryitem A  WHERE RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqhistoryitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqhistoryitem_L.jrxml`

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rfqID  FROM  rfqrfqmaterialitem A , employeeemployee I, purchansegrouppurchansegroup G, purchansedivisionpurchansedivision F, batchprofilebatchprofile J, purchaseorgranizationpurchaseorgranization E, materialmaterial B, currencycurrency O, unitofmeasureunitofmeasure C, materialtypematerialtype D, departmentdepartment H, serialprofileserialprofile K, unitofmeasureunitofmeasure L, unitofmeasureunitofmeasure M, unitofmeasureunitofmeasure N WHERE  A.MATERIALTYPEID = D.ID AND  A.CURRENCYID = O.ID AND  A.SERIALPROFILEID = K.ID AND  A.REQUISITION_DEPARTMENTID = H.ID AND  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND  A.WEIGHT_UNITID = L.ID AND  A.PURCHASEGROUPID = G.ID AND  A.REQUISITIONERID = I.ID AND  A.HANDLING_UNITID = M.ID AND  A.PURCHANSEDIVISIONID = F.ID AND  A.BATCHPROFILEID = J.ID AND  A.UNITOFMEASUREID = N.ID AND  A.PURCHASEORGRANIZATIONID = E.ID AND RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqmaterialitem_L.jrxml`

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rfqID  FROM  rfqrfqprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqprintitem_L.jrxml`

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqshippingitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rfqID  FROM  rfqrfqshippingitem A , businesspartnerbusinesspartner D, materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.CONSIGNEEID = D.ID AND  A.BASE_UNITID = C.ID AND  A.MATERIALID = B.ID AND RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqshippingitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqshippingitem_L.jrxml`

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqsubcontractgiitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rfqID  FROM  rfqrfqsubcontractgiitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqsubcontractgiitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqsubcontractgiitem_L.jrxml`

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqsubcontractgritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.rfqID  FROM  rfqrfqsubcontractgritem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqsubcontractgritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfqsubcontractgritem_L.jrxml`

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfq_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfq_L.jrxml`

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfq_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/rfq/form/rfq/rfq/rfqrfq_L.jrxml`

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqchangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RFQID  FROM  rfqrfqchangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqchangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqchangestateitem_L.jrxml`

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqcollectionitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RFQID  FROM  rfqrfqcollectionitem A  WHERE RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqcollectionitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqcollectionitem_L.jrxml`

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqhistoryitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RFQID  FROM  rfqrfqhistoryitem A  WHERE RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqhistoryitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqhistoryitem_L.jrxml`

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RFQID  FROM  rfqrfqprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqprintitem_L.jrxml`

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqshippingitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RFQID  FROM  rfqrfqshippingitem A , businesspartnerbusinesspartner D, materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.CONSIGNEEID = D.ID AND  A.BASE_UNITID = C.ID AND  A.MATERIALID = B.ID AND RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqshippingitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqshippingitem_L.jrxml`

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqsubcontractgiitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RFQID  FROM  rfqrfqsubcontractgiitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqsubcontractgiitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqsubcontractgiitem_L.jrxml`

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqsubcontractgritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.RFQID  FROM  rfqrfqsubcontractgritem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.UNITOFMEASUREID = C.ID AND  A.MATERIALID = B.ID AND RFQID=$P{masterid}
```

### `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqsubcontractgritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/rfq/report/rfq/rfq/rfqrfqsubcontractgritem_L.jrxml`

