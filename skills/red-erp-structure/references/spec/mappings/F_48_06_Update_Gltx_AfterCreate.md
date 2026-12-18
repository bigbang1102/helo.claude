# mapping F_48_06_Update_Gltx_AfterCreate

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_48_06_Update_Gltx_AfterCreate.xml`

- จาก `-` → `Gltx`
- description: AC_Update_Gltx_AfterCreate

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Gltx`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| postingtype | `($M.getString("init_type").equals("Y") && GETSUMVALUE($M.getProperty("MaterialItem"), "auto_confirm")==0)?"A":"M"` |  |  |
| totaldr | `GETSUMVALUE($M.getProperty("MaterialItem"), "dramount")` |  |  |
| totalcr | `GETSUMVALUE($M.getProperty("MaterialItem"), "cramount")` |  |  |

- **ตารางลูก `AdjustGLItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CostCenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SubLedgerItem`** ← แถวต้นทาง = `QUERYDATA("select txtype, glaccountcode, glaccountname, if(dramount>=cramount,dramount-cramount,0) as dramount, if(dramount<cramount,cramount-dramount,0) as cramount, vat_businesspartnercode, internal_refdoctype, internal_refdocno from ( (select "+red.kernel.dao.SQLTools.SQLString("ARU")+" as txtype, b.glaccountcode, b.glaccountname, sum(b.dramount) as dramount, sum(b.cramount) as cramount, b.vat_businesspartnercode, b.internal_refdoctype, b.internal_refdocno from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid left join arsubledgerarsubledger e on e.code=(select code from arsubledgerarsubledger x where valid_from_fiscalyearscode<a.fiscalyears or (valid_from_fiscalyearscode=a.fiscalyears and valid_from_period<=a.period) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by valid_from_fiscalyearscode desc, valid_from_period desc limit 1) left join arsubledgerarsubledgerglaccountitem f on e.id=f.arsubledgerid and b.glaccountid=f.glaccountid and f.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("e")+" and f.glaccountid is not null group by b.glaccountcode, b.vat_businesspartnercode, b.internal_refdoctype, b.internal_refdocno having dramount>0 or cramount>0 order by b.glaccountcode, b.vat_businesspartnercode, b.internal_refdoctype, b.internal_refdocno) union (select "+red.kernel.dao.SQLTools.SQLString("APU")+" as txtype, b.glaccountcode, b.glaccountname, sum(b.dramount) as dramount, sum(b.cramount) as cramount, b.vat_businesspartnercode, b.internal_refdoctype, b.internal_refdocno from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid left join apsubledgerapsubledger e on e.code=(select code from apsubledgerapsubledger x where valid_from_fiscalyearscode<a.fiscalyears or (valid_from_fiscalyearscode=a.fiscalyears and valid_from_period<=a.period) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by valid_from_fiscalyearscode desc, valid_from_period desc limit 1) left join apsubledgerapsubledgerglaccountitem f on e.id=f.apsubledgerid and b.glaccountid=f.glaccountid and f.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("e")+" and f.glaccountid is not null group by b.glaccountcode, b.vat_businesspartnercode, b.internal_refdoctype, b.internal_refdocno having dramount>0 or cramount>0 order by b.glaccountcode, b.vat_businesspartnercode, b.internal_refdoctype, b.internal_refdocno) ) as subledger order by glaccountcode, vat_businesspartnercode, internal_refdoctype, internal_refdocno", "")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dramount | `$ITEM.getDouble("dramount")` |  |  |
| cramount | `$ITEM.getDouble("cramount")` |  |  |
| internal_refdoctype | `$ITEM.getString("internal_refdoctype")` |  |  |
| internal_refdocno | `$ITEM.getString("internal_refdocno")` |  |  |
| remark | `$ITEM.getString("txtype")` |  |  |
| glaccountCode | `$ITEM.getString("glaccountcode")` |  |  |
| vat_businesspartnerCode | `$ITEM.getString("vat_businesspartnerCode")` |  |  |

- **ตารางลูก `InvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `QUERYDATA("select b.glaccountcode, b.glaccountname , if(sum(b.dramount)>sum(b.cramount), 'dr', 'cr') as accountside , if(sum(b.dramount)>sum(b.cramount),round(sum(b.dramount)-sum(b.cramount),5),0) as dramount , if(sum(b.cramount)>sum(b.dramount),round(sum(b.cramount)-sum(b.dramount),5),0) as cramount , if(sum(b.doc_dramount)>sum(b.doc_cramount),round(sum(b.doc_dramount)-sum(b.doc_cramount),5),0) as doc_dr , if(sum(b.doc_cramount)>sum(b.doc_dramount),round(sum(b.doc_cramount)-sum(b.doc_dramount),5),0) as doc_cr from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno='"+$M.getProperty("txNo")+"' group by b.glaccountcode having dramount>0 or cramount>0 order by accountside desc, glaccountcode", "")` 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

  - กลุ่ม `2` — order-no `2` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dramount | `$ITEM.getDouble("dramount")` |  |  |
