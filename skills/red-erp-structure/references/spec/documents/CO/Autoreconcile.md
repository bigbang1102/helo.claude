# Autoreconcile — autoreconcile / autoreconcile

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | AutoreconcileFacade |
| โมดูล | CO |
| ตารางหลัก | `autoreconcileautoreconcile` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | Autoreconcile,BSR |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `autoreconcileautoreconcile` (UAT ~0 แถว)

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
| fromdate | Date | date | YES |  |  | จากวันที่ | textDate | Y |  |
| todate | Date | date | YES |  |  | ถึงวันที่ | textDate | Y |  |
| bankstatementdocno | String | varchar(64) | YES |  |  | เลขที่ BankStatement | text | Y |  |
| bankstatementdoctype | String | varchar(50) | YES |  |  | ประเภท BankStatement | text |  |  |
| bankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankbookCode | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่บัญชี | text | Y |  |
| bankbookName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REFTYPE` varchar(50), `REFID` decimal(10,0), `REMOVESTATUS` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE autoreconcileautoreconcile_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Autoreconcile
  standard
    states
    task-list
  business-document name=Autoreconcile type=Autoreconcile version=1
    states
    validation enable=true end-date=unbound start-date=31/08/2009 suspend=false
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
      init-attribute-member businessdocument-from=Bankstatement data-type=red.inf.autoreconcile.autoreconcile.AutoreconcileModel documenttype-from=Bankstatement inittype=one2one item-from=Master
        attribute data-to=fromdate data-type=java.sql.Date isGroup=false process-expression=new Date($M.{"processyear"}-1900,$M.{"processmonth"}-1,1)
        attribute data-to=todate data-type=java.sql.Date isGroup=false process-expression=new Date(new Date($M.{"processyear"}-1900,$M.{"processmonth"},1).getTime()-(1000*60*60*24))
        attribute data-to=bankstatementdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
        attribute data-to=bankstatementdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
        attribute data-to=bankbookCode data-type=java.lang.String isGroup=false process-expression=$M.{"bankbookCode"}
  business-document name=BSR type=BSR version=1
    states
    validation enable=true end-date=unbound start-date=31/08/2009 suspend=false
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
      init-attribute-member businessdocument-from=Bankstatement data-type=red.inf.autoreconcile.autoreconcile.AutoreconcileModel documenttype-from=Bankstatement inittype=one2one item-from=Master
        attribute data-to=fromdate data-type=java.sql.Date isGroup=false process-expression=new Date($M.{"processyear"}-1900,$M.{"processmonth"}-1,1)
        attribute data-to=todate data-type=java.sql.Date isGroup=false process-expression=new Date(new Date($M.{"processyear"}-1900,$M.{"processmonth"},1).getTime()-(1000*60*60*24))
        attribute data-to=bankstatementdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
        attribute data-to=bankstatementdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
        attribute data-to=bankbookCode data-type=java.lang.String isGroup=false process-expression=$M.{"bankbookCode"}
```

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/autoreconcile/form/autoreconcile/autoreconcile/autoreconcileautoreconcile_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  autoreconcileautoreconcile A , bankbookbankbook B WHERE  A.BANKBOOKID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/autoreconcile/form/autoreconcile/autoreconcile/autoreconcileautoreconcile_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/autoreconcile/form/autoreconcile/autoreconcile/autoreconcileautoreconcile_L.jrxml`

### `WEB-INF/jsp/autoreconcile/report/autoreconcile/autoreconcile/autoreconcileautoreconcile_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/autoreconcile/form/autoreconcile/autoreconcile/autoreconcileautoreconcile_L.jrxml`

### `WEB-INF/jsp/autoreconcile/report/autoreconcile/autoreconcile/autoreconcileautoreconcile_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/autoreconcile/form/autoreconcile/autoreconcile/autoreconcileautoreconcile_L.jrxml`

