# Glaccount — AC-GLAccount / หมายเลขรายการลงบัญชี

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | GlaccountFacade |
| โมดูล | AC |
| ตารางหลัก | `glaccountglaccount` (UAT ~846 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `glaccountglaccount` (UAT ~846 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | NO |  | UNI | รหัสบัญชี / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อบัญชียาว / shortname | labelTextL | Y |  |
| shortname | String | varchar(64) | NO |  |  | ชื่อบัญชีสั้น / shortname | text |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / charttype | labelTextL |  | opt: usagestatus |
| charttype | String | varchar(64) | YES |  |  | หมวดบัญชี / accountnature | labelTextL | Y | opt: charttype |
| accountnature | String | varchar(64) | NO |  |  | ค่าเดบิต/เครดิต / description | labelTextL |  | opt: accountnature |
| description | String | varchar(64) | YES |  |  | รายละเอียด / costcenter | text |  |  |
| costcenter | String | varchar(64) | NO |  |  | CostCenter / profitcenter | radio |  | opt: costcenter |
| profitcenter | String | varchar(64) | NO |  |  | ProfitCenter / levelaccount | radio |  | opt: profitcenter |
| levelaccount | Integer | decimal(10,0) | NO | 0 |  | ระดับบัญชี / accounttype | labelNumberR |  |  |
| accounttype | String | varchar(64) | NO |  |  | ประเภทบัญชี / control account | radio |  | opt: accounttype |
| block | String | varchar(64) | NO |  |  | Block / depstatus | text |  |  |
| depstatus | String | varchar(64) | NO |  |  | Depstatus / negative | text |  |  |
| negative | String | varchar(64) | NO |  |  | ลงบัญชีแบบติดลบได้ / postauto_manual | radio |  | opt: negative |
| postauto_manual | String | varchar(64) | NO |  |  | Auto และ Manual / postmanual | radio |  | opt: postauto_manual |
| postmanual | String | varchar(64) | NO |  |  | Manual เท่านั้น / postautomatic | radio |  | opt: postmanual |
| postautomatic | String | varchar(64) | NO |  |  | Auto เท่านั้น / balancedisplay | radio |  | opt: postautomatic |
| balancedisplay | String | varchar(64) | NO |  |  | แสดงยอดขึ้นอยู่กับค่า Balance / costofsale | radio |  | opt: balancedisplay |
| costofsale | String | varchar(64) | NO |  |  | มีต้นทุนขาย / asset | text |  |  |
| asset | String | varchar(64) | NO |  |  | มีบัญชีสินทรัพย์ / postingoption | text |  |  |
| postingoption | String | varchar(64) | NO |  |  | ทางเลือกในการเปิดปิดบัญชี / postingtype | text |  |  |
| postingtype | String | varchar(64) | NO |  |  | ประเภทการลงบัญชี / postingtype | text |  |  |
| glaccount_doctype | String | varchar(64) | NO |  |  | กระทบรายงานภาษี / glaccount_doctype | select |  | opt: glaccount_doctype |
| is_subledger | String | varchar(64) | NO | N |  | ทำรายตัวหรือไม่ / is_subledger | radio |  | opt: is_subledger |
| subledgertype | String | varchar(64) | NO | N |  | ประเภทรายตัว / subledgertype | select |  | opt: subledgertype |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| controlaccountID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| controlaccountCode | String | varchar(50) | NO |  |  | รหัสบัญชีคุม / blockCode | labelTextL |  |  |
| controlaccountName | String | varchar(64) | NO |  |  | ชื่อบัญชีคุม / blockName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `CURRENCYCODE` varchar(50), `CURRENCYNAME` varchar(64), `CURRENCYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `ISBANK` varchar(10), `GLACCOUNT_TYPE` varchar(250)

index: UNIQUE PRIMARY(id
) · UNIQUE glaccountglaccount_UIL(CODE
) · idx_glaccount_code_id_name(CODE
,id
,NAME
) · idx_glaccount_controlid(CONTROLACCOUNTID
,id
,NAME
) · idx_glaccount_id_code(id
,CODE
)

### SubledgerItem — `glaccountglaccountsubledgeritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| subledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| subledgerCode | String | varchar(50) | NO |  |  | บัญชีแยกประเภทย่อย / subledger | labelText |  |  |
| subledgerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLACCOUNTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLACCOUNT_UIL(GLACCOUNTID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLACCOUNTID
,DETAILORDERNO
)

### ReportItem — `glaccountglaccountreportitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| bs_pl | String | varchar(64) | NO |  |  | บัญชีอยู่ในงบ / bs_pl | labelText |  |  |
| accountgroup | String | varchar(64) | NO |  |  | หมวดบัญชี / accountgroup | labelText |  |  |
| accountdisplay | String | varchar(64) | NO |  |  | บัญชีที่แสดงผล / accountdisplay | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLACCOUNTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLACCOUNT_UIL(GLACCOUNTID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLACCOUNTID
,DETAILORDERNO
)

### ReversetItem — `glaccountglaccountreversetitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / costcenter | text |  |  |
| reverseglaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| reverseglaccountCode | String | varchar(50) | NO |  |  | บัญชีกลับ / reverseglaccount | labelText |  |  |
| reverseglaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLACCOUNTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLACCOUNT_UIL(GLACCOUNTID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLACCOUNTID
,DETAILORDERNO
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
business-documents type=Glaccount
  standard
    states
    task-list
  business-document name=Glaccount type=Glaccount version=1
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
    init-attribute
      init-attribute-member data-type=red.inf.glaccount.glaccount.GlaccountModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AD_INITIAL_GLACCOUNT
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AD_INITIAL_GLACCOUNT`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/glaccount/form/glaccount/glaccount/glaccountglaccount_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, CHARTTYPE, SHORTNAME, NAME, DESCRIPTION, POSTINGOPTION, FISCALYEAR, PERIOD, COSTOFSALE, ASSET, BCODE, BNAME, POSTINGTYPE, ACCOUNTGROUP, ACCOUNTTYPE, CCODE, CNAME, ACCOUNTNATURE, BLOCK, DEPSTATUS, POSTMANUAL, POSTAUTOMATIC, POSTAUTO_MANUAL, NEGATIVE

```sql
SELECT A.ID ,A.CODE,A.CHARTTYPE,A.SHORTNAME,A.NAME,A.DESCRIPTION,A.POSTINGOPTION,A.FISCALYEAR,A.PERIOD,A.COSTOFSALE,A.ASSET,B.CODE AS BCODE,B.NAME AS BNAME,A.POSTINGTYPE,A.ACCOUNTGROUP,A.ACCOUNTTYPE,C.CODE AS CCODE,C.NAME AS CNAME,A.ACCOUNTNATURE,A.BLOCK,A.DEPSTATUS,A.POSTMANUAL,A.POSTAUTOMATIC,A.POSTAUTO_MANUAL,A.NEGATIVE FROM  glaccountglaccount A , currencycurrency B, glaccountgroupglaccountgroup C WHERE  A.GLACCOUNTGROUPID = C.ID AND  A.CURRENCYID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/glaccount/form/glaccount/glaccount/glaccountglaccount_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, CHARTTYPE, SHORTNAME, NAME, DESCRIPTION, POSTINGOPTION, FISCALYEAR, PERIOD, COSTOFSALE, ASSET, BCODE, BNAME, POSTINGTYPE, ACCOUNTGROUP, ACCOUNTTYPE, CCODE, CNAME, ACCOUNTNATURE, BLOCK, DEPSTATUS, POSTMANUAL, POSTAUTOMATIC, POSTAUTO_MANUAL, NEGATIVE
- query: เหมือน `WEB-INF/jsp/glaccount/form/glaccount/glaccount/glaccountglaccount_L.jrxml`

### `WEB-INF/jsp/glaccount/form/glaccount/glaccount/glaccountglaccountreportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.glaccountID  FROM  glaccountglaccountreportitem A  WHERE GLACCOUNTID=$P{masterid}
```

### `WEB-INF/jsp/glaccount/form/glaccount/glaccount/glaccountglaccountreportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/glaccount/form/glaccount/glaccount/glaccountglaccountreportitem_L.jrxml`

### `WEB-INF/jsp/glaccount/form/glaccount/glaccount/glaccountglaccountreversetitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.glaccountID  FROM  glaccountglaccountreversetitem A , glaccountglaccount B WHERE  A.REVERSEGLACCOUNTID = B.ID AND GLACCOUNTID=$P{masterid}
```

### `WEB-INF/jsp/glaccount/form/glaccount/glaccount/glaccountglaccountreversetitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/glaccount/form/glaccount/glaccount/glaccountglaccountreversetitem_L.jrxml`

### `WEB-INF/jsp/glaccount/form/glaccount/glaccount/glaccountglaccountsubledgeritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.glaccountID  FROM  glaccountglaccountsubledgeritem A , subledgersubledger B WHERE  A.SUBLEDGERID = B.ID AND GLACCOUNTID=$P{masterid}
```

### `WEB-INF/jsp/glaccount/form/glaccount/glaccount/glaccountglaccountsubledgeritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/glaccount/form/glaccount/glaccount/glaccountglaccountsubledgeritem_L.jrxml`

### `WEB-INF/jsp/glaccount/report/glaccount/glaccount/glaccountglaccount_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, CHARTTYPE, SHORTNAME, NAME, DESCRIPTION, POSTINGOPTION, FISCALYEAR, PERIOD, COSTOFSALE, ASSET, BCODE, BNAME, POSTINGTYPE, ACCOUNTGROUP, ACCOUNTTYPE, CCODE, CNAME, ACCOUNTNATURE, BLOCK, DEPSTATUS, POSTMANUAL, POSTAUTOMATIC, POSTAUTO_MANUAL, NEGATIVE
- query: เหมือน `WEB-INF/jsp/glaccount/form/glaccount/glaccount/glaccountglaccount_L.jrxml`

### `WEB-INF/jsp/glaccount/report/glaccount/glaccount/glaccountglaccount_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, CHARTTYPE, SHORTNAME, NAME, DESCRIPTION, POSTINGOPTION, FISCALYEAR, PERIOD, COSTOFSALE, ASSET, BCODE, BNAME, POSTINGTYPE, ACCOUNTGROUP, ACCOUNTTYPE, CCODE, CNAME, ACCOUNTNATURE, BLOCK, DEPSTATUS, POSTMANUAL, POSTAUTOMATIC, POSTAUTO_MANUAL, NEGATIVE
- query: เหมือน `WEB-INF/jsp/glaccount/form/glaccount/glaccount/glaccountglaccount_L.jrxml`

### `WEB-INF/jsp/glaccount/report/glaccount/glaccount/glaccountglaccountreportitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GLACCOUNTID  FROM  glaccountglaccountreportitem A  WHERE GLACCOUNTID=$P{masterid}
```

### `WEB-INF/jsp/glaccount/report/glaccount/glaccount/glaccountglaccountreportitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/glaccount/report/glaccount/glaccount/glaccountglaccountreportitem_L.jrxml`

### `WEB-INF/jsp/glaccount/report/glaccount/glaccount/glaccountglaccountreversetitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GLACCOUNTID  FROM  glaccountglaccountreversetitem A , glaccountglaccount B WHERE  A.REVERSEGLACCOUNTID = B.ID AND GLACCOUNTID=$P{masterid}
```

### `WEB-INF/jsp/glaccount/report/glaccount/glaccount/glaccountglaccountreversetitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/glaccount/report/glaccount/glaccount/glaccountglaccountreversetitem_L.jrxml`

### `WEB-INF/jsp/glaccount/report/glaccount/glaccount/glaccountglaccountsubledgeritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GLACCOUNTID  FROM  glaccountglaccountsubledgeritem A , subledgersubledger B WHERE  A.SUBLEDGERID = B.ID AND GLACCOUNTID=$P{masterid}
```

### `WEB-INF/jsp/glaccount/report/glaccount/glaccount/glaccountglaccountsubledgeritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/glaccount/report/glaccount/glaccount/glaccountglaccountsubledgeritem_L.jrxml`

