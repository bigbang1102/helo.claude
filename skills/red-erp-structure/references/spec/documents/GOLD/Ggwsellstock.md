# Ggwsellstock — ggwsellstock / ggwsellstock

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GgwsellstockFacade |
| โมดูล | GOLD |
| ตารางหลัก | `ggwsellstockggwsellstock` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | GTS,Ggwsellstock |
| ใช้ใน BP | API_GoldTrade_Sellstock, GEN_GGW_SellStock |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `ggwsellstockggwsellstock` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH | Y |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| po_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสาร TradeSell | labelTextL |  |  |
| po_txno | String | varchar(64) | NO |  |  | เลขที่เอกสาร PO | text |  |  |
| po_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ลูกค้าขาย | textNumber2p |  |  |
| po_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ลูกค้าขาย | textNumber2p |  |  |
| ggwcustomerid | Integer | decimal(10,0) | NO | 0 |  | ggwcustomerid | textNumber |  |  |
| goldava_qty | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน Goldavailiable | textNumber2p |  |  |
| goldava_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า Goldavailiable | textNumber2p |  |  |
| goldpaid_qty | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน Goldpaid | textNumber2p |  |  |
| goldpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า Goldpaid | textNumber2p |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | text |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| po_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| po_materialCode | String | varchar(64) | NO |  |  | สินค้าที่ลูกค้าขาย | text |  |  |
| po_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `SEND_STATUS` char(1)

index: UNIQUE PRIMARY(id
) · UNIQUE ggwsellstockggwsellstock_UIL(TXNO
)

### GoldpaidItem — `ggwsellstockggwsellstockgoldpaiditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| refdocno | String | varchar(64) | YES |  |  | เลขที่เอกสารอ้างอิง | labelTextLH | Y |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWSELLSTOCKID` decimal(10,0)

index: UNIQUE GGWSELLSTOCK_UIL(GGWSELLSTOCKID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWSELLSTOCKID
,DETAILORDERNO
)

### AttachItem — `ggwsellstockggwsellstockattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWSELLSTOCKID` decimal(10,0)

index: UNIQUE GGWSELLSTOCK_UIL(GGWSELLSTOCKID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWSELLSTOCKID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Ggwsellstockgoldpaid_amount(){_setValue_From_Field('goldpaid_amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormGoldpaidItem')));}

/*calculate*/function Ggwsellstockgoldava_amount(){_setValue_From_Field('goldava_amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormGoldavailiableItem')));}

/*calculate*/function Ggwsellstockgoldava_qty(){_setValue_From_Field('goldava_qty', _get_Round_Number(_get_Summation_Field('quantity','DeleteItemFormGoldavailiableItem')));}

/*calculate*/function Ggwsellstockgoldpaid_qty(){_setValue_From_Field('goldpaid_qty', _get_Round_Number(_get_Summation_Field('quantity','DeleteItemFormGoldpaidItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Ggwsellstockgoldpaid_amount(); }catch(Exception){}try {Ggwsellstockgoldava_amount(); }catch(Exception){}try {Ggwsellstockgoldava_qty(); }catch(Exception){}try {Ggwsellstockgoldpaid_qty(); }catch(Exception){}}if(field == 'DeleteItemFormGoldavailiableItem.amount'){Ggwsellstockgoldava_amount();}if(field == 'DeleteItemFormGoldavailiableItem.quantity'){Ggwsellstockgoldava_qty();}if(field == 'DeleteItemFormGoldpaidItem.amount'){Ggwsellstockgoldpaid_amount();}if(field == 'DeleteItemFormGoldpaidItem.quantity'){Ggwsellstockgoldpaid_qty();} 
 
 try { flushAllField('DeleteItemFormGoldavailiableItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormGoldpaidItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormGoldavailiableItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormGoldpaidItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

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
business-documents type=Ggwsellstock
  standard
    states
    task-list
  business-document name=Ggwsellstock type=Ggwsellstock version=1
    states
    validation enable=true end-date=unbound start-date=15/02/2024 suspend=false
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
  business-document name=GTS type=GTS version=1
    validation enable=true end-date=unbound start-date=15/02/2024 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.ggwsellstock.ggwsellstock.GgwsellstockModel
        attributes class-name=red.inf.ggwsellstock.ggwsellstock.GgwsellstockGoldpaidItemModel name=GoldpaidItem
        attributes class-name=red.inf.ggwsellstock.ggwsellstock.GgwsellstockAttachItemModel name=AttachItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_GGW_SellStock_P_001_updateAP1`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

