# Bankstatement — AC-Bankstatement / รายการเคลื่อนไหวบัญชีเงินฝาก

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | BankstatementFacade |
| โมดูล | CO |
| ตารางหลัก | `bankstatementbankstatement` (UAT ~4 แถว) |
| รุ่นย่อย (businessdocumentextend) | BST,Bankstatement |
| ใช้ใน BP | GEN_CO_001 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `bankstatementbankstatement` (UAT ~4 แถว)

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
| processmonth | Integer | decimal(10,0) | YES | 0 | MUL | เดือน / processmonth | labelNumberR | Y |  |
| processyear | Integer | decimal(10,0) | YES | 0 | MUL | ปี / processyear | labelNumberR |  |  |
| openingbalance | Double | decimal(21,5) | NO | 0.00000 |  | ยอดยกมา / openingbalance | labelNumber2pR |  |  |
| tolerance_percent | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนต่างเปอร์เซ็นต์ / tolerance_percent | textNumber2p |  |  |
| tolerance_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนต่างจำนวนเงิน / tolerance_amount | textNumber2p |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(50) | NO |  |  | ประเภทรายการ / movementtype | text | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| bankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankbookCode | String | varchar(50) | NO |  | MUL | รหัสเลขที่บัญชี / bankbookCode | labelTextL |  |  |
| bankbookName | String | varchar(64) | NO |  |  | ชื่อเลขที่บัญชี / bankbookName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(250) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(250) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · bankstatement_bankbookcode_idx(BANKBOOKCODE
) · bankstatement_processmonth_idx(PROCESSMONTH
) · bankstatement_processyear_idx(PROCESSYEAR
) · bankstatement_status_idx(STATUS
) · bankstatement_txdate_idx(TXDATE
) · bankstatement_txno_idx(TXNO
) · bankstatement_txtype_idx(TXTYPE
) · UNIQUE bankstatementbankstatement_UIL(TXNO
)

### BankStatementItem — `bankstatementbankstatementbankstatementitem` (UAT ~11 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| referencekey | String | varchar(64) | NO |  |  | เอกสารอ้างอิง / referencekey | labelText |  |  |
| referencetype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / referencetype | labelText |  |  |
| flow_refdoctype | String | varchar(40) | NO |  | MUL | เลขที่เอกสารการจ่าย / flowrefdocno | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  | MUL | ประเภทเอกสารการจ่าย / flowrefdoctype | labelText |  |  |
| bankstatementtxno | String | varchar(64) | NO |  |  | เลขที่ Bank Statement / bankstatementtxno | labelText |  |  |
| processdate | Date | date | NO |  | MUL | วันที่ / processdate | labelDate |  |  |
| tranno | String | varchar(64) | NO |  |  | Tx. No. / tranno | labelText |  |  |
| paymenttype | String | varchar(64) | NO |  |  | ประเภทการจ่าย / paymenttype | select |  | opt: paymenttype |
| chequeno | String | varchar(64) | NO |  |  | เลขที่เช็ค / chequeno | labelText |  |  |
| debit | Double | decimal(21,5) | NO | 0.00000 |  | ฝาก / depositamount | eba_labelNumber2pR |  |  |
| credit | Double | decimal(21,5) | NO | 0.00000 |  | ถอน / withdrawamount | eba_labelNumber2pR |  |  |
| endingbalance | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงเหลือ / endingbalance | eba_labelNumber2pR |  |  |
| arapamount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / arapamount | eba_labelNumber2pR |  |  |
| diffamount | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่าง / drcrdiff | eba_labelNumber2pR |  |  |
| forcematch | String | varchar(64) | NO |  |  | Force Match / forcematch | select |  | opt: forcematch |
| matchtype | String | varchar(64) | NO |  |  | ประเภทการ Match / matchtype | labelText |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| status | String | varchar(10) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flowrefdocdate | labelText |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flowrefdetailorderno | labelText |  |  |
| parent_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง  / parent_refdetailorderno | eba_labelNumberR |  |  |
| description1 | String | varchar(64) | NO |  |  | คำอธิบาย1 / description1 | labelText |  |  |
| matchid | String | varchar(64) | NO |  | MUL | รหัส Reference / matchid | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BANKSTATEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BANKSTATEMENT_UIL(BANKSTATEMENTID
,DETAILORDERNO
) · UNIQUE PRIMARY(BANKSTATEMENTID
,DETAILORDERNO
) · bankstatementbankstatementitem_flow_refdocno_idx(FLOW_REFDOCNO
) · bankstatementbankstatementitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · bankstatementbankstatementitem_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · bankstatementbankstatementitem_matchid(MATCHID
) · detailorderno_idx(DETAILORDERNO
) · flow_refdetailorderno_idx(FLOW_REFDOCNO
) · processdate_idx(PROCESSDATE
) · status_idx(STATUS
)

