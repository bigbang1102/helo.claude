# mapping F_48_06_03_CreateGltx_AP

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_48_06_03_CreateGltx_AP.xml`

- จาก `-` → `Gltx`
- description: AC_Create_Gltx_From_AP

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gltx`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"GL"` |  |  |
| txDate | `$M.getDate("txDate")` |  |  |
| refDocNo | `$M.getString("refDocNo")` |  |  |
| refDocDate | `$M.getDate("refDocDate")` |  |  |
| remark | `$M.getString("post_remark")` |  |  |
| createtime | `CURRENTTIMES()` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| user_owner | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("username")` |  |  |
| post_remark | `$M.getString("post_remark")` |  |  |
| fiscalyears | `(red.plugin.core.CoreFunction.F14_02_getPostingPeroid($M.getDate("txDate"))!=null)?(red.plugin.core.CoreFunction.F14_02_getPostingPeroid($M.getDate("txDate")).getInt("FISCALYEARS")):($M.getDate("txDate").getYear()+1900)` |  |  |
| period | `(red.plugin.core.CoreFunction.F14_02_getPostingPeroid($M.getDate("txDate"))!=null)?(red.plugin.core.CoreFunction.F14_02_getPostingPeroid($M.getDate("txDate")).getInt("PERIODNO")):($M.getDate("txDate").getMonth()+1)` |  |  |
| postingtype |  | `A` |  |
| internal_refdoctype | `$M.getString("internal_refdoctype")` |  |  |
| internal_refdocno | `$M.getString("internal_refdocno")` |  |  |
| external_refdoctype | `$M.getString("external_refdoctype")` |  |  |
| external_refdocno | `$M.getString("external_refdocno")` |  |  |
| vat_businesspartner_name | `$M.getString("vat_businesspartner_name")` |  |  |
| init_type |  | `Y` |  |
| exchange_rate | `$M.getDouble("exchange_rate")` |  |  |
| branchCode | `$M.getString("branchCode")` |  |  |
| branchName | `$M.getString("branchName")` |  |  |
| movementtypeCode | `"GL-01"` |  |  |
| flow_movementtypeCode | `$M.getString("movementtypeCode")` |  |  |
| journalCode | `((Model)QUERYDATA("select ifnull(f.code,'') as journalcode, ifnull(f.name,'') as journalname from businessdocumentattributebusinessdocumentattribute b left join businessdocumentattributebusinessdocumentattributeattributeitem c on b.id=c.businessdocumentattributeid left join attributenameattributename d on c.attributenameid=d.id left join glprocessformatglprocessformat e on c.value=e.name left join journaljournal f on e.journalid=f.id where b.code='"+$M.getProperty("txType")+"' and d.code='GL_FORMATTYPE' and e.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=c.value and x.effectivedate<='"+$M.getProperty("txDate")+"' "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+") "+ red.util.script.REDScriptCalculate.toSQLMasterFilter("b,d,e,f"),"").get(0)).getString("journalcode")` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| currencyCode | `$M.getString("currencyCode")` |  |  |
| vat_businesspartnerCode | `$M.getString("vat_businesspartnerCode")` |  |  |
| vat_businesspartnerName | `$M.getString("vat_businesspartnerName")` |  |  |
| document_categoryCode | `"DT-GL-01"` |  |  |
| flow_document_categoryCode | `$M.getString("document_categoryCode")` |  |  |

- **ตารางลูก `AdjustGLItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CostCenterItem`** ← แถวต้นทาง = `red.plugin.core.CenterUtilFunction.convertToGltxCostcenterItem($M)` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| cost_ratio | `$ITEM.getDouble("distribute_ratio")` |  |  |
| itemcategoryCode | `$M.getString("distribute_cost").equals("userdefine")?null:""` |  |  |
| glaccountCode | `$ITEM.getString("glaccountCode")` |  |  |
| costcenterviewCode | `$ITEM.getString("costcenterviewCode")` |  |  |
| costcenterhierarchy1Code | `$ITEM.getString("hierarchyCode")` |  |  |
| costcenterCode | `$ITEM.getString("costcenterCode")` |  |  |

