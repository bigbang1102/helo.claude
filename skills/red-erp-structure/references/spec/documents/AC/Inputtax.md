# Inputtax — AC-InputTax / แบบภาษีซื้อ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | InputtaxFacade |
| โมดูล | AC |
| ตารางหลัก | `inputtaxinputtax` (UAT ~2 แถว) |
| รุ่นย่อย (businessdocumentextend) | ITX,IX,Inputtax |
| ใช้ใน BP | GEN_AC_001 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `inputtaxinputtax` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| vat_year | Integer | decimal(10,0) | YES | 0 |  | ปีที่นำส่ง / vat_year | textNumber |  |  |
| vat_month | Integer | decimal(10,0) | YES | 0 |  | สำหรับเดือนภาษี / vat_month | textNumber |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดซื้อที่มีสิทธินำซื้อ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีซื้อในเดือนนี้ / vat_amount | textNumber2p |  |  |
| claim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืน / claim_vat | textNumber2p |  |  |
| unclaim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อไม่ขอคืน / unclaim_vat | textNumber2p |  |  |
| prohibit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืนไม่ได้ / prohibit_vat | textNumber2p |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | labelTextL | Y |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | labelTextL | Y | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | labelTextL |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| vat_branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_branchCode | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_branch | text |  |  |
| vat_branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `VAT_NOTREFUND_AMOUNT` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · inputtax_index_createbyname(CREATEBYNAME
) · inputtax_index_status(STATUS
) · inputtax_index_txdate(TXDATE
) · inputtax_index_txtype(TXTYPE
) · UNIQUE inputtaxinputtax_UIL(TXNO
)

