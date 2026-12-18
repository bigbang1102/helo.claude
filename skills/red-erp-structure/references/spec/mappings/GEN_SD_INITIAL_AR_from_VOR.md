# mapping GEN_SD_INITIAL_AR_from_VOR

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_SD_INITIAL_AR_from_VOR.xml`

- จาก `-` → `Ar`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Ar`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| user_owner | `$CURRENTUSERNAME` |  |  |
| vat_type | `0` |  |  |
| exchange_rate |  | `1` |  |
| businesspartner_taxid | `$F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?"-":$F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("taxid")` |  |  |
| businesspartner_vatbranch | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"-":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("branchno")` |  |  |
| businesspartner_address | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"-":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("address")` |  |  |
| businesspartner_city | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("city")` |  |  |
| businesspartner_zipcode | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("zipcode")` |  |  |
| businesspartner_country | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("country")` |  |  |
| businesspartner_tel | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("phone")` |  |  |
| businesspartner_type | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("businesspartnertypeName")` |  |  |
| vat_businesspartner_name | `$M.{"businesspartnerName"}` |  |  |
| vat_businesspartner_taxid | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"-":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("taxid")` |  |  |
| vat_businesspartner_vatbranch | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"-":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("branchno")` |  |  |
| vat_businesspartner_address | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"-":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("address")` |  |  |
| vat_businesspartner_city | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("city")` |  |  |
| vat_businesspartner_zipcode | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("zipcode")` |  |  |
| vat_businesspartner_country | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("country")` |  |  |
| vat_businesspartner_tel | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("phone")` |  |  |
| is_vat | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("is_vatregistration")` |  |  |
| branchCode | `$M.{"init_type"}.equals("Y")?$M.getProperty("branchCode"):$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode")` |  |  |
| branchName | `$M.{"init_type"}.equals("Y")?$M.getProperty("branchName"):$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName")` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| currencyCode | `$VG.getString("STANDARD_CURRENCY")` |  |  |
| businessplaceCode | `$M.{"init_type"}.equals("Y")?$P.getProperty("businessplaceCode"):($F.{"BranchFacade","code="+($F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode"))}==null?"":$F.{"BranchFacade","code="+($F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode"))}.getProperty("businessplaceCode"))` |  |  |

- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BillingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SubLedgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReturnPaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GLAccountItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SpecialLedgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReferenceTaxInvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `WitholdingTaxItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReferenceItem`** ← จาก `MaterialItem` ; แถวต้นทาง = `$M.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `COMPARECONDITION("$DESTITEM.detailorderno=$ITEM.detailorderno")` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity |  | `1` |  |
| netamount_before_vat | `(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("2"))?($ITEM.getDouble("amount")):($ITEM.getDouble("amount")-(($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")))/(100+red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate"))))` |  |  |
| vat_value | `red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")+"%"` |  |  |
| vat_amount | `($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("0")?0:(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("2")?($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")*0.01)):(($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")))/(100+red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate"))))` |  |  |
| netamount_after_vat | `(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("1"))?$ITEM.getDouble("amount"):($ITEM.getDouble("amount")+($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")*0.01)))` |  |  |
| pay_amount |  | `0` |  |
| vat_base | `($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("0")?0:(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("1")?((($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("1"))?$ITEM.getDouble("amount"):($ITEM.getDouble("amount")+($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")*0.01)))):(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("2")?$ITEM.getDouble("amount"):($ITEM.getDouble("amount")-(($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")))/(100+red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate"))))))` |  |  |
| order_unitCode | `($F.getModel("MaterialFacade",$ITEM.getString("materialCode"))==null?"":$F.getModel("MaterialFacade",$ITEM.getString("materialCode")).getString("baseunitcode"))` |  |  |

