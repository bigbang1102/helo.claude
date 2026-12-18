# Sop — SD-SOP / ใบประมาณการยอดขาย (SOP) 

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | SopFacade |
| โมดูล | SD |
| ตารางหลัก | `sopsop` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | SOP,Sop |
| ใช้ใน BP | API_SD_001_SOP, GEN_SD_005_SaleOperationPlan |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `sopsop` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| plan_delivery_date | Date | date | NO |  |  | วันที่ส่งสินค้า / plan_delivery_date | textDate |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / businesspartner_vatbranch | text |  |  |
| contact_addressbook_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / contact_addressbook_name | text |  |  |
| contact_position | String | varchar(64) | NO |  |  | ตำแหน่ง / contact_position | text |  |  |
| contact_addressbook_address | String | text | NO |  |  | ที่อยู่ผู้ติดต่อ / contact_addressbook_address | textarea |  |  |
| contact_addressbook_tel | String | varchar(64) | NO |  |  | เบอร์โทรผู้ติดต่อ / contact_addressbook_tel | text |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| extra_discount_value | String | varchar(64) | NO |  |  | ส่วนลดเพิ่มเติม (ระบุ) / extra_discount_value | text |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | labelNumber2pR |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดจากเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(250) | NO |  |  | จุดขาย / outlet | text |  |  |
| outletName | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businessentityCode | String | (ไม่มีคอลัมน์) |  |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน / currency | text |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | คู่ค้า / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | ข้อมูลลูกค้าตามใบกำกับภาษี / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE sopsop_UIL(TXNO
)

### MaterialItem — `sopsopmaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้า / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนส่วนลด / amount | textNumber2p |  |  |
| plan_delivery_date | Date | date | NO |  |  | วันที่ส่งสินค้า / plan_delivery_date | textDate |  |  |
| discount_value | String | varchar(64) | NO |  |  | ส่วนลด / discount_value | labelText |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลด / discount_amount | labelNumber2pR |  |  |
| extra_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดเพิ่มเติม / extra_discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิ / netamount_before_vat | textNumber2p |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินสุทธิหลังภาษีมูลค่าเพิ่ม / netamount_after_vat | textNumber2p |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| prevoius_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดจากเอกสารก่อนหน้า / prevoius_discount_amount | textNumber2p |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(64) | NO |  |  | จุดขาย / outlet | text |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |
| distributionchannelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| distributionchannelCode | String | varchar(64) | NO |  |  | ช่องทางจำหน่าย / distributionchannel | labelText |  |  |
| distributionchannelName | String | varchar(64) | NO |  |  |  |  |  |  |
| saleorganizationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorganizationCode | String | varchar(64) | NO |  |  | หน่วยการขาย / saleorganization | labelText |  |  |
| saleorganizationName | String | varchar(64) | NO |  |  |  |  |  |  |
| divisionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| divisionCode | String | varchar(64) | NO |  |  | แผนกการขาย / division | labelText |  |  |
| divisionName | String | varchar(64) | NO |  |  |  |  |  |  |
| salegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salegroupCode | String | varchar(64) | NO |  |  | กลุ่มการขาย / salegroup | labelText |  |  |
| salegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salepersonCode | String | varchar(64) | NO |  |  | พนักงานขาย / saleperson | labelText |  |  |
| salepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(64) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SOPID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SOPID
,DETAILORDERNO
) · UNIQUE SOP_UIL(SOPID
,DETAILORDERNO
)

### AttachItem — `sopsopattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SOPID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SOPID
,DETAILORDERNO
) · UNIQUE SOP_UIL(SOPID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Sopextra_discount_amount(){_setValue_From_Field('extra_discount_amount', _get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))));}

/*calculate*/function Sopamount(){_setValue_From_Field('amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Sopvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function Sopnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)));}

/*calculate*/function Sopnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_getValue_From_Field('vat_type')*1.0)<2)?((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)))*1.0):(((_get_Round_Number(((_get_Round_Number(_get_Summation_Field('amount','DeleteItemFormMaterialItem')))*1.0)-((_get_Round_Number(((_getValue_From_Field('extra_discount_value')).indexOf("%"))<0?(_getValue_From_Field('extra_discount_value')*1.0):(((_getValue_From_Field('extra_discount_value')).substr(0,(_getValue_From_Field('extra_discount_value')).indexOf("%"))*0.01)*_get_Summation_Field('amount','DeleteItemFormMaterialItem'))))*1.0)))*1.0)+((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0))));}

/*calculate*/function SopMaterialItemSopMaterialItemsalepersonName(){_setValue_From_Field('salepersonName', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0):(((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)+(_getValue_From_Field('vat_amount')*1.0))));}

/*calculate*/function SopMaterialItemSopMaterialItemsalepersonID(){_setValue_From_Field('salepersonID', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0):(((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)+(_getValue_From_Field('vat_amount')*1.0))));}

