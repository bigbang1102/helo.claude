# Clearing — clearing / ใบปรับปรุงเจ้าหนี้ (CAP)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ClearingFacade |
| โมดูล | AC |
| ตารางหลัก | `clearingclearing` (UAT ~2 แถว) |
| รุ่นย่อย (businessdocumentextend) | CAP,CAR,CE,Clearing |
| ใช้ใน BP | GEN_FI_009, GEN_FI_009_Clearing, GEN_FI_009_Clearing_AP, GEN_FI_009_Clearing_AR, Test_GL_AP, Test_GL_AR, Test_Settlement |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `clearingclearing` (UAT ~2 แถว)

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
| post_remark | String | varchar(64) | NO |  |  | คำอธิบายรายการลงบัญชี / post_remark | labelTextL |  |  |
| ar_clearing_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงลูกหนี้ / ar_clearing_amount | labelNumber2pR |  |  |
| ap_clearing_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงเจ้าหนี้ / ap_clearing_amount | labelNumber2pR |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internalorder | String | varchar(64) | NO |  |  | InternalOrder / internalorder | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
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
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text | Y |  |
| branchName | String | varchar(64) | NO |  |  |  |  | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | ข้อมูลบริษัทตามใบกำกับภาษี / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `COST_ASSIGNMENT` varchar(64), `DISTRIBUTE_COST` varchar(64), `COSTCENTERID` decimal(10,0), `COSTCENTERCODE` varchar(64), `COSTCENTERNAME` varchar(64), `BUSINESSPARTNERID` decimal(10,0), `BUSINESSPARTNERCODE` varchar(64), `BUSINESSPARTNERNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · clearing_index_createbyname(CREATEBYNAME
) · clearing_index_status(STATUS
) · clearing_index_txdate(TXDATE
) · clearing_index_txtype(TXTYPE
) · UNIQUE clearingclearing_UIL(TXNO
)

### ARItem — `clearingclearingaritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| ar_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดหนี้เรียกเก็บ / ar_netamount_after_vat | eba_labelNumber2pR |  |  |
| ar_pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระแล้ว / ar_pay_amount | eba_labelNumber2pR |  |  |
| ar_unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างชำระ / ar_unpaid_amount | eba_labelNumber2pR |  |  |
| ar_clearing_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงลูกหนี้ / ar_clearing_amount | labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CLEARINGID` decimal(10,0), `MATERIAL` decimal(21,5), `NETAMOUNT_AFTER_VAT` decimal(21,5), `PAY_AMOUNT` decimal(21,5), `CLEARING_AMOUNT` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CLEARING_UIL(CLEARINGID
,DETAILORDERNO
) · UNIQUE PRIMARY(CLEARINGID
,DETAILORDERNO
)

### APItem — `clearingclearingapitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| ap_netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดหนี้เรียกเก็บ / ap_netamount_after_vat | eba_labelNumber2pR |  |  |
| ap_pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระแล้ว / ap_pay_amount | eba_labelNumber2pR |  |  |
| ap_unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างชำระ / ap_unpaid_amount | eba_labelNumber2pR |  |  |
| ap_clearing_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุงเจ้าหนี้ / ap_clearing_amount | labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CLEARINGID` decimal(10,0), `NETAMOUNT_AFTER_VAT` decimal(21,5), `PAY_AMOUNT` decimal(21,5), `CLEARING_AMOUNT` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CLEARING_UIL(CLEARINGID
,DETAILORDERNO
) · UNIQUE PRIMARY(CLEARINGID
,DETAILORDERNO
)

### SalesTaxInvoiceItem — `clearingclearingsalestaxinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_flow_refdoctype | labelText |  |  |
| parent_flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_flow_refdocno | labelText |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดหนี้ทั้งหมด / netamount_after_vat | eba_labelNumber2pR |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดลูกหนี้ค้างชำระ / unpaid_amount | eba_labelNumber2pR |  |  |
| clearing_amount | String | varchar(64) | NO |  |  | ยอดปรับปรุงลูกหนี้ / clearing_amount | labelText |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CLEARINGID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CLEARING_UIL(CLEARINGID
,DETAILORDERNO
) · UNIQUE PRIMARY(CLEARINGID
,DETAILORDERNO
)

