# BP GEN_SD_009_Memberpoint

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_SD_009_Memberpoint.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== GEN_SD_009_Memberpoint [null]
  [1] สร้างใบสะสมแต้ม | act=newFrom | src=MP([INITIAL]) | scr=MP/create | ejb=MemberpointFacade.create
  [2] ใบสะสมแต้ม (Auto ทันที) | act=confirm | src=MP(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,MemberpointFacade.getWFDIReferenceList
  [5] ยืนยันใบสะสมแต้ม | act=confirm | src=MP(wait) | scr=/ | ejb=MemberpointFacade.getWFDIReferenceList
  [7] แก้ไขใบสะสมแต้ม | act=update | src=MP(wait) | scr=MP/create | ejb=MemberpointFacade.update
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_19_08_01_MemberpointProcedurePost_Undo

```
action-handler-ejbs name=FT_19_08_01_MemberpointProcedurePost_Undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("wait_cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_1|state_1 orderno=2 returnkey=cancel_wait_memberPoint
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("MemberpointupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("PostmemberpointFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("MemberpointupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("PostmemberpointMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_2",new String("F_19_08_01_CreateMPU_Revert_Memberpoint")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNamePost_2 orderno=3 returnkey=UnpostMemberpoint
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_3|state_3 orderno=4 returnkey=cancelMemberPoint
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=cancel_wait_memberPoint facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT],"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#wait_cancel
  handler-ejb action=doCancelPostingProcess actionname=UnpostMemberpoint facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#MemberpointupdateFacade$*$aPostingFacade#string#Const#PostmemberpointFacade$*$aPostingMapFrom#string#Const#MemberpointupdateModel$*$aPostingMapTo#string#Const#PostmemberpointMovementModels$*$aPredefineNamePost#string#Const#F_19_08_01_CreateMPU_Revert_Memberpoint
  handler-ejb action=changeStateWFDIList actionname=cancelMemberPoint facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT],"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#cancel
```


### FT_19_08_01_MemberpointProcedurePost

```
action-handler-ejbs name=FT_19_08_01_MemberpointProcedurePost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("MemberpointupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostmemberpointFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("MemberpointupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostmemberpointMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_19_08_01_CreateMPU_Revert_Memberpoint")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_19_08_01_CreateMPU_Memberpoint")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNamePost_1|aPredefineNameRevert_1 orderno=2 returnkey=PostMemberpoint
```

stringlist:
```
handler-ejbs
  handler-ejb action=doPostingProcess actionname=PostMemberpoint facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#MemberpointupdateFacade$*$aPostingFacade#string#Const#PostmemberpointFacade$*$aPostingMapFrom#string#Const#MemberpointupdateModel$*$aPostingMapTo#string#Const#PostmemberpointMovementModels$*$aPredefineNamePost#string#Const#F_19_08_01_CreateMPU_Revert_Memberpoint$*$aPredefineNameRevert#string#Const#F_19_08_01_CreateMPU_Memberpoint
```


## มุมมองเอกสารใน BP (bpbdview)

`GEN_SD_009_Memberpoint.xml`

```
bpbd-view
  businessprocess name=GEN_SD_009_Memberpoint
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SD_009_Memberpoint.xml`
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 300004,300006,300008,1,2,5,7

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_SD_009_Memberpoint.xml`
- accept: roles `Super_SUPER_FLOW` → flow 300004,300006,300008,2,5,7

