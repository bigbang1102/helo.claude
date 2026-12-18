# BP QUICK_AC_001_GLTX

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/QUICK_AC_001_GLTX.xml`
- โมดูล: AC

## ขั้นตอน (flow)

```
== QUICK_AC_001_GLTX [Test]
  [1] บันทึกบัญชี | act=newFrom | src=QGL([INITIAL]) | scr=QGL/create | ejb=GltxFacade.create
  [6] auto action | act=confirm | src=QGL(new) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,GltxFacade.update
  [3] แก้ไขบันทึกบัญชี | act=update | src=QGL(wait) | scr=QGL/create | ejb=GltxFacade.update
  [4] บันทึกบัญชี | act=confirm | src=QGL(wait) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,GltxFacade.update
  [5] ยกเลิก | act=confirm | src=QGL(wait) | scr=/ | ejb=GltxFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_48_05_GltxProcedurePost_Undo

```
action-handler-ejbs name=FT_48_05_GltxProcedurePost_Undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST( ::RED:DATAFROM:: , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("success_revert")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=cancelGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_05_01_LoadGltx","GltxFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where txno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=LoadGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_05_02_Create_Gltx_Reverse","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && ($VG.getString("GL_REVERSE_MODE")==null || $VG.getString("GL_REVERSE_MODE").equals("REVERSE"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeStateUnpostReverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_5",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("status").equals("wait1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_5 orderno=6 returnkey=PostReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels_AdjustGL",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("status").equals("wait1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostReverseGltxAdjustGL
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_7",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("status").equals("wait1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=ChangeStatePostReverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("F_48_05_03_Create_Gltx_Negative","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $VG.getString("GL_REVERSE_MODE").equals("NEGATIVE")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_8 orderno=9 returnkey=CreateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_9",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_9",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFConatrollerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=ChangeStateUnpostNegative
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_10",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("status").equals("wait1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_10 orderno=11 returnkey=PostNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_11",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels_AdjustGL",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("status").equals("wait1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_11 orderno=12 returnkey=PostNegativeGltxAdjustGL
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_12",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_12",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_12",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("status").equals("wait1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_12|refList_12|state_12 orderno=13 returnkey=ChangeStatePostReverseNegative
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=cancelGltx facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( [RT]returnactionmain[ERT]  , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=update actionname=LoadGltx condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where txno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")), "").size()>0 facade=GltxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_48_05_01_LoadGltx[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=CreateReverseGltx condition=[RTV]LoadGltx[ERTV] != null [AND] ($VG.getString("GL_REVERSE_MODE")==null [OR] $VG.getString("GL_REVERSE_MODE").equals("REVERSE")) facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_05_02_Create_Gltx_Reverse[RT]LoadGltx[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateUnpostReverse condition=[RTV]CreateReverseGltx[ERTV] != null [AND] [RT]CreateReverseGltx[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]CreateReverseGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#wait1
  handler-ejb action=repost_None2Begin actionname=PostReverseGltx condition=[RTV]CreateReverseGltx[ERTV] != null [AND] [RT]CreateReverseGltx[ERT].getProperty("txNo") != null [AND] [RT]CreateReverseGltx[ERT].getString("status").equals("wait1") facade=PostgltxFacade parameter=pendmodels#undefined#Model#GltxModel2PostgltxMovementModels[RT]CreateReverseGltx[ERT]
  handler-ejb action=repost_None2Begin actionname=PostReverseGltxAdjustGL condition=[RTV]CreateReverseGltx[ERTV] != null [AND] [RT]CreateReverseGltx[ERT].getProperty("txNo") != null [AND] [RT]CreateReverseGltx[ERT].getString("status").equals("wait1") facade=PostgltxFacade parameter=pendmodels#undefined#Model#GltxModel2PostgltxMovementModels_AdjustGL[RT]CreateReverseGltx[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStatePostReverse condition=[RTV]CreateReverseGltx[ERTV] != null [AND] [RT]CreateReverseGltx[ERT].getProperty("txNo") != null [AND] [RT]CreateReverseGltx[ERT].getString("status").equals("wait1") facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]CreateReverseGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success
  handler-ejb action=create actionname=CreateNegativeGltx condition=[RTV]LoadGltx[ERTV] != null [AND] $VG.getString("GL_REVERSE_MODE").equals("NEGATIVE") facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_05_03_Create_Gltx_Negative[RT]LoadGltx[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateUnpostNegative condition=[RTV]CreateNegativeGltx[ERTV] != null [AND] [RT]CreateNegativeGltx[ERT].getProperty("txNo") != null facade=WFConatrollerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]CreateNegativeGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#wait1
  handler-ejb action=repost_None2Begin actionname=PostNegativeGltx condition=[RTV]CreateNegativeGltx[ERTV] != null [AND] [RT]CreateNegativeGltx[ERT].getProperty("txNo") != null [AND] [RT]CreateNegativeGltx[ERT].getString("status").equals("wait1") facade=PostgltxFacade parameter=pendmodels#undefined#Model#GltxModel2PostgltxMovementModels[RT]CreateNegativeGltx[ERT]
  handler-ejb action=repost_None2Begin actionname=PostNegativeGltxAdjustGL condition=[RTV]CreateNegativeGltx[ERTV] != null [AND] [RT]CreateNegativeGltx[ERT].getProperty("txNo") != null [AND] [RT]CreateNegativeGltx[ERT].getString("status").equals("wait1") facade=PostgltxFacade parameter=pendmodels#undefined#Model#GltxModel2PostgltxMovementModels_AdjustGL[RT]CreateNegativeGltx[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStatePostReverseNegative condition=[RTV]CreateNegativeGltx[ERTV] != null [AND] [RT]CreateNegativeGltx[ERT].getProperty("txNo") != null [AND] [RT]CreateNegativeGltx[ERT].getString("status").equals("wait1") facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]CreateNegativeGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success
```

