# BP QUICK_PC_002_PO

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/QUICK_PC_002_PO.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== QUICK_PC_002_PO [null]
  [1] สร้างใบขอซื้อ | act=newFrom | src=QPO([INITIAL]),QPR(new1)@QUICK_PC_001_PR,QPR(new1_patial)@QUICK_PC_001_PR,QPR(active)@QUICK_PC_001_PR,QPR(active_patial)@QUICK_PC_001_PR | scr=QPO/create | ejb=PoFacade.create
  [3] auto action | act=confirm | src=QPO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList
  [4] บันทึกการแก้ไข | act=update | src=QPO(new1),QPO(new1) | scr=QPO/create | ejb=PoFacade.update
  [5] ปิดใบใบสั่งซื้อ | act=confirm | src=QPO(new1) | scr=/ | ejb=PoFacade.getWFDIReferenceList
  [15] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QPO(new1) | scr=/ | ejb=PoFacade.getWFDIReferenceList
  [16] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QPO(new1) | scr=/ | ejb=PoFacade.getWFDIReferenceList
  [6] ส่งอนุมัติ | act=waitstate | src=QPO(new1) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] อนุมัติใบสั่งซื้อ | act=confirm | src=QPO(wait) | scr=/ | ejb=PoFacade.getWFDIReferenceList
  [8] ไม่อนุมัติใบสั่งซื้อ | act=confirm | src=QPO(wait) | scr=/ | ejb=PoFacade.getWFDIReferenceList
  [9] ส่งคืนแก้ไข | act=confirm | src=QPO(wait) | scr=/ | ejb=PoFacade.getWFDIReferenceList
  [10] ปิดใบสั่งซื้อ | act=confirm | src=QPO(active) | scr=/ | ejb=PoFacade.getWFDIReferenceList
  [11] New Patial | act=waitstate | src=QPO(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [12] Approve Patial | act=waitstate | src=QPO(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [13] ปิดใบสั่งซื้อ | act=confirm | src=QPO(new1_patial) | scr=/ | ejb=PoFacade.getWFDIReferenceList
  [14] ปิดใบสั่งซื้อ | act=confirm | src=QPO(active_patial) | scr=/ | ejb=PoFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### QPO_M_003_Update_Outstanding_PR

```
action-handler-ejbs name=QPO_M_003_Update_Outstanding_PR
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"QPR\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("QPO_P_003_Update_Outstanding_PR","PrFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"QPR\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_Outstanding_PR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=CHANGE_STATE_PR_success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && ($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1\"))")}
      process ⇒ $P..{"state_3",new String("new1_patial")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=CHANGE_STATE_PR_new1_patial
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && ($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\"))")}
      process ⇒ $P..{"state_4",new String("active_patial")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=CHANGE_STATE_PR_active_patial
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_Outstanding_PR condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPR") facade=PrFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"QPR\")")$*$model#model#setpredefinemodel#QPO_P_003_Update_Outstanding_PR[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_PR_success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_PR_new1_patial condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] ($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1\"))")$*$state#string#Const#new1_patial
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_PR_active_patial condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] ($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\"))")$*$state#string#Const#active_patial
```

- mapping [QPO_P_003_Update_Outstanding_PR](../../mappings/QPO_P_003_Update_Outstanding_PR.md) - จาก `-` → `Pr`

### QPO_M_001_setTolerance

```
action-handler-ejbs name=QPO_M_001_setTolerance
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_CO_FTP_001","PoFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("QPO-01")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=setTolerance
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=setTolerance condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("QPO-01") facade=PoFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_CO_FTP_001[RT]returnactionmain[ERT]
```

- mapping [GEN_CO_FTP_001](../../mappings/GEN_CO_FTP_001.md) - จาก `-` → `Po`

### QPO_M_002_PostPO2Inforecord

```
action-handler-ejbs name=QPO_M_002_PostPO2Inforecord
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("PoModel","InforecordMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InforecordFacade action=repost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=PostPO2Inforecord
```

stringlist:
```
handler-ejbs
  handler-ejb action=repost_None2Begin actionname=PostPO2Inforecord facade=InforecordFacade parameter=pendmodels#undefined#Model#PoModel2InforecordMovementModels[RT]returnactionmain[ERT]
```


### QPO_M_004_revertPostingProcessPR

```
action-handler-ejbs name=QPO_M_004_revertPostingProcessPR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aDocList_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"flow_refdoctype:txType|flow_refdocno:txNo","true")}
      process ⇒ $P..{"aPostTxFacade_1",new String("BudgetupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostbudgetFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("BudgetupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostbudgetMovementModels")}
      process ⇒ $P..{"aPredefineNameCR_1",new String("GEN_CO_FTP_004_REVERT_REF")}
    and-condition
      condition ⇒ ($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doRevertRefPostingProcess parameter-list=paramP_1|actionmainMD_1|aDocList_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameCR_1 orderno=2 returnkey=revertPostingProcess
```

stringlist:
```
handler-ejbs
  handler-ejb action=doRevertRefPostingProcess actionname=revertPostingProcess condition=($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) [AND] red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx") facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aDocList#model#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem"),"flow_refdoctype:txType|flow_refdocno:txNo","true")$*$aPostTxFacade#string#Const#BudgetupdateFacade$*$aPostingFacade#string#Const#PostbudgetFacade$*$aPostingMapFrom#string#Const#BudgetupdateModel$*$aPostingMapTo#string#Const#PostbudgetMovementModels$*$aPredefineNameCR#string#Const#GEN_CO_FTP_004_REVERT_REF
```


### QPO_M_005_postBudgetQPO

```
action-handler-ejbs name=QPO_M_005_postBudgetQPO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("BudgetupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostbudgetFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("BudgetupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostbudgetMovementModels")}
      process ⇒ $P..{"aPredefineNameCR_1",new String("GEN_CO_FTP_003_POST_CR")}
      process ⇒ $P..{"aPredefineNameDR_1",new String("GEN_CO_FTP_002_POST_DR")}
    and-condition
      condition ⇒ ($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameCR_1|aPredefineNameDR_1 orderno=2 returnkey=postBudgetPO
```

stringlist:
```
handler-ejbs
  handler-ejb action=doPostingProcess actionname=postBudgetPO condition=($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#BudgetupdateFacade$*$aPostingFacade#string#Const#PostbudgetFacade$*$aPostingMapFrom#string#Const#BudgetupdateModel$*$aPostingMapTo#string#Const#PostbudgetMovementModels$*$aPredefineNameCR#string#Const#GEN_CO_FTP_003_POST_CR$*$aPredefineNameDR#string#Const#GEN_CO_FTP_002_POST_DR
```


### QPO_M_008_unPostPO2Inforecord

```
action-handler-ejbs name=QPO_M_008_unPostPO2Inforecord
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("PoModel","InforecordMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InforecordFacade action=unpost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=unPostPO2Inforecord
```

stringlist:
```
handler-ejbs
  handler-ejb action=unpost_None2Begin actionname=unPostPO2Inforecord facade=InforecordFacade parameter=pendmodels#undefined#Model#PoModel2InforecordMovementModels[RT]returnactionmain[ERT]
```


### QPO_M_006_Revert_Outstanding_PR

```
action-handler-ejbs name=QPO_M_006_Revert_Outstanding_PR
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"QPR\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("QPO_P_004_Revert_Outstanding_PR","PrFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"QPR\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Revert_Outstanding_PR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"receive_value\")==0 && ($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1\") || $F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1_patial\") || $F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\"))")}
      process ⇒ $P..{"state_2",new String("new1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=CHANGE_STATE_PR_new1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"receive_value\")!=0 && ($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1\") || $F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1_patial\") || $F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\"))")}
      process ⇒ $P..{"state_3",new String("new1_patial")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=CHANGE_STATE_PR_new1_patial
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"receive_value\")==0 && ($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") || $F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active_patial\"))")}
      process ⇒ $P..{"state_4",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=CHANGE_STATE_PR_active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"receive_value\")!=0 && ($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") || $F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active_patial\"))")}
      process ⇒ $P..{"state_5",new String("active_patial")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=CHANGE_STATE_PR_active_patial
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Revert_Outstanding_PR condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPR") facade=PrFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"QPR\")")$*$model#model#setpredefinemodel#QPO_P_004_Revert_Outstanding_PR[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_PR_new1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"receive_value\")==0 [AND] ($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1\") [OR] $F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1_patial\") [OR] $F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\"))")$*$state#string#Const#new1
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_PR_new1_patial condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"receive_value\")!=0 [AND] ($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1\") [OR] $F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1_patial\") [OR] $F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\"))")$*$state#string#Const#new1_patial
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_PR_active condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"receive_value\")==0 [AND] ($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") [OR] $F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active_patial\"))")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_PR_active_patial condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"receive_value\")!=0 [AND] ($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") [OR] $F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active_patial\"))")$*$state#string#Const#active_patial
```

- mapping [QPO_P_004_Revert_Outstanding_PR](../../mappings/QPO_P_004_Revert_Outstanding_PR.md) - จาก `-` → `Pr`

### QPO_M_009_CancelPostBG

```
action-handler-ejbs name=QPO_M_009_CancelPostBG
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("BudgetupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostbudgetFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("BudgetupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostbudgetMovementModels")}
      process ⇒ $P..{"aPredefineNameCR_1",new String("GEN_CO_FTP_003_POST_CR")}
    and-condition
      condition ⇒ ($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameCR_1 orderno=2 returnkey=CancelPostBG
```

stringlist:
```
handler-ejbs
  handler-ejb action=doCancelPostingProcess actionname=CancelPostBG condition=($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#BudgetupdateFacade$*$aPostingFacade#string#Const#PostbudgetFacade$*$aPostingMapFrom#string#Const#BudgetupdateModel$*$aPostingMapTo#string#Const#PostbudgetMovementModels$*$aPredefineNameCR#string#Const#GEN_CO_FTP_003_POST_CR
```


### QPO_M_010_UnRevertPR

```
action-handler-ejbs name=QPO_M_010_UnRevertPR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aDocList_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"flow_refdoctype:txType|flow_refdocno:txNo","true")}
      process ⇒ $P..{"aPostTxFacade_1",new String("BudgetupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostbudgetFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("BudgetupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostbudgetMovementModels")}
      process ⇒ $P..{"aPredefineNameCR_1",new String("GEN_CO_FTP_004_UNREVERT_REF")}
    and-condition
      condition ⇒ ($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doRevertRefPostingProcess parameter-list=paramP_1|actionmainMD_1|aDocList_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameCR_1 orderno=2 returnkey=UnRevertPR
```

stringlist:
```
handler-ejbs
  handler-ejb action=doRevertRefPostingProcess actionname=UnRevertPR condition=($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aDocList#model#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem"),"flow_refdoctype:txType|flow_refdocno:txNo","true")$*$aPostTxFacade#string#Const#BudgetupdateFacade$*$aPostingFacade#string#Const#PostbudgetFacade$*$aPostingMapFrom#string#Const#BudgetupdateModel$*$aPostingMapTo#string#Const#PostbudgetMovementModels$*$aPredefineNameCR#string#Const#GEN_CO_FTP_004_UNREVERT_REF
```


### QUICK_M_002_UpadateToApproveState

```
action-handler-ejbs name=QUICK_M_002_UpadateToApproveState
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("wait")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("user_define_status").equals("y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_1|state_1 orderno=2 returnkey=toApproveState
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=toApproveState condition=[RT]returnactionmain[ERT].getString("user_define_status").equals("y") facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT],"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#wait
```


### QUICK_M_001_UpdateAfterEditApprove

```
action-handler-ejbs name=QUICK_M_001_UpdateAfterEditApprove
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ (red.plugin.core.sd.ActionList.changeStateToEditAfterSendApprove($F,$P.getProperty("model").getString("txNo"),$P.getProperty("model").getString("txType")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=debugLog parameter-list=paramP_1 orderno=2 returnkey=RED_178669528676826
```

stringlist:
```
handler-ejbs
  handler-ejb action=debugLog actionname=RED_178669528676826 condition=(red.plugin.core.sd.ActionList.changeStateToEditAfterSendApprove($F,$P.getProperty("model").getString("txNo"),$P.getProperty("model").getString("txType"))) facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
```


## มุมมองเอกสารใน BP (bpbdview)

`QUICK_PC_002_PO.xml`

```
bpbd-view
  businessprocess name=QUICK_PC_002_PO
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `QUICK_PC_002_PO.xml`
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_SUPER_FLOW` → flow 300006,300009,3000012,3000017,3000018,1,4,5,7,8,9,10,13,14

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `QUICK_PC_002_PO.xml`
- accept: roles `Super_SUPER_FLOW` → flow 300006,300009,3000012,3000017,3000018,4

