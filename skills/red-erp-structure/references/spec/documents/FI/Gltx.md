# Gltx — ac-Gltx / ใบบันทึกรายการลงบัญชี (GLTX)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GltxFacade |
| โมดูล | FI |
| ตารางหลัก | `gltxgltx` (UAT ~151 แถว) |
| รุ่นย่อย (businessdocumentextend) | GL,GL_DRAFT,Gltx,Gltx_Manual,Gltx_ManualN,Gltx_N,JV,QGL |
| ใช้ใน BP | API_CREATE_GL, CO_QP, CO_QR, GEN_AC_005, GEN_MM_009_PeriodEnd, GL_DRAFT, QUICK_AC_001_GLTX, Special_Create_GLC_GLP, Test_GL, Test_GL_AP, Test_GL_AR, Test_GL_AR2 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `gltxgltx` (UAT ~151 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(25) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(30) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(35) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | text | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| vat_businesspartner_name | String | varchar(64) | NO |  |  | ชื่อผู้ขาย / vat_businesspartner_name | text |  |  |
| postingtype | String | varchar(10) | NO |  | MUL | ประเภทการลงบัญชี / postingtype | select |  | opt: postingtype |
| period | Integer | decimal(10,0) | NO | 0 | MUL | Period / period | textNumber | Y |  |
| fiscalyears | Integer | decimal(10,0) | NO | 0 | MUL | ปีภาษี / fiscalyears | textNumber | Y |  |
| exchange_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchange_rate | labelNumber2pR |  |  |
| post_remark | String | varchar(64) | NO |  | MUL | คำอธิบายรายการลงบัญชี / post_remark | labelTextL |  |  |
| projectno | String | varchar(50) | NO |  |  | ProjectNo / projectno | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text | Y |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text | Y |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| totaldr | Double | decimal(21,5) | NO | 0.00000 |  | Total Dr. / totaldr | labelNumber2pR |  |  |
| totalcr | Double | decimal(21,5) | NO | 0.00000 |  | Total Cr. / totalcr | labelNumber2pR |  |  |
| totaldr_specialledger | Double | decimal(21,5) | NO | 0.00000 |  | Total Dr. (Special Ledger) / totaldr_specialledger | labelNumber2pR |  |  |
| totalcr_specialledger | Double | decimal(21,5) | NO | 0.00000 |  | Total Cr. (Special Ledger) / totalcr_specialledger | labelNumber2pR |  |  |
| totaldr_costcenter | Double | decimal(21,5) | NO | 0.00000 |  | Total Dr. (Cost Center) / totaldr_costcenter | labelNumber2pR |  |  |
| totalcr_costcenter | Double | decimal(21,5) | NO | 0.00000 |  | Total Cr. (Cost Center) / totalcr_costcenter | labelNumber2pR |  |  |
| totaldr_profitcenter | Double | decimal(21,5) | NO | 0.00000 |  | Total Dr. (Profit Center) / totaldr_profitcenter | labelNumber2pR |  |  |
| totalcr_profitcenter | Double | decimal(21,5) | NO | 0.00000 |  | Total Cr. (Profit Center) / totalcr_profitcenter | labelNumber2pR |  |  |
| role_owner | String | varchar(35) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_owner | String | varchar(35) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| role_destination | String | varchar(35) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| user_destination | String | varchar(35) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(30) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(30) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(40) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| claim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืน / claim_vat | textNumber2p |  |  |
| unclaim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อไม่ขอคืน / unclaim_vat | textNumber2p |  |  |
| prohibit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืนไม่ได้ / prohibit_vat | textNumber2p |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีหักณ.ที่จ่าย / witholdingtax_amount | textNumber2p |  |  |
| stx_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีขาย / stx_vat | textNumber2p |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(50) | NO |  |  | รหัสจุดขาย / outletCode | labelTextL |  |  |
| outletName | String | varchar(64) | NO |  |  | ชื่อจุดขาย / outletName | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(50) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| flow_movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| flow_movementtypeCode | String | varchar(50) | NO |  |  | ประเภทรายการต้นทาง / flow_movementtype | text |  |  |
| flow_movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  | MUL | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| journalID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| journalCode | String | varchar(50) | NO |  | MUL | สมุดรายวัน / journal | text |  |  |
| journalName | String | varchar(64) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| currencyCode | String | varchar(64) | NO |  |  | รหัสสกุลเงิน / currencyCode | labelTextL | Y |  |
| currencyName | String | varchar(64) | NO |  |  | ชื่อสกุลเงิน / currencyName | labelTextL | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  |  | คู่ค้า / vat_businesspartner | text | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| flow_document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| flow_document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อยต้นทาง / flow_document_category | text |  |  |
| flow_document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(50) | NO |  |  | รหัสแผนก / departmentCode | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / departmentName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(20), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(25), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `DUEDATE` date, `CREDIT_TERM` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · gltx_flow_refdocno_idx(FLOW_REFDOCNO
) · gltx_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · gltx_index_createbyname(CREATEBYNAME
) · gltx_index_flowrefdocno(FLOW_REFDOCNO
) · gltx_index_status(STATUS
) · gltx_index_txdate(TXDATE
) · gltx_index_txtype(TXTYPE
) · gltx_journalcode_idx(JOURNALCODE
) · gltx_postingtype_idx(POSTINGTYPE
) · UNIQUE gltxgltx_UIL(TXNO
) · idx_gltx_txdate_flow_txno(TXDATE
,FLOW_REFDOCNO
,TXNO
) · outbounddelivery_FISCALYEARS_idx(FISCALYEARS
) · outbounddelivery_FLOW_REFDOCTYPE_idx(FLOW_REFDOCTYPE
) · outbounddelivery_PERIOD_idx(PERIOD
) · outbounddelivery_POST_REMARK_idx(POST_REMARK
) · outbounddelivery_REMOVESTATUS_idx(REMOVESTATUS
)

### GLAccountItem — `gltxgltxglaccountitem` (UAT ~328 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText | Y |  |
| doc_dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr ตามเอกสาร / doc_dramount | eba_labelNumber2pR | Y |  |
| doc_cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr ตามเอกสาร / doc_cramount | eba_labelNumber2pR | Y |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(50) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
) · gltxglaccountitem_gltxid_idx(GLTXID
)

### MaterialItem — `gltxgltxmaterialitem` (UAT ~380 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | eba_labelNumber2pR |  |  |
| doc_dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr ตามเอกสาร / doc_dramount | eba_labelNumber2pR | Y |  |
| doc_cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr ตามเอกสาร / doc_cramount | eba_labelNumber2pR | Y |  |
| doc_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าตามเอกสาร / doc_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | labelText |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| auto_confirm | Integer | decimal(10,0) | NO | 0 |  | ยืนยันอัตโนมัติ / auto_confirm | select |  | opt: auto_confirm |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR | Y |  |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text | Y |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text | Y |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(50) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| gltypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| gltypeCode | String | varchar(64) | NO |  |  | ประเภทรายการบัญชี / gltype | labelText |  |  |
| gltypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(50) | NO |  |  | รหัสจุดขาย / outletCode | labelTextL |  |  |
| outletName | String | varchar(64) | NO |  |  | ชื่อจุดขาย / outletName | labelTextL |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(50) | NO |  |  | รหัสแผนก / departmentCode | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / departmentName | labelTextL |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(50) | NO |  |  | คู่ค้า / vat_businesspartner | text | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / materialgroup | labelText |  |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| bankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankbookCode | String | varchar(50) | NO |  |  | เลขที่บัญชีธนาคาร / bankbook | labelText |  |  |
| bankbookName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `PAYMENTMETHODID` decimal(10,0), `RECEIVEMETHODID` decimal(10,0), `RECEIVEMETHODNAME` varchar(64), `PAYMENTMETHODNAME` varchar(64), `PAYMENTMETHODCODE` varchar(50), `RECEIVEMETHODCODE` varchar(50)

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
) · gltxgltxmaterialitem_gltxid_idx(GLTXID
) · gltxmaterialitem_materialid_idx(MATERIALID
)

