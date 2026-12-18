# Branch — Branch / สาขา

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | BranchFacade |
| โมดูล | CR |
| ตารางหลัก | `branchbranch` (UAT ~7 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `branchbranch` (UAT ~7 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัสสาขา / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อสาขา / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  | MUL | สถานะการใช้งาน / address | labelTextL |  | opt: usagestatus |
| address | String | varchar(64) | NO |  |  | ที่อยู่ / tel | text | Y |  |
| tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / fax | text |  |  |
| fax | String | varchar(64) | NO |  |  | เบอร์แฟกซ์ / description | text |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| holidaygroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| holidaygroupCode | String | varchar(64) | NO |  |  | ประเภทวันหยุด / holidaygroup | text |  |  |
| holidaygroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| provinceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| provinceCode | String | varchar(250) | NO |  |  | จังหวัด / province | text |  |  |
| provinceName | String | varchar(250) | NO |  |  |  |  |  |  |
| patternworkdayID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| patternworkdayCode | String | varchar(64) | NO |  |  | รูปแบบวันทำงาน / patternworkday | text |  |  |
| patternworkdayName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businessplaceCode | String | varchar(64) | NO |  |  | สาขาที่ออกใบกำกับภาษี / businessplace | text | Y |  |
| businessplaceName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `ROAD` varchar(64), `SUBDISTRICT` varchar(64), `DISTRICT` varchar(64), `CITY` varchar(64), `ZIPCODE` varchar(64), `COUNTRY` varchar(64), `CENTERID` decimal(10,0), `CENTERCODE` varchar(50), `CENTERNAME` varchar(64), `DEFALUT_STORAGELOCATIONID` decimal(10,0), `DEFALUT_STORAGELOCATIONNAME` varchar(64), `DEFALUT_STORAGELOCATIONCODE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · branch_removestatus(REMOVESTATUS
) · branch_usagestatus(USAGESTATUS
) · UNIQUE branchbranch_UIL(CODE
)

### DeliveryPlaceItem — `branchbranchdeliveryplaceitem` (UAT ~7 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| deliveryplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| deliveryplaceCode | String | varchar(64) | NO |  |  | ชื่อสถานที่รับสินค้า / deliveryplace | labelText |  |  |
| deliveryplaceName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `BRANCHID` decimal(10,0), `DELIVERYPLACE` varchar(64), `ADDRESS` varchar(64), `TEL` varchar(64), `FAX` varchar(64), `DESCRIPTION` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE BRANCH_UIL(BRANCHID
,DETAILORDERNO
) · UNIQUE PRIMARY(BRANCHID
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
business-documents type=Branch
  standard
    states
    task-list
  business-document name=Branch type=Branch version=1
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
      init-attribute-member data-type=red.inf.branch.branch.BranchModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_BRANCH
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_BRANCH`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/branch/form/branch/branch/branchbranch_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BCODE, BNAME, ADDRESS, ROAD, SUBDISTRICT, DISTRICT, CITY, ZIPCODE, COUNTRY, TEL, FAX

```sql
SELECT A.ID ,A.CODE,A.NAME,B.CODE AS BCODE,B.NAME AS BNAME,A.ADDRESS_NO,A.ADDRESS_MOO,A.ADDRESS_TROKSOI,A.ADDRESS_ROAD,A.ADDRESS_SUBDISTRICT,A.ADDRESS_DISTRICT,A.ADDRESS_PROVINCE,A.ADDRESS_POSTALCODE,A.ADDRESS_COUNTRY,A.ROAD,A.SUBDISTRICT,A.DISTRICT,A.CITY,A.ZIPCODE,A.COUNTRY,A.TEL,A.FAX FROM  branchbranch A , centercenter B WHERE  A.CENTERID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/branch/form/branch/branch/branchbranch_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BCODE, BNAME, ADDRESS, ROAD, SUBDISTRICT, DISTRICT, CITY, ZIPCODE, COUNTRY, TEL, FAX
- query: เหมือน `WEB-INF/jsp/branch/form/branch/branch/branchbranch_L.jrxml`

### `WEB-INF/jsp/branch/report/branch/branch/branchbranch_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BCODE, BNAME, ADDRESS, ROAD, SUBDISTRICT, DISTRICT, CITY, ZIPCODE, COUNTRY, TEL, FAX
- query: เหมือน `WEB-INF/jsp/branch/form/branch/branch/branchbranch_L.jrxml`

### `WEB-INF/jsp/branch/report/branch/branch/branchbranch_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, BCODE, BNAME, ADDRESS, ROAD, SUBDISTRICT, DISTRICT, CITY, ZIPCODE, COUNTRY, TEL, FAX
- query: เหมือน `WEB-INF/jsp/branch/form/branch/branch/branchbranch_L.jrxml`

