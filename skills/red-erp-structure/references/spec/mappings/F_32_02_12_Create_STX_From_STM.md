# mapping F_32_02_12_Create_STX_From_STM

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_32_02_12_Create_STX_From_STM.xml`

- จาก `-` → `Salestaxinvoice`
- description: F_32_02_12_Create_STX_From_STM

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Salestaxinvoice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"STX"` |  |  |
| txDate | `$M.{"txDate"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| parent_refdoctype | `$M.{"flow_refdoctype"}` |  |  |
| parent_refdocno | `$M.{"flow_refdocno"}` |  |  |
| init_type |  | `Y` |  |
| vat_businesspartner_name | `$M.{"vat_businesspartner_name"}` |  |  |
| vat_businesspartner_taxid | `$M.{"vat_businesspartner_taxid"}` |  |  |
| vat_businesspartner_address | `$M.{"vat_businesspartner_address "}` |  |  |
| vat_businesspartner_city | `$M.{"vat_businesspartner_city"}` |  |  |
| vat_businesspartner_zipcode | `$M.{"vat_businesspartner_zipcode"}` |  |  |
| vat_businesspartner_country | `$M.{"vat_businesspartner_country"}` |  |  |
| vat_businesspartner_tel | `$M.{"vat_businesspartner_tel"}` |  |  |
| taxinvoice_txdate | `$M.{"txDate"}` |  |  |
| vat_type | `$M.{"vat_type"}` |  |  |
| outletCode | `$M.{"outletCode"}==null?"":$M.{"outletCode"}` |  |  |
| branchCode | `$M.{"branchCode"}` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "STX" , $M.{"movementtypeCode"})` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| taxinvoice_vendorCode | `$VC.getString("COMPANY_CODE")` |  |  |
| taxinvoice_customerCode | `$M.{"vat_businesspartnerCode"}` |  |  |

- **ตารางลูก `BillingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepositItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `QUERYDATA("(select b.materialcode, 1 as quantity, '' as order_unitcode, b.netamount_before_vat as price_per_unit , b.netamount_before_vat as amount, 0 as discount_amount, b.netamount_before_vat, b.vat_amount , b.netamount_after_vat, b.itemcategorycode, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno from settlementsettlement a left join settlementsettlementaritem b on a.id=b.settlementid where a.txno='"+$M.getProperty("txNo")+"' and b.flow_refdoctype='AR7' order by b.detailorderno) union (select b.materialcode, b.quantity, b.order_unitcode, b.price_per_unit , b.amount, b.discount_amount, b.netamount_before_vat, b.vat_amount , b.netamount_after_vat, b.itemcategorycode, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno from settlementsettlement a left join settlementsettlementarnewinvoiceitem b on a.id=b.settlementid where a.txno='"+$M.getProperty("txNo")+"' and b.flow_refdoctype in ('AR3','AR4') order by b.detailorderno)","")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.{"quantity"}==null?0:$ITEM.{"quantity"}` |  |  |
| price_per_unit | `$ITEM.{"price_per_unit"}==null?0:$ITEM.{"price_per_unit"}` |  |  |
| amount | `$ITEM.{"amount"}==null?$ITEM.{"netamount_before_vat"}:$ITEM.{"amount"}` |  |  |
| discount_amount | `$ITEM.{"discount_amount"}==null?0:$ITEM.{"discount_amount"}` |  |  |
| extra_discount_amount |  | `0` |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| pay_amount | `$ITEM.{"pay_amount"}` |  |  |
| pay_status |  | `0` |  |
| settlement_amount |  | `0` |  |
| settlement_status |  | `1` |  |
| cn_amount |  | `0` |  |
| cn_status |  | `1` |  |
| dn_amount |  | `0` |  |
| billing_amount |  | `0` |  |
| billing_status |  | `1` |  |
| tax_netamount_before_vat | `red.kernel.util.MyMath.divide($ITEM.getDouble("pay_amount"),(1+((red.kernel.util.MyMath.divide(($ITEM.getDouble("vat_amount")*100),$ITEM.getDouble("netamount_before_vat")))/100)))` |  |  |
| tax_vat_amount | `$ITEM.getDouble("pay_amount")-red.kernel.util.MyMath.divide($ITEM.getDouble("pay_amount"),(1+(red.kernel.util.MyMath.divide(($ITEM.getDouble("vat_amount")*100),$ITEM.getDouble("netamount_before_vat"))/100)))` |  |  |
| tax_netamount_after_vat | `$ITEM.{"pay_amount"}==0?null:$ITEM.{"pay_amount"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"detailOrderNo"}` |  |  |
| vat_rate | `$ITEM.getDouble("netamount_before_vat")!=0?($ITEM.getDouble("vat_amount")*100)/$ITEM.getDouble("netamount_before_vat"):0` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| order_unitCode | `$ITEM.{"order_unitCode"}==null?"":$ITEM.{"order_unitCode"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategoryCode"}==null?"":$ITEM.{"itemcategoryCode"}` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`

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

**MaterialItem** — refMasterField=SALESTAXINVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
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