### PurchaseTaxInvoiceItem — `clearingclearingpurchasetaxinvoiceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_flow_refdoctype | labelText |  |  |
| parent_flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_flow_refdocno | labelText |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดหนี้ทั้งหมด / netamount_after_vat | eba_labelNumber2pR |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดลูกหนี้ค้างชำระ / unpaid_amount | eba_labelNumber2pR |  |  |
| clearing_amount | String | varchar(64) | NO |  |  | ยอดปรับปรุงลูกหนี้ / clearing_amount | labelText |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | Itemcategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CLEARINGID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CLEARING_UIL(CLEARINGID
,DETAILORDERNO
) · UNIQUE PRIMARY(CLEARINGID
,DETAILORDERNO
)

### AttachItem — `clearingclearingattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CLEARINGID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CLEARING_UIL(CLEARINGID
,DETAILORDERNO
) · UNIQUE PRIMARY(CLEARINGID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Clearingar_clearing_amount(){_setValue_From_Field('ar_clearing_amount', _get_Summation_Field('ar_clearing_amount','DeleteItemFormARItem'));}

/*calculate*/function Clearingap_clearing_amount(){_setValue_From_Field('ap_clearing_amount', _get_Summation_Field('ap_clearing_amount','DeleteItemFormAPItem'));}

/*constrain*/function Clearingap_clearing_amountconstrain(){
try {
 if((_getValue_From_Field('ar_clearing_amount')*1.0)==(_getValue_From_Field('ap_clearing_amount')*1.0) /*clearing_not_equal_aritem_apitem*/){
  removeConstrainError('ap_clearing_amount','($ar_clearing_amount$*1.0)==($ap_clearing_amount$*1.0) /*clearing_not_equal_aritem_apitem*/');
 }else{
  addConstrainError('ap_clearing_amount','($ar_clearing_amount$*1.0)==($ap_clearing_amount$*1.0) /*clearing_not_equal_aritem_apitem*/');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Clearingap_clearing_amount(); }catch(Exception){}try {Clearingar_clearing_amount(); }catch(Exception){}}if(field == 'DeleteItemFormAPItem.ap_clearing_amount'){Clearingap_clearing_amount();}if(field == 'DeleteItemFormARItem.ar_clearing_amount'){Clearingar_clearing_amount();} 
 
 try { flushAllField('DeleteItemFormARItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormAPItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormARItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormAPItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.ap_clearing_amount') {
  Clearingap_clearing_amountconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
Clearingap_clearing_amountconstrain();/*validate*/}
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
business-documents type=Clearing
  standard
    states
    task-list
  business-document name=Clearing type=Clearing version=1
    states
    validation enable=true end-date=unbound start-date=10/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Reservation data-type=red.inf.clearing.clearing.ClearingModel documenttype-from=Reservation item-from=Master
        attribute data-from=txType data-to=inrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=inrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=inrefdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ FI_Initial_Clearing_CLAPopenitem_By_Reservation
  business-document name=CE type=CE version=1
    validation enable=true end-date=unbound start-date=10/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Reservation data-type=red.inf.clearing.clearing.ClearingModel documenttype-from=Reservation item-from=Master
        attribute data-from=txType data-to=inrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=inrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=inrefdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ FI_Initial_Clearing_CLAPopenitem_By_Reservation
    states
    hidden
      attribute-member data-type=red.inf.clearing.clearing.ClearingModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=parent_refdoctype
        attribute hiddentype=hide name=parent_refdocno
        attribute hiddentype=hide name=internal_refdoctype
        attribute hiddentype=hide name=internal_refdocno
        attributes class-name=red.inf.clearing.clearing.ClearingARItemModel name=ARItem
          attribute hiddentype=hide name=pay_amount
        attributes class-name=red.inf.clearing.clearing.ClearingAPItemModel name=APItem
        attributes class-name=red.inf.clearing.clearing.ClearingAttachItemModel name=AttachItem
  business-document name=CAP type=CAP version=1
    validation enable=true end-date=unbound start-date=10/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Reservation data-type=red.inf.clearing.clearing.ClearingModel documenttype-from=Reservation item-from=Master
        attribute data-from=txType data-to=inrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=inrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=inrefdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ FI_Initial_Clearing_CLAPopenitem_By_Reservation
    states
    hidden
      attribute-member data-type=red.inf.clearing.clearing.ClearingModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=parent_refdoctype
        attribute hiddentype=hide name=parent_refdocno
        attribute hiddentype=hide name=internal_refdoctype
        attribute hiddentype=hide name=internal_refdocno
        attributes class-name=red.inf.clearing.clearing.ClearingARItemModel name=ARItem
          attribute hiddentype=hide name=pay_amount
        attributes class-name=red.inf.clearing.clearing.ClearingAPItemModel name=APItem
        attributes class-name=red.inf.clearing.clearing.ClearingAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.clearing.clearing.ClearingARItemModel name=ARItem
        attributes class-name=red.inf.clearing.clearing.ClearingAPItemModel name=APItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_026
        attributes class-name=red.inf.clearing.clearing.ClearingSalesTaxInvoiceItemModel name=SalesTaxInvoiceItem
        attributes class-name=red.inf.clearing.clearing.ClearingPurchaseTaxInvoiceItemModel name=PurchaseTaxInvoiceItem
        attributes class-name=red.inf.clearing.clearing.ClearingAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.clearing.clearing.ClearingModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_CLEARING
  business-document name=CAR type=CAR version=1
    validation enable=true end-date=unbound start-date=10/10/2008 suspend=false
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
      init-attribute-member businessdocument-from=Reservation data-type=red.inf.clearing.clearing.ClearingModel documenttype-from=Reservation item-from=Master
        attribute data-from=txType data-to=inrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=inrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=inrefdocdate data-type=java.sql.Date isGroup=false
        predefine-mappings
          predefine-mapping ⇒ FI_Initial_Clearing_CLAPopenitem_By_Reservation
    states
    hidden
      attribute-member data-type=red.inf.clearing.clearing.ClearingModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.clearing.clearing.ClearingARItemModel name=ARItem
        attributes class-name=red.inf.clearing.clearing.ClearingAPItemModel name=APItem
        attributes class-name=red.inf.clearing.clearing.ClearingSalesTaxInvoiceItemModel name=SalesTaxInvoiceItem
        attributes class-name=red.inf.clearing.clearing.ClearingPurchaseTaxInvoiceItemModel name=PurchaseTaxInvoiceItem
        attributes class-name=red.inf.clearing.clearing.ClearingAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.clearing.clearing.ClearingARItemModel name=ARItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_025
        attributes class-name=red.inf.clearing.clearing.ClearingAPItemModel name=APItem
        attributes class-name=red.inf.clearing.clearing.ClearingSalesTaxInvoiceItemModel name=SalesTaxInvoiceItem
        attributes class-name=red.inf.clearing.clearing.ClearingPurchaseTaxInvoiceItemModel name=PurchaseTaxInvoiceItem
        attributes class-name=red.inf.clearing.clearing.ClearingAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.clearing.clearing.ClearingModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_CLEARING
```

## lookup (lookupdocument) — การเติมค่าเมื่อเลือกข้อมูลอ้างอิง

### Clearing_Lookup_APOpenitem.xml

```
lookup name=Clearing
  sent
    attribute-member data-type=red.inf.clearing.clearing.ClearingModel
      attributes class-name=red.inf.clearing.clearing.ClearingCenterItemModel fill-type=append name=CenterItem
      attributes class-name=red.inf.clearing.clearing.ClearingCLGLAccountItemModel fill-type=append name=CLGLAccountItem
      attributes class-name=red.inf.clearing.clearing.ClearingGLItemModel fill-type=append name=GLItem
      attributes class-name=red.inf.clearing.clearing.ClearingCLAROpenItemModel fill-type=append name=CLAROpenItem
      attributes class-name=red.inf.clearing.clearing.ClearingCLAPOpenItemModel fill-type=append name=CLAPOpenItem
        attribute data-type=java.lang.String name=flowrefdocno process-expression=  value-type=formula
        attribute data-type=java.lang.Integer name=refdetailorderno process-expression=  value-type=formula
  get
    attribute-member data-type=red.inf.clearing.clearing.ClearingModel lookup=$F.{"ApopenitemFacade","flowrefdocno="+$P.{"flowrefdocno"}}
      attributes class-name=red.inf.clearing.clearing.ClearingCenterItemModel fill-type=append name=CenterItem
      attributes class-name=red.inf.clearing.clearing.ClearingCLGLAccountItemModel fill-type=append name=CLGLAccountItem
      attributes class-name=red.inf.clearing.clearing.ClearingGLItemModel fill-type=append name=GLItem
      attributes class-name=red.inf.clearing.clearing.ClearingCLAROpenItemModel data-from=GLAccountItem fill-type=append name=CLAROpenItem
      attributes class-name=red.inf.clearing.clearing.ClearingCLAPOpenItemModel data-from=GLAccountItem fill-type=replace name=CLAPOpenItem
        attribute data-type=java.lang.String name=flowrefdoctype process-expression=$RESULT.{"flowrefdoctype"} value-type=formula
        attribute data-type=java.lang.String name=flowrefdocno process-expression=$RESULT.{"flowrefdocno"} value-type=formula
        attribute data-type=java.sql.Date name=flowrefdocdate process-expression=$RESULT.{"flowrefdocdate"} value-type=formula
        attribute data-type=java.lang.Double name=amount process-expression=$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]")==null?"":$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]").getProperty("amount") value-type=formula
        attribute data-type=java.lang.Double name=prepaidamount process-expression=$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]")==null?"":$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]").getProperty("payamount") value-type=formula
        attribute data-type=java.lang.String name=apopenitem_refdoctype process-expression=$RESULT.{"txType"} value-type=formula
        attribute data-type=java.lang.String name=apopenitem_refdocno process-expression=$RESULT.{"txNo"} value-type=formula
        attribute data-type=java.sql.Date name=apopenitem_refdocdate process-expression=$RESULT.{"txDate"} value-type=formula
        attribute data-type=java.lang.String name=businesspartnerCode process-expression=$RESULT.{"businesspartnerCode"} value-type=formula
        attribute data-type=java.lang.String name=businesspartnerName process-expression=$RESULT.{"businesspartnerName"} value-type=formula
        attribute data-type=java.lang.String name=glaccountCode process-expression=$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]")==null?"":$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]").getProperty("glaccountCode") value-type=formula
        attribute data-type=java.lang.String name=glaccountName process-expression=$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]")==null?"":$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]").getProperty("glaccountName") value-type=formula
