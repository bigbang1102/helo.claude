# Profitcenterhierarchy — CO-ProfitCenterHierarchy / โครงสร้างศูนย์กำไร

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ProfitcenterhierarchyFacade |
| โมดูล | CO |
| ตารางหลัก | `profitcenterhierarchyprofitcenterhierarchy` (UAT ~8 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `profitcenterhierarchyprofitcenterhierarchy` (UAT ~8 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| is_terminate | Boolean | char(1) | NO | N |  | ใช้เป็นระดับสุดท้าย / is_terminate | boolean |  |  |
| property_value | String | varchar(64) | NO |  |  | ค่าคุณสมบัติสินค้า / property_value | text |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| salepersonID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salepersonCode | String | varchar(64) | NO |  |  | พนักงานขาย / saleperson | text |  |  |
| salepersonName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterkeyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| profitcenterkeyCode | String | varchar(64) | NO |  |  | รหัสรูปแบบการจำแนก ProfitCenter / profitcenterkeyCode | labelTextL | Y |  |
| profitcenterkeyName | String | varchar(64) | NO |  |  | ชื่อรูปแบบการจำแนก ProfitCenter / profitcenterkeyName | labelTextL | Y |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / materialgroup | text |  |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| propertyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| propertyCode | String | varchar(64) | NO |  |  | คุณสมบัติสินค้า / property | text |  |  |
| propertyName | String | varchar(64) | NO |  |  |  |  |  |  |
| distributionchannelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| distributionchannelCode | String | varchar(64) | NO |  |  | ช่องทางจำหน่าย / distributionchannel | text |  |  |
| distributionchannelName | String | varchar(64) | NO |  |  |  |  |  |  |
| customergroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customergroupCode | String | varchar(64) | NO |  |  | กลุ่มลูกค้า / customergroup | text |  |  |
| customergroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| vat_businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_businesspartnerCode | String | varchar(64) | NO |  |  | ผู้ขาย / vat_businesspartner | text |  |  |
| vat_businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| divisionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| divisionCode | String | varchar(64) | NO |  |  | แผนกการขาย / division | text |  |  |
| divisionName | String | varchar(64) | NO |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(64) | NO |  |  | จุดขาย / outlet | text |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| profitcenterviewCode | String | varchar(64) | NO |  |  | รหัสProfitCenterView / profitcenterviewCode | labelTextL | Y |  |
| profitcenterviewName | String | varchar(64) | NO |  |  | ชื่อProfitCenterView / profitcenterviewName | labelTextL | Y |  |
| saleorganizationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorganizationCode | String | varchar(64) | NO |  |  | สังกัดหน่วยขาย / saleorganization | text |  |  |
| saleorganizationName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(64) | NO |  |  | ProfitCenter / profitcenter | text |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| saleorghierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorghierarchyCode | String | varchar(64) | NO |  |  | โครงสร้างหน่วยงานขาย / saleorghierarchy | text |  |  |
| saleorghierarchyName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy_parentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy_parentCode | String | varchar(64) | NO |  |  | กลุ่ม ProfitCenter ต้นสังกัด / profitcenterhierarchy_parent | text |  |  |
| profitcenterhierarchy_parentName | String | varchar(64) | NO |  |  |  |  |  |  |
| salegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salegroupCode | String | varchar(64) | NO |  |  | กลุ่มการขาย / salegroup | text |  |  |
| salegroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MATERIAL_PROPERTY` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE profitcenterhierarchyprofitcenterhierarchy_UIL(CODE
)

### MaterialGroupItem — `profitcenterhierarchyprofitcenterhierarchymaterialgroupitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / materialgroup | text |  |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROFITCENTERHIERARCHYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROFITCENTERHIERARCHYID
,DETAILORDERNO
) · UNIQUE PROFITCENTERHIERARCHY_UIL(PROFITCENTERHIERARCHYID
,DETAILORDERNO
)

### BranchItem — `profitcenterhierarchyprofitcenterhierarchybranchitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROFITCENTERHIERARCHYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROFITCENTERHIERARCHYID
,DETAILORDERNO
) · UNIQUE PROFITCENTERHIERARCHY_UIL(PROFITCENTERHIERARCHYID
,DETAILORDERNO
)

