# Saleorderupdate — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | SaleorderupdateFacade |
| โมดูล | SD |
| ตารางหลัก | `saleorderupdatesaleorderupdate` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `saleorderupdatesaleorderupdate` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | text |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / inrefdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / inrefdocno | text |  |  |
| internal_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายใน / inrefdocdate | textDate |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flowrefdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flowrefdocno | labelTextL |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารต้นทาง / flowrefdocdate | textDate |  |  |
| ordername | String | varchar(64) | NO |  |  | ชื่อรายการ / ordername | text |  |  |
| customercontact | String | varchar(64) | NO |  |  | ผู้ติดต่อ / customercontact | text |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด (บาท) / discount_amount | textNumber2p |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิหลังภาษี / netamount_after_vat | textNumber2p |  |  |
| billingtype | String | varchar(64) | NO |  |  | ประเภทการเรียกเก็บเงิน / billingtype | text |  |  |
| creditterm | Integer | decimal(10,0) | NO | 0 |  | กำหนดชำระเงิน / creditterm | textNumber |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | (ไม่มีคอลัมน์) |  |  |  | Outlet / outlet | text |  |  |
| outletName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| shiftID | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| shiftCode | String | (ไม่มีคอลัมน์) |  |  |  | กะ / shift | text |  |  |
| shiftName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | (ไม่มีคอลัมน์) |  |  |  | สาขา / branch | text |  |  |
| branchName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| officerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| officerCode | String | (ไม่มีคอลัมน์) |  |  |  | พนักงาน / officer | text |  |  |
| officerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| salemanID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salemanCode | String | (ไม่มีคอลัมน์) |  |  |  | พนักงานขาย / saleman | text |  |  |
| salemanName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | (ไม่มีคอลัมน์) |  |  |  | ลูกค้า / customer | text |  |  |
| customerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| passvatID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| passvatCode | String | (ไม่มีคอลัมน์) |  |  |  | PassVat / passvat | text |  |  |
| passvatName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REFTYPE` varchar(50), `REFID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE saleorderupdatesaleorderupdate_UIL(TXNO
)

