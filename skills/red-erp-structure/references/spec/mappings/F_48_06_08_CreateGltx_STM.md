# mapping F_48_06_08_CreateGltx_STM

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_48_06_08_CreateGltx_STM.xml`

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
| remark | `$M.getString("remark")` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| period | `($F.getModel("AccountfiscalyearFacade", ""+($M.getDate("txDate").getYear()+1900))!=null)?($F.getModel("AccountfiscalyearFacade", ""+($M.getDate("txDate").getYear()+1900)).getProperty("PeriodItem[month="+($M.getDate("txDate").getMonth()+1)+"]").getInt("periodno")):($M.getDate("txDate").getMonth()+1)` |  |  |
| postingtype |  | `A` |  |
| journalCode | `((Model)QUERYDATA("select ifnull(f.code,'') as journalcode, ifnull(f.name,'') as journalname from pvpv a left join businessdocumentattributebusinessdocumentattribute b on a.txtype=b.code left join businessdocumentattributebusinessdocumentattributeattributeitem c on b.id=c.businessdocumentattributeid left join attributenameattributename d on c.attributenameid=d.id left join glprocessformatglprocessformat e on c.value=e.name left join journaljournal f on e.journalid=f.id where a.txno='"+$M.getProperty("txNo")+"' and d.code='GL_FORMATTYPE' and e.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=c.value and x.effectivedate<='"+$M.getProperty("txDate")+"')","").get(0)).getString("journalcode")` |  |  |
| vat_businesspartnerCode | `$M.getString("vat_businesspartnerCode")` |  |  |
| vat_businesspartnerName | `$M.getString("vat_businesspartnerName")` |  |  |

- **ตารางลูก `ProfitCenterItem`** (คัดลอกทั้งตาราง)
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
| witholdingtax_year | `$ITEM.getInt("witholdingtax_year")` |  |  |
| witholdingtax_month | `$ITEM.getInt("witholdingtax_month")` |  |  |
| status |  | `1` |  |
| witholdingtax_vendorCode | `$ITEM.getString("witholdingtax_vendorCode")` |  |  |
| witholdingtax_vendorName | `$ITEM.getString("witholdingtax_vendorName")` |  |  |
| witholdingtaxCode | `$ITEM.getString("witholdingtaxCode")` |  |  |
| witholdingtaxName | `$ITEM.getString("witholdingtaxName")` |  |  |

- **ตารางลูก `CostCenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SubLedgerItem`** (คัดลอกทั้งตาราง)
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

- **ตารางลูก `CostCenterGLItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `QUERYDATA("select detailorderno, movementtype, if(sum(gl.dr)>sum(gl.cr),'dr','cr') as accountside, gl.glaccountcode, gl.glaccountname , round(if(sum(gl.dr)>sum(gl.cr),sum(gl.dr)-sum(cr),0),2) as dr , round(if(sum(gl.cr)>sum(gl.dr),sum(gl.cr)-sum(dr),0),2) as cr from ( (select b.detailorderno, ifnull(j.code,'') as movementtype, if(h.dr<>'','dr','cr') as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname , if(h.dr='netamount_before_vat',b.netamount_before_vat,if(h.dr='netamount_after_vat',b.netamount_after_vat,if(h.dr='vat_amount',b.vat_amount,if(h.dr='pay_amount',b.pay_amount,if(h.dr='unpaid_amount',b.unpaid_amount,0))))) as dr , if(h.cr='netamount_before_vat',b.netamount_before_vat,if(h.cr='netamount_after_vat',b.netamount_after_vat,if(h.cr='vat_amount',b.vat_amount,if(h.cr='pay_amount',b.pay_amount,if(h.cr='unpaid_amount',b.unpaid_amount,0))))) as cr from pvpv a left join pvpvmaterialitem b on a.id=b.pvid left join materialmaterial c on b.materialid=c.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid left join attributenameattributename f on e.attributenameid=f.id left join glprocessformatglprocessformat g on e.value=g.name left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and b.movementtypeid=h.movementtypeid left join glaccountglaccount i on h.glaccountid=i.id left join movementtypemovementtype j on b.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' and f.code='gl_formattype' and g.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=e.value and x.effectivedate<='"+$M.getProperty("txDate")+"') group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by b.detailorderno, accountside desc, i.code) union (select b.detailorderno, ifnull(j.code,'') as movementtype, if(h.dr<>'','dr','cr') as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname , if(h.dr='netamount_before_vat',b.netamount_before_vat,if(h.dr='netamount_after_vat',b.netamount_after_vat,if(h.dr='vat_amount',b.vat_amount,if(h.dr='pay_amount',b.pay_amount,if(h.dr='unpaid_amount',b.unpaid_amount,0))))) as dr , if(h.cr='netamount_before_vat',b.netamount_before_vat,if(h.cr='netamount_after_vat',b.netamount_after_vat,if(h.cr='vat_amount',b.vat_amount,if(h.cr='pay_amount',b.pay_amount,if(h.cr='unpaid_amount',b.unpaid_amount,0))))) as cr from pvpv a left join pvpvmaterialitem b on a.id=b.pvid left join materialmaterial c on b.materialid=c.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid left join attributenameattributename f on e.attributenameid=f.id left join glprocessformatglprocessformat g on e.value=g.name left join glprocessformatglprocessformatmaterialgroupglitem h on g.id=h.glprocessformatid and c.materialgroupid=h.materialgroupid and b.movementtypeid=h.movementtypeid left join glaccountglaccount i on h.glaccountid=i.id left join movementtypemovementtype j on b.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' and f.code='gl_formattype' and g.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=e.value and x.effectivedate<='"+$M.getProperty("txDate")+"') group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by b.detailorderno, accountside desc, i.code) union (select b.detailorderno, ifnull(j.code,'') as movementtype, if(h.dr<>'','dr','cr') as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname , if(h.dr='netamount_before_vat',b.netamount_before_vat,if(h.dr='netamount_after_vat',b.netamount_after_vat,if(h.dr='vat_amount',b.vat_amount,if(h.dr='pay_amount',b.pay_amount,if(h.dr='unpaid_amount',b.unpaid_amount,0))))) as dr , if(h.cr='netamount_before_vat',b.netamount_before_vat,if(h.cr='netamount_after_vat',b.netamount_after_vat,if(h.cr='vat_amount',b.vat_amount,if(h.cr='pay_amount',b.pay_amount,if(h.cr='unpaid_amount',b.unpaid_amount,0))))) as cr from pvpv a left join pvpvmaterialitem b on a.id=b.pvid left join materialmaterial c on b.materialid=c.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid left join attributenameattributename f on e.attributenameid=f.id left join glprocessformatglprocessformat g on e.value=g.name left join glprocessformatglprocessformatmaterialgroupglitem h on g.id=h.glprocessformatid and c.materialgroupid=h.materialgroupid and b.movementtypeid=h.movementtypeid left join glaccountglaccount i on h.glaccountid=i.id left join movementtypemovementtype j on b.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' and f.code='gl_formattype' and g.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=e.value and x.effectivedate<='"+$M.getProperty("txDate")+"') group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by b.detailorderno, accountside desc, i.code) union (select 0 as detailorderno, ifnull(j.code,'') as movementtype, 'cr' as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname, 0 as dr, a.purchase_discount_amount as cr from pvpv a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid left join attributenameattributename f on e.attributenameid=f.id left join glprocessformatglprocessformat g on e.value=g.name left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and a.movementtypeid=h.movementtypeid left join glaccountglaccount i on h.glaccountid=i.id left join movementtypemovementtype j on a.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' and f.code='gl_formattype' and a.creditnote_amount<>0 and i.code is not null and i.code<>'' and g.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=e.value and x.effectivedate<='"+$M.getProperty("txDate")+"') ) union (select b.detailorderno, ifnull(j.code,'') as movementtype, 'cr' as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname, 0 as dr, b.medium_amount as cr from pvpv a left join pvpvpaymentitem b on a.id=b.pvid left join paymentmethodpaymentmethod c on b.paymentmethodid=c.id left join glaccountglaccount i on c.glaccountid=i.id left join movementtypemovementtype j on a.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"') union (select b.detailorderno, ifnull(j.code,'') as movementtype, if(h.dr<>'','dr','cr') as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname , if(h.dr='netamount_before_vat',b.netamount_before_vat,if(h.dr='netamount_after_vat',b.netamount_after_vat,if(h.dr='vat_amount',b.vat_amount,if(h.dr='witholdingtax_amount',b.witholdingtax_amount,0)))) as dr , if(h.cr='netamount_before_vat',b.netamount_before_vat,if(h.cr='netamount_after_vat',b.netamount_after_vat,if(h.cr='vat_amount',b.vat_amount,if(h.cr='witholdingtax_amount',b.witholdingtax_amount,0)))) as cr from pvpv a left join pvpvcreditnoteitem b on a.id=b.pvid left join materialmaterial c on b.materialid=c.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid left join attributenameattributename f on e.attributenameid=f.id left join glprocessformatglprocessformat g on e.value=g.name left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and b.movementtypeid=h.movementtypeid left join glaccountglaccount i on h.glaccountid=i.id left join movementtypemovementtype j on b.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' and f.code='gl_formattype' and g.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=e.value and x.effectivedate<='"+$M.getProperty("txDate")+"') group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by b.detailorderno, accountside desc, i.code) union (select b.detailorderno, ifnull(j.code,'') as movementtype, if(h.dr<>'','dr','cr') as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname , if(h.dr='netamount_before_vat',b.netamount_before_vat,if(h.dr='netamount_after_vat',b.netamount_after_vat,if(h.dr='vat_amount',b.vat_amount,if(h.dr='witholdingtax_amount',b.witholdingtax_amount,0)))) as dr , if(h.cr='netamount_before_vat',b.netamount_before_vat,if(h.cr='netamount_after_vat',b.netamount_after_vat,if(h.cr='vat_amount',b.vat_amount,if(h.cr='witholdingtax_amount',b.witholdingtax_amount,0)))) as cr from pvpv a left join pvpvcreditnoteitem b on a.id=b.pvid left join materialmaterial c on b.materialid=c.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid left join attributenameattributename f on e.attributenameid=f.id left join glprocessformatglprocessformat g on e.value=g.name left join glprocessformatglprocessformatmaterialgroupglitem h on g.id=h.glprocessformatid and c.materialgroupid=h.materialgroupid and b.movementtypeid=h.movementtypeid left join glaccountglaccount i on h.glaccountid=i.id left join movementtypemovementtype j on b.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"' and f.code='gl_formattype' and g.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.name=e.value and x.effectivedate<='"+$M.getProperty("txDate")+"') group by b.detailorderno, h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by b.detailorderno, accountside desc, i.code) union (select b.detailorderno, ifnull(j.code,'') as movementtype, 'cr' as accountside, ifnull(i.code,'') as glaccountcode, ifnull(i.name,'') as glaccountname, 0 as dr, b.witholdingtax_amount as cr from pvpv a left join pvpvwitholdingtaxitem b on a.id=b.pvid left join witholdingtaxformatwitholdingtaxformat d on d.code=(select max(x.code) from witholdingtaxformatwitholdingtaxformat x where x.effectivedate<='2014-06-12') left join witholdingtaxformatwitholdingtaxformattaxformatitem e on d.id=e.witholdingtaxformatid and b.witholdingtaxid=e.witholdingtaxid left join glaccountglaccount i on e.glaccountid=i.id left join movementtypemovementtype j on b.movementtypeid=j.id where a.txno='"+$M.getProperty("txNo")+"') ) as gl group by gl.glaccountcode having gl.glaccountcode <>'' and abs(dr)>0 or abs(cr)>0 order by gl.accountside desc, gl.glaccountcode", "")` ; cache-lookup `no`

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

