# Taxtx —  หนังสือรับรองหักณ.ที่จ่าย (WHT) / หนังสือรับรองหักณ.ที่จ่าย (WHT)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | TaxtxFacade |
| โมดูล | FI |
| ตารางหลัก | `taxtxtaxtx` (UAT ~2 แถว) |
| รุ่นย่อย (businessdocumentextend) | QWHT,Taxtx,WHT,WHT03,WHT53 |
| ใช้ใน BP | GEN_FI_015_Taxtx, QUICK_PC_007_TAXTX |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `taxtxtaxtx` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(20) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| witholdingtax_book_no | String | varchar(64) | NO |  |  | เล่มที่/เลขที่ / witholdingtax_book_no | text | Y |  |
| witholdingtax_date | Date | date | YES |  | MUL | วันที่ออกหนังสือรับรอง / witholdingtax_date | labelDate | Y |  |
| taxform | String | varchar(64) | NO |  |  | แบบ ภ.ง.ด. / taxform | select |  | opt: taxform |
| witholdingtax_condition | String | varchar(64) | NO |  |  | การหักภาษีเงินได้หักณ.ที่จ่าย / witholdingtax_condition | select |  | opt: witholdingtax_condition |
| condition_text | String | varchar(64) | NO |  |  | ระบุการหักภาษีเงินได้หักณที่จ่าย / condition_text | text |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินที่จ่าย / pay_amount | labelNumber2pR |  |  |
| pay_amount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินที่คำนวณภาษี / pay_amount_before_vat | textNumber2p |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินภาษี / witholdingtax_amount | textNumber2p |  |  |
| vendor_name | String | varchar(64) | NO |  |  | ชื่อผู้ขาย / vendor_name | text |  |  |
| vendor_taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / vendor_taxid | text |  |  |
| vendor_vatbranch | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / vendor_vatbranch | text |  |  |
| vat_businesspartner_address | String | text | NO |  |  | ที่อยู่ผู้ขาย / vat_businesspartner_address | textarea |  |  |
| vat_businesspartner_city | String | varchar(64) | NO |  |  | จังหวัด / vat_businesspartner_city | text |  |  |
| vat_businesspartner_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / vat_businesspartner_zipcode | text |  |  |
| vat_businesspartner_country | String | varchar(64) | NO |  |  | ประเทศ / vat_businesspartner_country | text |  |  |
| vat_businesspartner_tel | String | varchar(64) | NO |  |  | เบอร์โทร / vat_businesspartner_tel | text |  |  |
| is_vat | String | varchar(64) | NO |  |  | จดทะเบียนภาษี / is_vat | text |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | NO |  |  | รหัสสาขา / branchCode | labelTextL |  |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  |  | ประเภทรายการ / movementtype | text | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(50) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| vat_branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| vat_branchCode | String | varchar(50) | NO |  |  | สาขาจดทะเบียน / vat_branch | text | Y |  |
| vat_branchName | String | varchar(64) | NO |  |  |  |  | Y |  |
| witholdingtax_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| witholdingtax_vendorCode | String | varchar(50) | NO |  |  | ชื่อบริษัท / witholdingtax_vendor | text | Y |  |
| witholdingtax_vendorName | String | varchar(64) | NO |  |  |  |  | Y |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `TAXTYPEID` decimal(10,0), `TAXTYPECODE` varchar(50), `TAXTYPENAME` varchar(64), `CREDIT_TERM` decimal(10,0), `DUEDATE` date, `COLLECTION_TYPE` varchar(64), `VAT_BRANCH` text, `MODIFIEDTIMESTAMP` timestamp, `EXCHANGE_NUMBER` varchar(64), `ACCOUNT_NUMBER` varchar(64), `NAME_TITLE` varchar(64), `WITHOLDINGTAX_EXTRA` decimal(21,5), `PAYEE_CONDITION` varchar(64), `BUSINESSENTITYID` decimal(10,0), `BUSINESSENTITYCODE` varchar(250), `BUSINESSENTITYNAME` varchar(250)

index: UNIQUE PRIMARY(id
) · taxtx_flow_refdocno_idx(FLOW_REFDOCNO
) · taxtx_index_createbyname(CREATEBYNAME
) · taxtx_index_status(STATUS
) · taxtx_index_txdate(TXDATE
) · taxtx_index_txtype(TXTYPE
) · taxtx_witholdingtax_date_idx(WITHOLDINGTAX_DATE
) · UNIQUE taxtxtaxtx_UIL(TXNO
)