### MaterialorderItem — `saleorderupdatesaleorderupdatematerialorderitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณ / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| discount_rate | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด (%) / discount_rate | eba_labelNumber2pR |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด (บาท) / discount_amount | textNumber2p |  |  |
| discount_cash | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด (จำนวนเงิน) / discount_cash | eba_labelNumber2pR |  |  |
| discount_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด (จำนวน) / discount_unit | eba_labelNumber2pR |  |  |
| discount_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดรวม / discount_value | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม (%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิหลังภาษี / netamount_after_vat | textNumber2p |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| seat | String | varchar(64) | NO |  |  | ตำแหน่งที่นั่งลูกค้า / seat | labelText |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flowrefdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flowrefdocno | labelTextL |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารต้นทาง / flowrefdocdate | textDate |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / inrefdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / inrefdocno | text |  |  |
| internal_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายใน / inrefdocdate | textDate |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับสั่งซื้อ / order_unit | labelText |  |  |
| order_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| kitchenID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| kitchenCode | String | (ไม่มีคอลัมน์) |  |  |  | ครัว / kitchen | labelText |  |  |
| kitchenName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| salebomID | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| salebomCode | String | (ไม่มีคอลัมน์) |  |  |  | เมนูเซ็ต / salebom | labelText |  |  |
| salebomName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | (ไม่มีคอลัมน์) |  |  |  | Outlet / outlet | text |  |  |
| outletName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEORDERUPDATEID` decimal(10,0), `REMARK` varchar(64), `WAREHOUSEID` decimal(10,0), `ISPRINT` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SALEORDERUPDATEID
,DETAILORDERNO
) · UNIQUE SALEORDERUPDATE_UIL(SALEORDERUPDATEID
,DETAILORDERNO
)

### MaterialappendItem — `saleorderupdatesaleorderupdatematerialappenditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,2) | YES | 0.00 |  | ปริมาณ / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,2) | YES | 0.00 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่า / amount | textNumber2p |  |  |
| discount_rate | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด (%) / discount_rate | eba_labelNumber2pR |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด (บาท) / discount_amount | textNumber2p |  |  |
| discount_cash | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด (จำนวนเงิน) / discount_cash | eba_labelNumber2pR |  |  |
| discount_unit | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลด (จำนวน) / discount_unit | eba_labelNumber2pR |  |  |
| discount_value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าส่วนลดรวม / discount_value | eba_labelNumber2pR |  |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิก่อนภาษี / netamount_before_vat | textNumber2p |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม (%) / vat_rate | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | textNumber2p |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสุทธิหลังภาษี / netamount_after_vat | textNumber2p |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flowrefdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flowrefdocno | labelTextL |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารต้นทาง / flowrefdocdate | textDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| seat | String | varchar(64) | NO |  |  | ตำแหน่งที่นั่งลูกค้า / seat | labelText |  |  |
| order_type | String | (ไม่มีคอลัมน์) |  |  |  | order_type / order_type | labelText |  |  |
| refmaindetailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  | refmaindetailorderno / refmaindetailorderno | eba_labelNumberR |  |  |
| refmainmatdetailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  | refmainmatdetailorderno / refmainmatdetailorderno | eba_labelNumberR |  |  |
| refmainorderkey | String | (ไม่มีคอลัมน์) |  |  |  | refmainorderkey / refmainorderkey | labelText |  |  |
| refmainmatorderkey | String | (ไม่มีคอลัมน์) |  |  |  | refmainmatorderkey / refmainmatorderkey | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยนับสั่งซื้อ / order_unit | labelText |  |  |
| order_unitName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| kitchenID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| kitchenCode | String | (ไม่มีคอลัมน์) |  |  |  | ครัว / kitchen | labelText |  |  |
| kitchenName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| salebomID | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| salebomCode | String | (ไม่มีคอลัมน์) |  |  |  | เมนูเซ็ต / salebom | labelText |  |  |
| salebomName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | (ไม่มีคอลัมน์) |  |  |  | Outlet / outlet | text |  |  |
| outletName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SALEORDERUPDATEID` decimal(10,0), `REMARK` varchar(64), `WAREHOUSEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SALEORDERUPDATEID
,DETAILORDERNO
) · UNIQUE SALEORDERUPDATE_UIL(SALEORDERUPDATEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Saleorderupdateamount(){_setValue_From_Field('amount', _get_Summation_Field('amount','DeleteItemFormMaterialItem'));}

function Saleorderupdatevat_amount(){_setValue_From_Field('vat_amount', _get_Summation_Field('vat_amount','DeleteItemFormMaterialItem'));}

function Saleorderupdatediscount_amount(){_setValue_From_Field('discount_amount', _get_Summation_Field('discount_value','DeleteItemFormMaterialItem'));}

function Saleorderupdatenetamount_before_vat(){_setValue_From_Field('netamount_before_vat', _get_Summation_Field('netamount_before_vat','DeleteItemFormMaterialItem'));}

function Saleorderupdatenetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Summation_Field('netamount_after_vat','DeleteItemFormMaterialItem'));}

function SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_value(){_setValue_From_Field('discount_value', ((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_rate')*0.01))+(_getValue_From_Field('discount_cash')*1.0)+((_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_unit')*1.0)));}

function SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemamount(){_setValue_From_Field('amount', (_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0));}

function SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount(){_setValue_From_Field('vat_amount', (((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_rate')*0.01))-(_getValue_From_Field('discount_cash')*1.0)-((_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_unit')*1.0)))*(_getValue_From_Field('vat_rate')*0.01));}

function SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_amount(){_setValue_From_Field('discount_amount', (_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_rate')*0.01));}

function SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', ((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_rate')*0.01))-(_getValue_From_Field('discount_cash')*1.0)-((_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_unit')*1.0)));}

function SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', (((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_rate')*0.01))-(_getValue_From_Field('discount_cash')*1.0)-((_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_unit')*1.0)))+((((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_rate')*0.01))-(_getValue_From_Field('discount_cash')*1.0)-((_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_unit')*1.0)))*(_getValue_From_Field('vat_rate')*0.01)));}

function SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_value(){_setValue_From_Field('discount_value', ((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_rate')*0.01))+(_getValue_From_Field('discount_cash')*1.0)+((_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_unit')*1.0)));}

function SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemamount(){_setValue_From_Field('amount', (_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0));}

function SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount(){_setValue_From_Field('vat_amount', (((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_rate')*0.01))-(_getValue_From_Field('discount_cash')*1.0)-((_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_unit')*1.0)))*(_getValue_From_Field('vat_rate')*0.01));}

function SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_amount(){_setValue_From_Field('discount_amount', (_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_rate')*0.01));}

function SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_before_vat(){_setValue_From_Field('netamount_before_vat', ((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_rate')*0.01))-(_getValue_From_Field('discount_cash')*1.0)-((_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_unit')*1.0)));}

function SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat(){_setValue_From_Field('netamount_after_vat', (((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_rate')*0.01))-(_getValue_From_Field('discount_cash')*1.0)-((_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_unit')*1.0)))+((((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))-((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_rate')*0.01))-(_getValue_From_Field('discount_cash')*1.0)-((_getValue_From_Field('price_per_unit')*1.0)*(_getValue_From_Field('discount_unit')*1.0)))*(_getValue_From_Field('vat_rate')*0.01)));}

function recal(field) {if(field=='all'){try {SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount(); }catch(Exception){}try {Saleorderupdatenetamount_after_vat(); }catch(Exception){}try {SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemamount(); }catch(Exception){}try {SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_before_vat(); }catch(Exception){}try {SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat(); }catch(Exception){}try {SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount(); }catch(Exception){}try {Saleorderupdatediscount_amount(); }catch(Exception){}try {SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_amount(); }catch(Exception){}try {SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_value(); }catch(Exception){}try {Saleorderupdatenetamount_before_vat(); }catch(Exception){}try {Saleorderupdatevat_amount(); }catch(Exception){}try {SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat(); }catch(Exception){}try {SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_value(); }catch(Exception){}try {SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemamount(); }catch(Exception){}try {SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_before_vat(); }catch(Exception){}try {SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_amount(); }catch(Exception){}try {Saleorderupdateamount(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.vat_amount'){Saleorderupdatevat_amount();}if(field == 'DeleteItemFormMaterialItem.amount'){Saleorderupdateamount();}if(field == 'DeleteItemFormMaterialappendItem.quantity'){SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_value();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemamount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_before_vat();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialorderItem.discount_unit'){SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_value();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_before_vat();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialappendItem.discount_cash'){SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_value();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_before_vat();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialorderItem.discount_rate'){SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_value();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_before_vat();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialorderItem.vat_rate'){SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialorderItem.price_per_unit'){SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_value();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemamount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_before_vat();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.netamount_before_vat'){Saleorderupdatenetamount_before_vat();}if(field == 'DeleteItemFormMaterialappendItem.discount_unit'){SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_value();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_before_vat();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialappendItem.vat_rate'){SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialappendItem.discount_rate'){SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_value();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_before_vat();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialorderItem.discount_cash'){SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_value();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_before_vat();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.netamount_after_vat'){Saleorderupdatenetamount_after_vat();}if(field == 'DeleteItemFormMaterialappendItem.price_per_unit'){SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_value();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemamount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_before_vat();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat();}if(field == 'DeleteItemFormMaterialItem.discount_value'){Saleorderupdatediscount_amount();}if(field == 'DeleteItemFormMaterialorderItem.quantity'){SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_value();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemamount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_before_vat();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat();} 
 
 try { flushAllField('DeleteItemFormMaterialorderItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialappendItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialorderItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialappendItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function recal(field) {if(field=='all'){try {SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount(); }catch(Exception){}try {SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_value(); }catch(Exception){}try {SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat(); }catch(Exception){}try {SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemamount(); }catch(Exception){}try {SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_before_vat(); }catch(Exception){}try {SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_amount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat();}if(field == 'updateMaster.discount_rate'){SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_value();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_before_vat();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat();}if(field == 'updateMaster.discount_cash'){SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_value();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_before_vat();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_value();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemamount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_before_vat();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_value();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemamount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_before_vat();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat();}if(field == 'updateMaster.discount_unit'){SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemdiscount_value();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemvat_amount();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_before_vat();SaleorderupdateMaterialorderItemSaleorderupdateMaterialorderItemnetamount_after_vat();} 
 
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

function recal(field) {if(field=='all'){try {SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemamount(); }catch(Exception){}try {SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_before_vat(); }catch(Exception){}try {SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat(); }catch(Exception){}try {SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount(); }catch(Exception){}try {SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_amount(); }catch(Exception){}try {SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_value(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat();}if(field == 'updateMaster.discount_rate'){SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_value();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_before_vat();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat();}if(field == 'updateMaster.discount_cash'){SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_value();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_before_vat();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat();}if(field == 'updateMaster.quantity'){SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_value();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemamount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_before_vat();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat();}if(field == 'updateMaster.price_per_unit'){SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_value();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemamount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_before_vat();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat();}if(field == 'updateMaster.discount_unit'){SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemdiscount_value();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemvat_amount();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_before_vat();SaleorderupdateMaterialappendItemSaleorderupdateMaterialappendItemnetamount_after_vat();} 
 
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
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`SS_Initial_Saleorderupdate_From_Saleorder`, `SS_Initial_Soupchangetable_From_Saleorder`, `SS_Initial_Soupeditbill_From_Saleorder`, `SS_Update_AfterCreate_Saleorderupdate`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

