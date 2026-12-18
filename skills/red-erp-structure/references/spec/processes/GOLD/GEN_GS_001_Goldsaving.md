# BP GEN_GS_001_Goldsaving

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_GS_001_Goldsaving.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_GS_001_Goldsaving [null]
  [1] สร้างใบออมทอง | act=newFrom | src=GS([INITIAL]) | scr=GS/create | ejb=GoldsavingFacade.create
  [2] ยืนยันใบออมทอง (Auto ทันที) | act=confirm | src=GS(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GoldsavingFacade.getWFDIReferenceList
  [5] ยืนยันใบออมทอง | act=confirm | src=GS(wait) | scr=/ | ejb=GoldsavingFacade.getWFDIReferenceList
  [7] แก้ไขใบออมทอง | act=update | src=GS(wait) | scr=GS/create | ejb=GoldsavingFacade.update
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_19_09_01_GoldsavingProcedurePost_Undo

```
action-handler-ejbs name=FT_19_09_01_GoldsavingProcedurePost_Undo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("wait_cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_1|state_1 orderno=2 returnkey=cancel_wait_goldSaving
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("GoldsavingupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("PostgoldsavingFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("GoldsavingupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("PostgoldsavingMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_2",new String("F_19_09_01_CreateGSU_Revert_Goldsaving")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNamePost_2 orderno=3 returnkey=UnpostGoldsaving
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_3|state_3 orderno=4 returnkey=cancelGoldsaving
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=cancel_wait_goldSaving facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT],"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#wait_cancel
  handler-ejb action=doCancelPostingProcess actionname=UnpostGoldsaving facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#GoldsavingupdateFacade$*$aPostingFacade#string#Const#PostgoldsavingFacade$*$aPostingMapFrom#string#Const#GoldsavingupdateModel$*$aPostingMapTo#string#Const#PostgoldsavingMovementModels$*$aPredefineNamePost#string#Const#F_19_09_01_CreateGSU_Revert_Goldsaving
  handler-ejb action=changeStateWFDIList actionname=cancelGoldsaving facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT],"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#cancel
```


### FT_19_09_01_GoldsavingProcedurePost

```
action-handler-ejbs name=FT_19_09_01_GoldsavingProcedurePost
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GoldsavingupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostgoldsavingFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GoldsavingupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostgoldsavingMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_19_09_01_CreateGSU_Revert_Goldsaving")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_19_09_01_CreateGSU_Goldsaving")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNamePost_1|aPredefineNameRevert_1 orderno=2 returnkey=PostGoldsaving
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("GoldsavingcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("PostgoldsavingcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("GoldsavingcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("PostgoldsavingcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_2",new String("F_19_09_01_CreateGSU_Revert_Goldsavingcompany")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_19_09_01_CreateGSU_Goldsavingcompany")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNamePost_2|aPredefineNameRevert_2 orderno=3 returnkey=PostGoldsavingCompany
```

stringlist:
```
handler-ejbs
  handler-ejb action=doPostingProcess actionname=PostGoldsaving facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#GoldsavingupdateFacade$*$aPostingFacade#string#Const#PostgoldsavingFacade$*$aPostingMapFrom#string#Const#GoldsavingupdateModel$*$aPostingMapTo#string#Const#PostgoldsavingMovementModels$*$aPredefineNamePost#string#Const#F_19_09_01_CreateGSU_Revert_Goldsaving$*$aPredefineNameRevert#string#Const#F_19_09_01_CreateGSU_Goldsaving
  handler-ejb action=doPostingProcess actionname=PostGoldsavingCompany facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#GoldsavingcompanyupdateFacade$*$aPostingFacade#string#Const#PostgoldsavingcompanyFacade$*$aPostingMapFrom#string#Const#GoldsavingcompanyupdateModel$*$aPostingMapTo#string#Const#PostgoldsavingcompanyMovementModels$*$aPredefineNamePost#string#Const#F_19_09_01_CreateGSU_Revert_Goldsavingcompany$*$aPredefineNameRevert#string#Const#F_19_09_01_CreateGSU_Goldsavingcompany
```


### FT_48_06_20_CreateGltx_GS_wildfly

```
action-handler-ejbs name=FT_48_06_20_CreateGltx_GS_wildfly
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_20_CreateGltx_GS_wildfly","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.fi.ConditionList.checkCreateGLTX_new(::RED:DATAFROM::)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_AC_005")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=toFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_Gltx condition=red.plugin.core.fi.ConditionList.checkCreateGLTX_new([RT]returnactionmain[ERT]) facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_06_20_CreateGltx_GS_wildfly[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=toFlow condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a  where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
```

- mapping [F_48_06_20_CreateGltx_GS_wildfly](../../mappings/F_48_06_20_CreateGltx_GS_wildfly.md) - จาก `-` → `Gltx`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_GS_001_Goldsaving.xml`

```
bpbd-view
  businessprocess name=GEN_GS_001_Goldsaving
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_GS_001_Goldsaving.xml`
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 300004,300006,300008,1,5,7

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_GS_001_Goldsaving.xml`
- accept: roles `Super_SUPER_FLOW` → flow 5,7,300004,300006,300008,2