### ReferenceItem — `bankstatementbankstatementreferenceitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  | MUL | เลขที่เอกสารการจ่าย / flowrefdocno | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  | MUL | ประเภทเอกสารการจ่าย / flowrefdoctype | labelText |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / amount | eba_labelNumber2pR |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 | MUL | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| matchid | String | varchar(64) | YES |  | MUL | รหัส Reference / matchid | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BANKSTATEMENTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: BANKSTATEMENT_FLOW_REFDOCNO_IDX(FLOW_REFDOCNO
) · BANKSTATEMENT_REFDETAILORDERNO_IDX(REFDETAILORDERNO
) · UNIQUE BANKSTATEMENT_UIL(BANKSTATEMENTID
,DETAILORDERNO
) · UNIQUE PRIMARY(BANKSTATEMENTID
,DETAILORDERNO
) · bankstatementreferenceitem_flow_refdoctype_flow_refdocno_idx(FLOW_REFDOCTYPE
,FLOW_REFDOCNO
) · bankstatementreferenceitem_matchid(MATCHID
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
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
business-documents type=Bankstatement
  standard
    states
    task-list
  business-document name=Bankstatement type=Bankstatement version=1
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
      action name=unlock
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
    states
    hidden
      attribute-member data-type=red.inf.bankstatement.bankstatement.BankstatementModel
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementBankStatementItemModel name=BankStatementItem
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementAPMediumItemModel name=APMediumItem
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementARMediumItemModel name=ARMediumItem
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementARAPNotMatchItemModel name=ARAPNotMatchItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementBankStatementItemModel name=BankStatementItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementWDOItemModel name=WDOItem
          attributes class-name=red.inf.bankstatement.bankstatement.BankstatementWDOSubItemModel name=WDOSubItem
            attribute data-type=java.lang.Integer name=detailOrderNo
            attribute data-type=java.lang.String name=mediumtxno
            attribute data-type=java.lang.String name=mediumtxtype
            attribute data-type=java.lang.String name=mediumno
            attribute data-type=java.sql.Date name=mediumdate
            attribute data-type=java.lang.String name=reftxno
            attribute data-type=java.lang.String name=reftxtype
            attribute data-type=java.lang.Double name=amount
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementDPOItemModel name=DPOItem
          attributes class-name=red.inf.bankstatement.bankstatement.BankstatementDPOSubItemModel name=DPOSubItem
            attribute data-type=java.lang.Integer name=detailOrderNo
            attribute data-type=java.lang.String name=mediumtxno
            attribute data-type=java.lang.String name=mediumtxtype
            attribute data-type=java.lang.String name=mediumno
            attribute data-type=java.sql.Date name=mediumdate
            attribute data-type=java.lang.String name=reftxno
            attribute data-type=java.lang.String name=reftxtype
            attribute data-type=java.lang.Double name=amount
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementARAPNotMatchItemModel name=ARAPNotMatchItem
  business-document name=BST type=BST version=1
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
      action name=unlock
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
    init-value
      init-attribute-member
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementBankStatementItemModel name=BankStatementItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementWDOItemModel name=WDOItem
          attributes class-name=red.inf.bankstatement.bankstatement.BankstatementWDOSubItemModel name=WDOSubItem
            attribute data-type=java.lang.Integer name=detailOrderNo
            attribute data-type=java.lang.String name=mediumtxno
            attribute data-type=java.lang.String name=mediumtxtype
            attribute data-type=java.lang.String name=mediumno
            attribute data-type=java.sql.Date name=mediumdate
            attribute data-type=java.lang.String name=reftxno
            attribute data-type=java.lang.String name=reftxtype
            attribute data-type=java.lang.Double name=amount
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementDPOItemModel name=DPOItem
          attributes class-name=red.inf.bankstatement.bankstatement.BankstatementDPOSubItemModel name=DPOSubItem
            attribute data-type=java.lang.Integer name=detailOrderNo
            attribute data-type=java.lang.String name=mediumtxno
            attribute data-type=java.lang.String name=mediumtxtype
            attribute data-type=java.lang.String name=mediumno
            attribute data-type=java.sql.Date name=mediumdate
            attribute data-type=java.lang.String name=reftxno
            attribute data-type=java.lang.String name=reftxtype
            attribute data-type=java.lang.Double name=amount
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementARAPNotMatchItemModel name=ARAPNotMatchItem
    states
    hidden
      attribute-member data-type=red.inf.bankstatement.bankstatement.BankstatementModel
        attribute hiddentype=hide name=txType
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementBankStatementItemModel name=BankStatementItem
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementWDOItemModel name=WDOItem
          attributes class-name=red.inf.bankstatement.bankstatement.BankstatementWDOSubItemModel name=WDOSubItem
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementDPOItemModel name=DPOItem
          attributes class-name=red.inf.bankstatement.bankstatement.BankstatementDPOSubItemModel name=DPOSubItem
        attributes class-name=red.inf.bankstatement.bankstatement.BankstatementARAPNotMatchItemModel name=ARAPNotMatchItem
    init-attribute
      init-attribute-member data-type=red.inf.bankstatement.bankstatement.BankstatementModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CO_INITIAL_BANKSTATEMENT
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CO_INITIAL_BANKSTATEMENT`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatement_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, PROCESSMONTH, PROCESSYEAR, BCODE, BNAME, OPENINGBALANCE

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.PROCESSMONTH,A.PROCESSYEAR,B.CODE AS BCODE,B.NAME AS BNAME,A.OPENINGBALANCE FROM  bankstatementbankstatement A , bankbookbankbook B WHERE  A.BANKBOOKID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatement_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, PROCESSMONTH, PROCESSYEAR, BCODE, BNAME, OPENINGBALANCE
- query: เหมือน `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatement_L.jrxml`

### `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatementarapnotmatchitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.bankstatementID  FROM  bankstatementbankstatementarapnotmatchitem A  WHERE BANKSTATEMENTID=$P{masterid}
```

### `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatementarapnotmatchitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatementarapnotmatchitem_L.jrxml`

### `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatementbankstatementitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.bankstatementID  FROM  bankstatementbankstatementbankstatementitem A  WHERE BANKSTATEMENTID=$P{masterid}
```

### `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatementbankstatementitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatementbankstatementitem_L.jrxml`

### `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatementdpoitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.bankstatementID  FROM  bankstatementbankstatementdpoitem A  WHERE BANKSTATEMENTID=$P{masterid}
```

### `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatementdpoitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatementdpoitem_L.jrxml`

### `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatementwdoitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.bankstatementID  FROM  bankstatementbankstatementwdoitem A  WHERE BANKSTATEMENTID=$P{masterid}
```

### `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatementwdoitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatementwdoitem_L.jrxml`

### `WEB-INF/jsp/bankstatement/report/bankstatement/bankstatement/bankstatementbankstatement_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, PROCESSMONTH, PROCESSYEAR, BCODE, BNAME, OPENINGBALANCE
- query: เหมือน `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatement_L.jrxml`

### `WEB-INF/jsp/bankstatement/report/bankstatement/bankstatement/bankstatementbankstatement_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, PROCESSMONTH, PROCESSYEAR, BCODE, BNAME, OPENINGBALANCE
- query: เหมือน `WEB-INF/jsp/bankstatement/form/bankstatement/bankstatement/bankstatementbankstatement_L.jrxml`

### `WEB-INF/jsp/bankstatement/report/bankstatement/bankstatement/bankstatementbankstatementarapnotmatchitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.BANKSTATEMENTID  FROM  bankstatementbankstatementarapnotmatchitem A  WHERE BANKSTATEMENTID=$P{masterid}
```

### `WEB-INF/jsp/bankstatement/report/bankstatement/bankstatement/bankstatementbankstatementarapnotmatchitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/bankstatement/report/bankstatement/bankstatement/bankstatementbankstatementarapnotmatchitem_L.jrxml`

### `WEB-INF/jsp/bankstatement/report/bankstatement/bankstatement/bankstatementbankstatementbankstatementitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.BANKSTATEMENTID  FROM  bankstatementbankstatementbankstatementitem A  WHERE BANKSTATEMENTID=$P{masterid}
```

### `WEB-INF/jsp/bankstatement/report/bankstatement/bankstatement/bankstatementbankstatementbankstatementitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/bankstatement/report/bankstatement/bankstatement/bankstatementbankstatementbankstatementitem_L.jrxml`

### `WEB-INF/jsp/bankstatement/report/bankstatement/bankstatement/bankstatementbankstatementdpoitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.BANKSTATEMENTID  FROM  bankstatementbankstatementdpoitem A  WHERE BANKSTATEMENTID=$P{masterid}
```

### `WEB-INF/jsp/bankstatement/report/bankstatement/bankstatement/bankstatementbankstatementdpoitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/bankstatement/report/bankstatement/bankstatement/bankstatementbankstatementdpoitem_L.jrxml`

### `WEB-INF/jsp/bankstatement/report/bankstatement/bankstatement/bankstatementbankstatementwdoitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.BANKSTATEMENTID  FROM  bankstatementbankstatementwdoitem A  WHERE BANKSTATEMENTID=$P{masterid}
```

### `WEB-INF/jsp/bankstatement/report/bankstatement/bankstatement/bankstatementbankstatementwdoitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/bankstatement/report/bankstatement/bankstatement/bankstatementbankstatementwdoitem_L.jrxml`

