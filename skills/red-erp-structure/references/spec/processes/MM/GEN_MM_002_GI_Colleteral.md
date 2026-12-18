# BP GEN_MM_002_GI_Colleteral

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_002_GI_Colleteral.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_002_GI_Colleteral [General]
  [1] สร้างใบเบิกสินค้า | act=newFrom | src=GI([INITIAL]) | scr=GI/create | ejb=GiFacade.create
  [2] ยืนยันใบเบิกสินค้า (Auto ทันที) | act=confirm | src=GI(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.getWFDIReferenceList,GiFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
  [3] ยืนยันใบเบิกสินค้า | act=confirm | src=GI(wait1),GI(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.getWFDIReferenceList,GiFacade.update
  [5] รอบันทึกรายการบัญชี | act=waitstate | src=GI(success),GI(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] แก้ไขใบเบิกสินค้า | act=update | src=GI(wait) | scr=GI/create | ejb=WFControllerFacade.changeStateWFDIList,GiFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_MM_GI_ChangestateGR_From_TSO

```
action-handler-ejbs name=GEN_MM_GI_ChangestateGR_From_TSO
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST( $F.getModels( "GiFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("wait_cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=RED_ChangeGIToCancel
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST( $F.getModels( "TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("TSO") && QUERYDATA("select status as status from transferstocktransferstock where txno = "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("flow_refdocno")),"").get(0).getString("status").equals("active2") && QUERYDATA("select a.status as status,count(*) as count from transferstocktransferstock a left join grgr b on a.txno = b.flow_refdocno where b.status <> "+red.kernel.dao.SQLTools.SQLString("cancel") +" and a.txno = "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),"").get(0).getString("count").equals("0") && !red.plugin.core.CoreFunction.checkMovementGIGR_Adjust(::RED:DATAFROM::.getString("txType"),::RED:DATAFROM::.getString("movementtypeCode"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeGIToTSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_LOAD_TSO","TransferstockFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("TSO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=loadTSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_Undo_06_01_TSR_Update_Issue_unit","TransferstockrequestFacade",$F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("flow_refdocno"),$F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"loadTSO"} != null && $F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSR2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockrequestFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=TSR_Update_Issue_unit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"TSO\")")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("Update_TSO_Undo_GR_GI","TransferstockFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"TSO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"loadTSO"} != null && $F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("txNo") != null && !red.plugin.core.CoreFunction.checkMovementGIGR_Adjust(::RED:DATAFROM::.getString("txType"),::RED:DATAFROM::.getString("movementtypeCode"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=UpdateTSOFromGI
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=RED_ChangeGIToCancel facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "GiFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#wait_cancel
  handler-ejb action=changeStateWFDIList actionname=ChangeGIToTSO condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("TSO") [AND] QUERYDATA("select status as status from transferstocktransferstock where txno = "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("flow_refdocno")),"").get(0).getString("status").equals("active2") [AND] QUERYDATA("select a.status as status,count(*) as count from transferstocktransferstock a left join grgr b on a.txno = b.flow_refdocno where b.status <> "+red.kernel.dao.SQLTools.SQLString("cancel") +" and a.txno = "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),"").get(0).getString("count").equals("0") [AND] !red.plugin.core.CoreFunction.checkMovementGIGR_Adjust([RT]returnactionmain[ERT].getString("txType"),[RT]returnactionmain[ERT].getString("movementtypeCode")) facade=WFControllerFacade parameter=pi_ID#integer#System#(new Integer(0))$*$refList#models#System#LIST( $F.getModels( "TransferstockFacade",[RT]returnactionmain[ERT].getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#wait
  handler-ejb action=update actionname=loadTSO condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("TSO") facade=TransferstockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#GEN_MM_LOAD_TSO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=TSR_Update_Issue_unit condition=[RTV]loadTSO[ERTV] != null [AND] [RT]loadTSO[ERT].getProperty("txNo") != null [AND] [RT]loadTSO[ERT].getProperty("flow_refdoctype").equals("TSR2") facade=TransferstockrequestFacade parameter=oldTxNo#String#System#[RT]loadTSO[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#F_Undo_06_01_TSR_Update_Issue_unit[RT]loadTSO[ERT]
  handler-ejb action=update actionname=UpdateTSOFromGI condition=[RTV]loadTSO[ERTV] != null [AND] [RT]loadTSO[ERT].getProperty("txNo") != null [AND] !red.plugin.core.CoreFunction.checkMovementGIGR_Adjust([RT]returnactionmain[ERT].getString("txType"),[RT]returnactionmain[ERT].getString("movementtypeCode")) facade=TransferstockFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"TSO\")")$*$model#model#setpredefinemodel#Update_TSO_Undo_GR_GI[RT]returnactionmain[ERT]
```

- mapping [GEN_MM_LOAD_TSO](../../mappings/GEN_MM_LOAD_TSO.md) - จาก `-` → `Transferstock`
- mapping [F_Undo_06_01_TSR_Update_Issue_unit](../../mappings/F_Undo_06_01_TSR_Update_Issue_unit.md) - จาก `-` → `Transferstockrequest`
- mapping [Update_TSO_Undo_GR_GI](../../mappings/Update_TSO_Undo_GR_GI.md) - จาก `-` → `Transferstock`

### FT_19_05_01_StockCompanyProcedurePost_Undo_GR_GI

```
action-handler-ejbs name=FT_19_05_01_StockCompanyProcedurePost_Undo_GR_GI
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("MacostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("MacostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("MacostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("MacostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_17_05_01_CreateMCCU_Revert_GR_GI")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkPostStockCompanyByMovementtype(::RED:DATAFROM::.getProperty("movementtypeCode")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=MacostCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("StcostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("StcostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("StcostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("StcostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_18_05_01_CreateSCCU_Revert_GR_GI")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkPostStockCompanyByMovementtype(::RED:DATAFROM::.getProperty("movementtypeCode")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2 orderno=3 returnkey=StcostCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",$P.clone()}
      process ⇒ $P..{"actionmainMD_3",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_3",new String("StockcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_3",new String("PoststockcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_3",new String("StockcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_3",new String("PoststockcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_3",new String("F_19_05_01_CreateSTCU_Revert_GR_GI")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkPostStockCompanyByMovementtype(::RED:DATAFROM::.getProperty("movementtypeCode")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_3|actionmainMD_3|aPostTxFacade_3|aPostingFacade_3|aPostingMapFrom_3|aPostingMapTo_3|aPredefineNamePost_3 orderno=4 returnkey=PoststockCompany
```

stringlist:
```
handler-ejbs
  handler-ejb action=doCancelPostingProcess actionname=MacostCompany condition=red.plugin.core.CoreFunction.checkPostStockCompanyByMovementtype([RT]returnactionmain[ERT].getProperty("movementtypeCode")) [AND] ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#MacostcompanyupdateFacade$*$aPostingFacade#string#Const#MacostcompanyFacade$*$aPostingMapFrom#string#Const#MacostcompanyupdateModel$*$aPostingMapTo#string#Const#MacostcompanyMovementModels$*$aPredefineNameRevert#string#Const#F_17_05_01_CreateMCCU_Revert_GR_GI
  handler-ejb action=doCancelPostingProcess actionname=StcostCompany condition=red.plugin.core.CoreFunction.checkPostStockCompanyByMovementtype([RT]returnactionmain[ERT].getProperty("movementtypeCode")) [AND] ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#StcostcompanyupdateFacade$*$aPostingFacade#string#Const#StcostcompanyFacade$*$aPostingMapFrom#string#Const#StcostcompanyupdateModel$*$aPostingMapTo#string#Const#StcostcompanyMovementModels$*$aPredefineNameRevert#string#Const#F_18_05_01_CreateSCCU_Revert_GR_GI
  handler-ejb action=doCancelPostingProcess actionname=PoststockCompany condition=red.plugin.core.CoreFunction.checkPostStockCompanyByMovementtype([RT]returnactionmain[ERT].getProperty("movementtypeCode")) [AND] ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#StockcompanyupdateFacade$*$aPostingFacade#string#Const#PoststockcompanyFacade$*$aPostingMapFrom#string#Const#StockcompanyupdateModel$*$aPostingMapTo#string#Const#PoststockcompanyMovementModels$*$aPredefineNamePost#string#Const#F_19_05_01_CreateSTCU_Revert_GR_GI
```


### FT_19_05_01_StockProcedurePost_Undo_GR_GI

```
action-handler-ejbs name=FT_19_05_01_StockProcedurePost_Undo_GR_GI
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("MacostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("MacostFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("MacostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("MacostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_17_05_01_CreateMCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=MACost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("StcostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("StcostFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("StcostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("StcostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_18_05_01_CreateSCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2 orderno=3 returnkey=Stcost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",$P.clone()}
      process ⇒ $P..{"actionmainMD_3",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_3",new String("StockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_3",new String("PoststockFacade")}
      process ⇒ $P..{"aPostingMapFrom_3",new String("StockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_3",new String("PoststockMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_3",new String("F_19_05_01_CreateSTU_Revert_GR_GI")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_3|actionmainMD_3|aPostTxFacade_3|aPostingFacade_3|aPostingMapFrom_3|aPostingMapTo_3|aPredefineNamePost_3 orderno=4 returnkey=Stock
```

stringlist:
```
handler-ejbs
  handler-ejb action=doCancelPostingProcess actionname=MACost condition=!($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#MacostupdateFacade$*$aPostingFacade#string#Const#MacostFacade$*$aPostingMapFrom#string#Const#MacostupdateModel$*$aPostingMapTo#string#Const#MacostMovementModels$*$aPredefineNameRevert#string#Const#F_17_05_01_CreateMCU_Revert_GR_GI
  handler-ejb action=doCancelPostingProcess actionname=Stcost condition=!($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#StcostupdateFacade$*$aPostingFacade#string#Const#StcostFacade$*$aPostingMapFrom#string#Const#StcostupdateModel$*$aPostingMapTo#string#Const#StcostMovementModels$*$aPredefineNameRevert#string#Const#F_18_05_01_CreateSCU_Revert_GR_GI
  handler-ejb action=doCancelPostingProcess actionname=Stock facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#StockupdateFacade$*$aPostingFacade#string#Const#PoststockFacade$*$aPostingMapFrom#string#Const#StockupdateModel$*$aPostingMapTo#string#Const#PoststockMovementModels$*$aPredefineNamePost#string#Const#F_19_05_01_CreateSTU_Revert_GR_GI
```


### GEN_AC_M_GL_Reverse

```
action-handler-ejbs name=GEN_AC_M_GL_Reverse
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_LoadGltx","GltxFacade",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=cancel_GLTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Reverse","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GL_REVERSE_MODE")==null || $VG.getString("GL_REVERSE_MODE").equals("REVERSE")) && $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Negative","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GL_REVERSE_MODE").equals("NEGATIVE") && $RETURN_EXEC.{"LoadGltx"} != null) && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_5 orderno=6 returnkey=CreateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=ChangeStateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is not null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=success_revert_GLTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARU_LoadARU","ArsubledgerupdateFacade",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM arsubledgerupdatearsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=LoadARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_9",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=cancel_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_10",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=success_revert_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_11",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_ARU_Reverse","ArsubledgerupdateFacade",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_11 orderno=12 returnkey=CreateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_12",$CURRENTUSERID}
      process ⇒ $P..{"txType_12",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_12",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_12",new String("new")}
      process ⇒ $P..{"bpName_12",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_12|txType_12|txNo_12|state_12|bpName_12 orderno=13 returnkey=ChangeStateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_13",(new Integer(0))}
      process ⇒ $P..{"refList_13",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_13",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_13|refList_13|state_13 orderno=14 returnkey=success_revert_h_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_14",red.mapping.Model2ModelUtil.convert("ArsubledgerupdateModel","PostarsubledgerMovementModels",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_14 orderno=15 returnkey=Unpost_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_15",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_15",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APU_LoadAPU","ApsubledgerupdateFacade",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM apsubledgerupdateapsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=update parameter-list=oldTxNo_15|model_15 orderno=16 returnkey=LoadAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_16",(new Integer(0))}
      process ⇒ $P..{"refList_16",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_16",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_16|refList_16|state_16 orderno=17 returnkey=cancel_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_17",(new Integer(0))}
      process ⇒ $P..{"refList_17",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_17",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_17|refList_17|state_17 orderno=18 returnkey=success_revert_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_18",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_APU_Reverse","ApsubledgerupdateFacade",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_18 orderno=19 returnkey=CreateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_19",$CURRENTUSERID}
      process ⇒ $P..{"txType_19",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_19",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_19",new String("new")}
      process ⇒ $P..{"bpName_19",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_19|txType_19|txNo_19|state_19|bpName_19 orderno=20 returnkey=ChangeStateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_20",(new Integer(0))}
      process ⇒ $P..{"refList_20",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_20",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_20|refList_20|state_20 orderno=21 returnkey=success_revert_h_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_21",red.mapping.Model2ModelUtil.convert("ApsubledgerupdateModel","PostapsubledgerMovementModels",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_21 orderno=22 returnkey=UnPostAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_22",$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_22",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APSU_LoadAPSU","ApspecialsubledgerupdateFacade",$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM apspecialsubledgerupdateapspecialsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=update parameter-list=oldTxNo_22|model_22 orderno=23 returnkey=LoadAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_23",(new Integer(0))}
      process ⇒ $P..{"refList_23",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_23",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_23|refList_23|state_23 orderno=24 returnkey=cancel_APSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_24",(new Integer(0))}
      process ⇒ $P..{"refList_24",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_24",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_24|refList_24|state_24 orderno=25 returnkey=success_revert_APSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_25",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_APSU_Reverse","ApspecialsubledgerupdateFacade",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=create parameter-list=model_25 orderno=26 returnkey=CreateReverseAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_26",$CURRENTUSERID}
      process ⇒ $P..{"txType_26",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_26",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_26",new String("new")}
      process ⇒ $P..{"bpName_26",new String("GEN_FI_021_APSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_26|txType_26|txNo_26|state_26|bpName_26 orderno=27 returnkey=ChangeStateReverseAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_27",(new Integer(0))}
      process ⇒ $P..{"refList_27",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_27",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_27|refList_27|state_27 orderno=28 returnkey=success_revert_h_APSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_28",red.mapping.Model2ModelUtil.convert("ApspecialsubledgerupdateModel","PostapspecialsubledgerMovementModels",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapspecialsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_28 orderno=29 returnkey=UnPostAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_29",$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_29",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARSU_LoadARSU","ArspecialsubledgerupdateFacade",$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM arspecialsubledgerupdatearspecialsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=update parameter-list=oldTxNo_29|model_29 orderno=30 returnkey=LoadARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_30",(new Integer(0))}
      process ⇒ $P..{"refList_30",LIST($F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_30",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_30|refList_30|state_30 orderno=31 returnkey=cancel_ARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_31",(new Integer(0))}
      process ⇒ $P..{"refList_31",LIST($F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_31",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_31|refList_31|state_31 orderno=32 returnkey=success_revert_ARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_32",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_ARSU_Reverse","ArspecialsubledgerupdateFacade",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=create parameter-list=model_32 orderno=33 returnkey=CreateReverseARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_33",$CURRENTUSERID}
      process ⇒ $P..{"txType_33",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_33",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_33",new String("new")}
      process ⇒ $P..{"bpName_33",new String("GEN_FI_022_ARSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_33|txType_33|txNo_33|state_33|bpName_33 orderno=34 returnkey=ChangeStateReverseARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_34",(new Integer(0))}
      process ⇒ $P..{"refList_34",LIST($F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_34",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_34|refList_34|state_34 orderno=35 returnkey=success_revert_h_ARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_35",red.mapping.Model2ModelUtil.convert("ArspecialsubledgerupdateModel","PostarspecialsubledgerMovementModels",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarspecialsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_35 orderno=36 returnkey=UnPostARSU
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadGltx condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=GltxFacade parameter=oldTxNo#String#System#$F.getModel("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_GL_LoadGltx[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_GLTX condition=[RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having gltxno is null and revert is null", "").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=create actionname=CreateReverseGltx condition=($VG.getString("GL_REVERSE_MODE")==null [OR] $VG.getString("GL_REVERSE_MODE").equals("REVERSE")) [AND] [RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0 facade=GltxFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_Gltx_Reverse[RT]LoadGltx[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseGltx condition=[RTV]CreateReverseGltx[ERTV] != null [AND] [RT]CreateReverseGltx[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseGltx[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseGltx[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=create actionname=CreateNegativeGltx condition=($VG.getString("GL_REVERSE_MODE").equals("NEGATIVE") [AND] [RTV]LoadGltx[ERTV] != null) [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0 facade=GltxFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_Gltx_Negative[RT]LoadGltx[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNegativeGltx condition=[RTV]CreateNegativeGltx[ERTV] != null [AND] [RT]CreateNegativeGltx[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateNegativeGltx[ERT].getString("txType")$*$txNo#string#System#[RT]CreateNegativeGltx[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=changeStateWFDIList actionname=success_revert_GLTX condition=[RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+"  group by a.txno having gltxno is not null", "").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=update actionname=LoadARU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM arsubledgerupdatearsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=ArsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_ARU_LoadARU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null  [AND] ![RT]LoadARU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=success_revert_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null  [AND] [RT]LoadARU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_ARU_Reverse[RT]LoadARU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseARU condition=[RTV]CreateReverseARU[ERTV] != null [AND] [RT]CreateReverseARU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseARU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseARU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=changeStateWFDIList actionname=success_revert_h_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=Unpost_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostarsubledgerFacade parameter=pendmodels#undefined#Model#ArsubledgerupdateModel2PostarsubledgerMovementModels[RT]LoadARU[ERT]
  handler-ejb action=update actionname=LoadAPU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM apsubledgerupdateapsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=ApsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_APU_LoadAPU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_APU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] ![RT]LoadAPU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=success_revert_APU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] [RT]LoadAPU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseAPU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ApsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_APU_Reverse[RT]LoadAPU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseAPU condition=[RTV]CreateReverseAPU[ERTV] != null [AND] [RT]CreateReverseAPU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseAPU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseAPU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_012_APUpdate
  handler-ejb action=changeStateWFDIList actionname=success_revert_h_APU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=UnPostAPU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostapsubledgerFacade parameter=pendmodels#undefined#Model#ApsubledgerupdateModel2PostapsubledgerMovementModels[RT]LoadAPU[ERT]
  handler-ejb action=update actionname=LoadAPSU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM apspecialsubledgerupdateapspecialsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=ApspecialsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_APSU_LoadAPSU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_APSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] ![RT]LoadAPSU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=success_revert_APSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] [RT]LoadAPSU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseAPSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ApspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_APSU_Reverse[RT]LoadAPSU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseAPSU condition=[RTV]CreateReverseAPSU[ERTV] != null [AND] [RT]CreateReverseAPSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseAPSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseAPSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_021_APSpecialUpdate
  handler-ejb action=changeStateWFDIList actionname=success_revert_h_APSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=UnPostAPSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostapspecialsubledgerFacade parameter=pendmodels#undefined#Model#ApspecialsubledgerupdateModel2PostapspecialsubledgerMovementModels[RT]LoadAPSU[ERT]
  handler-ejb action=update actionname=LoadARSU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM arspecialsubledgerupdatearspecialsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=ArspecialsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_ARSU_LoadARSU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_ARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] ![RT]LoadARSU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=success_revert_ARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] [RT]LoadARSU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ArspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_ARSU_Reverse[RT]LoadARSU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseARSU condition=[RTV]CreateReverseARSU[ERTV] != null [AND] [RT]CreateReverseARSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseARSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseARSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_022_ARSpecialUpdate
  handler-ejb action=changeStateWFDIList actionname=success_revert_h_ARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=UnPostARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostarspecialsubledgerFacade parameter=pendmodels#undefined#Model#ArspecialsubledgerupdateModel2PostarspecialsubledgerMovementModels[RT]LoadARSU[ERT]
```

- mapping [GEN_AC_P_GL_LoadGltx](../../mappings/GEN_AC_P_GL_LoadGltx.md) - จาก `-` → `Gltx`
- mapping [GEN_AC_P_GL_Create_Gltx_Reverse](../../mappings/GEN_AC_P_GL_Create_Gltx_Reverse.md) - จาก `-` → `Gltx`
- mapping [GEN_AC_P_GL_Create_Gltx_Negative](../../mappings/GEN_AC_P_GL_Create_Gltx_Negative.md) - จาก `-` → `Gltx`
- mapping [GEN_AC_P_ARU_LoadARU](../../mappings/GEN_AC_P_ARU_LoadARU.md) - จาก `-` → `Arsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_ARU_Reverse](../../mappings/GEN_AC_P_GL_Create_ARU_Reverse.md) - จาก `-` → `Arsubledgerupdate`
- mapping [GEN_AC_P_APU_LoadAPU](../../mappings/GEN_AC_P_APU_LoadAPU.md) - จาก `-` → `Apsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_APU_Reverse](../../mappings/GEN_AC_P_GL_Create_APU_Reverse.md) - จาก `-` → `Apsubledgerupdate`
- mapping [GEN_AC_P_APSU_LoadAPSU](../../mappings/GEN_AC_P_APSU_LoadAPSU.md) - จาก `-` → `Apspecialsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_APSU_Reverse](../../mappings/GEN_AC_P_GL_Create_APSU_Reverse.md) - จาก `-` → `Apspecialsubledgerupdate`
- mapping [GEN_AC_P_ARSU_LoadARSU](../../mappings/GEN_AC_P_ARSU_LoadARSU.md) - จาก `-` → `Arspecialsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_ARSU_Reverse](../../mappings/GEN_AC_P_GL_Create_ARSU_Reverse.md) - จาก `-` → `Arspecialsubledgerupdate`