- **ตารางลูก `MaterialItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ProfitCenterGLItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flow_document_categoryID | (ชื่อเดียวกัน) |  |  | reference=document_categorydocument_category referenceName=document_category |
| flow_document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=document_categorydocument_category referenceName=document_category |
| flow_document_categoryName | (ชื่อเดียวกัน) |  |  | reference=document_categorydocument_category referenceName=document_category |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| flow_movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| flow_movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| flow_movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| journalID | (ชื่อเดียวกัน) |  |  | reference=journaljournal referenceName=journal |
| journalCode | (ชื่อเดียวกัน) |  |  | reference=journaljournal referenceName=journal |
| journalName | (ชื่อเดียวกัน) |  |  | reference=journaljournal referenceName=journal |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**MaterialItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=document_categorydocument_category referenceName=document_category |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=document_categorydocument_category referenceName=document_category |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=document_categorydocument_category referenceName=document_category |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**GLAccountItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**InvoiceItem** — refMasterField=GLTXID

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
| witholdingtax_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**ProfitCenterItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=document_categorydocument_category referenceName=document_category |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=document_categorydocument_category referenceName=document_category |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=document_categorydocument_category referenceName=document_category |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| profitcenterviewID | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewName | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterhierarchy1ID | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Code | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Name | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterID | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterName | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |

**ProfitCenterGLItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| profitcenterviewID | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewName | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterhierarchy1ID | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Code | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Name | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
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

**SubLedgerItem** — refMasterField=GLTXID


**AttachItem** — refMasterField=GLTXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