- **ตารางลูก `PrepaidItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepositItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CostCenterGLItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← จาก `MaterialItem` ; แถวต้นทาง = `$M.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `COMPARECONDITION("$DESTITEM.detailorderno=$ITEM.detailorderno")` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity |  | `1` |  |
| netamount_before_vat | `(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("2"))?($ITEM.getDouble("amount")):($ITEM.getDouble("amount")-(($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")))/(100+red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate"))))` |  |  |
| vat_rate | `red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")` |  |  |
| vat_value | `red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")+"%"` |  |  |
| vat_amount | `($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("0")?0:(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("2")?($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")*0.01)):(($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")))/(100+red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate"))))` |  |  |
| netamount_after_vat | `(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("1"))?$ITEM.getDouble("amount"):($ITEM.getDouble("amount")+($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")*0.01)))` |  |  |
| pay_amount | `0` |  |  |
| vat_base | `($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("0")?0:(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("1")?((($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("1"))?$ITEM.getDouble("amount"):($ITEM.getDouble("amount")+($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")*0.01)))):(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0")).equals("2")?$ITEM.getDouble("amount"):($ITEM.getDouble("amount")-(($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")))/(100+red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate"))))))` |  |  |
| order_unitCode | `($F.getModel("MaterialFacade",$ITEM.getString("materialCode"))==null?"":$F.getModel("MaterialFacade",$ITEM.getString("materialCode")).getString("baseunitcode"))` |  |  |

- **ตารางลูก `ProfitCenterGLItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CreditNoteItem`** (คัดลอกทั้งตาราง)

## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `BranchFacade`: `code`, `"BranchFacade","code="+($F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode"))}.getProperty("businessplaceCode"`
- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode"`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode"`
- `BusinesspartnerFacade`: `code`, `{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("taxid`, `code`, `{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("branchno`, `code`, `{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("address`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("city`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("zipcode`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("country`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("phone`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("businesspartnertypeName`, `code`, `{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("taxid`, `code`, `{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("branchno`, `code`, `{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("address`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("city`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("zipcode`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("country`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("phone`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("is_vatregistration`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("OUTPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("OUTPUT_TAX_TYPE"):"0"`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartner_taxid | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_vatbranch | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_address | (ชื่อเดียวกัน) |  | Y |  |
| salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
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
| businessplaceID | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| businessplaceCode | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| businessplaceName | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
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

**MaterialItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  | Y | reference=itemcategoryitemcategory referenceName=itemcategory |
| ref_materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| ref_materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| ref_materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialsubgroupID | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| materialsubgroupCode | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| materialsubgroupName | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |

**ReferenceTaxInvoiceItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flow_refdocno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |

**PrepaidItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flow_refdocno | (ชื่อเดียวกัน) |  | Y |  |
| refdetailorderno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**DepositItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flow_refdocno | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**InvoiceItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**BillingItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**PaymentItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**WitholdingTaxItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtax_departmentID | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| witholdingtax_departmentCode | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| witholdingtax_departmentName | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| witholdingtax_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**CreditNoteItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**ReturnPaymentItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymedium_booknoID | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| paymedium_booknoCode | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| paymedium_booknoName | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**AttachItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**ReferenceItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| salegroupID | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupCode | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupName | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| distributionchannelID | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| distributionchannelCode | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| distributionchannelName | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| saleorganizationID | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorganizationCode | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorganizationName | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| divisionID | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |
| divisionCode | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |
| divisionName | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |
| customergroupID | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupCode | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupName | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| ref_materialID | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| ref_materialCode | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| ref_materialName | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialsubgroupID | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| materialsubgroupCode | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| materialsubgroupName | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |

**DistributeprofitcenterItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| profitcenterviewID | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewName | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterID | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterName | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterhierarchy1ID | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Code | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Name | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |

**GLAccountItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |

**SubLedgerItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**SpecialLedgerItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| specialledgerID | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
| specialledgerCode | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
| specialledgerName | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |

**ProfitCenterGLItem** — refMasterField=ARID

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

**CostCenterGLItem** — refMasterField=ARID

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