### undoSerialMaster

```
action-handler-ejbs name=undoSerialMaster
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",::RED:DATAFROM::}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=undoSerialnumber parameter-list=paramP_1 orderno=2 returnkey=undoSerialnumber
```

stringlist:
```
handler-ejbs
  handler-ejb action=undoSerialnumber actionname=undoSerialnumber facade=PluginControllerFacade parameter=paramP#Model#System#[RT]returnactionmain[ERT]
```


### Update_Cost_From_GR_GI_undo

```
action-handler-ejbs name=Update_Cost_From_GR_GI_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WIP\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_69_02_Update_WIP_BY_GI2_undo","WorkinprocessFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WIP\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("GI-34")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_WIP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST( $F.getModels( "WorkinprocessFacade",::RED:DATAFROM::.getString("parent_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("activeM")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("GI-34")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=CHANGE_STATE_WIP_active2
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_WIP condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("GI-34") facade=WorkinprocessFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"WIP\")")$*$model#model#setpredefinemodel#F_69_02_Update_WIP_BY_GI2_undo[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_WIP_active2 condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("GI-34") facade=WFControllerFacade parameter=pi_ID#integer#System#(new Integer(0))$*$refList#models#System#LIST( $F.getModels( "WorkinprocessFacade",[RT]returnactionmain[ERT].getString("parent_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#activeM
```

