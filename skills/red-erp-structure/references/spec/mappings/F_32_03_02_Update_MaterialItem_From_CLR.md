# mapping F_32_03_02_Update_MaterialItem_From_CLR

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_32_03_02_Update_MaterialItem_From_CLR.xml`

- จาก `-` → `Rv`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Rv`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| vat_type | `QUERYDATA("select A.vat_type from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.vat_type from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("vat_type"):""` |  |  |
| businesspartner_taxid | `QUERYDATA("select A.businesspartner_taxid from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.businesspartner_taxid from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("businesspartner_taxid"):""` |  |  |
| businesspartner_vatbranch | `QUERYDATA("select A.businesspartner_vatbranch from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.businesspartner_vatbranch from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("businesspartner_vatbranch"):""` |  |  |
| businesspartner_address | `QUERYDATA("select A.businesspartner_address from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.businesspartner_address from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("businesspartner_address"):""` |  |  |
| businesspartner_city | `QUERYDATA("select A.businesspartner_city from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.businesspartner_city from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("businesspartner_city"):""` |  |  |
| businesspartner_zipcode | `QUERYDATA("select A.businesspartner_zipcode from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.businesspartner_zipcode from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("businesspartner_zipcode"):""` |  |  |
| businesspartner_country | `QUERYDATA("select A.businesspartner_country from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.businesspartner_country from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("businesspartner_country"):""` |  |  |
| businesspartner_tel | `QUERYDATA("select A.businesspartner_tel from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.businesspartner_tel from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("businesspartner_tel"):""` |  |  |
| vat_businesspartner_name | `QUERYDATA("select A.vat_businesspartner_name from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.vat_businesspartner_name from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("vat_businesspartner_name"):""` |  |  |
| vat_businesspartner_taxid | `QUERYDATA("select A.businesspartner_taxid from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.businesspartner_taxid from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("businesspartner_taxid"):""` |  |  |
| vat_businesspartner_vatbranch | `QUERYDATA("select A.businesspartner_vatbranch from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.businesspartner_vatbranch from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("businesspartner_vatbranch"):""` |  |  |
| vat_businesspartner_address | `QUERYDATA("select A.businesspartner_address from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.businesspartner_address from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("businesspartner_address"):""` |  |  |
| vat_businesspartner_city | `QUERYDATA("select A.businesspartner_city from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.businesspartner_city from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("businesspartner_city"):""` |  |  |
| vat_businesspartner_zipcode | `QUERYDATA("select A.businesspartner_zipcode from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.businesspartner_zipcode from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("businesspartner_zipcode"):""` |  |  |
| vat_businesspartner_country | `QUERYDATA("select A.businesspartner_country from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.businesspartner_country from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("businesspartner_country"):""` |  |  |
| vat_businesspartner_tel | `QUERYDATA("select A.businesspartner_tel from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.businesspartner_tel from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("businesspartner_tel"):""` |  |  |
| is_vat | `QUERYDATA("select A.is_vat from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.is_vat from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("is_vat"):""` |  |  |
| contact_addressbook_name | `QUERYDATA("select A.contact_addressbook_name from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.contact_addressbook_name from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("contact_addressbook_name"):""` |  |  |
| contact_position | `QUERYDATA("select A.contact_position from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.contact_position from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("contact_position"):""` |  |  |
| contact_addressbook_address | `QUERYDATA("select A.contact_addressbook_address from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.contact_addressbook_address from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("contact_addressbook_address"):""` |  |  |
| contact_addressbook_tel | `QUERYDATA("select A.contact_addressbook_tel from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.contact_addressbook_tel from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("contact_addressbook_tel"):""` |  |  |
| currencyCode |  | `THB` |  |
| businesspartnerCode | `QUERYDATA("select A.vat_businesspartnercode from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.vat_businesspartnercode from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("vat_businesspartnercode"):""` |  |  |
| businesspartnerName | `QUERYDATA("select A.vat_businesspartnername from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.vat_businesspartnername from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("vat_businesspartnername"):""` |  |  |
| payer_businesspartnerCode | `QUERYDATA("select A.payer_businesspartnercode from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.payer_businesspartnercode from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("payer_businesspartnercode"):""` |  |  |
| payer_businesspartnerName | `QUERYDATA("select A.payer_businesspartnername from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.payer_businesspartnername from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("payer_businesspartnername"):""` |  |  |
| vat_businesspartnerCode | `QUERYDATA("select A.vat_businesspartnercode from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.vat_businesspartnercode from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("vat_businesspartnercode"):""` |  |  |
| vat_businesspartnerName | `QUERYDATA("select A.vat_businesspartnername from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").size()>0?((Model)QUERYDATA("select A.vat_businesspartnername from arar A where A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"parent_refdocno") , "\|"),"").get(0)).getProperty("vat_businesspartnername"):""` |  |  |

