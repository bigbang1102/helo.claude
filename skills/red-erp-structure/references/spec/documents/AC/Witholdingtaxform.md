# Witholdingtaxform —  ใบนำส่งภาษีหัก.ที่จ่าย (WF) / ใบนำส่งภาษีหักณ.ที่จ่าย (WF)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | WitholdingtaxformFacade |
| โมดูล | AC |
| ตารางหลัก | `witholdingtaxformwitholdingtaxform` (UAT ~1 แถว) |
| รุ่นย่อย (businessdocumentextend) | WF,WHTForm,WHTForm03,WHTForm53,Witholdingtaxform |
| ใช้ใน BP | GEN_AC_004, GEN_AC_004_WitholdingTaxForm |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `witholdingtaxformwitholdingtaxform` (UAT ~1 แถว)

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
| submittype | String | varchar(64) | NO |  |  | ประเภทการยื่น | select |  | opt: submittype |
| taxform | String | varchar(64) | NO |  |  | แบบ ภ.ง.ด. | select |  | opt: taxform |
| submitcount | Integer | decimal(10,0) | NO | 0 |  | ยื่นครั้งที่ | textNumber |  |  |
| vat_year | Integer | decimal(10,0) | YES | 0 |  | ปีที่นำส่ง | textNumber |  |  |
| vat_month | Integer | decimal(10,0) | YES | 0 |  | สำหรับเดือนภาษี | textNumber |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | รวมยอดเงินได้ | labelNumber2pR |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | รวมยอดภาษีนำส่ง | labelNumber2pR |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น | select |  | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / Code | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / Name | labelTextL | Y |  |
| vat_branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_branchCode | String | varchar(64) | NO |  |  | สาขาจดทะเบียน | text |  |  |
| vat_branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | รหัสประเภทงานเอกสาร / Code | labelTextL | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  | ชื่อประเภทงานเอกสาร / Name | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp, `VAT_BRANCH` varchar(64)

index: UNIQUE PRIMARY(id
) · witholdingtaxform_index_status(STATUS
) · witholdingtaxform_index_txdate(TXDATE
) · witholdingtaxform_index_txtype(TXTYPE
) · UNIQUE witholdingtaxformwitholdingtaxform_UIL(TXNO
)