### InvoiceItem — `gltxgltxinvoiceitem` (UAT ~9 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate | Y |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText |  |  |
| business_name | String | text | NO |  |  | ชื่อผู้ขาย / business_name | textarea | Y |  |
| taxinvoice_vendor_vatbranch | String | varchar(64) | NO |  |  | สาขาผู้ขาย / taxinvoice_vendor_vatbranch | labelText |  |  |
| taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / taxid | labelText | Y |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่ารวมภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| claim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืน / claim_vat | textNumber2p |  |  |
| unclaim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อไม่ขอคืน / unclaim_vat | textNumber2p |  |  |
| prohibit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืนไม่ได้ / prohibit_vat | textNumber2p |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| vat_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่นภาษี / vat_year | eba_labelNumberR |  |  |
| vat_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่นภาษี / vat_month | eba_labelNumberR |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระแล้ว / pay_amount | eba_labelNumber2pR |  |  |
| pay_status | String | varchar(64) | NO |  |  | สถานะการชำระเงิน / pay_status | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| internal_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text | Y |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| taxinvoice_vendorCode | String | varchar(50) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText | Y |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  | Y |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(50) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| customer_vatbranchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customer_vatbranchCode | String | varchar(64) | NO |  |  | สาขาผู้ซือตามใบกำกับภาษี / customer_vatbranch | labelText | Y |  |
| customer_vatbranchName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | รหัสแผนก / departmentCode | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / departmentName | labelTextL |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
)

### PaymentItem — `gltxgltxpaymentitem` (UAT ~22 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(50) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / วันที่ถอนเงิน / paymedium_date | labelDate |  |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / medium_amount | eba_labelNumber2pR |  |  |
| refno1 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง1 / refno1 | labelText |  |  |
| refno2 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง2 / refno2 | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payeeCode | String | varchar(50) | NO |  |  | สั่งจ่ายในนาม / payee | labelText |  |  |
| payeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(50) | NO |  |  | รับชำระโดย / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(50) | NO |  |  | ชำระโดย / paymentmethod | labelText |  |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| cheque_booknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cheque_booknoCode | String | varchar(50) | NO |  |  | เล่มที่เช็ค / cheque_bookno | labelText |  |  |
| cheque_booknoName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `CHEQUE_LOTNO` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
)

### WitholdingTaxItem — `gltxgltxwitholdingtaxitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxform | String | varchar(64) | NO |  |  | แบบยื่นรายการภาษี / taxform | select | Y | opt: taxform |
| witholdingtax_book_no | String | varchar(64) | NO |  |  | เล่มที่ / witholdingtax_book_no | labelText | Y |  |
| witholdingtax_no | String | varchar(64) | NO |  |  | เลขที่ / witholdingtax_no | labelText |  |  |
| witholdingtax_date | Date | date | NO |  |  | วันที่ออกหนังสือรับรอง / witholdingtax_date | labelDate |  |  |
| name_title | String | varchar(64) | NO |  |  | คำนำหน้าชื่อ / name_title | select | Y | opt: name_title |
| business_name | String | text | NO |  |  | ชื่อผู้ขาย / business_name | textarea | Y |  |
| vat_businesspartner_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_businesspartner_vatbranch | labelText |  |  |
| taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / taxid | labelText | Y |  |
| address | String | text | NO |  |  | ที่อยู่ / address | textarea |  |  |
| pay_amount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินที่จะคำนวณภาษี / pay_amount_before_vat | eba_labelNumber2pR |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระแล้ว / pay_amount | eba_labelNumber2pR |  |  |
| witholdingtax_rate | String | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีที่หัก / witholdingtax_rate | labelText |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีหักณ.ที่จ่าย / witholdingtax_amount | textNumber2p |  |  |
| witholdingtax_condition | String | varchar(64) | NO |  |  | เงื่อนไขการหัก / witholdingtax_condition | select |  | opt: witholdingtax_condition |
| witholdingtax_extra | Double | decimal(21,5) | NO | 0.00000 |  | เงินเพิ่ม(ถ้ามี) / witholdingtax_extra | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| vat_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่นภาษี / vat_year | eba_labelNumberR |  |  |
| vat_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่นภาษี / vat_month | eba_labelNumberR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vat_rate | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| account_number | String | varchar(64) | NO |  |  | เลขที่บัญชีเงินฝาก / account_number | labelText | Y |  |
| exchange_number | String | varchar(64) | NO |  |  | เลขที่แลกเปลี่ยนเงินตรา / exchange_number | labelText |  |  |
| witholdingtax_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| witholdingtax_vendorCode | String | varchar(50) | NO |  |  | รหัสเจ้าหนี้/ผู้ถูกหัก / witholdingtax_vendor | labelText | Y |  |
| witholdingtax_vendorName | String | varchar(64) | NO |  |  |  |  | Y |  |
| taxtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxtypeCode | String | varchar(64) | NO |  |  | หมวดภาษีหักณ ที่จ่าย / taxtype | labelText |  |  |
| taxtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtaxID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtaxCode | String | varchar(50) | NO |  |  | ประเภทเงินได้ทีจ่าย / witholdingtax | labelText |  |  |
| witholdingtaxName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtax_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_departmentCode | String | varchar(64) | NO |  |  | แผนก / witholdingtax_department | labelText |  |  |
| witholdingtax_departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| customer_vatbranchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customer_vatbranchCode | String | varchar(64) | NO |  |  | สาขาผู้ซือตามใบกำกับภาษี / customer_vatbranch | labelText | Y |  |
| customer_vatbranchName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `WITHOLDINGTAX_YEAR` decimal(10,0), `WITHOLDINGTAX_MONTH` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
)

### SubLedgerItem — `gltxgltxsubledgeritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | varchar(64) | NO |  |  | Dr / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | varchar(64) | NO |  |  | Cr / cramount | eba_labelNumber2pR |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text | Y |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text | Y |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | คู่ค้า / vat_businesspartner | text | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `REFDETAILORDERNO` decimal(10,0), `KEYNAME` varchar(64), `KEYVALUE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
)

