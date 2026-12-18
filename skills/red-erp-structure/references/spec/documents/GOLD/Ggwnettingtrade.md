# Ggwnettingtrade — เอกสาร Netting / เอกสาร Netting

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GgwnettingtradeFacade |
| โมดูล | GOLD |
| ตารางหลัก | `ggwnettingtradeggwnettingtrade` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | Ggwnettingtrade,NTG |
| ใช้ใน BP | GEN_GGW_NettingTrade |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `ggwnettingtradeggwnettingtrade` (UAT ~0 แถว)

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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| ggwcustomerid | Integer | decimal(10,0) | NO | 0 |  | ggwcustomerid / ggwcustomerid | textNumber |  |  |
| ms_branch_id | Integer | decimal(10,0) | NO | 0 |  | ms_branch_id / ms_branch_id | textNumber |  |  |
| buy_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรายการซื้อ / buy_amount | labelNumber5pR |  |  |
| buy_unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้างรายการซื้อ / buy_unpaid_amount | labelNumber5pR |  |  |
| sell_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงินรายการขาย / sell_amount | labelNumber5pR |  |  |
| sell_unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้างรายการขาย / sell_unpaid_amount | labelNumber5pR |  |  |
| interest_rate_buse | Double | decimal(21,5) | NO | 0.00000 |  | ยอดดอกเบี้ย netting / interest_rate_buse | textNumber5p |  |  |
| interest_rate_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดดอกเบี้ย / interest_rate_amount | textNumber5p |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / businesspartnerCode | labelTextL | Y |  |
| businesspartnerName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / businesspartnerName | labelTextL | Y |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text

index: UNIQUE PRIMARY(id
) · UNIQUE ggwnettingtradeggwnettingtrade_UIL(TXNO
)

