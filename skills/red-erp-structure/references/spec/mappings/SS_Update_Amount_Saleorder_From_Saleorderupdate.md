# mapping SS_Update_Amount_Saleorder_From_Saleorderupdate

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SS_Update_Amount_Saleorder_From_Saleorderupdate.xml`

- จาก `-` → `Saleorder`
- description: SS_Update_Saleorder_From_Saleorderupdate

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Saleorder`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| amount | `GETSUMVALUE($F.getModel("SaleorderFacade", $M.getProperty("flow_refdocno")).getProperty("MaterialItem") , "amount" )` |  |  |
| netamount_before_vat | `GETSUMVALUE($F.getModel("SaleorderFacade", $M.getProperty("flow_refdocno")).getProperty("MaterialItem") , "netamount_before_vat" )` |  |  |
| vat_amount | `GETSUMVALUE($F.getModel("SaleorderFacade", $M.getProperty("flow_refdocno")).getProperty("MaterialItem") , "vat_amount" )` |  |  |
| netamount_after_vat | `GETSUMVALUE($F.getModel("SaleorderFacade", $M.getProperty("flow_refdocno")).getProperty("MaterialItem") , "netamount_after_vat" )` |  |  |

- **ตารางลูก `MaterialItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| salemanID | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| salemanCode | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| salemanName | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| passvatID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| passvatCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| passvatName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| salegroupID | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupCode | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupName | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |

**MaterialItem** — refMasterField=SALEORDERID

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