### SpecialLedgerItem — `gltxgltxspecialledgeritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | String | varchar(64) | NO |  |  | DR / dr | labelText |  |  |
| cr | String | varchar(64) | NO |  |  | CR / cr | labelText |  |  |
| specialledgerview | String | varchar(64) | NO |  |  | ประเภทข้อมูล / specialledgerview | select |  | opt: specialledgerview |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText | Y |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR | Y |  |
| doc_dr | Double | decimal(21,5) | NO | 0.00000 |  | Dr ตามเอกสาร / doc_dr | eba_labelNumber2pR |  |  |
| doc_cr | Double | decimal(21,5) | NO | 0.00000 |  | Cr ตามเอกสาร / doc_cr | eba_labelNumber2pR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(50) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| specialledgerCode | String | varchar(50) | NO |  |  | ค่าข้อมูล / specialledger | labelText |  |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
)

### ProfitCenterItem — `gltxgltxprofitcenteritem` (UAT ~100 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR | Y |  |
| profitcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterviewCode | String | varchar(50) | NO |  |  | ProfitCenter View / profitcenterview | labelText |  |  |
| profitcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy1Code | String | varchar(50) | NO |  |  | ProfitCenter / profitcenterhierarchy1 | labelText |  |  |
| profitcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(50) | NO |  |  | ProfitCenter / profitcenter | labelText |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(50) | NO |  |  | รหัสแผนก / departmentCode | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก / departmentName | labelTextL |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `GLACCOUNTNAME` varchar(64), `GLACCOUNTCODE` varchar(50), `GLACCOUNTID` decimal(10,0)

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
)

### ProfitCenterGLItem — `gltxgltxprofitcenterglitem` (UAT ~44 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| doc_dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr ตามเอกสาร / doc_dramount | eba_labelNumber2pR | Y |  |
| doc_cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr ตามเอกสาร / doc_cramount | eba_labelNumber2pR | Y |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(50) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterviewCode | String | varchar(50) | NO |  |  | ProfitCenter View / profitcenterview | labelText |  |  |
| profitcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy1Code | String | varchar(50) | NO |  |  | ProfitCenter / profitcenterhierarchy1 | labelText |  |  |
| profitcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(50) | NO |  |  | ProfitCenter / profitcenter | labelText |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `REFDETAILORDERNO` decimal(10,0), `PROFITCENTERHIERARCHY11ID` decimal(10,0), `PROFITCENTERHIERARCHY11CODE` varchar(50), `PROFITCENTERHIERARCHY11NAME` varchar(64), `DEPARTMENTID` decimal(10,0), `DEPARTMENTCODE` varchar(50), `DEPARTMENTNAME` varchar(64), `PROFITCENTERHIERARCHY13ID` decimal(10,0), `PROFITCENTERHIERARCHY13CODE` varchar(50), `PROFITCENTERHIERARCHY13NAME` varchar(64), `PROFITCENTERHIERARCHY14ID` decimal(10,0), `PROFITCENTERHIERARCHY14CODE` varchar(50), `PROFITCENTERHIERARCHY14NAME` varchar(64), `PROFITCENTERHIERARCHY12ID` decimal(10,0), `PROFITCENTERHIERARCHY12CODE` varchar(50), `PROFITCENTERHIERARCHY12NAME` varchar(64), `PROFITCENTERHIERARCHY9ID` decimal(10,0), `PROFITCENTERHIERARCHY9CODE` varchar(50), `PROFITCENTERHIERARCHY9NAME` varchar(64), `DOCUMENT_CATEGORYID` decimal(10,0), `DOCUMENT_CATEGORYCODE` varchar(50), `DOCUMENT_CATEGORYNAME` varchar(64), `PROFITCENTERHIERARCHY6ID` decimal(10,0), `PROFITCENTERHIERARCHY6CODE` varchar(50), `PROFITCENTERHIERARCHY6NAME` varchar(64), `PROFICENTERVIEWID` decimal(10,0), `PROFICENTERVIEWCODE` varchar(50), `PROFICENTERVIEWNAME` varchar(64), `PROFITCENTERHIERARCHY4ID` decimal(10,0), `PROFITCENTERHIERARCHY4CODE` varchar(50), `PROFITCENTERHIERARCHY4NAME` varchar(64), `MOVEMENTTYPEID` decimal(10,0), `MOVEMENTTYPECODE` varchar(50), `MOVEMENTTYPENAME` varchar(64), `PROFITCENTERHIERARCHY2ID` decimal(10,0), `PROFITCENTERHIERARCHY2CODE` varchar(50), `PROFITCENTERHIERARCHY2NAME` varchar(64), `PROFITCENTERHIERARCHY3ID` decimal(10,0), `PROFITCENTERHIERARCHY3CODE` varchar(50), `PROFITCENTERHIERARCHY3NAME` varchar(64), `MATERIALGROUPID` decimal(10,0), `MATERIALGROUPCODE` varchar(50), `MATERIALGROUPNAME` varchar(64), `PROFITCENTERHIERARCHY15ID` decimal(10,0), `PROFITCENTERHIERARCHY15CODE` varchar(50), `PROFITCENTERHIERARCHY15NAME` varchar(64), `PROFITCENTERHIERARCHY10ID` decimal(10,0), `PROFITCENTERHIERARCHY10CODE` varchar(50), `PROFITCENTERHIERARCHY10NAME` varchar(64), `PROFITCENTERHIERARCHY5ID` decimal(10,0), `PROFITCENTERHIERARCHY5CODE` varchar(50), `PROFITCENTERHIERARCHY5NAME` varchar(64), `MATERIALID` decimal(10,0), `MATERIALCODE` varchar(64), `MATERIALNAME` varchar(64), `PROFITCENTERHIERARCHY8ID` decimal(10,0), `PROFITCENTERHIERARCHY8CODE` varchar(50), `PROFITCENTERHIERARCHY8NAME` varchar(64), `PROFITCENTERHIERARCHY7ID` decimal(10,0), `PROFITCENTERHIERARCHY7CODE` varchar(50), `PROFITCENTERHIERARCHY7NAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
)

### CostCenterItem — `gltxgltxcostcenteritem` (UAT ~89 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| cost_ratio | Double | decimal(21,5) | NO | 0.00000 |  | Cost Ratio / cost_ratio | eba_labelNumber2pR |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR | Y |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(50) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterviewCode | String | varchar(50) | NO |  |  | CostCenterView / costcenterview | labelText |  |  |
| costcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy1Code | String | varchar(50) | NO |  |  | CostCenter 1 / costcenterhierarchy1 | labelText |  |  |
| costcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(50) | NO |  |  | CostCenter / costcenter | labelText | Y |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `DOC_DRAMOUNT` decimal(21,5), `DOC_CRAMOUNT` decimal(21,5)

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
)

### CostCenterGLItem — `gltxgltxcostcenterglitem` (UAT ~82 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| doc_dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr ตามเอกสาร / doc_dramount | eba_labelNumber2pR | Y |  |
| doc_cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr ตามเอกสาร / doc_cramount | eba_labelNumber2pR | Y |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(50) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterviewCode | String | varchar(50) | NO |  |  | CostCenterView / costcenterview | labelText |  |  |
| costcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy1Code | String | varchar(50) | NO |  |  | CostCenter 1 / costcenterhierarchy1 | labelText |  |  |
| costcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| costcenterCode | String | varchar(50) | NO |  |  | CostCenter / costcenter | labelText | Y |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(50) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `REFDETAILORDERNO` decimal(10,0), `COST_RATIO` decimal(21,5), `COSTCENTERHIERARCHY7ID` decimal(10,0), `COSTCENTERHIERARCHY7CODE` varchar(50), `COSTCENTERHIERARCHY7NAME` varchar(64), `COSTCENTERHIERARCHY14ID` decimal(10,0), `COSTCENTERHIERARCHY14CODE` varchar(50), `COSTCENTERHIERARCHY14NAME` varchar(64), `COSTCENTERHIERARCHY13ID` decimal(10,0), `COSTCENTERHIERARCHY13CODE` varchar(50), `COSTCENTERHIERARCHY13NAME` varchar(64), `DEPARTMENTID` decimal(10,0), `DEPARTMENTCODE` varchar(50), `DEPARTMENTNAME` varchar(64), `COSTCENTERHIERARCHY15ID` decimal(10,0), `COSTCENTERHIERARCHY15CODE` varchar(50), `COSTCENTERHIERARCHY15NAME` varchar(64), `COSTCENTERHIERARCHY10ID` decimal(10,0), `COSTCENTERHIERARCHY10CODE` varchar(50), `COSTCENTERHIERARCHY10NAME` varchar(64), `COSTCENTERHIERARCHY11ID` decimal(10,0), `COSTCENTERHIERARCHY11CODE` varchar(50), `COSTCENTERHIERARCHY11NAME` varchar(64), `DOCUMENT_CATEGORYID` decimal(10,0), `DOCUMENT_CATEGORYCODE` varchar(50), `DOCUMENT_CATEGORYNAME` varchar(64), `COSTCENTERHIERARCHY3ID` decimal(10,0), `COSTCENTERHIERARCHY3CODE` varchar(50), `COSTCENTERHIERARCHY3NAME` varchar(64), `COSTCENTERHIERARCHY6ID` decimal(10,0), `COSTCENTERHIERARCHY6CODE` varchar(50), `COSTCENTERHIERARCHY6NAME` varchar(64), `MOVEMENTTYPEID` decimal(10,0), `MOVEMENTTYPECODE` varchar(50), `MOVEMENTTYPENAME` varchar(64), `COSTCENTERHIERARCHY2ID` decimal(10,0), `COSTCENTERHIERARCHY2CODE` varchar(50), `COSTCENTERHIERARCHY2NAME` varchar(64), `COSTCENTERHIERARCHY9ID` decimal(10,0), `COSTCENTERHIERARCHY9CODE` varchar(50), `COSTCENTERHIERARCHY9NAME` varchar(64), `COSTCENTERHIERARCHY5ID` decimal(10,0), `COSTCENTERHIERARCHY5CODE` varchar(50), `COSTCENTERHIERARCHY5NAME` varchar(64), `MATERIALGROUPID` decimal(10,0), `MATERIALGROUPCODE` varchar(50), `MATERIALGROUPNAME` varchar(64), `COSTCENTERHIERARCHY4ID` decimal(10,0), `COSTCENTERHIERARCHY4CODE` varchar(50), `COSTCENTERHIERARCHY4NAME` varchar(64), `COSTCENTERHIERARCHY8ID` decimal(10,0), `COSTCENTERHIERARCHY8CODE` varchar(50), `COSTCENTERHIERARCHY8NAME` varchar(64), `COSTCENTERHIERARCHY12ID` decimal(10,0), `COSTCENTERHIERARCHY12CODE` varchar(50), `COSTCENTERHIERARCHY12NAME` varchar(64), `MATERIALID` decimal(10,0), `MATERIALCODE` varchar(64), `MATERIALNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
)

