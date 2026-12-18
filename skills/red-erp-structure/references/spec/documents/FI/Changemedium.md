# Changemedium — changemedium / เปลี่ยนเช็คจ่าย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ChangemediumFacade |
| โมดูล | FI |
| ตารางหลัก | `changemediumchangemedium` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | CM,Changemedium |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `changemediumchangemedium` (UAT ~0 แถว)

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
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง | labelTextL |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextL |  |  |
| old_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินเดิม | labelNumber2pR |  |  |
| new_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินใหม่ | textNumber2p |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสคู่ค้า / Code | labelTextL |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / Name | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `VENDORID` decimal(10,0), `VENDORCODE` varchar(64), `VENDORNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE changemediumchangemedium_UIL(TXNO
)

### OldmediumItem — `changemediumchangemediumoldmediumitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง | labelTextL |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextL |  |  |
| mediumno | String | varchar(64) | NO |  |  | เลขที่เช็ค | labelText |  |  |
| mediumtype | String | varchar(64) | NO |  |  | ประเภทเช็ค | select |  | opt: mediumtype |
| mediumdate | Date | date | NO |  |  | วันที่เช็ค | labelDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน | eba_labelNumber2pR |  |  |
| voidreason | String | varchar(64) | NO |  |  | เหตุผลที่ยกเลิกเช็ค | labelText |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงภายใน | labelText |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน | labelText |  |  |
| parent_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง  | eba_labelNumberR |  |  |
| mediumbooknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| mediumbooknoCode | String | varchar(64) | NO |  |  | เล่มที่เช็ค | labelText |  |  |
| mediumbooknoName | String | varchar(64) | NO |  |  |  |  |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payeeCode | String | varchar(64) | NO |  |  | ชื่อที่แสดงในเช็ค | labelText |  |  |
| payeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CHANGEMEDIUMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CHANGEMEDIUM_UIL(CHANGEMEDIUMID
,DETAILORDERNO
) · UNIQUE PRIMARY(CHANGEMEDIUMID
,DETAILORDERNO
)

### NewmediumItem — `changemediumchangemediumnewmediumitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| mediumno | String | varchar(64) | NO |  |  | เลขที่เช็ค | labelText |  |  |
| mediumtype | String | varchar(64) | NO |  |  | ประเภทเช็ค | select |  | opt: mediumtype |
| mediumdate | Date | date | NO |  |  | วันที่เช็ค | labelDate |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน | eba_labelNumber2pR |  |  |
| paydate | Date | date | NO |  |  | วันที่รับเช็ค | labelDate |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | ประเภทการจ่าย | labelText |  |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| mediumbooknoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| mediumbooknoCode | String | varchar(64) | NO |  |  | เล่มที่เช็ค | labelText |  |  |
| mediumbooknoName | String | varchar(64) | NO |  |  |  |  |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payeeCode | String | varchar(64) | NO |  |  | ชื่อที่แสดงในเช็ค | labelText |  |  |
| payeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CHANGEMEDIUMID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CHANGEMEDIUM_UIL(CHANGEMEDIUMID
,DETAILORDERNO
) · UNIQUE PRIMARY(CHANGEMEDIUMID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Changemediumold_amount(){_setValue_From_Field('old_amount', _get_Summation_Field('amount','DeleteItemFormOldmediumItem'));}

function Changemediumnew_amount(){_setValue_From_Field('new_amount', _get_Summation_Field('amount','DeleteItemFormNewmediumItem'));}

function Changemediumold_amountconstrain(){if((_getValue_From_Field('old_amount')*1.0)==(_getValue_From_Field('new_amount')*1.0) /*oldamount_not_equal_newamount*/){removeConstrainError('old_amount','($old_amount$*1.0)==($new_amount$*1.0) /*oldamount_not_equal_newamount*/');}else{addConstrainError('old_amount','($old_amount$*1.0)==($new_amount$*1.0) /*oldamount_not_equal_newamount*/');}}

function recal(field) {if(field=='all'){try {Changemediumnew_amount(); }catch(Exception){}try {Changemediumold_amount(); }catch(Exception){}}if(field == 'DeleteItemFormOldmediumItem.amount'){Changemediumold_amount();}if(field == 'DeleteItemFormNewmediumItem.amount'){Changemediumnew_amount();} 
 
 try { flushAllField('DeleteItemFormOldmediumItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormNewmediumItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormOldmediumItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormNewmediumItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
Changemediumold_amountconstrain();}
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
business-documents type=Changemedium
  standard
    states
    task-list
  business-document name=Changemedium type=Changemedium version=1
    states
    validation enable=true end-date=unbound start-date=16/02/2015 suspend=false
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
  business-document name=CM type=CM version=1
    states
    validation enable=true end-date=unbound start-date=16/02/2015 suspend=false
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
      init-attribute-member businessdocument-from=APM data-type=red.inf.changemedium.changemedium.ChangemediumModel documenttype-from=Apmedium inittype=one2one item-from=Master
        attribute data-from=txDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-from=mediumno data-to=old_mediumno data-type=java.lang.String isGroup=false
        attribute data-from=mediumbooknoCode data-to=old_mediumbooknoCode data-type=java.lang.String isGroup=false
        attribute data-from=mediumbooknoName data-to=old_mediumbooknoName data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Apmedium data-type=red.inf.changemedium.changemedium.ChangemediumModel documenttype-from=Apmedium inittype=many2one item-from=Master
        attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerCode data-to=vendorCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerName data-to=vendorName data-type=java.lang.String isGroup=false
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_P_Medium_Initial_ChangeMedium_From_Apmedium
        init-attribute-display
          attribute caption=เลขที่เช็ค fieldname=matchno
          attribute caption=จำนวนเงิน fieldname=amount
          attribute caption=บัญชีธนาคาร fieldname=mediumbankbookName
          attribute caption=เลขที่ใบสั่งจ่าย fieldname=flow_refdocno
        attributes data-from=itemReferenceDoc data-to=OldmediumItem data-type=red.inf.changemedium.changemedium.ChangemediumOldmediumItemModel
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=mediumbooknoCode data-to=mediumbooknoCode data-type=java.lang.String isGroup=false
          attribute data-from=mediumbooknoName data-to=mediumbooknoName data-type=java.lang.String isGroup=false
          attribute data-from=mediumno data-to=mediumno data-type=java.lang.String isGroup=false
          attribute data-from=mediumtype data-to=mediumtype data-type=java.lang.String isGroup=false
          attribute data-from=mediumdate data-to=mediumdate data-type=java.sql.Date isGroup=false
          attribute data-from=payeeCode data-to=payeeCode data-type=java.lang.String isGroup=false
          attribute data-from=payeeName data-to=payeeName data-type=java.lang.String isGroup=false
          attribute data-from=amount data-to=amount data-type=java.lang.Double isGroup=false
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdetailorderno data-to=parent_refdetailorderno data-type=java.lang.Integer isGroup=false
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_P_Medium_Initial_ChangeMedium_From_Apmedium`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

