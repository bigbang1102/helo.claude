# mapping SS_Insert_SalePricelist_From_SalePricelistUpdate

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SS_Insert_SalePricelist_From_SalePricelistUpdate.xml`

- จาก `-` → `Salepricelist`
- description: SS_Insert_SalePricelist_From_SalePricelistUpdate

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Salepricelist`

- **ตารางลูก `PricelistItem`** ← แถวต้นทาง = `GETDIFFLIST($M.{"SalePricelistUpdateItem"},$F.getModel("SalepricelistFacade",$M.getProperty("salepricelistCode")).getProperty("PricelistItem"),"materialCode,shiftCode","materialCode,shiftCode")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| price1 | `$ITEM.{"price1"}` |  |  |
| price2 | `$ITEM.{"price2"}` |  |  |
| price3 | `$ITEM.{"price3"}` |  |  |
| price4 | `$ITEM.{"price4"}` |  |  |
| pricing_method | `$ITEM.{"pricing_method"}` |  |  |
| salebase_quantity | `$ITEM.{"salebase_quantity"}` |  |  |
| increment_scale | `$ITEM.{"increment_scale"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| materialName | `$ITEM.{"materialName"}` |  |  |
| branchCode | `$ITEM.{"branchCode"}` |  |  |
| branchName | `$ITEM.{"branchName"}` |  |  |
| shiftCode | `$ITEM.{"shiftCode"}` |  |  |
| shiftName | `$ITEM.{"shiftName"}` |  |  |
| salebase_unitCode | `$ITEM.{"salebase_unitCode"}` |  |  |
| salebase_unitName | `$ITEM.{"salebase_unitName"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |

**PricelistItem** — refMasterField=SALEPRICELISTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| shiftID | (ชื่อเดียวกัน) |  |  | reference=shiftshift referenceName=shift |
| shiftCode | (ชื่อเดียวกัน) |  |  | reference=shiftshift referenceName=shift |
| shiftName | (ชื่อเดียวกัน) |  |  | reference=shiftshift referenceName=shift |
| salebase_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| salebase_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| salebase_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
