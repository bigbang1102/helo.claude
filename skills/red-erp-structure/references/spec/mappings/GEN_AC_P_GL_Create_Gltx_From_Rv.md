# mapping GEN_AC_P_GL_Create_Gltx_From_Rv

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_GL_Create_Gltx_From_Rv.xml`

- จาก `-` → `Gltx`
- description: AC_Create_Gltx_From_Pv

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gltx`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType | `"Gltx"` |  |  |
| txDate | `$M.getDate("txDate")` |  |  |
| refDocNo | `$M.getString("refDocNo")` |  |  |
| refDocDate | `$M.getDate("refDocDate")` |  |  |
| remark | `$M.getString("remark")` |  |  |
| description | `$M.getString("remark").equals("")?(($F.getModel("BusinessdocumentattributeFacade",$M.getString("txType"))!=null&&$F.getModel("BusinessdocumentattributeFacade",$M.getString("txType")).getProperty("AttributeItem[attributenameCode=GLTX_DESC]")!=null)?eval($F.getModel("BusinessdocumentattributeFacade",$M.getString("txType")).getProperty("AttributeItem[attributenameCode=GLTX_DESC]").getString("value")):$M.getString("remark")):$M.getString("remark")` |  |  |
| accountfiscalyear | `($F.getModel("AccountfiscalyearFacade", ""+($M.getDate("txDate").getYear()+1900))!=null)?($F.getModel("AccountfiscalyearFacade", ""+($M.getDate("txDate").getYear()+1900)).getProperty("PeriodItem[month="+($M.getProperty("txDate").getMonth()+1)+"]").getInt("year")):(($M.getProperty("txDate")).getYear()+1900)` |  |  |
| period | `($F.getModel("AccountfiscalyearFacade", ""+($M.getDate("txDate").getYear()+1900))!=null)?($F.getModel("AccountfiscalyearFacade", ""+($M.getDate("txDate").getYear()+1900)).getProperty("PeriodItem[month="+($M.getDate("txDate").getMonth()+1)+"]").getInt("periodno")):($M.getDate("txDate").getMonth()+1)` |  |  |
| postingtype |  | `A` |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| flow_refdocdate | `$M.getDate("txDate")` |  |  |
| internal_refdocdate | `$M.getDate("txDate")` |  |  |
| journalCode | `((Model)QUERYDATA("select ifnull(f.code,'') as journalcode, ifnull(f.name,'') as journalname from rvrv a left join businessdocumentattributebusinessdocumentattribute b on a.txtype=b.code left join businessdocumentattributebusinessdocumentattributeattributeitem c on b.id=c.businessdocumentattributeid left join attributenameattributename d on c.attributenameid=d.id left join glprocessformatglprocessformat e on c.value=e.name left join journaljournal f on e.journalid=f.id where a.txno='"+$M.getProperty("txNo")+"' and d.code='GL_FORMATTYPE' and e.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=c.value and x.effectivedate<='"+$M.getProperty("txDate")+"')","").get(0)).getString("journalcode")` |  |  |
| businesspartnerCode | `$M.getString("customerCode")` |  |  |
| businesspartnerName | `$M.getString("customerName")` |  |  |
| departmentCode | `$M.getString("departmentCode")` |  |  |
| departmentName | `$M.getString("departmentName")` |  |  |

- **ตารางลูก `SubledgerItem`** (คัดลอกทั้งตาราง)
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
| witholdingtax_year | `$ITEM.getInt("witholdingtax_year")` |  |  |
| witholdingtax_month | `$ITEM.getInt("witholdingtax_month")` |  |  |
| status |  | `1` |  |
| witholdingtax_vendorCode | `$ITEM.getString("witholdingtax_vendorCode")` |  |  |
| witholdingtax_vendorName | `$ITEM.getString("witholdingtax_vendorName")` |  |  |
| witholdingtaxCode | `$ITEM.getString("witholdingtaxCode")` |  |  |
| witholdingtaxName | `$ITEM.getString("witholdingtaxName")` |  |  |

