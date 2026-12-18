# Tolerancegroup — CR-ToleranceGroup(ToleranceGroup) / tolerancegroup

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | TolerancegroupFacade |
| โมดูล | CR |
| ตารางหลัก | `tolerancegrouptolerancegroup` (UAT ~2 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `tolerancegrouptolerancegroup` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสกลุ่ม Tolerance / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อกลุ่ม Tolerance / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | textarea |  |  |
| tolerance_quantity_loss_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้จำนวนสินค้าขาดได้  / tolerance_quantity_loss_percent | textNumber2p |  |  |
| tolerance_quantity_loss_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้จำนวนสินค้าขาดได้  / tolerance_quantity_loss_unit | textNumber2p |  |  |
| tolerance_quantity_gain_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้จำนวนสินค้าเกินได้  / tolerance_quantity_gain_percent | textNumber2p |  |  |
| tolerance_quantity_gain_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้จำนวนสินค้าเกินได้  / tolerance_quantity_gain_unit | textNumber2p |  |  |
| tolerance_quantity_loss_percent_amount | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้มูลค่าสินค้าขาดได้  / tolerance_quantity_loss_percent_amount | textNumber2p |  |  |
| tolerance_quantity_loss_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้มูลค่าสินค้าขาดได้  / tolerance_quantity_loss_amount | textNumber2p |  |  |
| tolerance_quantity_gain_percent_amount | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้มูลค่าสินค้าเกินได้  / tolerance_quantity_gain_percent_amount | textNumber2p |  |  |
| tolerance_quantity_gain_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ยอมให้มูลค่าสินค้าเกินได้  / tolerance_quantity_gain_amount | textNumber2p |  |  |
| tolerance_value_loss_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้มูลค่าต่ำกว่าได้  / tolerance_value_loss_percent | textNumber2p |  |  |
| tolerance_value_loss_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินที่ยอมให้มูลค่าต่ำกว่าได้  / tolerance_value_loss_amount | textNumber2p |  |  |
| tolerance_value_gain_percent | Double | decimal(21,5) | NO | 0.00000 |  | (%)ที่ยอมให้มูลค่าสูงกว่าได้  / tolerance_value_gain_percent | textNumber2p |  |  |
| tolerance_value_gain_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินที่ยอมให้มูลค่าสูงกว่าได้  / tolerance_value_gain_amount | textNumber2p |  |  |
| postgl_diff_amount | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่างการบันทึกรายการลงบัญชี / postgl_diff_amount | textNumber2p |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| tolerance_value_loss_glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| tolerance_value_loss_glaccountCode | String | varchar(64) | NO |  |  | บัญชีผลต่างมูลค่าต่ำกว่า / tolerance_value_loss_glaccount | text |  |  |
| tolerance_value_loss_glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| tolerance_value_gain_glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| tolerance_value_gain_glaccountCode | String | varchar(64) | NO |  |  | บัญชีผลต่างมูลค่าเกิน / tolerance_value_gain_glaccount | text |  |  |
| tolerance_value_gain_glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE tolerancegrouptolerancegroup_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Tolerancegroup
  standard
    states
    task-list
  business-document name=Tolerancegroup type=Tolerancegroup version=1
    states
    validation enable=true end-date=unbound start-date=19/10/2015 suspend=false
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
      init-attribute-member data-type=red.inf.tolerancegroup.tolerancegroup.TolerancegroupModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_TOLERANCEGROUP
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_TOLERANCEGROUP`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