```

### Clearing_Lookup_AROpenitem.xml

```
lookup name=Clearing
  sent
    attribute-member data-type=red.inf.clearing.clearing.ClearingModel
      attributes class-name=red.inf.clearing.clearing.ClearingCenterItemModel fill-type=append name=CenterItem
      attributes class-name=red.inf.clearing.clearing.ClearingCLGLAccountItemModel fill-type=append name=CLGLAccountItem
      attributes class-name=red.inf.clearing.clearing.ClearingGLItemModel fill-type=append name=GLItem
      attributes class-name=red.inf.clearing.clearing.ClearingCLAROpenItemModel fill-type=append name=CLAROpenItem
        attribute data-type=java.lang.String name=flowrefdocno process-expression=  value-type=formula
        attribute data-type=java.lang.Integer name=refdetailorderno process-expression=  value-type=formula
      attributes class-name=red.inf.clearing.clearing.ClearingCLAPOpenItemModel fill-type=append name=CLAPOpenItem
  get
    attribute-member data-type=red.inf.clearing.clearing.ClearingModel lookup=$F.{"AropenitemFacade","flowrefdocno="+$P.{"flowrefdocno"}}
      attributes class-name=red.inf.clearing.clearing.ClearingCenterItemModel fill-type=append name=CenterItem
      attributes class-name=red.inf.clearing.clearing.ClearingCLGLAccountItemModel fill-type=append name=CLGLAccountItem
      attributes class-name=red.inf.clearing.clearing.ClearingGLItemModel fill-type=append name=GLItem
      attributes class-name=red.inf.clearing.clearing.ClearingCLAROpenItemModel data-from=GLAccountItem fill-type=replace name=CLAROpenItem
        attribute data-type=java.lang.String name=flowrefdoctype process-expression=$RESULT.{"flowrefdoctype"} value-type=formula
        attribute data-type=java.lang.String name=flowrefdocno process-expression=$RESULT.{"flowrefdocno"} value-type=formula
        attribute data-type=java.sql.Date name=flowrefdocdate process-expression=$RESULT.{"flowrefdocdate"} value-type=formula
        attribute data-type=java.lang.Double name=amount process-expression=$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]")==null?"":$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]").getProperty("amount") value-type=formula
        attribute data-type=java.lang.Double name=prepaidamount process-expression=$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]")==null?"":$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]").getProperty("payamount") value-type=formula
        attribute data-type=java.lang.String name=aropenitem_refdoctype process-expression=$RESULT.{"txType"} value-type=formula
        attribute data-type=java.lang.String name=aropenitem_refdocno process-expression=$RESULT.{"txNo"} value-type=formula
        attribute data-type=java.sql.Date name=aropenitem_refdocdate process-expression=$RESULT.{"txDate"} value-type=formula
        attribute data-type=java.lang.String name=businesspartnerCode process-expression=$RESULT.{"businesspartnerCode"} value-type=formula
        attribute data-type=java.lang.String name=businesspartnerName process-expression=$RESULT.{"businesspartnerName"} value-type=formula
        attribute data-type=java.lang.String name=glaccountCode process-expression=$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]")==null?"":$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]").getProperty("glaccountCode") value-type=formula
        attribute data-type=java.lang.String name=glaccountName process-expression=$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]")==null?"":$RESULT.getProperty("GLAccountItem[refdetailorderno="+$P.{"refdetailorderno"}+"]").getProperty("glaccountName") value-type=formula
      attributes class-name=red.inf.clearing.clearing.ClearingCLAPOpenItemModel fill-type=append name=CLAPOpenItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`AC_Update_Clearing_GLITEM`, `F_36_01_01_Update_Clearing_AfterCreate`, `F_36_04_01_Create_ClearingAP_STM`, `F_36_04_02_Create_ClearingAR_STM`, `F_36_04_03_Create_ClearingAP5_STM`, `F_36_04_04_Create_ClearingAR5_STM`, `GEN_FI_CREATE_CLEARING_BY_AP`, `GEN_FI_CREATE_CLEARING_BY_AR`, `GEN_FI_CREATE_CLEARING_BY_PV_AP`, `GEN_FI_CREATE_CLEARING_BY_RV_AR`, `GEN_FI_INITIAL_CLEARING`, `GEN_FI_Update_AfterUpdate_Create_CAP`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/clearing/form/clearing/clearing/clearingclearing_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, INREFDOCTYPE, INREFDOCNO, INREFDOCDATE, EXREFDOCTYPE, EXREFDOCNO, EXREFDOCDATE, DESCRIPTION, ARAMOUNT, APAMOUNT, GLAMOUNT

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.INREFDOCTYPE,A.INREFDOCNO,A.INREFDOCDATE,A.EXREFDOCTYPE,A.EXREFDOCNO,A.EXREFDOCDATE,A.DESCRIPTION,A.ARAMOUNT,A.APAMOUNT,A.GLAMOUNT FROM  clearingclearing A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/clearing/form/clearing/clearing/clearingclearing_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, INREFDOCTYPE, INREFDOCNO, INREFDOCDATE, EXREFDOCTYPE, EXREFDOCNO, EXREFDOCDATE, DESCRIPTION, ARAMOUNT, APAMOUNT, GLAMOUNT
- query: เหมือน `WEB-INF/jsp/clearing/form/clearing/clearing/clearingclearing_L.jrxml`

