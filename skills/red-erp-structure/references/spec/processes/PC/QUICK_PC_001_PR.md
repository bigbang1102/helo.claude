# BP QUICK_PC_001_PR

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/QUICK_PC_001_PR.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== QUICK_PC_001_PR [null]
  [1] สร้างใบขอซื้อ | act=newFrom | src=QPR([INITIAL]) | scr=QPR/create | ejb=PrFacade.create
  [3] auto action | act=confirm | src=QPR(new) | scr=/ | ejb=PrFacade.getWFDIReferenceList
  [4] บันทึกการแก้ไข | act=update | src=QPR(new1) | scr=QPR/create | ejb=PrFacade.update
  [5] ปิดใบใบขอซื้อ | act=confirm | src=QPR(new1) | scr=/ | ejb=PrFacade.getWFDIReferenceList
  [15] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QPR(new1) | scr=/ | ejb=PrFacade.getWFDIReferenceList
  [16] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QPR(new1) | scr=/ | ejb=PrFacade.getWFDIReferenceList
  [6] ส่งอนุมัติ | act=waitstate | src=QPR(new1) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] อนุมัติใบขอซื้อ | act=confirm | src=QPR(wait) | scr=/ | ejb=PrFacade.getWFDIReferenceList
  [8] ไม่อนุมัติใบขอซื้อ | act=confirm | src=QPR(wait) | scr=/ | ejb=PrFacade.getWFDIReferenceList
  [9] ส่งคืนแก้ไข | act=confirm | src=QPR(wait) | scr=/ | ejb=PrFacade.getWFDIReferenceList
  [10] ปิดใบขอซื้อ | act=confirm | src=QPR(active) | scr=/ | ejb=PrFacade.getWFDIReferenceList
  [11] New Patial | act=waitstate | src=QPR(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [12] Approve Patial | act=waitstate | src=QPR(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [13] ปิดใบขอซื้อ | act=confirm | src=QPR(new1_patial) | scr=/ | ejb=PrFacade.getWFDIReferenceList
  [14] ปิดใบขอซื้อ | act=confirm | src=QPR(active_patial) | scr=/ | ejb=PrFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### QPR_M_001_PostBudget

```
action-handler-ejbs name=QPR_M_001_PostBudget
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
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameCR_1|aPredefineNameDR_1 orderno=2 returnkey=PostBudget
```

stringlist:
```
handler-ejbs
  handler-ejb action=doPostingProcess actionname=PostBudget condition=($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#BudgetupdateFacade$*$aPostingFacade#string#Const#PostbudgetFacade$*$aPostingMapFrom#string#Const#BudgetupdateModel$*$aPostingMapTo#string#Const#PostbudgetMovementModels$*$aPredefineNameCR#string#Const#GEN_CO_FTP_003_POST_CR$*$aPredefineNameDR#string#Const#GEN_CO_FTP_002_POST_DR_PR
```


### QPR_M_002_ChangePRToCancel

```
action-handler-ejbs name=QPR_M_002_ChangePRToCancel
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST( $F.getModels( "PrFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangePRToCancel
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=ChangePRToCancel facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "PrFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
```


### QPR_M_003_UnPostBudget

```
action-handler-ejbs name=QPR_M_003_UnPostBudget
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
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameCR_1 orderno=2 returnkey=UnPostBudget
```

stringlist:
```
handler-ejbs
  handler-ejb action=doCancelPostingProcess actionname=UnPostBudget condition=($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#BudgetupdateFacade$*$aPostingFacade#string#Const#PostbudgetFacade$*$aPostingMapFrom#string#Const#BudgetupdateModel$*$aPostingMapTo#string#Const#PostbudgetMovementModels$*$aPredefineNameCR#string#Const#GEN_CO_FTP_003_POST_CR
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

`QUICK_PC_001_PR.xml`

```
bpbd-view
  businessprocess name=QUICK_PC_001_PR
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `QUICK_PC_001_PR.xml`
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,7,8,9,10,13,14,300006,300008,3000012,3000017,3000018

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `QUICK_PC_001_PR.xml`
- accept: roles `Super_SUPER_FLOW` → flow 300006,300008,3000012,3000017,3000018,4

