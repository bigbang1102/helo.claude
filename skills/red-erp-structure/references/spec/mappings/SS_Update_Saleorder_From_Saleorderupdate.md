# mapping SS_Update_Saleorder_From_Saleorderupdate

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SS_Update_Saleorder_From_Saleorderupdate.xml`

- จาก `-` → `Saleorder`
- description: SS_Update_Saleorder_From_Saleorderupdate

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Saleorder`

- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$M.{"MaterialappendItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.getProperty("quantity")` |  |  |
| price_per_unit | `$F.getModel("MaterialFacade", $ITEM.getProperty("materialCode")).getProperty("standard_price")` |  |  |
| vat_rate | `($F.getModel("MaterialFacade", $ITEM.getProperty("materialCode")) !=null && !$F.getModel("MaterialFacade", $ITEM.getProperty("materialCode")).getProperty("vatCode").equals(""))?(($F.{"VatformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("vatformatItem[vatCode=" + $F.getModel("MaterialFacade", $ITEM.getProperty("materialCode")).getProperty("vatCode")+",businesspartnertypeCode="+$F.getModel("BusinesspartnerFacade", $M.getProperty("customerCode")).getProperty("businesspartnertypeCode")+"]")!=null)?($F.{"vatformatFacade","$nearydate$=effectivedate@"+red.kernel.util.MyDate.format($M.{"txDate"})}.getProperty("vatformatItem[vatCode=" + $F.getModel("MaterialFacade", $ITEM.getProperty("materialCode")).getProperty("vatCode")+",businesspartnertypeCode="+$F.getModel("BusinesspartnerFacade", $M.getProperty("customerCode")).getProperty("businesspartnertypeCode")+"]").getProperty("vatrate")):0):0` |  |  |
| status |  | `new_order` |  |
| flow_refdoctype | `$M.getProperty("txType")` |  |  |
| flow_refdocno | `$M.getProperty("txNo")` |  |  |
| flow_refdocdate | `$M.getProperty("txDate")` |  |  |
| materialCode | `$ITEM.getProperty("materialCode")` |  |  |
| order_unitCode | `$F.getModel("MaterialFacade", $ITEM.getProperty("materialCode")).getProperty("baseunitCode")` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `vatformatFacade`: `effectivedate`, `vatrate`, `vatCode`
- `VatformatFacade`: `effectivedate`, `vatformatItem[vatCode=" + $F.getModel("MaterialFacade", $ITEM.getProperty("materialCode")).getProperty("vatCode")+",businesspartnertypeCode="+$F.getModel("BusinesspartnerFacade", $M.getProperty("customerCode")).getProperty("businesspartnertypeCode")+"]`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| salemanID | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| salemanCode | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| salemanName | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| passvatID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| passvatCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| passvatName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**MaterialItem** — refMasterField=SALEORDERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| kitchenID | (ชื่อเดียวกัน) |  |  | reference=kitchenkitchen referenceName=kitchen |
| kitchenCode | (ชื่อเดียวกัน) |  |  | reference=kitchenkitchen referenceName=kitchen |
| kitchenName | (ชื่อเดียวกัน) |  |  | reference=kitchenkitchen referenceName=kitchen |
