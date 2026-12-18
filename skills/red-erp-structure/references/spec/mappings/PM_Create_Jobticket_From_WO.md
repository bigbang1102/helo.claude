# mapping PM_Create_Jobticket_From_WO

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/PM_Create_Jobticket_From_WO.xml`

- จาก `-` → `Jobticket`
- description: PM_Create_Jobticket_From_WO

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Jobticket`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `($M.{"assetsCode"}.equals("")?"JT":"JTA")` |  |  |
| remark | `$M.{"remark"}` |  |  |
| caller | `$M.{"caller"}` |  |  |
| callback | `$M.{"callback"}` |  |  |
| calldate | `$M.{"calldate"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdocdate | `$M.{"txDate"}` |  |  |
| priority_work | `$M.{"priority_work"}` |  |  |
| problemlist_remark | `$M.{"problemlist_remark"}` |  |  |
| problemlistCode | `$M.{"problemlistCode"}` |  |  |
| problemlistName | `$M.{"problemlistName"}` |  |  |
| unitCode | `$M.{"unitCode"}` |  |  |
| unitName | `$M.{"unitName"}` |  |  |
| businesspartnerCode | `$M.{"businesspartnerCode"}` |  |  |
| businesspartnerName | `$M.{"businesspartnerName"}` |  |  |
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
| unitID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| unitCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| unitName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| employee_repairorderID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_repairorderCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_repairorderName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_repairID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_repairCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employee_repairName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| ex_employee_repairID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| ex_employee_repairCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| ex_employee_repairName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| assetsID | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsCode | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |
| assetsName | (ชื่อเดียวกัน) |  |  | reference=assetsassets referenceName=assets |

**MaterialItem** — refMasterField=JOBTICKETID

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
