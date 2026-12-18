# mapping F_65_08_Update_AdjustVat_STX

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_65_08_Update_AdjustVat_STX.xml`

- จาก `-` → `Salestaxinvoice`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Salestaxinvoice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| vat_base_amount_exclude | `red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getDouble("vat_base_amount_exclude")` |  |  |
| vat_base_amount_include | `red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getDouble("vat_base_amount_include")` |  |  |

- **ตารางลูก `BillingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepositItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `true` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| netamount_before_vat | `((red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getInt("detailorderno"))==$DESTITEM.getInt("detailOrderNo"))?(red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getDouble("netamount_before_vat")):($DESTITEM.{"netamount_before_vat"})` |  |  |
| vat_amount | `((red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getInt("detailorderno"))==$DESTITEM.getInt("detailOrderNo"))?(red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getDouble("vat_amount")):($DESTITEM.{"vat_amount"})` |  |  |
| netamount_after_vat | `((red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getInt("detailorderno"))==$DESTITEM.getInt("detailOrderNo"))?(red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getDouble("netamount_after_vat")):($DESTITEM.{"netamount_after_vat"})` |  |  |
| tax_netamount_before_vat | `((red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getInt("detailorderno"))==$DESTITEM.getInt("detailOrderNo"))?(red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getDouble("netamount_before_vat")):($DESTITEM.{"netamount_before_vat"})` |  |  |
| tax_vat_amount | `((red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getInt("detailorderno"))==$DESTITEM.getInt("detailOrderNo"))?(red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getDouble("vat_amount")):($DESTITEM.{"vat_amount"})` |  |  |
| tax_netamount_after_vat | `((red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getInt("detailorderno"))==$DESTITEM.getInt("detailOrderNo"))?(red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getDouble("netamount_after_vat")):($DESTITEM.{"netamount_after_vat"})` |  |  |
| adjust_before_vat | `((red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getInt("detailorderno"))==$DESTITEM.getInt("detailOrderNo"))?(red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getDouble("adjust_before_vat")):($DESTITEM.{"adjust_before_vat"})` |  |  |
| adjust_vat | `((red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getInt("detailorderno"))==$DESTITEM.getInt("detailOrderNo"))?(red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getDouble("adjust_vat")):($DESTITEM.{"adjust_vat"})` |  |  |
| adjust_after_vat | `((red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getInt("detailorderno"))==$DESTITEM.getInt("detailOrderNo"))?(red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getDouble("adjust_after_vat")):($DESTITEM.{"adjust_after_vat"})` |  |  |
| vat_base | `$P.getInt("vat_type")==1?(((red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getInt("detailorderno"))==$DESTITEM.getInt("detailOrderNo"))?(red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getDouble("netamount_after_vat")):($DESTITEM.{"netamount_after_vat"})):(((red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getInt("detailorderno"))==$DESTITEM.getInt("detailOrderNo"))?(red.plugin.core.CoreFunction.CALCULATE_ADJUST_VAT($F, $P).getDouble("netamount_before_vat")):($DESTITEM.{"netamount_before_vat"}))` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txdate | (ชื่อเดียวกัน) |  | Y |  |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| vat_branchID | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchCode | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchName | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_customerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| posidID | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |
| posidCode | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |
| posidName | (ชื่อเดียวกัน) |  |  | reference=posterminalposterminal referenceName=posterminal |

**MaterialItem** — refMasterField=SALESTAXINVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| ref_materialID | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| ref_materialCode | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| ref_materialName | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| materialsubgroupID | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| materialsubgroupCode | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| materialsubgroupName | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |

**DepositItem** — refMasterField=SALESTAXINVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**BillingItem** — refMasterField=SALESTAXINVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