- mapping [F_69_02_Update_WIP_BY_GI2_undo](../../mappings/F_69_02_Update_WIP_BY_GI2_undo.md) - จาก `-` → `Workinprocess`

### check_gi_tso

```
action-handler-ejbs name=check_gi_tso
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_LOAD_TSO","TransferstockFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("TSO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=loadTSO1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST( $F.getModels( "TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("active0")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("TSO") && !red.plugin.core.CoreFunction.checkMovementGIGR_Adjust(::RED:DATAFROM::.getString("txType"),::RED:DATAFROM::.getString("movementtypeCode"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changeTSO_active0
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=loadTSO1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("TSO") facade=TransferstockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#GEN_MM_LOAD_TSO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeTSO_active0 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("TSO") [AND] !red.plugin.core.CoreFunction.checkMovementGIGR_Adjust([RT]returnactionmain[ERT].getString("txType"),[RT]returnactionmain[ERT].getString("movementtypeCode")) facade=WFControllerFacade parameter=pi_ID#integer#System#(new Integer(0))$*$refList#models#System#LIST( $F.getModels( "TransferstockFacade",[RT]returnactionmain[ERT].getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active0
```

- mapping [GEN_MM_LOAD_TSO](../../mappings/GEN_MM_LOAD_TSO.md) - จาก `-` → `Transferstock`

### GEN_MM_FTM_002_Update_Handling_Quantity_GI

```
action-handler-ejbs name=GEN_MM_FTM_002_Update_Handling_Quantity_GI
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",::RED:DATAFROM::}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=Update_Macost_from_GI parameter-list=paramP_1 orderno=2 returnkey=Update_Ma_Cost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("Update_Macost_from_GI_25","GiFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("GI-25")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Cost
```

stringlist:
```
handler-ejbs
  handler-ejb action=Update_Macost_from_GI actionname=Update_Ma_Cost facade=PluginControllerFacade parameter=paramP#model#System#[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_Cost condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("GI-25") facade=GiFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#Update_Macost_from_GI_25[RT]returnactionmain[ERT]
```

- mapping [Update_Macost_from_GI_25](../../mappings/Update_Macost_from_GI_25.md) - จาก `-` → `Gi`

### FT_19_04_01_StockProcedurePost_GR_GI

```
action-handler-ejbs name=FT_19_04_01_StockProcedurePost_GR_GI
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("MacostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("MacostFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("MacostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("MacostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_17_05_01_CreateMCU_Revert_GR_GI")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_17_04_01_CreateMCU_GR_GI")}
      process ⇒ $P..{"aDoctypePosting_1",::RED:DATAFROM::.getString("txType")}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && (!($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1|aDoctypePosting_1 orderno=2 returnkey=MACost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("StcostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("StcostFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("StcostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("StcostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_18_05_01_CreateSCU_Revert_GR_GI")}
      process ⇒ $P..{"aPredefineNamePost_2",new String("F_18_04_01_CreateSCU_GR_GI")}
      process ⇒ $P..{"aDoctypePosting_2",::RED:DATAFROM::.getString("txType")}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && (!($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2|aPredefineNamePost_2|aDoctypePosting_2 orderno=3 returnkey=STCost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",$P.clone()}
      process ⇒ $P..{"actionmainMD_3",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_3",new String("StockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_3",new String("PoststockFacade")}
      process ⇒ $P..{"aPostingMapFrom_3",new String("StockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_3",new String("PoststockMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_3",new String("F_19_05_01_CreateSTU_Revert_GR_GI")}
      process ⇒ $P..{"aPredefineNameRevert_3",new String("F_19_04_01_CreateSTU_GR_GI")}
      process ⇒ $P..{"aDoctypePosting_3",::RED:DATAFROM::.getString("txType")}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_3|actionmainMD_3|aPostTxFacade_3|aPostingFacade_3|aPostingMapFrom_3|aPostingMapTo_3|aPredefineNamePost_3|aPredefineNameRevert_3|aDoctypePosting_3 orderno=4 returnkey=Poststock
```

stringlist:
```
handler-ejbs
  handler-ejb action=doPostingProcess actionname=MACost condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] (!($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#MacostupdateFacade$*$aPostingFacade#string#Const#MacostFacade$*$aPostingMapFrom#string#Const#MacostupdateModel$*$aPostingMapTo#string#Const#MacostMovementModels$*$aPredefineNameRevert#string#Const#F_17_05_01_CreateMCU_Revert_GR_GI$*$aPredefineNamePost#string#Const#F_17_04_01_CreateMCU_GR_GI$*$aDoctypePosting#string#System#[RT]returnactionmain[ERT].getString("txType")
  handler-ejb action=doPostingProcess actionname=STCost condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] (!($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#StcostupdateFacade$*$aPostingFacade#string#Const#StcostFacade$*$aPostingMapFrom#string#Const#StcostupdateModel$*$aPostingMapTo#string#Const#StcostMovementModels$*$aPredefineNameRevert#string#Const#F_18_05_01_CreateSCU_Revert_GR_GI$*$aPredefineNamePost#string#Const#F_18_04_01_CreateSCU_GR_GI$*$aDoctypePosting#string#System#[RT]returnactionmain[ERT].getString("txType")
  handler-ejb action=doPostingProcess actionname=Poststock condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#StockupdateFacade$*$aPostingFacade#string#Const#PoststockFacade$*$aPostingMapFrom#string#Const#StockupdateModel$*$aPostingMapTo#string#Const#PoststockMovementModels$*$aPredefineNamePost#string#Const#F_19_05_01_CreateSTU_Revert_GR_GI$*$aPredefineNameRevert#string#Const#F_19_04_01_CreateSTU_GR_GI$*$aDoctypePosting#string#System#[RT]returnactionmain[ERT].getString("txType")
```


### FT_19_04_01_StockCompanyProcedurePost_GR_GI

