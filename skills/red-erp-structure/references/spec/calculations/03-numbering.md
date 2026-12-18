# เลขที่เอกสาร (txNo) และรหัส/เลขลำดับ

อ่านจากโค้ดที่ถอดจาก 233 (2026-12-18): `red.kernel.dao.TransactionDAO2/3` (สร้างเอกสาร), `red.kernel.util.GenKey` (แปลรูปแบบ), `red.kernel.dao.BaseDAO` (แบบเก่า), `red.kernel.bean.genid.GenIDDAO` · ค่าตั้งค่าจริง: `config-data/SYSTEM.md` ตาราง `redsystemtxnopattern` (28 แถว) และ `redsystemtxnopatternmapvalue` (~1,100 แถว)

## ขั้นตอนตอนสร้างเอกสาร (`TransactionDAO2.create`)

1. อ่านรูปแบบจาก `redsystemtxnopattern WHERE BDNAME = <txType>` — ไม่มี → ใช้แถว `DEFAULT_TXNO_PATTERN`
2. เตรียมค่าแทน: `YYYY`, `YY`, `MM`, `DD` จาก **txDate (ปี ค.ศ.)**, `TYPE` = txType
3. ฟิลด์ใน `TXNOFIELDNAME` (คั่นด้วย `,`) → เอาค่าจากเอกสารมาใส่ชื่อเดียวกัน
4. ฟิลด์ใน `USEMAPVALUEFIELDNAME` → แปลงค่าผ่าน `redsystemtxnopatternmapvalue WHERE KEYNAME = <ค่าในเอกสาร> AND KEYTYPE = <ชื่อฟิลด์>` → ได้ `KEYVALUE` (ไม่พบ → แถว `DEFAULT_<ฟิลด์>_VALUE` เช่น movementtypeCode → `M00`, documentcategoryCode → `D00`)
5. `GenKey.generate(pattern, ค่า)` → ได้ txNo แล้วเซ็ตลงเอกสาร
6. id ของแถว: ถ้าตารางใช้ auto-increment ใช้ค่านั้น ไม่งั้นใช้ `syscounter` ของตาราง
7. ตอนแก้ไขเอกสาร: txNo ซ้ำในตารางเดียวกัน (ID อื่น) → error `Duplicated txNo`

## ไวยากรณ์รูปแบบ (`GenKey.parse`)

- `"ข้อความ"` = ตัวอักษรตรงตัว
- ข้อความนอกเครื่องหมาย = ชื่อตัวแปรที่จะถูกแทนค่า (เรียงแทนชื่อยาวก่อน — `YYYY` ก่อน `YY`)
- `[XXXXX,<รูปแบบคีย์>]` = เลขวิ่ง: จำนวน `X` = จำนวนหลัก (เติม 0 ข้างหน้า); `<รูปแบบคีย์>` ถูกแปลด้วยกติกาเดียวกันเพื่อได้ **running key** → ตาราง `runningnumber (RUNNINGKEY, LASTCOUNT)`: มีแถว → LASTCOUNT+1, ไม่มี → เริ่ม 1

ตัวอย่างจริง (DEFAULT_TXNO_PATTERN):

```
TYPE":"movementtypeCode"-"YYMM"-"[XXXXX,TYPE":"movementtypeCode"-"YYMM]
```

PO ที่ movementtype map เป็น `M01` วันที่ 2026-07-13 → running key `PO:M01-2607` → txNo `PO:M01-2607-00001` (ตรงกับข้อมูลใน `popo` บน UAT) — เลขวิ่ง **เริ่มใหม่ทุกเดือน ต่อประเภทเอกสาร+รหัสที่ map**

รูปแบบอื่นใน UAT เช่น `GL` = `movementtypeCode"-"YYMM"-"[XXXXXX,TYPE":"movementtypeCode"-"YYMM]` (6 หลัก ไม่มี prefix TYPE ในเลข), `OB5` ใส่ `"O"outletCode` (แยกเลขตามสาขา POS), `MT` = `TYPE"-"YYMM"-"[XXX,TYPE":"YYMM]` — ดูทั้ง 28 แถวใน `config-data/SYSTEM.md`

## รหัส master — `AUTOGENERATECODE(key, …)`

`key` เป็นรายการชิ้นส่วนคั่นด้วย `$` ต่อกันเป็นรหัส (`REDScriptCalculate.getAutoGenerateCode`):

| ชิ้นส่วน | ได้ |
|---|---|
| `Str(ABC)` | ข้อความ ABC |
| `Date(fmt)` | วันที่ปัจจุบันตามรูปแบบ |
| `Date2(fmt)` | วันที่ที่ส่งเข้ามา (เช่น txDate) ตามรูปแบบ |
| `M(field)` | ค่าฟิลด์ของเอกสาร |
| `AUTOCOUNT(code,digits)` | เลขวิ่งของ code เติม 0 ให้ครบ digits |
| `AUTONEWCOUNTBY(…)` | เลขวิ่งแยกตามค่าที่กำหนด |

สูตรที่ใช้จริงอยู่ในการ์ดเอกสาร (หัวข้อ config รุ่นย่อย / businessdocumentextend) — ค้นด้วยคำว่า `AUTOGENERATECODE`

## ข้อควรระวัง

- `GenKey.run` เป็น `synchronized` ระดับ JVM + SELECT แล้ว UPDATE (ไม่ใช้ `SELECT … FOR UPDATE`) — ถ้ามีหลาย server อาจได้เลขซ้ำ; ระบบใหม่ควรใช้ row lock / sequence
- error ระหว่างอ่าน/เขียน runningnumber → ได้เลข `0` แบบเงียบ (catch แล้วตั้ง newNumber = 0)
- ปีใช้ ค.ศ. (Calendar ของ JVM ตั้งเป็น Gregorian บน 233)

## รหัส/เลขอื่น

| กลไก | ตาราง | ใช้ที่ |
|---|---|---|
| `runningnumber` | RUNNINGKEY, LASTCOUNT | txNo ทุกเอกสาร (ด้านบน) |
| `syscounter` / `syscounterincrement` | ตัวนับ id ต่อตาราง | id ของแถวที่ไม่ได้ auto-increment |
| `AUTOGENERATECODE(key, …)` → `REDScriptCalculate.getAutoGenerateCode` | ตามที่สูตรกำหนด | รหัส master (ลูกค้า สินค้า ฯลฯ) จากสูตรใน businessdocumentextend |
| `AUTOINCREMENT(key)` → `getAutoIncrement` | | เลขลำดับทั่วไปในสูตร |
| `BaseDAO.getNewTxNo_Month/Year`, `getNewGLTxNo` | `syscounter` | แบบเก่า: `<prefix><YYMM>-<เลข>` |
| `GenIDDAO` | `genid` / `geniddetail` (GENKEY, FROMID, TOID, LASTID) | ช่วงเลขที่จองไว้ |
| `wfpredefinerunning` | | เลขวิ่งของ predefine action |