/*calculate*/function SopMaterialItemSopMaterialItemorder_unitName(){_setValue_From_Field('order_unitName', _get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:((((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%")<0)?((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?(((((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).substr(0,((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%")))*0.01)*((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)):(((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)*((((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).substr(0,((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%")))*1.0)/(100+(((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).substr(0,((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%"))*1.0)))))))*1.0)-(_getValue_From_Field('discount_amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)));}

/*calculate*/function SopMaterialItemSopMaterialItemvat_value(){_setValue_From_Field('vat_value', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')));}

/*calculate*/function SopMaterialItemSopMaterialItemorder_unitCode(){_setValue_From_Field('order_unitCode', _get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:((((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%")<0)?((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?(((((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).substr(0,((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%")))*0.01)*((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)):(((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)*((((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).substr(0,((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%")))*1.0)/(100+(((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).substr(0,((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%"))*1.0)))))))*1.0)-(_getValue_From_Field('discount_amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)));}

/*calculate*/function SopMaterialItemSopMaterialItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number((_getValue_From_Field('discount_value')).indexOf("%")<0?(_getValue_From_Field('discount_value')):(((_getValue_From_Field('discount_value')).substr(0,(_getValue_From_Field('discount_value')).indexOf("%"))*0.01)*(_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))));}

/*calculate*/function SopMaterialItemSopMaterialItemorder_unitID(){_setValue_From_Field('order_unitID', _get_Round_Number(((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:((((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%")<0)?((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?(((((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).substr(0,((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%")))*0.01)*((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)):(((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)*((((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).substr(0,((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%")))*1.0)/(100+(((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).substr(0,((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%"))*1.0)))))))*1.0)-(_getValue_From_Field('discount_amount')*1.0)-(_getValue_From_Field('extra_discount_amount')*1.0)));}

/*calculate*/function SopMaterialItemSopMaterialItemsalegroupID(){_setValue_From_Field('salegroupID', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*calculate*/function SopMaterialItemSopMaterialItemamount(){_setValue_From_Field('amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<1)?0:((((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%")<0)?((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))*1.0):(((getValueMAT('updateMaster', 'vat_type')*1.0)>1)?(((((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).substr(0,((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%")))*0.01)*((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)):(((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)*((((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).substr(0,((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%")))*1.0)/(100+(((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).substr(0,((_get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormMaterialItem')))).indexOf("%"))*1.0)))))));}

/*calculate*/function SopMaterialItemSopMaterialItemsalegroupName(){_setValue_From_Field('salegroupName', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*calculate*/function SopMaterialItemSopMaterialItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')));}

/*calculate*/function SopMaterialItemSopMaterialItemsalepersonCode(){_setValue_From_Field('salepersonCode', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')*1.0)<2)?((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0):(((_get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem')))*1.0)+(_getValue_From_Field('vat_amount')*1.0))));}

