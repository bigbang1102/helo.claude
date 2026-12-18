# Apopenitem — apopenitem / apopenitem

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ApopenitemFacade |
| โมดูล | FI |
| ตารางหลัก | `apopenitemapopenitem` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | APO,Apopenitem |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `apopenitemapopenitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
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
| in_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงภายใน / in_refdoctype | labelTextL |  |  |
| in_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / in_refdocno | text |  |  |
| in_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายใน / in_refdocdate | textDate |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารต้นทาง / flow_refdocdate | textDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / amount | textNumber2p |  |  |
| payamount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินที่ชำระ / payamount | textNumber2p |  |  |
| collection_type | String | varchar(64) | NO |  |  | ประเภทการเรียกเก็บเงิน / collection_type | select |  | opt: collection_type |
| collection_day | Integer | decimal(10,0) | NO | 0 |  | จำนวนวัน / collection_day | textNumber |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ประเภทธุรกิจ / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE apopenitemapopenitem_UIL(TXNO
)

### GLAccountItem — `apopenitemapopenitemglaccountitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / amount | textNumber2p |  |  |
| payamount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินที่ชำระ / payamount | textNumber2p |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APOPENITEMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE APOPENITEM_UIL(APOPENITEMID
,DETAILORDERNO
) · UNIQUE PRIMARY(APOPENITEMID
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
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Apopenitem
  standard
    states
    task-list
  business-document name=Apopenitem type=Apopenitem version=1
    states
    validation enable=true end-date=unbound start-date=15/09/2008 suspend=false
    action-list
      action name=create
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
      action name=createByModelList
        tasks
      action name=unlock
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
    init-attribute
      init-attribute-member businessdocument-from=Sinv data-type=red.inf.apopenitem.apopenitem.ApopenitemModel documenttype-from=Sinv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-from=after_exchange_netamount_after_vat data-to=amount data-type=java.lang.Double isGroup=false
        attribute data-from=vendorCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attributes data-from=APOpenItem data-to=GLAccountItem data-type=red.inf.apopenitem.apopenitem.ApopenitemGLAccountItemModel
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
  business-document name=APO type=APO version=1
    states
    validation enable=true end-date=unbound start-date=15/09/2008 suspend=false
    action-list
      action name=create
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
      action name=createByModelList
        tasks
      action name=unlock
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
    init-attribute
      init-attribute-member businessdocument-from=Sinv data-type=red.inf.apopenitem.apopenitem.ApopenitemModel documenttype-from=Sinv inittype=one2one item-from=Master
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-from=after_exchange_netamount_after_vat data-to=amount data-type=java.lang.Double isGroup=false
        attribute data-from=vendorCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attributes data-from=APOpenItem data-to=GLAccountItem data-type=red.inf.apopenitem.apopenitem.ApopenitemGLAccountItemModel
          attribute data-from=detailOrderNo data-to=refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=glaccountCode data-to=glaccountCode data-type=java.lang.String isGroup=false
    init-value
      init-attribute-member
        attributes class-name=red.inf.apopenitem.apopenitem.ApopenitemGLAccountItemModel name=GLAccountItem
          attribute data-type=java.lang.String name=status process-expression=1
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AC_P_AP_002_Create_Apopenitem_From_Sinv`, `GEN_AC_P_AP_004_Update_Apopenitem_By_Pv`, `GEN_AC_P_AP_005_Update_Apopenitem_By_Pv_Undo`, `GEN_AC_P_AP_006_Load_Apopenitem`, `GEN_AC_P_AP_010_Create_Apopenitem_From_Rv`, `GEN_AC_P_AP_Create_Apopenitem_From_Sinv`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/apopenitem/form/apopenitem/apopenitem/apopenitemapopenitem_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, INREFDOCTYPE, INREFDOCNO, INREFDOCDATE, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, BCODE, BNAME, AMOUNT, PAYAMOUNT

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.INREFDOCTYPE,A.INREFDOCNO,A.INREFDOCDATE,A.FLOWREFDOCTYPE,A.FLOWREFDOCNO,A.FLOWREFDOCDATE,B.CODE AS BCODE,B.NAME AS BNAME,A.AMOUNT,A.PAYAMOUNT FROM  apopenitemapopenitem A , businesspartnerbusinesspartner B WHERE  A.BUSINESSPARTNERID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/apopenitem/form/apopenitem/apopenitem/apopenitemapopenitem_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, INREFDOCTYPE, INREFDOCNO, INREFDOCDATE, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, BCODE, BNAME, AMOUNT, PAYAMOUNT
- query: เหมือน `WEB-INF/jsp/apopenitem/form/apopenitem/apopenitem/apopenitemapopenitem_L.jrxml`

### `WEB-INF/jsp/apopenitem/form/apopenitem/apopenitem/apopenitemapopenitemglaccountitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.apopenitemID  FROM  apopenitemapopenitemglaccountitem A , glaccountglaccount B WHERE  A.GLACCOUNTID = B.ID AND APOPENITEMID=$P{masterid}
```

### `WEB-INF/jsp/apopenitem/form/apopenitem/apopenitem/apopenitemapopenitemglaccountitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/apopenitem/form/apopenitem/apopenitem/apopenitemapopenitemglaccountitem_L.jrxml`

### `WEB-INF/jsp/apopenitem/report/apopenitem/apopenitem/apopenitemapopenitem_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, INREFDOCTYPE, INREFDOCNO, INREFDOCDATE, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, BCODE, BNAME, AMOUNT, PAYAMOUNT
- query: เหมือน `WEB-INF/jsp/apopenitem/form/apopenitem/apopenitem/apopenitemapopenitem_L.jrxml`

### `WEB-INF/jsp/apopenitem/report/apopenitem/apopenitem/apopenitemapopenitem_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, INREFDOCTYPE, INREFDOCNO, INREFDOCDATE, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, BCODE, BNAME, AMOUNT, PAYAMOUNT
- query: เหมือน `WEB-INF/jsp/apopenitem/form/apopenitem/apopenitem/apopenitemapopenitem_L.jrxml`

### `WEB-INF/jsp/apopenitem/report/apopenitem/apopenitem/apopenitemapopenitemglaccountitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.APOPENITEMID  FROM  apopenitemapopenitemglaccountitem A , glaccountglaccount B WHERE  A.GLACCOUNTID = B.ID AND APOPENITEMID=$P{masterid}
```

### `WEB-INF/jsp/apopenitem/report/apopenitem/apopenitem/apopenitemapopenitemglaccountitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/apopenitem/report/apopenitem/apopenitem/apopenitemapopenitemglaccountitem_L.jrxml`

