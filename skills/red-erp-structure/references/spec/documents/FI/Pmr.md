# Pmr — fi-PMR / ใบรับวางบิล (PMR)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PmrFacade |
| โมดูล | FI |
| ตารางหลัก | `pmrpmr` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | BL,PMR,Pmr |
| ใช้ใน BP | GEN_FI_003_PMR |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `pmrpmr` (UAT ~0 แถว)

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
| credit_term | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม (not have) / credit_term | textNumber |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | textDate |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างชำระ / unpaid_amount | labelNumber2pR |  |  |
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
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  | MUL | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | รหัสผู้ขาย / vat_businesspartnerCode | labelTextL |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  | MUL | ชื่อผู้ขาย / vat_businesspartnerName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `DEPARTMENTID` decimal(10,0), `DEPARTMENTCODE` varchar(64), `DEPARTMENTNAME` varchar(64), `BUSINESSPARTNERID` decimal(10,0), `BUSINESSPARTNERCODE` varchar(64), `BUSINESSPARTNERNAME` varchar(64), `COLLECTION_TYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · pmr_index_branchname(BRANCHNAME
) · pmr_index_createbyname(CREATEBYNAME
) · pmr_index_partner(BUSINESSPARTNERNAME
) · pmr_index_status(STATUS
) · pmr_index_txdate(TXDATE
) · pmr_index_txtype(TXTYPE
) · pmr_index_vatpartner(VAT_BUSINESSPARTNERNAME
) · UNIQUE pmrpmr_UIL(TXNO
)

### InvoiceItem — `pmrpmrinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรวมภาษีมูลค่าเพิ่ม / netamount_after_vat | labelNumber2pR |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างชำระ / unpaid_amount | labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PMRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PMR_UIL(PMRID
,DETAILORDERNO
) · UNIQUE PRIMARY(PMRID
,DETAILORDERNO
)

### AttachItem — `pmrpmrattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attach_file | String | varchar(64) | NO |  |  | ไฟล์แนบ / attach_file | labelText |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| attach_date | Date | date | NO |  |  | วันที่แนบ / attach_date | labelDate |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PMRID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PMR_UIL(PMRID
,DETAILORDERNO
) · UNIQUE PRIMARY(PMRID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Pmrunpaid_amount(){_setValue_From_Field('unpaid_amount', _get_Round_Number(_get_Summation_Field('unpaid_amount','DeleteItemFormInvoiceItem')));}

/*calculate*/function Pmrduedate(){_setValue_From_Field('duedate', DATEADD((_getValue_From_Field('txDate')), (_getValue_From_Field('credit_term')*1.0)));}

/*calculate*/function Pmrnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(_get_Summation_Field('netamount_after_vat','DeleteItemFormInvoiceItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Pmrnetamount_after_vat(); }catch(Exception){}try {Pmrduedate(); }catch(Exception){}try {Pmrunpaid_amount(); }catch(Exception){}}if(field == 'updateMaster.txDate'){Pmrduedate();}if(field == 'DeleteItemFormInvoiceItem.netamount_after_vat'){Pmrnetamount_after_vat();}if(field == 'DeleteItemFormInvoiceItem.unpaid_amount'){Pmrunpaid_amount();}if(field == 'updateMaster.credit_term'){Pmrduedate();} 
 
 try { flushAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormInvoiceItem'); } catch (Exception){ } 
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
business-documents type=Pmr
  standard
    states
    task-list
  business-document name=Pmr type=Pmr version=1
    states
    validation enable=true end-date=unbound start-date=10/03/2015 suspend=false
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
        attributes class-name=red.inf.pmr.pmr.PmrInvoiceItemModel name=InvoiceItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.pmr.pmr.PmrAttachItemModel name=AttachItem
  business-document name=BL type=BL version=1
    states
    validation enable=true end-date=unbound start-date=10/03/2015 suspend=false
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
  business-document name=PMR type=PMR version=1
    validation enable=true end-date=unbound start-date=10/03/2015 suspend=false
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
    init-attribute
      init-attribute-member businessdocument-from=AP data-type=red.inf.pmr.pmr.PmrModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attributes data-from=itemReferenceDoc data-to=InvoiceItem data-type=red.inf.pmr.pmr.PmrInvoiceItemModel
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-from=netamount_after_vat data-to=unpaid_amount data-type=java.lang.Double isGroup=false
          attribute data-to=status data-type=java.lang.String default-value=0 isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.pmr.pmr.PmrModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.pmr.pmr.PmrInvoiceItemModel name=InvoiceItem
        attributes class-name=red.inf.pmr.pmr.PmrAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=PTX data-type=red.inf.pmr.pmr.PmrModel documenttype-from=Purchasetaxinvoice inittype=many2one item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "PMR" , $M.{"movementtypeCode"})
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=taxinvoice_vendorCode data-to=vat_businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=taxinvoice_vendorName data-to=vat_businesspartnerName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_PMR_Sumvalue_toHeader
        init-attribute-display
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=วันที่กำหนดชำระ fieldname=duedate
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=มูลค่า fieldname=tax_netamount_after_vat
          attribute caption=หมายเหตุ fieldname=remark
          attributes name=MaterialItem
            attribute caption=ลำดับที่ fieldname=detailOrderNo
            attribute caption=รหัส fieldname=materialCode
            attribute caption=รายการ fieldname=materialName
            attribute caption=จำนวนเงิน fieldname=netamount_after_vat
        attributes data-from=itemReferenceDoc data-to=InvoiceItem data-type=red.inf.pmr.pmr.PmrInvoiceItemModel
          attribute data-from=tax_netamount_after_vat data-to=netamount_after_vat data-type=java.lang.Double isGroup=false
          attribute data-to=unpaid_amount data-type=java.lang.Double isGroup=false process-expression=$ITEM.{"tax_netamount_after_vat"}-$ITEM.{"pay_amount"}
          attribute data-to=status data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
    init-attribute
      init-attribute-member data-type=red.inf.pmr.pmr.PmrModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_PMR
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_INITIAL_PMR`, `GEN_FI_PMR_Sumvalue_toHeader`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

