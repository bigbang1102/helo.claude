# mapping NAPP_FI_P_autoCreate_RV_by_AR

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/NAPP_FI_P_autoCreate_RV_by_AR.xml`

- จาก `-` → `Rv`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Rv`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"RV"` |  |  |
| txDate | `$M.{"txDate"}` |  |  |
| refDocNo | `$M.{"refDocNo"}==null?"":$M.{"refDocNo"}` |  |  |
| refDocDate | `$M.getDate("refDocDate")` |  |  |
| remark | `$M.{"remark"}==null?"":$M.{"remark"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| parent_refdoctype | `$M.{"flow_refdoctype"}` |  |  |
| parent_refdocno | `$M.{"flow_refdocno"}` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| role_destination | `"autoaction"` |  |  |
| credit_term | `$M.{"credit_term"}` |  |  |
| duedate | `$M.{"duedate"}` |  |  |
| vat_type | `$M.{"vat_type"}` |  |  |
| post_remark | `$M.{"post_remark"}==null?"":$M.{"post_remark"}` |  |  |
| init_type |  | `Y` |  |
| external_refdoctype | `$M.{"external_refdoctype"}==null?"":$M.{"external_refdoctype"}` |  |  |
| external_refdocno | `$M.{"external_refdocno"}==null?"":$M.{"external_refdocno"}` |  |  |
| stx_type | `"businesspartner"` |  |  |
| deposit_before_vat |  | `0` |  |
| deposit_vat |  | `0` |  |
| deposit_after_vat |  | `0` |  |
| pay_amount | `$M.{"prepaid_amount"}` |  |  |
| positive_adjust |  | `0` |  |
| negative_adjust |  | `0` |  |
| positive_adjust_from_exchangerate |  | `0` |  |
| negative_adjust_from_exchangerate |  | `0` |  |
| positive_adjust_from_other |  | `0` |  |
| negative_adjust_from_other |  | `0` |  |
| branchCode | `$M.{"branchCode"}==null?"":$M.{"branchCode"}` |  |  |
| movementtypeCode | `"RV-22"` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| payer_businesspartnerCode | `$M.{"payer_businesspartnerCode"}` |  |  |
| document_categoryCode | `"DT-RV-22"` |  |  |

- **ตารางลูก `BillingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SubLedgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| medium_amount | `$M.{"netamount_after_vat"}` |  |  |
| status |  | `1` |  |
| receivemethodCode | `$VG.getProperty("SO_VENDOR_SELL_RECEIVEMETHOD")` |  |  |
| payeeCode | `$M.{"payer_businesspartnerCode"}` |  |  |
| itemcategoryCode | `"IC_020"` |  |  |

- **ตารางลูก `GLAccountItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SpecialLedgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReferenceTaxInvoiceItem`** ← แถวต้นทาง = `$M.getProperty("invoiceItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| taxinvoice_txno | `$ITEM.{"taxinvoice_txno"}` |  |  |
| taxinvoice_txdate | `$ITEM.{"taxinvoice_txdate"}==null?"":$ITEM.{"taxinvoice_txdate"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}==null?0:$ITEM.{"netamount_after_vat"}` |  |  |
| unpaid_amount | `$ITEM.{"netamount_after_vat"}==null?0:$ITEM.{"netamount_after_vat"}-$ITEM.{"pay_amount"}` |  |  |
| pay_amount |  | `0` |  |
| pay_status | `$ITEM.{"pay_status"}==null?"":$ITEM.{"pay_status"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| parent_refdoctype | `$ITEM.{"flow_refdoctype"}==null?"":$ITEM.{"flow_refdoctype"}` |  |  |
| parent_refdocno | `$ITEM.{"flow_refdocno"}==null?"":$ITEM.{"flow_refdocno"}` |  |  |
| taxinvoice_vendorCode | `$ITEM.{"taxinvoice_vendorCode"}==null?"":$ITEM.{"taxinvoice_vendorCode"}` |  |  |
| customerCode | `$ITEM.{"customerCode"}==null?"":$ITEM.{"customerCode"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategoryCode"}==null?"":$ITEM.{"itemcategoryCode"}` |  |  |

- **ตารางลูก `WitholdingTaxItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PrepaidItem`** ← แถวต้นทาง = `$M.getProperty("PrepaidItem")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| flow_refdoctype | `$ITEM.{"flow_refdoctype"}` |  |  |
| flow_refdocno | `$ITEM.{"flow_refdocno"}` |  |  |
| refdetailorderno | `$ITEM.{"refdetailorderno"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}==null?0:$ITEM.{"netamount_before_vat"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}==null?0:$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}==null?0:$ITEM.{"netamount_after_vat"}` |  |  |
| settlement_amount | `$ITEM.{"settlement_amount"}==null?0:$ITEM.{"settlement_amount"}` |  |  |
| settlement_status | `$ITEM.{"settlement_status"}==null?"":$ITEM.{"settlement_status"}` |  |  |
| remark | `$ITEM.{"remark"}==null?"":$ITEM.{"remark"}` |  |  |
| vat_rate | `$ITEM.{"vat_rate"}` |  |  |
| remain_amount | `$ITEM.{"remain_amount"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategoryCode"}` |  |  |

- **ตารางลูก `ClearingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CLRItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepositItem`** ← แถวต้นทาง = `$M.getProperty("depositItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| flow_refdoctype | `$ITEM.{"flow_refdoctype"}==null?"":$ITEM.{"flow_refdoctype"}` |  |  |
| flow_refdocno | `$ITEM.{"flow_refdocno"}==null?"":$ITEM.{"flow_refdocno"}` |  |  |
| taxinvoice_txno | `$ITEM.{"taxinvoice_txno"}` |  |  |
| taxinvoice_txdate | `$ITEM.{"taxinvoice_txdate"}==null?"":$ITEM.{"taxinvoice_txdate"}` |  |  |
| refdetailorderno | `$ITEM.{"refdetailorderno"}==null?0:$ITEM.{"refdetailorderno"}` |  |  |
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}==null?0:$ITEM.{"netamount_before_vat"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}==null?0:$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}==null?0:$ITEM.{"netamount_after_vat"}` |  |  |
| settlement_amount | `$ITEM.{"settlement_amount"}==null?0:$ITEM.{"settlement_amount"}` |  |  |
| settlement_status | `$ITEM.{"settlement_status"}==null?"":$ITEM.{"settlement_status"}` |  |  |
| remark | `$ITEM.{"remark"}==null?"":$ITEM.{"remark"}` |  |  |
| vat_rate | `$ITEM.{"vat_rate"}==null?0:$ITEM.{"vat_rate"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}==null?"":$ITEM.{"materialCode"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategoryCode"}==null?"":$ITEM.{"itemcategoryCode"}` |  |  |

- **ตารางลูก `CostCenterGLItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$M.getProperty("MaterialItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| netamount_before_vat | `$ITEM.getDouble("netamount_before_vat")` |  |  |
| vat_value | `$ITEM.getString("vat_value")==null?"":$ITEM.getString("vat_value")` |  |  |
| vat_amount | `$ITEM.getDouble("vat_amount")` |  |  |
| netamount_after_vat | `$ITEM.getDouble("netamount_after_vat")` |  |  |
| status |  | `1` |  |
| unpaid_amount | `$ITEM.getDouble("netamount_after_vat")` |  |  |
| pay_amount | `$M.{"role_destination"}.equals("autoaction")?($ITEM.getDouble("netamount_after_vat")):$M.{"prepaid_amount"}` |  |  |
| flow_refdoctype | `$M.{"txType"}` |  |  |
| flow_refdocno | `$M.{"txNo"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"detailOrderNo"}` |  |  |
| vat_type | `$M.{"vat_type"}` |  |  |
| vat_businesspartner_name | `$M.{"vat_businesspartner_name"}==null?"":$M.{"vat_businesspartner_name"}` |  |  |
| vat_businesspartner_taxid | `$M.{"vat_businesspartner_taxid"}==null?"":$M.{"vat_businesspartner_taxid"}` |  |  |
| vat_businesspartner_vatbranch | `$M.{"vat_businesspartner_vatbranch"}==null?"":$M.{"vat_businesspartner_vatbranch"}` |  |  |
| vat_businesspartner_address | `$M.{"vat_businesspartner_address"}==null?"":$M.{"vat_businesspartner_address"}` |  |  |
| vat_businesspartner_city | `$M.{"vat_businesspartner_city"}==null?"":$M.{"vat_businesspartner_city"}` |  |  |
| vat_businesspartner_zipcode | `$M.{"vat_businesspartner_zipcode"}==null?"":$M.{"vat_businesspartner_zipcode"}` |  |  |
| vat_businesspartner_country | `$M.{"vat_businesspartner_country"}==null?"":$M.{"vat_businesspartner_country"}` |  |  |
| vat_businesspartner_tel | `$M.{"vat_businesspartner_tel"}==null?"":$M.{"vat_businesspartner_tel"}` |  |  |
| is_vat | `($M.getString("movementtypeCode").equals("AR-15")\|\|$M.getString("movementtypeCode").equals("AR-22"))?"D":(QUERYDATA("SELECT txno from salestaxinvoicesalestaxinvoice where flow_refdocno='"+$M.getString("flow_refdocno")+"'","").size()>0 \|\| $M.getInt("vat_type")==0 \|\| $M.getString("movementtypeCode").equals("AR-34")?"Y":"N")` |  |  |
| quantity | `($M.getString("movementtypeCode").equals("AR-35") \|\| $M.getString("movementtypeCode").equals("AR-35-1"))?(((Model)QUERYDATA("select b.quantity as quantity from saleordersaleorder a inner join saleordersaleordermaterialitem b on a.id=b.saleorderid where a.txno='"+$M.getProperty("flow_refdocno")+"' and b.detailorderno="+$ITEM.getProperty("flow_refdetailorderno"),"").get(0)).getDouble("quantity")!=null?((Model)QUERYDATA("select b.quantity as quantity from saleordersaleorder a inner join saleordersaleordermaterialitem b on a.id=b.saleorderid where a.txno='"+$M.getProperty("flow_refdocno")+"' and b.detailorderno="+$ITEM.getProperty("flow_refdetailorderno"),"").get(0)).getDouble("quantity"):($ITEM.{"quantity"}==null?1:$ITEM.{"quantity"})):($ITEM.{"quantity"}==null?1:$ITEM.{"quantity"})` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategoryCode"}` |  |  |
| businesspartnerCode | `$M.{"businesspartnerCode"}==null?"":$M.{"businesspartnerCode"}` |  |  |
| outletCode | `$M.{"outletCode"}==null?"":$M.{"outletCode"}` |  |  |
| vat_businesspartnerCode | `$M.{"vat_businesspartnerCode"}==null?"":$M.{"vat_businesspartnerCode"}` |  |  |

- **ตารางลูก `ProfitCenterGLItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CreditNoteItem`** (คัดลอกทั้งตาราง)

## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| post_remark | (ชื่อเดียวกัน) |  | Y |  |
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
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| payer_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**MaterialItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**InvoiceItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**CreditNoteItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flow_refdocno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**PaymentItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| receivemethodID | (ชื่อเดียวกัน) |  | Y | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  | Y | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  | Y | reference=receivemethodreceivemethod referenceName=receivemethod |
| cheque_booknoID | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| cheque_booknoCode | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| cheque_booknoName | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**WitholdingTaxItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtax_vendorID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_customerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_customerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_customerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxtypeID | (ชื่อเดียวกัน) |  | Y | reference=taxtypetaxtype referenceName=taxtype |
| taxtypeCode | (ชื่อเดียวกัน) |  | Y | reference=taxtypetaxtype referenceName=taxtype |
| taxtypeName | (ชื่อเดียวกัน) |  | Y | reference=taxtypetaxtype referenceName=taxtype |
| witholdingtaxID | (ชื่อเดียวกัน) |  | Y | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  | Y | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  | Y | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| witholdingtax_departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| witholdingtax_departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| witholdingtax_departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**DepositItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**ReferenceTaxInvoiceItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**PrepaidItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**ClearingItem** — refMasterField=RVID


**CLRItem** — refMasterField=RVID


**BillingItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**AttachItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**GLAccountItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |

**SubLedgerItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**SpecialLedgerItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| specialledgerID | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
| specialledgerCode | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
| specialledgerName | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |

**ProfitCenterGLItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| profitcenterviewID | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewName | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterhierarchy1ID | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Code | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Name | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterID | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterName | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |

**CostCenterGLItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| costcenterviewID | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterviewCode | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterviewName | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterhierarchy1ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy1Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy1Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
