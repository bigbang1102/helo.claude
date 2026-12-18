# mapping F_52_01_Create_AssetsGroup_By_Grassets

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_52_01_Create_AssetsGroup_By_Grassets.xml`

- จาก `-` → `Assetsgroup`
- data-from-expression: `red.plugin.core.AAFunction.createASGbyItem($F, $M.{"MaterialItem"}, "$Str(ASG-)$Date(yyyymmdd)$Str(-)$AUTOCOUNT(Assetsgroup,5)")`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Assetsgroup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| code | `$MITEM.getString("serialno")==null?"":$MITEM.getString("serialno")` |  |  |
| name | `$MITEM.getString("as_name")==null?"":("ASG-"+$MITEM.getString("as_name"))` |  |  |
| usagestatus | `"release"` |  |  |
| start_date | `$M.{"txDate"}` |  |  |
| startcal_date | `$M.{"txDate"}` |  |  |
| assets_qty | `$MITEM.getDouble("quantity")` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| ref_materialCode | `$MITEM.getString("materialCode")==null?"":$MITEM.getString("materialCode")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| ref_materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| ref_materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| ref_materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
