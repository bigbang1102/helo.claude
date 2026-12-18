# Adjusttax — ใบปรับปรุงภาษี (ATX) / ใบปรับปรุงภาษี (ATX)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | AdjusttaxFacade |
| โมดูล | AC |
| ตารางหลัก | `adjusttaxadjusttax` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | ATX,Adjusttax |
| ใช้ใน BP | GEN_AC_009_AdjustTax |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `adjusttaxadjusttax` (UAT ~0 แถว)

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
| inputtax_month | Integer | decimal(10,0) | NO | 0 |  | เดือน / inputtax_month | labelNumberR |  |  |
| inputtax_year | Integer | decimal(10,0) | NO | 0 |  | ปี / inputtax_year | labelNumberR |  |  |
| inputtax_txno | String | varchar(64) | NO |  |  | เลขที่รายงานภาษีซื้อ / inputtax_txno | labelTextL |  |  |
| outputtax_month | Integer | decimal(10,0) | NO | 0 |  | เดือน / outputtax_month | labelNumberR |  |  |
| outputtax_year | Integer | decimal(10,0) | NO | 0 |  | ปี / outputtax_year | labelNumberR |  |  |
| outputtax_txno | String | varchar(64) | NO |  |  | เลขที่รายงานภาษีขาย / outputtax_txno | labelTextL |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businessentityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businessentityCode | String | (ไม่มีคอลัมน์) |  |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| inputtax_vatbranchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| inputtax_vatbranchCode | String | varchar(64) | NO |  |  | รหัสสาขาจดทะเบียน / inputtax_vatbranchCode | labelTextL |  |  |
| inputtax_vatbranchName | String | varchar(64) | NO |  |  | ชื่อสาขาจดทะเบียน / inputtax_vatbranchName | labelTextL |  |  |
| outputtax_vatbranchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outputtax_vatbranchCode | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / outputtax_vatbranch | text |  |  |
| outputtax_vatbranchName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการย่อย / document_categoryCode | labelTextL |  |  |
| document_categoryName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการย่อย / document_categoryName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE adjusttaxadjusttax_UIL(TXNO
)

### OutputTaxItem — `adjusttaxadjusttaxoutputtaxitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| vat_branch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_branch | labelText |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate | Y |  |
| taxinvoice_txno | String | varchar(64) | YES |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText | Y |  |
| customer_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / customer_taxid | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีขาย / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | String | varchar(250) | NO |  |  | มูลค่ารวมภาษี / netamount_after_vat | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อลูกค้า / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| flow_movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| flow_movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการต้นทาง | labelText |  |  |
| flow_movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ADJUSTTAXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ADJUSTTAX_UIL(ADJUSTTAXID
,DETAILORDERNO
) · UNIQUE PRIMARY(ADJUSTTAXID
,DETAILORDERNO
)

### InputtaxItem — `adjusttaxadjusttaxinputtaxitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txdate | String | varchar(64) | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate | Y |  |
| taxinvoice_txno | String | varchar(64) | YES |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText | Y |  |
| vendor_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี | labelText |  |  |
| vat_branch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_branch | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีขาย / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | String | varchar(250) | NO |  |  | มูลค่ารวมภาษี / netamount_after_vat | labelText |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| claim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีขอคืน | eba_labelNumber2pR |  |  |
| unclaim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีไม่ขอคืน | eba_labelNumber2pR |  |  |
| prohibit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีขอคืนไม่ได้ | eba_labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorCode | String | varchar(64) | NO |  |  | ชื่อผู้ขาย | labelText |  |  |
| vendorName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ADJUSTTAXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ADJUSTTAX_UIL(ADJUSTTAXID
,DETAILORDERNO
) · UNIQUE PRIMARY(ADJUSTTAXID
,DETAILORDERNO
)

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
business-documents type=Adjusttax
  standard
    states
    task-list
  business-document name=Adjusttax type=Adjusttax version=1
    states
    validation enable=true end-date=unbound start-date=14/05/2018 suspend=false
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
  business-document name=ATX type=ATX version=1
    validation enable=true end-date=unbound start-date=14/05/2018 suspend=false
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
      attribute-member data-type=red.inf.adjusttax.adjusttax.AdjusttaxModel
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attributes class-name=red.inf.adjusttax.adjusttax.AdjusttaxOutputTaxItemModel name=OutputTaxItem
        attributes class-name=red.inf.adjusttax.adjusttax.AdjusttaxInputtaxItemModel name=InputtaxItem
    init-attribute
      init-attribute-member data-type=red.inf.adjusttax.adjusttax.AdjusttaxModel
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression="N"
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_INITIAL_ADJUSTTAX
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AC_INITIAL_ADJUSTTAX`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

