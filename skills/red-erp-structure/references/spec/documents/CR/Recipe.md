# Recipe — Recipe / ข้อมูลสูตรอาหาร

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | RecipeFacade |
| โมดูล | CR |
| ตารางหลัก | `reciperecipe` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `reciperecipe` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสสูตร / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อสูตร / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / material | textarea |  |  |
| revision | String | varchar(64) | NO |  |  | เลขเวอร์ชั่น / isactive | text |  |  |
| isactive | String | varchar(64) | NO |  |  | การใช้งาน / startdate | select |  | opt: isactive |
| startdate | Date | date | NO |  |  | เริ่มใช้ตั้งแต่วันที่ / enddate | textDate |  |  |
| enddate | Date | date | NO |  |  | ใช้ถึงจนวันที่ / base_quantity | textDate |  |  |
| base_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณที่คิดเป็นฐาน / base_unit | textNumber2p |  |  |
| base_scrap | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณความสูญเสียฐาน / lot_size_from | textNumber2p |  |  |
| lot_size_from | Double | decimal(21,5) | NO | 0.00000 |  | ใช้กับปริมาณผลิตตั้งแต่ / lot_size_to | textNumber2p |  |  |
| lot_size_to | Double | decimal(21,5) | NO | 0.00000 |  | ใช้กับปริมาณผลิตถึง / isdefault | textNumber2p |  |  |
| isdefault | String | varchar(64) | NO |  |  | เป็นตัวหลัก / cost_amount | select |  | opt: isdefault |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุน / charge_rate | textNumber2p |  |  |
| charge_rate | Double | decimal(21,5) | NO | 0.00000 |  | Charge (%) / charge_amout | textNumber2p |  |  |
| charge_amout | Double | decimal(21,5) | YES |  |  | Charge (บาท) / total_cost_amount | textNumber2p |  |  |
| total_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนรวม / total_cost_amount | textNumber2p |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| base_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| base_unitCode | String | varchar(64) | NO |  |  | หน่วยนับปริมาณฐาน / base_scrap | text |  |  |
| base_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สำหรับรายการอาหาร / kitchen | text |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| kitchenID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| kitchenCode | String | varchar(64) | NO |  |  | สำหรับครัว / revision | text |  |  |
| kitchenName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `TXTYPE` varchar(64), `REMOVESTATUS` varchar(64)

index: MATERIALID(MATERIALID
,STARTDATE
,ENDDATE
,ISACTIVE
) · UNIQUE PRIMARY(id
) · UNIQUE reciperecipe_UIL(CODE
)

### IngredientItem — `reciperecipeingredientitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| use_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณที่ใช้ / use_quantity | eba_labelNumber5pR |  |  |
| quantity_type | String | varchar(64) | NO |  |  | คำนวณปริมาณแบบ / quantity_type | select |  | opt: quantity_type |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / material | textarea |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุน / charge_rate | textNumber2p |  |  |
| ingredientID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ingredientCode | String | varchar(64) | NO |  |  | ส่วนประกอบ / ingredient | labelText |  |  |
| ingredientName | String | varchar(64) | NO |  |  |  |  |  |  |
| use_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| use_unitCode | String | varchar(64) | NO |  |  | หน่วยนับปริมาณที่ใช้ / use_unit | labelText |  |  |
| use_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `RECIPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(RECIPEID
,DETAILORDERNO
) · UNIQUE RECIPE_UIL(RECIPEID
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
business-documents type=Recipe
  standard
    states
    task-list
  business-document name=Recipe type=Recipe version=1
    states
    validation enable=true end-date=unbound start-date=03/12/2013 suspend=false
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
      init-attribute-member data-type=red.inf.recipe.recipe.RecipeModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SALE_INITIAL_RECIPE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SALE_INITIAL_RECIPE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

