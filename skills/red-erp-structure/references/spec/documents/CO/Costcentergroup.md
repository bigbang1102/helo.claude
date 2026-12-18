# Costcentergroup — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | CostcentergroupFacade |
| โมดูล | CO |
| ตารางหลัก | `costcentergroupcostcentergroup` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `costcentergroupcostcentergroup` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | (ไม่มีคอลัมน์) |  |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | (ไม่มีคอลัมน์) |  |  |  | รหัส / code | labelTextLH | Y | opt: code |
| name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | (ไม่มีคอลัมน์) |  |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | text |  |  |
| is_terminate | Boolean | (ไม่มีคอลัมน์) |  |  |  | ใช้เป็นระดับสุดท้าย / is_terminate | boolean |  |  |
| material_property | String | (ไม่มีคอลัมน์) |  |  |  | คุณสมบัติสินค้า / material_property | text |  |  |
| outletID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| outletCode | String | (ไม่มีคอลัมน์) |  |  |  | จุดขาย / outlet | text |  |  |
| outletName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| divisionID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| divisionCode | String | (ไม่มีคอลัมน์) |  |  |  | แผนกการขาย / division | text |  |  |
| divisionName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcenterkeyID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  | Y |  |
| costcenterkeyCode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสรูปแบบการจำแนก CostCenter / costcenterkeyCode | labelTextL | Y |  |
| costcenterkeyName | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อรูปแบบการจำแนก CostCenter / costcenterkeyName | labelTextL | Y |  |
| costcentertypeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  | Y |  |
| costcentertypeCode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสประเภท CostCenter / costcentertypeCode | labelTextL | Y |  |
| costcentertypeName | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อประเภท CostCenter / costcentertypeName | labelTextL | Y |  |
| branchID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| branchCode | String | (ไม่มีคอลัมน์) |  |  |  | สาขา / branch | text |  |  |
| branchName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| saleorganizationID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| saleorganizationCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยงานขาย / saleorganization | text |  |  |
| saleorganizationName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| distributionchannelID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| distributionchannelCode | String | (ไม่มีคอลัมน์) |  |  |  | ช่องทางจำหน่าย / distributionchannel | text |  |  |
| distributionchannelName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| customergroupID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| customergroupCode | String | (ไม่มีคอลัมน์) |  |  |  | กลุ่มลูกค้า / customergroup | text |  |  |
| customergroupName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcentergroup_parentID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| costcentergroup_parentCode | String | (ไม่มีคอลัมน์) |  |  |  | กลุ่ม CostCenter ต้นสังกัด / costcentergroup_parent | text |  |  |
| costcentergroup_parentName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| salegroupID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| salegroupCode | String | (ไม่มีคอลัมน์) |  |  |  | กลุ่มการขาย / salegroup | text |  |  |
| salegroupName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### CostcenterItem — `costcentergroupcostcentergroupcostcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_ratio | Double | decimal(21,5) | NO | 0.00000 |  | อัตราปันส่วน / distribute_ratio | eba_labelNumber2pR |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | labelText |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COSTCENTERGROUPID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COSTCENTERGROUP_UIL(COSTCENTERGROUPID
,DETAILORDERNO
) · UNIQUE PRIMARY(COSTCENTERGROUPID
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
business-documents type=Costcentergroup
  standard
    states
    task-list
  business-document name=Costcentergroup type=Costcentergroup version=1
    states
    validation enable=true end-date=unbound start-date=11/12/2015 suspend=false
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
```

