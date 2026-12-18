# Conditiondata — conditiondata / ราคาและเงื่อนไข

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ConditiondataFacade |
| โมดูล | SD |
| ตารางหลัก | `conditiondataconditiondata` (UAT ~9 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `conditiondataconditiondata` (UAT ~9 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัส Condition Data / code | labelTextLH |  | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อ Condition Data / name | labelTextL |  |  |
| usagestatus | String | varchar(20) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| valid_from | Date | date | NO |  | MUL | เริ่มใช้ตั้งแต่ / valid_from | textDate |  |  |
| have_valid_to | String | varchar(10) | NO |  | MUL | ระบุวันที่สิ้นสุดใช้งาน / have_valid_to | labelTextL |  | opt: have_valid_to |
| valid_to | Date | date | NO |  | MUL | ใช้ถึงวันที่ / valid_to | textDate |  |  |
| calculation_type | String | varchar(64) | NO |  |  | กำหนดราคาแบบ / calculation_type | select |  | opt: calculation_type |
| check_condition | String | varchar(64) | NO |  |  | ตรวจสอบเงื่อนไข / check_condition | select |  | opt: check_condition |
| vat_type | Integer | decimal(10,0) | NO | 0 |  | วิธีคำนวณภาษี / vat_type | select |  | opt: vat_type |
| fix_discount | String | varchar(64) | NO |  |  | ประเภทส่วนลด / fix_discount | select |  | opt: fix_discount |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | รหัสนิติบุคคล / businessentityCode | labelTextL |  |  |
| businessentityName | String | varchar(250) | NO |  |  | ชื่อนิติบุคคล / businessentityName | labelTextL |  |  |
| conditionmasterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| conditionmasterCode | String | varchar(50) | NO |  | MUL | Condition Master / conditionmaster | text |  |  |
| conditionmasterName | String | varchar(64) | NO |  |  |  |  |  |  |
| conditiongroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| conditiongroupCode | String | varchar(20) | NO |  | MUL | รหัสCondition Group / conditiongroupCode | labelTextL |  |  |
| conditiongroupName | String | varchar(64) | NO |  |  | ชื่อCondition Group / conditiongroupName | labelTextL |  |  |
| uomID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| uomCode | String | varchar(64) | NO |  |  | หน่วนนับ / uom | text |  |  |
| uomName | String | varchar(64) | NO |  |  |  |  |  |  |
| conditiontypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| conditiontypeCode | String | varchar(64) | NO |  |  | รหัสCondition Type / conditiontypeCode | labelTextL |  |  |
| conditiontypeName | String | varchar(64) | NO |  |  | ชื่อCondition Type / conditiontypeName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(20), `TXTYPE` varchar(50), `BRANCHID` decimal(10,0), `BRANCHCODE` varchar(64), `BRANCHNAME` varchar(64), `DISTRIBUTIONCHANNELID` decimal(10,0), `DISTRIBUTIONCHANNELCODE` varchar(64), `DISTRIBUTIONCHANNELNAME` varchar(64), `SALEORGANIZATIONID` decimal(10,0), `SALEORGANIZATIONCODE` varchar(64), `SALEORGANIZATIONNAME` varchar(64), `PURCHASEGROUPID` decimal(10,0), `PURCHASEGROUPCODE` varchar(64), `OUTLETCODE` varchar(64), `PURCHASEGROUPNAME` varchar(64), `OUTLETID` decimal(10,0), `OUTLETNAME` varchar(64), `DIVISIONCODE` varchar(64), `DIVISIONID` decimal(10,0), `DIVISIONNAME` varchar(64), `CHECK_BRANCH` char(1), `CHECK_BUSINESSPARTNER` char(1), `CHECK_OUTLET` char(1), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · conditiondata_key1(CONDITIONGROUPCODE
,CONDITIONMASTERCODE
) · UNIQUE conditiondataconditiondata_UIL(CODE
) · conditiondataconditiondata_conditiongroupcode_idx(CONDITIONGROUPCODE
) · conditiondataconditiondata_conditionmastercode_idx(CONDITIONMASTERCODE
) · conditiondataconditiondata_have_valid_to_idx(HAVE_VALID_TO
) · conditiondataconditiondata_modifiedtimestamp_idx(MODIFIEDTIMESTAMP
) · conditiondataconditiondata_ui1(CONDITIONGROUPCODE
,USAGESTATUS
,REMOVESTATUS
) · conditiondataconditiondata_uk1(CONDITIONGROUPCODE
) · conditiondataconditiondata_uk2(CONDITIONMASTERCODE
) · conditiondataconditiondata_uk3(CONDITIONGROUPCODE
,CONDITIONMASTERCODE
) · conditiondataconditiondata_valid_from_idx(VALID_FROM
) · conditiondataconditiondata_valid_to_idx(VALID_TO
)

### BusinesspartnerItem — `conditiondataconditiondatabusinesspartneritem` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | คู่ค้า / businesspartner | labelText |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerviewCode | String | varchar(64) | NO |  |  | กลุ่มคู่ค้า / businesspartnerview | labelText |  |  |
| businesspartnerviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| customergroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customergroupCode | String | varchar(64) | NO |  |  | กลุ่มลูกค้า / customergroup | labelText |  |  |
| customergroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONDITIONDATAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CONDITIONDATA_UIL(CONDITIONDATAID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONDITIONDATAID
,DETAILORDERNO
) · conditiondatabusinesspartneritem_ui1(CONDITIONDATAID
)

### BranchItem — `conditiondataconditiondatabranchitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | labelText |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONDITIONDATAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CONDITIONDATA_UIL(CONDITIONDATAID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONDITIONDATAID
,DETAILORDERNO
)

### OutletItem — `conditiondataconditiondataoutletitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distributionchannelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| distributionchannelCode | String | varchar(64) | NO |  |  | ช่องทางจำหน่าย / distributionchannel | labelText |  |  |
| distributionchannelName | String | varchar(64) | NO |  |  |  |  |  |  |
| saleorganizationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorganizationCode | String | varchar(64) | NO |  |  | หน่วยงานขาย / saleorganization | labelText |  |  |
| saleorganizationName | String | varchar(64) | NO |  |  |  |  |  |  |
| saleorghierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorghierarchyCode | String | varchar(64) | NO |  |  | แผนกการขาย / saleorghierarchy | labelText |  |  |
| saleorghierarchyName | String | varchar(64) | NO |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(30) | NO |  |  | จุดขาย / outlet | labelText |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONDITIONDATAID` decimal(10,0), `DIVISIONID` decimal(10,0), `DIVISIONCODE` varchar(64), `DIVISIONNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CONDITIONDATA_UIL(CONDITIONDATAID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONDITIONDATAID
,DETAILORDERNO
) · conditiondataconditiondataoutletitem_uk1(CONDITIONDATAID
) · conditiondataoutletitem_ui1(CONDITIONDATAID
) · conditiondataoutletitem_ui2(CONDITIONDATAID
,OUTLETID
) · conditiondataoutletitem_ui3(CONDITIONDATAID
,OUTLETCODE
)

### StoragelocationItem — `conditiondataconditiondatastoragelocationitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | คลังสินค้าปลายทาง | labelText |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONDITIONDATAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CONDITIONDATA_UIL(CONDITIONDATAID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONDITIONDATAID
,DETAILORDERNO
)

