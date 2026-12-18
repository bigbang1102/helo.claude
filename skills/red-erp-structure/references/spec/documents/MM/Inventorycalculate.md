# Inventorycalculate — ใบปิดต้นทุนวัตถุดิบสิ้นงวด(INC) / ใบปิดต้นทุนวัตถุดิบสิ้นงวด(INC)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | InventorycalculateFacade |
| โมดูล | MM |
| ตารางหลัก | `inventorycalculateinventorycalculate` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | INC,Inventorycalculate |
| ใช้ใน BP | GEN_MM_018_PeriodicInventoryCalculate |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `inventorycalculateinventorycalculate` (UAT ~0 แถว)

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
| fiscalyears | Integer | decimal(10,0) | NO | 0 |  | ปี / fiscalyears | textNumber |  |  |
| period | Integer | decimal(10,0) | NO | 0 |  | เดือน / period | labelNumberR |  |  |
| beginning_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดยกมา / beginning_amount | labelNumber2pR | Y |  |
| gr_amount | Double | decimal(21,5) | NO | 0.00000 |  | ซื้อ/เบิก / gr_amount | labelNumber2pR | Y |  |
| stockcount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงเหลือ / stockcount_amount | labelNumber2pR | Y |  |
| usage_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนขาย / usage_amount | labelNumber2pR | Y |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(250) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| storagelocationCode | String | varchar(64) | NO |  |  | รหัสคลังสินค้า / storagelocationCode | labelTextL | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อคลังสินค้า / storagelocationName | labelTextL | Y |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text

index: UNIQUE PRIMARY(id
) · UNIQUE inventorycalculateinventorycalculate_UIL(TXNO
)

