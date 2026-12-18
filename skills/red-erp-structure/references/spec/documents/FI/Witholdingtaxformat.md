# Witholdingtaxformat — FI-Witholdingtaxformat / อัตราภาษีหักณ.ที่จ่าย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | WitholdingtaxformatFacade |
| โมดูล | FI |
| ตารางหลัก | `witholdingtaxformatwitholdingtaxformat` (UAT ~33 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `witholdingtaxformatwitholdingtaxformat` (UAT ~33 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสรูปแบบภาษีหักณ.ที่จ่าย | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | คำอธิบาย / Witholdingtaxformat | labelTextL | Y |  |
| usagestatus | String | varchar(50) | NO |  |  | สถานะการใช้งาน | select |  | opt: usagestatus |
| effectivedate | Date | date | NO |  |  | วันที่มีผลบังคับใช้ | textDate |  |  |
| minimumtaxbase | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนขั้นต่ำที่ต้องเสียภาษี | textNumber2p |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE witholdingtaxformatwitholdingtaxformat_UIL(CODE
)

### taxformatItem — `witholdingtaxformatwitholdingtaxformattaxformatitem` (UAT ~591 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| taxform | String | varchar(64) | NO |  |  | แบบยื่นรายการภาษี | select |  | opt: taxform |
| business_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีหัก ณ ที่จ่าย | eba_labelNumber2pR |  |  |
| partner_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษี (ผู้ถูกหัก) | eba_labelNumber2pR |  |  |
| paytype | String | varchar(64) | YES |  |  | ผู้จ่ายเงิน | select |  | opt: paytype |
| paytype_remark | String | varchar(64) | YES |  |  | ระบุ | labelText |  |  |
| businesspartnertypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| businesspartnertypeCode | String | varchar(64) | NO |  |  | ประเภทบริษัท | labelText |  |  |
| businesspartnertypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtaxID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| witholdingtaxCode | String | varchar(64) | NO |  |  | ภาษีหัก ณ ที่จ่าย | labelText |  |  |
| witholdingtaxName | String | varchar(64) | NO |  |  |  |  |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | เลขที่บัญชี (ภาษี) | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `WITHOLDINGTAXFORMATID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(WITHOLDINGTAXFORMATID
,DETAILORDERNO
) · UNIQUE WITHOLDINGTAXFORMAT_UIL(WITHOLDINGTAXFORMATID
,DETAILORDERNO
) · idx_BUSINESSPARTNERTYPEID(BUSINESSPARTNERTYPEID
) · idx_WITHOLDINGTAXFORMATID(WITHOLDINGTAXFORMATID
) · idx_WITHOLDINGTAXID(WITHOLDINGTAXID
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
business-documents type=Witholdingtaxformat
  standard
    states
    task-list
  business-document name=Witholdingtaxformat type=Witholdingtaxformat version=1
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
      init-attribute-member data-type=red.inf.witholdingtaxformat.witholdingtaxformat.WitholdingtaxformatModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_WITHOLDINGTAXFORM
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_INITIAL_WITHOLDINGTAXFORM`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/witholdingtaxformat/form/witholdingtaxformat/witholdingtaxformat/witholdingtaxformatwitholdingtaxformat_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE, MINIMUMTAXBASE

```sql
SELECT A.ID ,A.CODE,A.NAME,A.EFFECTIVEDATE,A.MINIMUMTAXBASE FROM  witholdingtaxformatwitholdingtaxformat A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/witholdingtaxformat/form/witholdingtaxformat/witholdingtaxformat/witholdingtaxformatwitholdingtaxformat_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE, MINIMUMTAXBASE
- query: เหมือน `WEB-INF/jsp/witholdingtaxformat/form/witholdingtaxformat/witholdingtaxformat/witholdingtaxformatwitholdingtaxformat_L.jrxml`

### `WEB-INF/jsp/witholdingtaxformat/form/witholdingtaxformat/witholdingtaxformat/witholdingtaxformatwitholdingtaxformattaxformatitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.witholdingtaxformatID  FROM  witholdingtaxformatwitholdingtaxformattaxformatitem A , businesspartnertypebusinesspartnertype B, glaccountglaccount D, witholdingtaxwitholdingtax C WHERE  A.GLACCOUNTID = D.ID AND  A.WITHOLDINGTAXID = C.ID AND  A.BUSINESSPARTNERTYPEID = B.ID AND WITHOLDINGTAXFORMATID=$P{masterid}
```

### `WEB-INF/jsp/witholdingtaxformat/form/witholdingtaxformat/witholdingtaxformat/witholdingtaxformatwitholdingtaxformattaxformatitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/witholdingtaxformat/form/witholdingtaxformat/witholdingtaxformat/witholdingtaxformatwitholdingtaxformattaxformatitem_L.jrxml`

### `WEB-INF/jsp/witholdingtaxformat/report/witholdingtaxformat/witholdingtaxformat/witholdingtaxformatwitholdingtaxformat_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE, MINIMUMTAXBASE
- query: เหมือน `WEB-INF/jsp/witholdingtaxformat/form/witholdingtaxformat/witholdingtaxformat/witholdingtaxformatwitholdingtaxformat_L.jrxml`

### `WEB-INF/jsp/witholdingtaxformat/report/witholdingtaxformat/witholdingtaxformat/witholdingtaxformatwitholdingtaxformat_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, EFFECTIVEDATE, MINIMUMTAXBASE
- query: เหมือน `WEB-INF/jsp/witholdingtaxformat/form/witholdingtaxformat/witholdingtaxformat/witholdingtaxformatwitholdingtaxformat_L.jrxml`

### `WEB-INF/jsp/witholdingtaxformat/report/witholdingtaxformat/witholdingtaxformat/witholdingtaxformatwitholdingtaxformattaxformatitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.WITHOLDINGTAXFORMATID  FROM  witholdingtaxformatwitholdingtaxformattaxformatitem A , businesspartnertypebusinesspartnertype B, glaccountglaccount D, witholdingtaxwitholdingtax C WHERE  A.GLACCOUNTID = D.ID AND  A.WITHOLDINGTAXID = C.ID AND  A.BUSINESSPARTNERTYPEID = B.ID AND WITHOLDINGTAXFORMATID=$P{masterid}
```

### `WEB-INF/jsp/witholdingtaxformat/report/witholdingtaxformat/witholdingtaxformat/witholdingtaxformatwitholdingtaxformattaxformatitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/witholdingtaxformat/report/witholdingtaxformat/witholdingtaxformat/witholdingtaxformatwitholdingtaxformattaxformatitem_L.jrxml`

