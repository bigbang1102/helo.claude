# Outputtax — ac-outputax / แบบภาษีขาย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | OutputtaxFacade |
| โมดูล | AC |
| ตารางหลัก | `outputtaxoutputtax` (UAT ~2 แถว) |
| รุ่นย่อย (businessdocumentextend) | OTX,OX,Outputtax |
| ใช้ใน BP | GEN_AC_002 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `outputtaxoutputtax` (UAT ~2 แถว)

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
| vat_year | Integer | decimal(10,0) | YES | 0 |  | ปีที่นำส่ง / vat_year | labelNumberR |  |  |
| vat_month | Integer | decimal(10,0) | YES | 0 |  | สำหรับเดือนภาษี / vat_month | labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดขายที่ต้องเสียภาษี / netamount_before_vat | labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีขายเดือนนี้ / vat_amount | labelNumber2pR |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| extra_field | String | varchar(64) | YES |  |  | ข้อมูลเพิ่มเติม / extra_field | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| vat_branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_branchCode | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_branch | text |  |  |
| vat_branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |
| posidID | Integer | decimal(10,0) | YES |  |  |  |  |  |  |
| posidCode | String | varchar(64) | YES |  |  | หมายเลขเครื่องPOS / posid | text |  |  |
| posidName | String | varchar(64) | YES |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE outputtaxoutputtax_UIL(TXNO
)