### AdjustGLItem — `gltxgltxadjustglitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText | Y |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(50) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
)

### StatusItem — `gltxgltxstatusitem` (UAT ~17 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taskname | String | varchar(64) | NO |  |  | ชื่องาน | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
)

### SalesTaxInvoiceItem — `gltxgltxsalestaxinvoiceitem` (UAT ~12 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate | Y |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText |  |  |
| taxid | String | varchar(50) | NO |  |  | เลขประจำตัวผู้เสียภาษี / taxid | labelText | Y |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่ารวมภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระแล้ว / pay_amount | eba_labelNumber2pR |  |  |
| pay_status | String | varchar(64) | NO |  |  | สถานะการชำระเงิน / pay_status | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อผู้ซือตามใบกำกับภาษี / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| customer_vatbranchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| customer_vatbranchCode | String | varchar(250) | NO |  |  | สาขาผู้ซือตามใบกำกับภาษี / customer_vatbranch | labelText | Y |  |
| customer_vatbranchName | String | varchar(250) | NO |  |  |  |  | Y |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ขาย / taxinvoice_vendor | labelText | Y |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText | Y |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
)

### AttachItem — `gltxgltxattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText | Y |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
)

### SpecialSubLedgerItem — `gltxgltxspecialsubledgeritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Dr / dramount | eba_labelNumber2pR | Y |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Cr / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | คู่ค้า / vat_businesspartner | text | Y |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXID` decimal(10,0)

