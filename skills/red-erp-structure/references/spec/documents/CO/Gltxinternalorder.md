# Gltxinternalorder — gltxinternalorder / gltxinternalorder

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GltxinternalorderFacade |
| โมดูล | CO |
| ตารางหลัก | `gltxinternalordergltxinternalorder` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | GLI,Gltxinternalorder |
| ใช้ใน BP | GEN_CO_006_GLInternalOrder |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `gltxinternalordergltxinternalorder` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | YES |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | YES |  |  | รหัสผู้ใช้งาน / user_owner | text | Y |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| fiscalyears | Integer | decimal(10,0) | NO | 0 |  | ปีภาษี / fiscalyear | textNumber |  |  |
| period | Integer | decimal(10,0) | NO | 0 |  | Period / period | textNumber |  |  |
| postingtype | String | varchar(64) | NO |  |  | ประเภทการลงบัญชี / postingtype | text |  |  |
| totaldr | Double | decimal(21,5) | NO | 0.00000 |  | Total Dr. / totaldr | textNumber2p |  |  |
| totalcr | Double | decimal(21,5) | NO | 0.00000 |  | Total Cr. / totalcr | textNumber2p |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE gltxinternalordergltxinternalorder_UIL(TXNO
)

### CenterItem — `gltxinternalordergltxinternalordercenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| percentage | Double | decimal(21,5) | NO | 0.00000 |  | เปอร์เซ็นต์ / percentage | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| internalorderID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| internalorderCode | String | varchar(64) | NO |  |  | ข้อมูล InternalOrder / internalorder | labelText | Y |  |
| internalorderName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXINTERNALORDERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTXINTERNALORDER_UIL(GLTXINTERNALORDERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXINTERNALORDERID
,DETAILORDERNO
)

### InternalOrderManualItem — `gltxinternalordergltxinternalorderinternalordermanualitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Debit / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Credit / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| internalorderID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| internalorderCode | String | varchar(64) | NO |  |  | ข้อมูล InternalOrder / internalorder | labelText | Y |  |
| internalorderName | String | varchar(64) | NO |  |  |  |  |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXINTERNALORDERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTXINTERNALORDER_UIL(GLTXINTERNALORDERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXINTERNALORDERID
,DETAILORDERNO
)

### SpecialledgerItem — `gltxinternalordergltxinternalorderspecialledgeritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| keyname | String | varchar(64) | NO |  |  | ชื่อข้อมูล / keyname | labelText |  |  |
| keyvalue | String | varchar(64) | NO |  |  | ค่าข้อมูล / keyvalue | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXINTERNALORDERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTXINTERNALORDER_UIL(GLTXINTERNALORDERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXINTERNALORDERID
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
business-documents type=Gltxinternalorder
  standard
    states
    task-list
  business-document name=Gltxinternalorder type=Gltxinternalorder version=1
    states
    validation enable=true end-date=unbound start-date=25/11/2015 suspend=false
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
  business-document name=GLI type=GLI version=1
    states
    validation enable=true end-date=unbound start-date=25/11/2015 suspend=false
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

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_60_04_01_CreateGLI_PO`, `F_60_04_02_CreateGLI_IB`, `F_60_04_03_CreateGLI_GR`, `F_60_04_04_CreateGLI_GI`, `F_60_04_05_CreateGLI_AP`, `F_60_04_06_CreateGLI_PV`, `F_60_04_07_CreateGLI_AR`, `F_60_04_08_CreateGLI_RV`, `F_60_05_01_CreateGLI_Revert_PO`, `F_60_05_02_CreateGLI_Revert_IB`, `F_60_05_03_CreateGLI_Revert_GR`, `F_60_05_04_CreateGLI_Revert_GI`, `F_60_05_05_CreateGLI_Revert_AP`, `F_60_05_06_CreateGLI_Revert_PV`, `F_60_05_07_CreateGLI_Revert_AR`, `F_60_05_08_CreateGLI_Revert_RV`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

