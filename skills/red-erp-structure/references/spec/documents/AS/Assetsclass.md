# Assetsclass — AS- กลุ่มสินทรัพย์ (AssetsClass) / ข้อมูลกลุ่มสินทรัพย์

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | AssetsclassFacade |
| โมดูล | AS |
| ตารางหลัก | `assetsclassassetsclass` (UAT ~22 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `assetsclassassetsclass` (UAT ~22 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัส AssetClass / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อ AssetClass / name | labelTextL | Y |  |
| assetnumrange | String | varchar(64) | NO |  |  | assetnumrange / assetnumrange | text |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / cut_off_percent | select |  | opt: usagestatus |
| cut_off_percent | Double | decimal(21,5) | NO | 0.00000 |  | กำหนดมูลค่าสุดท้าย(%) / depreciation_by_group | textNumber2p |  |  |
| depreciation_by_group | Boolean | char(1) | NO | N |  | คำนวณค่าเสื่อมแบบกลุ่ม / depreciation_by_group | boolean |  |  |
| lifetime_depreciation | Integer | decimal(10,0) | NO | 0 |  | อายุการใช้งาน คำนวณค่าเสื่อม(ปี) / lifetime_depreciation | textNumber |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| asset_glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| asset_glaccountCode | String | varchar(64) | NO |  |  | รหัสบัญชีทรัพย์สิน / asset_glaccountCode | labelTextL | Y |  |
| asset_glaccountName | String | varchar(64) | NO |  |  | ชื่อบัญชีทรัพย์สิน / asset_glaccountName | labelTextL | Y |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(64) | NO |  |  | บัญชีค่าเสื่อม / glaccount_accumulate | text | Y |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  | Y |  |
| glaccount_accumulateID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccount_accumulateCode | String | varchar(64) | NO |  |  | บัญชีค่าเสื่อมสะสม / glaccount_accumulate | text |  |  |
| glaccount_accumulateName | String | varchar(64) | NO |  |  |  |  |  |  |
| depreciationmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| depreciationmethodCode | String | varchar(64) | NO |  |  | depreciationmethod / depreciationmethod | text | Y |  |
| depreciationmethodName | String | varchar(64) | NO |  |  |  |  | Y |  |
| depreciationkeyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| depreciationkeyCode | String | varchar(64) | NO |  |  | รหัสdepreciationkey / depreciationkeyCode | labelTextL | Y |  |
| depreciationkeyName | String | varchar(64) | NO |  |  | ชื่อdepreciationkey / depreciationkeyName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE assetsclassassetsclass_UIL(CODE
)

### AssetValueItem — `assetsclassassetsclassassetvalueitem` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| processyear | Integer | decimal(10,0) | NO | 0 |  | ปี / processyear | eba_labelNumberR |  |  |
| processmonth | Integer | decimal(10,0) | NO | 0 |  | เดือน / processmonth | select |  | opt: processmonth |
| total_price_assets | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินทรัพย์ / total_price_assets | eba_labelNumber2pR |  |  |
| total_depreciation | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเสื่อมสะสม / total_depreciation | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ASSETSCLASSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ASSETSCLASS_UIL(ASSETSCLASSID
,DETAILORDERNO
) · UNIQUE PRIMARY(ASSETSCLASSID
,DETAILORDERNO
)

### BranchItem — `assetsclassassetsclassbranchitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | labelText |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | สถานที่จัดเก็บ / storagelocation | labelText |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | ผู้ถือครองสินทรัพย์ / employee | labelText |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ASSETSCLASSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ASSETSCLASS_UIL(ASSETSCLASSID
,DETAILORDERNO
) · UNIQUE PRIMARY(ASSETSCLASSID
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
business-documents type=Assetsclass
  standard
    states
    task-list
  business-document name=Assetsclass type=Assetsclass version=1
    states
    validation enable=true end-date=unbound start-date=13/08/2015 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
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
      init-attribute-member data-type=red.inf.assetsclass.assetsclass.AssetsclassModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AS_INITIAL_ASSETSCLASS
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_67_01_04_Update_AssetsClass_Depreciation`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

