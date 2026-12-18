# Giassets — as-GIAsset / ใบเบิกทรัพย์สิน (GIAsset)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GiassetsFacade |
| โมดูล | AS |
| ตารางหลัก | `giassetsgiassets` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | ASS,Giassets |
| ใช้ใน BP | AA_003_SaleAssets, GEN_AS_003, GEN_AS_003_giassets |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `giassetsgiassets` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  | MUL | เลขที่เอกสารอ้างอิง / DocumentrefDocNo | text |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง / DocumentrefDocDate | textDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | varchar(40) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / project | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | YES |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | labelTextL |  |  |
| external_refdocdate | Date | date | YES |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | labelDate |  |  |
| gi_date | Date | date | NO |  |  | วันที่ขาย / gi_date | textDate |  |  |
| businesspartner_name | String | varchar(64) | NO |  |  | ชื่อลูกค้า / businesspartner_name | text |  |  |
| businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / businesspartner_taxid | text |  |  |
| businesspartner_address | String | text | NO |  |  | ที่อยู่ลูกค้า / businesspartner_address | textarea |  |  |
| businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / businesspartner_city | text |  |  |
| businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / businesspartner_zipcode | text |  |  |
| businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / businesspartner_country | text |  |  |
| businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / businesspartner_tel | text |  |  |
| contact_addressbook_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| contact_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_address | textarea |  |  |
| contract_city | String | varchar(64) | NO |  |  | จังหวัด / contract_city | text |  |  |
| contract_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / contract_zipcode | text |  |  |
| contract_country | String | varchar(64) | NO |  |  | ประเทศ / contract_country | text |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อลูกค้า / vat_businesspartner_name | labelTextL |  |  |
| vat_businesspartner_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vat_businesspartner_taxid | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่ลูกค้า / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบภาษี / vat_type | select |  | opt: vat_type |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | eba_labelNumber2pR |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเพิ่มเติม (ระบุ) / extra_discount_value | text |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติม / extra_discount_amount | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่ม / netamount_before_vat | labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | YES | 0.00000 |  | มูลค่ารวมภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| coscenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| coscenterCode | String | varchar(50) | NO |  |  | coscenter / costcenter | text |  |  |
| coscenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | NO |  |  | รหัสสาขาที่ถือสินทรัพย์ / branchCode | labelTextL |  |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขาที่ถือสินทรัพย์ / branchName | labelTextL |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(50) | NO |  |  | ประเภทการเคลื่อนไหว / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| createbyCode | String | varchar(50) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL | Y |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL | Y |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(50) | NO |  |  | ผู้ถือครองสินทรัพย์ / employee | text |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(50) | NO |  |  | รหัสสกุลเงิน / currencyCode | labelTextL |  |  |
| currencyName | String | varchar(64) | NO |  |  | ชื่อสกุลเงิน / currencyName | labelTextL |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(50) | NO |  |  | ลูกค้า / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  |  | รหัสลูกค้า / vat_businesspartnerCode | labelTextL |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / vat_businesspartnerName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(50) | NO |  |  | รหัสหน่วยงาน / departmentCode | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อหน่วยงาน / departmentName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COSTCENTERID` decimal(10,0), `COSTCENTERCODE` varchar(50), `COSTCENTERNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · giassets_refdocno_idx(REFDOCNO
) · giassets_status_idx(STATUS
) · giassets_txdate_idx(TXDATE
) · giassets_txno_idx(TXNO
) · giassets_txtype_idx(TXTYPE
) · UNIQUE giassetsgiassets_UIL(TXNO
)

### AssetItem — `giassetsgiassetsassetitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| book_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปัจจุบัน / book_value | eba_labelNumber2pR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าที่ขาย / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price | eba_labelNumber2pR |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | eba_labelNumber2pR |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเพิ่มเติม / extra_discount_amount | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินก่อนภาษีมูลค่าเพิ่ม / netamount_before_vat | labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_rate | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่ารวมภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| status | String | varchar(30) | NO |  |  | สถานะ / status | labelTextL |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | varchar(40) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| flow_refdetailorderno | String | varchar(64) | NO |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | labelText |  |  |
| assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsCode | String | varchar(50) | NO |  |  | สินทรัพย์ / assets | labelText |  |  |
| assetsName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(50) | NO |  |  | สถานที่จัดเก็บ / storagelocation | labelText |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสอ้างอิงสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GIASSETSID` decimal(10,0), `LOSS_AMOUNT_BEFORE_VAT` decimal(21,5), `GAIN_AMOUNT_BEFORE_VAT` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GIASSETS_UIL(GIASSETSID
,DETAILORDERNO
) · UNIQUE PRIMARY(GIASSETSID
,DETAILORDERNO
)

### AttachItem — `giassetsgiassetsattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GIASSETSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GIASSETS_UIL(GIASSETSID
,DETAILORDERNO
) · UNIQUE PRIMARY(GIASSETSID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function GiassetsAssetItemGiassetsAssetItemamount(){_setValue_From_Field('amount', _get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)));}

