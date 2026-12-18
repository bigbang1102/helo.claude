# mapping F_32_03_04_Create_RV_from_CLR

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_32_03_04_Create_RV_from_CLR.xml`

- จาก `-` → `Rv`
- data-from-expression: `QUERYDATA("select clr.id, clr.txtype, clr.txno, clr.txdate, ar.businesspartnercode, ar.businesspartnername, ar.vat_type, ar.businesspartner_taxid, ar.businesspartner_vatbranch, ar.businesspartner_address, ar.businesspartner_city, ar.businesspartner_zipcode, ar.businesspartner_country, ar.businesspartner_tel , ar.is_vat, ar.contact_addressbook_name, ar.contact_position, ar.contact_addressbook_address, ar.contact_addressbook_tel, ar.currencycode , ar.payer_businesspartnercode, ar.payer_businesspartnername, ar.vat_businesspartnercode, ar.vat_businesspartnername, ar.vat_businesspartner_name, ar.vat_businesspartner_vatbranch, ar.vat_businesspartner_address, ar.vat_businesspartner_city, ar.vat_businesspartner_zipcode, ar.vat_businesspartner_tel, ar.vat_businesspartner_country, ar.vat_businesspartner_vatbranch from clrclr clr inner join clrclrreferenceitem clritem on clr.id=clritem.clrid left join salestaxinvoicesalestaxinvoice stx on clritem.flow_refdocno=stx.txno left join salestaxinvoicesalestaxinvoicematerialitem stxitem on stx.id=stxitem.salestaxinvoiceid and clritem.flow_refdetailorderno=stxitem.detailorderno inner join arar ar on stxitem.flow_refdocno=ar.txno where clr.txno='" + $M.getString("txNo") + "' group by clr.txno ","")`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Rv`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `RV` |  |
| txDate | `$M.getString("txDate")` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| parent_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| parent_refdocno | `$M.getString("flow_refdocno")` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| role_destination |  | `autoaction` |  |
| vat_type | `$MITEM.getString("vat_type")` |  |  |
| init_type |  | `Y` |  |
| businesspartner_taxid | `$MITEM.getString("businesspartner_taxid")` |  |  |
| businesspartner_vatbranch | `$MITEM.getString("businesspartner_vatbranch")` |  |  |
| businesspartner_address | `$MITEM.getString("businesspartner_address")` |  |  |
| businesspartner_city | `$MITEM.getString("businesspartner_city")` |  |  |
| businesspartner_zipcode | `$MITEM.getString("businesspartner_zipcode")` |  |  |
| businesspartner_country | `$MITEM.getString("businesspartner_country")` |  |  |
| businesspartner_tel | `$MITEM.getString("businesspartner_tel")` |  |  |
| vat_businesspartner_name | `$MITEM.getString("vat_businesspartner_name")` |  |  |
| vat_businesspartner_taxid | `$MITEM.getString("businesspartner_taxid")` |  |  |
| vat_businesspartner_vatbranch | `$MITEM.getString("vat_businesspartner_vatbranch")` |  |  |
| vat_businesspartner_address | `$MITEM.getString("vat_businesspartner_address")` |  |  |
| vat_businesspartner_city | `$MITEM.getString("vat_businesspartner_city")` |  |  |
| vat_businesspartner_zipcode | `$MITEM.getString("vat_businesspartner_zipcode")` |  |  |
| vat_businesspartner_country | `$MITEM.getString("vat_businesspartner_country")` |  |  |
| vat_businesspartner_tel | `$MITEM.getString("vat_businesspartner_tel")` |  |  |
| is_vat | `$MITEM.getString("is_vat")` |  |  |
| contact_addressbook_name | `$MITEM.getString("contact_addressbook_name")` |  |  |
| contact_position | `$MITEM.getString("contact_position")` |  |  |
| contact_addressbook_address | `$MITEM.getString("contact_addressbook_address")` |  |  |
| contact_addressbook_tel | `$MITEM.getString("contact_addressbook_tel")` |  |  |
| positive_adjust | `$M.{"positive_adjust"}` |  |  |
| negative_adjust | `$M.{"negative_adjust"}` |  |  |
| positive_adjust_from_exchangerate | `$M.{"positive_adjust_from_exchangerate"}` |  |  |
| negative_adjust_from_exchangerate | `$M.{"negative_adjust_from_exchangerate"}` |  |  |
| positive_adjust_from_other | `$M.{"positive_adjust_from_other"}` |  |  |
| negative_adjust_from_other | `$M.{"negative_adjust_from_other"}` |  |  |
| branchCode | `$M.getString("branchCode")` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "RV" , $M.{"movementtypeCode"})` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| createbyName | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")` |  |  |
| currencyCode | `$MITEM.getString("currencyCode")` |  |  |
| businesspartnerCode | `$MITEM.getString("businesspartnercode")` |  |  |
| businesspartnerName | `$MITEM.getString("businesspartnername")` |  |  |
| payer_businesspartnerCode | `$MITEM.getString("payer_businesspartnercode")` |  |  |
| payer_businesspartnerName | `$MITEM.getString("payer_businesspartnername")` |  |  |
| vat_businesspartnerCode | `$MITEM.getString("vat_businesspartnercode")` |  |  |
| vat_businesspartnerName | `$MITEM.getString("vat_businesspartnername")` |  |  |
| document_categoryCode | `red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "RV" , $M.{"document_categoryCode"})` |  |  |

