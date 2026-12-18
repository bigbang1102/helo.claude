# BP GEN_PC_001

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_PC_001.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== GEN_PC_001 [null]
  [1] สร้างใบขอซื้อ | act=newFrom | src=PR([INITIAL]) | scr=PR/create | ejb=WFControllerFacade.changeStateWFDIList,PrFacade.create,ApproveFacade.create,PrFacade.update
  [2] แก้ไขใบขอซื้อ | act=update | src=PR(new) | scr=PR/create | ejb=PrFacade.update
  [3] ส่งไปอนุมัติระดับหัวหน้าแผนก | act=confirm | src=PR(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PrFacade.getWFDIReferenceList,ApproveFacade.create
  [4] อนุมัติใบขอซื้อระดับหัวหน้าแผนก | act=approve | src=PR(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PrFacade.getWFDIReferenceList,PrFacade.update
  [5] ระบุ ราคา,vendor | act=update | src=PR(wait1) | scr=PR/create | ejb=WFControllerFacade.changeStateWFDIList,PrFacade.update
  [6] เอกสารแนบการอนุมัติใบขอซื้อ | act=waitstate | src=PR(wait1) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] แยกส่งไปขอซื้อตามกลุ่ม | act=confirm | src=PR(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PrFacade.getWFDIReferenceList
  [8] รออนุมัติขอซื้อตามกลุ่ม | act=waitstate | src=PR(wait2) | scr=/ | ejb=WFControllerFacade.waitstate
  [9] ทำกระบวนการเมื่ออนุมัติครบทุกกลุ่ม | act=confirm | src=PR(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PrFacade.getWFDIReferenceList
  [10] รอสร้างใบสั่งซื้อ | act=waitstate | src=PR(active) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_CO_FTM_003_CANCEL_POSTBG

```
action-handler-ejbs name=GEN_CO_FTM_003_CANCEL_POSTBG
  industry-sector ⇒ gen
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


### GEN_CO_FTM_002_POSTBG_PR

```
action-handler-ejbs name=GEN_CO_FTM_002_POSTBG_PR
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("BudgetupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostbudgetFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("BudgetupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostbudgetMovementModels")}
      process ⇒ $P..{"aPredefineNameCR_1",new String("GEN_CO_FTP_003_POST_CR")}
      process ⇒ $P..{"aPredefineNameDR_1",new String("GEN_CO_FTP_002_POST_DR_PR")}
    and-condition
      condition ⇒ ($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameCR_1|aPredefineNameDR_1 orderno=2 returnkey=PostBG
```

stringlist:
```
handler-ejbs
  handler-ejb action=doPostingProcess actionname=PostBG condition=($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#BudgetupdateFacade$*$aPostingFacade#string#Const#PostbudgetFacade$*$aPostingMapFrom#string#Const#BudgetupdateModel$*$aPostingMapTo#string#Const#PostbudgetMovementModels$*$aPredefineNameCR#string#Const#GEN_CO_FTP_003_POST_CR$*$aPredefineNameDR#string#Const#GEN_CO_FTP_002_POST_DR_PR
```


### GEN_PC_M_PR_005_Approve_Role

```
action-handler-ejbs name=GEN_PC_M_PR_005_Approve_Role
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_M_PR_Approve_Role","PrFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateRoleRequest
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateRoleRequest facade=PrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_M_PR_Approve_Role[RT]returnactionmain[ERT]
```

- mapping [GEN_PC_M_PR_Approve_Role](../../mappings/GEN_PC_M_PR_Approve_Role.md) - จาก `-` → `Pr`

### GEN_PC_M_PR_001_APPROVE_UNDO

```
action-handler-ejbs name=GEN_PC_M_PR_001_APPROVE_UNDO
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"txtype_1",::RED:DATAFROM::.getString("txType")}
      process ⇒ $P..{"txno_1",::RED:DATAFROM::.getString("txNo")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApproveFacade action=remove parameter-list=txtype_1|txno_1 orderno=2 returnkey=remove_approve
```

stringlist:
```
handler-ejbs
  handler-ejb action=remove actionname=remove_approve facade=ApproveFacade parameter=txtype#string#System#[RT]returnactionmain[ERT].getString("txType")$*$txno#string#System#[RT]returnactionmain[ERT].getString("txNo")
```


### GEN_PC_CREATE_PRI_UNDO

```
action-handler-ejbs name=GEN_PC_CREATE_PRI_UNDO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("SELECT txno as FLOW_REFDOCNO, txtype as FLOW_REFDOCTYPE FROM pripri where flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=cancel_PRI
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=cancel_PRI facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT txno as FLOW_REFDOCNO, txtype as FLOW_REFDOCTYPE FROM pripri where flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")$*$state#string#Const#cancel
```


### GEN_PC_CREATE_PRI

```
action-handler-ejbs name=GEN_PC_CREATE_PRI
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_PIA_BY_PR","PriFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=A").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PriFacade action=create parameter-list=model_1 orderno=2 returnkey=createPIA
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"PriFacade", $RETURN_EXEC.{"createPIA"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Update_PRI_Sumvalue","PriFacade",$F.{"PriFacade", $RETURN_EXEC.{"createPIA"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"PriFacade", $RETURN_EXEC.{"createPIA"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=A").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PriFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=updatePIA
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_PIB_BY_PR","PriFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=B").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PriFacade action=create parameter-list=model_3 orderno=4 returnkey=createPIB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"PriFacade", $RETURN_EXEC.{"createPIB"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Update_PRI_Sumvalue","PriFacade",$F.{"PriFacade", $RETURN_EXEC.{"createPIB"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"PriFacade", $RETURN_EXEC.{"createPIB"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=B").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PriFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=updatePIB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_PIC_BY_PR","PriFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=C").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PriFacade action=create parameter-list=model_5 orderno=6 returnkey=createPIC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",$F.{"PriFacade", $RETURN_EXEC.{"createPIC"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Update_PRI_Sumvalue","PriFacade",$F.{"PriFacade", $RETURN_EXEC.{"createPIC"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"PriFacade", $RETURN_EXEC.{"createPIC"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=C").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PriFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=updatePIC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_PID_BY_PR","PriFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=D").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PriFacade action=create parameter-list=model_7 orderno=8 returnkey=createPID
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",$F.{"PriFacade", $RETURN_EXEC.{"createPID"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Update_PRI_Sumvalue","PriFacade",$F.{"PriFacade", $RETURN_EXEC.{"createPID"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"PriFacade", $RETURN_EXEC.{"createPID"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=D").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PriFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=updatePID
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_PIE_BY_PR","PriFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=E").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PriFacade action=create parameter-list=model_9 orderno=10 returnkey=createPIE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_10",$F.{"PriFacade", $RETURN_EXEC.{"createPIE"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_10",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Update_PRI_Sumvalue","PriFacade",$F.{"PriFacade", $RETURN_EXEC.{"createPIE"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"PriFacade", $RETURN_EXEC.{"createPIE"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=E").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PriFacade action=update parameter-list=oldTxNo_10|model_10 orderno=11 returnkey=updatePIE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_11",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_11",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Pr_Init_PistatusItem","PrFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_11|model_11 orderno=12 returnkey=updatePr
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_12",$CURRENTUSERID}
      process ⇒ $P..{"txType_12",$F.{"PriFacade", $RETURN_EXEC.{"createPIA"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_12",$F.{"PriFacade", $RETURN_EXEC.{"createPIA"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_12",new String("new")}
      process ⇒ $P..{"bpName_12",new String("GEN_PC_002_1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=A").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_12|txType_12|txNo_12|state_12|bpName_12 orderno=13 returnkey=createFlowPIA
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_13",$CURRENTUSERID}
      process ⇒ $P..{"txType_13",$F.{"PriFacade", $RETURN_EXEC.{"createPIB"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_13",$F.{"PriFacade", $RETURN_EXEC.{"createPIB"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_13",new String("new")}
      process ⇒ $P..{"bpName_13",new String("GEN_PC_002_2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=B").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_13|txType_13|txNo_13|state_13|bpName_13 orderno=14 returnkey=createFlowPIB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_14",$CURRENTUSERID}
      process ⇒ $P..{"txType_14",$F.{"PriFacade", $RETURN_EXEC.{"createPIC"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_14",$F.{"PriFacade", $RETURN_EXEC.{"createPIC"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_14",new String("new")}
      process ⇒ $P..{"bpName_14",new String("GEN_PC_002_3")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=C").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_14|txType_14|txNo_14|state_14|bpName_14 orderno=15 returnkey=createFlowPIC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_15",$CURRENTUSERID}
      process ⇒ $P..{"txType_15",$F.{"PriFacade", $RETURN_EXEC.{"createPID"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_15",$F.{"PriFacade", $RETURN_EXEC.{"createPID"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_15",new String("new")}
      process ⇒ $P..{"bpName_15",new String("GEN_PC_002_4")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=D").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_15|txType_15|txNo_15|state_15|bpName_15 orderno=16 returnkey=createFlowPID
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_16",$CURRENTUSERID}
      process ⇒ $P..{"txType_16",$F.{"PriFacade", $RETURN_EXEC.{"createPIE"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_16",$F.{"PriFacade", $RETURN_EXEC.{"createPIE"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_16",new String("new")}
      process ⇒ $P..{"bpName_16",new String("GEN_PC_002_5")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_group=E").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_16|txType_16|txNo_16|state_16|bpName_16 orderno=17 returnkey=createFlowPIE
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createPIA condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=A").size()>0 facade=PriFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_PIA_BY_PR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updatePIA condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=A").size()>0 facade=PriFacade parameter=oldTxNo#String#System#[RT]createPIA[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_Update_PRI_Sumvalue[RT]createPIA[ERT]
  handler-ejb action=create actionname=createPIB condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=B").size()>0 facade=PriFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_PIB_BY_PR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updatePIB condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=B").size()>0 facade=PriFacade parameter=oldTxNo#String#System#[RT]createPIB[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_Update_PRI_Sumvalue[RT]createPIB[ERT]
  handler-ejb action=create actionname=createPIC condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=C").size()>0 facade=PriFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_PIC_BY_PR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updatePIC condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=C").size()>0 facade=PriFacade parameter=oldTxNo#String#System#[RT]createPIC[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_Update_PRI_Sumvalue[RT]createPIC[ERT]
  handler-ejb action=create actionname=createPID condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=D").size()>0 facade=PriFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_PID_BY_PR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updatePID condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=D").size()>0 facade=PriFacade parameter=oldTxNo#String#System#[RT]createPID[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_Update_PRI_Sumvalue[RT]createPID[ERT]
  handler-ejb action=create actionname=createPIE condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=E").size()>0 facade=PriFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_PIE_BY_PR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updatePIE condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=E").size()>0 facade=PriFacade parameter=oldTxNo#String#System#[RT]createPIE[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_Update_PRI_Sumvalue[RT]createPIE[ERT]
  handler-ejb action=update actionname=updatePr facade=PrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_Pr_Init_PistatusItem[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=createFlowPIA condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=A").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createPIA[ERT].getString("txType")$*$txNo#string#System#[RT]createPIA[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_PC_002_1
  handler-ejb action=createDIPI actionname=createFlowPIB condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=B").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createPIB[ERT].getString("txType")$*$txNo#string#System#[RT]createPIB[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_PC_002_2
  handler-ejb action=createDIPI actionname=createFlowPIC condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=C").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createPIC[ERT].getString("txType")$*$txNo#string#System#[RT]createPIC[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_PC_002_3
  handler-ejb action=createDIPI actionname=createFlowPID condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=D").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createPID[ERT].getString("txType")$*$txNo#string#System#[RT]createPID[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_PC_002_4
  handler-ejb action=createDIPI actionname=createFlowPIE condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_group=E").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createPIE[ERT].getString("txType")$*$txNo#string#System#[RT]createPIE[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_PC_002_5
```

- mapping [GEN_PC_Create_PIA_BY_PR](../../mappings/GEN_PC_Create_PIA_BY_PR.md) - จาก `-` → `Pri`
- mapping [GEN_PC_Update_PRI_Sumvalue](../../mappings/GEN_PC_Update_PRI_Sumvalue.md) - จาก `-` → `Pri`
- mapping [GEN_PC_Create_PIB_BY_PR](../../mappings/GEN_PC_Create_PIB_BY_PR.md) - จาก `-` → `Pri`
- mapping [GEN_PC_Create_PIC_BY_PR](../../mappings/GEN_PC_Create_PIC_BY_PR.md) - จาก `-` → `Pri`
- mapping [GEN_PC_Create_PID_BY_PR](../../mappings/GEN_PC_Create_PID_BY_PR.md) - จาก `-` → `Pri`
- mapping [GEN_PC_Create_PIE_BY_PR](../../mappings/GEN_PC_Create_PIE_BY_PR.md) - จาก `-` → `Pri`
- mapping [GEN_PC_Pr_Init_PistatusItem](../../mappings/GEN_PC_Pr_Init_PistatusItem.md) - จาก `-` → `Pr`

### GEN_PC_FTM_001_UpdatePr_By_AllPi

```
action-handler-ejbs name=GEN_PC_FTM_001_UpdatePr_By_AllPi
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_FTP_001_UpdatePr_By_AllPi","PrFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updatePr_By_AllPi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_PR_UPDATE_AFTER_CREATE","PrFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_PR_AFTER_CREATE
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updatePr_By_AllPi facade=PrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_FTP_001_UpdatePr_By_AllPi[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_PR_AFTER_CREATE facade=PrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_PC_PR_UPDATE_AFTER_CREATE[RT]returnactionmain[ERT]
```

- mapping [GEN_PC_FTP_001_UpdatePr_By_AllPi](../../mappings/GEN_PC_FTP_001_UpdatePr_By_AllPi.md) - จาก `-` → `Pr`
- mapping [GEN_PC_PR_UPDATE_AFTER_CREATE](../../mappings/GEN_PC_PR_UPDATE_AFTER_CREATE.md) - จาก `-` → `Pr`

### GEN_PC_M_PR_004_CANCEL_UNAPPROVE

```
action-handler-ejbs name=GEN_PC_M_PR_004_CANCEL_UNAPPROVE
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_Update_PrMatchItem_ApproveStatus","PrFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=findApprovePRItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_PRA_BY_PR","PraFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT B.APPROVE_STATUS FROM prpr A, prprmaterialitem B WHERE A.TXNO="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+ " AND B.APPROVE_STATUS=1 AND A.ID=B.PRID", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PraFacade action=create parameter-list=model_2 orderno=3 returnkey=CreatePra
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"PraFacade", $RETURN_EXEC.{"CreatePra"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("new")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreatePra"} != null && $F.{"PraFacade", $RETURN_EXEC.{"CreatePra"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=change_state
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_Delete_Pr_UnApproveStatus","PrFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=delete_unApprove
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_Recal_Pr_Standard","PrFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=PR_recal_item
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_65_08_Update_AdjustVat_PR","PrFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=update_AdjustVat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_UPDATE_PR_Sumvalue","PrFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=update_PR_Sumvalue
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("Update_PR_After_deleteUnapprove","PrFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=update_pr_after_deleteapprove
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=findApprovePRItem facade=PrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_Update_PrMatchItem_ApproveStatus[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=CreatePra condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT B.APPROVE_STATUS FROM prpr A, prprmaterialitem B WHERE A.TXNO="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+ " AND B.APPROVE_STATUS=1 AND A.ID=B.PRID", "").size()>0 facade=PraFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_PRA_BY_PR[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=change_state condition=[RTV]CreatePra[ERTV] != null [AND] [RT]CreatePra[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]CreatePra[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new
  handler-ejb action=update actionname=delete_unApprove facade=PrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_Delete_Pr_UnApproveStatus[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=PR_recal_item facade=PrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_Recal_Pr_Standard[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_AdjustVat facade=PrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_65_08_Update_AdjustVat_PR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_PR_Sumvalue facade=PrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_PC_UPDATE_PR_Sumvalue[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_pr_after_deleteapprove facade=PrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#Update_PR_After_deleteUnapprove[RT]returnactionmain[ERT]
```

- mapping [GEN_PC_P_Update_PrMatchItem_ApproveStatus](../../mappings/GEN_PC_P_Update_PrMatchItem_ApproveStatus.md) - จาก `-` → `Pr`
- mapping [GEN_PC_Create_PRA_BY_PR](../../mappings/GEN_PC_Create_PRA_BY_PR.md) - จาก `-` → `Pra`
- mapping [GEN_PC_P_Delete_Pr_UnApproveStatus](../../mappings/GEN_PC_P_Delete_Pr_UnApproveStatus.md) - จาก `-` → `Pr`
- mapping [GEN_PC_P_Recal_Pr_Standard](../../mappings/GEN_PC_P_Recal_Pr_Standard.md) - จาก `-` → `Pr`
- mapping [F_65_08_Update_AdjustVat_PR](../../mappings/F_65_08_Update_AdjustVat_PR.md) - จาก `-` → `Pr`
- mapping [GEN_PC_UPDATE_PR_Sumvalue](../../mappings/GEN_PC_UPDATE_PR_Sumvalue.md) - จาก `-` → `Pr`
- mapping [Update_PR_After_deleteUnapprove](../../mappings/Update_PR_After_deleteUnapprove.md) - จาก `-` → `Pr`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_PC_001.xml`

```
bpbd-view
  businessprocess name=GEN_PC_001
```

`GEN_PC_001_PR_PR500.xml`

```
bpbd-view
  businessprocess name=GEN_PC_001_PR_PR500
```

## ตัวกรอง worklist

`GEN_PC_001.xml`

```
workflow-filter
  business-process name=GEN_PC_001
    flows
      flow flow-id=3
        filter-attribute doc-id=2003
          filter-attribute-member businessdocument-from=PR data-type=red.inf.pr.pr.PrModel flow-destination=4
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
              attribute data-from=txNo data-type=java.lang.String description=เลขที่เอกสาร search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String description=เลขที่อ้างอิง search-field=v2
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute data-from=vat_businesspartnerName data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute data-from=present_toName data-type=java.lang.String description=เสนอ search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=1
        filter-attribute doc-id=1001
          filter-attribute-member businessdocument-from=PR data-type=red.inf.pr.pr.PrModel flow-destination=2,3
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
              attribute data-from=txNo data-type=java.lang.String description=เลขที่เอกสาร search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String description=เลขที่อ้างอิง search-field=v2
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute data-from=vat_businesspartnerName data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute data-from=present_toName data-type=java.lang.String description=เสนอ search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=7
        filter-attribute doc-id=1007
          filter-attribute-member businessdocument-from=PR data-type=red.inf.pr.pr.PrModel flow-destination=8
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
              attribute data-from=vat_businesspartnerName data-type=java.lang.String search-field=v4
              attribute data-from=present_toName data-type=java.lang.String search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=5
        filter-attribute doc-id=1005
          filter-attribute-member businessdocument-from=PR data-type=red.inf.pr.pr.PrModel flow-destination=7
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
              attribute data-from=txNo data-type=java.lang.String description=เลขที่เอกสาร search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String description=เลขที่อ้างอิง search-field=v2
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute data-from=vat_businesspartnerName data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute data-from=present_toName data-type=java.lang.String description=เสนอ search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=4
        filter-attribute doc-id=1004
          filter-attribute-member businessdocument-from=PR data-type=red.inf.pr.pr.PrModel flow-destination=5,6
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
              attribute data-from=txNo data-type=java.lang.String description=เลขที่เอกสาร search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String description=เลขที่อ้างอิง search-field=v2
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute data-from=vat_businesspartnerName data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute data-from=present_toName data-type=java.lang.String description=เสนอ search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=cur_netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=9
      flow flow-id=8
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_001.xml`
- accept: roles `REDField` → flow 4|role|PR.role_destination,3|user|PR.user_destination,7|user|PR.user_destination
- accept: roles `AUTOACTION_autoactionrole` → flow 9
- accept: roles `BS_by_system` → flow 9
- accept: roles `GEN_PC_001_A1` → flow 1
- accept: roles `GEN_PC_001_A2` → flow 2
- accept: roles `GEN_PC_001_A3` → flow 300004,300005,300009,3000011,3000014,3
- accept: roles `GEN_PC_001_A4` → flow 4,300004,300005,300009,3000011,3000014
- accept: roles `GEN_PC_001_A5` → flow 5
- accept: roles `GEN_PC_001_A6` → flow 6
- accept: roles `GEN_PC_001_A7` → flow 7
- accept: roles `REDField` → flow 4|role|PR.role_destination,3|user|PR.user_destination,7|user|PR.user_destination
- accept: roles `Super_SUPER_FLOW` → flow 1,2,5,4,7,3

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_PC_001.xml`
- accept: roles `REDField` → flow 3|role|PR.role_destination
- accept: roles `GEN_PC_001_A1_U` → flow 1
- accept: roles `GEN_PC_001_A3_U` → flow 3
- accept: roles `GEN_PC_001_A4_U` → flow 4
- accept: roles `GEN_PC_001_A5_U` → flow 5
- accept: roles `GEN_PC_001_A7_U` → flow 7
- accept: roles `GEN_PC_001_A8_U` → flow 8
- accept: roles `REDField` → flow 3|role|PR.role_destination
- accept: roles `Super_GEN_PC_001_A9_U` → flow 300004,300005,300009,3000011,3000014,9
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,7,9,8,3