| cramount | `$ITEM.getDouble("cramount")` |  |  |
| doc_dramount | `$ITEM.getDouble("doc_dr")` |  |  |
| doc_cramount | `$ITEM.getDouble("doc_cr")` |  |  |
| glaccountCode | `$ITEM.getString("glaccountcode")` |  |  |

- **ตารางลูก `SpecialLedgerItem`** ← แถวต้นทาง = `QUERYDATA("(select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'customertype' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join businesspartnerbusinesspartner as bu on gltxmatitem.vat_businesspartnerid=bu.id left join customergroupcustomergroup as cg on bu.customergroupid=cg.id left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgercustomertypeitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgercustomertypeitem z where gls.id=z.glspecialledgerid and (cg.customertypecode=z.customertypecode or (cg.customertypecode<>'' and z.customertypecode='')) order by z.customertypecode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("bu,cg,gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'customergroup' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join businesspartnerbusinesspartner as bu on gltxmatitem.vat_businesspartnerid=bu.id left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgercustomergroupitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgercustomergroupitem z where gls.id=z.glspecialledgerid and (bu.customergroupcode=z.customergroupcode or (bu.customergroupcode<>'' and z.customergroupcode='')) order by z.customergroupcode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("bu,gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'vendortype' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join businesspartnerbusinesspartner as bu on gltxmatitem.vat_businesspartnerid=bu.id left join vendorgroupvendorgroup as vg on bu.vendorgroupid=vg.id left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgervendortypeitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgervendortypeitem z where gls.id=z.glspecialledgerid and (vg.vendortypecode=z.vendortypecode or (vg.vendortypecode<>'' and z.vendortypecode='')) order by z.vendortypecode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("bu,vg,gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'vendorgroup' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join businesspartnerbusinesspartner as bu on gltxmatitem.vat_businesspartnerid=bu.id left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgervendorgroupitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgervendorgroupitem z where gls.id=z.glspecialledgerid and (bu.vendorgroupcode=z.vendorgroupcode or (bu.vendorgroupcode<>'' and z.vendorgroupcode='')) order by z.vendorgroupcode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("bu,gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'businesspartner' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgerbusinesspartneritem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgerbusinesspartneritem z where gls.id=z.glspecialledgerid and (gltxmatitem.vat_businesspartnercode=z.businesspartnercode or (gltxmatitem.vat_businesspartnercode<>'' and z.businesspartnercode='')) order by z.businesspartnercode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'departmenttype' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join departmentdepartment as dep on gltxmatitem.departmentid=dep.id left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgerdepartmenttypeitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgerdepartmenttypeitem z where gls.id=z.glspecialledgerid and (dep.departmenttype=z.departmenttype or (dep.departmenttype<>'' and z.departmenttype='')) order by z.departmenttype desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("dep,gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'department' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgerdepartmentitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgerdepartmentitem z where gls.id=z.glspecialledgerid and (gltxmatitem.departmentcode=z.departmentcode or (gltxmatitem.departmentcode<>'' and z.departmentcode='')) order by z.departmentcode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'branch' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgerbranchitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgerbranchitem z where gls.id=z.glspecialledgerid and (gltxmatitem.branchcode=z.branchcode or (gltxmatitem.branchcode<>'' and z.branchcode='')) order by z.branchcode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'outlet' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgeroutletitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgeroutletitem z where gls.id=z.glspecialledgerid and (gltxmatitem.outletcode=z.outletcode or (gltxmatitem.outletcode<>'' and z.outletcode='')) order by z.outletcode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'materialtype' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join materialmaterial as mat on gltxmatitem.materialid=mat.id left join materialgroupmaterialgroup as matg on mat.materialgroupid=matg.id left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgermaterialtypeitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgermaterialtypeitem z where gls.id=z.glspecialledgerid and (matg.materialtypecode=z.materialtypecode or (matg.materialtypecode<>'' and z.materialtypecode='')) order by z.materialtypecode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("mat,matg,gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'materialgroup' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join materialmaterial as mat on gltxmatitem.materialid=mat.id left join materialgroupmaterialgroup as matg on mat.materialgroupid=matg.id left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgermaterialgroupitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgermaterialgroupitem z where gls.id=z.glspecialledgerid and (mat.materialgroupcode=z.materialgroupcode or (mat.materialgroupcode<>'' and z.materialgroupcode='')) order by z.materialgroupcode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("mat,matg,gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'material' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgermaterialitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgermaterialitem z where gls.id=z.glspecialledgerid and (gltxmatitem.materialcode=z.materialcode or (gltxmatitem.materialcode <>'' and z.materialcode='')) order by z.materialcode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'division' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join materialmaterial as mat on gltxmatitem.materialid=mat.id left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgerdivisionitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgerdivisionitem z where gls.id=z.glspecialledgerid and (mat.divisioncode=z.divisioncode or (mat.divisioncode<>'' and z.divisioncode='')) order by z.divisioncode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("mat,gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'distributionchannel' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join outletoutlet as ol on gltxmatitem.outletid=ol.id left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgerdistributionchannelitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgerdistributionchannelitem z where gls.id=z.glspecialledgerid and (ol.distributionchannelcode=z.distributionchannelcode or (ol.distributionchannelcode<>'' and z.distributionchannelcode='')) order by z.distributionchannelcode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("ol,gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'saleorghierarchy' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join outletoutlet as ol on gltxmatitem.outletid=ol.id left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgersaleorghierarchyitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgersaleorghierarchyitem z where gls.id=z.glspecialledgerid and (ol.saleorghierarchycode=z.saleorghierarchycode or (ol.saleorghierarchycode<>'' and z.saleorghierarchycode='')) order by z.saleorghierarchycode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("ol,gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'saleorganization' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join outletoutlet as ol on gltxmatitem.outletid=ol.id left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgersaleorganizationitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgersaleorganizationitem z where gls.id=z.glspecialledgerid and (ol.saleorganizationcode=z.saleorganizationcode or (ol.saleorganizationcode<>'' and z.saleorganizationcode='')) order by z.saleorganizationcode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("ol,gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'paymentmethod' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgerpaymentmethoditem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgerpaymentmethoditem z where gls.id=z.glspecialledgerid and (gltxmatitem.paymentmethodcode=z.paymentmethodcode or (gltxmatitem.paymentmethodcode<>'' and z.paymentmethodcode='')) order by z.paymentmethodcode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'receivemethod' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgerreceivemethoditem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgerreceivemethoditem z where gls.id=z.glspecialledgerid and (gltxmatitem.receivemethodcode=z.receivemethodcode or (gltxmatitem.receivemethodcode<>'' and z.receivemethodcode='')) order by z.receivemethodcode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) union (select gltxmatitem.glaccountcode, gltxmatitem.glaccountname, gltxmatitem.dramount as dr, gltxmatitem.cramount as cr, gltxmatitem.doc_dramount as doc_dr, gltxmatitem.doc_dramount as doc_cr, gltxmatitem.detailorderno as refdetailorderno , 'bankbook' as specialledgerview, glsitem.specialledgercode, glsitem.specialledgername from gltxgltx as gltx left join gltxgltxmaterialitem as gltxmatitem on gltx.id=gltxmatitem.gltxid left join paymentmethodpaymentmethod as pay on gltxmatitem.paymentmethodcode=pay.code left join receivemethodreceivemethod as rec on gltxmatitem.receivemethodcode=rec.code left join glspecialledgerglspecialledger as gls on gls.code=(select x.code from glspecialledgerglspecialledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and x.glaccountid=gltxmatitem.glaccountid and (y.yearvalue<gltx.fiscalyears or (y.yearvalue=gltx.fiscalyears and x.valid_from_period<=gltx.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join glspecialledgerglspecialledgerbankbookitem as glsitem on gls.id=glsitem.glspecialledgerid and glsitem.detailorderno=(select z.detailorderno from glspecialledgerglspecialledgerbankbookitem z where gls.id=z.glspecialledgerid and (pay.bankbookcode=z.bankbookcode or rec.bankbookcode=z.bankbookcode or ( (pay.bankbookcode<>'' or rec.bankbookcode<>'') and z.bankbookcode='')) order by z.bankbookcode desc limit 1) where gltx.txno='"+$M.getProperty("txNo")+"' and glsitem.specialledgercode is not null "+red.util.script.REDScriptCalculate.toSQLMasterFilter("pay,rec,gls")+" order by gltxmatitem.glaccountcode, glsitem.specialledgercode) ","")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dr | `$ITEM.getDouble("dr")` |  |  |
| cr | `$ITEM.getDouble("cr")` |  |  |
| refdetailorderno | `$ITEM.getInt("refdetailorderno")` |  |  |
| specialledgerview | `$ITEM.getString("specialledgerview")` |  |  |
| doc_dr | `$ITEM.getDouble("doc_dr")` |  |  |
| doc_cr | `$ITEM.getDouble("doc_cr")` |  |  |
| glaccountCode | `$ITEM.getString("glaccountcode")` |  |  |
| glaccountName | `$ITEM.getString("glaccountname")` |  |  |
| specialledgerCode | `$ITEM.getString("specialledgercode")` |  |  |
| specialledgerName | `$ITEM.getString("specialledgername")` |  |  |

- **ตารางลูก `ProfitCenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SpecialSubLedgerItem`** ← แถวต้นทาง = `QUERYDATA("select txtype, glaccountcode, glaccountname, if(dramount>=cramount,dramount-cramount,0) as dramount, if(dramount<cramount,cramount-dramount,0) as cramount, vat_businesspartnercode, internal_refdoctype, internal_refdocno from ( (select "+red.kernel.dao.SQLTools.SQLString("ARU")+" as txtype, b.glaccountcode, b.glaccountname, sum(b.dramount) as dramount, sum(b.cramount) as cramount, b.vat_businesspartnercode, b.internal_refdoctype, b.internal_refdocno from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid left join arsubledgerarsubledger e on e.code=(select code from arsubledgerarsubledger x where valid_from_fiscalyearscode<a.fiscalyears or (valid_from_fiscalyearscode=a.fiscalyears and valid_from_period<=a.period) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by valid_from_fiscalyearscode desc, valid_from_period desc limit 1) left join arsubledgerarsubledgerglaccountitem f on e.id=f.arsubledgerid and b.glaccountid=f.glaccountid and f.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("e")+" and f.glaccountid is not null group by b.glaccountcode, b.vat_businesspartnercode having dramount>0 or cramount>0 order by b.glaccountcode, b.vat_businesspartnercode) union (select "+red.kernel.dao.SQLTools.SQLString("APU")+" as txtype, b.glaccountcode, b.glaccountname, sum(b.dramount) as dramount, sum(b.cramount) as cramount, b.vat_businesspartnercode, b.internal_refdoctype, b.internal_refdocno from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid left join apsubledgerapsubledger e on e.code=(select code from apsubledgerapsubledger x where valid_from_fiscalyearscode<a.fiscalyears or (valid_from_fiscalyearscode=a.fiscalyears and valid_from_period<=a.period) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by valid_from_fiscalyearscode desc, valid_from_period desc limit 1) left join apsubledgerapsubledgerglaccountitem f on e.id=f.apsubledgerid and b.glaccountid=f.glaccountid and f.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" where a.txno="+red.kernel.dao.SQLTools.SQLString($M.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("e")+" and f.glaccountid is not null group by b.glaccountcode, b.vat_businesspartnercode having dramount>0 or cramount>0 order by b.glaccountcode, b.vat_businesspartnercode) ) as subledger order by glaccountcode, vat_businesspartnercode", "")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dramount | `$ITEM.getDouble("dramount")` |  |  |
| cramount | `$ITEM.getDouble("cramount")` |  |  |
| remark | `$ITEM.getString("txtype")` |  |  |
| glaccountCode | `$ITEM.getString("glaccountcode")` |  |  |
| vat_businesspartnerCode | `$ITEM.getString("vat_businesspartnerCode")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `WitholdingTaxItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `StatusItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SalesTaxInvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CostCenterGLItem`** ← แถวต้นทาง = `QUERYDATA("SELECT b.glaccountcode, b.glaccountname , e.code as costcenterviewCode, d.code as costcenterhierarchy1Code, f.code as costcenterCode,if(sum(b.dramount)>sum(b.cramount), 'dr', 'cr') as accountside , if(sum(b.dramount)>sum(b.cramount), round( (sum(b.dramount)-sum(b.cramount))*(c.cost_ratio) ,5) ,0) as dramount , if(sum(b.cramount)>sum(b.dramount), round( (sum(b.cramount)-sum(b.dramount))*(c.cost_ratio) ,5) ,0) as cramount , round( (sum(b.doc_dramount)-sum(b.doc_cramount))*(c.cost_ratio) ,5) ,0) as dramount , if(sum(b.doc_cramount)>sum(b.doc_dramount), round( (sum(b.doc_cramount)-sum(b.doc_dramount))*(c.cost_ratio) ,5) ,0) as cramount FROM gltxgltx a, gltxgltxmaterialitem b, gltxgltxcostcenterItem c, costcenterhierarchycostcenterhierarchy d, costcenterviewcostcenterview e, costcentercostcenter f,glaccountglaccount g WHERE a.txno='"+$M.getProperty("txNo")+"' AND a.id=b.gltxid AND a.id=c.gltxid AND c.glaccountid=b.glaccountid AND c.costcenterhierarchy1id=d.id AND c.costcenterviewid=e.id AND c.costcenterid=f.id and b.glaccountcode=g.code and g.costcenter='Y' GROUP BY b.glaccountcode, c.costcenterhierarchy1id HAVING dramount>0 or cramount>0 ORDER BY accountside desc , glaccountcode", "")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dramount | `$ITEM.getDouble("dramount")` |  |  |
| cramount | `$ITEM.getDouble("cramount")` |  |  |
| glaccountCode | `$ITEM.getString("glaccountCode")` |  |  |
| costcenterviewCode | `$ITEM.getString("costcenterviewCode")` |  |  |
| costcenterhierarchy1Code | `$ITEM.getString("costcenterhierarchy1Code")` |  |  |
| costcenterCode | `$ITEM.getString("costcenterCode")` |  |  |

- **ตารางลูก `MaterialItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ProfitCenterGLItem`** ← แถวต้นทาง = `QUERYDATA("select c.detailorderno, b.refdetailorderno, b.glaccountcode, b.glaccountname, if(sum(b.dramount)>sum(b.cramount), 'dr', 'cr') as accountside ,if(sum(b.dramount)>sum(b.cramount), round( (sum(b.dramount)-sum(b.cramount))*(1) ,5) ,0) as dramount ,if(sum(b.cramount)>sum(b.dramount), round( (sum(b.cramount)-sum(b.dramount))*(1) ,5) ,0) as cramount ,if(sum(b.doc_dramount)>sum(b.doc_cramount), round( (sum(b.doc_dramount)-sum(b.doc_cramount))*(1) ,5) ,0) as doc_dr ,if(sum(b.doc_cramount)>sum(b.doc_dramount), round( (sum(b.doc_cramount)-sum(b.doc_dramount))*(1) ,5) ,0) as doc_cr ,c.profitcenterviewcode, d.profitcentercode, c.profitcenterhierarchy1code FROM gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid left join gltxgltxprofitcenterItem c on a.id=c.gltxid and (b.refdetailorderno=c.refdetailorderno or c.refdetailorderno=0) inner join profitcenterhierarchyprofitcenterhierarchy d on c.profitcenterhierarchy1id=d.id inner join profitcenterviewprofitcenterview e on c.profitcenterviewid=e.id left join profitcenterprofitcenter f on c.profitcenterid=f.id left join glaccountglaccount g on b.glaccountid=g.id WHERE a.txno='"+$M.getProperty("txNo")+"' and g.profitcenter='Y' GROUP BY a.txno, b.glaccountcode, c.profitcenterhierarchy1id HAVING dramount>0 or cramount>0 ORDER BY accountside desc, glaccountcode, profitcenterviewcode, detailorderno", "")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dramount | `$ITEM.getDouble("dramount")` |  |  |
| cramount | `$ITEM.getDouble("cramount")` |  |  |
| doc_dramount | `$ITEM.getDouble("doc_dr")` |  |  |
| doc_cramount | `$ITEM.getDouble("doc_cr")` |  |  |
| glaccountCode | `$ITEM.getString("glaccountCode")` |  |  |
| profitcenterviewCode | `$ITEM.getString("profitcenterviewCode")` |  |  |
| profitcenterhierarchy1Code | `$ITEM.getString("profitcenterhierarchy1Code")` |  |  |
| profitcenterCode | `$ITEM.getString("profitcenterCode")` |  |  |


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