### `WEB-INF/jsp/clearing/form/clearing/clearing/clearingclearingclapopenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.clearingID  FROM  clearingclearingclapopenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND CLEARINGID=$P{masterid}
```

### `WEB-INF/jsp/clearing/form/clearing/clearing/clearingclearingclapopenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/clearing/form/clearing/clearing/clearingclearingclapopenitem_L.jrxml`

### `WEB-INF/jsp/clearing/form/clearing/clearing/clearingclearingclaropenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.clearingID  FROM  clearingclearingclaropenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND CLEARINGID=$P{masterid}
```

### `WEB-INF/jsp/clearing/form/clearing/clearing/clearingclearingclaropenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/clearing/form/clearing/clearing/clearingclearingclaropenitem_L.jrxml`

### `WEB-INF/jsp/clearing/form/clearing/clearing/clearingclearingclglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.clearingID  FROM  clearingclearingclglitem A , glaccountglaccount B WHERE  A.GLACCOUNTID = B.ID AND CLEARINGID=$P{masterid}
```

### `WEB-INF/jsp/clearing/form/clearing/clearing/clearingclearingclglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/clearing/form/clearing/clearing/clearingclearingclglitem_L.jrxml`

### `WEB-INF/jsp/clearing/report/clearing/clearing/clearingclearing_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, INREFDOCTYPE, INREFDOCNO, INREFDOCDATE, EXREFDOCTYPE, EXREFDOCNO, EXREFDOCDATE, DESCRIPTION, ARAMOUNT, APAMOUNT, GLAMOUNT
- query: เหมือน `WEB-INF/jsp/clearing/form/clearing/clearing/clearingclearing_L.jrxml`

