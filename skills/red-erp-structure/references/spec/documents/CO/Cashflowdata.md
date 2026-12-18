# Cashflowdata — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | CashflowdataFacade |
| โมดูล | CO |
| ตารางหลัก | `cashflowdatacashflowdata` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `cashflowdatacashflowdata` (UAT ~0 แถว)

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
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | text |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | textDate |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | บริษัท / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REFTYPE` varchar(50), `REFID` decimal(10,0), `removestatus` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE cashflowdatacashflowdata_UIL(TXNO
)

### MaterialItem — `cashflowdatacashflowdatamaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / amount | eba_labelNumber2pR |  |  |
| exchangerate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราแลกเปลี่ยน / exchangerate | eba_labelNumber2pR |  |  |
| creditterm | Integer | decimal(10,0) | NO | 0 |  | เทอมชำระเงิน / creditterm | eba_labelNumberR |  |  |
| duedate | Date | date | NO |  |  | วันที่ครบกำหนด / duedate | labelDate |  |  |
| cashflow_type | String | varchar(64) | NO |  |  | ประเภทกระแสเงินสด / cashflow_type | select |  | opt: cashflow_type |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | text |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| currencyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| currencyCode | String | varchar(64) | NO |  |  | สกุลเงิน / currency | labelText |  |  |
| currencyName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymentconditionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentconditionCode | String | varchar(64) | NO |  |  | เงื่อนไขการชำระเงิน / paymentcondition | labelText |  |  |
| paymentconditionName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CASHFLOWDATAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CASHFLOWDATA_UIL(CASHFLOWDATAID
,DETAILORDERNO
) · UNIQUE PRIMARY(CASHFLOWDATAID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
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
business-documents type=Cashflowdata
  standard
    states
    task-list
  business-document name=Cashflowdata type=Cashflowdata version=1
    states
    validation enable=true end-date=unbound start-date=19/11/2013 suspend=false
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

### `WEB-INF/jsp/cashflowdata/form/cashflowdata/cashflowdata/cashflowdatacashflowdata_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  cashflowdatacashflowdata A , businesspartnerbusinesspartner B WHERE  A.BUSINESSPARTNERID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/cashflowdata/form/cashflowdata/cashflowdata/cashflowdatacashflowdata_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/cashflowdata/form/cashflowdata/cashflowdata/cashflowdatacashflowdata_L.jrxml`

### `WEB-INF/jsp/cashflowdata/form/cashflowdata/cashflowdata/cashflowdatacashflowdatamaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.cashflowdataID  FROM  cashflowdatacashflowdatamaterialitem A , materialmaterial B, currencycurrency C, sopmilestonesopmilestone D WHERE  A.PAYMENTCONDITIONID = D.ID AND  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND CASHFLOWDATAID=$P{masterid}
```

### `WEB-INF/jsp/cashflowdata/form/cashflowdata/cashflowdata/cashflowdatacashflowdatamaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cashflowdata/form/cashflowdata/cashflowdata/cashflowdatacashflowdatamaterialitem_L.jrxml`

### `WEB-INF/jsp/cashflowdata/report/cashflowdata/cashflowdata/cashflowdatacashflowdata_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/cashflowdata/form/cashflowdata/cashflowdata/cashflowdatacashflowdata_L.jrxml`

### `WEB-INF/jsp/cashflowdata/report/cashflowdata/cashflowdata/cashflowdatacashflowdata_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/cashflowdata/form/cashflowdata/cashflowdata/cashflowdatacashflowdata_L.jrxml`

### `WEB-INF/jsp/cashflowdata/report/cashflowdata/cashflowdata/cashflowdatacashflowdatamaterialitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CASHFLOWDATAID  FROM  cashflowdatacashflowdatamaterialitem A , materialmaterial B, currencycurrency C, sopmilestonesopmilestone D WHERE  A.PAYMENTCONDITIONID = D.ID AND  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND CASHFLOWDATAID=$P{masterid}
```

### `WEB-INF/jsp/cashflowdata/report/cashflowdata/cashflowdata/cashflowdatacashflowdatamaterialitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cashflowdata/report/cashflowdata/cashflowdata/cashflowdatacashflowdatamaterialitem_L.jrxml`

