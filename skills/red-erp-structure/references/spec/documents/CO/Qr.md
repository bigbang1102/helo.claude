# Qr —  รายการนำฝาก (QR) / รายการนำฝาก (QR)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | QrFacade |
| โมดูล | CO |
| ตารางหลัก | `qrqr` (UAT ~34 แถว) |
| รุ่นย่อย (businessdocumentextend) | QR,Qr |
| ใช้ใน BP | CO_QR, GEN_CO_008_QR, Test_GL_AR |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `qrqr` (UAT ~34 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  | MUL | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / amount | textNumber2p |  |  |
| fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / fee_amount | textNumber2p |  |  |
| other_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าอื่นๆ / other_amount | textNumber2p |  |  |
| netamount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินสุทธิ / netamount | labelNumber2pR |  |  |
| internal_refdoctype | String | varchar(50) | YES |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(50) | YES |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(50) | YES |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(50) | YES |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | YES |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | รูปแบบการคิดภาษีมูลค่าเพิ่ม / vat_type | select |  | opt: vat_type |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(50) | NO |  |  | รหัสจุดขาย / outletCode | labelTextL |  |  |
| outletName | String | varchar(64) | NO |  |  | ชื่อจุดขาย / outletName | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | NO |  | MUL | รหัสสาขา / branchCode | labelTextL |  |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL |  |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| bankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankbookCode | String | varchar(50) | NO |  | MUL | รหัสบัญชีธนาคาร / bankbookCode | labelTextL |  |  |
| bankbookName | String | varchar(64) | NO |  |  | ชื่อบัญชีธนาคาร / bankbookName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp, `FLOW_REFDETAILORDERNO` decimal(10,0)

index: UNIQUE PRIMARY(id
) · qr_bankbookcode_idx(BANKBOOKCODE
) · qr_branchcode_idx(BRANCHCODE
) · qr_index_refdocno(REFDOCNO
) · qr_index_status(STATUS
) · qr_index_txdate(TXDATE
) · qr_index_txtype(TXTYPE
) · qr_refdocno_idx(REFDOCNO
) · UNIQUE qrqr_UIL(TXNO
)

### DepositItem — `qrqrdeposititem` (UAT ~36 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าหลังภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| parent_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง  / parent_refdetailorderno | eba_labelNumberR |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(50) | NO |  |  | ชำระโดย / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `QRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(QRID
,DETAILORDERNO
) · UNIQUE QR_UIL(QRID
,DETAILORDERNO
) · qrdeposititem_flow_refdocno_idx(FLOW_REFDOCNO
) · qrdeposititem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · qrdeposititem_flow_refdoctype_idx(FLOW_REFDOCTYPE
)

### FeeItem — `qrqrfeeitem` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าหลังภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `QRID` decimal(10,0), `AMOUNT` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(QRID
,DETAILORDERNO
) · UNIQUE QR_UIL(QRID
,DETAILORDERNO
)

### OtherItem — `qrqrotheritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_value | String | varchar(64) | NO |  |  | ภาษี / vat_value | labelText |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าภาษี / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าหลังภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(50) | NO |  |  | ชำระโดย / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `QRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(QRID
,DETAILORDERNO
) · UNIQUE QR_UIL(QRID
,DETAILORDERNO
)

### AdjustGLItem — `qrqradjustglitem` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber5pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber5pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `QRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(QRID
,DETAILORDERNO
) · UNIQUE QR_UIL(QRID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Qrnetamount(){_setValue_From_Field('netamount', (_getValue_From_Field('amount')*1.0)-(_getValue_From_Field('fee_amount')*1.0)-(_getValue_From_Field('other_amount')*1.0));}

/*calculate*/function QrDepositItemQrDepositItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)))*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))));}

/*calculate*/function QrDepositItemQrDepositItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', ((_get_Round_Number(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)))*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)))*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0));}

/*calculate*/function QrDepositItemQrDepositItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)))*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)));}

/*calculate*/function QrFeeItemQrFeeItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)))*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))));}

/*calculate*/function QrFeeItemQrFeeItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', ((_get_Round_Number(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)))*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)))*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0));}

/*calculate*/function QrFeeItemQrFeeItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)))*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)));}

/*calculate*/function QrOtherItemQrOtherItemvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)))*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))));}

/*calculate*/function QrOtherItemQrOtherItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', ((_get_Round_Number(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)))*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)))*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0));}

/*calculate*/function QrOtherItemQrOtherItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)))*1.0)-((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0))*1.0)+((_get_Round_Number(((getValueMAT('updateMaster', 'vat_type')=="0"))?0:(((_getValue_From_Field('vat_value')).indexOf("%")<0)?(_getValue_From_Field('vat_value')*1.0):(((((_get_Round_Number((_getValue_From_Field('netamount_before_vat')*1.0)+(_getValue_From_Field('vat_amount')*1.0)))*1.0)-(_getValue_From_Field('vat_amount')*1.0))*1.0)*(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%")))*0.01)))))*1.0)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {QrFeeItemQrFeeItemnetamount_after_vat(); }catch(Exception){}try {QrOtherItemQrOtherItemnetamount_after_vat(); }catch(Exception){}try {QrDepositItemQrDepositItemnetamount_after_vat(); }catch(Exception){}try {QrDepositItemQrDepositItemvat_amount(); }catch(Exception){}try {QrOtherItemQrOtherItemnetamount_before_vat(); }catch(Exception){}try {QrFeeItemQrFeeItemvat_amount(); }catch(Exception){}try {QrOtherItemQrOtherItemvat_amount(); }catch(Exception){}try {QrDepositItemQrDepositItemnetamount_before_vat(); }catch(Exception){}try {QrFeeItemQrFeeItemnetamount_before_vat(); }catch(Exception){}try {Qrnetamount(); }catch(Exception){}}if(field == 'updateMaster.fee_amount'){Qrnetamount();}if(field == 'updateMaster.amount'){Qrnetamount();}if(field == 'updateMaster.other_amount'){Qrnetamount();}if(field == 'DeleteItemFormFeeItem.vat_value'){QrFeeItemQrFeeItemvat_amount();QrFeeItemQrFeeItemnetamount_before_vat();QrFeeItemQrFeeItemnetamount_after_vat();}if(field == 'DeleteItemFormOtherItem.vat_value'){QrOtherItemQrOtherItemvat_amount();QrOtherItemQrOtherItemnetamount_before_vat();QrOtherItemQrOtherItemnetamount_after_vat();}if(field == 'DeleteItemFormDepositItem.vat_value'){QrDepositItemQrDepositItemvat_amount();QrDepositItemQrDepositItemnetamount_before_vat();QrDepositItemQrDepositItemnetamount_after_vat();} 
 
 try { flushAllField('DeleteItemFormOtherItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormFeeItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormFeeItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDepositItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormOtherItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormFeeItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormFeeItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDepositItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {QrDepositItemQrDepositItemnetamount_after_vat(); }catch(Exception){}try {QrDepositItemQrDepositItemvat_amount(); }catch(Exception){}try {QrDepositItemQrDepositItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_value'){QrDepositItemQrDepositItemvat_amount();QrDepositItemQrDepositItemnetamount_before_vat();QrDepositItemQrDepositItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {QrFeeItemQrFeeItemnetamount_after_vat(); }catch(Exception){}try {QrFeeItemQrFeeItemvat_amount(); }catch(Exception){}try {QrFeeItemQrFeeItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_value'){QrFeeItemQrFeeItemvat_amount();QrFeeItemQrFeeItemnetamount_before_vat();QrFeeItemQrFeeItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {QrOtherItemQrOtherItemnetamount_after_vat(); }catch(Exception){}try {QrOtherItemQrOtherItemnetamount_before_vat(); }catch(Exception){}try {QrOtherItemQrOtherItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_value'){QrOtherItemQrOtherItemvat_amount();QrOtherItemQrOtherItemnetamount_before_vat();QrOtherItemQrOtherItemnetamount_after_vat();} 
 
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
business-documents type=Qr
  standard
    states
    task-list
  business-document name=Qr type=Qr version=1
    states
    validation enable=true end-date=unbound start-date=04/12/2014 suspend=false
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
  business-document name=QR type=QR version=1
    validation enable=true end-date=unbound start-date=04/12/2014 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.qr.qr.QrModel
        attributes class-name=red.inf.qr.qr.QrDepositItemModel name=DepositItem
        attributes class-name=red.inf.qr.qr.QrFeeItemModel name=FeeItem
    init-attribute
      init-attribute-member businessdocument-from=ARM data-type=red.inf.qr.qr.QrModel documenttype-from=Armedium inittype=many2one item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "QR" , $M.{"movementtypeCode"})
        attribute data-from=mediumbankbookCode data-to=bankbookCode data-type=java.lang.String isGroup=false
        attribute data-from=mediumbankbookName data-to=bankbookName data-type=java.lang.String isGroup=false
        attributes data-from=itemReferenceDoc data-to=DepositItem data-type=red.inf.qr.qr.QrDepositItemModel
          attribute data-from=amount data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=amount data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdetailorderno data-to=parent_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=receivemethodCode data-to=receivemethodCode data-type=java.lang.String isGroup=false
          attribute data-from=receivemethodName data-to=receivemethodName data-type=java.lang.String isGroup=false
          attribute data-to=itemcategoryCode data-type=java.lang.String isGroup=false process-expression=IC_020
    init-attribute
      init-attribute-member data-type=red.inf.qr.qr.QrModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CO_INITIAL_QR
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CO_INITIAL_QR`, `GEN_SD_Create_QR_BY_DE`, `GEN_SD_Create_QR_From_PDE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