### `WEB-INF/jsp/clearing/report/clearing/clearing/clearingclearing_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, INREFDOCTYPE, INREFDOCNO, INREFDOCDATE, EXREFDOCTYPE, EXREFDOCNO, EXREFDOCDATE, DESCRIPTION, ARAMOUNT, APAMOUNT, GLAMOUNT
- query: เหมือน `WEB-INF/jsp/clearing/form/clearing/clearing/clearingclearing_L.jrxml`

### `WEB-INF/jsp/clearing/report/clearing/clearing/clearingclearingclapopenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CLEARINGID  FROM  clearingclearingclapopenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND CLEARINGID=$P{masterid}
```

### `WEB-INF/jsp/clearing/report/clearing/clearing/clearingclearingclapopenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/clearing/report/clearing/clearing/clearingclearingclapopenitem_L.jrxml`

### `WEB-INF/jsp/clearing/report/clearing/clearing/clearingclearingclaropenitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CLEARINGID  FROM  clearingclearingclaropenitem A , businesspartnerbusinesspartner B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND CLEARINGID=$P{masterid}
```

### `WEB-INF/jsp/clearing/report/clearing/clearing/clearingclearingclaropenitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/clearing/report/clearing/clearing/clearingclearingclaropenitem_L.jrxml`

### `WEB-INF/jsp/clearing/report/clearing/clearing/clearingclearingclglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CLEARINGID  FROM  clearingclearingclglitem A , glaccountglaccount B WHERE  A.GLACCOUNTID = B.ID AND CLEARINGID=$P{masterid}
```

### `WEB-INF/jsp/clearing/report/clearing/clearing/clearingclearingclglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/clearing/report/clearing/clearing/clearingclearingclglitem_L.jrxml`

