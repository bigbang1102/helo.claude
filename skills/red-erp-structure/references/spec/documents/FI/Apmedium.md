# Apmedium — apmedium / เช็คจ่าย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ApmediumFacade |
| โมดูล | FI |
| ตารางหลัก | `apmediumapmedium` (UAT ~6 แถว) |
| รุ่นย่อย (businessdocumentextend) | APM,Apmedium |
| ใช้ใน BP | GEN_FI_013_Apmedium, Test_GL_AP |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `apmediumapmedium` (UAT ~6 แถว)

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
| withdrawdate | Date | date | NO |  |  | วันที่เบิก / withdrawdate | textDate |  |  |
| mediumtype | String | varchar(64) | NO |  |  | ประเภทเช็ค / mediumtype | labelTextL |  | opt: mediumtype |
| mediumno | String | varchar(64) | NO |  | MUL | เลขที่เช็ค / mediumno | labelTextL |  |  |
| mediumdate | Date | date | NO |  | MUL | วันที่เช็ค / mediumdate | labelDate |  |  |
| paydate | Date | date | NO |  |  | วันที่รับเช็ค / paydate | textDate |  |  |
| voidreason | String | varchar(64) | NO |  |  | เหตุผลที่ยกเลิกเช็ค / voidreason | labelTextL |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / amount | textNumber2p |  |  |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 | MUL | ลำดับที่อ้างอิง / flow_refdetailorderno | textNumber |  |  |
| matchno | String | varchar(64) | NO |  |  | matchno / matchno | text |  |  |
| matchtype | String | varchar(64) | NO |  |  | matchtype / matchtype | text |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(50) | NO |  | MUL | ประเภทการจ่าย / paymentmethod | text |  |  |
| paymentmethodName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| mediumbooknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| mediumbooknoCode | String | varchar(50) | NO |  |  | เล่มที่เช็ค / mediumbookno | text |  |  |
| mediumbooknoName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL |  |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL |  |  |
| mediumbankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| mediumbankbookCode | String | varchar(50) | NO |  |  | รหัสบัญชีธนาคาร / mediumbankbookCode | labelTextL |  |  |
| mediumbankbookName | String | varchar(64) | NO |  |  | ชื่อบัญชีธนาคาร / mediumbankbookName | labelTextL |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(50) | NO |  |  | รหัสชื่อคู่ค้า / businesspartnerCode | labelTextL |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อชื่อคู่ค้า / businesspartnerName | labelTextL |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payeeCode | String | varchar(50) | NO |  | MUL | ชื่อที่แสดงในเช็ค / payee | text |  |  |
| payeeName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการย่อย / document_categoryCode | labelTextL |  |  |
| document_categoryName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการย่อย / document_categoryName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `FLOW_REFDOCDATE` date, `PAYEE_NAMEID` decimal(10,0), `PAYEE_NAMECODE` varchar(50), `PAYEE_NAMENAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `IS_CHEQUE` varchar(64), `PAYEE_NAME` varchar(150), `PAYMENTTYPE` varchar(250), `FLOWREFDOCNO` varchar(50), `FLOWREFDOCTYPE` varchar(30), `FLOWREFDETAILORDERNO` decimal(10,0), `FLOWREFDOCDATE` date

index: UNIQUE PRIMARY(id
) · apmedium_flow_refdetailorderno_idx(FLOW_REFDETAILORDERNO
) · apmedium_index_status(STATUS
) · apmedium_index_txdate(TXDATE
) · apmedium_index_txtype(TXTYPE
) · apmedium_mediumdate_idx(MEDIUMDATE
) · apmedium_mediumno_idx(MEDIUMNO
) · apmedium_payeecode_idx(PAYEECODE
) · apmedium_payeename_idx(PAYEENAME
) · apmedium_paymentmethodcode_idx(PAYMENTMETHODCODE
) · apmedium_paymentmethodname_idx(PAYMENTMETHODNAME
) · UNIQUE apmediumapmedium_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Apmedium
  standard
    states
    task-list
  business-document name=Apmedium type=Apmedium version=1
    states
    validation enable=true end-date=unbound start-date=17/10/2008 suspend=false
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
  business-document name=APM type=APM version=1
    states
    validation enable=true end-date=unbound start-date=17/10/2008 suspend=false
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
      init-attribute-member data-type=red.inf.apmedium.apmedium.ApmediumModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_APMEDIUM
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_Create_APM_BY_MTR`, `GEN_FI_Create_APM_BY_PV`, `GEN_FI_INITIAL_APMEDIUM`, `GEN_FI_P_Medium_003_Create_Apmedium_From_Pv`, `GEN_FI_P_Medium_004_Update_Apmedium_macthno`, `GEN_FI_P_Medium_Create_Apmedium_By_ChangeMedium`, `GEN_FI_P_Medium_Create_Apmedium_By_Pv`, `GEN_FI_P_Medium_Update_Apmedium_macthno`, `GEN_FI_P_Medium_Update_Apmedium_matchno`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/apmedium/form/apmedium/apmedium/apmediumapmedium_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, FLOWREFDETAILORDERNO, MATCHNO, MEDIUMNO, MEDIUMDATE, PAYEE_NAME, PAYMENTTYPE, AMOUNT

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.FLOWREFDOCTYPE,A.FLOWREFDOCNO,A.FLOWREFDOCDATE,A.FLOWREFDETAILORDERNO,A.MATCHNO,A.MEDIUMNO,A.MEDIUMDATE,A.PAYEE_NAME,A.PAYMENTTYPE,A.AMOUNT FROM  apmediumapmedium A , businesspartnerbusinesspartner B, bankbookbankbook C WHERE  A.MEDIUMBANKBOOKID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/apmedium/form/apmedium/apmedium/apmediumapmedium_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, FLOWREFDETAILORDERNO, MATCHNO, MEDIUMNO, MEDIUMDATE, PAYEE_NAME, PAYMENTTYPE, AMOUNT
- query: เหมือน `WEB-INF/jsp/apmedium/form/apmedium/apmedium/apmediumapmedium_L.jrxml`

### `WEB-INF/jsp/apmedium/report/apmedium/apmedium/apmediumapmedium_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, FLOWREFDETAILORDERNO, MATCHNO, MEDIUMNO, MEDIUMDATE, PAYEE_NAME, PAYMENTTYPE, AMOUNT
- query: เหมือน `WEB-INF/jsp/apmedium/form/apmedium/apmedium/apmediumapmedium_L.jrxml`

### `WEB-INF/jsp/apmedium/report/apmedium/apmedium/apmediumapmedium_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, FLOWREFDETAILORDERNO, MATCHNO, MEDIUMNO, MEDIUMDATE, PAYEE_NAME, PAYMENTTYPE, AMOUNT
- query: เหมือน `WEB-INF/jsp/apmedium/form/apmedium/apmedium/apmediumapmedium_L.jrxml`