### PriceItem — `conditiondataconditiondatapriceitem` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| fix_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / fix_amount | eba_labelNumber5pR |  |  |
| initial_value | String | varchar(50) | NO |  |  | มูลค่าตั้งต้น / initial_value | select |  | opt: initial_value |
| percent | Double | decimal(21,5) | NO | 0.00000 |  | %จากมูลค่าตั้งต้น  / percent | eba_labelNumber5pR |  |  |
| reference_code | String | varchar(64) | NO |  |  | รหัสอ้างอิง / reference_code | labelText |  |  |
| scale_base_value | String | varchar(64) | NO |  |  | ฐานที่ใช้สำหรับคำนวณ / scale_base_value | select |  | opt: scale_base_value |
| base_value_min | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าฐานมากว่าเท่ากับ / base_value_min | eba_labelNumber2pR |  |  |
| base_value_max | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าฐานน้อยกว่าเท่ากับ / base_value_max | eba_labelNumber2pR |  |  |
| condition_initial1 | String | varchar(64) | NO |  |  | ค่าตั้งต้นเปรียบเทียบ 1 / condition_initial1 | select |  | opt: condition_initial1 |
| condition_initial2 | String | varchar(64) | NO |  |  | ค่าตั้งต้นเปรียบเทียบ 2 / condition_initial2 | select |  | opt: condition_initial2 |
| condition_function | String | varchar(64) | NO |  |  | function คำนวณ / condition_function | select |  | opt: condition_function |
| condition_value_min | Double | decimal(21,5) | NO | 0.00000 |  | ขอบเขตเริ่มต้น / condition_value_min | eba_labelNumber2pR |  |  |
| condition_value_max | Double | decimal(21,5) | NO | 0.00000 |  | ขอบเขตสิ้นสุด / condition_value_max | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| materialCode | String | varchar(64) | NO |  | MUL | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(30) | NO |  |  | กลุ่มสินค้า / materialgroup | labelText |  |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialviewCode | String | varchar(64) | NO |  |  | View สินค้า / materialview | labelText |  |  |
| materialviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| special_conditionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| special_conditionCode | String | varchar(64) | NO |  |  | Special Condition / special_condition | labelText |  |  |
| special_conditionName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialtypeCode | String | varchar(64) | NO |  |  | ประเภทสินค้า / materialtype | labelText |  |  |
| materialtypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONDITIONDATAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CONDITIONDATA_UIL(CONDITIONDATAID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONDITIONDATAID
,DETAILORDERNO
) · conditiondataconditiondatapriceitem_uk1(CONDITIONDATAID
) · conditiondatapriceitem_conditiondataid_materialid_index(CONDITIONDATAID
,MATERIALID
) · conditiondatapriceitem_materialcode_idx(MATERIALCODE
) · conditiondatapriceitem_materialid_idx(MATERIALID
)

