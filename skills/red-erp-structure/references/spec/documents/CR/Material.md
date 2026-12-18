# Material — CR- สินค้า(Material) / สินค้า

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | MaterialFacade |
| โมดูล | CR |
| ตารางหลัก | `materialmaterial` (UAT ~1460 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `materialmaterial` (UAT ~1460 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | NO |  | UNI | รหัสวัสดุ / code | labelTextLH |  | opt: code |
| report_code | String | varchar(64) | NO |  |  | รหัสในรายงาน / report_code | text |  |  |
| barcode | String | varchar(64) | NO |  | MUL | บาร์โค้ด / barcode | text | Y |  |
| usagestatus | String | varchar(20) | NO |  | MUL | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| name | String | varchar(64) | NO |  | MUL | ชื่อวัสดุ / name | labelTextL |  |  |
| name_en | String | varchar(64) | NO |  |  | ชื่อวัสดุ(EN) / name_en | labelTextL |  |  |
| report_name | String | varchar(64) | NO |  |  | ชื่อในรายงาน / report_name | text |  |  |
| short_name | String | varchar(64) | NO |  |  | ชื่อย่อ / short_name | text |  |  |
| do_gr | String | varchar(50) | YES |  |  | ทำใบรับสินค้า / do_gr | select | Y | opt: do_gr |
| do_stock | String | varchar(50) | YES |  |  | บันทึก Stock / do_stock | select |  | opt: do_stock |
| do_stock2 | String | varchar(64) | NO |  |  | บันทึก Stock ด้วยหน่วยนับรอง / do_stock2 | select | Y | opt: do_stock2 |
| main_currency | String | varchar(64) | NO |  |  | สกุลเงินหลัก / main_currency | select |  | opt: main_currency |
| standard_catalog | Boolean | char(1) | NO | N |  | standard_catalog / standard_catalog | boolean |  |  |
| description | String | text | YES |  |  | รายละเอียด / description | text |  |  |
| special_search | String | varchar(64) | NO |  |  | Special Search / special_search | text |  |  |
| previous_code | String | varchar(64) | NO |  |  | รหัสเดิม / previous_code | labelTextL |  |  |
| material_image | String | varchar(64) | NO |  |  | รูปภาพประกอบ / material_image | upload |  |  |
| downloadmaterial_image | String | varchar(64) | NO |  |  | downloadรูปภาพประกอบ / downloadmaterial_image | downloadfromupload |  | opt: downloadmaterial_image |
| cal_price_weight | String | char(1) | NO | Y |  | วิธีหาน้ำหนักสินค้า / cal_price_weight | select |  | opt: cal_price_weight |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนัก / weight | textNumber2p |  |  |
| do_serial | String | varchar(1) | NO |  |  | ใช้ SerialNumber / do_serial | select |  | opt: do_serial |
| is_online | String | varchar(64) | NO |  | MUL | ใช้เป็นคลัง O2O / is_online | select |  | opt: is_online |
| do_warranty | String | varchar(64) | NO |  |  | ใช้ warranty / do_warranty | select |  | opt: do_warranty |
| counter | Integer | int | NO | 0 |  | ตัวนับ / counter | textNumber |  |  |
| ean | String | varchar(64) | NO |  |  | EAN / ean | text |  |  |
| upc | String | varchar(64) | NO |  |  | UPC / upc | labelTextL |  |  |
| model_number | String | varchar(64) | NO |  |  | Model_number / model_number | text |  |  |
| sku_number | String | varchar(64) | NO |  |  | SKU Number / sku_number | text |  |  |
| do_batch | String | varchar(64) | NO |  |  | ใช้ BatchNumber / do_batch | select |  | opt: do_batch |
| procure_method | String | varchar(64) | NO |  |  | วิธีจัดหาสินค้า / procure_method | select |  | opt: procure_method |
| cbp_safety_stock | Double | decimal(21,5) | NO | 0.00000 |  | สต็อกต่ำสุด / cbp_safety_stock | textNumber2p |  |  |
| cbp_maximum_stock | Double | decimal(21,5) | NO | 0.00000 |  | สต็อกสูงสุด / cbp_maximum_stock | labelNumber2pR |  |  |
| cbp_reorder_point | Double | decimal(21,5) | NO | 0.00000 |  | ระดับสต็อกที่ต้องสั่งของ / cbp_reorder_point | textNumber2p |  |  |
| acquisition_method | String | varchar(64) | NO |  |  | วิธีคำนวณปริมาณต่อคำสั่งซื้อผลิต / acquisition_method | select |  | opt: acquisition_method |
| acquisition_lotsize | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณสินค้าต่อคำสั่งซื้อผลิต / acquisition_lotsize | textNumber2p |  |  |
| cost_price | Double | decimal(21,5) | NO | 0.00000 |  | ต้นทุนสินค้ามาตรฐาน(ก่อนvat) / cost_price | textNumber2p |  |  |
| standard_purchase_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาซื้อมาตรฐาน (ก่อน vat) / standard_purchase_price | textNumber2p |  |  |
| standard_sale_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขายมาตรฐาน (จำนวนคอยน์ที่แลก)  / standard_sale_price | textNumber2p |  |  |
| redemption_condition | String | text | YES |  |  | เงื่อนไขการแลก / redemption_condition | textarea |  |  |
| limit_per_member | Integer | decimal(10,0) | NO | 0 |  | จำกัดการแลกคูปองต่อสมาชิก / limit_per_member | textNumber |  |  |
| have_valid_to | String | varchar(64) | NO |  |  | ระบุวันสิ้นสุดใช้งาน / have_valid_to | select |  | opt: have_valid_to |
| validfrom | Date | date | NO |  |  | วันที่เริ่มใช้ / validfrom | textDate |  |  |
| expired_date | Date | date | YES |  |  | วันหมดอายุ / expired_date | textDate |  |  |
| ext_str1 | String | varchar(64) | NO |  |  | SNO / ext_str1 | text |  |  |
| ext_str2 | String | varchar(64) | NO |  |  | PRD_CODE / ext_str2 | text |  |  |
| ext_int1 | Integer | decimal(10,0) | NO | 0 |  | INCLUDEVAT / ext_int1 | textNumber |  |  |
| ext_double3 | Double | decimal(21,5) | NO | 0.00000 |  | VATRATE / ext_double3 | textNumber2p |  |  |
| ext_double1 | Double | decimal(21,5) | NO | 0.00000 |  | PRICE_RM / ext_double1 | textNumber2p |  |  |
| ext_double2 | Double | decimal(21,5) | NO | 0.00000 |  | PRICE_VNDV / ext_double2 | textNumber2p |  |  |
| ext_double4 | Double | decimal(21,5) | NO | 0.00000 |  | PSALE2 / ext_double4 | textNumber2p |  |  |
| ext_int2 | Integer | decimal(10,0) | NO | 0 |  | ข้อมูลเพิ่มเติม 2(จำนวนเต็ม) / ext_int2 | textNumber |  |  |
| ext_int3 | Integer | decimal(10,0) | NO | 0 |  | ข้อมูลเพิ่มเติม 3(จำนวนเต็ม) / ext_int3 | textNumber |  |  |
| ext_int4 | Integer | decimal(10,0) | NO | 0 |  | ข้อมูลเพิ่มเติม 4(จำนวนเต็ม) / ext_int4 | textNumber |  |  |
| ext_double5 | Double | decimal(21,5) | NO | 0.00000 |  | ข้อมูลเพิ่มเติม 5(ทศนิยม) / ext_double5 | textNumber2p |  |  |
| ext_double6 | Double | decimal(21,5) | NO | 0.00000 |  | ข้อมูลเพิ่มเติม 6(ทศนิยม) / ext_double6 | textNumber2p |  |  |
| ext_str3 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม 3(ตัวอักษร) / ext_str3 | text |  |  |
| ext_str4 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม 4(ตัวอักษร) / ext_str4 | text |  |  |
| ext_str5 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม 5(ตัวอักษร) / ext_str5 | text |  |  |
| ext_str6 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม 6(ตัวอักษร) / ext_str6 | text |  |  |
| goldtype | String | varchar(64) | NO |  |  | ประเภททอง / goldtype | select |  | opt: goldtype |
| materialgroupID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| materialgroupCode | String | varchar(50) | NO |  | MUL | รหัสกลุ่มวัสดุ / materialgroupCode | labelTextL | Y |  |
| materialgroupName | String | varchar(64) | NO |  |  | ชื่อกลุ่มวัสดุ / materialgroupName | labelTextL | Y |  |
| baseunitID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| baseunitCode | String | varchar(50) | NO |  | MUL | หน่วยนับหลัก / baseunit | text |  |  |
| baseunitName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unit2ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unit2Code | String | varchar(64) | NO |  |  | หน่วยนับรอง / order_unit2 | text |  |  |
| order_unit2Name | String | varchar(64) | NO |  |  |  |  |  |  |
| weightunitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| weightunitCode | String | varchar(50) | NO |  |  | หน่วยนับน้ำหนัก / weightunit | text |  |  |
| weightunitName | String | varchar(20) | NO |  |  |  |  |  |  |
| base_cost_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| base_cost_unitCode | String | varchar(64) | NO |  |  | หน่วยนับต้นทุน / base_cost_unit | text |  |  |
| base_cost_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialmovingtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialmovingtypeCode | String | varchar(64) | NO |  |  | ประเภทการเคลื่อนไหวสินค้า / materialmovingtype | text |  |  |
| materialmovingtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ร้านค้า (คู่ค้า) / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| coupontypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| coupontypeCode | String | varchar(64) | NO |  |  | ประเภทคูปอง / coupontype | text |  |  |
| coupontypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialtypeCode | String | varchar(50) | NO |  |  | รหัสประเภทวัสดุ / materialtypeCode | labelTextL | Y |  |
| materialtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทวัสดุ / materialtypeName | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| divisionID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| divisionCode | String | varchar(64) | NO |  |  | รหัสหน่วยงานขาย / divisionCode | labelTextL | Y |  |
| divisionName | String | varchar(64) | NO |  |  | ชื่อหน่วยงานขาย / divisionName | labelTextL | Y |  |
| warrantyprofileID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| warrantyprofileCode | String | varchar(64) | NO |  |  | warrantyprofile / warrantyprofile | text |  |  |
| warrantyprofileName | String | varchar(64) | NO |  |  |  |  |  |  |
| tolerancegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| tolerancegroupCode | String | varchar(64) | NO |  |  | Delivery Tolerance / tolerancegroup | text |  |  |
| tolerancegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| materialsubgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialsubgroupCode | String | varchar(50) | NO |  |  | กลุ่มวัสดุย่อย / materialsubgroup | text |  |  |
| materialsubgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| witholdingtaxID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| witholdingtaxCode | String | varchar(64) | NO |  |  | ภาษีหัก ณ ที่จ่าย / witholdingtax | text |  |  |
| witholdingtaxName | String | varchar(64) | NO |  |  |  |  |  |  |
| serialprofileID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| serialprofileCode | String | varchar(64) | NO |  |  | รหัสโปรไฟล์ / serialprofile | text |  |  |
| serialprofileName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `MATERIALSTATUS` varchar(64), `WIDTH` decimal(21,5), `LENGTH` decimal(21,5), `HEIGHT` decimal(21,5), `SIZEUNIT` varchar(64), `GROSSWEIGHT` decimal(21,5), `NETWEIGHT` decimal(21,5), `WEIGHTUNIT` varchar(64), `VOLUME` decimal(21,5), `VOLUMEUNIT` varchar(64), `PURCHASE_SOURCELIST` varchar(64), `FREE_ITEM` varchar(64), `CONFIRM_PO` varchar(64), `GRBASE_IV` varchar(64), `QUOTA` varchar(64), `REQUIRE_QI` varchar(64), `BATCH_MANAGEMENT` varchar(64), `AUTOMATIC_PO` varchar(64), `LEADTIME_PRDAY` decimal(10,0), `LEADTIME_PODAY` decimal(10,0), `LEADTIME_DELIVERYDAY` decimal(10,0), `LEADTIME_GRDAY` decimal(10,0), `TOLERANCEOVER` decimal(21,5), `TOLERANCEUNDER` decimal(21,5), `TOLERANCEUNLIMIT` varchar(64), `PURCHASE_STATUS` varchar(64), `CONFIRM_SO` varchar(64), `GIBASE_DIV` varchar(64), `SPLITPAYMENT` varchar(64), `PROCUREMENT_LEADTIME` varchar(64), `SHIPPING_LEADTIME` decimal(10,0), `ABC_CLASS` varchar(64), `WH_PUTAWAY` varchar(64), `WH_REMOVAL` varchar(64), `VALUATIONMETHOD` varchar(64), `PCDIVISIONID` decimal(10,0), `BATCHPROFILEID` decimal(10,0), `ROUNDINGPROFILEID` decimal(10,0), `LOADINGGROUPID` decimal(10,0), `STANDARDPACKINGID` decimal(10,0), `SALEDIVISIONID` decimal(10,0), `VATID` decimal(10,0), `PACKAGINGID` decimal(10,0), `GLACCOUNTID` decimal(10,0), `ATPSTRATEGYID` decimal(10,0), `STORAGEID` decimal(10,0), `VALUATIONCATEGORYID` decimal(10,0), `VALUATIONCLASSID` decimal(10,0), `WAREHOUSEID` decimal(10,0), `LEADTIMEPROFILEID` decimal(10,0), `DO_PURCHASEINFORECORD` varchar(50), `COSTING_PROCEDURE` varchar(50), `TXTYPE` varchar(50), `INVENTORY_QUANTITY` decimal(21,5), `STANDARD_PRICE` decimal(21,2), `KITCHENID` decimal(10,0), `ENABLE` varchar(64), `REMOVESTATUS` varchar(20), `GLACCOUNTCODE` varchar(64), `KITCHENNAME` varchar(64), `GLACCOUNTNAME` varchar(64), `WAREHOUSENAME` varchar(64), `VATNAME` varchar(64), `VATCODE` varchar(64), `WAREHOUSECODE` varchar(64), `KITCHENCODE` varchar(64), `txtype_bak` varchar(64), `modifiedtimestamp` timestamp, `STANDARD_COST_PRICE` decimal(21,5), `WARRANTYPROFILE` varchar(64), `IS_ORDER_UNIT2` varchar(64), `O2O` varchar(64)

index: UNIQUE PRIMARY(id
) · idx_baseunit_code(BASEUNITCODE
) · idx_baseunit_id(BASEUNITID
) · idx_is_online(IS_ONLINE
) · idx_materialgroup_code(MATERIALGROUPCODE
) · idx_remove_usagestatus(REMOVESTATUS
,USAGESTATUS
) · idx_usagestatus_remove(USAGESTATUS
,REMOVESTATUS
) · idx_witholdingtax(WITHOLDINGTAXID
) · material_barcode_index(BARCODE
) · material_materialgroup_index(MATERIALGROUPID
) · material_modifiedtimestamp_idx(modifiedtimestamp
) · material_name_index(NAME
) · material_removestatus(REMOVESTATUS
) · material_usagestatus(USAGESTATUS
) · UNIQUE materialmaterial_UIL(CODE
)

### CharacteristicItem — `materialmaterialcharacteristicitem` (UAT ~71 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| characteristicID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| characteristicCode | String | varchar(64) | NO |  |  | ค่าคุณลักษณะ / characteristic | labelText |  |  |
| characteristicName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MATERIALID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MATERIAL_UIL(MATERIALID
,DETAILORDERNO
) · UNIQUE PRIMARY(MATERIALID
,DETAILORDERNO
) · idx_materialcharacteristicitem_detailorderno(DETAILORDERNO
) · idx_materialcharacteristicitem_materialid(MATERIALID
) · materialcharacteristicitem_CHARACTERISTICID_index(CHARACTERISTICID
)

### AttachItem — `materialmaterialattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| fileattach | String | varchar(64) | NO |  |  | รายการเอกสารประกอบ / fileattach | upload |  |  |
| imageattach | String | varchar(64) | NO |  |  | รายการภาพประกอบ / imageattach | upload |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MATERIALID` decimal(10,0), `CREATEBY` decimal(10,0), `DESCRIPTION` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MATERIAL_UIL(MATERIALID
,DETAILORDERNO
) · UNIQUE PRIMARY(MATERIALID
,DETAILORDERNO
)

### UnitofmeasureItem — `materialmaterialunitofmeasureitem` (UAT ~1577 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| unit_type | String | varchar(64) | NO |  |  | ใช้สำหรับ / unit_type | select |  | opt: unit_type |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| unitofmeasureID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| unitofmeasureCode | String | varchar(64) | NO |  |  | หน่วยนับที่ใช้ / unitofmeasure | labelText |  |  |
| unitofmeasureName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MATERIALID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MATERIAL_UIL(MATERIALID
,DETAILORDERNO
) · UNIQUE PRIMARY(MATERIALID
,DETAILORDERNO
)

### UnitconvertItem — `materialmaterialunitconvertitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| ratio1 | Double | decimal(21,5) | NO | 0.00000 |  | อัตราส่วนหน่วยนับที่แปลง / ratio1 | eba_labelNumber2pR |  |  |
| ratio2 | Double | decimal(21,5) | NO | 0.00000 |  | อัตราส่วนต่อหน่วยนับฐาน / ratio2 | eba_labelNumber2pR |  |  |
| unitofmeasure1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| unitofmeasure1Code | String | varchar(64) | NO |  |  | หน่วยนับที่แปลง / unitofmeasure1 | labelText |  |  |
| unitofmeasure1Name | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MATERIALID` decimal(10,0), `UNITOFMEASURE2ID` decimal(10,0), `CREATEBY` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MATERIAL_UIL(MATERIALID
,DETAILORDERNO
) · UNIQUE PRIMARY(MATERIALID
,DETAILORDERNO
)

### AssembleItem — `materialmaterialassembleitem` (UAT ~42 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| use_barcode | String | varchar(64) | NO |  |  | ใช้ Barcode ร่วม / use_barcode | select |  | opt: use_barcode |
| is_require | String | varchar(64) | NO |  |  | จำเป็นต้องมี / is_require | select |  | opt: is_require |
| assemble_materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| assemble_materialCode | String | varchar(64) | NO |  | MUL | สินค้าประกอบ / material | labelText |  |  |
| assemble_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MATERIALID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE MATERIAL_UIL(MATERIALID
,DETAILORDERNO
) · UNIQUE PRIMARY(MATERIALID
,DETAILORDERNO
) · assemblecode(ASSEMBLE_MATERIALCODE
) · assembleid(ASSEMBLE_MATERIALID
)

### SOBomItem — `materialmaterialsobomitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| use_barcode | String | varchar(64) | NO |  |  | ใช้ Barcode ร่วม / use_barcode | select |  | opt: use_barcode |
| is_require | String | varchar(64) | NO |  |  | จำเป็นต้องมี / is_require | select |  | opt: is_require |
| sobom_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| sobom_materialCode | String | varchar(64) | NO |  |  | สินค้า / sobom_material | labelText |  |  |
| sobom_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MATERIALID` decimal(10,0)

index: UNIQUE MATERIAL_UIL(MATERIALID
,DETAILORDERNO
) · UNIQUE PRIMARY(MATERIALID
,DETAILORDERNO
)

### CustomertypeItem — `materialmaterialcustomertypeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| customertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customertypeCode | String | varchar(64) | NO |  |  | ประเภทลูกค้า / customertype | labelText |  |  |
| customertypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MATERIALID` decimal(10,0)

index: UNIQUE MATERIAL_UIL(MATERIALID
,DETAILORDERNO
) · UNIQUE PRIMARY(MATERIALID
,DETAILORDERNO
)

### MembertypeItem — `materialmaterialmembertypeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| membertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| membertypeCode | String | varchar(64) | NO |  |  | ประเภทสมาชิก / membertype | labelText |  |  |
| membertypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MATERIALID` decimal(10,0)

index: UNIQUE MATERIAL_UIL(MATERIALID
,DETAILORDERNO
) · UNIQUE PRIMARY(MATERIALID
,DETAILORDERNO
)

### WithdrawProductItem — `materialmaterialwithdrawproductitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน / quantity | eba_labelNumber2pR |  |  |
| withdraw_materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| withdraw_materialCode | String | varchar(64) | NO |  |  | สินค้า / withdraw_material | labelText |  |  |
| withdraw_materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MATERIALID` decimal(10,0)

index: UNIQUE MATERIAL_UIL(MATERIALID
,DETAILORDERNO
) · UNIQUE PRIMARY(MATERIALID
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
business-documents type=Material
  standard
    states
    task-list
  business-document name=Material type=Material version=1
    states
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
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
      init-attribute-member data-type=red.inf.material.material.MaterialModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_MATERIAL
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_MATERIAL`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/material/form/material/material/materialmaterial_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, REPORT_NAME, DESCRIPTION, PREVIOUS_CODE, BCODE, BNAME, CCODE, CNAME, DCODE, DNAME

```sql
SELECT A.ID ,A.CODE,A.NAME,A.REPORT_NAME,A.DESCRIPTION,A.PREVIOUS_CODE,B.CODE AS BCODE,B.NAME AS BNAME,C.CODE AS CCODE,C.NAME AS CNAME,D.CODE AS DCODE,D.NAME AS DNAME FROM  materialmaterial A , kitchenkitchen H, businesspartnerbusinesspartner F, materialgroupmaterialgroup C, vatvat J, warehousewarehouse G, glaccountglaccount I, materialsubgroupmaterialsubgroup D, unitofmeasureunitofmeasure E, materialtypematerialtype B, witholdingtaxwitholdingtax K, unitofmeasureunitofmeasure L WHERE  A.GLACCOUNTID = I.ID AND  A.MATERIALSUBGROUPID = D.ID AND  A.WITHOLDINGTAXID = K.ID AND  A.BUSINESSPARTNERID = F.ID AND  A.KITCHENID = H.ID AND  A.VATID = J.ID AND  A.MATERIALGROUPID = C.ID AND  A.MATERIALTYPEID = B.ID AND  A.BASE_COST_UNITID = L.ID AND  A.WAREHOUSEID = G.ID AND  A.BASEUNITID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/material/form/material/material/materialmaterial_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, REPORT_NAME, DESCRIPTION, PREVIOUS_CODE, BCODE, BNAME, CCODE, CNAME, DCODE, DNAME
- query: เหมือน `WEB-INF/jsp/material/form/material/material/materialmaterial_L.jrxml`

### `WEB-INF/jsp/material/form/material/material/materialmaterialattachitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.materialID  FROM  materialmaterialattachitem A  WHERE MATERIALID=$P{masterid}
```

### `WEB-INF/jsp/material/form/material/material/materialmaterialattachitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/material/form/material/material/materialmaterialattachitem_L.jrxml`

### `WEB-INF/jsp/material/form/material/material/materialmaterialpropertyitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.materialID  FROM  materialmaterialpropertyitem A , propertyproperty B WHERE  A.PROPERTYID = B.ID AND MATERIALID=$P{masterid}
```

### `WEB-INF/jsp/material/form/material/material/materialmaterialpropertyitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/material/form/material/material/materialmaterialpropertyitem_L.jrxml`

### `WEB-INF/jsp/material/form/material/material/materialmaterialunitconvertitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.materialID  FROM  materialmaterialunitconvertitem A , unitofmeasureunitofmeasure B WHERE  A.UNITOFMEASURE1ID = B.ID AND MATERIALID=$P{masterid}
```

### `WEB-INF/jsp/material/form/material/material/materialmaterialunitconvertitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/material/form/material/material/materialmaterialunitconvertitem_L.jrxml`

### `WEB-INF/jsp/material/form/material/material/materialmaterialunitofmeasuregroupitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.materialID  FROM  materialmaterialunitofmeasuregroupitem A , unitofmeasuregroupunitofmeasuregroup B WHERE  A.UNITOFMEASUREGROUPID = B.ID AND MATERIALID=$P{masterid}
```

### `WEB-INF/jsp/material/form/material/material/materialmaterialunitofmeasuregroupitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/material/form/material/material/materialmaterialunitofmeasuregroupitem_L.jrxml`

### `WEB-INF/jsp/material/form/material/material/materialmaterialunitofmeasureitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.materialID  FROM  materialmaterialunitofmeasureitem A , unitofmeasureunitofmeasure B WHERE  A.UNITOFMEASUREID = B.ID AND MATERIALID=$P{masterid}
```

### `WEB-INF/jsp/material/form/material/material/materialmaterialunitofmeasureitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/material/form/material/material/materialmaterialunitofmeasureitem_L.jrxml`

### `WEB-INF/jsp/material/form/material/material/materialmaterialwarehouseitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.materialID  FROM  materialmaterialwarehouseitem A , warehousewarehouse B WHERE  A.WAREHOUSEID = B.ID AND MATERIALID=$P{masterid}
```

### `WEB-INF/jsp/material/form/material/material/materialmaterialwarehouseitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/material/form/material/material/materialmaterialwarehouseitem_L.jrxml`

### `WEB-INF/jsp/material/report/material/material/materialmaterialattachitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.MATERIALID  FROM  materialmaterialattachitem A  WHERE MATERIALID=$P{masterid}
```

### `WEB-INF/jsp/material/report/material/material/materialmaterialattachitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/material/report/material/material/materialmaterialattachitem_L.jrxml`

### `WEB-INF/jsp/material/report/material/material/materialmaterialpropertyitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.MATERIALID  FROM  materialmaterialpropertyitem A , propertyproperty B WHERE  A.PROPERTYID = B.ID AND MATERIALID=$P{masterid}
```

### `WEB-INF/jsp/material/report/material/material/materialmaterialpropertyitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/material/report/material/material/materialmaterialpropertyitem_L.jrxml`

### `WEB-INF/jsp/material/report/material/material/materialmaterialunitconvertitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.MATERIALID  FROM  materialmaterialunitconvertitem A , unitofmeasureunitofmeasure B WHERE  A.UNITOFMEASURE1ID = B.ID AND MATERIALID=$P{masterid}
```

### `WEB-INF/jsp/material/report/material/material/materialmaterialunitconvertitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/material/report/material/material/materialmaterialunitconvertitem_L.jrxml`

### `WEB-INF/jsp/material/report/material/material/materialmaterialunitofmeasuregroupitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.MATERIALID  FROM  materialmaterialunitofmeasuregroupitem A , unitofmeasuregroupunitofmeasuregroup B WHERE  A.UNITOFMEASUREGROUPID = B.ID AND MATERIALID=$P{masterid}
```

### `WEB-INF/jsp/material/report/material/material/materialmaterialunitofmeasuregroupitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/material/report/material/material/materialmaterialunitofmeasuregroupitem_L.jrxml`

### `WEB-INF/jsp/material/report/material/material/materialmaterialunitofmeasureitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.MATERIALID  FROM  materialmaterialunitofmeasureitem A , unitofmeasureunitofmeasure B WHERE  A.UNITOFMEASUREID = B.ID AND MATERIALID=$P{masterid}
```

### `WEB-INF/jsp/material/report/material/material/materialmaterialunitofmeasureitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/material/report/material/material/materialmaterialunitofmeasureitem_L.jrxml`

### `WEB-INF/jsp/material/report/material/material/materialmaterialwarehouseitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.MATERIALID  FROM  materialmaterialwarehouseitem A , warehousewarehouse B WHERE  A.WAREHOUSEID = B.ID AND MATERIALID=$P{masterid}
```

### `WEB-INF/jsp/material/report/material/material/materialmaterialwarehouseitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/material/report/material/material/materialmaterialwarehouseitem_L.jrxml`