- **ตารางลูก `BillingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** ← แถวต้นทาง = `QUERYDATA("select ifnull(a.netamount_after_vat+a.positive_adjust-a.negative_adjust+a.positive_adjust_from_other-a.negative_adjust_from_other,0) as medium_amount from clrclr a where a.txno='" + $M.getString("txNo") + "' " ,"")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| paymedium_date | `$M.getDate("txDate")` |  |  |
| medium_amount | `$ITEM.getDouble("medium_amount")` |  |  |
| status |  | `0` |  |
| receivemethodCode | `$VG.getString("RV_CLEAR_SETTLEMENT_RECEIVEMETHODCODE")` |  |  |
| itemcategoryCode |  | `IC_020` |  |

- **ตารางลูก `ReferenceTaxInvoiceItem`** ← แถวต้นทาง = `QUERYDATA("select clr_invoice.netamount_after_vat, clr_invoice.unpaid_amount,clr_invoice.flow_refdoctype,clr_invoice.flow_refdocno ,stx.taxinvoice_vendorCode, stx.taxinvoice_customerCode, stx.flow_refdoctype as flow_type_stx, stx.flow_refdocno as flow_no_stx,stx.txno from clrclr clr left join clrclrinvoiceitem clr_invoice on clr.id=clr_invoice.clrid left join salestaxinvoicesalestaxinvoice stx on stx.txno=clr_invoice.flow_refdocno where clr.txno='" + $M.getString("txNo") + "'","")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| taxinvoice_txno | `$ITEM.getString("flow_refdocno")` |  |  |
| netamount_after_vat | `$ITEM.getString("netamount_after_vat")` |  |  |
| unpaid_amount | `$ITEM.getString("unpaid_amount")` |  |  |
| pay_amount | `$ITEM.getString("netamount_after_vat")` |  |  |
| pay_status |  | `0` |  |
| flow_refdoctype | `$ITEM.getString("flow_type_stx")` |  |  |
| flow_refdocno | `$ITEM.getString("flow_no_stx")` |  |  |
| parent_refdoctype | `$ITEM.getString("flow_refdoctype")` |  |  |
| parent_refdocno | `$ITEM.getString("flow_refdocno")` |  |  |
| taxinvoice_vendorCode | `$ITEM.getString("taxinvoice_vendorCode")` |  |  |
| customerCode | `$ITEM.getString("taxinvoice_customerCode")` |  |  |
| itemcategoryCode |  | `IC_018` |  |

- **ตารางลูก `WitholdingTaxItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PrepaidItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ClearingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CLRItem`** ← แถวต้นทาง = `QUERYDATA("select a.txtype, a.txno, b.detailorderno, b.flow_refdetailorderno, b.taxinvoice_txno, b.taxinvoice_txdate, b.netamount_after_vat, b.unpaid_amount, b.parent_refdoctype, b.parent_refdocno from clrclr a left join clrclrreferencetaxinvoiceitem b on a.id=b.clrid where a.txno='" + $M.getString("txNo") + "' order by a.txno, b.detailorderno", "")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| taxinvoice_txno | `$ITEM.getString("taxinvoice_txno")` |  |  |
| taxinvoice_txdate | `$ITEM.getDate("taxinvoice_txdate")` |  |  |
| netamount_after_vat | `$ITEM.getDouble("netamount_after_vat")` |  |  |
| unpaid_amount | `$ITEM.getDouble("unpaid_amount")` |  |  |
| flow_refdoctype | `$ITEM.getString("txtype")` |  |  |
| flow_refdocno | `$ITEM.getString("txno")` |  |  |
| parent_refdoctype | `$ITEM.getString("parent_refdoctype")` |  |  |
| parent_refdocno | `$ITEM.getString("parent_refdocno")` |  |  |
| refdetailorderno | `$ITEM.getInt("refdetailorderno")` |  |  |
| clr_amount | `$ITEM.getDouble("unpaid_amount")` |  |  |
| clr_status | `$ITEM.getInt("detailorderno")` |  |  |