```
action-handler-ejbs name=FT_19_04_01_StockCompanyProcedurePost_GR_GI
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("MacostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("MacostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("MacostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("MacostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_17_05_01_CreateMCCU_Revert_GR_GI")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_17_04_01_CreateMCCU_GR_GI")}
      process ⇒ $P..{"aDoctypePosting_1",::RED:DATAFROM::.getString("txType")}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && red.plugin.core.CoreFunction.checkPostStockCompanyByMovementtype(::RED:DATAFROM::.getProperty("movementtypeCode")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1|aDoctypePosting_1 orderno=2 returnkey=MAcostCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("StcostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("StcostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("StcostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("StcostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_18_05_01_CreateSCCU_Revert_GR_GI")}
      process ⇒ $P..{"aPredefineNamePost_2",new String("F_18_04_01_CreateSCCU_GR_GI")}
      process ⇒ $P..{"aDoctypePosting_2",::RED:DATAFROM::.getString("txType")}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && red.plugin.core.CoreFunction.checkPostStockCompanyByMovementtype(::RED:DATAFROM::.getProperty("movementtypeCode")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2|aPredefineNamePost_2|aDoctypePosting_2 orderno=3 returnkey=StcostCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",$P.clone()}
      process ⇒ $P..{"actionmainMD_3",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_3",new String("StockcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_3",new String("PoststockcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_3",new String("StockcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_3",new String("PoststockcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_3",new String("F_19_05_01_CreateSTCU_Revert_GR_GI")}
      process ⇒ $P..{"aPredefineNameRevert_3",new String("F_19_04_01_CreateSTCU_GR_GI")}
      process ⇒ $P..{"aDoctypePosting_3",::RED:DATAFROM::.getString("txType")}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && red.plugin.core.CoreFunction.checkPostStockCompanyByMovementtype(::RED:DATAFROM::.getProperty("movementtypeCode")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_3|actionmainMD_3|aPostTxFacade_3|aPostingFacade_3|aPostingMapFrom_3|aPostingMapTo_3|aPredefineNamePost_3|aPredefineNameRevert_3|aDoctypePosting_3 orderno=4 returnkey=PoststockCompany
```

stringlist:
```
handler-ejbs
  handler-ejb action=doPostingProcess actionname=MAcostCompany condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] red.plugin.core.CoreFunction.checkPostStockCompanyByMovementtype([RT]returnactionmain[ERT].getProperty("movementtypeCode")) [AND] ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#MacostcompanyupdateFacade$*$aPostingFacade#string#Const#MacostcompanyFacade$*$aPostingMapFrom#string#Const#MacostcompanyupdateModel$*$aPostingMapTo#string#Const#MacostcompanyMovementModels$*$aPredefineNameRevert#string#Const#F_17_05_01_CreateMCCU_Revert_GR_GI$*$aPredefineNamePost#string#Const#F_17_04_01_CreateMCCU_GR_GI$*$aDoctypePosting#string#System#[RT]returnactionmain[ERT].getString("txType")
  handler-ejb action=doPostingProcess actionname=StcostCompany condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] red.plugin.core.CoreFunction.checkPostStockCompanyByMovementtype([RT]returnactionmain[ERT].getProperty("movementtypeCode")) [AND] ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#StcostcompanyupdateFacade$*$aPostingFacade#string#Const#StcostcompanyFacade$*$aPostingMapFrom#string#Const#StcostcompanyupdateModel$*$aPostingMapTo#string#Const#StcostcompanyMovementModels$*$aPredefineNameRevert#string#Const#F_18_05_01_CreateSCCU_Revert_GR_GI$*$aPredefineNamePost#string#Const#F_18_04_01_CreateSCCU_GR_GI$*$aDoctypePosting#string#System#[RT]returnactionmain[ERT].getString("txType")
  handler-ejb action=doPostingProcess actionname=PoststockCompany condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] red.plugin.core.CoreFunction.checkPostStockCompanyByMovementtype([RT]returnactionmain[ERT].getProperty("movementtypeCode")) [AND] ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#StockcompanyupdateFacade$*$aPostingFacade#string#Const#PoststockcompanyFacade$*$aPostingMapFrom#string#Const#StockcompanyupdateModel$*$aPostingMapTo#string#Const#PoststockcompanyMovementModels$*$aPredefineNamePost#string#Const#F_19_05_01_CreateSTCU_Revert_GR_GI$*$aPredefineNameRevert#string#Const#F_19_04_01_CreateSTCU_GR_GI$*$aDoctypePosting#string#System#[RT]returnactionmain[ERT].getString("txType")
```


### FT_48_06_02_CreateGltx_GI