### BuyTradeItem — `ggwnettingtradeggwnettingtradebuytradeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | YES |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารต้นทาง / flow_refdocdate | labelDate |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber5pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber5pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / amount | eba_labelNumber5pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| selling_base_price | Double | decimal(21,5) | NO | 0.00000 |  | ค่า fee / selling_base_price | eba_labelNumber5pR |  |  |
| so_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ค่า match_price / so_cost_per_unit | eba_labelNumber5pR |  |  |
| refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / unpaid_amount | eba_labelNumber5pR |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระครั้งนี้ / pay_amount | eba_labelNumber5pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| fee | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / fee | eba_labelNumber5pR |  |  |
| match_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาที่ match / match_price | eba_labelNumber5pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber5pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber5pR |  |  |
| is_interest | Integer | decimal(10,0) | NO | 0 |  | ดอกเบี้ย / is_interest | eba_labelNumberR |  |  |
| interest_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าดอกเบี้ย / interest_amount | eba_labelNumber5pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWNETTINGTRADEID` decimal(10,0)

index: UNIQUE GGWNETTINGTRADE_UIL(GGWNETTINGTRADEID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWNETTINGTRADEID
,DETAILORDERNO
)

### SellTradeItem — `ggwnettingtradeggwnettingtradeselltradeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | YES |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารต้นทาง / flow_refdocdate | labelDate |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber5pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber5pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / amount | eba_labelNumber5pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| reference_price | Double | decimal(21,5) | NO | 0.00000 |  | ค่า fee / reference_price | eba_labelNumber5pR |  |  |
| po_cost_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ค่า match_price / po_cost_per_unit | eba_labelNumber5pR |  |  |
| refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดคงค้าง / unpaid_amount | eba_labelNumber5pR |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดชำระครั้งนี้ / pay_amount | eba_labelNumber5pR |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| fee | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / fee | eba_labelNumber5pR |  |  |
| match_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาที่ match / match_price | eba_labelNumber5pR |  |  |
| quantity2 | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณหน่วยนับรอง / quantity2 | eba_labelNumber5pR |  |  |
| handling_quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณเก็บ stock / handling_quantity | eba_labelNumber5pR |  |  |
| is_interest | Integer | decimal(10,0) | NO | 0 |  | ดอกเบี้ย / is_interest | eba_labelNumberR |  |  |
| interest_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าดอกเบี้ย / interest_amount | eba_labelNumber5pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | สินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | labelText |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| handling_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| handling_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ stock / handling_unit | labelText |  |  |
| handling_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWNETTINGTRADEID` decimal(10,0)

index: UNIQUE GGWNETTINGTRADE_UIL(GGWNETTINGTRADEID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWNETTINGTRADEID
,DETAILORDERNO
)

### InterestRateItem — `ggwnettingtradeggwnettingtradeinterestrateitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| transaction_number | String | varchar(250) | YES |  |  | เลขที่ tc_trade / transaction_number | labelText | Y |  |
| ar_txno | String | varchar(250) | YES |  |  | เลขที่เอกสารดอกเบี้ย / ar_txno | labelText | Y |  |
| ar_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / ar_amount | eba_labelNumber5pR |  |  |
| ar_unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ใช้ได้ / ar_unpaid_amount | eba_labelNumber5pR |  |  |
| ar_pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่ใช้ / ar_pay_amount | eba_labelNumber5pR |  |  |
| status | String | varchar(250) | NO |  |  | สถานะ / status | labelTextL |  |  |
| ar_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง ar / ar_refdetailorderno | eba_labelNumberR |  |  |
| vor_txno | String | varchar(250) | NO |  |  | เลขที่เอกสาร vor / vor_txno | labelText |  |  |
| vor_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง vor / vor_refdetailorderno | eba_labelNumberR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWNETTINGTRADEID` decimal(10,0)

index: UNIQUE GGWNETTINGTRADE_UIL(GGWNETTINGTRADEID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWNETTINGTRADEID
,DETAILORDERNO
)

### AttachItem — `ggwnettingtradeggwnettingtradeattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWNETTINGTRADEID` decimal(10,0)

index: UNIQUE GGWNETTINGTRADE_UIL(GGWNETTINGTRADEID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWNETTINGTRADEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Ggwnettingtradebuy_unpaid_amount(){_setValue_From_Field('buy_unpaid_amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormBuyTradeItem')) - _get_Round_Number(_get_Summation_Field('pay_amount','DeleteItemFormBuyTradeItem')));}

/*calculate*/function Ggwnettingtradesell_unpaid_amount(){_setValue_From_Field('sell_unpaid_amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormSellTradeItem')) - _get_Round_Number(_get_Summation_Field('pay_amount','DeleteItemFormSellTradeItem')));}

/*calculate*/function Ggwnettingtradesell_amount(){_setValue_From_Field('sell_amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormSellTradeItem')));}

/*calculate*/function Ggwnettingtradebuy_amount(){_setValue_From_Field('buy_amount', _get_Round_Number(_get_Summation_Field('amount','DeleteItemFormBuyTradeItem')));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Ggwnettingtradesell_unpaid_amount(); }catch(Exception){}try {Ggwnettingtradesell_amount(); }catch(Exception){}try {Ggwnettingtradebuy_unpaid_amount(); }catch(Exception){}try {Ggwnettingtradebuy_amount(); }catch(Exception){}}if(field == 'DeleteItemFormBuyTradeItem.amount'){Ggwnettingtradebuy_unpaid_amount();Ggwnettingtradebuy_amount();}if(field == 'DeleteItemFormBuyTradeItem.pay_amount'){Ggwnettingtradebuy_unpaid_amount();}if(field == 'DeleteItemFormSellTradeItem.amount'){Ggwnettingtradesell_unpaid_amount();Ggwnettingtradesell_amount();}if(field == 'DeleteItemFormSellTradeItem.pay_amount'){Ggwnettingtradesell_unpaid_amount();} 
 
 try { flushAllField('DeleteItemFormSellTradeItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormBuyTradeItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormSellTradeItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormBuyTradeItem'); } catch (Exception){ } 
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
business-documents type=Ggwnettingtrade
  standard
    states
    task-list
  business-document name=Ggwnettingtrade type=Ggwnettingtrade version=1
    states
    validation enable=true end-date=unbound start-date=26/12/2023 suspend=false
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
  business-document name=NTG type=NTG version=1
    validation enable=true end-date=unbound start-date=26/12/2023 suspend=false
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
      attribute-member data-type=red.inf.ggwnettingtrade.ggwnettingtrade.GgwnettingtradeModel
        attributes class-name=red.inf.ggwnettingtrade.ggwnettingtrade.GgwnettingtradeBuyTradeItemModel name=BuyTradeItem
        attributes class-name=red.inf.ggwnettingtrade.ggwnettingtrade.GgwnettingtradeSellTradeItemModel name=SellTradeItem
        attributes class-name=red.inf.ggwnettingtrade.ggwnettingtrade.GgwnettingtradeAttachItemModel name=AttachItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_GGW_NETTING_001_SETPOSO`, `GEN_GGW_NETTING_006_UPDATEAPAR_STATUS5`, `GEN_GGW_NETTING_011_RV_ReturnMarginSell`, `GEN_GGW_NETTING_014_UNRESERVE_INTERESTRATE`, `GEN_GGW_NETTING_016_UPDATE_AR7_TXNO`, `GEN_GGW_NETTING_P_007_UNLOCK`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

