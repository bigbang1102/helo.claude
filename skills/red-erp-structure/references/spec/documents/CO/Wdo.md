# Wdo — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | WdoFacade |
| โมดูล | CO |
| ตารางหลัก | `wdowdo` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `wdowdo` (UAT ~0 แถว)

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
| remark | String | text | NO |  |  | หมายเหต / Remark | text |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | textDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / amount | textNumber2p |  |  |
| postdate | Date | date | NO |  |  | วันที่ลงบัญชี / postdate | textDate |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | (ไม่มีคอลัมน์) |  |  |  | สาขา / branch | text |  |  |
| branchName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| payer_bankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payer_bankbookCode | String | (ไม่มีคอลัมน์) |  |  |  | บัญชีธนาคารถอน / payee_bankbook | text |  |  |
| payer_bankbookName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REFTYPE` varchar(50), `REFID` decimal(10,0), `REMOVESTATUS` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE wdowdo_UIL(TXNO
)

### ApmediumItem — `wdowdoapmediumitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| paymentmethod | String | varchar(64) | NO |  |  | วิธีการชำระเงิน | select |  | opt: paymentmethod |
| cheque_lotno | String | varchar(64) | NO |  |  | เล่มที่เช็ค | labelText |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเอกสาร | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค | labelText |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค | labelDate |  |  |
| payer_bankbook_type | String | varchar(64) | NO |  |  | ประเภทบัญชีผู้ชำระเงิน | select |  | opt: payer_bankbook_type |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / amount | textNumber2p |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | textDate |  |  |
| parent_flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารการจ่าย | labelText |  |  |
| parent_flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารการจ่าย | labelText |  |  |
| parent_flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารการจ่าย | labelDate |  |  |
| payer_bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payer_bankCode | String | (ไม่มีคอลัมน์) |  |  |  | ธนาคารผู้ชำระเงิน | labelText |  |  |
| payer_bankName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| payer_bankbranchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payer_bankbranchCode | String | (ไม่มีคอลัมน์) |  |  |  | สาขาธนาคารผู้ชำระเงิน | labelText |  |  |
| payer_bankbranchName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| payer_bankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payer_bankbookCode | String | (ไม่มีคอลัมน์) |  |  |  | บัญชีธนาคารถอน / payee_bankbook | text |  |  |
| payer_bankbookName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| payerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payerCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้ชำระเงิน | labelText |  |  |
| payerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `WDOID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(WDOID
,DETAILORDERNO
) · UNIQUE WDO_UIL(WDOID
,DETAILORDERNO
)

### GLItem — `wdowdoglitem` (UAT ~0 แถว)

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

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `WDOID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(WDOID
,DETAILORDERNO
) · UNIQUE WDO_UIL(WDOID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Wdoamount(){_setValue_From_Field('amount', _get_Summation_Field('amount','DeleteItemFormArmediumItem'));}

function recal(field) {if(field=='all'){try {Wdoamount(); }catch(Exception){}}if(field == 'DeleteItemFormArmediumItem.amount'){Wdoamount();} 
 
 try { flushAllField('DeleteItemFormArmediumItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormArmediumItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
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
business-documents type=Wdo
  standard
    states
    task-list
  business-document name=Wdo type=Wdo version=1
    states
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
```

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/wdo/form/wdo/wdo/wdowdo_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  wdowdo A , bankbookbankbook B, branchbranch C WHERE  A.BRANCHID = C.ID AND  A.PAYER_BANKBOOKID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/wdo/form/wdo/wdo/wdowdo_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/wdo/form/wdo/wdo/wdowdo_L.jrxml`

### `WEB-INF/jsp/wdo/form/wdo/wdo/wdowdoapmediumitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.wdoID  FROM  wdowdoapmediumitem A , businesspartnerbusinesspartner E, bankbank B, bankbookbankbook D, bankbranchbankbranch C WHERE  A.PAYER_BANKBOOKID = D.ID AND  A.PAYER_BANKBRANCHID = C.ID AND  A.PAYER_BANKID = B.ID AND  A.PAYERID = E.ID AND WDOID=$P{masterid}
```

### `WEB-INF/jsp/wdo/form/wdo/wdo/wdowdoapmediumitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/wdo/form/wdo/wdo/wdowdoapmediumitem_L.jrxml`

### `WEB-INF/jsp/wdo/form/wdo/wdo/wdowdoglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.wdoID  FROM  wdowdoglitem A , postingtypepostingtype C, currencycurrency F, glaccountglaccount B, glaccountgroupglaccountgroup D, glaccountgroupglaccountgroup E WHERE  A.VENDOR_ACCOUNTID = D.ID AND  A.CURRENCYID = F.ID AND  A.POSTING_TYPEID = C.ID AND  A.GLACCOUNTID = B.ID AND  A.CUSTOMER_ACCOUNTID = E.ID AND WDOID=$P{masterid}
```

### `WEB-INF/jsp/wdo/form/wdo/wdo/wdowdoglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/wdo/form/wdo/wdo/wdowdoglitem_L.jrxml`

### `WEB-INF/jsp/wdo/report/wdo/wdo/wdowdo_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/wdo/form/wdo/wdo/wdowdo_L.jrxml`

### `WEB-INF/jsp/wdo/report/wdo/wdo/wdowdo_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/wdo/form/wdo/wdo/wdowdo_L.jrxml`

### `WEB-INF/jsp/wdo/report/wdo/wdo/wdowdoapmediumitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.WDOID  FROM  wdowdoapmediumitem A , businesspartnerbusinesspartner E, bankbank B, bankbookbankbook D, bankbranchbankbranch C WHERE  A.PAYER_BANKBOOKID = D.ID AND  A.PAYER_BANKBRANCHID = C.ID AND  A.PAYER_BANKID = B.ID AND  A.PAYERID = E.ID AND WDOID=$P{masterid}
```

### `WEB-INF/jsp/wdo/report/wdo/wdo/wdowdoapmediumitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/wdo/report/wdo/wdo/wdowdoapmediumitem_L.jrxml`

### `WEB-INF/jsp/wdo/report/wdo/wdo/wdowdoglitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.WDOID  FROM  wdowdoglitem A , postingtypepostingtype C, currencycurrency F, glaccountglaccount B, glaccountgroupglaccountgroup D, glaccountgroupglaccountgroup E WHERE  A.VENDOR_ACCOUNTID = D.ID AND  A.CURRENCYID = F.ID AND  A.POSTING_TYPEID = C.ID AND  A.GLACCOUNTID = B.ID AND  A.CUSTOMER_ACCOUNTID = E.ID AND WDOID=$P{masterid}
```

### `WEB-INF/jsp/wdo/report/wdo/wdo/wdowdoglitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/wdo/report/wdo/wdo/wdowdoglitem_L.jrxml`