### OutputTaxItem — `outputtaxoutputtaxoutputtaxitem` (UAT ~17 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| vat_branch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vat_branch | labelText |  |  |
| taxinvoice_txdate | Date | date | NO |  |  | วันที่ใบกำกับภาษี / taxinvoice_txdate | labelDate | Y |  |
| taxinvoice_txno | String | varchar(64) | YES |  |  | เลขที่ใบกำกับภาษี / taxinvoice_txno | labelText | Y |  |
| customer_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / customer_taxid | labelText |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดขายที่ต้องเสียภาษี / netamount_before_vat | labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีขายเดือนนี้ / vat_amount | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ชื่อลูกค้า / customer | labelText |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| flow_movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| flow_movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการต้นทาง / flow_movementtype | labelText |  |  |
| flow_movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTPUTTAXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTPUTTAX_UIL(OUTPUTTAXID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTPUTTAXID
,DETAILORDERNO
) · outputtaxoutputtaxoutputtaxitem_flow_refdocno_idx(FLOW_REFDOCNO
) · outputtaxoutputtaxoutputtaxitem_outputtaxid_idx(OUTPUTTAXID
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Outputtaxvat_amount(){_setValue_From_Field('vat_amount', _get_Round_Number(_get_Summation_Field('vat_amount','DeleteItemFormOutputTaxItem')));}

/*calculate*/function Outputtaxnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormOutputTaxItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Outputtaxnetamount_before_vat(); }catch(Exception){}try {Outputtaxvat_amount(); }catch(Exception){}}if(field == 'DeleteItemFormOutputTaxItem.vat_amount'){Outputtaxvat_amount();}if(field == 'DeleteItemFormOutputTaxItem.netamount_before_vat'){Outputtaxnetamount_before_vat();} 
 
 try { flushAllField('DeleteItemFormOutputTaxItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormOutputTaxItem'); } catch (Exception){ } 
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
business-documents type=Outputtax
  standard
    states
    task-list
  business-document name=Outputtax type=Outputtax version=1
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
      init-attribute-member businessdocument-from=SalesInvoice data-type=red.inf.outputtax.outputtax.OutputtaxModel documenttype-from=Taxinvoice inittype=many2one item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_P_Vat_Initial_OutputTax_From_SalesInvoice
        init-attribute-display
          attribute caption=เลขที่ใบกำกับภาษี fieldname=taxinvoice_txno
          attribute caption=วันที่ใบกำกับภาษี fieldname=taxinvoice_txdate
          attribute caption=ชื่อลูกค้า fieldname=taxinvoice_customerName
          attribute caption=มูลค่ารวมภาษี fieldname=netamount_after_vat
        attributes data-from=itemReferenceDoc data-to=OutputTaxItem data-type=red.inf.outputtax.outputtax.OutputtaxOutputTaxItemModel
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_customerName data-to=customerName data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.outputtax.outputtax.OutputtaxModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.outputtax.outputtax.OutputtaxOutputTaxItemModel name=OutputTaxItem
  business-document name=OX type=OX version=1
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
      init-attribute-member businessdocument-from=SalesInvoice data-type=red.inf.outputtax.outputtax.OutputtaxModel documenttype-from=Taxinvoice inittype=many2one item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_P_Vat_Initial_OutputTax_From_SalesInvoice
        init-attribute-display
          attribute caption=เลขที่ใบกำกับภาษี fieldname=taxinvoice_txno
          attribute caption=วันที่ใบกำกับภาษี fieldname=taxinvoice_txdate
          attribute caption=ชื่อลูกค้า fieldname=taxinvoice_customerName
          attribute caption=มูลค่ารวมภาษี fieldname=netamount_after_vat
        attributes data-from=itemReferenceDoc data-to=OutputTaxItem data-type=red.inf.outputtax.outputtax.OutputtaxOutputTaxItemModel
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_customerName data-to=customerName data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.outputtax.outputtax.OutputtaxModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attributes class-name=red.inf.outputtax.outputtax.OutputtaxOutputTaxItemModel name=OutputTaxItem
  business-document name=OTX type=OTX version=1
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
      init-attribute-member businessdocument-from=SalesInvoice data-type=red.inf.outputtax.outputtax.OutputtaxModel documenttype-from=Taxinvoice inittype=many2one item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_P_Vat_Initial_OutputTax_From_SalesInvoice
        init-attribute-display
          attribute caption=เลขที่ใบกำกับภาษี fieldname=taxinvoice_txno
          attribute caption=วันที่ใบกำกับภาษี fieldname=taxinvoice_txdate
          attribute caption=ชื่อลูกค้า fieldname=taxinvoice_customerName
          attribute caption=มูลค่ารวมภาษี fieldname=netamount_after_vat
        attributes data-from=itemReferenceDoc data-to=OutputTaxItem data-type=red.inf.outputtax.outputtax.OutputtaxOutputTaxItemModel
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_customerName data-to=customerName data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.outputtax.outputtax.OutputtaxModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.outputtax.outputtax.OutputtaxOutputTaxItemModel name=OutputTaxItem
    init-attribute
      init-attribute-member businessdocument-from=STX data-type=red.inf.outputtax.outputtax.OutputtaxModel documenttype-from=Salestaxinvoice inittype=many2one item-from=Master
        attribute data-to=refDocNo data-type=java.lang.String isGroup=false process-expression=""
        attribute data-to=remark data-type=java.lang.String isGroup=false process-expression=""
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="OTX-01"
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression="ภาษีขาย"
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=vat_branchCode data-to=vat_branchCode data-type=java.lang.String isGroup=false
        attribute data-from=vat_branchName data-to=vat_branchName data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-OTX-01"
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression="ภาษีขาย"
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_P_OTX_01_SUMVALUE
          predefine-mapping ⇒ GEN_AC_P_OTX_02_SUMVALUE
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=taxinvoice_customerName
          attribute caption=สาขาจดทะเบียน fieldname=vat_branchName
          attribute caption=ภาษีมูลค่าเพิ่ม fieldname=tax_vat_amount
          attributes filter-value_1=null filter-value_2=null filter-value_3=null name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=สินค้า fieldname=materialName
            attribute caption=ปริมาณ fieldname=quantity
        attributes data-from=itemReferenceDoc data-to=OutputTaxItem data-type=red.inf.outputtax.outputtax.OutputtaxOutputTaxItemModel
          attribute data-from=taxinvoice_txdate data-to=taxinvoice_txdate data-type=java.sql.Date isGroup=false
          attribute data-from=taxinvoice_txno data-to=taxinvoice_txno data-type=java.lang.String isGroup=false
          attribute data-from=tax_netamount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=tax_vat_amount data-to=vat_amount data-type=java.lang.Double isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=businesspartner_taxid data-to=customer_taxid data-type=java.lang.String isGroup=false
          attribute data-from=customer_vatbranch data-to=vat_branch data-type=java.lang.String isGroup=false
          attribute data-from=taxinvoice_customerCode data-to=customerCode data-type=java.lang.String isGroup=false
          attribute data-from=movementtypeCode data-to=flow_movementtypeCode data-type=java.lang.String isGroup=false
          attribute data-from=movementtypeName data-to=flow_movementtypeName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member data-type=red.inf.outputtax.outputtax.OutputtaxModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_INITIAL_OUTPUTTAX
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AC_INITIAL_OUTPUTTAX`, `GEN_AC_P_OTX_01_SUMVALUE`, `GEN_AC_P_OTX_02_SUMVALUE  `, `GEN_AC_P_Vat_Initial_OutputTax_From_SalesInvoice`, `GEN_FI_Create_OTX_BY_STX_add`, `GEN_FI_Create_OTX_BY_STX_add_SUMheader`, `GEN_FI_Create_OTX_BY_STX_delete`, `GEN_FI_Create_OTX_BY_STX_new`, `GEN_FI_UPDATE_OTX_BY_ATX_SUMheader`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