### WitholdingTaxItem — `taxtxtaxtxwitholdingtaxitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| pay_amount | Double | decimal(21,5) | YES | 0.00000 |  | จำนวนเงินที่จ่าย / pay_amount | labelNumber2pR |  |  |
| pay_amount_before_vat | Double | decimal(21,5) | YES | 0.00000 |  | จำนวนเงินที่คำนวณภาษี / pay_amount_before_vat | textNumber2p |  |  |
| witholdingtax_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษี / witholdingtax_rate | eba_labelNumber2pR |  |  |
| witholdingtax_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินภาษี / witholdingtax_amount | textNumber2p |  |  |
| taxtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| taxtypeCode | String | varchar(64) | NO |  |  | หมวดภาษีหักณ ที่จ่าย / taxtype | labelText | Y |  |
| taxtypeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| witholdingtaxID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| witholdingtaxCode | String | varchar(64) | NO |  |  | ชื่อบัญชี / witholdingtax | labelText | Y |  |
| witholdingtaxName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `TAXTXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(TAXTXID
,DETAILORDERNO
) · UNIQUE TAXTX_UIL(TAXTXID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Taxtxpay_amount(){_setValue_From_Field('pay_amount', _get_Round_Number(_get_Summation_Field('pay_amount','DeleteItemFormWitholdingTaxItem')));}

/*calculate*/function Taxtxpay_amount_before_vat(){_setValue_From_Field('pay_amount_before_vat', _get_Round_Number(_get_Summation_Field('pay_amount_before_vat','DeleteItemFormWitholdingTaxItem')));}

/*calculate*/function Taxtxwitholdingtax_amount(){_setValue_From_Field('witholdingtax_amount', _get_Round_Number(_get_Summation_Field('witholdingtax_amount','DeleteItemFormWitholdingTaxItem')));}

/*calculate*/function TaxtxWitholdingTaxItemTaxtxWitholdingTaxItemwitholdingtax_amount(){_setValue_From_Field('witholdingtax_amount', _get_Round_Number((_getValue_From_Field('pay_amount_before_vat')*1.0)*(_getValue_From_Field('witholdingtax_rate')*0.01)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Taxtxwitholdingtax_amount(); }catch(Exception){}try {Taxtxpay_amount(); }catch(Exception){}try {TaxtxWitholdingTaxItemTaxtxWitholdingTaxItemwitholdingtax_amount(); }catch(Exception){}try {Taxtxpay_amount_before_vat(); }catch(Exception){}}if(field == 'DeleteItemFormWitholdingTaxItem.pay_amount'){Taxtxpay_amount();}if(field == 'DeleteItemFormWitholdingTaxItem.pay_amount_before_vat'){Taxtxpay_amount_before_vat();TaxtxWitholdingTaxItemTaxtxWitholdingTaxItemwitholdingtax_amount();Taxtxwitholdingtax_amount();}if(field == 'DeleteItemFormWitholdingTaxItem.witholdingtax_rate'){TaxtxWitholdingTaxItemTaxtxWitholdingTaxItemwitholdingtax_amount();Taxtxwitholdingtax_amount();} 
 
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

/*RecalMaster*/function recal(field) {if(field=='all'){try {TaxtxWitholdingTaxItemTaxtxWitholdingTaxItemwitholdingtax_amount(); }catch(Exception){}}if(field == 'updateMaster.witholdingtax_rate'){TaxtxWitholdingTaxItemTaxtxWitholdingTaxItemwitholdingtax_amount();}if(field == 'updateMaster.pay_amount_before_vat'){TaxtxWitholdingTaxItemTaxtxWitholdingTaxItemwitholdingtax_amount();} 
 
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
business-documents type=Taxtx
  standard
    states
    task-list
  business-document name=Taxtx type=Taxtx version=1
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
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
      attribute-member data-type=red.inf.taxtx.taxtx.TaxtxModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.taxtx.taxtx.TaxtxWitholdingTaxItemModel name=WitholdingTaxItem
  business-document name=WHT type=WHT version=1
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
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
      init-attribute-member data-type=red.inf.taxtx.taxtx.TaxtxModel inittype=many2one
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.taxtx.taxtx.TaxtxModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attribute hiddentype=hide name=user_destination
        attribute hiddentype=hide name=role_destination
        attribute hiddentype=hide name=init_type
        attribute hiddentype=hide name=createbyID
        attribute hiddentype=hide name=createbyCode
        attribute hiddentype=hide name=createbyName
        attributes class-name=red.inf.taxtx.taxtx.TaxtxWitholdingTaxItemModel name=WitholdingTaxItem
  business-document name=WHT03 type=WHT03 version=1
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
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
      attribute-member data-type=red.inf.taxtx.taxtx.TaxtxModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.taxtx.taxtx.TaxtxWitholdingTaxItemModel name=WitholdingTaxItem
  business-document name=WHT53 type=WHT53 version=1
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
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
      attribute-member data-type=red.inf.taxtx.taxtx.TaxtxModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.taxtx.taxtx.TaxtxWitholdingTaxItemModel name=WitholdingTaxItem
  business-document name=QWHT type=QWHT version=1
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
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
      init-attribute-member data-type=red.inf.taxtx.taxtx.TaxtxModel inittype=many2one
        attribute data-to=init_type data-type=java.lang.String default-value=N isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.taxtx.taxtx.TaxtxModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=user_owner
        attribute hiddentype=hide name=role_owner
        attribute hiddentype=hide name=user_destination
        attribute hiddentype=hide name=role_destination
        attribute hiddentype=hide name=init_type
        attribute hiddentype=hide name=createbyID
        attribute hiddentype=hide name=createbyCode
        attribute hiddentype=hide name=createbyName
        attributes class-name=red.inf.taxtx.taxtx.TaxtxWitholdingTaxItemModel name=WitholdingTaxItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_31_04_01_Create_Taxtx_from_STM`, `GEN_FI_Create_Taxtx_BY_PV`, `GEN_FI_P_WHT_Create_TaxTx_By_Pv`, `GEN_FI_P_WT_002_Create_Taxtx_By_Pv`, `GEN_MM_INITIAL_TAXTX`, `GEN_PC_Create_WHT_BY_GLTX`, `QPV_P_019_Create_Taxtx_BY_PV`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/taxtx/form/taxtx/taxtx/taxtxtaxtx_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, BCODE, BNAME, FORMTYPE, PAYTYPE

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.FLOWREFDOCTYPE,A.FLOWREFDOCNO,A.FLOWREFDOCDATE,B.CODE AS BCODE,B.NAME AS BNAME,A.FORMTYPE,A.PAYTYPE FROM  taxtxtaxtx A , businesspartnerbusinesspartner B WHERE  A.BUSINESSPARTNERID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/taxtx/form/taxtx/taxtx/taxtxtaxtx_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, BCODE, BNAME, FORMTYPE, PAYTYPE
- query: เหมือน `WEB-INF/jsp/taxtx/form/taxtx/taxtx/taxtxtaxtx_L.jrxml`

