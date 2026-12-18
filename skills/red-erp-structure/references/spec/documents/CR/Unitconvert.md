# Unitconvert — CR-แปลงหน่วยนับสินค้า(Unitconvert) / การแปลงหน่วยนับสินค้า

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | UnitconvertFacade |
| โมดูล | CR |
| ตารางหลัก | `unitconvertunitconvert` (UAT ~8 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `unitconvertunitconvert` (UAT ~8 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสกลุ่มหน่วยนับ / code | labelTextLH |  | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อกลุ่มหน่วยนับ / name | labelTextL |  |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | text |  |  |
| dimension | String | varchar(64) | YES |  |  | ชนิดหน่วยนับ / dimension | select |  | opt: dimension |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| base_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| base_unitCode | String | varchar(64) | NO |  |  | หน่วยนับฐาน / base_unit | text |  |  |
| base_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE unitconvertunitconvert_UIL(CODE
)

### UnitofmeasureItem — `unitconvertunitconvertunitofmeasureitem` (UAT ~21 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| ratio_uom | Double | decimal(21,5) | YES | 0.00000 |  | ปริมาณ | eba_labelNumber2pR |  |  |
| ratio_base | Double | decimal(21,5) | YES | 0.00000 |  | ปริมาณในหน่วยฐาน | eba_labelNumber2pR |  |  |
| uomID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| uomCode | String | varchar(64) | NO |  |  | หน่วยนับ / unitofmeasure | labelText |  |  |
| uomName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `UNITCONVERTID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(UNITCONVERTID
,DETAILORDERNO
) · UNIQUE UNITCONVERT_UIL(UNITCONVERTID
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
business-documents type=Unitconvert
  standard
    states
    task-list
  business-document name=Unitconvert type=Unitconvert version=1
    states
    validation enable=true end-date=unbound start-date=26/08/2015 suspend=false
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
      init-attribute-member data-type=red.inf.unitconvert.unitconvert.UnitconvertModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_UNITCONVERT
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_INITIAL_UNITCONVERT`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

