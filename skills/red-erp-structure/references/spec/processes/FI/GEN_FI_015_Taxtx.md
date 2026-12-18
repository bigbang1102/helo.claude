# BP GEN_FI_015_Taxtx

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_015_Taxtx.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_015_Taxtx [null]
  [1] สร้างใบภาษีหัก ณ ที่จ่าย | act=newFrom | src=WHT([INITIAL]) | scr=WHT/create | ejb=TaxtxFacade.create
  [2] ยืนยันใบภาษีหัก ณ ที่จ่าย | act=confirm | src=WHT(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TaxtxFacade.getWFDIReferenceList
  [4] ยืนยันใบภาษีหัก ณ ที่จ่าย | act=confirm | src=WHT(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TaxtxFacade.getWFDIReferenceList
  [5] รอสร้างรายการภาษีหัก ณ ที่จ่าย | act=waitstate | src=WHT(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] แก้ไขใบภาษีหัก ณ ที่จ่าย | act=update | src=WHT(wait) | scr=WHT/create | ejb=TaxtxFacade.update
  [10] ยืนยันใบภาษีหัก ณ ที่จ่าย | act=confirm | src=WHT(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TaxtxFacade.getWFDIReferenceList
  [15] แก้ไขใบภาษีหัก ณ ที่จ่าย | act=update | src=WHT(wait1) | scr=WHT/create | ejb=TaxtxFacade.update
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_DELETE_WF_BY_WHT

```
action-handler-ejbs name=GEN_FI_DELETE_WF_BY_WHT
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",((Model)QUERYDATA("SELECT A.txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxform A left join witholdingtaxformwitholdingtaxformwitholdingtaxitem B on A.id=B.witholdingtaxformid where A.vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and A.vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and A.vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchCode"))+" and A.taxform= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taxform"))+" and A.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+") and B.flow_refdocno="+ red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) +" order by A.txNo","").get(0)).getString("FLOW_REFDOCNO")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Create_WF_BY_WHT_delete","WitholdingtaxformFacade",((Model)QUERYDATA("SELECT A.txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxform A left join witholdingtaxformwitholdingtaxformwitholdingtaxitem B on A.id=B.witholdingtaxformid where A.vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and A.vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and A.vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchCode"))+" and A.taxform= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taxform"))+" and A.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+") and B.flow_refdocno="+ red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) +" order by A.txNo","").get(0)).getString("FLOW_REFDOCNO"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT A.txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxform A left join witholdingtaxformwitholdingtaxformwitholdingtaxitem B on A.id=B.witholdingtaxformid where A.vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and A.vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and A.vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchCode"))+" and A.taxform= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taxform"))+" and A.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+") and B.flow_refdocno="+ red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) +" order by A.txNo", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WitholdingtaxformFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=delete_WF
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"WitholdingtaxformFacade", $RETURN_EXEC.{"delete_WF"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Create_WF_BY_WHT_add_SUMheader","WitholdingtaxformFacade",$F.{"WitholdingtaxformFacade", $RETURN_EXEC.{"delete_WF"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"WitholdingtaxformFacade", $RETURN_EXEC.{"delete_WF"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"delete_WF"} != null && $F.{"WitholdingtaxformFacade", $RETURN_EXEC.{"delete_WF"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WitholdingtaxformFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=SUM_Header
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=delete_WF condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT A.txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxform A left join witholdingtaxformwitholdingtaxformwitholdingtaxitem B on A.id=B.witholdingtaxformid where A.vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and A.vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and A.vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchCode"))+" and A.taxform= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("taxform"))+" and A.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+") and B.flow_refdocno="+ red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) +" order by A.txNo", "").size()>0 facade=WitholdingtaxformFacade parameter=oldTxNo#String#System#((Model)QUERYDATA("SELECT A.txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxform A left join witholdingtaxformwitholdingtaxformwitholdingtaxitem B on A.id=B.witholdingtaxformid where A.vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and A.vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and A.vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchCode"))+" and A.taxform= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("taxform"))+" and A.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+") and B.flow_refdocno="+ red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) +" order by A.txNo","").get(0)).getString("FLOW_REFDOCNO")$*$model#model#setpredefinemodel#GEN_FI_Create_WF_BY_WHT_delete[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=SUM_Header condition=[RTV]delete_WF[ERTV] != null [AND] [RT]delete_WF[ERT].getProperty("txNo") != null facade=WitholdingtaxformFacade parameter=oldTxNo#String#System#[RT]delete_WF[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_Create_WF_BY_WHT_add_SUMheader[RT]delete_WF[ERT]
```

- mapping [GEN_FI_Create_WF_BY_WHT_delete](../../mappings/GEN_FI_Create_WF_BY_WHT_delete.md) - จาก `-` → `Witholdingtaxform`
- mapping [GEN_FI_Create_WF_BY_WHT_add_SUMheader](../../mappings/GEN_FI_Create_WF_BY_WHT_add_SUMheader.md) - จาก `-` → `Witholdingtaxform`

### GEN_FI_AUTO_WF_BY_WHT

```
action-handler-ejbs name=GEN_FI_AUTO_WF_BY_WHT
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",((Model)QUERYDATA("SELECT txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxform where vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by FLOW_REFDOCNO","").get(0)).getString("FLOW_REFDOCNO")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Create_WF_BY_WHT_add","WitholdingtaxformFacade",((Model)QUERYDATA("SELECT txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxform where vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by FLOW_REFDOCNO","").get(0)).getString("FLOW_REFDOCNO"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WitholdingtaxformFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=add_WF
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("SELECT txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxform where vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by FLOW_REFDOCNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Create_WF_BY_WHT_add_SUMheader","WitholdingtaxformFacade",LIST(QUERYDATA("SELECT txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxform where vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by FLOW_REFDOCNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),$F.{"WitholdingtaxformFacade", $RETURN_EXEC.{"add_WF"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WitholdingtaxformFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=RED_14939580899244
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Create_WF_BY_WHT_new","WitholdingtaxformFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WitholdingtaxformFacade action=create parameter-list=model_3 orderno=4 returnkey=create_WF
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("WitholdingtaxformFacade",$F.{"WitholdingtaxformFacade", $RETURN_EXEC.{"create_WF"}.getProperty("refTxNo")}.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_004_WitholdingTaxForm")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"create_WF"} != null && $F.{"WitholdingtaxformFacade", $RETURN_EXEC.{"create_WF"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=RED_149395809303616
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=add_WF condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0 facade=WitholdingtaxformFacade parameter=oldTxNo#String#System#((Model)QUERYDATA("SELECT txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxform where vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by FLOW_REFDOCNO","").get(0)).getString("FLOW_REFDOCNO")$*$model#model#setpredefinemodel#GEN_FI_Create_WF_BY_WHT_add[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=RED_14939580899244 condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0 facade=WitholdingtaxformFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("SELECT txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxform where vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by FLOW_REFDOCNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_Create_WF_BY_WHT_add_SUMheader[RT]add_WF[ERT]
  handler-ejb action=create actionname=create_WF condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()==0 facade=WitholdingtaxformFacade parameter=model#model#setpredefinemodel#GEN_FI_Create_WF_BY_WHT_new[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=RED_149395809303616 condition=[RTV]create_WF[ERTV] != null [AND] [RT]create_WF[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("WitholdingtaxformFacade",[RT]create_WF[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_004_WitholdingTaxForm
```

- mapping [GEN_FI_Create_WF_BY_WHT_add](../../mappings/GEN_FI_Create_WF_BY_WHT_add.md) - จาก `-` → `Witholdingtaxform`
- mapping [GEN_FI_Create_WF_BY_WHT_add_SUMheader](../../mappings/GEN_FI_Create_WF_BY_WHT_add_SUMheader.md) - จาก `-` → `Witholdingtaxform`
- mapping [GEN_FI_Create_WF_BY_WHT_new](../../mappings/GEN_FI_Create_WF_BY_WHT_new.md) - จาก `-` → `Witholdingtaxform`

### GEN_FI_015_M_changeState_WHT

```
action-handler-ejbs name=GEN_FI_015_M_changeState_WHT
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.getModels("TaxtxFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("activeP")}
    and-condition
      condition ⇒ !$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("TaxtxFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","$F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"txno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active1\") || $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"txno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active2\") || $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"txno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"wait2\")")}
      process ⇒ $P..{"state_2",new String("activeP")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.txno from taxtxtaxtx a left join pvpv b on a.FLOW_REFDOCNO=b.txno where a.txno= "+(::RED:DATAFROM::.getString("txNo"))+" and ((SELECT keyvalue from systemparametersystemparameterparamitem where keyname="+red.kernel.dao.SQLTools.SQLString("GEN_FI_002_PV_APPROVE_CHOICE_01")+")="+red.kernel.dao.SQLTools.SQLString("Y")+" and (SELECT keyvalue from systemparametersystemparameterparamitem where keyname="+red.kernel.dao.SQLTools.SQLString("GEN_FI_002_PV_APPROVE_PRICE_01")+")>=b.NETAMOUNT_AFTER_VAT) or (b.WITHOLDINGTAX_AMOUNT+b.PURCHASE_DISCOUNT_AMOUNT+b.PREPAID_AMOUNT+b.CREDITNOTE_AMOUNT)=b.UNPAID_AMOUNT or (b.ROLE_DESTINATION="+(::RED:DATAFROM::.getString("autoaction"))+")", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.getModels("TaxtxFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","!($F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"txno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active1\") || $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"txno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active2\") || $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"txno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"wait2\"))")}
      process ⇒ $P..{"state_3",new String("active1P")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.txno from taxtxtaxtx a left join pvpv b on a.FLOW_REFDOCNO=b.txno where a.txno= "+(::RED:DATAFROM::.getString("txNo"))+" and ((SELECT keyvalue from systemparametersystemparameterparamitem where keyname="+red.kernel.dao.SQLTools.SQLString("GEN_FI_002_PV_APPROVE_CHOICE_01")+")="+red.kernel.dao.SQLTools.SQLString("Y")+" and (SELECT keyvalue from systemparametersystemparameterparamitem where keyname="+red.kernel.dao.SQLTools.SQLString("GEN_FI_002_PV_APPROVE_PRICE_01")+")>=b.NETAMOUNT_AFTER_VAT) or (b.WITHOLDINGTAX_AMOUNT+b.PURCHASE_DISCOUNT_AMOUNT+b.PREPAID_AMOUNT+b.CREDITNOTE_AMOUNT)=b.UNPAID_AMOUNT or (b.ROLE_DESTINATION="+(::RED:DATAFROM::.getString("autoaction"))+")", "").size()<=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active1P
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=active1P condition=!$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0 facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("TaxtxFacade",[RT]returnactionmain[ERT].getString("txNo")) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=activeP condition=$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.txno from taxtxtaxtx a left join pvpv b on a.FLOW_REFDOCNO=b.txno where a.txno= "+([RT]returnactionmain[ERT].getString("txNo"))+" and ((SELECT keyvalue from systemparametersystemparameterparamitem where keyname="+red.kernel.dao.SQLTools.SQLString("GEN_FI_002_PV_APPROVE_CHOICE_01")+")="+red.kernel.dao.SQLTools.SQLString("Y")+" and (SELECT keyvalue from systemparametersystemparameterparamitem where keyname="+red.kernel.dao.SQLTools.SQLString("GEN_FI_002_PV_APPROVE_PRICE_01")+")>=b.NETAMOUNT_AFTER_VAT) or (b.WITHOLDINGTAX_AMOUNT+b.PURCHASE_DISCOUNT_AMOUNT+b.PREPAID_AMOUNT+b.CREDITNOTE_AMOUNT)=b.UNPAID_AMOUNT or (b.ROLE_DESTINATION="+([RT]returnactionmain[ERT].getString("autoaction"))+")", "").size()>0 facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("TaxtxFacade",[RT]returnactionmain[ERT].getString("txNo")) , "txno:refTxNo|txtype:refTxType","$F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"txno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active1\") [OR] $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"txno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active2\") [OR] $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"txno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"wait2\")")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=active1P condition=$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM witholdingtaxformwitholdingtaxform where vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchCode"))+" and taxform= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("taxform"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.txno from taxtxtaxtx a left join pvpv b on a.FLOW_REFDOCNO=b.txno where a.txno= "+([RT]returnactionmain[ERT].getString("txNo"))+" and ((SELECT keyvalue from systemparametersystemparameterparamitem where keyname="+red.kernel.dao.SQLTools.SQLString("GEN_FI_002_PV_APPROVE_CHOICE_01")+")="+red.kernel.dao.SQLTools.SQLString("Y")+" and (SELECT keyvalue from systemparametersystemparameterparamitem where keyname="+red.kernel.dao.SQLTools.SQLString("GEN_FI_002_PV_APPROVE_PRICE_01")+")>=b.NETAMOUNT_AFTER_VAT) or (b.WITHOLDINGTAX_AMOUNT+b.PURCHASE_DISCOUNT_AMOUNT+b.PREPAID_AMOUNT+b.CREDITNOTE_AMOUNT)=b.UNPAID_AMOUNT or (b.ROLE_DESTINATION="+([RT]returnactionmain[ERT].getString("autoaction"))+")", "").size()<=0 facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("TaxtxFacade",[RT]returnactionmain[ERT].getString("txNo")) , "txno:refTxNo|txtype:refTxType","!($F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"txno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active1\") [OR] $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"txno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active2\") [OR] $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"txno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"wait2\"))")$*$state#string#Const#active1P
```


## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_015_Taxtx.xml`

```
bpbd-view
  businessprocess name=GEN_FI_015_Taxtx
```

## ตัวกรอง worklist

`GEN_FI_015_Taxtx.xml`

```
workflow-filter
  business-process name=GEN_FI_015_Taxtx
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=WHT data-type=red.inf.taxtx.taxtx.TaxtxModel flow-destination=4,7
            attributes data-level=bp
              attribute search-field=v1
              attribute search-field=v2
              attribute search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute search-field=v11
              attribute search-field=v12
            attributes data-level=flow
              attribute data-from=txNo data-type=java.lang.String search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String search-field=v2
              attribute data-from=createbyName data-type=java.lang.String search-field=v3
              attribute data-from=vendor_name data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute description=เสนอ search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=pay_amount data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_015_Taxtx.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300005,300006,300007,300009,3000012,3000013
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_FI_015_Taxtx_A1` → flow 1,300005,300006,300007,300009,3000012,3000013
- accept: roles `GEN_FI_015_Taxtx_A4` → flow 4,300005,300006,300007,300009,3000012,3000013
- accept: roles `GEN_FI_015_Taxtx_A5` → flow 300005,300006,300007,300009,3000012,3000013
- accept: roles `GEN_FI_015_Taxtx_A7` → flow 7,300005,300006,300007,300009,3000012,3000013
- accept: roles `Super_GEN_FI_015_Taxtx_A10` → flow 10,300005,300006,300007,300009,3000012,3000013
- accept: roles `Super_GEN_FI_015_Taxtx_A15` → flow 15,300005,300006,300007,300009,3000012,3000013
- accept: roles `Super_SUPER_FLOW` → flow 1,4,7,10,15,300005,300006,300007,300009,3000012,3000013

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_015_Taxtx.xml`
- accept: roles `GEN_FI_015_Taxtx_A2_U` → flow 300005,300006,300007,300009,3000012,3000013,2
- accept: roles `GEN_FI_015_Taxtx_A4_U` → flow 300005,300006,300007,300009,3000012,3000013,4
- accept: roles `Super_GEN_FI_015_Taxtx_A10_U` → flow 300005,300006,300007,300009,3000012,3000013,10
- accept: roles `Super_SUPER_FLOW` → flow 300005,300006,300007,300009,3000012,3000013,2,4,10

