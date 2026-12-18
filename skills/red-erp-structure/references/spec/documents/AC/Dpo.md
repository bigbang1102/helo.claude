# Dpo — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | DpoFacade |
| โมดูล | AC |
| ตารางหลัก | `dpodpo` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `dpodpo` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | text | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | labelText |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | labelDate |  |  |
| postdate | Date | date | NO |  |  | วันที่ลงบัญชี / postdate | textDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินเรียกเก็บ / amount | labelNumber2pR |  |  |
| fee_amount | Double | (ไม่มีคอลัมน์) |  |  |  | ค่าธรรมเนียม / fee_amount | labelNumber2pR |  |  |
| netamount | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนเงินสุทธิ / netamount | labelNumber2pR |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | (ไม่มีคอลัมน์) |  |  |  | สาขา / branch | text |  |  |
| branchName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| payee_bankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payee_bankbookCode | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่บัญชีธนาคารผู้รับเงิน / payee_bankbook | labelText |  |  |
| payee_bankbookName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REFTYPE` varchar(50), `REFID` decimal(10,0), `REMOVESTATUS` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE dpodpo_UIL(TXNO
)

### ArmediumItem — `dpodpoarmediumitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymentmethod | String | varchar(64) | NO |  |  | วิธีการชำระเงิน / paymentmethod | select |  | opt: paymentmethod |
| cheque_lotno | String | varchar(64) | NO |  |  | เล่มที่เช็ค / cheque_lotno | labelText |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเอกสาร / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | labelText |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / paymedium_date | labelDate |  |  |
| payee_bankbook_type | String | varchar(64) | NO |  |  | ประเภทบัญชีผู้รับเงิน / payee_bankbook_type | select |  | opt: payee_bankbook_type |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินเรียกเก็บ / amount | labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | labelText |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | labelDate |  |  |
| parent_flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารการรับ / parent_flow_refdoctype | labelText |  |  |
| parent_flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารการรับ / parent_flow_refdocno | labelText |  |  |
| parent_flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารการรับ / parent_flow_refdocdate | labelDate |  |  |
| payee_bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payee_bankCode | String | (ไม่มีคอลัมน์) |  |  |  | ธนาคารผู้รับเงิน / payee_bank | labelText |  |  |
| payee_bankName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| payee_bankbranchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payee_bankbranchCode | String | (ไม่มีคอลัมน์) |  |  |  | สาขาธนาคารผู้รับเงิน / payee_bankbranch | labelText |  |  |
| payee_bankbranchName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| payee_bankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payee_bankbookCode | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่บัญชีธนาคารผู้รับเงิน / payee_bankbook | labelText |  |  |
| payee_bankbookName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payeeCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้รับเงิน / payee | labelText |  |  |
| payeeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DPOID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DPO_UIL(DPOID
,DETAILORDERNO
) · UNIQUE PRIMARY(DPOID
,DETAILORDERNO
)

### GLItem — `dpodpoglitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | Double | decimal(21,5) | NO | 0.00000 |  | เดบิต / dr | eba_labelNumber2pR |  |  |
| cr | Double | decimal(21,5) | NO | 0.00000 |  | เครดิต / cr | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสบัญชี / glaccount | labelText |  |  |
| glaccountName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| posting_typeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| posting_typeCode | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทการลงบัญชี / posting_type | labelText |  |  |
| posting_typeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| vendor_accountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendor_accountCode | String | (ไม่มีคอลัมน์) |  |  |  | กลุ่มผู้ขาย / vendor_account | labelText |  |  |
| vendor_accountName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| customer_accountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customer_accountCode | String | (ไม่มีคอลัมน์) |  |  |  | กลุ่มผู้ซื้อ / customer_account | labelText |  |  |
| customer_accountName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | (ไม่มีคอลัมน์) |  |  |  | สกุลเงิน / currency | labelText |  |  |
| currencyName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DPOID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DPO_UIL(DPOID
,DETAILORDERNO
) · UNIQUE PRIMARY(DPOID
,DETAILORDERNO
)