```
action-handler-ejbs name=FT_48_06_02_CreateGltx_GI
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_58_06_03_AssignDistributeprofitcenterGI","GiFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && !::RED:DATAFROM::.getProperty("distribute_cost").equals("userdefine") && !::RED:DATAFROM::.getProperty("distribute_cost").equals("N")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=AssignDistributeprofitcenter
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_02_CreateGltx_GI","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && (!::RED:DATAFROM::.getString("status").equals("unsuccess")) && red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && (red.util.script.REDScriptCalculate.getQueryData($F, "select detailorderno, movementtype, document_category, itemcategory, materialcode, materialname, if(sum(gl.dr)>sum(gl.cr)," + red.kernel.dao.SQLTools.SQLString("dr") + "," + red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, gl.glaccountcode, gl.glaccountname, gl.auto_confirm , round(if(sum(gl.dr)>sum(gl.cr),sum(gl.dr)-sum(cr),0),5) as dr , round(if(sum(gl.cr)>sum(gl.dr),sum(gl.cr)-sum(dr),0),5) as cr , branchcode, outletcode, departmentcode, vat_businesspartnercode, internalorder, projectno from ( (select 0 as detailorderno, ifnull(a.movementtypecode," + red.kernel.dao.SQLTools.SQLString("") + ") as movementtype, ifnull(a.document_categorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as document_category, " + red.kernel.dao.SQLTools.SQLString("") + " as itemcategory, if(h.dr<>" + red.kernel.dao.SQLTools.SQLString("") + "," + red.kernel.dao.SQLTools.SQLString("dr") + "," + red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, ifnull(i.code," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountcode, ifnull(i.name," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountname, 0 as auto_confirm , " + red.kernel.dao.SQLTools.SQLString("") + " as materialgroupcode, " + red.kernel.dao.SQLTools.SQLString("") + " as materialgroupname, " + red.kernel.dao.SQLTools.SQLString("") + " as materialcode, " + red.kernel.dao.SQLTools.SQLString("") + " as materialname, if(a.init_type=" + red.kernel.dao.SQLTools.SQLString("Y") + "," + red.kernel.dao.SQLTools.SQLString("") + ",a.branchcode) as branchcode, ifnull(ob.outletcode," + red.kernel.dao.SQLTools.SQLString("") + ") as outletcode, ifnull(a.departmentcode," + red.kernel.dao.SQLTools.SQLString("") + ") as departmentcode, a.vat_businesspartnercode, " + red.kernel.dao.SQLTools.SQLString("") + " as internalorder, if(a.init_type=" + red.kernel.dao.SQLTools.SQLString("Y") + "," + red.kernel.dao.SQLTools.SQLString("") + ",a.projectno) as projectno , if(h.dr=" + red.kernel.dao.SQLTools.SQLString("netamount_before_vat") + ",a.netamount_before_vat,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("netamount_after_vat") + ",a.netamount_after_vat,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("vat_amount") + ",a.vat_amount,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("cost_amount") + ",a.cost_amount,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("cost_amount") + ",a.cost_amount,0))))) as dr , if(h.cr=" + red.kernel.dao.SQLTools.SQLString("netamount_before_vat") + ",a.netamount_before_vat,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("netamount_after_vat") + ",a.netamount_after_vat,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("vat_amount") + ",a.vat_amount,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("cost_amount") + ",a.cost_amount,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("cost_amount") + ",a.cost_amount,0))))) as cr from gigi a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode=" + red.kernel.dao.SQLTools.SQLString("gl_formattype") + " left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and (a.document_categoryid=h.document_categoryid or g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("Y") + ") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id left join outbounddeliveryoutbounddelivery ob on a.flow_refdocno=ob.txno left join inbounddeliveryinbounddelivery ib on a.flow_refdoctype=ib.txtype and a.flow_refdocno=ib.txno where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" order by e.detailorderno, accountside desc, i.code) union (select b.detailorderno, ifnull(a.movementtypecode," + red.kernel.dao.SQLTools.SQLString("") + ") as movementtype, ifnull(a.document_categorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as document_category, ifnull(b.itemcategorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as itemcategory, if(h.dr<>" + red.kernel.dao.SQLTools.SQLString("") + "," + red.kernel.dao.SQLTools.SQLString("dr") + "," + red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, ifnull(i.code," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountcode, ifnull(i.name," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountname, k.auto_confirm , f.code as materialgroupcode, f.name as materialgroupname, if(k.distribute_material=" + red.kernel.dao.SQLTools.SQLString("N") + "," + red.kernel.dao.SQLTools.SQLString("") + ",c.code) as materialcode, if(k.distribute_material=" + red.kernel.dao.SQLTools.SQLString("N") + "," + red.kernel.dao.SQLTools.SQLString("") + ",c.name) as materialname , ifnull(a.branchcode," + red.kernel.dao.SQLTools.SQLString("") + ") as branchcode, ifnull(ob.outletcode," + red.kernel.dao.SQLTools.SQLString("") + ") as outletcode, ifnull(a.departmentcode," + red.kernel.dao.SQLTools.SQLString("") + ") as departmentcode, ifnull(a.vat_businesspartnercode," + red.kernel.dao.SQLTools.SQLString("") + ") as vat_businesspartnercode, " + red.kernel.dao.SQLTools.SQLString("") + " as internalorder, ifnull(a.projectno," + red.kernel.dao.SQLTools.SQLString("") + ") as projectno , if(h.dr=" + red.kernel.dao.SQLTools.SQLString("netamount_before_vat") + ",b.netamount_before_vat,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("netamount_after_vat") + ",b.netamount_after_vat,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("vat_amount") + ",b.vat_amount,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("cost_amount") + ",b.cost_amount,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("so_cost_amount") + ",b.so_cost_amount,0))))) as dr , if(h.cr=" + red.kernel.dao.SQLTools.SQLString("netamount_before_vat") + ",b.netamount_before_vat,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("netamount_after_vat") + ",b.netamount_after_vat,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("vat_amount") + ",b.vat_amount,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("cost_amount") + ",b.cost_amount,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("so_cost_amount") + ",b.so_cost_amount,0))))) as cr from gigi a left join gigimaterialitem b on a.id=b.giid left join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join gltypegltype k on f.gltypeid=k.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode=" + red.kernel.dao.SQLTools.SQLString("gl_formattype") + " left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatgltypeitem h on g.id=h.glprocessformatid and f.gltypeid=h.gltypeid and (g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("Y") + " or (g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("N") + " and a.document_categoryid=h.document_categoryid)) and (a.document_categoryid=h.document_categoryid or g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("Y") + ") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id left join outbounddeliveryoutbounddelivery ob on a.flow_refdocno=ob.txno left join inbounddeliveryinbounddelivery ib on a.flow_refdoctype=ib.txtype and a.flow_refdocno=ib.txno where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,d,g,k,l,i")+" order by b.detailorderno, accountside desc, i.code) ) as gl group by gl.materialcode, gl.glaccountcode having gl.glaccountcode <>" + red.kernel.dao.SQLTools.SQLString("") + " and abs(dr)>0 or abs(cr)>0 order by gl.accountside desc, gl.glaccountcode", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_2 orderno=3 returnkey=CreateGltx_GI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx_GI"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_25_Update_Gltx_GLaccountitem_Sum0","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx_GI"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getString("POST_GLTX_GLACCOUNTITEM_SUM0").equals("Y") && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")}.getProperty("GLAccountItem").size()==0 && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.id having s"+"um(b.dramount)=s"+"um(b.cramount) and s"+"um(b.dramount)+s"+"um(b.cramount)<>0 ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Update_Gltx_AfterCreate_Sum0
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate_default","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx_GI"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, a.flow_refdocno, b.detailorderno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, d.name as viewname, e.profitcenterhierarchy1code from gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid inner join glaccountglaccount c on b.glaccountid=c.id and c.profitcenter="+red.kernel.dao.SQLTools.SQLString("Y")+" inner join profitcenterviewprofitcenterview d on d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" left join gltxgltxprofitcenterglitem e on a.id=e.gltxid and d.id=e.profitcenterviewid and c.id=e.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and e.profitcenterhierarchy1code is null ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_Gltx_AfterCreate_default
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx_GI"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=ChangeStateNewPI_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPSU_GI","ApspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.cost_amount),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.cost_amount),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from gigi a inner join gigimaterialitem b on a.id=b.giid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.cost_amount)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=create parameter-list=model_7 orderno=8 returnkey=CreateAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_8",$CURRENTUSERID}
      process ⇒ $P..{"txType_8",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_8",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_8",new String("new")}
      process ⇒ $P..{"bpName_8",new String("GEN_FI_021_APSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_8|txType_8|txNo_8|state_8|bpName_8 orderno=9 returnkey=ChangeStateNewPI_APSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARSU_GI","ArspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.cost_amount),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.cost_amount),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from gigi a inner join gigimaterialitem b on a.id=b.giid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.cost_amount)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=create parameter-list=model_9 orderno=10 returnkey=CreateARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_10",$CURRENTUSERID}
      process ⇒ $P..{"txType_10",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_10",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_10",new String("new")}
      process ⇒ $P..{"bpName_10",new String("GEN_FI_022_ARSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_10|txType_10|txNo_10|state_10|bpName_10 orderno=11 returnkey=ChangeStateNewPI_ARSU
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=AssignDistributeprofitcenter condition=($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) [AND] ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) [AND] red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx")  [AND] ![RT]returnactionmain[ERT].getProperty("distribute_cost").equals("userdefine") [AND] ![RT]returnactionmain[ERT].getProperty("distribute_cost").equals("N")  facade=GiFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_58_06_03_AssignDistributeprofitcenterGI[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=CreateGltx_GI condition=($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) [AND] ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) [AND] (![RT]returnactionmain[ERT].getString("status").equals("unsuccess")) [AND] red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx") [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select detailorderno, movementtype, document_category, itemcategory, materialcode, materialname, if(sum(gl.dr)>sum(gl.cr)," + red.kernel.dao.SQLTools.SQLString("dr") + "," + red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, gl.glaccountcode, gl.glaccountname, gl.auto_confirm , round(if(sum(gl.dr)>sum(gl.cr),sum(gl.dr)-sum(cr),0),5) as dr , round(if(sum(gl.cr)>sum(gl.dr),sum(gl.cr)-sum(dr),0),5) as cr , branchcode, outletcode, departmentcode, vat_businesspartnercode, internalorder, projectno from ( (select 0 as detailorderno, ifnull(a.movementtypecode," + red.kernel.dao.SQLTools.SQLString("") + ") as movementtype, ifnull(a.document_categorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as document_category, " + red.kernel.dao.SQLTools.SQLString("") + " as itemcategory, if(h.dr<>" + red.kernel.dao.SQLTools.SQLString("") + "," + red.kernel.dao.SQLTools.SQLString("dr") + "," + red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, ifnull(i.code," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountcode, ifnull(i.name," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountname, 0 as auto_confirm , " + red.kernel.dao.SQLTools.SQLString("") + " as materialgroupcode, " + red.kernel.dao.SQLTools.SQLString("") + " as materialgroupname, " + red.kernel.dao.SQLTools.SQLString("") + " as materialcode, " + red.kernel.dao.SQLTools.SQLString("") + " as materialname, if(a.init_type=" + red.kernel.dao.SQLTools.SQLString("Y") + "," + red.kernel.dao.SQLTools.SQLString("") + ",a.branchcode) as branchcode, ifnull(ob.outletcode," + red.kernel.dao.SQLTools.SQLString("") + ") as outletcode, ifnull(a.departmentcode," + red.kernel.dao.SQLTools.SQLString("") + ") as departmentcode, a.vat_businesspartnercode, " + red.kernel.dao.SQLTools.SQLString("") + " as internalorder, if(a.init_type=" + red.kernel.dao.SQLTools.SQLString("Y") + "," + red.kernel.dao.SQLTools.SQLString("") + ",a.projectno) as projectno , if(h.dr=" + red.kernel.dao.SQLTools.SQLString("netamount_before_vat") + ",a.netamount_before_vat,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("netamount_after_vat") + ",a.netamount_after_vat,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("vat_amount") + ",a.vat_amount,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("cost_amount") + ",a.cost_amount,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("cost_amount") + ",a.cost_amount,0))))) as dr , if(h.cr=" + red.kernel.dao.SQLTools.SQLString("netamount_before_vat") + ",a.netamount_before_vat,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("netamount_after_vat") + ",a.netamount_after_vat,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("vat_amount") + ",a.vat_amount,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("cost_amount") + ",a.cost_amount,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("cost_amount") + ",a.cost_amount,0))))) as cr from gigi a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on  d.id=e.businessdocumentattributeid and e.attributenamecode=" + red.kernel.dao.SQLTools.SQLString("gl_formattype") + " left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x  where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate([RT]returnactionmain[ERT].getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and (a.document_categoryid=h.document_categoryid or g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("Y") + ") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id left join outbounddeliveryoutbounddelivery ob on a.flow_refdocno=ob.txno left join inbounddeliveryinbounddelivery ib on a.flow_refdoctype=ib.txtype and a.flow_refdocno=ib.txno where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" order by e.detailorderno, accountside desc, i.code) union (select b.detailorderno, ifnull(a.movementtypecode," + red.kernel.dao.SQLTools.SQLString("") + ") as movementtype, ifnull(a.document_categorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as document_category, ifnull(b.itemcategorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as itemcategory, if(h.dr<>" + red.kernel.dao.SQLTools.SQLString("") + "," + red.kernel.dao.SQLTools.SQLString("dr") + "," + red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, ifnull(i.code," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountcode, ifnull(i.name," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountname, k.auto_confirm , f.code as materialgroupcode, f.name as materialgroupname, if(k.distribute_material=" + red.kernel.dao.SQLTools.SQLString("N") + "," + red.kernel.dao.SQLTools.SQLString("") + ",c.code) as materialcode, if(k.distribute_material=" + red.kernel.dao.SQLTools.SQLString("N") + "," + red.kernel.dao.SQLTools.SQLString("") + ",c.name) as materialname , ifnull(a.branchcode," + red.kernel.dao.SQLTools.SQLString("") + ") as branchcode, ifnull(ob.outletcode," + red.kernel.dao.SQLTools.SQLString("") + ") as outletcode, ifnull(a.departmentcode," + red.kernel.dao.SQLTools.SQLString("") + ") as departmentcode, ifnull(a.vat_businesspartnercode," + red.kernel.dao.SQLTools.SQLString("") + ") as vat_businesspartnercode, " + red.kernel.dao.SQLTools.SQLString("") + " as internalorder, ifnull(a.projectno," + red.kernel.dao.SQLTools.SQLString("") + ") as projectno , if(h.dr=" + red.kernel.dao.SQLTools.SQLString("netamount_before_vat") + ",b.netamount_before_vat,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("netamount_after_vat") + ",b.netamount_after_vat,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("vat_amount") + ",b.vat_amount,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("cost_amount") + ",b.cost_amount,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("so_cost_amount") + ",b.so_cost_amount,0))))) as dr , if(h.cr=" + red.kernel.dao.SQLTools.SQLString("netamount_before_vat") + ",b.netamount_before_vat,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("netamount_after_vat") + ",b.netamount_after_vat,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("vat_amount") + ",b.vat_amount,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("cost_amount") + ",b.cost_amount,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("so_cost_amount") + ",b.so_cost_amount,0))))) as cr from gigi a left join gigimaterialitem b on a.id=b.giid left join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join gltypegltype k on f.gltypeid=k.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on  d.id=e.businessdocumentattributeid and e.attributenamecode=" + red.kernel.dao.SQLTools.SQLString("gl_formattype") + " left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x  where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate([RT]returnactionmain[ERT].getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatgltypeitem h on g.id=h.glprocessformatid and f.gltypeid=h.gltypeid and (g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("Y") + " or (g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("N") + " and a.document_categoryid=h.document_categoryid)) and (a.document_categoryid=h.document_categoryid or g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("Y") + ") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id left join outbounddeliveryoutbounddelivery ob on a.flow_refdocno=ob.txno left join inbounddeliveryinbounddelivery ib on a.flow_refdoctype=ib.txtype and a.flow_refdocno=ib.txno where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,d,g,k,l,i")+" order by b.detailorderno, accountside desc, i.code)  ) as gl group by gl.materialcode, gl.glaccountcode having gl.glaccountcode <>" + red.kernel.dao.SQLTools.SQLString("") + " and abs(dr)>0 or abs(cr)>0 order by gl.accountside desc, gl.glaccountcode", "").size()>0) facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_06_02_CreateGltx_GI[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_Gltx_AfterCreate condition=[RTV]CreateGltx_GI[ERTV] != null [AND] [RT]CreateGltx_GI[ERT].getProperty("txNo") != null facade=GltxFacade parameter=oldTxNo#String#System#[RT]CreateGltx_GI[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_48_06_Update_Gltx_AfterCreate[RT]CreateGltx_GI[ERT]
  handler-ejb action=update actionname=Update_Gltx_AfterCreate_Sum0 condition=[RTV]CreateGltx_GI[ERTV] != null [AND] [RT]CreateGltx_GI[ERT].getProperty("txNo") != null [AND] ($VG.getString("POST_GLTX_GLACCOUNTITEM_SUM0").equals("Y") [AND] [RT]CreateGltx_GI[ERT].getProperty("GLAccountItem").size()==0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]CreateGltx_GI[ERT].getString("txNo"))+" group by a.id having s"+"um(b.dramount)=s"+"um(b.cramount) and s"+"um(b.dramount)+s"+"um(b.cramount)<>0 ", "").size()>0) facade=GltxFacade parameter=oldTxNo#String#System#[RT]CreateGltx_GI[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_48_06_25_Update_Gltx_GLaccountitem_Sum0[RT]CreateGltx_GI[ERT]
  handler-ejb action=update actionname=Update_Gltx_AfterCreate_default condition=[RTV]CreateGltx_GI[ERTV] != null [AND] [RT]CreateGltx_GI[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, a.flow_refdocno, b.detailorderno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, d.name as viewname, e.profitcenterhierarchy1code from gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid inner join glaccountglaccount c on b.glaccountid=c.id and c.profitcenter="+red.kernel.dao.SQLTools.SQLString("Y")+" inner join profitcenterviewprofitcenterview d on d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" left join gltxgltxprofitcenterglitem e on a.id=e.gltxid and d.id=e.profitcenterviewid and c.id=e.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and e.profitcenterhierarchy1code is null ", "").size()>0 facade=GltxFacade parameter=oldTxNo#String#System#[RT]CreateGltx_GI[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_48_06_Update_Gltx_AfterCreate_default[RT]CreateGltx_GI[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_Gltx condition=[RTV]CreateGltx_GI[ERTV] != null [AND] [RT]CreateGltx_GI[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateGltx_GI[ERT].getString("txType")$*$txNo#string#System#[RT]CreateGltx_GI[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=create actionname=CreateAPSU condition=$VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.cost_amount),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.cost_amount),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from gigi a inner join gigimaterialitem b on a.id=b.giid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid  and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.cost_amount)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0 facade=ApspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPSU_GI[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_APSU condition=[RTV]CreateAPSU[ERTV] != null [AND] [RT]CreateAPSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateAPSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateAPSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_021_APSpecialUpdate
  handler-ejb action=create actionname=CreateARSU condition=$VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.cost_amount),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.cost_amount),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from gigi a inner join gigimaterialitem b on a.id=b.giid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.cost_amount)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0 facade=ArspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARSU_GI[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_ARSU condition=[RTV]CreateARSU[ERTV] != null [AND] [RT]CreateARSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateARSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateARSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_022_ARSpecialUpdate
```

