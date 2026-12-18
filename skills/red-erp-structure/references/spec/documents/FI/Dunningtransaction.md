# Dunningtransaction — dunningtransaction / dunningtransaction

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | DunningtransactionFacade |
| โมดูล | FI |
| ตารางหลัก | `dunningtransactiondunningtransaction` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | DNIV,DNSV,Dunningtransaction |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `dunningtransactiondunningtransaction` (UAT ~0 แถว)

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
| billingdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสาร / billingdate | textDate |  |  |
| creditterm | Integer | (ไม่มีคอลัมน์) |  |  |  | เครดิตเทอม / creditterm | textNumber |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| refdetailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง / refdetailorderno | textNumber |  |  |
| payment_year | Integer | (ไม่มีคอลัมน์) |  |  |  | ปี / payment_year | textNumber |  |  |
| payment_month | Integer | (ไม่มีคอลัมน์) |  |  |  | เดือน / payment_month | textNumber |  |  |
| installmenttypeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| installmenttypeCode | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบค่างวด / installmenttype | text |  |  |
| installmenttypeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| customerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| customerCode | String | (ไม่มีคอลัมน์) |  |  |  | ลูกค้า / customer | text |  |  |
| customerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REFTYPE` varchar(50), `REFID` decimal(10,0), `INVOICE_SOURCEFILE` varchar(64), `DOWNLOADINVOICE_SOURCEFILE` varchar(64), `INVOICE_TXDATE` date, `SINV_SOURCEFILE` varchar(64), `DOWNLOADSINV_SOURCEFILE` varchar(64), `SINV_TXDATE` date, `SINV_DUNNINGID` decimal(10,0), `INVOICE_DUNNINGID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE dunningtransactiondunningtransaction_UIL(TXNO
)

