# Bankbook — bankbook / บัญชีเงินฝากธนาคาร

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | BankbookFacade |
| โมดูล | FI |
| ตารางหลัก | `bankbookbankbook` (UAT ~9 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `bankbookbankbook` (UAT ~9 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | เลขที่บัญชี / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อบัญชี / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| bankbranch | String | varchar(64) | NO |  |  | สาขา / bankbranch | text |  |  |
| booktype | String | varchar(64) | NO |  |  | ประเภทบัญชี / booktype | select |  | opt: booktype |
| opendate | Date | date | NO |  |  | วันที่เปิดบัญชี / opendate | textDate |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| swiftcode | String | varchar(64) | NO |  |  | Swift Code / swiftcode | text |  |  |
| subcaption | String | varchar(64) | YES |  |  |  |  |  |  |
| bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankCode | String | varchar(64) | NO |  |  | ธนาคาร / bank | text |  |  |
| bankName | String | varchar(64) | NO |  |  |  |  |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | รหัสรหัสหมายเลขบัญชี / glaccountCode | labelTextL | Y |  |
| glaccountName | String | varchar(64) | NO |  |  | ชื่อรหัสหมายเลขบัญชี / glaccountName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp, `BUSINESSENTITYID` decimal(10,0), `BUSINESSENTITYNAME` varchar(250), `BUSINESSENTITYCODE` varchar(250)

index: UNIQUE PRIMARY(id
) · UNIQUE bankbookbankbook_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Bankbook
  standard
    states
    task-list
  business-document name=Bankbook type=Bankbook version=1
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
      init-attribute-member data-type=red.inf.bankbook.bankbook.BankbookModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_BANKBOOK
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_INITIAL_BANKBOOK`, `GEN_FI_P_CHQ_001_Update_Bankbook_Chequeno`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/bankbook/form/bankbook/bankbook/bankbookbankbook_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BCODE, BNAME, BANKBRANCH, BOOKTYPE, OPENDATE

```sql
SELECT A.ID ,A.CODE,A.NAME,B.CODE AS BCODE,B.NAME AS BNAME,A.BANKBRANCH,A.BOOKTYPE,A.OPENDATE FROM  bankbookbankbook A , bankbank B, glaccountglaccount C WHERE  A.GLACCOUNTID = C.ID AND  A.BANKID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/bankbook/form/bankbook/bankbook/bankbookbankbook_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BCODE, BNAME, BANKBRANCH, BOOKTYPE, OPENDATE
- query: เหมือน `WEB-INF/jsp/bankbook/form/bankbook/bankbook/bankbookbankbook_L.jrxml`

### `WEB-INF/jsp/bankbook/form/bankbook/bankbook/bankbookbankbookchequebookitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.bankbookID  FROM  bankbookbankbookchequebookitem A  WHERE BANKBOOKID=$P{masterid}
```

### `WEB-INF/jsp/bankbook/form/bankbook/bankbook/bankbookbankbookchequebookitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/bankbook/form/bankbook/bankbook/bankbookbankbookchequebookitem_L.jrxml`

### `WEB-INF/jsp/bankbook/form/bankbook/bankbook/bankbookbankbookchequevoiditem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.bankbookID  FROM  bankbookbankbookchequevoiditem A  WHERE BANKBOOKID=$P{masterid}
```

### `WEB-INF/jsp/bankbook/form/bankbook/bankbook/bankbookbankbookchequevoiditem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/bankbook/form/bankbook/bankbook/bankbookbankbookchequevoiditem_L.jrxml`

### `WEB-INF/jsp/bankbook/report/bankbook/bankbook/bankbookbankbook_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BCODE, BNAME, BANKBRANCH, BOOKTYPE, OPENDATE
- query: เหมือน `WEB-INF/jsp/bankbook/form/bankbook/bankbook/bankbookbankbook_L.jrxml`

### `WEB-INF/jsp/bankbook/report/bankbook/bankbook/bankbookbankbook_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BCODE, BNAME, BANKBRANCH, BOOKTYPE, OPENDATE
- query: เหมือน `WEB-INF/jsp/bankbook/form/bankbook/bankbook/bankbookbankbook_L.jrxml`

### `WEB-INF/jsp/bankbook/report/bankbook/bankbook/bankbookbankbookchequebookitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.BANKBOOKID  FROM  bankbookbankbookchequebookitem A  WHERE BANKBOOKID=$P{masterid}
```

### `WEB-INF/jsp/bankbook/report/bankbook/bankbook/bankbookbankbookchequebookitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/bankbook/report/bankbook/bankbook/bankbookbankbookchequebookitem_L.jrxml`

### `WEB-INF/jsp/bankbook/report/bankbook/bankbook/bankbookbankbookchequevoiditem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.BANKBOOKID  FROM  bankbookbankbookchequevoiditem A  WHERE BANKBOOKID=$P{masterid}
```

### `WEB-INF/jsp/bankbook/report/bankbook/bankbook/bankbookbankbookchequevoiditem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/bankbook/report/bankbook/bankbook/bankbookbankbookchequevoiditem_L.jrxml`