- mapping [F_58_06_03_AssignDistributeprofitcenterGI](../../mappings/F_58_06_03_AssignDistributeprofitcenterGI.md) - จาก `-` → `Gi`
- mapping [F_48_06_02_CreateGltx_GI](../../mappings/F_48_06_02_CreateGltx_GI.md) - จาก `-` → `Gltx`
- mapping [F_48_06_Update_Gltx_AfterCreate](../../mappings/F_48_06_Update_Gltx_AfterCreate.md) - จาก `-` → `Gltx`
- mapping [F_48_06_25_Update_Gltx_GLaccountitem_Sum0](../../mappings/F_48_06_25_Update_Gltx_GLaccountitem_Sum0.md) - จาก `-` → `Gltx`
- mapping [F_48_06_Update_Gltx_AfterCreate_default](../../mappings/F_48_06_Update_Gltx_AfterCreate_default.md) - จาก `-` → `Gltx`
- mapping [F_41_04_02_CreateAPSU_GI](../../mappings/F_41_04_02_CreateAPSU_GI.md) - จาก `-` → `Apspecialsubledgerupdate`
- mapping [F_41_04_01_CreateARSU_GI](../../mappings/F_41_04_01_CreateARSU_GI.md) - จาก `-` → `Arspecialsubledgerupdate`

### Update_Cost_From_GR_GI

