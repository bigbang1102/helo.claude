# สูตรคำนวณยอดในเอกสาร (หน้าจอ) — ราคา × จำนวน, ส่วนลด, VAT

ที่มา: `ui-js/myJSFunction.src.js` (สำเนาจาก 233 `red.war/WEB-INF/jsp/util/display/myJSFunction.src.js`) + ฟังก์ชันที่ generate ในการ์ดเอกสาร (หัวข้อ "สูตรคำนวณ / เงื่อนไขบนหน้าจอ") — อ่านจากโค้ดจริง 2026-12-18

## กลไก

1. ทุกช่องในหน้าจอมี `onblur="recal('<form>.<field>')"`
2. `recal(field)` ของแต่ละเอกสาร (generate ไว้ใน webinterface) เรียกฟังก์ชันสูตรของช่องที่ได้รับผล เช่น `PoMaterialItemPoMaterialItemnetamount_after_vat()`
3. ฟังก์ชันสูตรส่วนใหญ่เรียกฟังก์ชันกลาง `CALCULATE_STANDARD_FIELD_ITEM("MaterialItem", quantity, price_per_unit, discount_value, vat_value)` แล้วรวมยอดขึ้นหัวเอกสารด้วย `CALCULATE_SUM_MATERIALITEM_TO_HEADER_STANDARD()`
4. `recal('all')` = คำนวณใหม่ทุกแถว (เรียกหลังเพิ่ม/ลบ/แก้แถว)
5. ค่าที่คำนวณบนหน้าจอถูกบันทึกลง DB ตามนั้น — ฝั่ง server ไม่ได้คำนวณซ้ำทุกฟิลด์ (การลงบัญชี/สต็อกใช้ค่าที่บันทึกไว้ ดู `02-posting-and-backend.md`)

## ฟังก์ชันกลางตามชนิดเอกสาร

| ฟังก์ชัน | ใช้กับ |
|---|---|
| `CALCULATE_STANDARD_FIELD_ITEM` | รายการสินค้าทั่วไป (PR, PO, IB, SO, OB, QT ฯลฯ) — สูตรด้านล่าง |
| `CALCULATE_STANDARD_FIELD_ITEM2` | AP / AR (ตั้งหนี้) |
| `CALCULATE_STANDARD_FIELD_REFERENCEITEM` | AP / AR รายการอ้างอิง (ReferenceItem) |
| `CALCULATE_STANDARD_FIELD_ITEM_3` | PTX / STX (ใบกำกับภาษีซื้อ/ขาย) |
| `CALCULATE_STANDARD_FIELD_ITEM_PV`, `_PVPayment`, `_RVPayment` | ใบสำคัญจ่าย/รับ และรายการชำระ |
| `CALCULATE_STANDARD_FIELD_EXPENDITEM` | รายการค่าใช้จ่าย |
| `CALCULATE_ADJUST_VAT`, `_FI`, `_FI_REFERENCEITEM`, `_PTX` | ปรับเศษ VAT (adjust_before_vat / adjust_vat / adjust_after_vat) |
| `CALCULATE_STANDARD_EXTRA_DISCOUNT`, `_MM` | กระจายส่วนลดท้ายบิล (extra discount) ลงแต่ละแถว |
| `CALCULATE_SUM_MATERIALITEM_TO_HEADER_STANDARD` | รวมยอดแถวขึ้นหัวเอกสาร |
| `getRoundNumMAT(form,num,digit)`, `getCeilingNumMAT`, `getFloorNumMAT` | ปัดเศษ |

## สูตรต่อแถว — `CALCULATE_STANDARD_FIELD_ITEM`

ข้อมูลเข้า (ต่อแถว): `quantity`, `price_per_unit`, `discount_value` (ตัวเลข = บาท, ลงท้าย `%` = เปอร์เซ็นต์), `vat_value` (ตัวเลข = บาท, `7%` = อัตรา), `previous_discount_value_per_unit`, `adjust_before_vat`, `adjust_vat`, `adjust_after_vat`, `extra_discount_amount`, `redemption_base_price`, `vat_base`
ข้อมูลเข้า (หัว): `vat_type` (0 = ไม่มี VAT, 1 = ราคารวม VAT, 2 = ราคาแยก VAT), `extra_discount_value`, `init_type`, `movementtypeCode`, `txType`