### FeeItem — `dpodpofeeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิก่อนภาษี / netamount_before_vat | eba_labelNumber2pR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม (%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม (บาท) / vat_amount | eba_labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิหลังภาษี / netamount_after_vat | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | รายการ / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DPOID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DPO_UIL(DPOID
,DETAILORDERNO
) · UNIQUE PRIMARY(DPOID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function DpoFeeItemDpoFeeItemvat_amount(){_setValue_From_Field('vat_amount', (_getValue_From_Field('netamount_before_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0)*0.01);}

function DpoFeeItemDpoFeeItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', (_getValue_From_Field('netamount_before_vat')*1.0)+((_getValue_From_Field('netamount_before_vat')*1.0)*(_getValue_From_Field('vat_rate')*1.0)*0.01));}

function recal(field) {if(field=='all'){try {DpoFeeItemDpoFeeItemnetamount_after_vat(); }catch(Exception){}try {Dpoamount(); }catch(Exception){}try {DpoFeeItemDpoFeeItemvat_amount(); }catch(Exception){}try {Dpofee_amount(); }catch(Exception){}try {Dponetamount(); }catch(Exception){}}if(field == 'DeleteItemFormFeeItem.netamount_before_vat'){DpoFeeItemDpoFeeItemvat_amount();DpoFeeItemDpoFeeItemnetamount_after_vat();Dponetamount();Dpofee_amount();}if(field == 'DeleteItemFormArmediumItem.amount'){Dpoamount();Dponetamount();}if(field == 'DeleteItemFormFeeItem.vat_rate'){DpoFeeItemDpoFeeItemvat_amount();DpoFeeItemDpoFeeItemnetamount_after_vat();Dponetamount();Dpofee_amount();} 
 
 try { flushAllField('DeleteItemFormFeeItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormArmediumItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormFeeItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormArmediumItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function Dpoamount(){_setValue_From_Field('amount', _get_Summation_Field('amount','DeleteItemFormArmediumItem'));}

function Dponetamount(){_setValue_From_Field('netamount', _get_Summation_Field('amount','DeleteItemFormArmediumItem')-_get_Summation_Field('netamount_after_vat','DeleteItemFormFeeItem'));}

function Dpofee_amount(){_setValue_From_Field('fee_amount', _get_Summation_Field('netamount_after_vat','DeleteItemFormFeeItem'));}

function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function recal(field) {if(field=='all'){try {DpoFeeItemDpoFeeItemnetamount_after_vat(); }catch(Exception){}try {DpoFeeItemDpoFeeItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){DpoFeeItemDpoFeeItemvat_amount();DpoFeeItemDpoFeeItemnetamount_after_vat();}if(field == 'updateMaster.netamount_before_vat'){DpoFeeItemDpoFeeItemvat_amount();DpoFeeItemDpoFeeItemnetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
 function validateConstain() {
}
 function viewConstain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Dpo
  standard
    states
    task-list
  business-document name=Dpo type=Dpo version=1
    states
    validation enable=true end-date=unbound start-date=06/05/2010 suspend=false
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
      init-attribute-member businessdocument-from=Armedium data-type=red.inf.dpo.dpo.DpoModel documenttype-from=Armedium inittype=many2one item-from=Master
        attributes data-from=itemReferenceDoc data-to=ArmediumItem data-type=red.inf.dpo.dpo.DpoArmediumItemModel
          attribute data-from=paymenttype data-to=paymentmethod data-type=java.lang.String isGroup=false
          attribute data-from=mediumtype data-to=paymedium_type data-type=java.lang.String isGroup=false
          attribute data-from=mediumno data-to=paymedium_code data-type=java.lang.String isGroup=false
          attribute data-from=mediumdate data-to=paymedium_date data-type=java.sql.Date isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
          attribute data-from=flowrefdoctype data-to=parent_flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flowrefdocno data-to=parent_flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=flowrefdocdate data-to=parent_flow_refdocdate data-type=java.sql.Date isGroup=false
          attribute data-from=mediumbankbookCode data-to=payee_bankbookCode data-type=java.lang.String isGroup=false
          attribute data-from=mediumbankbookName data-to=payee_bankbookName data-type=java.lang.String isGroup=false
          attribute data-from=businesspartnerCode data-to=payeeCode data-type=java.lang.String isGroup=false
          attribute data-from=businesspartnerName data-to=payeeName data-type=java.lang.String isGroup=false
```

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/dpo/form/dpo/dpo/dpodpo_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, AMOUNT, FEE_AMOUNT, NETAMOUNT

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.AMOUNT,A.FEE_AMOUNT,A.NETAMOUNT FROM  dpodpo A , bankbookbankbook B, branchbranch C WHERE  A.BRANCHID = C.ID AND  A.PAYEE_BANKBOOKID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/dpo/form/dpo/dpo/dpodpo_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, AMOUNT, FEE_AMOUNT, NETAMOUNT
- query: เหมือน `WEB-INF/jsp/dpo/form/dpo/dpo/dpodpo_L.jrxml`

### `WEB-INF/jsp/dpo/form/dpo/dpo/dpodpoarmediumitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.dpoID  FROM  dpodpoarmediumitem A , businesspartnerbusinesspartner E, bankbank B, bankbookbankbook D, bankbranchbankbranch C WHERE  A.PAYEE_BANKBOOKID = D.ID AND  A.PAYEE_BANKBRANCHID = C.ID AND  A.PAYEE_BANKID = B.ID AND  A.PAYEEID = E.ID AND DPOID=$P{masterid}
```

### `WEB-INF/jsp/dpo/form/dpo/dpo/dpodpoarmediumitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dpo/form/dpo/dpo/dpodpoarmediumitem_L.jrxml`

### `WEB-INF/jsp/dpo/form/dpo/dpo/dpodpofeeitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.dpoID  FROM  dpodpofeeitem A , materialmaterial B WHERE  A.MATERIALID = B.ID AND DPOID=$P{masterid}
```

### `WEB-INF/jsp/dpo/form/dpo/dpo/dpodpofeeitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dpo/form/dpo/dpo/dpodpofeeitem_L.jrxml`

### `WEB-INF/jsp/dpo/form/dpo/dpo/dpodpoglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.dpoID  FROM  dpodpoglitem A , postingtypepostingtype C, currencycurrency F, glaccountglaccount B, glaccountgroupglaccountgroup D, glaccountgroupglaccountgroup E WHERE  A.VENDOR_ACCOUNTID = D.ID AND  A.CURRENCYID = F.ID AND  A.POSTING_TYPEID = C.ID AND  A.GLACCOUNTID = B.ID AND  A.CUSTOMER_ACCOUNTID = E.ID AND DPOID=$P{masterid}
```

### `WEB-INF/jsp/dpo/form/dpo/dpo/dpodpoglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dpo/form/dpo/dpo/dpodpoglitem_L.jrxml`

### `WEB-INF/jsp/dpo/report/dpo/dpo/dpodpo_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, AMOUNT, FEE_AMOUNT, NETAMOUNT
- query: เหมือน `WEB-INF/jsp/dpo/form/dpo/dpo/dpodpo_L.jrxml`

### `WEB-INF/jsp/dpo/report/dpo/dpo/dpodpo_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, AMOUNT, FEE_AMOUNT, NETAMOUNT
- query: เหมือน `WEB-INF/jsp/dpo/form/dpo/dpo/dpodpo_L.jrxml`

### `WEB-INF/jsp/dpo/report/dpo/dpo/dpodpoarmediumitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.DPOID  FROM  dpodpoarmediumitem A , businesspartnerbusinesspartner E, bankbank B, bankbookbankbook D, bankbranchbankbranch C WHERE  A.PAYEE_BANKBOOKID = D.ID AND  A.PAYEE_BANKBRANCHID = C.ID AND  A.PAYEE_BANKID = B.ID AND  A.PAYEEID = E.ID AND DPOID=$P{masterid}
```

### `WEB-INF/jsp/dpo/report/dpo/dpo/dpodpoarmediumitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dpo/report/dpo/dpo/dpodpoarmediumitem_L.jrxml`

### `WEB-INF/jsp/dpo/report/dpo/dpo/dpodpofeeitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.DPOID  FROM  dpodpofeeitem A , materialmaterial B WHERE  A.MATERIALID = B.ID AND DPOID=$P{masterid}
```

### `WEB-INF/jsp/dpo/report/dpo/dpo/dpodpofeeitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dpo/report/dpo/dpo/dpodpofeeitem_L.jrxml`

### `WEB-INF/jsp/dpo/report/dpo/dpo/dpodpoglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.DPOID  FROM  dpodpoglitem A , postingtypepostingtype C, currencycurrency F, glaccountglaccount B, glaccountgroupglaccountgroup D, glaccountgroupglaccountgroup E WHERE  A.VENDOR_ACCOUNTID = D.ID AND  A.CURRENCYID = F.ID AND  A.POSTING_TYPEID = C.ID AND  A.GLACCOUNTID = B.ID AND  A.CUSTOMER_ACCOUNTID = E.ID AND DPOID=$P{masterid}
```

### `WEB-INF/jsp/dpo/report/dpo/dpo/dpodpoglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dpo/report/dpo/dpo/dpodpoglitem_L.jrxml`

