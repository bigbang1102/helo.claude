# Countingstock — countingstock / MM-CountStock

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | CountingstockFacade |
| โมดูล | MM |
| ตารางหลัก | `countingstockcountingstock` (UAT ~0 แถว) |
| ใช้ใน BP | AA_010_CountingStock |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `countingstockcountingstock` (UAT ~0 แถว)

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
| checkstock_date | Date | date | NO |  |  | วันที่ตรวจนับ | labelDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| warehouseID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| warehouseCode | String | varchar(64) | NO |  |  | รหัสคลังวัสดุ / warehouseCode | labelTextL |  |  |
| warehouseName | String | varchar(64) | NO |  |  | ชื่อคลังวัสดุ / warehouseName | labelTextL |  |  |
| employee_countingID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employee_countingCode | String | varchar(64) | NO |  |  | รหัสผู้ตรวจนับวัสดุ / employee_countingCode | labelTextL |  |  |
| employee_countingName | String | varchar(64) | NO |  |  | ชื่อผู้ตรวจนับวัสดุ / employee_countingName | labelTextL |  |  |
| employee_examinerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employee_examinerCode | String | varchar(64) | NO |  |  | รหัสผู้ตรวจสอบ / employee_examinerCode | labelTextL |  |  |
| employee_examinerName | String | varchar(64) | NO |  |  | ชื่อผู้ตรวจสอบ / employee_examinerName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE countingstockcountingstock_UIL(TXNO
)

### CountingStockItem — `countingstockcountingstockcountingstockitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| total_material | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตามบัญชี / total_assets | eba_labelNumber2pR |  |  |
| total_count | Double | decimal(21,5) | NO | 0.00000 |  | ยอดตรวจนับ / total_count | eba_labelNumber2pR |  |  |
| difference | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่าง / difference | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| status_counting | String | varchar(64) | NO |  |  | สถานะการตรวจ / status_counting | select |  | opt: status_counting |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| stock_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stock_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ(Stock) / stock_unit | labelText |  |  |
| stock_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COUNTINGSTOCKID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COUNTINGSTOCK_UIL(COUNTINGSTOCKID
,DETAILORDERNO
) · UNIQUE PRIMARY(COUNTINGSTOCKID
,DETAILORDERNO
)

### CountingUploadItem — `countingstockcountingstockcountinguploaditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| file_counting | String | varchar(64) | NO |  |  | ข้อมูลการตรวจนับ (CVS) / file_counting | upload |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COUNTINGSTOCKID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COUNTINGSTOCK_UIL(COUNTINGSTOCKID
,DETAILORDERNO
) · UNIQUE PRIMARY(COUNTINGSTOCKID
,DETAILORDERNO
)

### reminderItem — `countingstockcountingstockreminderitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remind_date | Date | date | NO |  |  | วันที่แจ้งเตือน | labelDate |  |  |
| remind_time | Time | time | NO |  |  | เวลาแจ้งเตือน | eba_textTimeHMS |  |  |
| subject | String | varchar(64) | NO |  |  | ห้วข้อแจ้งเตือน | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| recipientID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| recipientCode | String | varchar(64) | NO |  |  | แจ้งเตือน | labelText |  |  |
| recipientName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `COUNTINGSTOCKID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE COUNTINGSTOCK_UIL(COUNTINGSTOCKID
,DETAILORDERNO
) · UNIQUE PRIMARY(COUNTINGSTOCKID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function CountingstockCountingStockItemCountingstockCountingStockItemdifference(){_setValue_From_Field('difference', (_getValue_From_Field('total_material')*1.0)-(_getValue_From_Field('total_count')*1.0));}

function recal(field) {if(field=='all'){try {CountingstockCountingStockItemCountingstockCountingStockItemdifference(); }catch(Exception){}}if(field == 'DeleteItemFormCountingStockItem.total_material'){CountingstockCountingStockItemCountingstockCountingStockItemdifference();}if(field == 'DeleteItemFormCountingStockItem.total_count'){CountingstockCountingStockItemCountingstockCountingStockItemdifference();} 
 
 try { flushAllField('DeleteItemFormCountingStockItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormCountingStockItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function recal(field) {if(field=='all'){try {CountingstockCountingStockItemCountingstockCountingStockItemdifference(); }catch(Exception){}}if(field == 'updateMaster.total_count'){CountingstockCountingStockItemCountingstockCountingStockItemdifference();}if(field == 'updateMaster.total_material'){CountingstockCountingStockItemCountingstockCountingStockItemdifference();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Countingstock
  standard
    states
    task-list
  business-document name=Countingstock type=Countingstock version=1
    states
    validation enable=true end-date=unbound start-date=11/02/2015 suspend=false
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

`AA_P_017_Update_Material_In_CountingStock`, `AA_P_018_Update_Material_In_CountingStock`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