```
action-handler-ejbs name=Update_Cost_From_GR_GI
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"OB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"OB5\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("Update_OB_Cost_From_GR_GI","OutbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"OB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"OB5\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"OB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"OB5\")").size()>0 && ($VG.getProperty("MOVEMENTTYPE_GI_SKUITEM")==null || $VG.getString("MOVEMENTTYPE_GI_SKUITEM").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"IB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"IB5\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("Update_IB_Cost_From_GR_GI","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"IB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"IB5\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"IB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"IB5\")").size()>0 && ($VG.getProperty("MOVEMENTTYPE_GR_SKUITEM")==null || $VG.getString("MOVEMENTTYPE_GR_SKUITEM").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("Update_TSO_Cost_From_GR_GI","TransferstockFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && ::RED:DATAFROM::.getProperty("flow_refdoctype").equals("TSO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_TSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST($F.{"TransferstockFacade", $RETURN_EXEC.{"update_TSO"}.getProperty("refTxNo")}.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"OB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"OB5\")")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("Update_OB_Cost_From_GR_GI","OutbounddeliveryFacade",LIST($F.{"TransferstockFacade", $RETURN_EXEC.{"update_TSO"}.getProperty("refTxNo")}.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"OB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"OB5\")"),$F.{"TransferstockFacade", $RETURN_EXEC.{"update_TSO"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && $RETURN_EXEC.{"update_TSO"} != null && $F.{"TransferstockFacade", $RETURN_EXEC.{"update_TSO"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=update_OB_TSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WIP\")")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_69_02_Update_WIP_BY_GI","WorkinprocessFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WIP\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("GI-33") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("WIP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=update_WIP_GI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WIP2\")")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_69_02_Update_WIP_BY_GI_standard","WorkinprocessFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WIP2\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("GI-33") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("WIP2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=update_WIP2_GI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WIP\")")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("F_69_03_Update_WIP_BY_GR","WorkinprocessFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WIP\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("GR-33") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("WIP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=update_WIP_GR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WIP2\")")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("F_69_03_Update_WIP_BY_GR_standard","WorkinprocessFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WIP2\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("GR-33") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("WIP2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=update_WIP2_GR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_9",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WIP\")")}
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("F_69_02_Update_WIP_BY_GI2","WorkinprocessFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WIP\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("GI-34")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_9|model_9 orderno=10 returnkey=update_WIP_GI2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_10",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"OB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"OB5\")")}
      process ⇒ $P..{"model_10",red.mapping.Model2ModelUtil.setpredefineModel("Update_OB_Cost_From_GR_GI_SKU","OutbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"OB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"OB5\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"OB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"OB5\")").size()>0 && ($VG.getProperty("MOVEMENTTYPE_GI_SKUITEM")!=null && $VG.getString("MOVEMENTTYPE_GI_SKUITEM").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") != -1 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_10|model_10 orderno=11 returnkey=update_OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_11",::RED:DATAFROM::}
    and-condition
      condition ⇒ ($VG.getProperty("MOVEMENTTYPE_GI_SKUITEM")!=null && $VG.getString("MOVEMENTTYPE_GI_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") != -1 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=Update_Cost_OBMat_from_SkuItem parameter-list=paramP_11 orderno=12 returnkey=Update_Cost_OBMat_from_SkuItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_12",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"IB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"IB5\")")}
      process ⇒ $P..{"model_12",red.mapping.Model2ModelUtil.setpredefineModel("Update_IB_Cost_From_GR_GI_SKU","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"IB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"IB5\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"IB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"IB5\")").size()>0 && ($VG.getProperty("MOVEMENTTYPE_GR_SKUITEM")!=null && $VG.getString("MOVEMENTTYPE_GR_SKUITEM").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") != -1 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_12|model_12 orderno=13 returnkey=update_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_13",::RED:DATAFROM::}
    and-condition
      condition ⇒ ($VG.getProperty("MOVEMENTTYPE_GR_SKUITEM")!=null && $VG.getString("MOVEMENTTYPE_GR_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") != -1 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=Update_Cost_IBMat_from_SkuItem parameter-list=paramP_13 orderno=14 returnkey=Update_Cost_IBMat_from_SkuItem
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_OB condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"OB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"OB5\")").size()>0 [AND] ($VG.getProperty("MOVEMENTTYPE_GI_SKUITEM")==null [OR]  $VG.getString("MOVEMENTTYPE_GI_SKUITEM").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1 ) facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"OB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"OB5\")")$*$model#model#setpredefinemodel#Update_OB_Cost_From_GR_GI[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_IB condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"IB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"IB5\")").size()>0 [AND] ($VG.getProperty("MOVEMENTTYPE_GR_SKUITEM")==null [OR]  $VG.getString("MOVEMENTTYPE_GR_SKUITEM").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1 ) facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"IB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"IB5\")")$*$model#model#setpredefinemodel#Update_IB_Cost_From_GR_GI[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_TSO condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] [RT]returnactionmain[ERT].getProperty("flow_refdoctype").equals("TSO") facade=TransferstockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#Update_TSO_Cost_From_GR_GI[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_OB_TSO condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] [RTV]update_TSO[ERTV] != null [AND] [RT]update_TSO[ERT].getProperty("txNo") != null facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]update_TSO[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"OB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"OB5\")")$*$model#model#setpredefinemodel#Update_OB_Cost_From_GR_GI[RT]update_TSO[ERT]
  handler-ejb action=update actionname=update_WIP_GI condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("GI-33") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("WIP") facade=WorkinprocessFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"WIP\")")$*$model#model#setpredefinemodel#F_69_02_Update_WIP_BY_GI[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_WIP2_GI condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("GI-33") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("WIP2") facade=WorkinprocessFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"WIP2\")")$*$model#model#setpredefinemodel#F_69_02_Update_WIP_BY_GI_standard[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_WIP_GR condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("GR-33") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("WIP") facade=WorkinprocessFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"WIP\")")$*$model#model#setpredefinemodel#F_69_03_Update_WIP_BY_GR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_WIP2_GR condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("GR-33") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("WIP2") facade=WorkinprocessFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"WIP2\")")$*$model#model#setpredefinemodel#F_69_03_Update_WIP_BY_GR_standard[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_WIP_GI2 condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("GI-34") facade=WorkinprocessFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"WIP\")")$*$model#model#setpredefinemodel#F_69_02_Update_WIP_BY_GI2[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_OB condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"OB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"OB5\")").size()>0 [AND] ($VG.getProperty("MOVEMENTTYPE_GI_SKUITEM")!=null [AND]  $VG.getString("MOVEMENTTYPE_GI_SKUITEM").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") != -1 ) facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"OB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"OB5\")")$*$model#model#setpredefinemodel#Update_OB_Cost_From_GR_GI_SKU[RT]returnactionmain[ERT]
  handler-ejb action=Update_Cost_OBMat_from_SkuItem actionname=Update_Cost_OBMat_from_SkuItem condition=($VG.getProperty("MOVEMENTTYPE_GI_SKUITEM")!=null [AND]  $VG.getString("MOVEMENTTYPE_GI_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") != -1 ) facade=PluginControllerFacade parameter=paramP#model#System#[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_IB condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"IB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"IB5\")").size()>0 [AND] ($VG.getProperty("MOVEMENTTYPE_GR_SKUITEM")!=null [AND]  $VG.getString("MOVEMENTTYPE_GR_SKUITEM").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") != -1 ) facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"IB\") || $ITEM.getProperty(\"flow_refdoctype\").equals(\"IB5\")")$*$model#model#setpredefinemodel#Update_IB_Cost_From_GR_GI_SKU[RT]returnactionmain[ERT]
  handler-ejb action=Update_Cost_IBMat_from_SkuItem actionname=Update_Cost_IBMat_from_SkuItem condition=($VG.getProperty("MOVEMENTTYPE_GR_SKUITEM")!=null [AND]  $VG.getString("MOVEMENTTYPE_GR_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") != -1 ) facade=PluginControllerFacade parameter=paramP#model#System#[RT]returnactionmain[ERT]
```

- mapping [Update_OB_Cost_From_GR_GI](../../mappings/Update_OB_Cost_From_GR_GI.md) - จาก `-` → `Outbounddelivery`
- mapping [Update_IB_Cost_From_GR_GI](../../mappings/Update_IB_Cost_From_GR_GI.md) - จาก `-` → `Inbounddelivery`
- mapping [Update_TSO_Cost_From_GR_GI](../../mappings/Update_TSO_Cost_From_GR_GI.md) - จาก `-` → `Transferstock`
- mapping [F_69_02_Update_WIP_BY_GI](../../mappings/F_69_02_Update_WIP_BY_GI.md) - จาก `-` → `Workinprocess`
- mapping [F_69_02_Update_WIP_BY_GI_standard](../../mappings/F_69_02_Update_WIP_BY_GI_standard.md) - จาก `-` → `Workinprocess`
- mapping [F_69_03_Update_WIP_BY_GR](../../mappings/F_69_03_Update_WIP_BY_GR.md) - จาก `-` → `Workinprocess`
- mapping [F_69_03_Update_WIP_BY_GR_standard](../../mappings/F_69_03_Update_WIP_BY_GR_standard.md) - จาก `-` → `Workinprocess`
- mapping [F_69_02_Update_WIP_BY_GI2](../../mappings/F_69_02_Update_WIP_BY_GI2.md) - จาก `-` → `Workinprocess`
- mapping [Update_OB_Cost_From_GR_GI_SKU](../../mappings/Update_OB_Cost_From_GR_GI_SKU.md) - จาก `-` → `Outbounddelivery`
- mapping [Update_IB_Cost_From_GR_GI_SKU](../../mappings/Update_IB_Cost_From_GR_GI_SKU.md) - จาก `-` → `Inbounddelivery`

### Update_TSR_issue_receive

```
action-handler-ejbs name=Update_TSR_issue_receive
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_LOAD_TSO","TransferstockFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("TSO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=loadTSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select b.flow_refdocno as TXNO from transferstocktransferstock b where (b.flow_refdoctype='TSR2' or b.flow_refdoctype='TSR') and b.txno="+red.kernel.dao.SQLTools.SQLString($F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("txNo"))+" union select c.flow_refdocno as txno from transferstocktransferstock b,outbounddeliveryoutbounddelivery c where (b.flow_refdoctype='OB' or b.flow_refdoctype='OB5') and (c.flow_refdoctype='TSR2' or c.flow_refdoctype='TSR') and b.flow_refdocno=c.txno and b.txno="+red.kernel.dao.SQLTools.SQLString($F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("txNo")),""),"TXNO:txNo:key","true")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_06_01_TSR_Update_Issue_unit","TransferstockrequestFacade",LIST(QUERYDATA("select b.flow_refdocno as TXNO from transferstocktransferstock b where (b.flow_refdoctype='TSR2' or b.flow_refdoctype='TSR') and b.txno="+red.kernel.dao.SQLTools.SQLString($F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("txNo"))+" union select c.flow_refdocno as txno from transferstocktransferstock b,outbounddeliveryoutbounddelivery c where (b.flow_refdoctype='OB' or b.flow_refdoctype='OB5') and (c.flow_refdoctype='TSR2' or c.flow_refdoctype='TSR') and b.flow_refdocno=c.txno and b.txno="+red.kernel.dao.SQLTools.SQLString($F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("txNo")),""),"TXNO:txNo:key","true"),$F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && $RETURN_EXEC.{"loadTSO"} != null && $F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("txNo") != null && ::RED:DATAFROM::.getProperty("txType").equals("GI")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockrequestFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=updateIssueTSR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("select b.flow_refdocno as TXNO from transferstocktransferstock b where (b.flow_refdoctype='TSR2' or b.flow_refdoctype='TSR') and b.txno="+red.kernel.dao.SQLTools.SQLString($F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("txNo"))+" union select c.flow_refdocno as txno from transferstocktransferstock b,outbounddeliveryoutbounddelivery c where (b.flow_refdoctype='OB' or b.flow_refdoctype='OB5') and (c.flow_refdoctype='TSR2' or c.flow_refdoctype='TSR') and b.flow_refdocno=c.txno and b.txno="+red.kernel.dao.SQLTools.SQLString($F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("txNo")),""),"TXNO:txNo:key","true")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_06_02TSR_Update_Receive_unit","TransferstockrequestFacade",LIST(QUERYDATA("select b.flow_refdocno as TXNO from transferstocktransferstock b where (b.flow_refdoctype='TSR2' or b.flow_refdoctype='TSR') and b.txno="+red.kernel.dao.SQLTools.SQLString($F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("txNo"))+" union select c.flow_refdocno as txno from transferstocktransferstock b,outbounddeliveryoutbounddelivery c where (b.flow_refdoctype='OB' or b.flow_refdoctype='OB5') and (c.flow_refdoctype='TSR2' or c.flow_refdoctype='TSR') and b.flow_refdocno=c.txno and b.txno="+red.kernel.dao.SQLTools.SQLString($F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("txNo")),""),"TXNO:txNo:key","true"),$F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && $RETURN_EXEC.{"loadTSO"} != null && $F.{"TransferstockFacade", $RETURN_EXEC.{"loadTSO"}.getProperty("refTxNo")}.getProperty("txNo") != null && ::RED:DATAFROM::.getProperty("txType").equals("GR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockrequestFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=updateReceiveTSR
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=loadTSO condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("TSO") facade=TransferstockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#GEN_MM_LOAD_TSO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updateIssueTSR condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] [RTV]loadTSO[ERTV] != null [AND] [RT]loadTSO[ERT].getProperty("txNo") != null [AND] [RT]returnactionmain[ERT].getProperty("txType").equals("GI") facade=TransferstockrequestFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.flow_refdocno as TXNO from transferstocktransferstock b where  (b.flow_refdoctype='TSR2' or b.flow_refdoctype='TSR') and b.txno="+red.kernel.dao.SQLTools.SQLString([RT]loadTSO[ERT].getProperty("txNo"))+" union select c.flow_refdocno  as txno  from transferstocktransferstock b,outbounddeliveryoutbounddelivery c where  (b.flow_refdoctype='OB' or b.flow_refdoctype='OB5') and (c.flow_refdoctype='TSR2' or c.flow_refdoctype='TSR') and b.flow_refdocno=c.txno and b.txno="+red.kernel.dao.SQLTools.SQLString([RT]loadTSO[ERT].getProperty("txNo")),""),"TXNO:txNo:key","true")$*$model#model#setpredefinemodel#F_06_01_TSR_Update_Issue_unit[RT]loadTSO[ERT]
  handler-ejb action=update actionname=updateReceiveTSR condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] [RTV]loadTSO[ERTV] != null [AND] [RT]loadTSO[ERT].getProperty("txNo") != null [AND] [RT]returnactionmain[ERT].getProperty("txType").equals("GR") facade=TransferstockrequestFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.flow_refdocno as TXNO from transferstocktransferstock b where  (b.flow_refdoctype='TSR2' or b.flow_refdoctype='TSR') and b.txno="+red.kernel.dao.SQLTools.SQLString([RT]loadTSO[ERT].getProperty("txNo"))+" union select c.flow_refdocno  as txno  from transferstocktransferstock b,outbounddeliveryoutbounddelivery c where  (b.flow_refdoctype='OB' or b.flow_refdoctype='OB5') and (c.flow_refdoctype='TSR2' or c.flow_refdoctype='TSR') and b.flow_refdocno=c.txno and b.txno="+red.kernel.dao.SQLTools.SQLString([RT]loadTSO[ERT].getProperty("txNo")),""),"TXNO:txNo:key","true")$*$model#model#setpredefinemodel#F_06_02TSR_Update_Receive_unit[RT]loadTSO[ERT]
```