### WitholdingTaxItem — `witholdingtaxformwitholdingtaxformwitholdingtaxitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| witholdingtax_book_no | String | varchar(64) | YES |  |  | เล่มที่/เลขที่ | labelText | Y |  |
| witholdingtax_date | Date | date | NO |  |  | วันที่ออกหนังสือรับรอง | labelDate |  |  |
| witholdingtax_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราหักณ.ที่จ่าย | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | รวมยอดเงินได้ | labelNumber2pR |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | รวมยอดภาษีนำส่ง | labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน | text |  |  |
| witholdingtax_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtax_vendorCode | String | varchar(64) | NO |  |  | รหัสเจ้าหนี้/ผู้ถูกหัก | labelText |  |  |
| witholdingtax_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| taxtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxtypeCode | String | varchar(64) | NO |  |  | หมวดภาษีหักณ ที่จ่าย | labelText |  |  |
| taxtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtaxID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| witholdingtaxCode | String | varchar(64) | NO |  |  | ประเภทเงินได้ | labelText |  |  |
| witholdingtaxName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `WITHOLDINGTAXFORMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(WITHOLDINGTAXFORMID
,DETAILORDERNO
) · UNIQUE WITHOLDINGTAXFORM_UIL(WITHOLDINGTAXFORMID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Witholdingtaxformnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Round_Number(_get_Summation_Field('netamount_before_vat','DeleteItemFormWitholdingTaxItem')));}

/*calculate*/function Witholdingtaxformwitholdingtax_amount(){_setValue_From_Field('witholdingtax_amount', _get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Witholdingtaxformwitholdingtax_amount(); }catch(Exception){}try {Witholdingtaxformnetamount_before_vat(); }catch(Exception){}}if(field == 'DeleteItemFormWitholdingTaxItem.netamount_before_vat'){Witholdingtaxformnetamount_before_vat();}if(field == 'DeleteItemFormWitholdingTaxItem.witholdingtax_amount'){Witholdingtaxformwitholdingtax_amount();} 
 
 try { flushAllField('DeleteItemFormWitholdingTaxItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormWitholdingTaxItem'); } catch (Exception){ } 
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
business-documents type=Witholdingtaxform
  standard
    states
    task-list
  business-document name=Witholdingtaxform type=Witholdingtaxform version=1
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
    states
    hidden
      attribute-member data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformWitholdingTaxItemModel name=WitholdingTaxItem
  business-document name=WHTForm type=WHTForm version=1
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
      init-attribute-member businessdocument-from=WHT data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformModel documenttype-from=Taxtx inittype=many2one item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_P_WHT_Initial_WitholdingTaxForm
        init-attribute-display
          attribute caption=เลขที่ใบหักณ.ที่จ่าย fieldname=witholdingtax_book_no
          attribute caption=วันที่หัก fieldname=witholdingtax_date
          attribute caption=ผู้ขาย fieldname=witholdingtax_vendorName
          attribute caption=ภาษีนำส่ง fieldname=witholdingtax_amount
        attributes data-from=itemReferenceDoc data-to=WitholdingTaxItem data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformWitholdingTaxItemModel
          attribute data-from=witholdingtax_book_no data-to=witholdingtax_book_no data-type=java.lang.String isGroup=false
          attribute data-from=witholdingtax_date data-to=witholdingtax_date data-type=java.sql.Date isGroup=false
          attribute data-from=pay_amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=witholdingtax_amount data-to=witholdingtax_amount data-type=java.lang.Double isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=witholdingtax_vendorCode data-to=witholdingtax_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=witholdingtax_vendorName data-to=witholdingtax_vendorName data-type=java.lang.String isGroup=false
          attribute data-from=taxtypeCode data-to=taxtypeCode data-type=java.lang.String isGroup=false
          attribute data-from=taxtypeName data-to=taxtypeName data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=txNo
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attributes class-name=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformWitholdingTaxItemModel name=WitholdingTaxItem
  business-document name=WHTForm03 type=WHTForm03 version=1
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
      init-attribute-member businessdocument-from=WHT data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformModel documenttype-from=Taxtx inittype=many2one item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_P_WHT_Initial_WitholdingTaxForm
        init-attribute-display
          attribute caption=เลขที่ใบหักณ.ที่จ่าย fieldname=witholdingtax_book_no
          attribute caption=วันที่หัก fieldname=witholdingtax_date
          attribute caption=ผู้ขาย fieldname=witholdingtax_vendorName
          attribute caption=ภาษีนำส่ง fieldname=witholdingtax_amount
        attributes data-from=itemReferenceDoc data-to=WitholdingTaxItem data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformWitholdingTaxItemModel
          attribute data-from=witholdingtax_book_no data-to=witholdingtax_book_no data-type=java.lang.String isGroup=false
          attribute data-from=witholdingtax_date data-to=witholdingtax_date data-type=java.sql.Date isGroup=false
          attribute data-from=pay_amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=witholdingtax_amount data-to=witholdingtax_amount data-type=java.lang.Double isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=witholdingtax_vendorCode data-to=witholdingtax_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=witholdingtax_vendorName data-to=witholdingtax_vendorName data-type=java.lang.String isGroup=false
          attribute data-from=taxtypeCode data-to=taxtypeCode data-type=java.lang.String isGroup=false
          attribute data-from=taxtypeName data-to=taxtypeName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=WHT03 data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformModel documenttype-from=Taxtx inittype=many2one item-from=Master
        attribute data-to=vat_year data-type=java.lang.Integer isGroup=false process-expression=$M.getDate("txDate").getYear()+1900
        attribute data-to=vat_month data-type=java.lang.Integer isGroup=false process-expression=$M.getDate("txDate").getMonth()+1
        attribute data-to=taxform data-type=java.lang.String isGroup=false process-expression=$M.getString("taxform")
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformWitholdingTaxItemModel
          attribute data-to=witholdingtax_book_no data-type=java.lang.String isGroup=false process-expression=$M.getString("witholdingtax_book_no")
          attribute data-to=witholdingtax_date data-type=java.sql.Date isGroup=false process-expression=$M.getDate("witholdingtax_date")
          attribute data-from=witholdingtax_rate data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false
          attribute data-from=pay_amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=witholdingtax_amount data-to=witholdingtax_amount data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
          attribute data-to=witholdingtax_vendorCode data-type=java.lang.String isGroup=false process-expression=$M.getString("witholdingtax_vendorCode")
          attribute data-to=witholdingtax_vendorName data-type=java.lang.String isGroup=false process-expression=$M.getString("witholdingtax_vendorName")
          attribute data-to=taxtypeCode data-type=java.lang.String isGroup=false process-expression=$M.getString("taxtypeCode")
          attribute data-to=taxtypeName data-type=java.lang.String isGroup=false process-expression=$M.getString("taxtypeName")
          attribute data-from=witholdingtaxCode data-to=witholdingtaxCode data-type=java.lang.String isGroup=false
          attribute data-from=witholdingtaxName data-to=witholdingtaxName data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformModel
        attribute hiddentype=hide name=txNo
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformWitholdingTaxItemModel name=WitholdingTaxItem
  business-document name=WHTForm53 type=WHTForm53 version=1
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
      init-attribute-member businessdocument-from=WHT data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformModel documenttype-from=Taxtx inittype=many2one item-from=Master
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_P_WHT_Initial_WitholdingTaxForm
        init-attribute-display
          attribute caption=เลขที่ใบหักณ.ที่จ่าย fieldname=witholdingtax_book_no
          attribute caption=วันที่หัก fieldname=witholdingtax_date
          attribute caption=ผู้ขาย fieldname=witholdingtax_vendorName
          attribute caption=ภาษีนำส่ง fieldname=witholdingtax_amount
        attributes data-from=itemReferenceDoc data-to=WitholdingTaxItem data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformWitholdingTaxItemModel
          attribute data-from=witholdingtax_book_no data-to=witholdingtax_book_no data-type=java.lang.String isGroup=false
          attribute data-from=witholdingtax_date data-to=witholdingtax_date data-type=java.sql.Date isGroup=false
          attribute data-from=pay_amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=witholdingtax_amount data-to=witholdingtax_amount data-type=java.lang.Double isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=witholdingtax_vendorCode data-to=witholdingtax_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=witholdingtax_vendorName data-to=witholdingtax_vendorName data-type=java.lang.String isGroup=false
          attribute data-from=taxtypeCode data-to=taxtypeCode data-type=java.lang.String isGroup=false
          attribute data-from=taxtypeName data-to=taxtypeName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=WHT53 data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformModel documenttype-from=Taxtx inittype=many2one item-from=Master
        attribute data-to=vat_year data-type=java.lang.Integer isGroup=false process-expression=$M.getDate("txDate").getYear()+1900
        attribute data-to=vat_month data-type=java.lang.Integer isGroup=false process-expression=$M.getDate("txDate").getMonth()+1
        attribute data-to=taxform data-type=java.lang.String isGroup=false process-expression=$M.getString("taxform")
        attributes data-from=WitholdingTaxItem data-to=WitholdingTaxItem data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformWitholdingTaxItemModel
          attribute data-to=witholdingtax_book_no data-type=java.lang.String isGroup=false process-expression=$M.getString("witholdingtax_book_no")
          attribute data-to=witholdingtax_date data-type=java.sql.Date isGroup=false process-expression=$M.getDate("witholdingtax_date")
          attribute data-from=witholdingtax_rate data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false
          attribute data-from=pay_amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=witholdingtax_amount data-to=witholdingtax_amount data-type=java.lang.Double isGroup=false
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
          attribute data-to=witholdingtax_vendorCode data-type=java.lang.String isGroup=false process-expression=$M.getString("witholdingtax_vendorCode")
          attribute data-to=witholdingtax_vendorName data-type=java.lang.String isGroup=false process-expression=$M.getString("witholdingtax_vendorName")
          attribute data-to=taxtypeCode data-type=java.lang.String isGroup=false process-expression=$M.getString("taxtypeCode")
          attribute data-to=taxtypeName data-type=java.lang.String isGroup=false process-expression=$M.getString("taxtypeName")
          attribute data-from=witholdingtaxCode data-to=witholdingtaxCode data-type=java.lang.String isGroup=false
          attribute data-from=witholdingtaxName data-to=witholdingtaxName data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformModel
        attribute hiddentype=hide name=txNo
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformWitholdingTaxItemModel name=WitholdingTaxItem
  business-document name=WF type=WF version=1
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
    states
    hidden
      attribute-member data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformWitholdingTaxItemModel name=WitholdingTaxItem
    init-attribute
      init-attribute-member businessdocument-from=WHT data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformModel documenttype-from=Taxtx inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=taxform data-type=java.lang.String isGroup=false process-expression=$M.getString("movementtypeCode").equals("WHT-01")?"3":"53"
        attribute data-to=vat_year data-type=java.lang.Integer isGroup=false process-expression=$M.getDate("txDate").getYear()+1900
        attribute data-to=vat_month data-type=java.lang.Integer isGroup=false process-expression=$M.getDate("txDate").getMonth()+1
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "WF" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "WF" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "WF" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-from=vat_branchCode data-to=vat_branchCode data-type=java.lang.String isGroup=false
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "WF" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "WF" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "WF" , $M.{"document_categoryCode"})}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_P_WF_01_SUMVALUE
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขาจดทะเบียน fieldname=vat_branchName
          attribute caption=เลขที่ใบหักณ.ที่จ่าย fieldname=witholdingtax_book_no
          attribute caption=วันที่หัก fieldname=witholdingtax_date
          attribute caption=ผู้ขาย fieldname=witholdingtax_vendorName
          attribute caption=ภาษีนำส่ง fieldname=witholdingtax_amount
          attribute caption=แบบ ภ.ง.ด. fieldname=taxform
          attributes name=WitholdingTaxItem
            attribute caption=หมวดภาษีหักณที่จ่าย fieldname=witholdingtaxName
            attribute caption=จำนวนเงินภาษ๊ fieldname=witholdingtax_amount
        attributes data-from=itemReferenceDoc data-to=WitholdingTaxItem data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformWitholdingTaxItemModel
          attribute data-from=witholdingtax_book_no data-to=witholdingtax_book_no data-type=java.lang.String isGroup=false
          attribute data-from=witholdingtax_date data-to=witholdingtax_date data-type=java.sql.Date isGroup=false
          attribute data-to=witholdingtax_rate data-type=java.lang.Double isGroup=false process-expression=($ITEM.getDouble("witholdingtax_amount")*100)/$ITEM.getDouble("pay_amount_before_vat")
          attribute data-from=pay_amount_before_vat data-to=netamount_before_vat data-type=java.lang.Double isGroup=false
          attribute data-from=witholdingtax_amount data-to=witholdingtax_amount data-type=java.lang.Double isGroup=false
          attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=witholdingtax_vendorCode data-to=witholdingtax_vendorCode data-type=java.lang.String isGroup=false
          attribute data-from=witholdingtax_vendorName data-to=witholdingtax_vendorName data-type=java.lang.String isGroup=false
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AC_P_WF_01_SUMVALUE`, `GEN_FI_Create_WF_BY_WHT_add`, `GEN_FI_Create_WF_BY_WHT_add_SUMheader`, `GEN_FI_Create_WF_BY_WHT_delete`, `GEN_FI_Create_WF_BY_WHT_new`, `GEN_FI_DELETE_WF_BY_PV`, `GEN_FI_DELETE_WF_BY_PV_SumHeader`, `GEN_FI_M_Update_AWF_add`, `GEN_FI_M_Update_AWF_delete`, `GEN_FI_UPDATE_WF_from_AWF_SUMheader`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

