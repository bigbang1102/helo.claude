# Pricechange — MM-PriceChange / ใบปรับปรุงมูลค่าสินค้า (PRICECHANGE)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PricechangeFacade |
| โมดูล | MM |
| ตารางหลัก | `pricechangepricechange` (UAT ~9 แถว) |
| รุ่นย่อย (businessdocumentextend) | PRC,Pricechange |
| ใช้ใน BP | GEN_MM_003_AdjustStock, GEN_MM_003_AdjustStock_NEW, GEN_MM_004_PriceChange, GEN_MM_004_PriceChange_NEW |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `pricechangepricechange` (UAT ~9 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(30) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| projectno | String | varchar(64) | NO |  |  | ProjectNo / projectno | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง / cost_amount | labelNumber2pR |  |  |
| extra_cost_amount1 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 1 / extra_cost_amount1 | textNumber2p |  |  |
| extra_cost_amount2 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 2 / extra_cost_amount2 | textNumber2p |  |  |
| extra_cost_amount3 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 3 / extra_cost_amount3 | textNumber2p |  |  |
| extra_cost_amount4 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 4 / extra_cost_amount4 | textNumber2p |  |  |
| extra_cost_amount5 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 5 / extra_cost_amount5 | textNumber2p |  |  |
| extra_cost_amount6 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 6 / extra_cost_amount6 | textNumber2p |  |  |
| extra_cost_amount7 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 7 / extra_cost_amount7 | textNumber2p |  |  |
| extra_cost_amount8 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 8 / extra_cost_amount8 | textNumber2p |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(20) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(50) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL | Y |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| movementtypeCode | String | varchar(50) | NO |  | MUL | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | รหัสผู้จัดทำ / createbyCode | labelTextL |  |  |
| createbyName | String | varchar(64) | NO |  | MUL | ชื่อผู้จัดทำ / createbyName | labelTextL |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(50) | NO |  |  | รหัสคู่ค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อคู่ค้า / businesspartnerName | labelTextL | Y |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| storagelocationCode | String | varchar(50) | NO |  | MUL | รหัสสถานที่จัดเก็บ / storagelocationCode | labelTextL |  |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อสถานที่จัดเก็บ / storagelocationName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| document_categoryCode | String | varchar(64) | NO |  |  | รหัสประเภทรายงานย่อย / document_categoryCode | labelTextL | Y |  |
| document_categoryName | String | varchar(64) | NO |  |  | ชื่อประเภทรายงานย่อย / document_categoryName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `INTERNALORDER` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · pricechange_index_createbyname(CREATEBYNAME
) · pricechange_index_flow_refdocno(flow_refdocno
) · pricechange_index_flow_refdoctype(flow_refdoctype
) · pricechange_index_movementtypecode(movementtypecode
) · pricechange_index_movementtypeid(MOVEMENTTYPEID
) · pricechange_index_status(STATUS
) · pricechange_index_storagelocationcode(storagelocationcode
) · pricechange_index_storagelocationid(STORAGELOCATIONID
) · pricechange_index_txdate(TXDATE
) · pricechange_index_txtype(TXTYPE
) · UNIQUE pricechangepricechange_UIL(TXNO
)

### MaterialItem — `pricechangepricechangematerialitem` (UAT ~8 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนที่ปรับปรุง / quantity | eba_labelNumber2pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ยอดปรับปรุง stock เพิ่ม / handling_quantity | eba_labelNumber2pR |  |  |
| increase_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | เพิ่มต้นทุนต่อหน่วย / increase_per_unit | eba_labelNumber2pR |  |  |
| decrease_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ลดต้นทุนต่อหน่วย / decrease_per_unit | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| costing_model | String | varchar(64) | NO |  |  | วิธีการคิดต้นทุน / costing_model | labelText | Y |  |
| st_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Standard cost per unit / st_cost_per_unit | eba_labelNumber5pR | Y |  |
| ma_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Moving Average cost per unit / ma_cost_per_unit | eba_labelNumber5pR |  |  |
| wa_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | Weighted Average cost per unit / wa_cost_per_unit | eba_labelNumber5pR |  |  |
| fifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | FIFO cost per unit / fifo_cost_per_unit | eba_labelNumber5pR |  |  |
| lifo_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | LIFO cost per unit / lifo_cost_per_unit | eba_labelNumber5pR |  |  |
| cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนต่อหน่วย / cost_per_unit | eba_labelNumber5pR |  |  |
| cost_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง / cost_amount | labelNumber2pR |  |  |
| base_cost_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณตามหน่วยต้นทุน / base_cost_quantity | eba_labelNumber2pR |  |  |
| base_cost_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาตามหน่วยต้นทุน / base_cost_price | eba_labelNumber2pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(20) | NO |  | MUL | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  | MUL | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  | MUL | รหัสสินค้า / material | labelText | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับที่รับ / order_unit | labelText | Y |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  | Y |  |
| batchnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| batchnumberCode | String | varchar(50) | NO |  |  | Batch Number / batchnumber | labelText |  |  |
| batchnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialnumberID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialnumberCode | String | varchar(50) | NO |  |  | Serial Number / serialnumber | labelText |  |  |
| serialnumberName | String | varchar(64) | NO |  |  |  |  |  |  |
| stockstatusID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| stockstatusCode | String | varchar(50) | NO |  | MUL | สภาพสินค้า / stockstatus | labelText | Y |  |
| stockstatusName | String | varchar(64) | NO |  |  |  |  | Y |  |
| base_cost_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| base_cost_unitCode | String | varchar(64) | NO |  |  | หน่วยนับต้นทุน / base_cost_unit | labelText |  |  |
| base_cost_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| storagelocationCode | String | varchar(50) | NO |  | MUL | รหัสสถานที่จัดเก็บ / storagelocationCode | labelTextL |  |  |
| storagelocationName | String | varchar(64) | NO |  |  | ชื่อสถานที่จัดเก็บ / storagelocationName | labelTextL |  |  |
| stocktypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| stocktypeCode | String | varchar(50) | NO |  |  | ประเภทการเคลื่อนไหว / stocktype | labelText |  |  |
| stocktypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| itemcategoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| itemcategoryCode | String | varchar(64) | NO |  |  | ItemCategory / itemcategory | labelText |  |  |
| itemcategoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRICECHANGEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRICECHANGE_UIL(PRICECHANGEID
,DETAILORDERNO
) · UNIQUE PRIMARY(PRICECHANGEID
,DETAILORDERNO
) · pricechangematerialitem_flow_refdocno_idx(flow_refdocno
) · pricechangematerialitem_flow_refdoctype_flow_docno_idx(flow_refdoctype
,flow_refdocno
) · pricechangematerialitem_flow_refdoctype_idx(flow_refdoctype
) · pricechangematerialitem_materialcode_idx(MATERIALCODE
) · pricechangematerialitem_materialid_idx(MATERIALID
) · pricechangematerialitem_stockstatuscode_idx(stockstatuscode
) · pricechangematerialitem_stockstatusid_idx(STOCKSTATUSID
) · pricechangematerialitem_storagelocationcode_idx(storagelocationcode
) · pricechangematerialitem_storagelocationid_idx(STORAGELOCATIONID
)

### AttachItem — `pricechangepricechangeattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PRICECHANGEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRICECHANGE_UIL(PRICECHANGEID
,DETAILORDERNO
) · UNIQUE PRIMARY(PRICECHANGEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Pricechangecost_amount(){_setValue_From_Field('cost_amount', _get_Summation_Field('cost_amount','DeleteItemFormMaterialItem'));}

/*calculate*/function PricechangeMaterialItemPricechangeMaterialItemcost_amount(){_setValue_From_Field('cost_amount', _get_Round_Number(((_get_Round_Number((_getValue_From_Field('increase_per_unit')*1.0)-(_getValue_From_Field('decrease_per_unit')*1.0)))*1.0)*(_getValue_From_Field('quantity')*1.0)));}

/*calculate*/function PricechangeMaterialItemPricechangeMaterialItemcost_per_unit(){_setValue_From_Field('cost_per_unit', _get_Round_Number((_getValue_From_Field('increase_per_unit')*1.0)-(_getValue_From_Field('decrease_per_unit')*1.0)));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Pricechangecost_amount(); }catch(Exception){}try {PricechangeMaterialItemPricechangeMaterialItemcost_per_unit(); }catch(Exception){}try {PricechangeMaterialItemPricechangeMaterialItemcost_amount(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.quantity'){PricechangeMaterialItemPricechangeMaterialItemcost_amount();Pricechangecost_amount();}if(field == 'DeleteItemFormMaterialItem.increase_per_unit'){PricechangeMaterialItemPricechangeMaterialItemcost_amount();PricechangeMaterialItemPricechangeMaterialItemcost_per_unit();Pricechangecost_amount();}if(field == 'DeleteItemFormMaterialItem.decrease_per_unit'){PricechangeMaterialItemPricechangeMaterialItemcost_amount();PricechangeMaterialItemPricechangeMaterialItemcost_per_unit();Pricechangecost_amount();} 
 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}

/*RecalMaster*/function recal(field) {if(field=='all'){try {PricechangeMaterialItemPricechangeMaterialItemcost_per_unit(); }catch(Exception){}try {PricechangeMaterialItemPricechangeMaterialItemcost_amount(); }catch(Exception){}}if(field == 'updateMaster.decrease_per_unit'){PricechangeMaterialItemPricechangeMaterialItemcost_amount();PricechangeMaterialItemPricechangeMaterialItemcost_per_unit();}if(field == 'updateMaster.quantity'){PricechangeMaterialItemPricechangeMaterialItemcost_amount();}if(field == 'updateMaster.increase_per_unit'){PricechangeMaterialItemPricechangeMaterialItemcost_amount();PricechangeMaterialItemPricechangeMaterialItemcost_per_unit();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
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
business-documents type=Pricechange
  standard
    states
    task-list
  business-document name=Pricechange type=Pricechange version=1
    states
    validation enable=true end-date=unbound start-date=24/08/2015 suspend=false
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
        attributes class-name=red.inf.pricechange.pricechange.PricechangeMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=stockstatusCode process-expression=Good
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.pricechange.pricechange.PricechangeAttachItemModel name=AttachItem
  business-document name=PRC type=PRC version=1
    validation enable=true end-date=unbound start-date=24/08/2015 suspend=false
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
      init-attribute-member data-type=red.inf.pricechange.pricechange.PricechangeModel
        predefine-mappings
          predefine-mapping ⇒ GEN_MM_INITIAL_PRICECHANGE
    states
    hidden
      attribute-member data-type=red.inf.pricechange.pricechange.PricechangeModel
        attribute hiddentype=hide name=securityaccesskey
        attributes class-name=red.inf.pricechange.pricechange.PricechangeMaterialItemModel name=MaterialItem
          attribute hiddentype=hide name=handling_quantity
          attribute hiddentype=hide name=status
          attribute hiddentype=hide name=st_cost_per_unit
          attribute hiddentype=hide name=ma_cost_per_unit
          attribute hiddentype=hide name=wa_cost_per_unit
          attribute hiddentype=hide name=fifo_cost_per_unit
          attribute hiddentype=hide name=lifo_cost_per_unit
          attribute hiddentype=hide name=base_cost_quantity
          attribute hiddentype=hide name=base_cost_price
          attribute hiddentype=hide name=handling_unitID
          attribute hiddentype=hide name=handling_unitCode
          attribute hiddentype=hide name=handling_unitName
          attribute hiddentype=hide name=itemcategoryID
          attribute hiddentype=hide name=itemcategoryCode
          attribute hiddentype=hide name=itemcategoryName
          attribute hiddentype=hide name=base_cost_unitID
          attribute hiddentype=hide name=base_cost_unitCode
          attribute hiddentype=hide name=base_cost_unitName
        attributes class-name=red.inf.pricechange.pricechange.PricechangeAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.pricechange.pricechange.PricechangeMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
          attribute data-type=java.lang.String name=stockstatusCode process-expression=Good
          attribute data-type=java.lang.String name=stockstatusName process-expression=Good
          attribute data-type=java.lang.String name=itemcategoryCode process-expression=IC_001
        attributes class-name=red.inf.pricechange.pricechange.PricechangeAttachItemModel name=AttachItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_17_06_AutoCreate_PRC_BY_AJ`, `F_17_06_Update_AutoCreate_PRC_BY_AJ`, `F_17_07_Update_Handling_Quantity_PriceChange`, `F_17_12_01_Pricechange_sumheader`, `F_32_02_14_Create_PRC_By_IB_List`, `GEN_FI_CREATE_PRC_BY_AP`, `GEN_FI_CREATE_PRC_BY_AP_EXPEND`, `GEN_MM_INITIAL_PRICECHANGE`, `GEN_MM_P_LoadPRC`, `GEN_PC_Create_PRC_BY_IB`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