```
amount                    = quantity × price_per_unit
discount_value_amount     = discount_value ถ้าเป็นบาท
                          = (% / 100) × quantity × price_per_unit ถ้าเป็น %
discount_value_per_unit   = discount_value_amount / quantity
    (ข้อยกเว้น: ส่วนลดเป็นบาท และ init_type='Y' หรือ movementtype OB-06-1/OB-07-1 → ใช้ discount_value_per_unit เดิมในแถว)
discount_amount           = discount_value_per_unit × quantity
previous_discount_amount  = previous_discount_value_per_unit × quantity
extra_discount_per_unit   = extra_discount_amount / quantity
    (ถ้าหัวเอกสาร extra_discount_value ว่างหรือ 0 → extra_discount_amount = 0)
ยอดหลังหักส่วนลด (X)      = amount − discount_amount − extra_discount_amount − previous_discount_amount
```

### vat_type = 2 (ราคาแยก VAT)

```
netamount_before_vat = X
vat_base             = X  (ถ้ามี redemption_base_price > 0 → X − redemption_base_price × quantity; OB5 ที่ vat_base=0 และไม่มี redemption → 0; ติดลบ → 0; อัตรา VAT = 0 → 0)
vat_amount           = vat_value (บาท)  หรือ  vat_base × อัตรา% / 100
netamount_after_vat  = netamount_before_vat + vat_amount
```

### vat_type = 1 (ราคารวม VAT)

```
netamount_after_vat  = X
vat_base             = X  (กฎ redemption/OB5/ติดลบ/อัตรา 0 เหมือนด้านบน)
vat_amount           = vat_value (บาท)  หรือ  vat_base × อัตรา / (100 + อัตรา)      ← ถอด VAT จากราคารวม
netamount_before_vat = netamount_after_vat − vat_amount
```

### vat_type = 0 (ไม่มี VAT)

```
netamount_before_vat = X ; vat_base = 0 ; vat_amount = 0 ; netamount_after_vat = X
```

### ทุกกรณี

- บวกค่าปรับเศษ: `netamount_before_vat += adjust_before_vat`, `vat_amount += adjust_vat`, `netamount_after_vat += adjust_after_vat`
- `netamount_before_extra_discount = netamount_before_vat + extra_discount_amount`
- ค่าที่เขียนกลับปัด **5 ตำแหน่ง** (`getRoundNumMAT(...,5)`); การเทียบ vat_base ใช้ 2 ตำแหน่ง
- เอกสาร WIP ไม่เขียน vat_base; PR ที่คู่ค้า `000-1`/`000-2` และ WIP ใช้ `vat_type` ระดับแถวแทนระดับหัว
- ยอดหัวเอกสาร = ผลรวมของแต่ละแถว (`CALCULATE_STANDARD_GETSUMVALUEITEM`)

## ระบบใหม่ควรทำอย่างไร (ความเห็น)

- ย้ายสูตรเหล่านี้ไปเป็น service ฝั่ง server (คำนวณซ้ำตอนบันทึก) — ระบบเดิมเชื่อค่าจากหน้าจอ ทำให้ข้อมูลผิดได้ถ้า JS ไม่ทำงาน
- เก็บ `vat_type` 0/1/2, ส่วนลด บาท/% และค่าปรับเศษ 3 ช่อง ไว้เหมือนเดิม เพื่อให้ผลตรงกับเอกสารเก่า
- ทดสอบเทียบผล: เปิดเอกสารเดิมใน DB (ตาราง `<doc><doc>materialitem`) แล้วคำนวณด้วยสูตรใหม่ให้ได้ค่าเท่ากันทุกแถว