- **ตารางลูก `SubLedgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InvoiceItem`** ← แถวต้นทาง = `$M.getProperty("InvoiceItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| detailOrderNo | `$ITEM.getInt("detailOrderNo")` |  |  |
| taxinvoice_txno | `$ITEM.getString("taxinvoice_txno")` |  |  |
| taxinvoice_txdate | `$ITEM.getDate("taxinvoice_txdate")` |  |  |
| taxinvoice_vendor_vatbranch | `$ITEM.getString("taxinvoice_vendor_vatbranch")==null?"":$ITEM.getString("taxinvoice_vendor_vatbranch")` |  |  |
| netamount_before_vat | `$ITEM.getDouble("netamount_before_vat")` |  |  |
| vat_amount | `$ITEM.getDouble("netamount_after_vat")` |  |  |
| netamount_after_vat | `$ITEM.getDouble("vat_amount")` |  |  |
| status |  | `1` |  |
| business_name | `$ITEM.getString("business_name")==null?"":$ITEM.getString("business_name")` |  |  |
| taxid | `$ITEM.getString("taxid")==null?"":$ITEM.getString("taxid")` |  |  |
| taxinvoice_vendorCode | `$ITEM.getString("taxinvoice_vendorCode")` |  |  |
| taxinvoice_vendorName | `$ITEM.getString("taxinvoice_vendorName")` |  |  |
| customerCode | `$ITEM.getString("customerCode")` |  |  |
| customerName | `$ITEM.getString("customerName")` |  |  |
| customer_vatbranchCode | `$ITEM.getString("customer_vatbranchCode")==null?"":$ITEM.getString("customer_vatbranchCode")` |  |  |
| itemcategoryCode | `$ITEM.getString("itemcategoryCode")` |  |  |
| itemcategoryName | `$ITEM.getString("itemcategoryName")` |  |  |

- **ตารางลูก `PaymentItem`** ← แถวต้นทาง = `$M.getProperty("paymentItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| detailOrderNo | `$ITEM.getInt("detailOrderNo")` |  |  |
| paymedium_type | `$ITEM.getString("paymedium_type")` |  |  |
| paymedium_code | `$ITEM.getString("paymedium_code")` |  |  |
| paymedium_date | `$ITEM.getDate("paymedium_date")` |  |  |
| medium_amount | `$ITEM.getDouble("medium_amount")` |  |  |
| refno1 | `$ITEM.getString("refno1")` |  |  |
| refno2 | `$ITEM.getString("refno2")` |  |  |
| remark | `$ITEM.getString("remark")` |  |  |
| paymentmethodCode | `$ITEM.getString("paymentmethodCode")` |  |  |
| paymentmethodName | `$ITEM.getString("paymentmethodName")` |  |  |
| cheque_booknoCode | `$ITEM.getString("paymedium_booknoCode")` |  |  |
| payeeCode | `$ITEM.getString("payeeCode")` |  |  |
| payeeName | `$ITEM.getString("payeeName")` |  |  |
| itemcategoryCode | `$ITEM.getString("itemcategoryCode")` |  |  |
| itemcategoryName | `$ITEM.getString("itemcategoryName")` |  |  |

- **ตารางลูก `GLAccountItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SpecialLedgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ProfitCenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SpecialSubLedgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `WitholdingTaxItem`** ← แถวต้นทาง = `$M.getProperty("WitholdingtaxItem")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| detailOrderNo | `$ITEM.getInt("detailOrderNo")` |  |  |
| witholdingtax_book_no | `$ITEM.getString("witholdingtax_book_no")` |  |  |
| witholdingtax_date | `$ITEM.getDate("witholdingtax_date")` |  |  |
| pay_amount | `$ITEM.getDouble("pay_amount")` |  |  |
| pay_amount_before_vat | `$ITEM.getDouble("pay_amount_before_vat")` |  |  |
| witholdingtax_rate | `$ITEM.getDouble("witholdingtax_rate")` |  |  |
| witholdingtax_amount | `$ITEM.getDouble("witholdingtax_amount")` |  |  |
| witholdingtax_condition | `$ITEM.getString("witholdingtax_condition")` |  |  |
| status |  | `1` |  |
| witholdingtax_vendorCode | `$ITEM.getString("witholdingtax_vendorCode")` |  |  |
| witholdingtax_vendorName | `$ITEM.getString("witholdingtax_vendorName")` |  |  |
| witholdingtaxCode | `$ITEM.getString("witholdingtaxCode")` |  |  |
| witholdingtaxName | `$ITEM.getString("witholdingtaxName")` |  |  |
| itemcategoryCode | `$ITEM.getString("itemcategoryCode")` |  |  |
| itemcategoryName | `$ITEM.getString("itemcategoryName")` |  |  |

- **ตารางลูก `StatusItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SalesTaxInvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CostCenterGLItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `QUERYDATA("select detailorderno, movementtype, document_category, itemcategory, materialgroupcode, materialgroupname, materialcode, materialname, if(sum(gl.dr)>sum(gl.cr),"+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, gl.glaccountcode, gl.glaccountname, gl.auto_confirm , round(if(sum(gl.dr)>sum(gl.cr),sum(gl.dr)-sum(cr),0),5) as dr , round(if(sum(gl.cr)>sum(gl.dr),sum(gl.cr)-sum(dr),0),5) as cr , round(if(sum(gl.doc_dr)>sum(gl.doc_cr),sum(gl.doc_dr)-sum(doc_cr),0),5) as doc_dr , round(if(sum(gl.doc_cr)>sum(gl.doc_dr),sum(gl.doc_cr)-sum(doc_dr),0),5) as doc_cr , branchcode, outletcode, departmentcode, vat_businesspartnercode, internalorder, projectno from ((select 0 as detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, "+red.kernel.dao.SQLTools.SQLString("")+" as itemcategory, if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm , "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupname, "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname, ifnull(a.branchcode,"+red.kernel.dao.SQLTools.SQLString("")+") as branchcode, "+red.kernel.dao.SQLTools.SQLString("")+" as outletcode, ifnull(a.departmentcode,"+red.kernel.dao.SQLTools.SQLString("")+") as departmentcode, ifnull(a.vat_businesspartnercode,"+red.kernel.dao.SQLTools.SQLString("")+") as vat_businesspartnercode, ifnull(a.internalorder,"+red.kernel.dao.SQLTools.SQLString("")+") as internalorder, ifnull(a.projectno,"+red.kernel.dao.SQLTools.SQLString("")+") as projectno ,if(h.dr="+red.kernel.dao.SQLTools.SQLString("amount")+",a.amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("discount_amount")+",a.discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("extra_discount_amount")+",a.extra_discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("purchase_discount_amount")+",a.purchase_discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",a.vat_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",a.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("claim_vat")+",a.claim_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("unclaim_vat")+",a.unclaim_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("prohibit_vat")+",a.prohibit_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust")+",a.positive_adjust,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust")+",a.negative_adjust,if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_exchangerate")+",a.positive_adjust_from_exchangerate,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_exchangerate")+",a.negative_adjust_from_exchangerate,if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_other")+",a.positive_adjust_from_other,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_other")+",a.negative_adjust_from_other,0))))))))))))))))*(if(a.exchange_rate=0,1,a.exchange_rate)) as dr,if(h.cr="+red.kernel.dao.SQLTools.SQLString("amount")+",a.amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("discount_amount")+",a.discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("extra_discount_amount")+",a.extra_discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("purchase_discount_amount")+",a.purchase_discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",a.vat_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",a.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("claim_vat")+",a.claim_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("unclaim_vat")+",a.unclaim_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("prohibit_vat")+",a.prohibit_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust")+",a.positive_adjust,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust")+",a.negative_adjust,if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_exchangerate")+",a.positive_adjust_from_exchangerate,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_exchangerate")+",a.negative_adjust_from_exchangerate,if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_other")+",a.positive_adjust_from_other,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_other")+",a.negative_adjust_from_other,0))))))))))))))))*(if(a.exchange_rate=0,1,a.exchange_rate)) as cr ,if(h.dr="+red.kernel.dao.SQLTools.SQLString("amount")+",a.amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("discount_amount")+",a.discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("extra_discount_amount")+",a.extra_discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("purchase_discount_amount")+",a.purchase_discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",a.vat_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",a.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("claim_vat")+",a.claim_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("unclaim_vat")+",a.unclaim_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("prohibit_vat")+",a.prohibit_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust")+",a.positive_adjust,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust")+",a.negative_adjust,if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_exchangerate")+",a.positive_adjust_from_exchangerate,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_exchangerate")+",a.negative_adjust_from_exchangerate,if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_other")+",a.positive_adjust_from_other,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_other")+",a.negative_adjust_from_other,0)))))))))))))))) as doc_dr ,if(h.cr="+red.kernel.dao.SQLTools.SQLString("amount")+",a.amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("discount_amount")+",a.discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("extra_discount_amount")+",a.extra_discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("purchase_discount_amount")+",a.purchase_discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",a.vat_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",a.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("claim_vat")+",a.claim_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("unclaim_vat")+",a.unclaim_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("prohibit_vat")+",a.prohibit_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust")+",a.positive_adjust,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust")+",a.negative_adjust,if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_exchangerate")+",a.positive_adjust_from_exchangerate,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_exchangerate")+",a.negative_adjust_from_exchangerate,if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_other")+",a.positive_adjust_from_other,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_other")+",a.negative_adjust_from_other,0)))))))))))))))) as doc_cr from apap a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate($M.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" and ((x.all_document_category<>"+red.kernel.dao.SQLTools.SQLString("Y")+" and x.documentcategoryid=a.document_categoryid ) or x.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+")order by x.documentcategoryid desc, x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" order by e.detailorderno, accountside desc, i.code) union (select b.detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, ifnull(b.itemcategorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as itemcategory, if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, k.auto_confirm , f.code as materialgroupcode, f.name as materialgroupname, if(k.distribute_material="+red.kernel.dao.SQLTools.SQLString("N")+","+red.kernel.dao.SQLTools.SQLString("")+",c.code) as materialcode, if(k.distribute_material="+red.kernel.dao.SQLTools.SQLString("N")+","+red.kernel.dao.SQLTools.SQLString("")+",c.name) as materialname, ifnull(a.branchcode,"+red.kernel.dao.SQLTools.SQLString("")+") as branchcode, "+red.kernel.dao.SQLTools.SQLString("")+" as outletcode, ifnull(a.departmentcode,"+red.kernel.dao.SQLTools.SQLString("")+") as departmentcode, ifnull(a.vat_businesspartnercode,"+red.kernel.dao.SQLTools.SQLString("")+") as vat_businesspartnercode, ifnull(a.internalorder,"+red.kernel.dao.SQLTools.SQLString("")+") as internalorder, ifnull(a.projectno,"+red.kernel.dao.SQLTools.SQLString("")+") as projectno ,if(h.dr="+red.kernel.dao.SQLTools.SQLString("amount_before_extra_discount")+",b.amount_before_extra_discount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("discount_amount")+",b.discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("extra_discount_amount")+",b.extra_discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("pay_amount")+",b.pay_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("cost_amount")+",b.cost_amount,0))))))))*(if(a.exchange_rate=0,1,a.exchange_rate)) as dr ,if(h.dr="+red.kernel.dao.SQLTools.SQLString("amount_before_extra_discount")+",b.amount_before_extra_discount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("discount_amount")+",b.discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("extra_discount_amount")+",b.extra_discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("pay_amount")+",b.pay_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("cost_amount")+",b.cost_amount,0))))))))*(if(a.exchange_rate=0,1,a.exchange_rate)) as cr ,if(h.dr="+red.kernel.dao.SQLTools.SQLString("amount_before_extra_discount")+",b.amount_before_extra_discount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("discount_amount")+",b.discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("extra_discount_amount")+",b.extra_discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("pay_amount")+",b.pay_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("cost_amount")+",b.cost_amount,0)))))))) as doc_dr ,if(h.dr="+red.kernel.dao.SQLTools.SQLString("amount_before_extra_discount")+",b.amount_before_extra_discount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("discount_amount")+",b.discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("extra_discount_amount")+",b.extra_discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("pay_amount")+",b.pay_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("cost_amount")+",b.cost_amount,0)))))))) as doc_cr from apap a inner join apapmaterialitem b on a.id=b.apid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join gltypegltype k on f.gltypeid=k.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate($M.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" and ((x.all_document_category<>"+red.kernel.dao.SQLTools.SQLString("Y")+" and x.documentcategoryid=a.document_categoryid ) or x.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+")order by x.documentcategoryid desc, x.effectivedate desc limit 1) left join departmentdepartment m on a.departmentid=m.id left join glprocessformatglprocessformatgltypeitem h on g.id=h.glprocessformatid and f.gltypeid=h.gltypeid and h.itemcategoryCode=b.itemcategoryCode and (trim(h.departmenttype)="+red.kernel.dao.SQLTools.SQLString("")+" or h.departmenttype=m.departmenttype) left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,d,g,k,l,i")+" order by b.detailorderno, accountside desc, i.code) union (select b.detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, ifnull(b.itemcategorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as itemcategory, if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, k.auto_confirm , f.code as materialgroupcode, f.name as materialgroupname, if(k.distribute_material="+red.kernel.dao.SQLTools.SQLString("N")+","+red.kernel.dao.SQLTools.SQLString("")+",c.code) as materialcode, if(k.distribute_material="+red.kernel.dao.SQLTools.SQLString("N")+","+red.kernel.dao.SQLTools.SQLString("")+",c.name) as materialname, ifnull(pv.branchcode,"+red.kernel.dao.SQLTools.SQLString("")+") as branchcode, "+red.kernel.dao.SQLTools.SQLString("")+" as outletcode, ifnull(pv.departmentcode,"+red.kernel.dao.SQLTools.SQLString("")+") as departmentcode, ifnull(pv.payee_businesspartnercode,"+red.kernel.dao.SQLTools.SQLString("")+") as vat_businesspartnercode, ifnull(pv.internalorder,"+red.kernel.dao.SQLTools.SQLString("")+") as internalorder, ifnull(pv.projectno,"+red.kernel.dao.SQLTools.SQLString("")+") as projectno ,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,0)))*(if(a.exchange_rate=0,1,a.exchange_rate)) as dr ,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,0)))*(if(a.exchange_rate=0,1,a.exchange_rate)) as cr ,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,0))) as doc_dr ,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,0))) as doc_cr from apap a inner join apapdeposititem b on a.id=b.apid left join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join gltypegltype k on f.gltypeid=k.id left join purchasetaxinvoicepurchasetaxinvoice p on b.flow_refdocno=p.txno and b.flow_refdoctype=p.txtype left join pvpv pv on p.flow_refdocno=pv.txno and p.flow_refdoctype=pv.txtype left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate($M.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" and ((x.all_document_category<>"+red.kernel.dao.SQLTools.SQLString("Y")+" and x.documentcategoryid=a.document_categoryid ) or x.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+")order by x.documentcategoryid desc, x.effectivedate desc limit 1) left join glprocessformatglprocessformatgltypeitem h on g.id=h.glprocessformatid and f.gltypeid=h.gltypeid and h.itemcategoryCode=b.itemcategoryCode left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,k,d,g,l,i")+" order by b.detailorderno, accountside desc, i.code) union (select b.detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, ifnull(b.itemcategorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as itemcategory, if(b.medium_amount>=0,"+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm , "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupname, "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname, ifnull(a.branchcode,"+red.kernel.dao.SQLTools.SQLString("")+") as branchcode, "+red.kernel.dao.SQLTools.SQLString("")+" as outletcode, ifnull(a.departmentcode,"+red.kernel.dao.SQLTools.SQLString("")+") as departmentcode, ifnull(a.vat_businesspartnercode,"+red.kernel.dao.SQLTools.SQLString("")+") as vat_businesspartnercode, ifnull(a.internalorder,"+red.kernel.dao.SQLTools.SQLString("")+") as internalorder, ifnull(a.projectno,"+red.kernel.dao.SQLTools.SQLString("")+") as projectno, if(b.medium_amount<0,abs(b.medium_amount),0)*(if(a.exchange_rate=0,1,a.exchange_rate)) as dr,if(b.medium_amount>=0,b.medium_amount,0)*(if(a.exchange_rate=0,1,a.exchange_rate)) as cr ,if(b.medium_amount<0,abs(b.medium_amount),0) as doc_dr, if(b.medium_amount>=0,b.medium_amount,0) as doc_cr from apap a inner join apappaymentitem b on a.id=b.apid left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate($M.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" and ((x.all_document_category<>"+red.kernel.dao.SQLTools.SQLString("Y")+" and x.documentcategoryid=a.document_categoryid ) or x.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+")order by x.documentcategoryid desc, x.effectivedate desc limit 1) left join paymentmethodpaymentmethod r on b.paymentmethodid=r.id left join glaccountglaccount i on r.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" and g.postgl_payment="+red.kernel.dao.SQLTools.SQLString("Y")+" " +" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,r,i")+" order by b.detailorderno, accountside desc, i.code)) as gl group by gl.materialcode, gl.itemcategory, gl.glaccountcode having gl.glaccountcode <>"+red.kernel.dao.SQLTools.SQLString("")+" and abs(dr)>0 or abs(cr)>0 order by gl.accountside desc, gl.glaccountcode","")` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| refdetailorderno | `$RESULT.getInt("detailorderno")` |  |  |
| dramount | `$RESULT.getDouble("dr")` |  |  |
| cramount | `$RESULT.getDouble("cr")` |  |  |
| remark | `$M.getProperty("ReferenceItem").size()` |  |  |
| internalorder | `$RESULT.getString("internalorder")` |  |  |
| projectno | `$RESULT.getString("projectno")` |  |  |
| auto_confirm | `$RESULT.getInt("auto_confirm")` |  |  |
| internal_refdoctype | `$M.getString("txType")` |  |  |
| internal_refdocno | `$M.getString("txNo")` |  |  |
| doc_dramount | `$RESULT.getDouble("doc_dr")` |  |  |
| doc_cramount | `$RESULT.getDouble("doc_cr")` |  |  |
| movementtypeCode | `$RESULT.getString("movementtype")` |  |  |
| document_categoryCode | `$RESULT.getString("document_category")` |  |  |
| itemcategoryCode | `$RESULT.getString("itemcategory")` |  |  |
| materialCode | `$RESULT.getString("materialcode")` |  |  |
| materialName | `$RESULT.getString("materialname")` |  |  |
| glaccountCode | `$RESULT.getString("glaccountcode")` |  |  |
| glaccountName | `$RESULT.getString("glaccountname")` |  |  |
| branchCode | `$RESULT.getString("branchcode")` |  |  |
| outletCode | `$RESULT.getString("outletcode")` |  |  |
| departmentCode | `$RESULT.getString("departmentcode")` |  |  |
| vat_businesspartnerCode | `$RESULT.getString("vat_businesspartnercode")` |  |  |
| materialgroupCode | `$RESULT.getString("materialgroupcode")` |  |  |
| materialgroupName | `$RESULT.getString("materialgroupname")` |  |  |

- **ตารางลูก `ProfitCenterGLItem`** (คัดลอกทั้งตาราง)

## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("username`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| post_remark | (ชื่อเดียวกัน) |  | Y |  |
| fiscalyears | (ชื่อเดียวกัน) |  | Y |  |
| period | (ชื่อเดียวกัน) |  | Y |  |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| flow_movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| flow_movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| flow_movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| journalID | (ชื่อเดียวกัน) |  | Y | reference=journaljournal referenceName=journal |
| journalCode | (ชื่อเดียวกัน) |  | Y | reference=journaljournal referenceName=journal |
| journalName | (ชื่อเดียวกัน) |  | Y | reference=journaljournal referenceName=journal |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| flow_document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| flow_document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| flow_document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**GLAccountItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |

**MaterialItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| bankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| bankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| bankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| materialgroupID | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupCode | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupName | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| gltypeID | (ชื่อเดียวกัน) |  |  | reference=gltypegltype referenceName=gltype |
| gltypeCode | (ชื่อเดียวกัน) |  |  | reference=gltypegltype referenceName=gltype |
| gltypeName | (ชื่อเดียวกัน) |  |  | reference=gltypegltype referenceName=gltype |

**InvoiceItem** — refMasterField=GLTXID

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

**PaymentItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| cheque_booknoID | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| cheque_booknoCode | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| cheque_booknoName | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**WitholdingTaxItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtax_book_no | (ชื่อเดียวกัน) |  | Y |  |
| witholdingtax_no | (ชื่อเดียวกัน) |  | Y |  |
| taxform | (ชื่อเดียวกัน) |  | Y |  |
| witholdingtax_vendorID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxtypeID | (ชื่อเดียวกัน) |  | Y | reference=taxtypetaxtype referenceName=taxtype |
| taxtypeCode | (ชื่อเดียวกัน) |  | Y | reference=taxtypetaxtype referenceName=taxtype |
| taxtypeName | (ชื่อเดียวกัน) |  | Y | reference=taxtypetaxtype referenceName=taxtype |
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| witholdingtax_departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| witholdingtax_departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| witholdingtax_departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| customer_vatbranchID | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| customer_vatbranchCode | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| customer_vatbranchName | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |

**SubLedgerItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| internal_refdoctype | (ชื่อเดียวกัน) |  | Y |  |
| internal_refdocno | (ชื่อเดียวกัน) |  | Y |  |
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**SpecialLedgerItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| specialledgerview | (ชื่อเดียวกัน) |  | Y |  |
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| specialledgerID | (ชื่อเดียวกัน) |  | Y | reference=specialledgerspecialledger referenceName=specialledger |
| specialledgerCode | (ชื่อเดียวกัน) |  | Y | reference=specialledgerspecialledger referenceName=specialledger |
| specialledgerName | (ชื่อเดียวกัน) |  | Y | reference=specialledgerspecialledger referenceName=specialledger |

**ProfitCenterItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| profitcenterviewID | (ชื่อเดียวกัน) |  | Y | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewCode | (ชื่อเดียวกัน) |  | Y | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewName | (ชื่อเดียวกัน) |  | Y | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterhierarchy1ID | (ชื่อเดียวกัน) |  | Y | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Code | (ชื่อเดียวกัน) |  | Y | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Name | (ชื่อเดียวกัน) |  | Y | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterID | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterName | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |

**ProfitCenterGLItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| profitcenterviewID | (ชื่อเดียวกัน) |  | Y | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewCode | (ชื่อเดียวกัน) |  | Y | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewName | (ชื่อเดียวกัน) |  | Y | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterhierarchy1ID | (ชื่อเดียวกัน) |  | Y | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Code | (ชื่อเดียวกัน) |  | Y | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Name | (ชื่อเดียวกัน) |  | Y | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterID | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterName | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |

**CostCenterItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| costcenterviewID | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterviewCode | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterviewName | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterhierarchy1ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy1Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy1Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |

**CostCenterGLItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| glaccountID | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  | Y | reference=glaccountglaccount referenceName=glaccount |
| costcenterviewID | (ชื่อเดียวกัน) |  | Y | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterviewCode | (ชื่อเดียวกัน) |  | Y | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterviewName | (ชื่อเดียวกัน) |  | Y | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterhierarchy1ID | (ชื่อเดียวกัน) |  | Y | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy1Code | (ชื่อเดียวกัน) |  | Y | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy1Name | (ชื่อเดียวกัน) |  | Y | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |

**AdjustGLItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**StatusItem** — refMasterField=GLTXID


**SalesTaxInvoiceItem** — refMasterField=GLTXID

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

**AttachItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |

**SpecialSubLedgerItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
