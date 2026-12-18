# Perpetualcalculate — ใบปิดต้นทุนวัตถุดิบสิ้นงวด (Perpetual) / ใบปิดต้นทุนวัตถุดิบสิ้นงวด (Perpetual)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PerpetualcalculateFacade |
| โมดูล | MM |
| ตารางหลัก | `perpetualcalculateperpetualcalculate` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | PEC,Perpetualcalculate |
| ใช้ใน BP | GEN_MM_019_PerpetualCalculate |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `perpetualcalculateperpetualcalculate` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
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
| doc_txdate | Date | date | NO |  |  | วันที่ / doc_txdate | labelDate |  |  |
| fiscalyears | Integer | decimal(10,0) | NO | 0 |  | ปีภาษี / fiscalyears | labelNumberR |  |  |
| period | Integer | decimal(10,0) | NO | 0 |  | Period / period | labelNumberR |  |  |
| material_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนวัสดุ / material_cost_amount | labelNumber2pR |  |  |
| labor_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนค่าแรง / labor_cost_amount | labelNumber2pR |  |  |
| overhead_amount | Double | decimal(21,5) | NO | 0.00000 |  | Overhead / overhead_amount | textNumber2p |  |  |
| plan_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน Plan / plan_cost_amount | textNumber2p |  |  |
| actual_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน Actual / actual_cost_amount | labelNumber2pR |  |  |
| diff_amount | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่าง / diff_amount | labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนขาย / cost_amount | textNumber2p |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | labelTextL |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | รหัสนิติบุคคล / businessentityCode | labelTextL |  |  |
| businessentityName | String | varchar(250) | NO |  |  | ชื่อนิติบุคคล / businessentityName | labelTextL |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | รหัสประเภทงานเอกสาร / document_categoryCode | labelTextL | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  | ชื่อประเภทงานเอกสาร / document_categoryName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text

index: UNIQUE PRIMARY(id
) · UNIQUE perpetualcalculateperpetualcalculate_UIL(TXNO
)