### `WEB-INF/jsp/taxtx/form/taxtx/taxtx/taxtxtaxtxtaxtxitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.taxtxID  FROM  taxtxtaxtxtaxtxitem A , witholdingtaxwitholdingtax B WHERE  A.WITHOLDINGTAXID = B.ID AND TAXTXID=$P{masterid}
```

### `WEB-INF/jsp/taxtx/form/taxtx/taxtx/taxtxtaxtxtaxtxitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/taxtx/form/taxtx/taxtx/taxtxtaxtxtaxtxitem_L.jrxml`

### `WEB-INF/jsp/taxtx/report/taxtx/taxtx/taxtxtaxtx_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, BCODE, BNAME, FORMTYPE, PAYTYPE
- query: เหมือน `WEB-INF/jsp/taxtx/form/taxtx/taxtx/taxtxtaxtx_L.jrxml`

### `WEB-INF/jsp/taxtx/report/taxtx/taxtx/taxtxtaxtx_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, BCODE, BNAME, FORMTYPE, PAYTYPE
- query: เหมือน `WEB-INF/jsp/taxtx/form/taxtx/taxtx/taxtxtaxtx_L.jrxml`

### `WEB-INF/jsp/taxtx/report/taxtx/taxtx/taxtxtaxtxtaxtxitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.TAXTXID  FROM  taxtxtaxtxtaxtxitem A , witholdingtaxwitholdingtax B WHERE  A.WITHOLDINGTAXID = B.ID AND TAXTXID=$P{masterid}
```

### `WEB-INF/jsp/taxtx/report/taxtx/taxtx/taxtxtaxtxtaxtxitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/taxtx/report/taxtx/taxtx/taxtxtaxtxtaxtxitem_L.jrxml`