### RawmaterialItem — `inventorycalculateinventorycalculaterawmaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| beg_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณ(Beg) / beg_quantity | eba_labelNumber2pR |  |  |
| beg_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย(Beg) / beg_cost_per_unit | eba_labelNumber2pR |  |  |
| beg_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน(Beg) / beg_cost_amount | eba_labelNumber2pR |  |  |
| gr_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณ(Gr) / gr_quantity | eba_labelNumber2pR |  |  |
| gr_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย(Gr) / gr_cost_per_unit | eba_labelNumber2pR |  |  |
| gr_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน(Gr) / gr_cost_amount | eba_labelNumber2pR |  |  |
| wa_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณ(WA) / wa_quantity | eba_labelNumber2pR |  |  |
| wa_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย(WA) / wa_cost_per_unit | eba_labelNumber2pR |  |  |
| wa_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน(WA) / wa_cost_amount | eba_labelNumber2pR |  |  |
| end_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณ(End) / end_quantity | eba_labelNumber2pR |  |  |
| end_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย(End) / end_cost_per_unit | eba_labelNumber2pR |  |  |
| end_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน(End) / end_cost_amount | eba_labelNumber2pR |  |  |
| usage_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณ(Usage) / usage_quantity | eba_labelNumber2pR |  |  |
| usage_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย(Usage) / usage_cost_per_unit | eba_labelNumber2pR |  |  |
| usage_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน(Usage) / usage_cost_amount | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INVENTORYCALCULATEID` decimal(10,0)

index: UNIQUE INVENTORYCALCULATE_UIL(INVENTORYCALCULATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(INVENTORYCALCULATEID
,DETAILORDERNO
)

### RMBySalesItem — `inventorycalculateinventorycalculatermbysalesitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber2pR |  |  |
| plan_cost_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ Plan / plan_cost_unit | eba_labelNumber2pR |  |  |
| actual_cost_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนตามจริง / actual_cost_unit | eba_labelNumber2pR |  |  |
| diff_amount | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่าง / diff_amount | eba_labelNumber2pR |  |  |
| rm_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| rm_materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / rm_material | labelText | Y |  |
| rm_materialName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INVENTORYCALCULATEID` decimal(10,0)

index: UNIQUE INVENTORYCALCULATE_UIL(INVENTORYCALCULATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(INVENTORYCALCULATEID
,DETAILORDERNO
)

### FGBySalesItem — `inventorycalculateinventorycalculatefgbysalesitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| plan_cost_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ Plan / plan_cost_unit | eba_labelNumber2pR |  |  |
| plan_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนที่ Plan / plan_cost_amount | eba_labelNumber2pR |  |  |
| actual_cost_unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนตามจริง / actual_cost_unit | eba_labelNumber2pR |  |  |
| actual_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนตามจริง / actual_cost_amount | eba_labelNumber2pR |  |  |
| diff_unit | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่างจำนวน / diff_unit | eba_labelNumber2pR |  |  |
| diff_amount | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่าง / diff_amount | eba_labelNumber2pR |  |  |
| fg_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| fg_materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / fg_material | labelText | Y |  |
| fg_materialName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INVENTORYCALCULATEID` decimal(10,0)

index: UNIQUE INVENTORYCALCULATE_UIL(INVENTORYCALCULATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(INVENTORYCALCULATEID
,DETAILORDERNO
)

### GroupRawMaterilItem — `inventorycalculateinventorycalculategrouprawmaterilitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| beg_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน(Beg) / beg_cost_amount | eba_labelNumber2pR |  |  |
| gr_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน(Gr) / gr_cost_amount | eba_labelNumber2pR |  |  |
| wa_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน(WA) / wa_cost_amount | eba_labelNumber2pR |  |  |
| end_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน(End) / end_cost_amount | eba_labelNumber2pR |  |  |
| usage_cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุน(Usage) / usage_cost_amount | eba_labelNumber2pR |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialgroupCode | String | varchar(64) | NO |  |  | กลุ่มสินค้า / materialgroup | labelText | Y |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  | Y |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INVENTORYCALCULATEID` decimal(10,0)

index: UNIQUE INVENTORYCALCULATE_UIL(INVENTORYCALCULATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(INVENTORYCALCULATEID
,DETAILORDERNO
)

### AttachItem — `inventorycalculateinventorycalculateattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INVENTORYCALCULATEID` decimal(10,0)

index: UNIQUE INVENTORYCALCULATE_UIL(INVENTORYCALCULATEID
,DETAILORDERNO
) · UNIQUE PRIMARY(INVENTORYCALCULATEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Inventorycalculateusage_amount(){_setValue_From_Field('usage_amount', _get_Round_Number(_get_Summation_Field('usage_cost_amount','DeleteItemFormRawmaterialItem')));}

/*calculate*/function Inventorycalculategr_amount(){_setValue_From_Field('gr_amount', _get_Round_Number(_get_Summation_Field('gr_cost_amount','DeleteItemFormRawmaterialItem')));}

/*calculate*/function Inventorycalculatestockcount_amount(){_setValue_From_Field('stockcount_amount', _get_Round_Number(_get_Summation_Field('end_cost_amount','DeleteItemFormRawmaterialItem')));}

/*calculate*/function Inventorycalculatebeginning_amount(){_setValue_From_Field('beginning_amount', _get_Round_Number(_get_Summation_Field('beg_cost_amount','DeleteItemFormRawmaterialItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Inventorycalculatestockcount_amount(); }catch(Exception){}try {Inventorycalculategr_amount(); }catch(Exception){}try {Inventorycalculateusage_amount(); }catch(Exception){}try {Inventorycalculatebeginning_amount(); }catch(Exception){}}if(field == 'DeleteItemFormRawmaterialItem.end_cost_amount'){Inventorycalculatestockcount_amount();}if(field == 'DeleteItemFormRawmaterialItem.usage_cost_amount'){Inventorycalculateusage_amount();}if(field == 'DeleteItemFormRawmaterialItem.beg_cost_amount'){Inventorycalculatebeginning_amount();}if(field == 'DeleteItemFormRawmaterialItem.gr_cost_amount'){Inventorycalculategr_amount();} 
 
 try { flushAllField('DeleteItemFormRawmaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormRawmaterialItem'); } catch (Exception){ } 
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
business-documents type=Inventorycalculate
  standard
    states
    task-list
  business-document name=Inventorycalculate type=Inventorycalculate version=1
    states
    validation enable=true end-date=unbound start-date=13/06/2023 suspend=false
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
  business-document name=INC type=INC version=1
    states
    validation enable=true end-date=unbound start-date=13/06/2023 suspend=false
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.inventorycalculate.inventorycalculate.InventorycalculateRawmaterialItemModel name=RawmaterialItem
        attributes class-name=red.inf.inventorycalculate.inventorycalculate.InventorycalculateRMBySalesItemModel name=RMBySalesItem
        attributes class-name=red.inf.inventorycalculate.inventorycalculate.InventorycalculateFGBySalesItemModel name=FGBySalesItem
        attributes class-name=red.inf.inventorycalculate.inventorycalculate.InventorycalculateGroupRawMaterilItemModel name=GroupRawMaterilItem
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.inventorycalculate.inventorycalculate.InventorycalculateAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.inventorycalculate.inventorycalculate.InventorycalculateModel
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="INC-01"
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-INC-01"
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_INVENTORYCALCULATE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MM_INITIAL_INVENTORYCALCULATE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