- **ตารางลูก `PaymentItem`** ← แถวต้นทาง = `$M.getProperty("paymentItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| detailOrderNo | `$ITEM.getInt("detailOrderNo")` |  |  |
| cheque_lotno | `$ITEM.getString("cheque_lotno")` |  |  |
| paymedium_type | `$ITEM.getString("paymedium_type")` |  |  |
| paymedium_code | `$ITEM.getString("paymedium_code")` |  |  |
| paymedium_date | `$ITEM.getDate("paymedium_date")` |  |  |
| medium_amount | `$ITEM.getDouble("medium_amount")` |  |  |
| refno1 | `$ITEM.getString("refno1")` |  |  |
| refno2 | `$ITEM.getString("refno2")` |  |  |
| remark | `$ITEM.getString("remark")` |  |  |
| paymentmethodCode | `$ITEM.getString("paymentmethodCode")` |  |  |
| paymentmethodName | `$ITEM.getString("paymentmethodName")` |  |  |
| payeeCode | `$ITEM.getString("payeeCode")` |  |  |
| payeeName | `$ITEM.getString("payeeName")` |  |  |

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
| vat_year | `$ITEM.getDate("taxinvoice_txdate").getYear()+1900` |  |  |
| vat_month | `$ITEM.getDate("taxinvoice_txdate").getMonth()+1` |  |  |
| status |  | `1` |  |
| taxinvoice_vendorCode | `$ITEM.getString("taxinvoice_vendorCode")` |  |  |
| taxinvoice_vendorName | `$ITEM.getString("taxinvoice_vendorName")` |  |  |
| customerCode | `$ITEM.getString("customerCode")` |  |  |
| customerName | `$ITEM.getString("customerName")` |  |  |
| movementtypeCode | `$ITEM.getString("movementtypeCode")` |  |  |
| movementtypeName | `$ITEM.getString("movementtypeName")` |  |  |

- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `QUERYDATA("select detailorderno, movementtype, if(sum(gl.dr)>sum(gl.cr),'dr','cr') as accountside, gl.glaccountcode, gl.glaccountname , round(if(sum(gl.dr)>sum(gl.cr),sum(gl.dr)-sum(cr),0),2) as dr , round(if(sum(gl.cr)>sum(gl.dr),sum(gl.cr)-sum(dr),0),2) as cr from ( (select b.detailorderno, ifnull(j.code,'') as movementtype, if(h.dr<>'','dr','cr') as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname , if(h.dr='netamount_before_vat',b.netamount_before_vat,if(h.dr='netamount_after_vat',b.netamount_after_vat,if(h.dr='vat_amount',b.vat_amount,if(h.dr='pay_amount',b.pay_amount,if(h.dr='unpaid_amount',b.unpaid_amount,0))))) as dr , if(h.cr='netamount_before_vat',b.netamount_before_vat,if(h.cr='netamount_after_vat',b.netamount_after_vat,if(h.cr='vat_amount',b.vat_amount,if(h.cr='pay_amount',b.pay_amount,if(h.cr='unpaid_amount',b.unpaid_amount,0))))) as cr from rvrv a left join rvrvmaterialitem b on a.id=b.rvid left join materialmaterial c on b.materialid=c.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid left join attributenameattributename f on e.attributenameid=f.id left join glprocessformatglprocessformat g on e.value=g.name left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and b.movementtypeid=h.movementtypeid left join glaccountglaccount i on h.glaccountid=i.id left join movementtypemovementtype j on b.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' and f.code='gl_formattype' and g.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=e.value and x.effectivedate<='"+$M.getProperty("txDate")+"') group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by b.detailorderno, accountside desc, i.code ) union (select b.detailorderno, ifnull(j.code,'') as movementtype, if(h.dr<>'','dr','cr') as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname , if(h.dr='netamount_before_vat',b.netamount_before_vat,if(h.dr='netamount_after_vat',b.netamount_after_vat,if(h.dr='vat_amount',b.vat_amount,if(h.dr='pay_amount',b.pay_amount,if(h.dr='unpaid_amount',b.unpaid_amount,0))))) as dr , if(h.cr='netamount_before_vat',b.netamount_before_vat,if(h.cr='netamount_after_vat',b.netamount_after_vat,if(h.cr='vat_amount',b.vat_amount,if(h.cr='pay_amount',b.pay_amount,if(h.cr='unpaid_amount',b.unpaid_amount,0))))) as cr from rvrv a left join rvrvmaterialitem b on a.id=b.rvid left join materialmaterial c on b.materialid=c.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid left join attributenameattributename f on e.attributenameid=f.id left join glprocessformatglprocessformat g on e.value=g.name left join glprocessformatglprocessformatmaterialgroupglitem h on g.id=h.glprocessformatid and c.materialgroupid=h.materialgroupid and b.movementtypeid=h.movementtypeid left join glaccountglaccount i on h.glaccountid=i.id left join movementtypemovementtype j on b.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' and f.code='gl_formattype' and g.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=e.value and x.effectivedate<='"+$M.getProperty("txDate")+"') group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by b.detailorderno, accountside desc, i.code ) union (select b.detailorderno, ifnull(j.code,'') as movementtype, if(h.dr<>'','dr','cr') as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname , if(h.dr='netamount_before_vat',b.netamount_before_vat,if(h.dr='netamount_after_vat',b.netamount_after_vat,if(h.dr='vat_amount',b.vat_amount,if(h.dr='pay_amount',b.pay_amount,if(h.dr='unpaid_amount',b.unpaid_amount,0))))) as dr , if(h.cr='netamount_before_vat',b.netamount_before_vat,if(h.cr='netamount_after_vat',b.netamount_after_vat,if(h.cr='vat_amount',b.vat_amount,if(h.cr='pay_amount',b.pay_amount,if(h.cr='unpaid_amount',b.unpaid_amount,0))))) as cr from rvrv a left join rvrvmaterialitem b on a.id=b.rvid left join materialmaterial c on b.materialid=c.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid left join attributenameattributename f on e.attributenameid=f.id left join glprocessformatglprocessformat g on e.value=g.name left join glprocessformatglprocessformatmaterialgroupglitem h on g.id=h.glprocessformatid and c.materialgroupid=h.materialgroupid and b.movementtypeid=h.movementtypeid left join glaccountglaccount i on h.glaccountid=i.id left join movementtypemovementtype j on b.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' and f.code='gl_formattype' and g.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=e.value and x.effectivedate<='"+$M.getProperty("txDate")+"') group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by b.detailorderno, accountside desc, i.code ) union (select 0 as detailorderno, ifnull(j.code,'') as movementtype, 'cr' as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname, 0 as dr, a.sales_discount_amount as cr from rvrv a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid left join attributenameattributename f on e.attributenameid=f.id left join glprocessformatglprocessformat g on e.value=g.name left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and a.movementtypeid=h.movementtypeid left join glaccountglaccount i on h.glaccountid=i.id left join movementtypemovementtype j on a.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' and f.code='gl_formattype' and a.creditnote_amount<>0 and i.code is not null and i.code<>'' and g.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=e.value and x.effectivedate<='"+$M.getProperty("txDate")+"') ) union (select b.detailorderno, ifnull(j.code,'') as movementtype, 'cr' as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname, 0 as dr, b.medium_amount as cr from rvrv a left join rvrvpaymentitem b on a.id=b.rvid left join receivemethodreceivemethod c on b.receivemethodid=c.id left join glaccountglaccount i on c.glaccountid=i.id left join movementtypemovementtype j on a.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' ) union (select b.detailorderno, ifnull(j.code,'') as movementtype, if(h.dr<>'','dr','cr') as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname , if(h.dr='netamount_before_vat',b.netamount_before_vat,if(h.dr='netamount_after_vat',b.netamount_after_vat,if(h.dr='vat_amount',b.vat_amount,if(h.dr='witholdingtax_amount',b.witholdingtax_amount,0)))) as dr , if(h.cr='netamount_before_vat',b.netamount_before_vat,if(h.cr='netamount_after_vat',b.netamount_after_vat,if(h.cr='vat_amount',b.vat_amount,if(h.cr='witholdingtax_amount',b.witholdingtax_amount,0)))) as cr from rvrv a left join rvrvcreditnoteitem b on a.id=b.rvid left join materialmaterial c on b.materialid=c.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid left join attributenameattributename f on e.attributenameid=f.id left join glprocessformatglprocessformat g on e.value=g.name left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and b.movementtypeid=h.movementtypeid left join glaccountglaccount i on h.glaccountid=i.id left join movementtypemovementtype j on b.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' and f.code='gl_formattype' and g.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=e.value and x.effectivedate<='"+$M.getProperty("txDate")+"') group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by b.detailorderno, accountside desc, i.code ) union (select b.detailorderno, ifnull(j.code,'') as movementtype, if(h.dr<>'','dr','cr') as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname , if(h.dr='netamount_before_vat',b.netamount_before_vat,if(h.dr='netamount_after_vat',b.netamount_after_vat,if(h.dr='vat_amount',b.vat_amount,if(h.dr='witholdingtax_amount',b.witholdingtax_amount,0)))) as dr , if(h.cr='netamount_before_vat',b.netamount_before_vat,if(h.cr='netamount_after_vat',b.netamount_after_vat,if(h.cr='vat_amount',b.vat_amount,if(h.cr='witholdingtax_amount',b.witholdingtax_amount,0)))) as cr from rvrv a left join rvrvcreditnoteitem b on a.id=b.rvid left join materialmaterial c on b.materialid=c.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid left join attributenameattributename f on e.attributenameid=f.id left join glprocessformatglprocessformat g on e.value=g.name left join glprocessformatglprocessformatmaterialgroupglitem h on g.id=h.glprocessformatid and c.materialgroupid=h.materialgroupid and b.movementtypeid=h.movementtypeid left join glaccountglaccount i on h.glaccountid=i.id left join movementtypemovementtype j on b.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' and f.code='gl_formattype' and g.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=e.value and x.effectivedate<='"+$M.getProperty("txDate")+"') group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by b.detailorderno, accountside desc, i.code ) union (select b.detailorderno, ifnull(j.code,'') as movementtype, if(h.dr<>'','dr','cr') as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname , if(h.dr='witholdingtax_amount',b.witholdingtax_amount,0) as dr , if(h.cr='witholdingtax_amount',b.witholdingtax_amount,0) as cr from rvrv a left join rvrvwitholdingtaxitem b on a.id=b.rvid left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid left join attributenameattributename f on e.attributenameid=f.id left join glprocessformatglprocessformat g on e.value=g.name left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and b.movementtypeid=h.movementtypeid left join glaccountglaccount i on h.glaccountid=i.id left join movementtypemovementtype j on b.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' and f.code='gl_formattype' and g.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=e.value and x.effectivedate<='"+$M.getProperty("txDate")+"') group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by b.detailorderno, accountside desc, i.code ) union (select b.detailorderno, ifnull(j.code,'') as movementtype, if(h.dr<>'','dr','cr') as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname , 0 as dr , if(h.cr='witholdingtax_amount',b.witholdingtax_amount,0) as cr from rvrv a left join rvrvwitholdingtaxitem b on a.id=b.rvid left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid left join attributenameattributename f on e.attributenameid=f.id left join glprocessformatglprocessformat g on e.value=g.name left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and b.movementtypeid=h.movementtypeid left join glaccountglaccount i on h.glaccountid=i.id left join movementtypemovementtype j on b.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' and f.code='gl_formattype' and g.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=e.value and x.effectivedate<='"+$M.getProperty("txDate")+"') group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by b.detailorderno, accountside desc, i.code ) ) as gl group by gl.glaccountcode having gl.glaccountcode <>'' and abs(dr)>0 or abs(cr)>0 order by gl.accountside desc, gl.glaccountcode", "")` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dramount | `$RESULT.getDouble("dr")` |  |  |
| cramount | `$RESULT.getDouble("cr")` |  |  |
| glaccountCode | `$RESULT.getString("glaccountcode")` |  |  |

  - กลุ่ม `2` — order-no `2` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dramount | `$M.getDouble("fee_amount")` |  |  |
| glaccountCode | `$M.getDouble("fee_amount")>0?$VG.getProperty("GL_BANK_FEE"):null` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| journalID | (ชื่อเดียวกัน) |  |  | reference=journaljournal referenceName=journal |
| journalCode | (ชื่อเดียวกัน) |  |  | reference=journaljournal referenceName=journal |
| journalName | (ชื่อเดียวกัน) |  |  | reference=journaljournal referenceName=journal |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |

**GLAccountItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**InvoiceItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_txdate | (ชื่อเดียวกัน) |  | Y |  |
| vat_amount | (ชื่อเดียวกัน) |  | Y |  |
| netamount_after_vat | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |

**PaymentItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**WitholdingTaxItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtax_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |

**SubledgerItem** — refMasterField=GLTXID

