# mapping PM_Create_RepairAssets_From_WOA

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/PM_Create_RepairAssets_From_WOA.xml`

- จาก `-` → `Repairassets`
- description: PM_Create_RepairAssets_From_WOA

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Repairassets`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status |  | `new` |  |
| txType |  | `RepairAM` |  |
| remark | `$M.{"remark"}` |  |  |
| caller | `$M.{"caller"}` |  |  |
| callback | `$M.{"callback"}` |  |  |
| calldate | `$M.{"remark"}` |  |  |
| priority_work | `$M.{"calldate"}` |  |  |
| other_remark | `$M.{"other_remark"}` |  |  |
| problemlist_remark | `$M.{"priority_work"}` |  |  |
| workdate | `$M.{"workdate"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdocdate | `$M.{"txDate"}` |  |  |
| problemlistCode | `$M.{"problemlistCode"}` |  |  |
| problemlistName | `$M.{"problemlistName"}` |  |  |
| employeeCode | `$M.{"employeeCode"}` |  |  |
| employeeName | `$M.{"employeeName"}` |  |  |
| businesspartnerCode | `$M.{"businesspartnerCode"}` |  |  |
| businesspartnerName | `$M.{"businesspartnerName"}` |  |  |
| locationCode | `$M.{"locationCode"}` |  |  |
| locationName | `$M.{"locationName"}` |  |  |
| assetsCode | `$M.{"assetsCode"}` |  |  |
| assetsName | `$M.{"assetsName"}` |  |  |

- **ตารางลูก `MaterialItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| problemlistID | (ชื่อเดียวกัน) |  |  | reference=problemlistproblemlist referenceName=problemlist |
| problemlistCode | (ชื่อเดียวกัน) |  |  | reference=problemlistproblemlist referenceName=problemlist |
| problemlistName | (ชื่อเดียวกัน) |  |  | reference=problemlistproblemlist referenceName=problemlist |
| employee_repairorderID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_repairorderCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_repairorderName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| locationID | (ชื่อเดียวกัน) |  |  | reference=locationlocation referenceName=location |
| locationCode | (ชื่อเดียวกัน) |  |  | reference=locationlocation referenceName=location |
| locationName | (ชื่อเดียวกัน) |  |  | reference=locationlocation referenceName=location |
| assetsID | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsCode | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsName | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |

**MaterialItem** — refMasterField=REPAIRASSETSID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| warehouseID | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseCode | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
| warehouseName | (ชื่อเดียวกัน) |  |  | reference=warehousewarehouse referenceName=warehouse |