### DiscountItem — `conditiondataconditiondatadiscountitem` (UAT ~5 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| fix_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / fix_amount | eba_labelNumber5pR |  |  |
| initial_value | String | varchar(64) | NO |  |  | มูลค่าตั้งต้น / initial_value | select |  | opt: initial_value |
| percent | Double | decimal(21,5) | NO | 0.00000 |  | %จากมูลค่าตั้งต้น  / percent | eba_labelNumber5pR |  |  |
| reference_code | String | varchar(64) | NO |  |  | รหัสอ้างอิง / reference_code | labelText |  |  |
| scale_base_value | String | varchar(64) | NO |  |  | ฐานที่ใช้สำหรับคำนวณ / scale_base_value | select |  | opt: scale_base_value |
| base_value_min | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าฐานมากว่าเท่ากับ / base_value_min | eba_labelNumber2pR |  |  |
| base_value_max | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าฐานน้อยกว่าเท่ากับ / base_value_max | eba_labelNumber2pR |  |  |
| condition_initial1 | String | varchar(64) | NO |  |  | ค่าตั้งต้นเปรียบเทียบ 1 / condition_initial1 | select |  | opt: condition_initial1 |
| condition_initial2 | String | varchar(64) | NO |  |  | ค่าตั้งต้นเปรียบเทียบ 2 / condition_initial2 | select |  | opt: condition_initial2 |
| condition_function | String | varchar(64) | NO |  |  | function คำนวณ / condition_function | select |  | opt: condition_function |
| condition_value_min | Double | decimal(21,5) | NO | 0.00000 |  | ขอบเขตเริ่มต้น / condition_value_min | eba_labelNumber2pR |  |  |
| condition_value_max | Double | decimal(21,5) | NO | 0.00000 |  | ขอบเขตสิ้นสุด / condition_value_max | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / materialgroup | labelText |  |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialtypeCode | String | varchar(64) | NO |  |  | ประเภทสินค้า / materialtype | labelText |  |  |
| materialtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialviewCode | String | varchar(64) | NO |  | MUL | View สินค้า / materialview | labelText |  |  |
| materialviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| special_conditionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| special_conditionCode | String | varchar(64) | NO |  |  | Special Condition / special_condition | labelText |  |  |
| special_conditionName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CONDITIONDATAID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CONDITIONDATA_UIL(CONDITIONDATAID
,DETAILORDERNO
) · UNIQUE PRIMARY(CONDITIONDATAID
,DETAILORDERNO
) · conditiondatadiscountitem_materialviewcode_idx(MATERIALVIEWCODE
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
business-documents type=Conditiondata
  standard
    states
    task-list
  business-document name=Conditiondata type=Conditiondata version=1
    states
    validation enable=true end-date=unbound start-date=26/10/2015 suspend=false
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
      init-attribute-member data-type=red.inf.conditiondata.conditiondata.ConditiondataModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_CONDITIONDATA
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_CONDITIONDATA`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

