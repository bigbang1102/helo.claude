# Materialtype — CR- ประเภทสินค้า (Materialtype) / ประเภทสินค้า

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | MaterialtypeFacade |
| โมดูล | CR |
| ตารางหลัก | `materialtypematerialtype` (UAT ~95 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `materialtypematerialtype` (UAT ~95 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัสประเภทสินค้า / name | labelTextLH |  | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อประเภทสินค้า / name | labelTextL |  |  |
| name_en | String | varchar(64) | NO |  |  | ชื่อประเภทสินค้า(EN) / name_en | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / description | select |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / costing_model | labelTextL |  |  |
| costing_model | String | varchar(10) | NO |  |  | รูปแบบการคิดต้นทุน / stocktype | labelTextL |  | opt: costing_model |
| is_prohibitvat | Boolean | char(1) | NO | N | PRI | ไม่ใช้สิทธิ์ภาษีซื้อ / is_collection | boolean |  |  |
| is_collection | Boolean | char(1) | NO | N |  | เรียกเก็บเป็นงวด / is_settlement | boolean |  |  |
| is_settlement | Boolean | char(1) | NO | N |  | หักล้างยอด / is_settlement | labelTextL |  |  |
| settle_type | String | varchar(50) | YES |  |  | ชนิดของข้อมูล / settle_type | labelTextL |  | opt: settle_type |
| collection_type | String | varchar(64) | NO |  |  | ชนิดของ settlement / collection_type | select |  | opt: collection_type |
| special_materialtype | String | varchar(50) | NO |  | MUL | ประเภทสินค้าพิเศษ / special_materialtype | select |  | opt: special_materialtype |
| do_gigr | String | varchar(64) | NO | N |  | สร้างเอกสารStockหรือไม่ / do_gigr | select |  | opt: do_gigr |
| materialtype_image | String | varchar(64) | NO |  |  | รูปภาพประกอบ / materialtype_image | upload |  |  |
| downloadmaterialtype_image | String | varchar(64) | NO |  |  | downloadรูปภาพประกอบ / downloadmaterialtype_image | downloadfromupload |  | opt: downloadmaterialtype_image |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| reconcilation_glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| reconcilation_glaccountCode | String | varchar(64) | NO |  |  | Reconcilation GLAccount / reconcilation_glaccount | text |  |  |
| reconcilation_glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| stocktypeCode | String | varchar(50) | NO |  | MUL | ประเภทสต็อก / is_prohibitvat | text | Y |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `DO_PURCHASEINFORECORD` varchar(64), `DO_STOCK` varchar(10), `DO_GR` varchar(10), `COSTING_PROCEDURE` varchar(64), `DEPRECIATIONAREAID` decimal(10,0), `DEPRECIATIONAREACODE` varchar(64), `DEPRECIATIONAREANAME` varchar(64), `ASSETTYPEID` decimal(10,0), `ASSETTYPECODE` varchar(64), `ASSETTYPENAME` varchar(64), `IS_CLAIMVAT` char(1), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
,IS_PROHIBITVAT
) · materialtype_special_materialtype_idx(SPECIAL_MATERIALTYPE
) · materialtype_stocktypecode_idx(STOCKTYPECODE
) · materialtype_stocktypeid_idx(STOCKTYPEID
) · UNIQUE materialtypematerialtype_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Materialtype
  standard
    states
    task-list
  business-document name=Materialtype type=Materialtype version=1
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
      init-attribute-member data-type=red.inf.materialtype.materialtype.MaterialtypeModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_MATERIALTYPE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_MATERIALTYPE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/materialtype/form/materialtype/materialtype/materialtypematerialtype_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DO_PURCHASEINFORECORD, DO_STOCK, DO_GR, COSTING_PROCEDURE, DESCRIPTION

```sql
SELECT A.ID ,A.CODE,A.NAME,A.DO_PURCHASEINFORECORD,A.DO_STOCK,A.DO_GR,A.COSTING_PROCEDURE,A.DESCRIPTION FROM  materialtypematerialtype A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/materialtype/form/materialtype/materialtype/materialtypematerialtype_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DO_PURCHASEINFORECORD, DO_STOCK, DO_GR, COSTING_PROCEDURE, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/materialtype/form/materialtype/materialtype/materialtypematerialtype_L.jrxml`

### `WEB-INF/jsp/materialtype/report/materialtype/materialtype/materialtypematerialtype_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DO_PURCHASEINFORECORD, DO_STOCK, DO_GR, COSTING_PROCEDURE, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/materialtype/form/materialtype/materialtype/materialtypematerialtype_L.jrxml`

### `WEB-INF/jsp/materialtype/report/materialtype/materialtype/materialtypematerialtype_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, DO_PURCHASEINFORECORD, DO_STOCK, DO_GR, COSTING_PROCEDURE, DESCRIPTION
- query: เหมือน `WEB-INF/jsp/materialtype/form/materialtype/materialtype/materialtypematerialtype_L.jrxml`

