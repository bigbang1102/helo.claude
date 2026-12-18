# Roomtype — roomtype / roomtype

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | RoomtypeFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `roomtyperoomtype` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `roomtyperoomtype` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสประเภทพื้นที่ให้เช่า | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อประเภทพื้นที่ให้เช่า / Roomtype | labelTextL | Y |  |
| preventivegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| preventivegroupCode | String | varchar(64) | NO |  |  | กลุ่มบำรุงรักษา | text |  |  |
| preventivegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| problemgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| problemgroupCode | String | varchar(64) | NO |  |  | กลุ่มการซ่อม | text |  |  |
| problemgroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `SECURITYACCESSKEY` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE roomtyperoomtype_UIL(CODE
)

### ReceiveListReservation — `roomtyperoomtypereceivelistreservation` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน | eba_labelNumber2pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน | eba_labelNumber2pR |  |  |
| discountamount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเงินสด | eba_labelNumber2pR |  |  |
| netamount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินสุทธิ | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | ค่าใช้จ่าย | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| pricingmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| pricingmethodCode | String | varchar(64) | NO |  |  | วิธีการคำนวณ | labelText |  |  |
| pricingmethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ROOMTYPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ROOMTYPEID
,DETAILORDERNO
) · UNIQUE ROOMTYPE_UIL(ROOMTYPEID
,DETAILORDERNO
)

### ReceiveListContractItem — `roomtyperoomtypereceivelistcontractitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน | eba_labelNumber2pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน | eba_labelNumber2pR |  |  |
| discountamount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเงินสด | eba_labelNumber2pR |  |  |
| netamount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินสุทธิ | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | ค่าใช้จ่าย | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| pricingmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| pricingmethodCode | String | varchar(64) | NO |  |  | วิธีการคำนวณ | labelText |  |  |
| pricingmethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ROOMTYPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ROOMTYPEID
,DETAILORDERNO
) · UNIQUE ROOMTYPE_UIL(ROOMTYPEID
,DETAILORDERNO
)

### ReceiveListRentItem — `roomtyperoomtypereceivelistrentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน | eba_labelNumber2pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน | eba_labelNumber2pR |  |  |
| discountamount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเงินสด | eba_labelNumber2pR |  |  |
| netamount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินสุทธิ | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | ค่าใช้จ่าย | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| pricingmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| pricingmethodCode | String | varchar(64) | NO |  |  | วิธีการคำนวณ | labelText |  |  |
| pricingmethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ROOMTYPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ROOMTYPEID
,DETAILORDERNO
) · UNIQUE ROOMTYPE_UIL(ROOMTYPEID
,DETAILORDERNO
)

### ReceiveListServiceItem — `roomtyperoomtypereceivelistserviceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน | eba_labelNumber2pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน | eba_labelNumber2pR |  |  |
| discountamount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเงินสด | eba_labelNumber2pR |  |  |
| netamount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินสุทธิ | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | ค่าใช้จ่าย | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| pricingmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| pricingmethodCode | String | varchar(64) | NO |  |  | วิธีการคำนวณ | labelText |  |  |
| pricingmethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ROOMTYPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ROOMTYPEID
,DETAILORDERNO
) · UNIQUE ROOMTYPE_UIL(ROOMTYPEID
,DETAILORDERNO
)

### ReceiveListUtilityItem — `roomtyperoomtypereceivelistutilityitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| receivetype | String | varchar(64) | NO |  |  | รูปแบบการเก็บเงิน | select |  | opt: receivetype |
| receiverate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราการเก็บเงิน | eba_labelNumber2pR |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | ค่าใช้จ่าย | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| receivebaseID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivebaseCode | String | varchar(64) | NO |  |  | ฐานการเก็บเงิน | labelText |  |  |
| receivebaseName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ROOMTYPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ROOMTYPEID
,DETAILORDERNO
) · UNIQUE ROOMTYPE_UIL(ROOMTYPEID
,DETAILORDERNO
)