/*calculate*/function SopMaterialItemSopMaterialItemsalegroupCode(){_setValue_From_Field('salegroupCode', _get_Round_Number((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Sopamount(); }catch(Exception){}try {Sopextra_discount_amount(); }catch(Exception){}try {Sopnetamount_after_vat(); }catch(Exception){}try {Sopnetamount_before_vat(); }catch(Exception){}try {SopMaterialItemSopMaterialItemorder_unitCode(); }catch(Exception){}try {SopMaterialItemSopMaterialItemorder_unitID(); }catch(Exception){}try {SopMaterialItemSopMaterialItemamount(); }catch(Exception){}try {SopMaterialItemSopMaterialItemsalepersonCode(); }catch(Exception){}try {SopMaterialItemSopMaterialItemsalepersonID(); }catch(Exception){}try {SopMaterialItemSopMaterialItemsalepersonName(); }catch(Exception){}try {SopMaterialItemSopMaterialItemorder_unitName(); }catch(Exception){}try {SopMaterialItemSopMaterialItemsalegroupID(); }catch(Exception){}try {SopMaterialItemSopMaterialItemnetamount_before_vat(); }catch(Exception){}try {SopMaterialItemSopMaterialItemsalegroupCode(); }catch(Exception){}try {SopMaterialItemSopMaterialItemsalegroupName(); }catch(Exception){}try {SopMaterialItemSopMaterialItemvat_value(); }catch(Exception){}try {Sopvat_amount(); }catch(Exception){}try {SopMaterialItemSopMaterialItemnetamount_after_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_type'){Sopnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.quantity'){SopMaterialItemSopMaterialItemnetamount_after_vat();SopMaterialItemSopMaterialItemsalegroupID();SopMaterialItemSopMaterialItemsalegroupName();SopMaterialItemSopMaterialItemsalegroupCode();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Sopvat_amount();Sopnetamount_after_vat();SopMaterialItemSopMaterialItemsalepersonName();SopMaterialItemSopMaterialItemsalepersonID();SopMaterialItemSopMaterialItemorder_unitName();SopMaterialItemSopMaterialItemvat_value();SopMaterialItemSopMaterialItemorder_unitCode();SopMaterialItemSopMaterialItemorder_unitID();SopMaterialItemSopMaterialItemamount();SopMaterialItemSopMaterialItemsalepersonCode();Sopextra_discount_amount();Sopamount();Sopnetamount_before_vat();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){SopMaterialItemSopMaterialItemnetamount_after_vat();SopMaterialItemSopMaterialItemsalegroupID();SopMaterialItemSopMaterialItemsalegroupName();SopMaterialItemSopMaterialItemsalegroupCode();}if(field == 'DeleteItemFormMaterialItem.extra_discount_amount'){SopMaterialItemSopMaterialItemorder_unitName();SopMaterialItemSopMaterialItemorder_unitCode();SopMaterialItemSopMaterialItemorder_unitID();}if(field == 'DeleteItemFormMaterialItem.discount_amount'){SopMaterialItemSopMaterialItemorder_unitName();SopMaterialItemSopMaterialItemorder_unitCode();SopMaterialItemSopMaterialItemorder_unitID();}if(field == 'DeleteItemFormMaterialItem.discount_value'){SopMaterialItemSopMaterialItemnetamount_after_vat();}if(field == 'updateMaster.extra_discount_value'){Sopextra_discount_amount();Sopnetamount_before_vat();Sopnetamount_after_vat();} 
 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {SopMaterialItemSopMaterialItemsalegroupID(); }catch(Exception){}try {SopMaterialItemSopMaterialItemnetamount_before_vat(); }catch(Exception){}try {SopMaterialItemSopMaterialItemorder_unitCode(); }catch(Exception){}try {SopMaterialItemSopMaterialItemorder_unitID(); }catch(Exception){}try {SopMaterialItemSopMaterialItemsalegroupCode(); }catch(Exception){}try {SopMaterialItemSopMaterialItemamount(); }catch(Exception){}try {SopMaterialItemSopMaterialItemsalegroupName(); }catch(Exception){}try {SopMaterialItemSopMaterialItemsalepersonCode(); }catch(Exception){}try {SopMaterialItemSopMaterialItemvat_value(); }catch(Exception){}try {SopMaterialItemSopMaterialItemsalepersonID(); }catch(Exception){}try {SopMaterialItemSopMaterialItemnetamount_after_vat(); }catch(Exception){}try {SopMaterialItemSopMaterialItemsalepersonName(); }catch(Exception){}try {SopMaterialItemSopMaterialItemorder_unitName(); }catch(Exception){}}if(field == 'updateMaster.discount_amount'){SopMaterialItemSopMaterialItemorder_unitName();SopMaterialItemSopMaterialItemorder_unitCode();SopMaterialItemSopMaterialItemorder_unitID();}if(field == 'DeleteItemFormMaterialItem.vat_amount'){SopMaterialItemSopMaterialItemorder_unitName();SopMaterialItemSopMaterialItemvat_value();SopMaterialItemSopMaterialItemorder_unitCode();SopMaterialItemSopMaterialItemorder_unitID();SopMaterialItemSopMaterialItemamount();}if(field == 'updateMaster.discount_value'){SopMaterialItemSopMaterialItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){SopMaterialItemSopMaterialItemnetamount_after_vat();SopMaterialItemSopMaterialItemsalegroupID();SopMaterialItemSopMaterialItemsalegroupName();SopMaterialItemSopMaterialItemsalegroupCode();}if(field == 'updateMaster.price_per_unit'){SopMaterialItemSopMaterialItemnetamount_after_vat();SopMaterialItemSopMaterialItemsalegroupID();SopMaterialItemSopMaterialItemsalegroupName();SopMaterialItemSopMaterialItemsalegroupCode();}if(field == 'updateMaster.vat_amount'){SopMaterialItemSopMaterialItemsalepersonName();SopMaterialItemSopMaterialItemsalepersonID();SopMaterialItemSopMaterialItemsalepersonCode();}if(field == 'updateMaster.extra_discount_amount'){SopMaterialItemSopMaterialItemorder_unitName();SopMaterialItemSopMaterialItemorder_unitCode();SopMaterialItemSopMaterialItemorder_unitID();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){SopMaterialItemSopMaterialItemsalepersonName();SopMaterialItemSopMaterialItemsalepersonID();SopMaterialItemSopMaterialItemorder_unitName();SopMaterialItemSopMaterialItemorder_unitCode();SopMaterialItemSopMaterialItemorder_unitID();SopMaterialItemSopMaterialItemamount();SopMaterialItemSopMaterialItemnetamount_before_vat();SopMaterialItemSopMaterialItemsalepersonCode();} 
 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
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
business-documents type=Sop
  standard
    states
    task-list
  business-document name=Sop type=Sop version=1
    states
    validation enable=true end-date=unbound start-date=05/11/2015 suspend=false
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
  business-document name=SOP type=SOP version=1
    validation enable=true end-date=unbound start-date=05/11/2015 suspend=false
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
        attributes class-name=red.inf.sop.sop.SopMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=vat_value process-expression=7%
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.sop.sop.SopAttachItemModel name=AttachItem
    states
    hidden
      attribute-member data-type=red.inf.sop.sop.SopModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.sop.sop.SopMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.sop.sop.SopAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.sop.sop.SopModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=user_destination data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
```