### DirectLaborCostItem — `perpetualcalculateperpetualcalculatedirectlaborcostitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | labelDate |  |  |
| labor_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนค่าแรง / labor_cost_per_unit | eba_labelNumber2pR |  |  |
| labor_quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / labor_quantity | eba_labelNumber2pR |  |  |
| labor_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนค่าแรง / labor_cost_amount | labelNumber2pR |  |  |
| gltxno | String | varchar(64) | NO |  |  | ใบบันทึกรายการ / gltxno | labelText |  |  |
| refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | คู่ค้า / businesspartner | labelText |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PERPETUALCALCULATEID` decimal(10,0)

index: UNIQUE PERPETUALCALCULATE_UIL(PERPETUALCALCULATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(PERPETUALCALCULATEID
,DETAILORDERNO
)

### DirectMaterialCostItem — `perpetualcalculateperpetualcalculatedirectmaterialcostitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนวัสดุ / cost_per_unit | eba_labelNumber2pR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนขาย / cost_amount | textNumber2p |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | labelTextL |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | labelDate |  |  |
| refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| gltxno | String | varchar(64) | NO |  |  | ใบบันทึกรายการ / gltxno | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | วัสดุ / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PERPETUALCALCULATEID` decimal(10,0)

index: UNIQUE PERPETUALCALCULATE_UIL(PERPETUALCALCULATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(PERPETUALCALCULATEID
,DETAILORDERNO
)

### OverheadItem — `perpetualcalculateperpetualcalculateoverheaditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / amount | eba_labelNumber2pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนขาย / cost_amount | textNumber2p |  |  |
| diff_amount | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่าง / diff_amount | labelNumber2pR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | เลขที่บัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PERPETUALCALCULATEID` decimal(10,0)

index: UNIQUE PERPETUALCALCULATE_UIL(PERPETUALCALCULATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(PERPETUALCALCULATEID
,DETAILORDERNO
)

### CostItem — `perpetualcalculateperpetualcalculatecostitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| standard_cost | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนมาตรฐาน / standard_cost | eba_labelNumber2pR |  |  |
| wage_actual_cost | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนจริง:ค่าแรง / wage_actual_cost | eba_labelNumber2pR |  |  |
| material_actual_cost | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนจริง:วัสดุ / material_actual_cost | eba_labelNumber2pR |  |  |
| oh_actual_cost | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนจริง:OH / oh_actual_cost | eba_labelNumber2pR |  |  |
| amount_actual_cost | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนจริง:รวม / amount_actual_cost | eba_labelNumber2pR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| plan_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน Plan / plan_cost_amount | textNumber2p |  |  |
| actual_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน Actual / actual_cost_amount | labelNumber2pR |  |  |
| diff_amount | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่าง / diff_amount | labelNumber2pR |  |  |
| diff_percent | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่าง % / diff_percent | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | วัสดุ / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PERPETUALCALCULATEID` decimal(10,0)

index: UNIQUE PERPETUALCALCULATE_UIL(PERPETUALCALCULATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(PERPETUALCALCULATEID
,DETAILORDERNO
)

### AttachItem — `perpetualcalculateperpetualcalculateattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PERPETUALCALCULATEID` decimal(10,0)

index: UNIQUE PERPETUALCALCULATE_UIL(PERPETUALCALCULATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(PERPETUALCALCULATEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Perpetualcalculatematerial_cost_amount(){_setValue_From_Field('material_cost_amount', _get_Round_Number(_get_Summation_Field('cost_amount','DeleteItemFormDirectMaterialCostItem')));}

/*calculate*/function Perpetualcalculateactual_cost_amount(){_setValue_From_Field('actual_cost_amount', _get_Round_Number(_get_Summation_Field('actual_cost_amount','DeleteItemFormCostItem')));}

/*calculate*/function Perpetualcalculateoverhead_amount(){_setValue_From_Field('overhead_amount', _get_Round_Number(_get_Summation_Field('cost_amount','DeleteItemFormDirectOverheadItem')));}

/*calculate*/function Perpetualcalculateplan_cost_amount(){_setValue_From_Field('plan_cost_amount', _get_Round_Number(_get_Summation_Field('plan_cost_amount','DeleteItemFormCostItem')));}

/*calculate*/function Perpetualcalculatelabor_cost_amount(){_setValue_From_Field('labor_cost_amount', _get_Round_Number(_get_Summation_Field('labor_cost_amount','DeleteItemFormDirectLaborCostItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Perpetualcalculatematerial_cost_amount(); }catch(Exception){}try {Perpetualcalculatelabor_cost_amount(); }catch(Exception){}try {Perpetualcalculateplan_cost_amount(); }catch(Exception){}try {Perpetualcalculateoverhead_amount(); }catch(Exception){}try {Perpetualcalculateactual_cost_amount(); }catch(Exception){}}if(field == 'DeleteItemFormDirectMaterialCostItem.cost_amount'){Perpetualcalculatematerial_cost_amount();}if(field == 'DeleteItemFormDirectLaborCostItem.labor_cost_amount'){Perpetualcalculatelabor_cost_amount();}if(field == 'DeleteItemFormCostItem.plan_cost_amount'){Perpetualcalculateplan_cost_amount();}if(field == 'DeleteItemFormCostItem.actual_cost_amount'){Perpetualcalculateactual_cost_amount();}if(field == 'DeleteItemFormDirectOverheadItem.cost_amount'){Perpetualcalculateoverhead_amount();} 
 
 try { flushAllField('DeleteItemFormDirectMaterialCostItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDirectLaborCostItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormCostItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormDirectOverheadItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDirectMaterialCostItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDirectLaborCostItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormCostItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormDirectOverheadItem'); } catch (Exception){ } 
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
business-documents type=Perpetualcalculate
  standard
    states
    task-list
  business-document name=Perpetualcalculate type=Perpetualcalculate version=1
    states
    validation enable=true end-date=unbound start-date=27/06/2023 suspend=false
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
  business-document name=PEC type=PEC version=1
    validation enable=true end-date=unbound start-date=27/06/2023 suspend=false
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
      attribute-member data-type=red.inf.perpetualcalculate.perpetualcalculate.PerpetualcalculateModel
        attributes class-name=red.inf.perpetualcalculate.perpetualcalculate.PerpetualcalculateDirectLaborCostItemModel name=DirectLaborCostItem
        attributes class-name=red.inf.perpetualcalculate.perpetualcalculate.PerpetualcalculateDirectMaterialCostItemModel name=DirectMaterialCostItem
        attributes class-name=red.inf.perpetualcalculate.perpetualcalculate.PerpetualcalculateOverheadItemModel name=OverheadItem
        attributes class-name=red.inf.perpetualcalculate.perpetualcalculate.PerpetualcalculateCostItemModel name=CostItem
        attributes class-name=red.inf.perpetualcalculate.perpetualcalculate.PerpetualcalculateAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.perpetualcalculate.perpetualcalculate.PerpetualcalculateModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="PEC-01"
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-PEC-01"
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_PERPETUALCALCULATE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MM_INITIAL_PERPETUALCALCULATE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