### ReceiveListOtherItem — `roomtyperoomtypereceivelistotheritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| unit | Double | decimal(21,5) | NO | 0.00000 |  | จำนวน | eba_labelNumber2pR |  |  |
| price | Double | decimal(21,5) | NO | 0.00000 |  | ราคา | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน | eba_labelNumber2pR |  |  |
| vat_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีมูลค่าเพิ่ม | eba_labelNumber2pR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม | eba_labelNumber2pR |  |  |
| net_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินสุทธิ | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | ค่าใช้จ่าย | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ROOMTYPEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ROOMTYPEID
,DETAILORDERNO
) · UNIQUE ROOMTYPE_UIL(ROOMTYPEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function RoomtypeReceiveListReservationRoomtypeReceiveListReservationamount(){_setValue_From_Field('amount', (_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0));}

function RoomtypeReceiveListReservationRoomtypeReceiveListReservationnetamount(){_setValue_From_Field('netamount', ((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0))-(_getValue_From_Field('discountamount')*1.0));}

function RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemamount(){_setValue_From_Field('amount', (_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0));}

function RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemnetamount(){_setValue_From_Field('netamount', ((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0))-(_getValue_From_Field('discountamount')*1.0));}

function RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemamount(){_setValue_From_Field('amount', (_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0));}

function RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemnetamount(){_setValue_From_Field('netamount', ((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0))-(_getValue_From_Field('discountamount')*1.0));}

function RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemamount(){_setValue_From_Field('amount', (_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0));}

function RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemnetamount(){_setValue_From_Field('netamount', ((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price')*1.0))-(_getValue_From_Field('discountamount')*1.0));}

function RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemamount(){_setValue_From_Field('amount', (_getValue_From_Field('unit')*1.0)*(_getValue_From_Field('price')*1.0));}

function RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemvat_amount(){_setValue_From_Field('vat_amount', (((_getValue_From_Field('unit')*1.0)*(_getValue_From_Field('price')*1.0))*1.0)*(_getValue_From_Field('vat_rate')*1.0)*0.01);}

function RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemnet_amount(){_setValue_From_Field('net_amount', (((_getValue_From_Field('unit')*1.0)*(_getValue_From_Field('price')*1.0))*1.0)+(((((_getValue_From_Field('unit')*1.0)*(_getValue_From_Field('price')*1.0))*1.0)*(_getValue_From_Field('vat_rate')*1.0)*0.01)*1.0));}

function recal(field) {if(field=='all'){try {RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemamount(); }catch(Exception){}try {RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemnetamount(); }catch(Exception){}try {RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemamount(); }catch(Exception){}try {RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemnetamount(); }catch(Exception){}try {RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemvat_amount(); }catch(Exception){}try {RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemnet_amount(); }catch(Exception){}try {RoomtypeReceiveListReservationRoomtypeReceiveListReservationamount(); }catch(Exception){}try {RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemamount(); }catch(Exception){}try {RoomtypeReceiveListReservationRoomtypeReceiveListReservationnetamount(); }catch(Exception){}try {RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemamount(); }catch(Exception){}try {RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemnetamount(); }catch(Exception){}}if(field == 'DeleteItemFormReceiveListRentItem.price'){RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemamount();RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemnetamount();}if(field == 'DeleteItemFormReceiveListOtherItem.vat_rate'){RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemvat_amount();RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemnet_amount();}if(field == 'DeleteItemFormReceiveListReservation.price'){RoomtypeReceiveListReservationRoomtypeReceiveListReservationamount();RoomtypeReceiveListReservationRoomtypeReceiveListReservationnetamount();}if(field == 'DeleteItemFormReceiveListOtherItem.price'){RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemamount();RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemvat_amount();RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemnet_amount();}if(field == 'DeleteItemFormReceiveListServiceItem.discountamount'){RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemnetamount();}if(field == 'DeleteItemFormReceiveListReservation.quantity'){RoomtypeReceiveListReservationRoomtypeReceiveListReservationamount();RoomtypeReceiveListReservationRoomtypeReceiveListReservationnetamount();}if(field == 'DeleteItemFormReceiveListRentItem.discountamount'){RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemnetamount();}if(field == 'DeleteItemFormReceiveListContractItem.discountamount'){RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemnetamount();}if(field == 'DeleteItemFormReceiveListContractItem.quantity'){RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemamount();RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemnetamount();}if(field == 'DeleteItemFormReceiveListReservation.discountamount'){RoomtypeReceiveListReservationRoomtypeReceiveListReservationnetamount();}if(field == 'DeleteItemFormReceiveListServiceItem.quantity'){RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemamount();RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemnetamount();}if(field == 'DeleteItemFormReceiveListRentItem.quantity'){RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemamount();RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemnetamount();}if(field == 'DeleteItemFormReceiveListContractItem.price'){RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemamount();RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemnetamount();}if(field == 'DeleteItemFormReceiveListServiceItem.price'){RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemamount();RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemnetamount();}if(field == 'DeleteItemFormReceiveListOtherItem.unit'){RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemamount();RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemvat_amount();RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemnet_amount();} 
 
 try { flushAllField('DeleteItemFormReceiveListServiceItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormReceiveListOtherItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormReceiveListContractItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormReceiveListRentItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormReceiveListReservation'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormReceiveListServiceItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormReceiveListOtherItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormReceiveListContractItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormReceiveListRentItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormReceiveListReservation'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function recal(field) {if(field=='all'){try {RoomtypeReceiveListReservationRoomtypeReceiveListReservationamount(); }catch(Exception){}try {RoomtypeReceiveListReservationRoomtypeReceiveListReservationnetamount(); }catch(Exception){}}if(field == 'updateMaster.price'){RoomtypeReceiveListReservationRoomtypeReceiveListReservationamount();RoomtypeReceiveListReservationRoomtypeReceiveListReservationnetamount();}if(field == 'updateMaster.quantity'){RoomtypeReceiveListReservationRoomtypeReceiveListReservationamount();RoomtypeReceiveListReservationRoomtypeReceiveListReservationnetamount();}if(field == 'updateMaster.discountamount'){RoomtypeReceiveListReservationRoomtypeReceiveListReservationnetamount();} 
 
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

function recal(field) {if(field=='all'){try {RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemnetamount(); }catch(Exception){}try {RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemamount(); }catch(Exception){}}if(field == 'updateMaster.price'){RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemamount();RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemnetamount();}if(field == 'updateMaster.quantity'){RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemamount();RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemnetamount();}if(field == 'updateMaster.discountamount'){RoomtypeReceiveListContractItemRoomtypeReceiveListContractItemnetamount();} 
 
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

function recal(field) {if(field=='all'){try {RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemamount(); }catch(Exception){}try {RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemnetamount(); }catch(Exception){}}if(field == 'updateMaster.price'){RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemamount();RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemnetamount();}if(field == 'updateMaster.quantity'){RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemamount();RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemnetamount();}if(field == 'updateMaster.discountamount'){RoomtypeReceiveListRentItemRoomtypeReceiveListRentItemnetamount();} 
 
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

function recal(field) {if(field=='all'){try {RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemamount(); }catch(Exception){}try {RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemnetamount(); }catch(Exception){}}if(field == 'updateMaster.price'){RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemamount();RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemnetamount();}if(field == 'updateMaster.quantity'){RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemamount();RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemnetamount();}if(field == 'updateMaster.discountamount'){RoomtypeReceiveListServiceItemRoomtypeReceiveListServiceItemnetamount();} 
 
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

function recal(field) {if(field=='all'){try {RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemnet_amount(); }catch(Exception){}try {RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemvat_amount(); }catch(Exception){}try {RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemamount(); }catch(Exception){}}if(field == 'updateMaster.vat_rate'){RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemvat_amount();RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemnet_amount();}if(field == 'updateMaster.price'){RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemamount();RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemvat_amount();RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemnet_amount();}if(field == 'updateMaster.unit'){RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemamount();RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemvat_amount();RoomtypeReceiveListOtherItemRoomtypeReceiveListOtherItemnet_amount();} 
 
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

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Roomtype
  standard
    states
    task-list
  business-document name=Roomtype type=Roomtype version=1
    states
    validation enable=true end-date=unbound start-date=10/04/2014 suspend=false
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
```