/*calculate*/function GiassetsAssetItemGiassetsAssetItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))));}

/*calculate*/function GiassetsAssetItemGiassetsAssetItemdiscount_amount(){_setValue_From_Field('discount_amount', _get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function GiassetsAssetItemGiassetsAssetItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)));}

/*calculate*/function GiassetsAssetItemGiassetsAssetItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?((((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)*((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)):(((_get_Round_Number(((_get_Round_Number(((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))))*1.0)))*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*1.0)/(100+((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*1.0)))))))*1.0))));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {GiassetsAssetItemGiassetsAssetItemvat_amount(); }catch(Exception){}try {GiassetsAssetItemGiassetsAssetItemamount(); }catch(Exception){}try {GiassetsAssetItemGiassetsAssetItemdiscount_amount(); }catch(Exception){}try {GiassetsAssetItemGiassetsAssetItemnetamount_after_vat(); }catch(Exception){}try {GiassetsAssetItemGiassetsAssetItemnetamount_before_vat(); }catch(Exception){}try {Giassetsextra_discount_amount(); }catch(Exception){}try {Giassetsamount(); }catch(Exception){}try {Giassetsnetamount_before_vat(); }catch(Exception){}try {Giassetsvat_amount(); }catch(Exception){}try {Giassetsnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_type'){Giassetsnetamount_after_vat();}if(field == 'DeleteItemFormAssetItem.vat_value'){GiassetsAssetItemGiassetsAssetItemvat_amount();GiassetsAssetItemGiassetsAssetItemnetamount_after_vat();Giassetsvat_amount();Giassetsnetamount_after_vat();}if(field == 'DeleteItemFormAssetItem.discount_value'){GiassetsAssetItemGiassetsAssetItemamount();GiassetsAssetItemGiassetsAssetItemvat_amount();GiassetsAssetItemGiassetsAssetItemdiscount_amount();GiassetsAssetItemGiassetsAssetItemnetamount_before_vat();GiassetsAssetItemGiassetsAssetItemnetamount_after_vat();Giassetsextra_discount_amount();Giassetsamount();Giassetsnetamount_before_vat();Giassetsnetamount_after_vat();Giassetsvat_amount();}if(field == 'DeleteItemFormAssetItem.extra_discount_amount'){GiassetsAssetItemGiassetsAssetItemvat_amount();GiassetsAssetItemGiassetsAssetItemnetamount_before_vat();GiassetsAssetItemGiassetsAssetItemnetamount_after_vat();Giassetsvat_amount();Giassetsnetamount_after_vat();}if(field == 'DeleteItemFormAssetItem.quantity'){GiassetsAssetItemGiassetsAssetItemamount();GiassetsAssetItemGiassetsAssetItemvat_amount();GiassetsAssetItemGiassetsAssetItemdiscount_amount();GiassetsAssetItemGiassetsAssetItemnetamount_before_vat();GiassetsAssetItemGiassetsAssetItemnetamount_after_vat();Giassetsextra_discount_amount();Giassetsamount();Giassetsnetamount_before_vat();Giassetsnetamount_after_vat();Giassetsvat_amount();}if(field == 'updateMaster.extra_discount_value'){Giassetsextra_discount_amount();Giassetsnetamount_before_vat();Giassetsnetamount_after_vat();}if(field == 'DeleteItemFormAssetItem.price_per_unit'){GiassetsAssetItemGiassetsAssetItemamount();GiassetsAssetItemGiassetsAssetItemvat_amount();GiassetsAssetItemGiassetsAssetItemdiscount_amount();GiassetsAssetItemGiassetsAssetItemnetamount_before_vat();GiassetsAssetItemGiassetsAssetItemnetamount_after_vat();Giassetsextra_discount_amount();Giassetsamount();Giassetsnetamount_before_vat();Giassetsnetamount_after_vat();Giassetsvat_amount();} 
 
 try { flushAllField('DeleteItemFormAssetItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormAssetItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormAssetItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormAssetItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*calculate*/function Giassetsextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormAssetItem'))));}

