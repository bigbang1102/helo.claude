# mapping F_48_06_06_CreateGltx_RV

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_48_06_06_CreateGltx_RV.xml`

- จาก `-` → `Gltx`
- description: AC_Create_Gltx_From_Pv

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
| vat_businesspartner_name | `QUERYDATA("SELECT B.vat_businesspartnercode,B.vat_businesspartnername from rvrv A, rvrvmaterialitem B where A.id=B.rvid and A.txno='"+$M.getProperty("txno")+"' order by B.detailorderno limit 1","").size()>0?((Model)QUERYDATA("SELECT B.vat_businesspartnercode,B.vat_businesspartnername from rvrv A, rvrvmaterialitem B where A.id=B.rvid and A.txno='"+$M.getProperty("txno")+"' order by B.detailorderno limit 1","").get(0)).getProperty("vat_businesspartnername"):""` |  |  |
| init_type |  | `Y` |  |
| exchange_rate | `$M.getDouble("exchange_rate")==null?1:$M.getDouble("exchange_rate")` |  |  |
| branchCode | `$M.getString("branchCode")` |  |  |
| branchName | `$M.getString("branchName")` |  |  |
| movementtypeCode | `"GL-01"` |  |  |
| flow_movementtypeCode | `$M.getString("movementtypeCode")` |  |  |
| flow_movementtypeName | `$M.getString("movementtypeName")` |  |  |
| journalCode | `((Model)QUERYDATA("select ifnull(f.code,'') as journalcode, ifnull(f.name,'') as journalname from rvrv a left join businessdocumentattributebusinessdocumentattribute b on a.txtype=b.code left join businessdocumentattributebusinessdocumentattributeattributeitem c on b.id=c.businessdocumentattributeid left join attributenameattributename d on c.attributenameid=d.id left join glprocessformatglprocessformat e on c.value=e.name left join journaljournal f on e.journalid=f.id where a.txno='"+$M.getProperty("txNo")+"' and d.code='GL_FORMATTYPE' and e.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=c.value and x.effectivedate<='"+$M.getProperty("txDate")+"')","").get(0)).getString("journalcode")` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("Code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("Name")` |  |  |
| currencyCode | `$M.getString("currencyCode")==null?"":$M.getString("currencyCode")` |  |  |
| vat_businesspartnerCode | `QUERYDATA("SELECT B.vat_businesspartnercode,B.vat_businesspartnername from rvrv A, rvrvmaterialitem B where A.id=B.rvid and A.txno='"+$M.getProperty("txno")+"' order by B.detailorderno limit 1","").size()>0?((Model)QUERYDATA("SELECT B.vat_businesspartnercode,B.vat_businesspartnername from rvrv A, rvrvmaterialitem B where A.id=B.rvid and A.txno='"+$M.getProperty("txno")+"' order by B.detailorderno limit 1","").get(0)).getProperty("vat_businesspartnercode"):""` |  |  |
| vat_businesspartnerName | `QUERYDATA("SELECT B.vat_businesspartnercode,B.vat_businesspartnername from rvrv A, rvrvmaterialitem B where A.id=B.rvid and A.txno='"+$M.getProperty("txno")+"' order by B.detailorderno limit 1","").size()>0?((Model)QUERYDATA("SELECT B.vat_businesspartnercode,B.vat_businesspartnername from rvrv A, rvrvmaterialitem B where A.id=B.rvid and A.txno='"+$M.getProperty("txno")+"' order by B.detailorderno limit 1","").get(0)).getProperty("vat_businesspartnername"):""` |  |  |
| document_categoryCode | `"DT-GL-01"` |  |  |
| flow_document_categoryCode | `$M.getString("document_categoryCode")` |  |  |
| flow_document_categoryName | `$M.getString("document_categoryName")` |  |  |

