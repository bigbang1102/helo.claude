# Macostcompanyupdate — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | MacostcompanyupdateFacade |
| โมดูล | MM |
| ตารางหลัก | `macostcompanyupdatemacostcompanyupdate` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | MCCU,Macostcompanyupdate |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `macostcompanyupdatemacostcompanyupdate` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | int unsigned | YES |  |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(20) | YES |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | YES |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | int unsigned | YES |  |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| flow_refdoctype | String | varchar(20) | YES |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | YES |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(20) | YES |  | MUL | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(50) | YES |  | MUL | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(50) | YES |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(50) | YES |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| movementtypeID | Integer | int unsigned | YES |  |  |  |  |  |  |
| movementtypeCode | String | varchar(50) | YES |  | MUL | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | int unsigned | YES |  |  |  |  |  |  |
| createbyCode | String | varchar(50) | YES |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` int unsigned, `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` int unsigned, `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · macostcompanyupdate_flow_refdocno_idx(FLOW_REFDOCNO
) · macostcompanyupdate_flow_refdoctype_idx(FLOW_REFDOCTYPE
) · macostcompanyupdate_index_flow_refdocno(FLOW_REFDOCNO
) · macostcompanyupdate_index_flow_refdoctype(FLOW_REFDOCTYPE
) · macostcompanyupdate_index_movementtypeCode(MOVEMENTTYPECODE
) · macostcompanyupdate_index_parent_refdocno(PARENT_REFDOCNO
) · macostcompanyupdate_index_parent_refdoctype(PARENT_REFDOCTYPE
) · macostcompanyupdate_parent_refdocno_idx(PARENT_REFDOCNO
) · macostcompanyupdate_parent_refdoctype_idx(PARENT_REFDOCTYPE
) · UNIQUE macostcompanyupdatemacostcompanyupdate_UIL(TXNO
)

### MaterialItem — `macostcompanyupdatemacostcompanyupdatematerialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | int unsigned | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | Double | decimal(21,5) | NO | 0.00000 |  | เพิ่มต้นทุน Moving Average Cost / dr | eba_labelNumber2pR |  |  |
| cr | Double | decimal(21,5) | NO | 0.00000 |  | ลดต้นทุน Moving Average Cost / cr | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| flow_refdoctype | String | varchar(20) | YES |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | YES |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | int unsigned | YES |  |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | int unsigned | YES |  | MUL |  |  |  |  |
| materialCode | String | varchar(64) | YES |  | MUL | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| batchnumberID | Integer | int unsigned | YES |  |  |  |  |  |  |
| batchnumberCode | String | varchar(50) | YES |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(64) | YES |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | int unsigned | YES |  | MUL |  |  |  |  |
| stockstatusCode | String | varchar(50) | YES |  | MUL | สภาพสินค้า / stockstatus | labelText |  |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MACOSTCOMPANYUPDATEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MACOSTCOMPANYUPDATE_UIL(MACOSTCOMPANYUPDATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MACOSTCOMPANYUPDATEID
,DETAILORDERNO
) · macostcompanyupdatemateialitem_materialcode_idx(MATERIALCODE
) · macostcompanyupdatemateialitem_materialid_idx(MATERIALID
) · macostcompanyupdatemateialitem_stockstatuscode_idx(STOCKSTATUSCODE
) · macostcompanyupdatemateialitem_stockstatusid_idx(STOCKSTATUSID
) · macostcompanyupdatematerialitem_MACOSTCOMPANYUPDATEID_idx(MACOSTCOMPANYUPDATEID
) · macostcompanyupdatematerialitem_materialid_idx(MATERIALID
) · stockcompanyupdatematerialitem_materialcode_idx(MATERIALCODE
) · stockcompanyupdatematerialitem_stockstatusid_idx(STOCKSTATUSID
)

### AttachItem — `macostcompanyupdatemacostcompanyupdateattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MACOSTCOMPANYUPDATEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MACOSTCOMPANYUPDATE_UIL(MACOSTCOMPANYUPDATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(MACOSTCOMPANYUPDATEID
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
business-documents type=Macostcompanyupdate
  standard
    states
    task-list
  business-document name=Macostcompanyupdate type=Macostcompanyupdate version=1
    states
    validation enable=true end-date=unbound start-date=19/05/2017 suspend=false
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
  business-document name=MCCU type=MCCU version=1
    states
    validation enable=true end-date=unbound start-date=19/05/2017 suspend=false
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

`F_17_04_01_CreateMCCU_GR_GI`, `F_17_04_02_CreateMCCU_Pricechange`, `F_17_05_01_CreateMCCU_Revert_GR_GI`, `F_17_05_02_CreateMCCU_Revert_Pricechange`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

