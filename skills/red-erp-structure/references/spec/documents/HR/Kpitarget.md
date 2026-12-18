# Kpitarget — กำหนดเป้า KPI / กำหนดเป้าหมาย KPI

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | KpitargetFacade |
| โมดูล | HR |
| ตารางหลัก | `kpitargetkpitarget` (UAT ~3 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `kpitargetkpitarget` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสเป้าkpi / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | NO |  |  | ชื่อเป้าkpi / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| version | Double | decimal(21,5) | NO | 0.00000 |  | เวอร์ชั่น / version | textNumber2p |  |  |
| kpitargettype | String | varchar(64) | NO |  |  | เลือกรายการหาเป้าจาก / kpitargettype | select |  | opt: kpitargettype |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| fiscalyearsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| fiscalyearsCode | String | varchar(64) | NO |  |  | รหัสปีภาษี / fiscalyearsCode | labelTextL |  |  |
| fiscalyearsName | String | varchar(64) | NO |  |  | ชื่อปีภาษี / fiscalyearsName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `DEPARTMENTID` decimal(10,0), `DEPARTMENTCODE` varchar(64), `DEPARTMENTNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE kpitargetkpitarget_UIL(CODE
)

### kpitargetItem — `kpitargetkpitargetkpitargetitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| year_amount | Double | decimal(21,5) | NO | 0.00000 |  | เป้าต่อปีภาษี / year_amount | eba_labelNumber2pR |  |  |
| m1_amount | Double | decimal(21,5) | NO | 0.00000 |  | เดือนที่1 / m1_amount | eba_labelNumber2pR |  |  |
| m2_amount | Double | decimal(21,5) | NO | 0.00000 |  | เดือนที่2 / m2_amount | eba_labelNumber2pR |  |  |
| m3_amount | Double | decimal(21,5) | NO | 0.00000 |  | เดือนที่3 / m3_amount | eba_labelNumber2pR |  |  |
| m4_amount | Double | decimal(21,5) | NO | 0.00000 |  | เดือนที่4 / m4_amount | eba_labelNumber2pR |  |  |
| m5_amount | Double | decimal(21,5) | NO | 0.00000 |  | เดือนที่5 / m5_amount | eba_labelNumber2pR |  |  |
| m6_amount | Double | decimal(21,5) | NO | 0.00000 |  | เดือนที่6 / m6_amount | eba_labelNumber2pR |  |  |
| m7_amount | Double | decimal(21,5) | NO | 0.00000 |  | เดือนที่7 / m7_amount | eba_labelNumber2pR |  |  |
| m8_amount | Double | decimal(21,5) | NO | 0.00000 |  | เดือนที่8 / m8_amount | eba_labelNumber2pR |  |  |
| m9_amount | Double | decimal(21,5) | NO | 0.00000 |  | เดือนที่9 / m9_amount | eba_labelNumber2pR |  |  |
| m10_amount | Double | decimal(21,5) | NO | 0.00000 |  | เดือนที่10 / m10_amount | eba_labelNumber2pR |  |  |
| m11_amount | Double | decimal(21,5) | NO | 0.00000 |  | เดือนที่11 / m11_amount | eba_labelNumber2pR |  |  |
| m12_amount | Double | decimal(21,5) | NO | 0.00000 |  | เดือนที่12 / m12_amount | eba_labelNumber2pR |  |  |
| m_totalamount | Double | decimal(21,5) | NO | 0.00000 |  | รวมเป้ารายเดือน / m_totalamount | eba_labelNumber2pR |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | labelText |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(64) | NO |  |  | จุดขาย / materialgroup | labelText |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |
| saleorganizationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorganizationCode | String | varchar(64) | NO |  |  | แบรนด์ / saleorganization | labelText |  |  |
| saleorganizationName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / materialgroup | labelText |  |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `KPITARGETID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE KPITARGET_UIL(KPITARGETID
,DETAILORDERNO
) · UNIQUE PRIMARY(KPITARGETID
,DETAILORDERNO
)

### kpiItem — `kpitargetkpitargetkpiitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| kpiCode | String | varchar(64) | NO |  |  | รหัสkpi / kpiCode | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `KPITARGETID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE KPITARGET_UIL(KPITARGETID
,DETAILORDERNO
) · UNIQUE PRIMARY(KPITARGETID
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
business-documents type=Kpitarget
  standard
    states
    task-list
  business-document name=Kpitarget type=Kpitarget version=1
    states
    validation enable=true end-date=unbound start-date=04/01/2017 suspend=false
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
      init-attribute-member data-type=red.inf.kpitarget.kpitarget.KpitargetModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CO_INITIAL_KPITARGET
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CO_INITIAL_KPITARGET`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