- **ตารางลูก `BillingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReferenceTaxInvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `WitholdingTaxItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PrepaidItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ClearingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CLRItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepositItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `QUERYDATA("select round(left(F.discount_value,locate('%',f.discount_value)-1),2) as gp, round(left(F.vat_value,locate('%',f.vat_value)-1),2) as vat_rate , F.vat_value,0 as pay_amount, G.detailorderno , G.materialcode as materialcode, F.itemcategorycode,E.txno,E.txtype,(s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount)) as netamount_after_vat,RO"+"UND((((s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount))*(round(left(g.VAT_VALUE,locate('%',g.VAT_VALUE)-1),2)))/(100+(round(left(g.VAT_VALUE,locate('%',g.VAT_VALUE)-1),2)))),5) as vat_amount,((s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount))-(RO"+"UND((((s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount))*(round(left(g.VAT_VALUE,locate('%',g.VAT_VALUE)-1),2)))/(100+(round(left(g.VAT_VALUE,locate('%',g.VAT_VALUE)-1),2)))),5))) as netamount_before_vat,(s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount)) as unpaid from clrclr A left join clrclrreferencetaxinvoiceitem z on A.id=z.clrid left join salestaxinvoicesalestaxinvoice C on z.flow_refdocno=C.txno left join salestaxinvoicesalestaxinvoicematerialitem D on C.id=D.salestaxinvoiceid and z.flow_refdetailorderno=D.detailorderno left join arar E on D.flow_refdocno=E.txno left join ararreferenceitem F on E.id=F.arid and D.flow_refdetailorderno=F.detailorderno left join ararmaterialitem G on F.arid=G.arid and F.material_detailorderno=G.detailorderno where ((F.status<>'0' or E.movementtypecode='AR-20') and E.txtype<>'AR5') and z.status<>0 and A.txno in "+red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"flow_refdocno") , "\|")+" group by E.txno,F.material_detailorderno order by E.txno,G.DETAILORDERNO","")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_value | `$ITEM.{"vat_value"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| status |  | `1` |  |
| unpaid_amount | `$ITEM.{"unpaid"}` |  |  |
| pay_amount | `$ITEM.{"pay_amount"}` |  |  |
| flow_refdoctype | `$ITEM.{"txtype"}` |  |  |
| flow_refdocno | `$ITEM.{"txno"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"detailorderno"}` |  |  |
| materialCode | `$ITEM.{"materialcode"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategorycode"}` |  |  |

- **ตารางลูก `CreditNoteItem`** ← แถวต้นทาง = `QUERYDATA("select clr_ar.TAXINVOICE_TXNO,clr_ar.TAXINVOICE_TXDATE,clr_ar.NETAMOUNT_AFTER_VAT,clr_ar.UNPAID_AMOUNT,clr_ar.FLOW_REFDOCTYPE,clr_ar.FLOW_REFDOCNO, stx_mat.DETAILORDERNO,clr_ar.PARENT_REFDOCTYPE,clr_ar.PARENT_REFDOCNO,stx_mat.MATERIALCODE,stx_mat.MATERIALNAME,stx_mat.NETAMOUNT_BEFORE_VAT,stx_mat.VAT_AMOUNT from clrclr clr left join clrclraritem clr_ar on clr.id=clr_ar.CLRID LEFT JOIN salestaxinvoicesalestaxinvoice stx on stx.TXNO=clr_ar.FLOW_REFDOCNO left join salestaxinvoicesalestaxinvoicematerialitem stx_mat on stx.id=stx_mat.SALESTAXINVOICEID where clr_ar.FLOW_REFDETAILORDERNO=stx_mat.DETAILORDERNO and clr_ar.status<>0 and clr.txno in" +red.util.script.REDScriptCalculate.convertFieldToSqlIN( red.util.script.REDScriptCalculate.getValueListByModels($M.{"CLRItem"},"flow_refdocno") , "\|")+ " order by clr_ar.TAXINVOICE_TXNO","")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| creditnote_txno | `$ITEM.getString("TAXINVOICE_TXNO")` |  |  |
| creditnote_txdate | `$ITEM.getDate("TAXINVOICE_TXDATE")` |  |  |
| netamount_before_vat | `$ITEM.getDouble("NETAMOUNT_BEFORE_VAT")` |  |  |
| vat_amount | `$ITEM.getDouble("VAT_AMOUNT")` |  |  |
| netamount_after_vat | `$ITEM.getDouble("NETAMOUNT_AFTER_VAT")` |  |  |
| witholdingtax_amount |  | `1` |  |
| flow_refdoctype | `$ITEM.getString("FLOW_REFDOCTYPE")` |  |  |
| flow_refdocno | `$ITEM.getString("FLOW_REFDOCNO")` |  |  |
| flow_refdetailorderno | `$ITEM.getInt("DETAILORDERNO")` |  |  |
| remain_amount | `$ITEM.getDouble("UNPAID_AMOUNT")` |  |  |
| parent_refdoctype | `$ITEM.getString("PARENT_REFDOCTYPE")` |  |  |
| parent_refdocno | `$ITEM.getString("PARENT_REFDOCNO")` |  |  |
| materialCode | `$ITEM.getString("MATERIALCODE")` |  |  |
| materialName | `$ITEM.getString("MATERIALNAME")` |  |  |
| itemcategoryCode | `"IC_021"` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartner_taxid | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_vatbranch | (ชื่อเดียวกัน) |  | Y |  |
| businesspartner_address | (ชื่อเดียวกัน) |  | Y |  |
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
| businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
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
| witholdingtax_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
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