### InputtaxItem — `inputtaxinputtaxinputtaxitem` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxinvoice_txdate | String | date | YES |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelText | Y |  |
| taxinvoice_txno | String | varchar(64) | NO |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดซื้อที่มีสิทธินำซื้อ / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีซื้อในเดือนนี้ / vat_amount | textNumber2p |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| claim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืน / claim_vat | textNumber2p |  |  |
| unclaim_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อไม่ขอคืน / unclaim_vat | textNumber2p |  |  |
| prohibit_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมภาษีซื้อขอคืนไม่ได้ / prohibit_vat | textNumber2p |  |  |
| vendor_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vendor_taxid | labelText |  |  |
| vat_branch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_branch | labelText |  |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorCode | String | varchar(64) | NO |  |  | ชื่อผู้ขาย / vendor | labelText |  |  |
| vendorName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INPUTTAXID` decimal(10,0), `FLOW_MOVEMENTTYPEID` decimal(10,0), `FLOW_MOVEMENTTYPENAME` varchar(64), `FLOW_MOVEMENTTYPECODE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE INPUTTAX_UIL(INPUTTAXID
,DETAILORDERNO
) · UNIQUE PRIMARY(INPUTTAXID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Inputtaxvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormInputtaxItem')));}

/*calculate*/function Inputtaxprohibit_vat(){_setValue_From_Field('prohibit_vat', _get_Round_Number(_get_Summation_Field('prohibit_vat','DeleteItemFormInputtaxItem')));}

/*calculate*/function Inputtaxunclaim_vat(){_setValue_From_Field('unclaim_vat', _get_Round_Number(_get_Summation_Field('unclaim_vat','DeleteItemFormInputtaxItem')));}

/*calculate*/function Inputtaxnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormInputtaxItem')));}

/*calculate*/function Inputtaxclaim_vat(){_setValue_From_Field('claim_vat', _get_Round_Number(_get_Summation_Field('claim_vat','DeleteItemFormInputtaxItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Inputtaxprohibit_vat(); }catch(Exception){}try {Inputtaxnetamount_before_vat(); }catch(Exception){}try {Inputtaxclaim_vat(); }catch(Exception){}try {Inputtaxunclaim_vat(); }catch(Exception){}try {Inputtaxvat_amount(); }catch(Exception){}}if(field == 'DeleteItemFormInputtaxItem.vat_amount'){Inputtaxvat_amount();}if(field == 'DeleteItemFormInputtaxItem.netamount_before_vat'){Inputtaxnetamount_before_vat();}if(field == 'DeleteItemFormInputtaxItem.claim_vat'){Inputtaxclaim_vat();}if(field == 'DeleteItemFormInputtaxItem.unclaim_vat'){Inputtaxunclaim_vat();}if(field == 'DeleteItemFormInputtaxItem.prohibit_vat'){Inputtaxprohibit_vat();} 
 
 try { flushAllField('DeleteItemFormInputtaxItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormInputtaxItem'); } catch (Exception){ } 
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
business-documents type=Inputtax
  standard
    states
    task-list
  business-document name=Inputtax type=Inputtax version=1
    validation enable=true end-date=unbound start-date=02/07/2014 suspend=false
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
      init-attribute-member businessdocument-from=PurchaseInvoice data-type=red.inf.inputtax.inputtax.InputtaxModel documenttype-from=Taxinvoice inittype=many2one item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_P_Vat_Initial_InputTax_From_PurchaseInvoice
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=taxinvoice_vendorName
          attribute caption=เลขที่ใบกำกับภาษี fieldname=taxinvoice_txno
          attribute caption=วันที่ใบกำกับภาษี fieldname=taxinvoice_txdate
          attribute caption=มูลค่ารวมภาษี fieldname=netamount_after_vat
        attributes data-from=itemReferenceDoc data-to=InputTaxItem data-type=red.inf.inputtax.inputtax.InputtaxInputTaxItemModel
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorName data-to=vendorName data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.inputtax.inputtax.InputtaxModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.inputtax.inputtax.InputtaxInputTaxItemModel name=InputTaxItem
  business-document name=IX type=IX version=1
    validation enable=true end-date=unbound start-date=02/07/2014 suspend=false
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
      init-attribute-member businessdocument-from=PurchaseInvoice data-type=red.inf.inputtax.inputtax.InputtaxModel documenttype-from=Taxinvoice inittype=many2one item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_P_Vat_Initial_InputTax_From_PurchaseInvoice
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=taxinvoice_vendorName
          attribute caption=เลขที่ใบกำกับภาษี fieldname=taxinvoice_txno
          attribute caption=วันที่ใบกำกับภาษี fieldname=taxinvoice_txdate
          attribute caption=มูลค่ารวมภาษี fieldname=netamount_after_vat
        attributes data-from=itemReferenceDoc data-to=InputTaxItem data-type=red.inf.inputtax.inputtax.InputtaxInputTaxItemModel
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorName data-to=vendorName data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.inputtax.inputtax.InputtaxModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attributes class-name=red.inf.inputtax.inputtax.InputtaxInputTaxItemModel name=InputTaxItem
  business-document name=ITX type=ITX version=1
    validation enable=true end-date=unbound start-date=02/07/2014 suspend=false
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
      init-attribute-member businessdocument-from=PurchaseInvoice data-type=red.inf.inputtax.inputtax.InputtaxModel documenttype-from=Taxinvoice inittype=many2one item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_P_Vat_Initial_InputTax_From_PurchaseInvoice
        init-attribute-display
          attribute caption=ผู้ขาย fieldname=taxinvoice_vendorName
          attribute caption=เลขที่ใบกำกับภาษี fieldname=taxinvoice_txno
          attribute caption=วันที่ใบกำกับภาษี fieldname=taxinvoice_txdate
          attribute caption=มูลค่ารวมภาษี fieldname=netamount_after_vat
        attributes data-from=itemReferenceDoc data-to=InputTaxItem data-type=red.inf.inputtax.inputtax.InputtaxInputTaxItemModel
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorName data-to=vendorName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP data-type=red.inf.inputtax.inputtax.InputtaxModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attributes data-from=itemReferenceDoc data-to=InputTaxItem data-type=red.inf.inputtax.inputtax.InputtaxInputTaxItemModel
          attribute data-from=netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.inputtax.inputtax.InputtaxModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.inputtax.inputtax.InputtaxInputTaxItemModel name=InputTaxItem
    init-attribute
      init-attribute-member businessdocument-from=PTX data-type=red.inf.inputtax.inputtax.InputtaxModel documenttype-from=Purchasetaxinvoice inittype=many2one item-from=Master
        attribute data-to=refDocNo data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=remark data-type=java.lang.String isGroup=false process-expression=""
        attribute data-from=taxinvoice_customer_vatbranchCode data-to=vat_branchCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_customer_vatbranchName data-to=vat_branchName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_P_ITX_01_SUMVALUE
        init-attribute-display
          attribute caption=เลขที่ใบกำกับภาษี fieldname=taxinvoice_txno
          attribute caption=ชื่อผู้ขาย fieldname=taxinvoice_vendorName
          attribute caption=ภาษีมูลค่าเพิ่ม fieldname=tax_vat_amount
          attribute caption=สาขาจดทะเบียน fieldname=taxinvoice_customer_vatbranchName
          attributes filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=สินค้า fieldname=materialName
            attribute caption=ปริมาณ fieldname=quantity
        attributes data-from=itemReferenceDoc data-to=InputtaxItem data-type=red.inf.inputtax.inputtax.InputtaxInputtaxItemModel
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=tax_netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=tax_vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=claim_vat data-to=claim_vat data-type=java.lang.Double isGroup=false
          attribute data-from=unclaim_vat data-to=unclaim_vat data-type=java.lang.Double isGroup=false
          attribute data-from=prohibit_vat data-to=prohibit_vat data-type=java.lang.Double isGroup=false
          attribute data-from=vat_businesspartner_taxid data-to=vendor_taxid data-type=java.lang.String isGroup=false
          attribute data-from=vat_branch data-to=vat_branch data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorCode data-to=vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_vendorName data-to=vendorName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.inputtax.inputtax.InputtaxModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_INITIAL_INPUTTAX
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AC_INITIAL_INPUTTAX`, `GEN_AC_P_ITX_01_SUMVALUE`, `GEN_AC_P_Vat_Initial_InputTax_From_PurchaseInvoice`, `GEN_FI_Create_ITX_BY_PTX_add`, `GEN_FI_Create_ITX_BY_PTX_add_SUMheader`, `GEN_FI_Create_ITX_BY_PTX_delete`, `GEN_FI_Create_ITX_BY_PTX_new`, `GEN_FI_Create_ITX_BY_PTX_new_nextMonth`, `GEN_FI_Create_ITX_BY_PTX_new_taxinvoicedate`, `GEN_FI_UPDATE_ITX_BY_ATX_SUMheader`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