- mapping [F_48_05_01_LoadGltx](../../mappings/F_48_05_01_LoadGltx.md) - จาก `-` → `Gltx`
- mapping [F_48_05_02_Create_Gltx_Reverse](../../mappings/F_48_05_02_Create_Gltx_Reverse.md) - จาก `-` → `Gltx`
- mapping [F_48_05_03_Create_Gltx_Negative](../../mappings/F_48_05_03_Create_Gltx_Negative.md) - จาก `-` → `Gltx`

### FT_48_04_GltxProcedurePost

```
action-handler-ejbs name=FT_48_04_GltxProcedurePost
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_07_Update_Gltx_AdjustGL_DR","GltxFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.flow_refdocno, a.status, a.txno, sum(b.dramount) as dr, sum(b.cramount) as cr from gltxgltx a left join gltxgltxglaccountitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having round(dr-cr,5)<0 ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_Diff_DR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_07_Update_Gltx_AdjustGL_CR","GltxFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.flow_refdocno, a.status, a.txno, sum(b.dramount) as dr, sum(b.cramount) as cr from gltxgltx a left join gltxgltxglaccountitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having round(dr-cr,5)>0 ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Diff_CR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_3",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_3 orderno=4 returnkey=PostGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_4",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels_AdjustGL",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_4 orderno=5 returnkey=PostGltxAdjustGL
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_Diff_DR condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.flow_refdocno, a.status, a.txno, sum(b.dramount) as dr, sum(b.cramount) as cr from gltxgltx a left join gltxgltxglaccountitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having round(dr-cr,5)<0 ", "").size()>0 facade=GltxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_48_07_Update_Gltx_AdjustGL_DR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_Diff_CR condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.flow_refdocno, a.status, a.txno, sum(b.dramount) as dr, sum(b.cramount) as cr from gltxgltx a left join gltxgltxglaccountitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having round(dr-cr,5)>0 ", "").size()>0 facade=GltxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_48_07_Update_Gltx_AdjustGL_CR[RT]returnactionmain[ERT]
  handler-ejb action=repost_None2Begin actionname=PostGltx facade=PostgltxFacade parameter=pendmodels#undefined#Model#GltxModel2PostgltxMovementModels[RT]returnactionmain[ERT]
  handler-ejb action=repost_None2Begin actionname=PostGltxAdjustGL facade=PostgltxFacade parameter=pendmodels#undefined#Model#GltxModel2PostgltxMovementModels_AdjustGL[RT]returnactionmain[ERT]
```

- mapping [F_48_07_Update_Gltx_AdjustGL_DR](../../mappings/F_48_07_Update_Gltx_AdjustGL_DR.md) - จาก `-` → `Gltx`
- mapping [F_48_07_Update_Gltx_AdjustGL_CR](../../mappings/F_48_07_Update_Gltx_AdjustGL_CR.md) - จาก `-` → `Gltx`


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `QUICK_AC_001_GLTX.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 6,300003,300005,300007,300009
- accept: roles `BS_by_system` → flow 6
- accept: roles `Super_SUPER_FLOW` → flow 1,3,4,5,300003,300005,300007,300009

