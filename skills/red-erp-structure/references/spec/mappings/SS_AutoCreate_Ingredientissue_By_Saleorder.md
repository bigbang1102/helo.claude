# mapping SS_AutoCreate_Ingredientissue_By_Saleorder

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SS_AutoCreate_Ingredientissue_By_Saleorder.xml`

- จาก `-` → `Ingredientissue`
- description: SS_AutoCreate_Ingredientissue_By_Saleorder

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Ingredientissue`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"Ingredientissue"` |  |  |
| txDate | `$M.getDate("txDate")` |  |  |
| flow_refdoctype | `$M.getProperty("txType")` |  |  |
| flow_refdocno | `$M.getProperty("txNo")` |  |  |
| flow_refdocdate | `$M.getDate("txDate")` |  |  |

- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `red.plugin.restaurant.restaurant.Restaurant.runBomResturant($M.getProperty("txNo"))`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `red.plugin.mm.stock.Stock.convertUnit($RESULT.getProperty("ingredientCode"),$RESULT.getProperty("orderunitCode"),$RESULT.getProperty("baseunitcode"), red.kernel.util.MyMath.round(($RESULT.getDouble("order_quantity")/$RESULT.getDouble("base_quantity"))*$RESULT.getDouble("use_quantity"),5))` |  |  |
| materialCode | `$RESULT.getProperty("ingredientCode")` |  |  |
| order_unitCode | `$RESULT.getProperty("baseunitcode")` |  |  |
| materialtypeCode | `$RESULT.getProperty("materialtypeCode")` |  |  |
| warehouseCode | `$RESULT.getProperty("warehouseCode")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**MaterialItem** — refMasterField=INGREDIENTISSUEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| materialtypeID | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeCode | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeName | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| warehouseID | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseCode | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseName | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