### OutletItem — `profitcenterhierarchyprofitcenterhierarchyoutletitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(64) | NO |  |  | จุดขาย / outlet | text |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROFITCENTERHIERARCHYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROFITCENTERHIERARCHYID
,DETAILORDERNO
) · UNIQUE PROFITCENTERHIERARCHY_UIL(PROFITCENTERHIERARCHYID
,DETAILORDERNO
)

### ChannelItem — `profitcenterhierarchyprofitcenterhierarchychannelitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| distributionchannelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| distributionchannelCode | String | varchar(64) | NO |  |  | ช่องทางจำหน่าย / distributionchannel | text |  |  |
| distributionchannelName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROFITCENTERHIERARCHYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROFITCENTERHIERARCHYID
,DETAILORDERNO
) · UNIQUE PROFITCENTERHIERARCHY_UIL(PROFITCENTERHIERARCHYID
,DETAILORDERNO
)

### SaleorganizationItem — `profitcenterhierarchyprofitcenterhierarchysaleorganizationitem` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| saleorganizationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorganizationCode | String | varchar(64) | NO |  |  | สังกัดหน่วยขาย / saleorganization | text |  |  |
| saleorganizationName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROFITCENTERHIERARCHYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROFITCENTERHIERARCHYID
,DETAILORDERNO
) · UNIQUE PROFITCENTERHIERARCHY_UIL(PROFITCENTERHIERARCHYID
,DETAILORDERNO
)

### SaleorghierarchyItem — `profitcenterhierarchyprofitcenterhierarchysaleorghierarchyitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| saleorghierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorghierarchyCode | String | varchar(64) | NO |  |  | โครงสร้างหน่วยงานขาย / saleorghierarchy | text |  |  |
| saleorghierarchyName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROFITCENTERHIERARCHYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROFITCENTERHIERARCHYID
,DETAILORDERNO
) · UNIQUE PROFITCENTERHIERARCHY_UIL(PROFITCENTERHIERARCHYID
,DETAILORDERNO
)

### BusinessplaceItem — `profitcenterhierarchyprofitcenterhierarchybusinessplaceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| businessplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessplaceCode | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / businessplace | labelText |  |  |
| businessplaceName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROFITCENTERHIERARCHYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROFITCENTERHIERARCHYID
,DETAILORDERNO
) · UNIQUE PROFITCENTERHIERARCHY_UIL(PROFITCENTERHIERARCHYID
,DETAILORDERNO
)

### DivisionItem — `profitcenterhierarchyprofitcenterhierarchydivisionitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| divisionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| divisionCode | String | varchar(64) | NO |  |  | แผนกการขาย / division | text |  |  |
| divisionName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROFITCENTERHIERARCHYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROFITCENTERHIERARCHYID
,DETAILORDERNO
) · UNIQUE PROFITCENTERHIERARCHY_UIL(PROFITCENTERHIERARCHYID
,DETAILORDERNO
)

### ProfitcenterItem — `profitcenterhierarchyprofitcenterhierarchyprofitcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_ratio | Double | decimal(21,5) | NO | 0.00000 |  | อัตราปันส่วน / distribute_ratio | eba_labelNumber2pR |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(64) | NO |  |  | ProfitCenter / profitcenter | text |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PROFITCENTERHIERARCHYID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(PROFITCENTERHIERARCHYID
,DETAILORDERNO
) · UNIQUE PROFITCENTERHIERARCHY_UIL(PROFITCENTERHIERARCHYID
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
business-documents type=Profitcenterhierarchy
  standard
    states
    task-list
  business-document name=Profitcenterhierarchy type=Profitcenterhierarchy version=1
    states
    validation enable=true end-date=unbound start-date=04/02/2016 suspend=false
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
      init-attribute-member data-type=red.inf.profitcenterhierarchy.profitcenterhierarchy.ProfitcenterhierarchyModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CO_INITIAL_PROFITCENTERHIERARCHY
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CO_INITIAL_PROFITCENTERHIERARCHY`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