### DunningItem — `dunningtransactiondunningtransactiondunningitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdoctype | String | varchar(64) | NO |  |  | เอกสารอ้างอิง / refdoctype | labelText |  |  |
| refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | date | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | labelDate |  |  |
| txdate_1 | Date | decimal(21,5) | NO | 0.00000 |  | วันที่1 / txdate_1 | labelDate |  |  |
| txdate_2 | Date | date | NO |  |  | วันที่2 / txdate_2 | labelDate |  |  |
| txdate_3 | Date | date | NO |  |  | วันที่3 / txdate_3 | labelDate |  |  |
| integer_1 | Integer | decimal(10,0) | NO | 0 |  | ตัวเลข1 / integer_1 | eba_labelNumberR |  |  |
| integer_2 | Integer | decimal(10,0) | NO | 0 |  | ตัวเลข2 / integer_2 | eba_labelNumberR |  |  |
| integer_3 | Integer | decimal(10,0) | NO | 0 |  | ตัวเลข3 / integer_3 | eba_labelNumberR |  |  |
| integer_4 | Integer | decimal(10,0) | NO | 0 |  | ตัวเลข4 / integer_4 | eba_labelNumberR |  |  |
| integer_5 | Integer | decimal(10,0) | NO | 0 |  | ตัวเลข5 / integer_5 | eba_labelNumberR |  |  |
| integer_6 | Integer | decimal(10,0) | NO | 0 |  | ตัวเลข6 / integer_6 | eba_labelNumberR |  |  |
| integer_7 | Integer | decimal(10,0) | NO | 0 |  | ตัวเลข7 / integer_7 | eba_labelNumberR |  |  |
| integer_8 | Integer | decimal(10,0) | NO | 0 |  | ตัวเลข8 / integer_8 | eba_labelNumberR |  |  |
| integer_9 | Integer | decimal(10,0) | NO | 0 |  | ตัวเลข9 / integer_9 | eba_labelNumberR |  |  |
| integer_10 | Integer | decimal(10,0) | NO | 0 |  | ตัวเลข10 / integer_10 | eba_labelNumberR |  |  |
| integer_11 | Integer | decimal(10,0) | NO | 0 |  | ตัวเลข11 / integer_11 | eba_labelNumberR |  |  |
| integer_12 | Integer | decimal(10,0) | NO | 0 |  | ตัวเลข12 / integer_12 | eba_labelNumberR |  |  |
| double_1 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า1 / double_1 | eba_labelNumber2pR |  |  |
| double_2 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า2 / double_2 | eba_labelNumber2pR |  |  |
| double_3 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า3 / double_3 | eba_labelNumber2pR |  |  |
| double_4 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า4 / double_4 | eba_labelNumber2pR |  |  |
| double_5 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า5 / double_5 | eba_labelNumber2pR |  |  |
| double_6 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า6 / double_6 | eba_labelNumber2pR |  |  |
| double_7 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า7 / double_7 | eba_labelNumber2pR |  |  |
| double_8 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า8 / double_8 | eba_labelNumber2pR |  |  |
| double_9 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า9 / double_9 | eba_labelNumber2pR |  |  |
| double_10 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า10 / double_10 | eba_labelNumber2pR |  |  |
| double_11 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า11 / double_11 | eba_labelNumber2pR |  |  |
| double_12 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า12 / double_12 | eba_labelNumber2pR |  |  |
| text_1 | String | varchar(64) | NO |  |  | ข้อความ1 / text_1 | labelText |  |  |
| text_2 | String | varchar(64) | NO |  |  | ข้อความ2 / text_2 | labelText |  |  |
| text_3 | String | varchar(64) | NO |  |  | ข้อความ3 / text_3 | labelText |  |  |
| text_4 | String | varchar(64) | NO |  |  | ข้อความ4 / text_4 | labelText |  |  |
| text_5 | String | varchar(64) | NO |  |  | ข้อความ5 / text_5 | labelText |  |  |
| text_6 | String | varchar(64) | NO |  |  | ข้อความ6 / text_6 | labelText |  |  |
| text_7 | String | varchar(64) | NO |  |  | ข้อความ7 / text_7 | labelText |  |  |
| text_8 | String | varchar(64) | NO |  |  | ข้อความ8 / text_8 | labelText |  |  |
| text_9 | String | varchar(64) | NO |  |  | ข้อความ9 / text_9 | labelText |  |  |
| text_10 | String | varchar(64) | NO |  |  | ข้อความ10 / text_10 | labelText |  |  |
| text_11 | String | varchar(64) | NO |  |  | ข้อความ11 / text_11 | labelText |  |  |
| text_12 | String | varchar(64) | NO |  |  | ข้อความ12 / text_12 | labelText |  |  |
| customer_1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customer_1Code | String | varchar(64) | NO |  |  | ลูกค้า1 / customer_1 | labelText |  |  |
| customer_1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| customer_2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customer_2Code | String | varchar(64) | NO |  |  | ลูกค้า2 / customer_2 | labelText |  |  |
| customer_2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| customer_3ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customer_3Code | String | varchar(64) | NO |  |  | ลูกค้า3 / customer_3 | labelText |  |  |
| customer_3Name | String | varchar(64) | NO |  |  |  |  |  |  |
| material_1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_1Code | String | varchar(64) | NO |  |  | รายการ1 / material_1 | labelText |  |  |
| material_1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| material_2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_2Code | String | varchar(64) | NO |  |  | รายการ2 / material_2 | labelText |  |  |
| material_2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| material_3ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_3Code | String | varchar(64) | NO |  |  | รายการ3 / material_3 | labelText |  |  |
| material_3Name | String | varchar(64) | NO |  |  |  |  |  |  |
| material_4ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_4Code | String | varchar(64) | NO |  |  | รายการ4 / material_4 | labelText |  |  |
| material_4Name | String | varchar(64) | NO |  |  |  |  |  |  |
| material_5ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_5Code | String | varchar(64) | NO |  |  | รายการ5 / material_5 | labelText |  |  |
| material_5Name | String | varchar(64) | NO |  |  |  |  |  |  |
| material_6ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_6Code | String | varchar(64) | NO |  |  | รายการ6 / material_6 | labelText |  |  |
| material_6Name | String | varchar(64) | NO |  |  |  |  |  |  |
| material_7ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_7Code | String | varchar(64) | NO |  |  | รายการ7 / material_7 | labelText |  |  |
| material_7Name | String | varchar(64) | NO |  |  |  |  |  |  |
| material_8ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_8Code | String | varchar(64) | NO |  |  | รายการ8 / material_8 | labelText |  |  |
| material_8Name | String | varchar(64) | NO |  |  |  |  |  |  |
| material_9ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_9Code | String | varchar(64) | NO |  |  | รายการ9 / material_9 | labelText |  |  |
| material_9Name | String | varchar(64) | NO |  |  |  |  |  |  |
| material_10ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_10Code | String | varchar(64) | NO |  |  | รายการ10 / material_10 | labelText |  |  |
| material_10Name | String | varchar(64) | NO |  |  |  |  |  |  |
| material_11ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_11Code | String | varchar(64) | NO |  |  | รายการ11 / material_11 | labelText |  |  |
| material_11Name | String | varchar(64) | NO |  |  |  |  |  |  |
| material_12ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| material_12Code | String | varchar(64) | NO |  |  | รายการ12 / material_12 | labelText |  |  |
| material_12Name | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DUNNINGTRANSACTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DUNNINGTRANSACTION_UIL(DUNNINGTRANSACTIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(DUNNINGTRANSACTIONID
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
business-documents type=Dunningtransaction
  standard
    states
    task-list
  business-document name=Dunningtransaction type=Dunningtransaction version=1
    states
    validation enable=true end-date=unbound start-date=03/09/2012 suspend=false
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
  business-document name=DNIV type=DNIV version=1
    states
    validation enable=true end-date=unbound start-date=03/09/2012 suspend=false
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
  business-document name=DNSV type=DNSV version=1
    states
    validation enable=true end-date=unbound start-date=03/09/2012 suspend=false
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
```

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/dunningtransaction/form/dunningtransaction/dunningtransaction/dunningtransactiondunningtransaction_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, BCODE, BNAME

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,B.CODE AS BCODE,B.NAME AS BNAME FROM  dunningtransactiondunningtransaction A , businesspartnerbusinesspartner B, installmenttypeinstallmenttype C WHERE  A.INSTALLMENTTYPEID = C.ID AND  A.CUSTOMERID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/dunningtransaction/form/dunningtransaction/dunningtransaction/dunningtransactiondunningtransaction_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, BCODE, BNAME
- query: เหมือน `WEB-INF/jsp/dunningtransaction/form/dunningtransaction/dunningtransaction/dunningtransactiondunningtransaction_L.jrxml`

### `WEB-INF/jsp/dunningtransaction/form/dunningtransaction/dunningtransaction/dunningtransactiondunningtransactiondunningitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.dunningtransactionID  FROM  dunningtransactiondunningtransactiondunningitem A , businesspartnerbusinesspartner B, materialmaterial E, businesspartnerbusinesspartner D, materialmaterial O, materialmaterial K, materialmaterial H, businesspartnerbusinesspartner C, materialmaterial P, materialmaterial L, materialmaterial G, materialmaterial I, materialmaterial M, materialmaterial F, materialmaterial J, materialmaterial N WHERE  A.CUSTOMER_3ID = D.ID AND  A.MATERIAL_11ID = O.ID AND  A.MATERIAL_7ID = K.ID AND  A.MATERIAL_4ID = H.ID AND  A.CUSTOMER_2ID = C.ID AND  A.MATERIAL_12ID = P.ID AND  A.CUSTOMER_1ID = B.ID AND  A.MATERIAL_8ID = L.ID AND  A.MATERIAL_3ID = G.ID AND  A.MATERIAL_5ID = I.ID AND  A.MATERIAL_9ID = M.ID AND  A.MATERIAL_2ID = F.ID AND  A.MATERIAL_6ID = J.ID AND  A.MATERIAL_10ID = N.ID AND  A.MATERIAL_1ID = E.ID AND DUNNINGTRANSACTIONID=$P{masterid}
```

### `WEB-INF/jsp/dunningtransaction/form/dunningtransaction/dunningtransaction/dunningtransactiondunningtransactiondunningitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dunningtransaction/form/dunningtransaction/dunningtransaction/dunningtransactiondunningtransactiondunningitem_L.jrxml`

### `WEB-INF/jsp/dunningtransaction/report/dunningtransaction/dunningtransaction/dunningtransactiondunningtransaction_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, BCODE, BNAME
- query: เหมือน `WEB-INF/jsp/dunningtransaction/form/dunningtransaction/dunningtransaction/dunningtransactiondunningtransaction_L.jrxml`

### `WEB-INF/jsp/dunningtransaction/report/dunningtransaction/dunningtransaction/dunningtransactiondunningtransaction_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, BCODE, BNAME
- query: เหมือน `WEB-INF/jsp/dunningtransaction/form/dunningtransaction/dunningtransaction/dunningtransactiondunningtransaction_L.jrxml`