- **ตารางลูก `DepositItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `$VG.getString("CREATE_STX_BY_MATERIALITEM").indexOf("AR4")>=0?(QUERYDATA("select round(left(G.discount_value,locate('%',G.discount_value)-1),2) as gp, round(left(G.vat_value,locate('%',G.vat_value)-1),2) as vat_rate , G.vat_value,0 as pay_amount, G.detailorderno , G.materialcode as materialcode, G.itemcategorycode,E.txno,E.txtype,(s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount)) as netamount_after_vat,RO"+"UND((((s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount))*(round(left(g.VAT_VALUE,locate('%',g.VAT_VALUE)-1),2)))/(100+(round(left(g.VAT_VALUE,locate('%',g.VAT_VALUE)-1),2)))),5) as vat_amount,((s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount))-(RO"+"UND((((s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount))*(round(left(g.VAT_VALUE,locate('%',g.VAT_VALUE)-1),2)))/(100+(round(left(g.VAT_VALUE,locate('%',g.VAT_VALUE)-1),2)))),5))) as netamount_before_vat,(s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount)) as unpaid from clrclr A left join clrclrreferencetaxinvoiceitem z on A.id=z.clrid left join salestaxinvoicesalestaxinvoice C on z.flow_refdocno=C.txno left join salestaxinvoicesalestaxinvoicematerialitem D on C.id=D.salestaxinvoiceid and z.flow_refdetailorderno=D.detailorderno left join arar E on D.flow_refdocno=E.txno left join ararmaterialitem G on E.id=G.arid and D.flow_refdetailorderno=G.detailorderno where ((G.status<>'0' or E.movementtypecode='AR-20') and E.txtype<>'AR5') and z.status<>0 and A.txno = '" + $M.getString("txNo") + "' group by E.txno,g.detailorderno order by E.txno,G.detailorderno ","")):(QUERYDATA("select round(left(F.discount_value,locate('%',f.discount_value)-1),2) as gp, round(left(F.vat_value,locate('%',f.vat_value)-1),2) as vat_rate , F.vat_value,0 as pay_amount, G.detailorderno , G.materialcode as materialcode, F.itemcategorycode,E.txno,E.txtype,(s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount)) as netamount_after_vat,RO"+"UND((((s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount))*(round(left(g.VAT_VALUE,locate('%',g.VAT_VALUE)-1),2)))/(100+(round(left(g.VAT_VALUE,locate('%',g.VAT_VALUE)-1),2)))),5) as vat_amount,((s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount))-(RO"+"UND((((s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount))*(round(left(g.VAT_VALUE,locate('%',g.VAT_VALUE)-1),2)))/(100+(round(left(g.VAT_VALUE,locate('%',g.VAT_VALUE)-1),2)))),5))) as netamount_before_vat,(s"+"um(z.netamount_after_vat)-s"+"um(z.pay_amount)) as unpaid from clrclr A left join clrclrreferencetaxinvoiceitem z on A.id=z.clrid left join salestaxinvoicesalestaxinvoice C on z.flow_refdocno=C.txno left join salestaxinvoicesalestaxinvoicematerialitem D on C.id=D.salestaxinvoiceid and z.flow_refdetailorderno=D.detailorderno left join arar E on D.flow_refdocno=E.txno left join ararreferenceitem F on E.id=F.arid and D.flow_refdetailorderno=F.detailorderno left join ararmaterialitem G on F.arid=G.arid and F.material_detailorderno=G.detailorderno where ((F.status<>'0' or E.movementtypecode='AR-20') and E.txtype<>'AR5') and z.status<>0 and A.txno = '" + $M.getString("txNo") + "' group by E.txno,F.material_detailorderno order by E.txno,G.detailorderno ",""))` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| netamount_before_vat | `$ITEM.{"netamount_before_vat"}` |  |  |
| vat_value | `$ITEM.{"vat_value"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| netamount_after_vat | `$ITEM.{"netamount_after_vat"}` |  |  |
| status |  | `1` |  |
| unpaid_amount | `$ITEM.{"unpaid"}` |  |  |
| pay_amount | `$ITEM.{"netamount_after_vat"}` |  |  |
| flow_refdoctype | `$ITEM.{"txtype"}` |  |  |
| flow_refdocno | `$ITEM.{"txno"}` |  |  |
| flow_refdetailorderno | `$ITEM.{"detailorderno"}` |  |  |
| materialCode | `$ITEM.{"materialcode"}` |  |  |
| itemcategoryCode | `$ITEM.{"itemcategorycode"}` |  |  |

- **ตารางลูก `CreditNoteItem`** ← แถวต้นทาง = `QUERYDATA("select clr_ar.TAXINVOICE_TXNO,clr_ar.TAXINVOICE_TXDATE,clr_ar.NETAMOUNT_AFTER_VAT,clr_ar.UNPAID_AMOUNT,clr_ar.FLOW_REFDOCTYPE,clr_ar.FLOW_REFDOCNO, stx_mat.DETAILORDERNO,clr_ar.PARENT_REFDOCTYPE,clr_ar.PARENT_REFDOCNO,stx_mat.MATERIALCODE,stx_mat.MATERIALNAME,stx_mat.NETAMOUNT_BEFORE_VAT,stx_mat.VAT_AMOUNT from clrclr clr left join clrclraritem clr_ar on clr.id=clr_ar.CLRID LEFT JOIN salestaxinvoicesalestaxinvoice stx on stx.TXNO=clr_ar.FLOW_REFDOCNO left join salestaxinvoicesalestaxinvoicematerialitem stx_mat on stx.id=stx_mat.SALESTAXINVOICEID where clr_ar.FLOW_REFDETAILORDERNO=stx_mat.DETAILORDERNO and clr_ar.status<>0 and clr.txno = '" + $M.getString("txNo") + "' order by clr_ar.TAXINVOICE_TXNO","")` 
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
| remain_amount |  | `0` |  |
| parent_refdoctype | `$ITEM.getString("PARENT_REFDOCTYPE")` |  |  |
| parent_refdocno | `$ITEM.getString("PARENT_REFDOCNO")` |  |  |
| materialCode | `$ITEM.getString("MATERIALCODE")` |  |  |
| materialName | `$ITEM.getString("MATERIALNAME")` |  |  |
| itemcategoryCode | `"IC_021"` |  |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`, `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name`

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