/*calculate*/function Giassetsamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormAssetItem')));}

/*calculate*/function Giassetsvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormAssetItem')));}

/*calculate*/function Giassetsnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormAssetItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormAssetItem'))))*1.0)));}

/*calculate*/function Giassetsnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormAssetItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormAssetItem'))))*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormAssetItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormAssetItem'))))*1.0)))*1.0)+((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormAssetItem')))*1.0))));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {GiassetsAssetItemGiassetsAssetItemvat_amount(); }catch(Exception){}try {GiassetsAssetItemGiassetsAssetItemdiscount_amount(); }catch(Exception){}try {GiassetsAssetItemGiassetsAssetItemamount(); }catch(Exception){}try {GiassetsAssetItemGiassetsAssetItemnetamount_after_vat(); }catch(Exception){}try {GiassetsAssetItemGiassetsAssetItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.discount_value'){GiassetsAssetItemGiassetsAssetItemamount();GiassetsAssetItemGiassetsAssetItemvat_amount();GiassetsAssetItemGiassetsAssetItemdiscount_amount();GiassetsAssetItemGiassetsAssetItemnetamount_before_vat();GiassetsAssetItemGiassetsAssetItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){GiassetsAssetItemGiassetsAssetItemamount();GiassetsAssetItemGiassetsAssetItemvat_amount();GiassetsAssetItemGiassetsAssetItemdiscount_amount();GiassetsAssetItemGiassetsAssetItemnetamount_before_vat();GiassetsAssetItemGiassetsAssetItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){GiassetsAssetItemGiassetsAssetItemamount();GiassetsAssetItemGiassetsAssetItemvat_amount();GiassetsAssetItemGiassetsAssetItemdiscount_amount();GiassetsAssetItemGiassetsAssetItemnetamount_before_vat();GiassetsAssetItemGiassetsAssetItemnetamount_after_vat();}if(field == 'updateMaster.vat_value'){GiassetsAssetItemGiassetsAssetItemvat_amount();GiassetsAssetItemGiassetsAssetItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_amount'){GiassetsAssetItemGiassetsAssetItemvat_amount();GiassetsAssetItemGiassetsAssetItemnetamount_before_vat();GiassetsAssetItemGiassetsAssetItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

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
business-documents type=Giassets
  standard
    states
    task-list
  business-document name=Giassets type=Giassets version=1
    states
    validation enable=true end-date=unbound start-date=30/04/2012 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.giassets.giassets.GiassetsMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.giassets.giassets.GiassetsBoardCommentItemModel name=BoardCommentItem
          attribute data-type=java.lang.Integer name=status process-expression=1
  business-document name=ASS type=ASS version=1
    validation enable=true end-date=unbound start-date=30/04/2012 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.giassets.giassets.GiassetsMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.giassets.giassets.GiassetsBoardCommentItemModel name=BoardCommentItem
          attribute data-type=java.lang.Integer name=status process-expression=1
    states
    hidden
      attribute-member data-type=red.inf.giassets.giassets.GiassetsModel
        attributes class-name=red.inf.giassets.giassets.GiassetsAssetItemModel name=AssetItem
        attributes class-name=red.inf.giassets.giassets.GiassetsAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.giassets.giassets.GiassetsModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=vat_type data-type=java.lang.Integer default-value=2 isGroup=false
        attribute data-to=branchCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")
        attribute data-to=branchName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=departmentCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("departmentCode")
        attribute data-to=departmentName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("departmentName")
```

## lookup (lookupdocument) — การเติมค่าเมื่อเลือกข้อมูลอ้างอิง

### Giassets_Projectno.xml

```
lookup name=Giassets
  sent
    attribute-member data-type=red.inf.giassets.giassets.GiassetsModel
      attributes class-name=red.inf.giassets.giassets.GiassetsAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.giassets.giassets.GiassetsAssetItemModel fill-type=append name=AssetItem
  get
    attribute-member data-type=red.inf.giassets.giassets.GiassetsModel lookup=QUERYDATA("select txno from jobformjobform where status= 'active' ","")
      attribute data-type=java.lang.String name=projectno process-expression=$RESULT.{"txno"} value-type=formula
      attributes class-name=red.inf.giassets.giassets.GiassetsAttachItemModel fill-type=append name=AttachItem
      attributes class-name=red.inf.giassets.giassets.GiassetsAssetItemModel fill-type=append name=AssetItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`AA_P_001_Update_Assets_Sale`, `AA_P_001_Update_Assets_Sale_type2`, `AA_P_002_Create_GiAssets_By_AST`, `AA_P_002_Create_GiAssets_By_Outbounddelivery`, `AA_P_007_Update_Boardcomment_Item_Assets_Sale`, `AA_P_010_Update_User_Boardcomment_AssetsSale`, `AS_P_003_Update_Giassets`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassets_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOW_REFDOCTYPE, FLOW_REFDOCNO, FLOW_REFDOCDATE

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.FLOW_REFDOCTYPE,A.FLOW_REFDOCNO,A.FLOW_REFDOCDATE FROM  giassetsgiassets A , businesspartnerbusinesspartner B, businesspartnerbusinesspartner C WHERE  A.PAYEEID = C.ID AND  A.VENDORID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassets_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOW_REFDOCTYPE, FLOW_REFDOCNO, FLOW_REFDOCDATE
- query: เหมือน `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassets_L.jrxml`

### `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetschangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.giassetsID  FROM  giassetsgiassetschangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND GIASSETSID=$P{masterid}
```

### `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetschangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetschangestateitem_L.jrxml`

### `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetsmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.giassetsID  FROM  giassetsgiassetsmaterialitem A , materialmaterial C, assetsassets B WHERE  A.MATERIALID = C.ID AND  A.ASSETSID = B.ID AND GIASSETSID=$P{masterid}
```

### `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetsmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetsmaterialitem_L.jrxml`

### `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetsoutbouddeliveryitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.giassetsID  FROM  giassetsgiassetsoutbouddeliveryitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND GIASSETSID=$P{masterid}
```

### `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetsoutbouddeliveryitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetsoutbouddeliveryitem_L.jrxml`

### `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetsprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.giassetsID  FROM  giassetsgiassetsprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND GIASSETSID=$P{masterid}
```

### `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetsprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetsprintitem_L.jrxml`

### `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetstransportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.giassetsID  FROM  giassetsgiassetstransportitem A , transporttransport B WHERE  A.TRANSPORTID = B.ID AND GIASSETSID=$P{masterid}
```

### `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetstransportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassetstransportitem_L.jrxml`

### `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassets_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOW_REFDOCTYPE, FLOW_REFDOCNO, FLOW_REFDOCDATE
- query: เหมือน `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassets_L.jrxml`

### `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassets_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOW_REFDOCTYPE, FLOW_REFDOCNO, FLOW_REFDOCDATE
- query: เหมือน `WEB-INF/jsp/giassets/form/giassets/giassets/giassetsgiassets_L.jrxml`

### `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetschangestateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GIASSETSID  FROM  giassetsgiassetschangestateitem A , employeeemployee B WHERE  A.ACTION_BYID = B.ID AND GIASSETSID=$P{masterid}
```

### `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetschangestateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetschangestateitem_L.jrxml`

### `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetsmaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GIASSETSID  FROM  giassetsgiassetsmaterialitem A , materialmaterial C, assetsassets B WHERE  A.MATERIALID = C.ID AND  A.ASSETSID = B.ID AND GIASSETSID=$P{masterid}
```

### `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetsmaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetsmaterialitem_L.jrxml`

### `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetsoutbouddeliveryitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GIASSETSID  FROM  giassetsgiassetsoutbouddeliveryitem A , materialmaterial B, unitofmeasureunitofmeasure C WHERE  A.ORDER_UNITID = C.ID AND  A.MATERIALID = B.ID AND GIASSETSID=$P{masterid}
```

### `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetsoutbouddeliveryitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetsoutbouddeliveryitem_L.jrxml`

### `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetsprintitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GIASSETSID  FROM  giassetsgiassetsprintitem A , employeeemployee B WHERE  A.PRINT_BYID = B.ID AND GIASSETSID=$P{masterid}
```

### `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetsprintitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetsprintitem_L.jrxml`

### `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetstransportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GIASSETSID  FROM  giassetsgiassetstransportitem A , transporttransport B WHERE  A.TRANSPORTID = B.ID AND GIASSETSID=$P{masterid}
```

### `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetstransportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/giassets/report/giassets/giassets/giassetsgiassetstransportitem_L.jrxml`

