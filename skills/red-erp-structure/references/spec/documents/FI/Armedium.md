# Armedium —  รายการรับเงิน (ARM) / เช็ครับ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ArmediumFacade |
| โมดูล | FI |
| ตารางหลัก | `armediumarmedium` (UAT ~5 แถว) |
| รุ่นย่อย (businessdocumentextend) | ARM,Armedium,Armedium_2,Armedium_3 |
| ใช้ใน BP | GEN_FI_014_Armedium, Test_GL_AR |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `armediumarmedium` (UAT ~5 แถว)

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
| depositdate | Date | date | NO |  |  | วันที่นำฝาก | labelDate |  |  |
| mediumtype | String | varchar(64) | NO |  |  | ประเภทเช็ค | labelTextL |  | opt: mediumtype |
| mediumno | String | varchar(64) | NO |  | MUL | เลขที่เช็ค | labelTextL |  |  |
| mediumdate | Date | date | NO |  | MUL | วันที่เช็ค/วันที่ถอนเงิน | labelDate |  |  |
| voidreason | String | varchar(64) | NO |  |  | เหตุผลที่ยกเลิกเช็ค | text |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน | textNumber2p |  |  |
| flow_refdoctype | String | varchar(20) | NO |  |  | ประเภทเอกสารอ้างอิง | text |  |  |
| flow_refdocno | String | varchar(40) | NO |  | MUL | เลขที่เอกสารอ้างอิง | labelTextL |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 | MUL | ลำดับที่อ้างอิง | textNumber |  |  |
| matchno | String | varchar(64) | NO |  |  | matchno | text |  |  |
| matchtype | String | varchar(64) | NO |  |  | matchtype | text |  |  |
| outletID | Integer | decimal(10,0) | NO |  |  |  |  |  |  |
| outletCode | String | varchar(64) | NO |  |  | รหัสจุดขาย / Code | labelTextL |  |  |
| outletName | String | varchar(64) | NO |  |  | ชื่อจุดขาย / Name | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(50) | NO |  | MUL | ประเภทการรับ | text |  |  |
| receivemethodName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| mediumbooknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| mediumbooknoCode | String | varchar(50) | NO |  |  | รหัสเล่มที่เช็ค / Code | labelTextL |  |  |
| mediumbooknoName | String | varchar(64) | NO |  |  | ชื่อเล่มที่เช็ค / Name | labelTextL |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทรายการ / Code | labelTextL |  |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / Name | labelTextL |  |  |
| mediumbankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| mediumbankbookCode | String | varchar(50) | NO |  |  | รหัสธนาคาร / Code | labelTextL |  |  |
| mediumbankbookName | String | varchar(64) | NO |  |  | ชื่อธนาคาร / Name | labelTextL |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(50) | NO |  |  | รหัสชื่อคู่ค้า / Code | labelTextL |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อชื่อคู่ค้า / Name | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(50) | NO |  |  | ประเภทรายการย่อย | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MEDIUMLOTNO` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `IS_CHEQUE` varchar(64)

index: UNIQUE PRIMARY(id
) · armedium_flow_refdetailorderno_idx(FLOW_REFDETAILORDERNO
) · armedium_index_flowrefdocno(FLOW_REFDOCNO
) · armedium_index_status(STATUS
) · armedium_index_txdate(TXDATE
) · armedium_index_txtype(TXTYPE
) · armedium_mediumdate_idx(MEDIUMDATE
) · armedium_mediumno_idx(MEDIUMNO
) · armedium_receivemethodcode_idx(RECEIVEMETHODCODE
) · armedium_receivemethodname_idx(RECEIVEMETHODNAME
) · UNIQUE armediumarmedium_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Armedium
  standard
    states
    task-list
  business-document name=Armedium type=Armedium version=1
    states
    validation enable=true end-date=unbound start-date=06/11/2013 suspend=false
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
  business-document name=Armedium_2 type=Armedium_2 version=1
    states
    validation enable=true end-date=unbound start-date=06/11/2013 suspend=false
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
  business-document name=Armedium_3 type=Armedium_3 version=1
    states
    validation enable=true end-date=unbound start-date=06/11/2013 suspend=false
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
  business-document name=ARM type=ARM version=1
    states
    validation enable=true end-date=unbound start-date=06/11/2013 suspend=false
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
      init-attribute-member data-type=red.inf.armedium.armedium.ArmediumModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_ARMEDIUM
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_Create_ARM_BY_MTR`, `GEN_FI_Create_ARM_BY_RV`, `GEN_FI_INITIAL_ARMEDIUM`, `GEN_FI_P_Medium_001_Create_Armedium_By_Rv`, `GEN_FI_P_Medium_002_Update_Armedium_macthno`, `GEN_FI_P_Medium_Create_Armedium_By_Rv`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/armedium/form/armedium/armedium/armediumarmedium_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, FLOWREFDETAILORDERNO, MATCHNO, MATCHTYPE, MEDIUMNO, MEDIUMDATE, PAYMENTTYPE, AMOUNT

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.FLOWREFDOCTYPE,A.FLOWREFDOCNO,A.FLOWREFDOCDATE,A.FLOWREFDETAILORDERNO,A.MATCHNO,A.MATCHTYPE,A.MEDIUMNO,A.MEDIUMDATE,A.PAYMENTTYPE,A.AMOUNT FROM  armediumarmedium A , businesspartnerbusinesspartner B, bankbookbankbook C WHERE  A.MEDIUMBANKBOOKID = C.ID AND  A.BUSINESSPARTNERID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/armedium/form/armedium/armedium/armediumarmedium_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, FLOWREFDETAILORDERNO, MATCHNO, MATCHTYPE, MEDIUMNO, MEDIUMDATE, PAYMENTTYPE, AMOUNT
- query: เหมือน `WEB-INF/jsp/armedium/form/armedium/armedium/armediumarmedium_L.jrxml`

### `WEB-INF/jsp/armedium/report/armedium/armedium/armediumarmedium_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, FLOWREFDETAILORDERNO, MATCHNO, MATCHTYPE, MEDIUMNO, MEDIUMDATE, PAYMENTTYPE, AMOUNT
- query: เหมือน `WEB-INF/jsp/armedium/form/armedium/armedium/armediumarmedium_L.jrxml`

### `WEB-INF/jsp/armedium/report/armedium/armedium/armediumarmedium_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, FLOWREFDETAILORDERNO, MATCHNO, MATCHTYPE, MEDIUMNO, MEDIUMDATE, PAYMENTTYPE, AMOUNT
- query: เหมือน `WEB-INF/jsp/armedium/form/armedium/armedium/armediumarmedium_L.jrxml`