index: UNIQUE GLTX_UIL(GLTXID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Gltxtotaldr_costcenter(){_setValue_From_Field('totaldr_costcenter', _get_Round_Number(_get_Summation_Field('dramount','DeleteItemFormCostCenterGLItem')));}

/*calculate*/function Gltxtotaldr_profitcenter(){_setValue_From_Field('totaldr_profitcenter', _get_Round_Number(_get_Summation_Field('dramount','DeleteItemFormProfitCenterGLItem')));}

/*calculate*/function Gltxtotalcr_costcenter(){_setValue_From_Field('totalcr_costcenter', _get_Round_Number(_get_Summation_Field('cramount','DeleteItemFormCostCenterGLItem')));}

/*calculate*/function Gltxprohibit_vat(){_setValue_From_Field('prohibit_vat', _get_Summation_Field('prohibit_vat','DeleteItemFormInvoiceItem'));}

/*calculate*/function Gltxstx_vat(){_setValue_From_Field('stx_vat', _get_Summation_Field('vat_amount','DeleteItemFormSalesTaxInvoiceItem'));}

/*calculate*/function Gltxtotalcr(){_setValue_From_Field('totalcr', _get_Round_Number(_get_Summation_Field('cramount','DeleteItemFormGLAccountItem')));}

/*calculate*/function Gltxwitholdingtax_amount(){_setValue_From_Field('witholdingtax_amount', _get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')));}

/*calculate*/function Gltxtotalcr_specialledger(){_setValue_From_Field('totalcr_specialledger', _get_Round_Number(_get_Summation_Field('cr','DeleteItemFormSpecialLedgerItem')));}

/*calculate*/function Gltxtotaldr_specialledger(){_setValue_From_Field('totaldr_specialledger', _get_Round_Number(_get_Summation_Field('dr','DeleteItemFormSpecialLedgerItem')));}

/*calculate*/function Gltxtotaldr(){_setValue_From_Field('totaldr', _get_Round_Number(_get_Summation_Field('dramount','DeleteItemFormGLAccountItem')));}

/*calculate*/function Gltxunclaim_vat(){_setValue_From_Field('unclaim_vat', _get_Summation_Field('unclaim_vat','DeleteItemFormInvoiceItem'));}

/*calculate*/function Gltxtotalcr_profitcenter(){_setValue_From_Field('totalcr_profitcenter', _get_Round_Number(_get_Summation_Field('cramount','DeleteItemFormProfitCenterGLItem')));}

/*calculate*/function Gltxclaim_vat(){_setValue_From_Field('claim_vat', _get_Summation_Field('claim_vat','DeleteItemFormInvoiceItem'));}

/*calculate*/function GltxInvoiceItemGltxInvoiceItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

/*calculate*/function GltxWitholdingTaxItemGltxWitholdingTaxItempay_amount_before_vat(){_setValue_From_Field('pay_amount_before_vat', _get_Round_Number((_getValue_From_Field('witholdingtax_rate')*0.01)*((_get_Round_Number((_getValue_From_Field('witholdingtax_rate')*0.01)*(_getValue_From_Field('pay_amount_before_vat')*1.0),2))*1.0),2));}

/*calculate*/function GltxWitholdingTaxItemGltxWitholdingTaxItemtaxid(){_setValue_From_Field('taxid', _get_Round_Number((((_get_Round_Number((_getValue_From_Field('witholdingtax_rate')*0.01)*(_getValue_From_Field('pay_amount_before_vat')*1.0),2))*1.0)*(1+(_getValue_From_Field('vat_rate')*0.01)))-(_getValue_From_Field('witholdingtax_amount')*1.0),2));}

/*calculate*/function GltxSalesTaxInvoiceItemGltxSalesTaxInvoiceItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number((_getValue_From_Field('netamount_after_vat')*1.0)-(_getValue_From_Field('vat_amount')*1.0)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {GltxWitholdingTaxItemGltxWitholdingTaxItemtaxid(); }catch(Exception){}try {Gltxtotalcr(); }catch(Exception){}try {Gltxtotalcr_profitcenter(); }catch(Exception){}try {Gltxwitholdingtax_amount(); }catch(Exception){}try {GltxSalesTaxInvoiceItemGltxSalesTaxInvoiceItemnetamount_before_vat(); }catch(Exception){}try {Gltxtotalcr_specialledger(); }catch(Exception){}try {Gltxclaim_vat(); }catch(Exception){}try {Gltxtotaldr(); }catch(Exception){}try {Gltxtotaldr_specialledger(); }catch(Exception){}try {Gltxstx_vat(); }catch(Exception){}try {Gltxunclaim_vat(); }catch(Exception){}try {Gltxtotaldr_costcenter(); }catch(Exception){}try {GltxWitholdingTaxItemGltxWitholdingTaxItempay_amount_before_vat(); }catch(Exception){}try {Gltxtotaldr_profitcenter(); }catch(Exception){}try {Gltxprohibit_vat(); }catch(Exception){}try {Gltxtotalcr_costcenter(); }catch(Exception){}try {GltxInvoiceItemGltxInvoiceItemnetamount_before_vat(); }catch(Exception){}}if(field == 'DeleteItemFormGLAccountItem.dramount'){Gltxtotaldr();}if(field == 'DeleteItemFormWitholdingTaxItem.vat_rate'){GltxWitholdingTaxItemGltxWitholdingTaxItemtaxid();}if(field == 'DeleteItemFormInvoiceItem.vat_amount'){GltxInvoiceItemGltxInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormProfitCenterGLItem.dramount'){Gltxtotaldr_profitcenter();}if(field == 'DeleteItemFormGLAccountItem.cramount'){Gltxtotalcr();}if(field == 'DeleteItemFormInvoiceItem.prohibit_vat'){Gltxprohibit_vat();}if(field == 'DeleteItemFormInvoiceItem.unclaim_vat'){Gltxunclaim_vat();}if(field == 'DeleteItemFormProfitCenterGLItem.cramount'){Gltxtotalcr_profitcenter();}if(field == 'DeleteItemFormSalesTaxInvoiceItem.vat_amount'){Gltxstx_vat();GltxSalesTaxInvoiceItemGltxSalesTaxInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormCostCenterGLItem.dramount'){Gltxtotaldr_costcenter();}if(field == 'DeleteItemFormInvoiceItem.claim_vat'){Gltxclaim_vat();}if(field == 'DeleteItemFormInvoiceItem.netamount_after_vat'){GltxInvoiceItemGltxInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormCostCenterGLItem.cramount'){Gltxtotalcr_costcenter();}if(field == 'DeleteItemFormWitholdingTaxItem.witholdingtax_amount'){Gltxwitholdingtax_amount();GltxWitholdingTaxItemGltxWitholdingTaxItemtaxid();}if(field == 'DeleteItemFormSpecialLedgerItem.dr'){Gltxtotaldr_specialledger();}if(field == 'DeleteItemFormSalesTaxInvoiceItem.netamount_after_vat'){GltxSalesTaxInvoiceItemGltxSalesTaxInvoiceItemnetamount_before_vat();}if(field == 'DeleteItemFormWitholdingTaxItem.witholdingtax_rate'){GltxWitholdingTaxItemGltxWitholdingTaxItempay_amount_before_vat();GltxWitholdingTaxItemGltxWitholdingTaxItemtaxid();}if(field == 'DeleteItemFormSpecialLedgerItem.cr'){Gltxtotalcr_specialledger();} 
 
 try { flushAllField('DeleteItemFormProfitCenterGLItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormWitholdingTaxItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormSpecialLedgerItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormCostCenterGLItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormSalesTaxInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormGLAccountItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormProfitCenterGLItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormWitholdingTaxItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormSpecialLedgerItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormCostCenterGLItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormSalesTaxInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormGLAccountItem'); } catch (Exception){ } 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {GltxInvoiceItemGltxInvoiceItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.netamount_after_vat'){GltxInvoiceItemGltxInvoiceItemnetamount_before_vat();}if(field == 'updateMaster.vat_amount'){GltxInvoiceItemGltxInvoiceItemnetamount_before_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {GltxWitholdingTaxItemGltxWitholdingTaxItemtaxid(); }catch(Exception){}try {GltxWitholdingTaxItemGltxWitholdingTaxItempay_amount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){GltxWitholdingTaxItemGltxWitholdingTaxItemtaxid();}if(field == 'updateMaster.witholdingtax_rate'){GltxWitholdingTaxItemGltxWitholdingTaxItempay_amount_before_vat();GltxWitholdingTaxItemGltxWitholdingTaxItemtaxid();}if(field == 'updateMaster.witholdingtax_amount'){GltxWitholdingTaxItemGltxWitholdingTaxItemtaxid();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {GltxSalesTaxInvoiceItemGltxSalesTaxInvoiceItemnetamount_before_vat(); }catch(Exception){}}if(field == 'updateMaster.netamount_after_vat'){GltxSalesTaxInvoiceItemGltxSalesTaxInvoiceItemnetamount_before_vat();}if(field == 'updateMaster.vat_amount'){GltxSalesTaxInvoiceItemGltxSalesTaxInvoiceItemnetamount_before_vat();} 
 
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
business-documents type=Gltx
  standard
    states
    task-list
  business-document name=Gltx type=Gltx version=1
    validation enable=true end-date=unbound start-date=22/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Rv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Rv item-from=Master
        attributes data-from=RVGLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Pv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Pv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountID data-to=glaccountID data-type=java.lang.Integer isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
          attribute data-from=glaccountName data-to=glaccountName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sinv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Sinv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=fiscalyear data-type=java.lang.Integer isGroup=false process-expression=((Date)$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("effectivedate")).getYear()+2444
        attribute data-to=period data-type=java.lang.Integer isGroup=false process-expression=$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("PeriodItem[month="+(((Date)$M.{"postdate"}).getMonth()+1)+"]").getProperty("periodno")
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.gltx.gltx.GltxModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=accountfiscalyear
        attribute hiddentype=hide name=period
        attribute hiddentype=hide name=postingtype
        attribute hiddentype=hide name=totaldr
        attribute hiddentype=hide name=totalcr
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=internal_refdoctype
        attribute hiddentype=hide name=internal_refdocno
        attribute hiddentype=hide name=internal_refdocdate
        attribute hiddentype=hide name=departmentID
        attribute hiddentype=hide name=departmentCode
        attribute hiddentype=hide name=departmentName
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
          attribute hiddentype=hide name=netamount_before_vat
          attribute hiddentype=hide name=vat_year
          attribute hiddentype=hide name=vat_month
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=movementtypeID
          attribute hiddentype=hide name=movementtypeCode
          attribute hiddentype=hide name=movementtypeName
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
          attribute hiddentype=hide name=cheque_lotno
          attribute hiddentype=hide name=paymedium_type
          attribute hiddentype=hide name=refno1
          attribute hiddentype=hide name=refno2
          attribute hiddentype=hide name=remark
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
          attribute hiddentype=hide name=pay_amount
          attribute hiddentype=hide name=witholdingtax_condition
          attribute hiddentype=hide name=witholdingtax_year
          attribute hiddentype=hide name=witholdingtax_month
          attribute hiddentype=hide name=status
        attributes class-name=red.inf.gltx.gltx.GltxSubledgerItemModel name=SubledgerItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.gltx.gltx.GltxMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterItemModel name=ProfitCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterItemModel name=CostCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterGLItemModel name=CostCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.gltx.gltx.GltxAttachItemModel name=AttachItem
  business-document name=Gltx_Manual type=Gltx_Manual version=1
    validation enable=true end-date=unbound start-date=22/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Rv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Rv item-from=Master
        attributes data-from=RVGLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Pv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Pv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountID data-to=glaccountID data-type=java.lang.Integer isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
          attribute data-from=glaccountName data-to=glaccountName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sinv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Sinv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=fiscalyear data-type=java.lang.Integer isGroup=false process-expression=((Date)$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("effectivedate")).getYear()+2444
        attribute data-to=period data-type=java.lang.Integer isGroup=false process-expression=$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("PeriodItem[month="+(((Date)$M.{"postdate"}).getMonth()+1)+"]").getProperty("periodno")
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.gltx.gltx.GltxModel
        attribute data-to=depstatus data-type=java.lang.String default-value=01 isGroup=false
        attribute data-to=postingtype data-type=java.lang.String default-value=M isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.gltx.gltx.GltxModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.gltx.gltx.GltxSubledgerItemModel name=SubledgerItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.gltx.gltx.GltxMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterItemModel name=ProfitCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterItemModel name=CostCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterGLItemModel name=CostCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.gltx.gltx.GltxAttachItemModel name=AttachItem
  business-document name=Gltx_N type=Gltx_N version=1
    validation enable=true end-date=unbound start-date=22/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Rv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Rv item-from=Master
        attributes data-from=RVGLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Pv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Pv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountID data-to=glaccountID data-type=java.lang.Integer isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
          attribute data-from=glaccountName data-to=glaccountName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sinv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Sinv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=fiscalyear data-type=java.lang.Integer isGroup=false process-expression=((Date)$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("effectivedate")).getYear()+2444
        attribute data-to=period data-type=java.lang.Integer isGroup=false process-expression=$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("PeriodItem[month="+(((Date)$M.{"postdate"}).getMonth()+1)+"]").getProperty("periodno")
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.gltx.gltx.GltxModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.gltx.gltx.GltxSubledgerItemModel name=SubledgerItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.gltx.gltx.GltxMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterItemModel name=ProfitCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterItemModel name=CostCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterGLItemModel name=CostCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.gltx.gltx.GltxAttachItemModel name=AttachItem
  business-document name=Gltx_ManualN type=Gltx_ManualN version=1
    validation enable=true end-date=unbound start-date=22/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Rv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Rv item-from=Master
        attributes data-from=RVGLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Pv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Pv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountID data-to=glaccountID data-type=java.lang.Integer isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
          attribute data-from=glaccountName data-to=glaccountName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sinv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Sinv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=fiscalyear data-type=java.lang.Integer isGroup=false process-expression=((Date)$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("effectivedate")).getYear()+2444
        attribute data-to=period data-type=java.lang.Integer isGroup=false process-expression=$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("PeriodItem[month="+(((Date)$M.{"postdate"}).getMonth()+1)+"]").getProperty("periodno")
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.gltx.gltx.GltxModel
        attribute data-to=depstatus data-type=java.lang.String default-value=02 isGroup=false
        attribute data-to=postingtype data-type=java.lang.String default-value=M isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.gltx.gltx.GltxModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.gltx.gltx.GltxSubledgerItemModel name=SubledgerItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.gltx.gltx.GltxMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterItemModel name=ProfitCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterItemModel name=CostCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterGLItemModel name=CostCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.gltx.gltx.GltxAttachItemModel name=AttachItem
  business-document name=GL type=GL version=1
    validation enable=true end-date=unbound start-date=22/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Rv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Rv item-from=Master
        attributes data-from=RVGLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Pv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Pv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountID data-to=glaccountID data-type=java.lang.Integer isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
          attribute data-from=glaccountName data-to=glaccountName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sinv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Sinv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=fiscalyear data-type=java.lang.Integer isGroup=false process-expression=((Date)$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("effectivedate")).getYear()+2444
        attribute data-to=period data-type=java.lang.Integer isGroup=false process-expression=$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("PeriodItem[month="+(((Date)$M.{"postdate"}).getMonth()+1)+"]").getProperty("periodno")
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.gltx.gltx.GltxModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.gltx.gltx.GltxMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterItemModel name=ProfitCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterItemModel name=CostCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterGLItemModel name=CostCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.gltx.gltx.GltxAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.gltx.gltx.GltxModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=postingtype data-type=java.lang.String default-value=M isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
    init-value
      init-attribute-member
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=customerCode process-expression=S000
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_017
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_023
        attributes class-name=red.inf.gltx.gltx.GltxSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.gltx.gltx.GltxSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterItemModel name=ProfitCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterItemModel name=CostCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterGLItemModel name=CostCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxAdjustGLItemModel name=AdjustGLItem
        attributes class-name=red.inf.gltx.gltx.GltxStatusItemModel name=StatusItem
        attributes class-name=red.inf.gltx.gltx.GltxSalesTaxInvoiceItemModel name=SalesTaxInvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=taxinvoice_vendorCode process-expression=S000
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_018
        attributes class-name=red.inf.gltx.gltx.GltxAttachItemModel name=AttachItem
  business-document name=JV type=JV version=1
    validation enable=true end-date=unbound start-date=22/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Rv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Rv item-from=Master
        attributes data-from=RVGLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Pv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Pv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountID data-to=glaccountID data-type=java.lang.Integer isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
          attribute data-from=glaccountName data-to=glaccountName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sinv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Sinv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=fiscalyear data-type=java.lang.Integer isGroup=false process-expression=((Date)$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("effectivedate")).getYear()+2444
        attribute data-to=period data-type=java.lang.Integer isGroup=false process-expression=$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("PeriodItem[month="+(((Date)$M.{"postdate"}).getMonth()+1)+"]").getProperty("periodno")
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.gltx.gltx.GltxModel
        attribute data-to=depstatus data-type=java.lang.String default-value=01 isGroup=false
        attribute data-to=postingtype data-type=java.lang.String default-value=M isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.gltx.gltx.GltxModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.gltx.gltx.GltxSubledgerItemModel name=SubledgerItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.gltx.gltx.GltxMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterItemModel name=ProfitCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterItemModel name=CostCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterGLItemModel name=CostCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.gltx.gltx.GltxAttachItemModel name=AttachItem
  business-document name=GL_DRAFT type=GL_DRAFT version=1
    validation enable=true end-date=unbound start-date=22/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Rv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Rv item-from=Master
        attributes data-from=RVGLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Pv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Pv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountID data-to=glaccountID data-type=java.lang.Integer isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
          attribute data-from=glaccountName data-to=glaccountName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sinv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Sinv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=fiscalyear data-type=java.lang.Integer isGroup=false process-expression=((Date)$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("effectivedate")).getYear()+2444
        attribute data-to=period data-type=java.lang.Integer isGroup=false process-expression=$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("PeriodItem[month="+(((Date)$M.{"postdate"}).getMonth()+1)+"]").getProperty("periodno")
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.gltx.gltx.GltxModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.gltx.gltx.GltxMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterItemModel name=ProfitCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterItemModel name=CostCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterGLItemModel name=CostCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.gltx.gltx.GltxAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.gltx.gltx.GltxModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=postingtype data-type=java.lang.String default-value=M isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
    init-value
      init-attribute-member
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=customerCode process-expression=S000
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_017
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_023
        attributes class-name=red.inf.gltx.gltx.GltxSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.gltx.gltx.GltxSpecialLedgerItemModel name=SpecialLedgerItem
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterItemModel name=ProfitCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterItemModel name=CostCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterGLItemModel name=CostCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxAdjustGLItemModel name=AdjustGLItem
        attributes class-name=red.inf.gltx.gltx.GltxStatusItemModel name=StatusItem
        attributes class-name=red.inf.gltx.gltx.GltxSalesTaxInvoiceItemModel name=SalesTaxInvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=taxinvoice_vendorCode process-expression=S000
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_018
        attributes class-name=red.inf.gltx.gltx.GltxAttachItemModel name=AttachItem
  business-document name=QGL type=QGL version=1
    validation enable=true end-date=unbound start-date=22/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Rv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Rv item-from=Master
        attributes data-from=RVGLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=detailOrderNo data-to=detailOrderNo data-type=java.lang.Integer isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Pv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Pv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountID data-to=glaccountID data-type=java.lang.Integer isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
          attribute data-from=glaccountName data-to=glaccountName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Sinv data-type=red.inf.gltx.gltx.GltxModel documenttype-from=Sinv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=fiscalyear data-type=java.lang.Integer isGroup=false process-expression=((Date)$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("effectivedate")).getYear()+2444
        attribute data-to=period data-type=java.lang.Integer isGroup=false process-expression=$F.{"FiscalyearsFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"postDate"})}.getProperty("PeriodItem[month="+(((Date)$M.{"postdate"}).getMonth()+1)+"]").getProperty("periodno")
        attributes data-from=GLItem data-to=DocItem data-type=red.inf.gltx.gltx.GltxDocItemModel
          attribute data-from=dr data-to=dramount data-type=java.lang.String isGroup=false
          attribute data-from=cr data-to=cramount data-type=java.lang.String isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.gltx.gltx.GltxModel
        attribute data-to=depstatus data-type=java.lang.String default-value=01 isGroup=false
        attribute data-to=postingtype data-type=java.lang.String default-value=M isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.gltx.gltx.GltxModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
        attributes class-name=red.inf.gltx.gltx.GltxSubledgerItemModel name=SubledgerItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.gltx.gltx.GltxMaterialItemModel name=MaterialItem
        attributes class-name=red.inf.gltx.gltx.GltxGLAccountItemModel name=GLAccountItem
        attributes class-name=red.inf.gltx.gltx.GltxInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.gltx.gltx.GltxPaymentItemModel name=PaymentItem
        attributes class-name=red.inf.gltx.gltx.GltxWitholdingTaxItemModel name=WitholdingTaxItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterItemModel name=ProfitCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxProfitCenterGLItemModel name=ProfitCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterItemModel name=CostCenterItem
        attributes class-name=red.inf.gltx.gltx.GltxCostCenterGLItemModel name=CostCenterGLItem
        attributes class-name=red.inf.gltx.gltx.GltxSubLedgerItemModel name=SubLedgerItem
        attributes class-name=red.inf.gltx.gltx.GltxAttachItemModel name=AttachItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_48_05_01_LoadGltx`, `F_48_05_02_Create_Gltx_Reverse`, `F_48_05_03_Create_Gltx_Negative`, `F_48_06_01_CreateGltx_GR`, `F_48_06_01_CreateGltx_GR_wildfly`, `F_48_06_02_CreateGltx_GI`, `F_48_06_02_CreateGltx_GI_wildfly`, `F_48_06_03_CreateGltx_AP`, `F_48_06_03_CreateGltx_AP_ReferenceItem`, `F_48_06_03_CreateGltx_AP_new`, `F_48_06_03_CreateGltx_AP_wildfly`, `F_48_06_04_CreateGltx_PV`, `F_48_06_04_CreateGltx_PV_wildfly`, `F_48_06_05_CreateGltx_AR`, `F_48_06_05_CreateGltx_AR_wildfly`, `F_48_06_06_CreateGltx_RV`, `F_48_06_06_CreateGltx_RV_wildfly`, `F_48_06_07_CreateGltx_CE`, `F_48_06_07_CreateGltx_ClearingAP`, `F_48_06_07_CreateGltx_ClearingAP_wildfly`, `F_48_06_07_CreateGltx_ClearingAR`, `F_48_06_07_CreateGltx_ClearingAR_wildfly`, `F_48_06_08_CreateGltx_STM`, `F_48_06_09_CreateGltx_QP`, `F_48_06_09_CreateGltx_QP_AdjustGLItem`, `F_48_06_09_CreateGltx_QP_wildfly`, `F_48_06_10_CreateGltx_QR`, `F_48_06_10_CreateGltx_QR_AdjustGLItem`, `F_48_06_10_CreateGltx_QR_wildfly`, `F_48_06_11_CreateGltx_ITX`, `F_48_06_11_CreateGltx_ITX_wildfly`, `F_48_06_12_CreateGltx_OTX`, `F_48_06_12_CreateGltx_OTX_wildfly`, `F_48_06_13_CreateGltx_PTX`, `F_48_06_13_CreateGltx_PTX_wildfly`, `F_48_06_14_CreateGltx_STX`, `F_48_06_14_CreateGltx_STX_wildfly`, `F_48_06_15_CreateGltx_PRC`, `F_48_06_15_CreateGltx_PRC_wildfly`, `F_48_06_16_CreateGltx_CLR`, `F_48_06_16_CreateGltx_CLR_wildfly`, `F_48_06_17_CreateGltx_GD`, `F_48_06_17_CreateGltx_GD_wildfly`, `F_48_06_18_CreateGltx_WIP`, `F_48_06_18_CreateGltx_WIP_wildfly`, `F_48_06_19_CreateGltx_MTR`, `F_48_06_19_CreateGltx_MTR_wildfly`, `F_48_06_20_CreateGltx_GS`, `F_48_06_20_CreateGltx_GS_wildfly`, `F_48_06_21_CreateGltx_ASD`, `F_48_06_21_CreateGltx_ASD_wildfly`, `F_48_06_21_CreateGltx_INC`, `F_48_06_22_CreateGltx_CQM_APM`, `F_48_06_22_CreateGltx_CQM_ARM`, `F_48_06_23_CreateGltx_PEC`, `F_48_06_24_CreateGltx_AP_PRC`, `F_48_06_25_Update_Gltx_GLaccountitem_Sum0`, `F_48_06_Update_Gltx_AfterCreate`, `F_48_06_Update_Gltx_AfterCreate_AP_PRC`, `F_48_06_Update_Gltx_AfterCreate_CQM`, `F_48_06_Update_Gltx_AfterCreate_CostCenter`, `F_48_06_Update_Gltx_AfterCreate_CostCenter_PV`, `F_48_06_Update_Gltx_AfterCreate_Manual`, `F_48_06_Update_Gltx_AfterCreate_ProfitCenter_By_MaterialGroup`, `F_48_06_Update_Gltx_AfterCreate_default`, `F_48_06_Update_Gltx_AfterCreate_new`, `F_48_07_Update_Gltx_AdjustGL_CR`, `F_48_07_Update_Gltx_AdjustGL_DR`, `F_48_08_01_Update_Gltx_StatusItem`, `F_48_08_02_Update_Gltx_Status_SLU`, `F_48_08_03_Update_Gltx_Status_GLC`, `F_48_08_04_Update_Gltx_Status_GLP`, `F_48_08_05_Update_Gltx_Status_ARU`, `F_48_08_06_Update_Gltx_Status_APU`, `F_48_08_Update_Gltx_StatusItem`, `F_49_06_Update_Gltx_SpecialLedgerItem`, `F_53_01_Create_Gltx_From_PeriodEnd`, `GEN_AC_P_GL_001_Create_Gltx`, `GEN_AC_P_GL_002_Create_Gltx_Undo`, `GEN_AC_P_GL_003_Create_GltxN`, `GEN_AC_P_GL_004_Create_GltxN_Undo`, `GEN_AC_P_GL_005_Update_Gltx_Manual`, `GEN_AC_P_GL_006_Update_Gltx_Manual_N`, `GEN_AC_P_GL_Create_Gltx`, `GEN_AC_P_GL_Create_Gltx_From_Invoice`, `GEN_AC_P_GL_Create_Gltx_From_Pv`, `GEN_AC_P_GL_Create_Gltx_From_Rv`, `GEN_AC_P_GL_Create_Gltx_From_Sinv`, `GEN_AC_P_GL_Create_Gltx_Negative`, `GEN_AC_P_GL_Create_Gltx_Reverse`, `GEN_AC_P_GL_Create_Gltx_Undo`, `GEN_AC_P_GL_LoadGltx`, `GEN_AC_P_GL_Update_Gltx_AfterCreate`, `GEN_PC_INITIAL_GLTX`, `QGL_P_001_CreateGL`, `QGL_P_002_CreateGL_AfterCreate`, `Update_Gltx_CreateBy`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/gltx/form/gltx/gltx/gltxgltx_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, INREFDOCNO, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, POSTINGDATE, FISCALYEAR, PERIOD, DEPSTATUS, POSTINGTYPE, TOTALDR

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.INREFDOCNO,A.FLOWREFDOCTYPE,A.FLOWREFDOCNO,A.FLOWREFDOCDATE,A.POSTINGDATE,A.FISCALYEAR,A.PERIOD,A.DEPSTATUS,A.POSTINGTYPE,A.TOTALDR FROM  gltxgltx A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/gltx/form/gltx/gltx/gltxgltx_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, INREFDOCNO, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, POSTINGDATE, FISCALYEAR, PERIOD, DEPSTATUS, POSTINGTYPE, TOTALDR
- query: เหมือน `WEB-INF/jsp/gltx/form/gltx/gltx/gltxgltx_L.jrxml`

### `WEB-INF/jsp/gltx/form/gltx/gltx/gltxgltxglaccountitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.gltxID  FROM  gltxgltxglaccountitem A , glaccountglaccount B WHERE  A.GLACCOUNTID = B.ID AND GLTXID=$P{masterid}
```

### `WEB-INF/jsp/gltx/form/gltx/gltx/gltxgltxglaccountitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gltx/form/gltx/gltx/gltxgltxglaccountitem_L.jrxml`

### `WEB-INF/jsp/gltx/form/gltx/gltx/gltxgltxsubledgeritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.gltxID  FROM  gltxgltxsubledgeritem A  WHERE GLTXID=$P{masterid}
```

### `WEB-INF/jsp/gltx/form/gltx/gltx/gltxgltxsubledgeritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gltx/form/gltx/gltx/gltxgltxsubledgeritem_L.jrxml`

### `WEB-INF/jsp/gltx/report/gltx/gltx/gltxgltx_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, INREFDOCNO, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, POSTINGDATE, FISCALYEAR, PERIOD, DEPSTATUS, POSTINGTYPE, TOTALDR
- query: เหมือน `WEB-INF/jsp/gltx/form/gltx/gltx/gltxgltx_L.jrxml`

### `WEB-INF/jsp/gltx/report/gltx/gltx/gltxgltx_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, INREFDOCNO, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, POSTINGDATE, FISCALYEAR, PERIOD, DEPSTATUS, POSTINGTYPE, TOTALDR
- query: เหมือน `WEB-INF/jsp/gltx/form/gltx/gltx/gltxgltx_L.jrxml`

### `WEB-INF/jsp/gltx/report/gltx/gltx/gltxgltxglaccountitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GLTXID  FROM  gltxgltxglaccountitem A , glaccountglaccount B WHERE  A.GLACCOUNTID = B.ID AND GLTXID=$P{masterid}
```

### `WEB-INF/jsp/gltx/report/gltx/gltx/gltxgltxglaccountitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gltx/report/gltx/gltx/gltxgltxglaccountitem_L.jrxml`

### `WEB-INF/jsp/gltx/report/gltx/gltx/gltxgltxsubledgeritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GLTXID  FROM  gltxgltxsubledgeritem A  WHERE GLTXID=$P{masterid}
```

### `WEB-INF/jsp/gltx/report/gltx/gltx/gltxgltxsubledgeritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gltx/report/gltx/gltx/gltxgltxsubledgeritem_L.jrxml`

