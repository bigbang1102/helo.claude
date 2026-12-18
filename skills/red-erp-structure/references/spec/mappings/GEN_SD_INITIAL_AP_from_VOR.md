# mapping GEN_SD_INITIAL_AP_from_VOR

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_SD_INITIAL_AP_from_VOR.xml`

- จาก `-` → `Ap`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Ap`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| user_owner | `$CURRENTUSERNAME` |  |  |
| vat_type | `$F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):0)` |  |  |
| exchange_rate | `1` |  |  |
| businesspartner_taxid | `$F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?"-":$F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("taxid")` |  |  |
| businesspartner_vatbranch | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"-":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("branchno")` |  |  |
| businesspartner_address | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"-":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("address")` |  |  |
| businesspartner_city | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("city")` |  |  |
| businesspartner_zipcode | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("zipcode")` |  |  |
| businesspartner_country | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("country")` |  |  |
| businesspartner_tel | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("phone")` |  |  |
| businesspartner_type | `$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}==null?"":$F.{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("businesspartnertypeName")` |  |  |
| vat_businesspartner_name | `$M.{"businesspartnerName"}` |  |  |
| vat_businesspartner_taxid | `$F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?"-":$F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("taxid")` |  |  |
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
| businesspartnerCode | `$P.{"businesspartnerCode"}` |  |  |
| payee_businesspartnerCode | `$P.{"businesspartnerCode"}` |  |  |
| vat_businesspartnerCode | `$P.{"businesspartnerCode"}` |  |  |

- **ตารางลูก `SubLedgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ManageInvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GLAccountItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DistributecostcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SpecialLedgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReferenceTaxInvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `WitholdingTaxItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReferenceItem`** ← แถวต้นทาง = `$M.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `COMPARECONDITION("$DESTITEM.detailorderno=$ITEM.detailorderno")` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity |  | `1` |  |
| netamount_before_vat | `(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("2"))?($ITEM.getDouble("amount")):($ITEM.getDouble("amount")-(($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")))/(100+red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate"))))` |  |  |
| vat_value | `red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")+"%"` |  |  |
| vat_amount | `($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("0")?0:(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("2")?($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")*0.01)):(($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")))/(100+red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate"))))` |  |  |
| netamount_after_vat | `(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("1"))?$ITEM.getDouble("amount"):($ITEM.getDouble("amount")+($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")*0.01)))` |  |  |
| status |  | `1` |  |
| pay_amount |  | `0` |  |
| vat_base | `($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("0")?0:(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("1")?((($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("1"))?$ITEM.getDouble("amount"):($ITEM.getDouble("amount")+($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")*0.01)))):(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("2")?$ITEM.getDouble("amount"):($ITEM.getDouble("amount")-(($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")))/(100+red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate"))))))` |  |  |
| order_unitCode | `($F.getModel("MaterialFacade",$ITEM.getString("materialCode"))==null?"":$F.getModel("MaterialFacade",$ITEM.getString("materialCode")).getString("baseunitcode"))` |  |  |

- **ตารางลูก `PrepaidItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepositItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CostCenterGLItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$M.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `COMPARECONDITION("$DESTITEM.detailorderno=$ITEM.detailorderno")` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity |  | `1` |  |
| netamount_before_vat | `(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("2"))?($ITEM.getDouble("amount")):($ITEM.getDouble("amount")-(($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")))/(100+red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate"))))` |  |  |
| vat_rate | `red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")` |  |  |
| vat_value | `red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")+"%"` |  |  |
| vat_amount | `($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("0")?0:(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("2")?($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")*0.01)):(($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")))/(100+red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate"))))` |  |  |
| netamount_after_vat | `(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("1"))?$ITEM.getDouble("amount"):($ITEM.getDouble("amount")+($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")*0.01)))` |  |  |
| status |  | `1` |  |
| pay_amount |  | `0` |  |
| vat_base | `($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("0")?0:(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("1")?((($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("1"))?$ITEM.getDouble("amount"):($ITEM.getDouble("amount")+($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")*0.01)))):(($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("0") \|\| ($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}==null?$VG.getProperty("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0")).equals("2")?$ITEM.getDouble("amount"):($ITEM.getDouble("amount")-(($ITEM.getDouble("amount")*(red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate")))/(100+red.plugin.core.CoreFunction.F02_02_getMaterialInfo($ITEM.getString("materialCode")).getDouble("vat_rate"))))))` |  |  |
| order_unitCode | `($F.getModel("MaterialFacade",$ITEM.getString("materialCode"))==null?"":$F.getModel("MaterialFacade",$ITEM.getString("materialCode")).getString("baseunitcode"))` |  |  |

- **ตารางลูก `ProfitCenterGLItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CreditNoteItem`** (คัดลอกทั้งตาราง)

## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchCode`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("branchName`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`
- `BusinesspartnerFacade`: `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):`, `code`, `{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("taxid`, `code`, `{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("branchno`, `code`, `{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("address`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("city`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("zipcode`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("country`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("phone`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("businesspartnertypeName`, `code`, `{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("taxid`, `code`, `{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("branchno`, `code`, `{"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("address`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("city`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("zipcode`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("country`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("phone`, `code`, `"BusinesspartnerFacade","code="+$P.{"businesspartnerCode"}}.getProperty("is_vatregistration`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`, `code`, `code`, `is_vatregistration`, `Property("INPUT_TAX_TYPE"):($F.{"BusinesspartnerFacade","code="+$M.{"businesspartnerCode"}}.getProperty("is_vatregistration")==true?$VG.getProperty("INPUT_TAX_TYPE"):"0"`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartner_taxid | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_vatbranch | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_address | (ชื่อเดียวกัน) |  | Y |  |
| positive_adjust_from_exchangerate | (ชื่อเดียวกัน) |  | Y |  |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| request_personID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| request_personCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| request_personName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| internalorderID | (ชื่อเดียวกัน) |  |  | reference=internalorderinternalorder referenceName=internalorder |
| internalorderCode | (ชื่อเดียวกัน) |  |  | reference=internalorderinternalorder referenceName=internalorder |
| internalorderName | (ชื่อเดียวกัน) |  |  | reference=internalorderinternalorder referenceName=internalorder |
| businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payee_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payee_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payee_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| departmentID | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |

**MaterialItem** — refMasterField=APID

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
| stocktypeID | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |

**ReferenceTaxInvoiceItem** — refMasterField=APID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flow_refdocno | (ชื่อเดียวกัน) |  | Y |  |
| vat_base | (ชื่อเดียวกัน) |  | Y |  |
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

**PrepaidItem** — refMasterField=APID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flow_refdocno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**DepositItem** — refMasterField=APID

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

**InvoiceItem** — refMasterField=APID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customer_vatbranchID | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| customer_vatbranchCode | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| customer_vatbranchName | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**PaymentItem** — refMasterField=APID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymentmethodID | (ชื่อเดียวกัน) |  | Y | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  | Y | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  | Y | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymedium_booknoID | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| paymedium_booknoCode | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| paymedium_booknoName | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**CreditNoteItem** — refMasterField=APID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| creditnote_txno | (ชื่อเดียวกัน) |  | Y |  |
| flow_refdocno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**WitholdingTaxItem** — refMasterField=APID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtax_book_no | (ชื่อเดียวกัน) |  | Y |  |
| witholdingtax_departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| witholdingtax_departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| witholdingtax_departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| witholdingtax_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxtypeID | (ชื่อเดียวกัน) |  |  | reference=taxtypetaxtype referenceName=taxtype |
| taxtypeCode | (ชื่อเดียวกัน) |  |  | reference=taxtypetaxtype referenceName=taxtype |
| taxtypeName | (ชื่อเดียวกัน) |  |  | reference=taxtypetaxtype referenceName=taxtype |
| witholdingtaxID | (ชื่อเดียวกัน) |  | Y | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  | Y | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  | Y | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**ManageInvoiceItem** — refMasterField=APID


**AttachItem** — refMasterField=APID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**ReferenceItem** — refMasterField=APID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| netamount_before_extra_discount | (ชื่อเดียวกัน) |  | Y |  |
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
| purchasegroupID | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasegroupCode | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasegroupName | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasepersonID | (ชื่อเดียวกัน) |  |  | reference=purchasepersonpurchaseperson referenceName=purchaseperson |
| purchasepersonCode | (ชื่อเดียวกัน) |  |  | reference=purchasepersonpurchaseperson referenceName=purchaseperson |
| purchasepersonName | (ชื่อเดียวกัน) |  |  | reference=purchasepersonpurchaseperson referenceName=purchaseperson |
| vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorgroupID | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupCode | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupName | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| stocktypeID | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |

**DistributecostcenterItem** — refMasterField=APID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| costcenterviewID | (ชื่อเดียวกัน) |  | Y | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterviewCode | (ชื่อเดียวกัน) |  | Y | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterviewName | (ชื่อเดียวกัน) |  | Y | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterhierarchy1ID | (ชื่อเดียวกัน) |  | Y | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy1Code | (ชื่อเดียวกัน) |  | Y | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy1Name | (ชื่อเดียวกัน) |  | Y | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |

**GLAccountItem** — refMasterField=APID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |

**SubLedgerItem** — refMasterField=APID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**SpecialLedgerItem** — refMasterField=APID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| specialledgerID | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
| specialledgerCode | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
| specialledgerName | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |

**ProfitCenterGLItem** — refMasterField=APID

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

**CostCenterGLItem** — refMasterField=APID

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