- mapping [GEN_MM_LOAD_TSO](../../mappings/GEN_MM_LOAD_TSO.md) - จาก `-` → `Transferstock`
- mapping [F_06_01_TSR_Update_Issue_unit](../../mappings/F_06_01_TSR_Update_Issue_unit.md) - จาก `-` → `Transferstockrequest`
- mapping [F_06_02TSR_Update_Receive_unit](../../mappings/F_06_02TSR_Update_Receive_unit.md) - จาก `-` → `Transferstockrequest`

### updateSerialMaster

```
action-handler-ejbs name=updateSerialMaster
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",::RED:DATAFROM::}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=updateSerialnumber parameter-list=paramP_1 orderno=2 returnkey=updateSerialMaster
```

stringlist:
```
handler-ejbs
  handler-ejb action=updateSerialnumber actionname=updateSerialMaster facade=PluginControllerFacade parameter=paramP#Model#System#[RT]returnactionmain[ERT]
```


### changestate_for_GI_success

```
action-handler-ejbs name=changestate_for_GI_success
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST( $F.getModels( "OutbounddeliveryFacade",::RED:DATAFROM::.getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("success_gi")}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB") && !::RED:DATAFROM::.getString("movementtypeCode").equals("GI-25")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=changeStateOB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST( $F.getModels( "InbounddeliveryFacade",::RED:DATAFROM::.getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success_gi")}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB5") && !::RED:DATAFROM::.getString("movementtypeCode").equals("GI-25")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changeStateIB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST( $F.getModels( "TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("active2")}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("TSO") && !red.plugin.core.CoreFunction.checkMovementGIGR_Adjust(::RED:DATAFROM::.getString("txType"),::RED:DATAFROM::.getString("movementtypeCode"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=changeStateTSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST( $F.getModels( "TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("success2")}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("TSO") && red.plugin.core.CoreFunction.checkMovementGIGR_Adjust(::RED:DATAFROM::.getString("txType"),::RED:DATAFROM::.getString("movementtypeCode"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=changeStateTSO_success2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST( $F.getModels( "OutbounddeliveryFacade",::RED:DATAFROM::.getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success_gi2")}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("status").equals("unsuccess") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB") && ::RED:DATAFROM::.getString("movementtypeCode").equals("GI-25")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=changeStateOB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST( $F.getModels( "TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_6",new String("active1W")}
    and-condition
      condition ⇒ false && !::RED:DATAFROM::.getString("status").equals("unsuccess") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("TSO") && $VG.getString("GEN_MM_006_Transfer_Consign_Confirm_OUT").equals("Y") && ($VG.getString("GEN_MM_006_Transfer_Movementtype_Consign").indexOf("("+$F.{"TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno")}.getProperty("movementtypeCode")+")")!=-1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=changeStateTSO_active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"txNo_7",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"status_7",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=changeStateParentGI parameter-list=txNo_7|status_7 orderno=8 returnkey=changeStateParent
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"txNo_8",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"status_8",new String("wait_gi")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=changeStateParentGI parameter-list=txNo_8|status_8 orderno=9 returnkey=changeStateParent_SellStock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"txNo_9",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"status_9",new String("wait_OB")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=changeStateParentGI parameter-list=txNo_9|status_9 orderno=10 returnkey=changeStateParent_SellStock2
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=changeStateOB condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB") [AND] ![RT]returnactionmain[ERT].getString("movementtypeCode").equals("GI-25") facade=WFControllerFacade parameter=pi_ID#integer#System#(new Integer(0))$*$refList#models#System#LIST( $F.getModels( "OutbounddeliveryFacade",[RT]returnactionmain[ERT].getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_gi
  handler-ejb action=changeStateWFDIList actionname=changeStateIB condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("IB5")  [AND] ![RT]returnactionmain[ERT].getString("movementtypeCode").equals("GI-25") facade=WFControllerFacade parameter=pi_ID#integer#System#(new Integer(0))$*$refList#models#System#LIST( $F.getModels( "InbounddeliveryFacade",[RT]returnactionmain[ERT].getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_gi
  handler-ejb action=changeStateWFDIList actionname=changeStateTSO condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("TSO") [AND] !red.plugin.core.CoreFunction.checkMovementGIGR_Adjust([RT]returnactionmain[ERT].getString("txType"),[RT]returnactionmain[ERT].getString("movementtypeCode")) facade=WFControllerFacade parameter=pi_ID#integer#System#(new Integer(0))$*$refList#models#System#LIST( $F.getModels( "TransferstockFacade",[RT]returnactionmain[ERT].getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active2
  handler-ejb action=changeStateWFDIList actionname=changeStateTSO_success2 condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("TSO") [AND] red.plugin.core.CoreFunction.checkMovementGIGR_Adjust([RT]returnactionmain[ERT].getString("txType"),[RT]returnactionmain[ERT].getString("movementtypeCode")) facade=WFControllerFacade parameter=pi_ID#integer#System#(new Integer(0))$*$refList#models#System#LIST( $F.getModels( "TransferstockFacade",[RT]returnactionmain[ERT].getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success2
  handler-ejb action=changeStateWFDIList actionname=changeStateOB condition=![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB") [AND] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("GI-25") facade=WFControllerFacade parameter=pi_ID#integer#System#(new Integer(0))$*$refList#models#System#LIST( $F.getModels( "OutbounddeliveryFacade",[RT]returnactionmain[ERT].getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_gi2
  handler-ejb action=changeStateWFDIList actionname=changeStateTSO_active1 condition=false [AND] ![RT]returnactionmain[ERT].getString("status").equals("unsuccess") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("TSO") [AND] $VG.getString("GEN_MM_006_Transfer_Consign_Confirm_OUT").equals("Y") [AND] ($VG.getString("GEN_MM_006_Transfer_Movementtype_Consign").indexOf("("+$F.{"TransferstockFacade",[RT]returnactionmain[ERT].getString("flow_refdocno")}.getProperty("movementtypeCode")+")")!=-1) facade=WFControllerFacade parameter=pi_ID#integer#System#(new Integer(0))$*$refList#models#System#LIST( $F.getModels( "TransferstockFacade",[RT]returnactionmain[ERT].getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active1W
  handler-ejb action=changeStateParentGI actionname=changeStateParent facade=PluginControllerFacade parameter=txNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$status#String#Const#success
  handler-ejb action=changeStateParentGI actionname=changeStateParent_SellStock facade=PluginControllerFacade parameter=txNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$status#String#Const#wait_gi
  handler-ejb action=changeStateParentGI actionname=changeStateParent_SellStock2 facade=PluginControllerFacade parameter=txNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$status#String#Const#wait_OB
```


## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_002_GI_Colleteral.xml`

```
bpbd-view
  businessprocess name=GEN_MM_002_GI_Colleteral
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_002_GI_Colleteral.xml`
- accept: roles `BS_by_system` → flow 2