- **ตารางลูก `AdjustGLItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CostCenterItem`** ← แถวต้นทาง = `QUERYDATA("select cv.code as costcenterviewcode, ifnull(ch.code,chroot.code) as costcenterhierarchy1code, ifnull(ch.costcentercode,chroot.costcentercode) as costcentercode from rvrv rv left join costcenterviewcostcenterview cv on cv.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" and cv.removestatus<>"+red.kernel.dao.SQLTools.SQLString("remove")+" left join costcenterhierarchycostcenterhierarchy chroot on cv.costcentergroup_rootid=chroot.id left join costcenterkeycostcenterkey ck on chroot.costcenterkeyid=ck.id left join costcenterhierarchyindexmap chidx on ck.id=chidx.costcenterkeyid and chroot.id=chidx.costcenterhierarchyrootid and ((ck.map_key=chidx.map_key and rv.branchid=chidx.map_value) ) left join costcenterhierarchycostcenterhierarchy ch on chidx.costcenterhierarchyid=ch.id and ch.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" and ch.removestatus<>"+red.kernel.dao.SQLTools.SQLString("remove")+" where rv.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| cost_ratio |  | `1` |  |
| costcenterviewCode | `$ITEM.getString("costcenterviewCode")` |  |  |
| costcenterhierarchy1Code | `$ITEM.getString("costcenterhierarchy1Code")` |  |  |
| costcenterCode | `$ITEM.getString("costcenterCode")` |  |  |

- **ตารางลูก `SubLedgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InvoiceItem`** ← แถวต้นทาง = `$M.getProperty("InvoiceItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| detailOrderNo | `$ITEM.getInt("detailOrderNo")` |  |  |
| taxinvoice_txno | `$ITEM.getString("taxinvoice_txno")` |  |  |
| taxinvoice_txdate | `$ITEM.getDate("taxinvoice_txdate")` |  |  |
| netamount_before_vat | `$ITEM.getDouble("netamount_before_vat")` |  |  |
| vat_amount | `$ITEM.getDouble("netamount_after_vat")` |  |  |
| netamount_after_vat | `$ITEM.getDouble("vat_amount")` |  |  |
| status |  | `1` |  |
| taxinvoice_vendorCode | `$ITEM.getString("taxinvoice_vendorCode")` |  |  |
| taxinvoice_vendorName | `$ITEM.getString("taxinvoice_vendorName")` |  |  |
| customerCode | `$ITEM.getString("customerCode")` |  |  |
| customerName | `$ITEM.getString("customerName")` |  |  |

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
| receivemethodCode | `$ITEM.getString("receivemethodCode")` |  |  |
| cheque_booknoCode | `$ITEM.getString("cheque_booknoCode")` |  |  |
| payeeCode | `$ITEM.getString("payeeCode")` |  |  |
| payeeName | `$ITEM.getString("payeeName")` |  |  |

- **ตารางลูก `GLAccountItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SpecialLedgerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ProfitCenterItem`** ← แถวต้นทาง = `QUERYDATA("select pv.code as profitcenterviewcode, ifnull(ph.code,phroot.code) as profitcenterhierarchy1code, ifnull(ph.profitcentercode,phroot.profitcentercode) as profitcentercode from rvrv rv left join businesspartnerbusinesspartner bu on rv.payer_businesspartnerid=bu.id left join customergroupcustomergroup cg on bu.customergroupid=cg.id left join customertypecustomertype ct on cg.customertypeid=ct.id left join outletoutlet ol on rv.outletid=ol.id left join saleorganizationsaleorganization sz on ol.saleorganizationid=sz.id left join distributionchanneldistributionchannel dch on ol.distributionchannelid=dch.id left join divisiondivision dv on ol.divisionid=dv.id left join profitcenterviewprofitcenterview pv on pv.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" and pv.removestatus<>"+red.kernel.dao.SQLTools.SQLString("remove")+" left join profitcenterhierarchyprofitcenterhierarchy phroot on pv.profitcentergroup_rootid=phroot.id left join profitcenterkeyprofitcenterkey pk on phroot.profitcenterkeyid=pk.id left join profitcenterhierarchyindexmap phidx on pk.id=phidx.profitcenterkeyid and phroot.id=phidx.profitcenterhierarchyrootid and ((pk.map_key="+red.kernel.dao.SQLTools.SQLString("branch")+" and rv.branchid=phidx.map_value) or (pk.map_key="+red.kernel.dao.SQLTools.SQLString("outlet")+" and rv.outletid=phidx.map_value) or (pk.map_key="+red.kernel.dao.SQLTools.SQLString("distributionchannel")+" and dch.id=phidx.map_value) or (pk.map_key="+red.kernel.dao.SQLTools.SQLString("saleorganization")+" and sz.id=phidx.map_value) or (pk.map_key="+red.kernel.dao.SQLTools.SQLString("vat_businesspartner")+" and bu.id=phidx.map_value) or (pk.map_key="+red.kernel.dao.SQLTools.SQLString("customergroup")+" and cg.id=phidx.map_value) ) left join profitcenterhierarchyprofitcenterhierarchy ph on phidx.profitcenterhierarchyid=ph.id and ph.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" and ph.removestatus<>"+red.kernel.dao.SQLTools.SQLString("remove")+" where rv.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo")),"")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| profitcenterviewCode | `$ITEM.getString("profitcenterviewCode")` |  |  |
| profitcenterhierarchy1Code | `$ITEM.getString("profitcenterhierarchy1Code")` |  |  |
| profitcenterCode | `$ITEM.getString("profitcenterCode")` |  |  |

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

- **ตารางลูก `StatusItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SalesTaxInvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CostCenterGLItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `QUERYDATA("select detailorderno, movementtype, document_category, itemcategory, materialgroupcode, materialgroupname, materialcode, materialname, if(sum(gl.dr)>sum(gl.cr),"+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, gl.glaccountcode, gl.glaccountname, gl.auto_confirm , round(if(sum(gl.dr)>sum(gl.cr),sum(gl.dr)-sum(cr),0),5) as dr , round(if(sum(gl.cr)>sum(gl.dr),sum(gl.cr)-sum(dr),0),5) as cr , round(if(sum(gl.doc_dr)>sum(gl.doc_cr),sum(gl.doc_dr)-sum(doc_cr),0),5) as doc_dr , round(if(sum(gl.doc_cr)>sum(gl.doc_dr),sum(gl.doc_cr)-sum(doc_dr),0),5) as doc_cr , branchcode, outletcode, departmentcode, vat_businesspartnercode, internalorder, projectno, internal_refdoctype, internal_refdocno from ( ( select 0 as detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, "+red.kernel.dao.SQLTools.SQLString("")+" as itemcategory, if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm , "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupname, "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname, if(a.init_type="+red.kernel.dao.SQLTools.SQLString("Y")+","+red.kernel.dao.SQLTools.SQLString("")+",a.branchcode) as branchcode, a.outletcode, "+red.kernel.dao.SQLTools.SQLString("")+" as departmentcode, a.vat_businesspartnercode, if(a.init_type="+red.kernel.dao.SQLTools.SQLString("Y")+","+red.kernel.dao.SQLTools.SQLString("")+",a.internalorder) as internalorder, if(a.init_type="+red.kernel.dao.SQLTools.SQLString("Y")+","+red.kernel.dao.SQLTools.SQLString("")+",a.projectno) as projectno,if(h.dr="+red.kernel.dao.SQLTools.SQLString("amount")+",a.amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("discount_amount")+",a.sales_discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("extra_discount_amount")+",a.extra_discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("cash_discount_amount")+",a.sales_discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",a.vat_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",a.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust")+",a.positive_adjust,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust")+",a.negative_adjust,if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_exchangerate")+",a.positive_adjust_from_exchangerate,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_exchangerate")+",a.negative_adjust_from_exchangerate,if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_other")+",a.positive_adjust_from_other,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_other")+",a.negative_adjust_from_other,if(h.dr="+red.kernel.dao.SQLTools.SQLString("payment_medium_amount")+",a.payment_medium_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("fee_amount")+",abs(a.payment_fee_amount),0)))))))))))))))*(if(a.exchange_rate=0,1,a.exchange_rate)) as dr,if(h.cr="+red.kernel.dao.SQLTools.SQLString("amount")+",a.amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("discount_amount")+",a.sales_discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("extra_discount_amount")+",a.extra_discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("cash_discount_amount")+",a.sales_discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",a.vat_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",a.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust")+",a.positive_adjust,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust")+",a.negative_adjust,if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_exchangerate")+",a.positive_adjust_from_exchangerate,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_exchangerate")+",a.negative_adjust_from_exchangerate,if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_other")+",a.positive_adjust_from_other,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_other")+",a.negative_adjust_from_other,if(h.cr="+red.kernel.dao.SQLTools.SQLString("payment_medium_amount")+",a.payment_medium_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("fee_amount")+",abs(a.payment_fee_amount),0)))))))))))))))*(if(a.exchange_rate=0,1,a.exchange_rate)) as cr,if(h.dr="+red.kernel.dao.SQLTools.SQLString("amount")+",a.amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("discount_amount")+",a.sales_discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("extra_discount_amount")+",a.extra_discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("cash_discount_amount")+",a.sales_discount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",a.vat_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",a.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust")+",a.positive_adjust,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust")+",a.negative_adjust,if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_exchangerate")+",a.positive_adjust_from_exchangerate,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_exchangerate")+",a.negative_adjust_from_exchangerate,if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_other")+",a.positive_adjust_from_other,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_other")+",a.negative_adjust_from_other,if(h.dr="+red.kernel.dao.SQLTools.SQLString("payment_medium_amount")+",a.payment_medium_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("fee_amount")+",abs(a.payment_fee_amount),0))))))))))))))) as doc_dr,if(h.cr="+red.kernel.dao.SQLTools.SQLString("amount")+",a.amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("discount_amount")+",a.sales_discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("extra_discount_amount")+",a.extra_discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("cash_discount_amount")+",a.sales_discount_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",a.vat_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",a.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust")+",a.positive_adjust,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust")+",a.negative_adjust,if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_exchangerate")+",a.positive_adjust_from_exchangerate,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_exchangerate")+",a.negative_adjust_from_exchangerate,if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_other")+",a.positive_adjust_from_other,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_other")+",a.negative_adjust_from_other,if(h.cr="+red.kernel.dao.SQLTools.SQLString("payment_medium_amount")+",a.payment_medium_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("fee_amount")+",abs(a.payment_fee_amount),0))))))))))))))) as doc_cr, "+red.kernel.dao.SQLTools.SQLString("")+" as internal_refdoctype, "+red.kernel.dao.SQLTools.SQLString("")+" as internal_refdocno from rvrv a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate($M.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join departmentdepartment m on a.departmentid=m.id left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+" or (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("N")+" and a.document_categoryid=h.document_categoryid)) left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" group by h.detailorderno having glaccountcode is not null and (dr<>0 or cr<>0) order by accountside desc, i.code) union ( select b.detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, ifnull(b.itemcategorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as itemcategory, if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, k.auto_confirm, f.code as materialgroupcode, f.name as materialgroupname, b.materialcode, b.materialname, ifnull(j.branchcode,a.branchcode) as branchcode, ifnull(j.outletcode,a.outletcode) as outletcode, "+red.kernel.dao.SQLTools.SQLString("")+" as departmentcode, ifnull(j.vat_businesspartnercode,a.payer_businesspartnerCode) as vat_businesspartnercode, ifnull(a.internalorder,"+red.kernel.dao.SQLTools.SQLString("")+") as internalorder, ifnull(a.projectno,"+red.kernel.dao.SQLTools.SQLString("")+") as projectno ,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("pay_amount")+",b.pay_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("unpaid_amount")+",b.unpaid_amount,0)))))*(if(a.exchange_rate=0,1,a.exchange_rate)) as dr ,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("pay_amount")+",b.pay_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("unpaid_amount")+",b.unpaid_amount,0)))))*(if(a.exchange_rate=0,1,a.exchange_rate)) as cr,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("pay_amount")+",b.pay_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("unpaid_amount")+",b.unpaid_amount,0))))) as doc_dr ,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("pay_amount")+",b.pay_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("unpaid_amount")+",b.unpaid_amount,0))))) as doc_cr, if(b.flow_refdoctype="+red.kernel.dao.SQLTools.SQLString("")+",a.txtype,b.flow_refdoctype) as internal_refdoctype, if(b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString("")+",a.txno,b.flow_refdocno) as internal_refdocno from rvrv a left join rvrvmaterialitem b on a.id=b.rvid left join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join gltypegltype k on f.gltypeid=k.id left join arar j on b.flow_refdoctype=j.txtype and b.flow_refdocno=j.txno left join apap p on b.flow_refdoctype=p.txtype and b.flow_refdocno=p.txno left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate($M.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" and a.movementtypeid=x.movementtypeid order by x.effectivedate desc limit 1) left join departmentdepartment m on a.departmentid=m.id left join glprocessformatglprocessformatgltypeitem h on g.id=h.glprocessformatid and ((j.movementtypeid=h.previous_movementtypeid or p.movementtypeid=h.previous_movementtypeid) or (h.previous_movementtypeid=0))and f.gltypeid=h.gltypeid and h.itemcategoryCode=b.itemcategoryCode and (trim(h.departmenttype)="+red.kernel.dao.SQLTools.SQLString("")+" or h.departmenttype=m.departmenttype) and (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+" or (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("N")+" and a.document_categoryid=h.document_categoryid)) left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,i")+"group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by b.detailorderno, h.gltypecode, accountside desc, i.code ) union ( select b.detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, ifnull(b.itemcategorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as itemcategory, "+red.kernel.dao.SQLTools.SQLString("cr")+" as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm , "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupname, "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname, a.branchcode, a.outletcode, "+red.kernel.dao.SQLTools.SQLString("")+" as departmentcode, if(b.payeeCode="+red.kernel.dao.SQLTools.SQLString("")+",a.vat_businesspartnercode,b.payeeCode) as vat_businesspartnercode, "+red.kernel.dao.SQLTools.SQLString("")+" as internalorder, "+red.kernel.dao.SQLTools.SQLString("")+" as projectno, b.medium_amount*(if(a.exchange_rate=0,1,a.exchange_rate)) as dr, 0*(if(a.exchange_rate=0,1,a.exchange_rate)) as cr, b.medium_amount as doc_dr, 0 as doc_cr, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a left join rvrvpaymentitem b on a.id=b.rvid left join receivemethodreceivemethod c on b.receivemethodid=c.id left join glaccountglaccount i on c.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,i")+" ) union ( select b.detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, ifnull(b.itemcategorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as itemcategory, if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, k.auto_confirm, f.code as materialgroupcode, f.name as materialgroupname, b.materialcode, b.materialname, ifnull(j.branchcode,"+red.kernel.dao.SQLTools.SQLString("")+") as branchcode, ifnull(j.outletcode,a.outletcode) as outletcode, "+red.kernel.dao.SQLTools.SQLString("")+" as departmentcode, j.vat_businesspartnercode, j.internalorder, j.projectno ,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("witholdingtax_amount")+",b.witholdingtax_amount,0))))*(if(a.exchange_rate=0,1,a.exchange_rate)) as dr ,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("witholdingtax_amount")+",b.witholdingtax_amount,0))))*(if(a.exchange_rate=0,1,a.exchange_rate)) as cr ,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("witholdingtax_amount")+",b.witholdingtax_amount,0)))) as doc_dr ,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("witholdingtax_amount")+",b.witholdingtax_amount,0)))) as doc_cr , b.parent_refdoctype as internal_refdoctype, b.parent_refdocno as internal_refdocno from rvrv a left join rvrvcreditnoteitem b on a.id=b.rvid left join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join gltypegltype k on f.gltypeid=k.id left join arar j on b.parent_refdoctype=j.txtype and b.parent_refdocno=j.txno left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate($M.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatgltypeitem h on g.id=h.glprocessformatid and ((j.movementtypeid=h.previous_movementtypeid) or (h.previous_movementtypeid=0)) and f.gltypeid=h.gltypeid and h.itemcategoryCode=b.itemcategoryCode and (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+" or (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("N")+" and a.document_categoryid=h.document_categoryid)) left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,k,d,g,l,i")+" group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr<>0 or cr<>0) order by b.detailorderno, accountside desc, i.code ) union ( select b.detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, ifnull(b.itemcategorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as itemcategory, "+red.kernel.dao.SQLTools.SQLString("cr")+" as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm, "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupname, "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname, "+red.kernel.dao.SQLTools.SQLString("")+" as branchcode, a.outletcode, "+red.kernel.dao.SQLTools.SQLString("")+" as departmentcode, ifnull(b.witholdingtax_customercode,"+red.kernel.dao.SQLTools.SQLString("")+") as vat_businesspartnercode, "+red.kernel.dao.SQLTools.SQLString("")+" as internalorder, "+red.kernel.dao.SQLTools.SQLString("")+" as projectno, b.witholdingtax_amount*(if(a.exchange_rate=0,1,a.exchange_rate)) as dr, 0*(if(a.exchange_rate=0,1,a.exchange_rate)) as cr, b.witholdingtax_amount as doc_dr, 0 as doc_cr, "+red.kernel.dao.SQLTools.SQLString("")+" as internal_refdoctype, "+red.kernel.dao.SQLTools.SQLString("")+" as internal_refdocno from rvrv a left join rvrvwitholdingtaxitem b on a.id=b.rvid left join businesspartnerbusinesspartner c on b.witholdingtax_vendorid=c.id left join witholdingtaxformatwitholdingtaxformat d on d.code=(select x.code from witholdingtaxformatwitholdingtaxformat x where x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate($M.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join witholdingtaxformatwitholdingtaxformattaxformatitem e on d.id=e.witholdingtaxformatid and b.witholdingtaxid=e.witholdingtaxid and c.businesspartnertypeid=e.businesspartnertypeid left join glaccountglaccount i on e.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,d,i")+" ) union ( select b.detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, ifnull(b.itemcategorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as itemcategory, if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, k.auto_confirm, f.code as materialgroupcode, f.name as materialgroupname, b.materialcode, b.materialname, ifnull(j.branchcode,"+red.kernel.dao.SQLTools.SQLString("")+") as branchcode, a.outletcode, "+red.kernel.dao.SQLTools.SQLString("")+" as departmentcode, j.vat_businesspartnercode, j.internalorder, j.projectno ,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,0)))*(if(a.exchange_rate=0,1,a.exchange_rate)) as dr ,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,0)))*(if(a.exchange_rate=0,1,a.exchange_rate)) as cr,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,0))) as doc_dr ,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,0))) as doc_cr, b.flow_refdoctype as internal_refdoctype, b.flow_refdocno as internal_refdocno from rvrv a left join rvrvprepaiditem b on a.id=b.rvid left join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join gltypegltype k on f.gltypeid=k.id left join arar j on b.flow_refdoctype=j.txtype and b.flow_refdocno=j.txno left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate($M.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatgltypeitem h on g.id=h.glprocessformatid and f.gltypeid=h.gltypeid and h.itemcategoryCode=b.itemcategoryCode and (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+" or (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("N")+" and a.document_categoryid=h.document_categoryid)) left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,k,d,g,l,i")+" group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr<>0 or cr<>0) order by b.detailorderno, accountside desc, i.code ) union ( select b.detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, ifnull(b.itemcategorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as itemcategory, if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, k.auto_confirm, f.code as materialgroupcode, f.name as materialgroupname, b.materialcode, b.materialname, ifnull(j.branchcode,"+red.kernel.dao.SQLTools.SQLString("")+") as branchcode, "+red.kernel.dao.SQLTools.SQLString("")+" as outletcode, ifnull(j.departmentcode,"+red.kernel.dao.SQLTools.SQLString("")+") as departmentcode, j.vat_businesspartnercode, j.internalorder, j.projectno , if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,0)*(if(a.exchange_rate=0,1,a.exchange_rate)) as dr , if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,0)*(if(a.exchange_rate=0,1,a.exchange_rate)) as cr, if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,0) as doc_dr , if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,0) as doc_cr, b.flow_refdoctype as internal_refdoctype, b.flow_refdocno as internal_refdocno from rvrv a left join rvrvarapnettingitem b on a.id=b.rvid left join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join gltypegltype k on f.gltypeid=k.id left join apap j on b.flow_refdoctype=j.txtype and b.flow_refdocno=j.txno left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate($M.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatgltypeitem h on g.id=h.glprocessformatid and ((j.movementtypeid=h.previous_movementtypeid) or (h.previous_movementtypeid=0)) and f.gltypeid=h.gltypeid and h.itemcategoryCode=b.itemcategoryCode and (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+" or (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("N")+" and a.document_categoryid=h.document_categoryid)) left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,k,d,g,l,i")+" group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr<>0 or cr<>0) order by b.detailorderno, accountside desc, i.code )) as gl group by gl.detailorderno, gl.itemcategory, gl.glaccountcode, gl.branchcode, gl.outletcode, gl.departmentcode, gl.vat_businesspartnercode having gl.glaccountcode <>"+red.kernel.dao.SQLTools.SQLString("")+" and abs(dr)>0 or abs(cr)>0 order by gl.accountside desc, gl.glaccountcode, gl.detailorderno", "")` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| refdetailorderno | `$RESULT.getInt("detailorderno")` |  |  |
| dramount | `$RESULT.getDouble("dr")` |  |  |
| cramount | `$RESULT.getDouble("cr")` |  |  |
| internalorder | `$RESULT.getString("internalorder")` |  |  |
| projectno | `$RESULT.getString("projectno")` |  |  |
| auto_confirm | `$RESULT.getInt("auto_confirm")` |  |  |
| internal_refdoctype | `$RESULT.getString("internal_refdoctype")` |  |  |
| internal_refdocno | `$RESULT.getString("internal_refdocno")` |  |  |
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

- **ตารางลูก `ProfitCenterGLItem`** (คัดลอกทั้งตาราง)

## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("username`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("Code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("Name`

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
