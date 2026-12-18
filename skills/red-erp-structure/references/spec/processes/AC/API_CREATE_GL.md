# BP API_CREATE_GL

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_CREATE_GL.xml`
- โมดูล: AC

## ขั้นตอน (flow)

```
== API_CREATE_GL [null]
  [1] CreateGL | act=newFrom | src=GL([INITIAL]) | scr=GL/create | ejb=GltxFacade.create
  [4] AfterCreate | act=confirm | src=GL(new) | scr=/ | ejb=GltxFacade.getWFDIReferenceList
  [5] บันทึกรายการลงบัญชี | act=confirm | src=GL(wait1) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,GltxFacade.update,WFControllerFacade.changeStateWFDIList
  [3] แก้ไขรายการลงบัญชี | act=update | src=GL(wait) | scr=GL/create | ejb=GltxFacade.update
  [6] บันทึกรายการลงบัญชี | act=confirm | src=GL(wait) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,GltxFacade.update
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_48_06_24_CreateGltx_API

```
action-handler-ejbs name=FT_48_06_24_CreateGltx_API
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate_new","GltxFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("internal_refdoctype").equals("userdefine")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=AfterCreate_new
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate_CostCenter","GltxFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getProperty("internal_refdoctype").equals("userdefine")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getProperty("internal_refdoctype").equals("userdefine")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_25_Update_Gltx_GLaccountitem_Sum0","GltxFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_GLACCOUNTITEM_SUM0").equals("Y") && ::RED:DATAFROM::.getProperty("GLAccountItem").size()==0 && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.id having s"+"um(b.dramount)=s"+"um(b.cramount) and s"+"um(b.dramount)+s"+"um(b.cramount)<>0 ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Update_Gltx_AfterCreate_Sum0
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate_default","GltxFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getProperty("internal_refdoctype").equals("userdefine") && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, a.flow_refdocno, b.detailorderno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, d.name as viewname, e.profitcenterhierarchy1code from gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid inner join glaccountglaccount c on b.glaccountid=c.id and c.profitcenter="+red.kernel.dao.SQLTools.SQLString("Y")+" inner join profitcenterviewprofitcenterview d on d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" left join gltxgltxprofitcenterglitem e on a.id=e.gltxid and d.id=e.profitcenterviewid and c.id=e.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and e.profitcenterhierarchy1code is null ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_Gltx_AfterCreate_default
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",::RED:DATAFROM::.getString("txType")}
      process ⇒ $P..{"txNo_6",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_AC_005")}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=ChangeStateNewPI_Gltx
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=AfterCreate_new condition=[RT]returnactionmain[ERT].getProperty("internal_refdoctype").equals("userdefine") facade=GltxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_48_06_Update_Gltx_AfterCreate_new[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_Gltx_AfterCreate condition=![RT]returnactionmain[ERT].getProperty("internal_refdoctype").equals("userdefine") facade=GltxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_48_06_Update_Gltx_AfterCreate_CostCenter[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_Gltx_AfterCreate1 condition=![RT]returnactionmain[ERT].getProperty("internal_refdoctype").equals("userdefine") facade=GltxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_48_06_Update_Gltx_AfterCreate[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_Gltx_AfterCreate_Sum0 condition=($VG.getString("POST_GLTX_GLACCOUNTITEM_SUM0").equals("Y") [AND] [RT]returnactionmain[ERT].getProperty("GLAccountItem").size()==0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.id having s"+"um(b.dramount)=s"+"um(b.cramount) and s"+"um(b.dramount)+s"+"um(b.cramount)<>0 ", "").size()>0) facade=GltxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_48_06_25_Update_Gltx_GLaccountitem_Sum0[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_Gltx_AfterCreate_default condition=![RT]returnactionmain[ERT].getProperty("internal_refdoctype").equals("userdefine") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, a.flow_refdocno, b.detailorderno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, d.name as viewname, e.profitcenterhierarchy1code from gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid inner join glaccountglaccount c on b.glaccountid=c.id and c.profitcenter="+red.kernel.dao.SQLTools.SQLString("Y")+" inner join profitcenterviewprofitcenterview d on d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" left join gltxgltxprofitcenterglitem e on a.id=e.gltxid and d.id=e.profitcenterviewid and c.id=e.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and e.profitcenterhierarchy1code is null ", "").size()>0 facade=GltxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_48_06_Update_Gltx_AfterCreate_default[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_Gltx condition=false facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]returnactionmain[ERT].getString("txType")$*$txNo#string#System#[RT]returnactionmain[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
```

- mapping [F_48_06_Update_Gltx_AfterCreate_new](../../mappings/F_48_06_Update_Gltx_AfterCreate_new.md) - จาก `-` → `Gltx`
- mapping [F_48_06_Update_Gltx_AfterCreate_CostCenter](../../mappings/F_48_06_Update_Gltx_AfterCreate_CostCenter.md) - จาก `-` → `Gltx`
- mapping [F_48_06_Update_Gltx_AfterCreate](../../mappings/F_48_06_Update_Gltx_AfterCreate.md) - จาก `-` → `Gltx`
- mapping [F_48_06_25_Update_Gltx_GLaccountitem_Sum0](../../mappings/F_48_06_25_Update_Gltx_GLaccountitem_Sum0.md) - จาก `-` → `Gltx`
- mapping [F_48_06_Update_Gltx_AfterCreate_default](../../mappings/F_48_06_Update_Gltx_AfterCreate_default.md) - จาก `-` → `Gltx`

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

### GEN_AC_M_SLU_Reverse

```
action-handler-ejbs name=GEN_AC_M_SLU_Reverse
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("SpecialledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_49_07_01_LoadSpecialledgerUpdate","SpecialledgerupdateFacade",$F.getModel("SpecialledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" left join specialledgerupdatespecialledgerupdate c on a.txno=c.flow_refdocno left join specialledgerupdatespecialledgerupdate d on c.txno=d.flow_refdocno and d.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.txno is null and d.txno is null ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SpecialledgerupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadSLU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadSLU"} != null && $F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=SLU_success_revert
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_49_04_01_CreateSLU_GL","SpecialledgerupdateFacade",$F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadSLU"} != null && $F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SpecialledgerupdateFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseSLU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"CreateReverseSLU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"CreateReverseSLU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_007_SpecialLedger")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseSLU"} != null && $F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"CreateReverseSLU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseSLU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadSLU"} != null && $F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=SLU_success_revert_h
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("SpecialledgerupdateModel","PostspecialledgerMovementModels",$F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadSLU"} != null && $F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostspecialledgerFacade action=unpost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostReverseSLU
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadSLU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" left join specialledgerupdatespecialledgerupdate c on a.txno=c.flow_refdocno left join specialledgerupdatespecialledgerupdate d on c.txno=d.flow_refdocno and d.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.txno is null and d.txno is null ", "").size()>0 facade=SpecialledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("SpecialledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#F_49_07_01_LoadSpecialledgerUpdate[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=SLU_success_revert condition=[RTV]LoadSLU[ERTV] != null [AND] [RT]LoadSLU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadSLU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseSLU condition=[RTV]LoadSLU[ERTV] != null [AND] [RT]LoadSLU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=SpecialledgerupdateFacade parameter=model#model#setpredefinemodel#F_49_04_01_CreateSLU_GL[RT]LoadSLU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseSLU condition=[RTV]CreateReverseSLU[ERTV] != null [AND] [RT]CreateReverseSLU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseSLU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseSLU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_007_SpecialLedger
  handler-ejb action=changeStateWFDIList actionname=SLU_success_revert_h condition=[RTV]LoadSLU[ERTV] != null [AND] [RT]LoadSLU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadSLU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseSLU condition=[RTV]LoadSLU[ERTV] != null [AND] [RT]LoadSLU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostspecialledgerFacade parameter=pendmodels#undefined#Model#SpecialledgerupdateModel2PostspecialledgerMovementModels[RT]LoadSLU[ERT]
```

- mapping [F_49_07_01_LoadSpecialledgerUpdate](../../mappings/F_49_07_01_LoadSpecialledgerUpdate.md) - จาก `-` → `Specialledgerupdate`
- mapping [F_49_04_01_CreateSLU_GL](../../mappings/F_49_04_01_CreateSLU_GL.md) - จาก `-` → `Specialledgerupdate`

### GEN_CO_M_GLC_Reverse

```
action-handler-ejbs name=GEN_CO_M_GLC_Reverse
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_58_05_01_LoadGltxCostcenter","GltxcostcenterFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" left join gltxcostcentergltxcostcenter c on a.txno=c.flow_refdocno left join gltxcostcentergltxcostcenter d on c.txno=d.flow_refdocno and d.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.txno is null and d.txno is null ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxcostcenterFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadGLC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxcostcenterFacade", $RETURN_EXEC.{"LoadGLC"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLC"} != null && $F.{"GltxcostcenterFacade", $RETURN_EXEC.{"LoadGLC"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateGLC_success_revert
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_58_05_02_Create_Gltxcostcenter_Reverse","GltxcostcenterFacade",$F.{"GltxcostcenterFacade", $RETURN_EXEC.{"LoadGLC"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLC"} != null && $F.{"GltxcostcenterFacade", $RETURN_EXEC.{"LoadGLC"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxcostcenterFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseGLC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxcostcenterFacade", $RETURN_EXEC.{"CreateReverseGLC"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxcostcenterFacade", $RETURN_EXEC.{"CreateReverseGLC"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_CO_003")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGLC"} != null && $F.{"GltxcostcenterFacade", $RETURN_EXEC.{"CreateReverseGLC"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseGLC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"GltxcostcenterFacade", $RETURN_EXEC.{"LoadGLC"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLC"} != null && $F.{"GltxcostcenterFacade", $RETURN_EXEC.{"LoadGLC"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=ChangeStateGLC_success_revert_h
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("GltxcostcenterModel","PostgltxcostcenterMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLC"} != null && $F.{"GltxcostcenterFacade", $RETURN_EXEC.{"LoadGLC"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxcostcenterFacade action=unpost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostReverseGLC
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadGLC condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" left join gltxcostcentergltxcostcenter c on a.txno=c.flow_refdocno left join gltxcostcentergltxcostcenter d on c.txno=d.flow_refdocno and d.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.txno is null and d.txno is null ", "").size()>0 facade=GltxcostcenterFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_58_05_01_LoadGltxCostcenter[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateGLC_success_revert condition=[RTV]LoadGLC[ERTV] != null [AND] [RT]LoadGLC[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGLC[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseGLC condition=[RTV]LoadGLC[ERTV] != null [AND] [RT]LoadGLC[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=GltxcostcenterFacade parameter=model#model#setpredefinemodel#F_58_05_02_Create_Gltxcostcenter_Reverse[RT]LoadGLC[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseGLC condition=[RTV]CreateReverseGLC[ERTV] != null [AND] [RT]CreateReverseGLC[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseGLC[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseGLC[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_CO_003
  handler-ejb action=changeStateWFDIList actionname=ChangeStateGLC_success_revert_h condition=[RTV]LoadGLC[ERTV] != null [AND] [RT]LoadGLC[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGLC[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseGLC condition=[RTV]LoadGLC[ERTV] != null [AND] [RT]LoadGLC[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostgltxcostcenterFacade parameter=pendmodels#undefined#Model#GltxcostcenterModel2PostgltxcostcenterMovementModels[RT]returnactionmain[ERT]
```

- mapping [F_58_05_01_LoadGltxCostcenter](../../mappings/F_58_05_01_LoadGltxCostcenter.md) - จาก `-` → `Gltxcostcenter`
- mapping [F_58_05_02_Create_Gltxcostcenter_Reverse](../../mappings/F_58_05_02_Create_Gltxcostcenter_Reverse.md) - จาก `-` → `Gltxcostcenter`

### GEN_CO_M_GLP_Reverse

```
action-handler-ejbs name=GEN_CO_M_GLP_Reverse
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_59_05_01_LoadGltxprofitCenter","GltxprofitcenterFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" left join gltxprofitcentergltxprofitcenter c on a.txno=c.flow_refdocno left join gltxprofitcentergltxprofitcenter d on c.txno=d.flow_refdocno and d.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.txno is null and d.txno is null ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxprofitcenterFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadGLP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"LoadGLP"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLP"} != null && $F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"LoadGLP"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateGLP_success_revert
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_59_05_02_Create_GltxprofitCenter_Reverse","GltxprofitcenterFacade",$F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"LoadGLP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLP"} != null && $F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"LoadGLP"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxprofitcenterFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseGLP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"CreateReverseGLP"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"CreateReverseGLP"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_CO_004_GLProfitCenter")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGLP"} != null && $F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"CreateReverseGLP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseGLP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"LoadGLP"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLP"} != null && $F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"LoadGLP"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=ChangeStateGLP_success_revert_h
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("GltxprofitcenterModel","PostgltxprofitcenterMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLP"} != null && $F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"LoadGLP"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxprofitcenterFacade action=unpost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostReverseGLP
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadGLP condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" left join gltxprofitcentergltxprofitcenter c on a.txno=c.flow_refdocno left join gltxprofitcentergltxprofitcenter d on c.txno=d.flow_refdocno and d.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.txno is null and d.txno is null ", "").size()>0 facade=GltxprofitcenterFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_59_05_01_LoadGltxprofitCenter[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateGLP_success_revert condition=[RTV]LoadGLP[ERTV] != null [AND] [RT]LoadGLP[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGLP[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseGLP condition=[RTV]LoadGLP[ERTV] != null [AND] [RT]LoadGLP[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=GltxprofitcenterFacade parameter=model#model#setpredefinemodel#F_59_05_02_Create_GltxprofitCenter_Reverse[RT]LoadGLP[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseGLP condition=[RTV]CreateReverseGLP[ERTV] != null [AND] [RT]CreateReverseGLP[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseGLP[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseGLP[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_CO_004_GLProfitCenter
  handler-ejb action=changeStateWFDIList actionname=ChangeStateGLP_success_revert_h condition=[RTV]LoadGLP[ERTV] != null [AND] [RT]LoadGLP[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGLP[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseGLP condition=[RTV]LoadGLP[ERTV] != null [AND] [RT]LoadGLP[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostgltxprofitcenterFacade parameter=pendmodels#undefined#Model#GltxprofitcenterModel2PostgltxprofitcenterMovementModels[RT]returnactionmain[ERT]
```

- mapping [F_59_05_01_LoadGltxprofitCenter](../../mappings/F_59_05_01_LoadGltxprofitCenter.md) - จาก `-` → `Gltxprofitcenter`
- mapping [F_59_05_02_Create_GltxprofitCenter_Reverse](../../mappings/F_59_05_02_Create_GltxprofitCenter_Reverse.md) - จาก `-` → `Gltxprofitcenter`

### GEN_AC_M_ARU_Reverse_fromGLTX

```
action-handler-ejbs name=GEN_AC_M_ARU_Reverse_fromGLTX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARU_LoadARU","ArsubledgerupdateFacade",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" left join arsubledgerupdatearsubledgerupdate c on a.txno=c.flow_refdocno where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.txno is not null and c.txno is not null", "").size()>0 || red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a inner join arsubledgerupdatearsubledgerupdate b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=RED_164860926623398
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_ARU_Reverse","ArsubledgerupdateFacade",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=RED_164860932660739
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("ArsubledgerupdateModel","PostarsubledgerMovementModels",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("flow_refdocno")).getString("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARU_LoadARU","ArsubledgerupdateFacade",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("flow_refdocno")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" left join arsubledgerupdatearsubledgerupdate c on a.flow_refdocno=c.flow_refdocno where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.txno is not null and c.txno is not null", "").size()>0 || red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a inner join arsubledgerupdatearsubledgerupdate b on a.flow_refdocno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=LoadARU_FI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU_FI"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_8",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU_FI"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=RED_172776102404766
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_ARU_Reverse","ArsubledgerupdateFacade",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU_FI"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU_FI"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_9 orderno=10 returnkey=CreateReverseARU_FI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_10",$CURRENTUSERID}
      process ⇒ $P..{"txType_10",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU_FI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_10",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU_FI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_10",new String("new")}
      process ⇒ $P..{"bpName_10",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseARU_FI"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_10|txType_10|txNo_10|state_10|bpName_10 orderno=11 returnkey=ChangeStateReverseARU_FI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",(new Integer(0))}
      process ⇒ $P..{"refList_11",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU_FI"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_11",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU_FI"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_11|refList_11|state_11 orderno=12 returnkey=RED_172776102701268
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_12",red.mapping.Model2ModelUtil.convert("ArsubledgerupdateModel","PostarsubledgerMovementModels",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU_FI"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU_FI"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_12 orderno=13 returnkey=PostReverseARU_FI
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadARU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" left join arsubledgerupdatearsubledgerupdate c on a.txno=c.flow_refdocno where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.txno is not null and c.txno is not null", "").size()>0 [OR] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a inner join arsubledgerupdatearsubledgerupdate b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")), "").size()>0 facade=ArsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_ARU_LoadARU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=RED_164860926623398 condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_ARU_Reverse[RT]LoadARU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseARU condition=[RTV]CreateReverseARU[ERTV] != null [AND] [RT]CreateReverseARU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseARU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseARU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=changeStateWFDIList actionname=RED_164860932660739 condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostarsubledgerFacade parameter=pendmodels#undefined#Model#ArsubledgerupdateModel2PostarsubledgerMovementModels[RT]LoadARU[ERT]
  handler-ejb action=update actionname=LoadARU_FI condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" left join arsubledgerupdatearsubledgerupdate c on a.flow_refdocno=c.flow_refdocno where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.txno is not null and c.txno is not null", "").size()>0 [OR] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a inner join arsubledgerupdatearsubledgerupdate b on a.flow_refdocno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")), "").size()>0 facade=ArsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("flow_refdocno")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_ARU_LoadARU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=RED_172776102404766 condition=[RTV]LoadARU_FI[ERTV] != null [AND] [RT]LoadARU_FI[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU_FI[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseARU_FI condition=[RTV]LoadARU_FI[ERTV] != null [AND] [RT]LoadARU_FI[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_ARU_Reverse[RT]LoadARU_FI[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseARU_FI condition=[RTV]CreateReverseARU_FI[ERTV] != null [AND] [RT]CreateReverseARU_FI[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseARU_FI[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseARU_FI[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=changeStateWFDIList actionname=RED_172776102701268 condition=[RTV]LoadARU_FI[ERTV] != null [AND] [RT]LoadARU_FI[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU_FI[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseARU_FI condition=[RTV]LoadARU_FI[ERTV] != null [AND] [RT]LoadARU_FI[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostarsubledgerFacade parameter=pendmodels#undefined#Model#ArsubledgerupdateModel2PostarsubledgerMovementModels[RT]LoadARU_FI[ERT]
```

- mapping [GEN_AC_P_ARU_LoadARU](../../mappings/GEN_AC_P_ARU_LoadARU.md) - จาก `-` → `Arsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_ARU_Reverse](../../mappings/GEN_AC_P_GL_Create_ARU_Reverse.md) - จาก `-` → `Arsubledgerupdate`

### GEN_AC_M_APU_Reverse_fromGLTX

```
action-handler-ejbs name=GEN_AC_M_APU_Reverse_fromGLTX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APU_LoadAPU","ApsubledgerupdateFacade",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" left join apsubledgerupdateapsubledgerupdate c on a.txno=c.flow_refdocno where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.txno is not null and c.txno is not null", "").size()>0 || red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a inner join apsubledgerupdateapsubledgerupdate b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=RED_164860983464489
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_APU_Reverse","ApsubledgerupdateFacade",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=RED_164860983646068
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("ApsubledgerupdateModel","PostapsubledgerMovementModels",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostReverseAPU
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadAPU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" left join apsubledgerupdateapsubledgerupdate c on a.txno=c.flow_refdocno where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.txno is not null and c.txno is not null", "").size()>0 [OR] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a inner join apsubledgerupdateapsubledgerupdate b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")), "").size()>0 facade=ApsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_APU_LoadAPU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=RED_164860983464489 condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseAPU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ApsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_APU_Reverse[RT]LoadAPU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseAPU condition=[RTV]CreateReverseAPU[ERTV] != null [AND] [RT]CreateReverseAPU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseAPU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseAPU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_012_APUpdate
  handler-ejb action=changeStateWFDIList actionname=RED_164860983646068 condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseAPU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostapsubledgerFacade parameter=pendmodels#undefined#Model#ApsubledgerupdateModel2PostapsubledgerMovementModels[RT]LoadAPU[ERT]
```

- mapping [GEN_AC_P_APU_LoadAPU](../../mappings/GEN_AC_P_APU_LoadAPU.md) - จาก `-` → `Apsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_APU_Reverse](../../mappings/GEN_AC_P_GL_Create_APU_Reverse.md) - จาก `-` → `Apsubledgerupdate`

### GEN_AC_M_ARSU_Reverse_fromGLTX

```
action-handler-ejbs name=GEN_AC_M_ARSU_Reverse_fromGLTX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARSU_LoadARSU","ArspecialsubledgerupdateFacade",$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a inner join arspecialsubledgerupdatearspecialsubledgerupdate b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=RED_172725293970515
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_ARSU_Reverse","ArspecialsubledgerupdateFacade",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_022_ARSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=RED_172725294092577
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("ArspecialsubledgerupdateModel","PostarspecialsubledgerMovementModels",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarspecialsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("flow_refdocno")).getString("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARSU_LoadARSU","ArspecialsubledgerupdateFacade",$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("flow_refdocno")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a inner join arspecialsubledgerupdatearspecialsubledgerupdate b on a.flow_refdocno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=LoadARSU_FI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST($F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU_FI"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_8",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU_FI"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=RED_172776161489324
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_ARSU_Reverse","ArspecialsubledgerupdateFacade",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU_FI"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU_FI"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=create parameter-list=model_9 orderno=10 returnkey=CreateReverseARSU_FI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_10",$CURRENTUSERID}
      process ⇒ $P..{"txType_10",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU_FI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_10",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU_FI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_10",new String("new")}
      process ⇒ $P..{"bpName_10",new String("GEN_FI_022_ARSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseARSU_FI"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_10|txType_10|txNo_10|state_10|bpName_10 orderno=11 returnkey=ChangeStateReverseARU_FI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",(new Integer(0))}
      process ⇒ $P..{"refList_11",LIST($F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU_FI"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_11",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU_FI"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_11|refList_11|state_11 orderno=12 returnkey=RED_172776161780351
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_12",red.mapping.Model2ModelUtil.convert("ArspecialsubledgerupdateModel","PostarspecialsubledgerMovementModels",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU_FI"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU_FI"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarspecialsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_12 orderno=13 returnkey=PostReverseARU_FI
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadARSU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a inner join arspecialsubledgerupdatearspecialsubledgerupdate b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")), "").size()>0 facade=ArspecialsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_ARSU_LoadARSU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=RED_172725293970515 condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ArspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_ARSU_Reverse[RT]LoadARSU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseARU condition=[RTV]CreateReverseARSU[ERTV] != null [AND] [RT]CreateReverseARSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseARSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseARSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_022_ARSpecialUpdate
  handler-ejb action=changeStateWFDIList actionname=RED_172725294092577 condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseARU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostarspecialsubledgerFacade parameter=pendmodels#undefined#Model#ArspecialsubledgerupdateModel2PostarspecialsubledgerMovementModels[RT]LoadARSU[ERT]
  handler-ejb action=update actionname=LoadARSU_FI condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a inner join arspecialsubledgerupdatearspecialsubledgerupdate b on a.flow_refdocno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")), "").size()>0 facade=ArspecialsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("flow_refdocno")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_ARSU_LoadARSU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=RED_172776161489324 condition=[RTV]LoadARSU_FI[ERTV] != null [AND] [RT]LoadARSU_FI[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARSU_FI[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseARSU_FI condition=[RTV]LoadARSU_FI[ERTV] != null [AND] [RT]LoadARSU_FI[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ArspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_ARSU_Reverse[RT]LoadARSU_FI[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseARU_FI condition=[RTV]CreateReverseARSU_FI[ERTV] != null [AND] [RT]CreateReverseARSU_FI[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseARSU_FI[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseARSU_FI[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_022_ARSpecialUpdate
  handler-ejb action=changeStateWFDIList actionname=RED_172776161780351 condition=[RTV]LoadARSU_FI[ERTV] != null [AND] [RT]LoadARSU_FI[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARSU_FI[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseARU_FI condition=[RTV]LoadARSU_FI[ERTV] != null [AND] [RT]LoadARSU_FI[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostarspecialsubledgerFacade parameter=pendmodels#undefined#Model#ArspecialsubledgerupdateModel2PostarspecialsubledgerMovementModels[RT]LoadARSU_FI[ERT]
```

- mapping [GEN_AC_P_ARSU_LoadARSU](../../mappings/GEN_AC_P_ARSU_LoadARSU.md) - จาก `-` → `Arspecialsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_ARSU_Reverse](../../mappings/GEN_AC_P_GL_Create_ARSU_Reverse.md) - จาก `-` → `Arspecialsubledgerupdate`

### GEN_AC_M_APSU_Reverse_fromGLTX

```
action-handler-ejbs name=GEN_AC_M_APSU_Reverse_fromGLTX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APSU_LoadAPSU","ApspecialsubledgerupdateFacade",$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a inner join apspecialsubledgerupdateapspecialsubledgerupdate b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=RED_172725358792262
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_APSU_Reverse","ApspecialsubledgerupdateFacade",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_021_APSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=RED_172725358894957
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("ApspecialsubledgerupdateModel","PostapspecialsubledgerMovementModels",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapspecialsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostReverseAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("flow_refdocno")).getString("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APSU_LoadAPSU","ApspecialsubledgerupdateFacade",$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("flow_refdocno")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a inner join apspecialsubledgerupdateapspecialsubledgerupdate b on a.flow_refdocno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=LoadAPSU_FI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU_FI"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_8",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU_FI"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=RED_172776207966822
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_APSU_Reverse","ApspecialsubledgerupdateFacade",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU_FI"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU_FI"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=create parameter-list=model_9 orderno=10 returnkey=CreateReverseAPSU_FI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_10",$CURRENTUSERID}
      process ⇒ $P..{"txType_10",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU_FI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_10",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU_FI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_10",new String("new")}
      process ⇒ $P..{"bpName_10",new String("GEN_FI_021_APSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseAPSU_FI"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_10|txType_10|txNo_10|state_10|bpName_10 orderno=11 returnkey=ChangeStateReverseAPU_FI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",(new Integer(0))}
      process ⇒ $P..{"refList_11",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU_FI"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_11",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU_FI"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_11|refList_11|state_11 orderno=12 returnkey=RED_172776208172769
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_12",red.mapping.Model2ModelUtil.convert("ApspecialsubledgerupdateModel","PostapspecialsubledgerMovementModels",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU_FI"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU_FI"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU_FI"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapspecialsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_12 orderno=13 returnkey=PostReverseAPSU_FI
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadAPSU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a inner join apspecialsubledgerupdateapspecialsubledgerupdate b on a.txno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")), "").size()>0 facade=ApspecialsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_APSU_LoadAPSU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=RED_172725358792262 condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseAPSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ApspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_APSU_Reverse[RT]LoadAPSU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseAPU condition=[RTV]CreateReverseAPSU[ERTV] != null [AND] [RT]CreateReverseAPSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseAPSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseAPSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_021_APSpecialUpdate
  handler-ejb action=changeStateWFDIList actionname=RED_172725358894957 condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseAPSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostapspecialsubledgerFacade parameter=pendmodels#undefined#Model#ApspecialsubledgerupdateModel2PostapspecialsubledgerMovementModels[RT]LoadAPSU[ERT]
  handler-ejb action=update actionname=LoadAPSU_FI condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a inner join apspecialsubledgerupdateapspecialsubledgerupdate b on a.flow_refdocno=b.flow_refdocno and b.status="+red.kernel.dao.SQLTools.SQLString("success")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")), "").size()>0 facade=ApspecialsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("flow_refdocno")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_APSU_LoadAPSU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=RED_172776207966822 condition=[RTV]LoadAPSU_FI[ERTV] != null [AND] [RT]LoadAPSU_FI[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU_FI[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseAPSU_FI condition=[RTV]LoadAPSU_FI[ERTV] != null [AND] [RT]LoadAPSU_FI[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ApspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_APSU_Reverse[RT]LoadAPSU_FI[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseAPU_FI condition=[RTV]CreateReverseAPSU_FI[ERTV] != null [AND] [RT]CreateReverseAPSU_FI[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseAPSU_FI[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseAPSU_FI[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_021_APSpecialUpdate
  handler-ejb action=changeStateWFDIList actionname=RED_172776208172769 condition=[RTV]LoadAPSU_FI[ERTV] != null [AND] [RT]LoadAPSU_FI[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU_FI[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseAPSU_FI condition=[RTV]LoadAPSU_FI[ERTV] != null [AND] [RT]LoadAPSU_FI[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostapspecialsubledgerFacade parameter=pendmodels#undefined#Model#ApspecialsubledgerupdateModel2PostapspecialsubledgerMovementModels[RT]LoadAPSU_FI[ERT]
```

- mapping [GEN_AC_P_APSU_LoadAPSU](../../mappings/GEN_AC_P_APSU_LoadAPSU.md) - จาก `-` → `Apspecialsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_APSU_Reverse](../../mappings/GEN_AC_P_GL_Create_APSU_Reverse.md) - จาก `-` → `Apspecialsubledgerupdate`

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

### FT_49_06_01_SpecialLedgerCreateSLU_Gltx

```
action-handler-ejbs name=FT_49_06_01_SpecialLedgerCreateSLU_Gltx
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_49_04_01_CreateSLU_GL","SpecialledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("SpecialLedgerItem").size()>0 && (::RED:DATAFROM::.getString("movementtypeCode").equals("GL-01") || ::RED:DATAFROM::.getString("movementtypeCode").equals("GL-02") || ::RED:DATAFROM::.getString("movementtypeCode").equals("GL-06") || ::RED:DATAFROM::.getString("movementtypeCode").equals("GL-07") || red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.flow_refdocno=b.txno and b.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" left join specialledgerupdatespecialledgerupdate c on b.txno=c.flow_refdocno and c.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and c.txno is null ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SpecialledgerupdateFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_SLU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"Create_SLU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"Create_SLU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_AC_007_SpecialLedger")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_SLU"} != null && $F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"Create_SLU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=ChangeState_SLU
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_SLU condition=[RT]returnactionmain[ERT].getProperty("SpecialLedgerItem").size()>0 [AND] ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-01") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-02") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-06") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-07") [OR] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.flow_refdocno=b.txno and b.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" left join specialledgerupdatespecialledgerupdate c on b.txno=c.flow_refdocno and c.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and c.txno is null ", "").size()>0) facade=SpecialledgerupdateFacade parameter=model#model#setpredefinemodel#F_49_04_01_CreateSLU_GL[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeState_SLU condition=[RTV]Create_SLU[ERTV] != null [AND] [RT]Create_SLU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_SLU[ERT].getString("txType")$*$txNo#string#System#[RT]Create_SLU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_007_SpecialLedger
```

- mapping [F_49_04_01_CreateSLU_GL](../../mappings/F_49_04_01_CreateSLU_GL.md) - จาก `-` → `Specialledgerupdate`

### FT_58_06_CreateGltxcostcenter

```
action-handler-ejbs name=FT_58_06_CreateGltxcostcenter
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate_default","GltxFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "(select b.detailorderno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, d.code as viewcode, e.profitcenterhierarchy1code as hierarchy from gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid inner join glaccountglaccount c on b.glaccountid=c.id and c.profitcenter="+red.kernel.dao.SQLTools.SQLString("Y")+" inner join profitcenterviewprofitcenterview d on d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" left join gltxgltxprofitcenterglitem e on a.id=e.gltxid and d.id=e.profitcenterviewid and c.id=e.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and e.profitcenterhierarchy1code is null ) union ( select b.detailorderno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, d.code as viewcode, e.costcenterhierarchy1code as hierarchy from gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid inner join glaccountglaccount c on b.glaccountid=c.id and c.costcenter="+red.kernel.dao.SQLTools.SQLString("Y")+" inner join costcenterviewcostcenterview d on d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" left join gltxgltxcostcenterglitem e on a.id=e.gltxid and d.id=e.costcenterviewid and c.id=e.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and e.costcenterhierarchy1code is null ) ", "").size()>0 && (!::RED:DATAFROM::.getString("movementtypeCode").equals("GL-05"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_Default_CostProfit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_58_06_CreateGltxcostcenter","GltxcostcenterFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CostCenterGLItem").size()>0 && (::RED:DATAFROM::.getString("movementtypeCode").equals("GL-01") || ::RED:DATAFROM::.getString("movementtypeCode").equals("GL-02") || ::RED:DATAFROM::.getString("movementtypeCode").equals("GL-06") || red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.flow_refdocno=b.txno and b.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" left join gltxcostcentergltxcostcenter c on b.txno=c.flow_refdocno and c.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and c.txno is null ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxcostcenterFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_Gltxcostcenter
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxcostcenterFacade", $RETURN_EXEC.{"Create_Gltxcostcenter"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_58_06_UpdatePathGltxcostcenter","GltxcostcenterFacade",$F.{"GltxcostcenterFacade", $RETURN_EXEC.{"Create_Gltxcostcenter"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxcostcenterFacade", $RETURN_EXEC.{"Create_Gltxcostcenter"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltxcostcenter"} != null && $F.{"GltxcostcenterFacade", $RETURN_EXEC.{"Create_Gltxcostcenter"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxcostcenterFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_PathGltxcostcenter
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxcostcenterFacade", $RETURN_EXEC.{"Create_Gltxcostcenter"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxcostcenterFacade", $RETURN_EXEC.{"Create_Gltxcostcenter"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_CO_003")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltxcostcenter"} != null && $F.{"GltxcostcenterFacade", $RETURN_EXEC.{"Create_Gltxcostcenter"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_GLC
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_Default_CostProfit condition=red.util.script.REDScriptCalculate.getQueryData($F, "(select b.detailorderno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, d.code as viewcode, e.profitcenterhierarchy1code as hierarchy from gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid inner join glaccountglaccount c on b.glaccountid=c.id and c.profitcenter="+red.kernel.dao.SQLTools.SQLString("Y")+" inner join profitcenterviewprofitcenterview d on d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" left join gltxgltxprofitcenterglitem e on a.id=e.gltxid and d.id=e.profitcenterviewid and c.id=e.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and e.profitcenterhierarchy1code is null )  union ( select b.detailorderno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, d.code as viewcode, e.costcenterhierarchy1code as hierarchy from gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid inner join glaccountglaccount c on b.glaccountid=c.id and c.costcenter="+red.kernel.dao.SQLTools.SQLString("Y")+" inner join costcenterviewcostcenterview d on d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" left join gltxgltxcostcenterglitem e on a.id=e.gltxid and d.id=e.costcenterviewid and c.id=e.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and e.costcenterhierarchy1code is null ) ", "").size()>0 [AND] (![RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-05")) facade=GltxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_48_06_Update_Gltx_AfterCreate_default[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_Gltxcostcenter condition=[RT]returnactionmain[ERT].getProperty("CostCenterGLItem").size()>0 [AND] ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-01") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-02") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-06") [OR] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.flow_refdocno=b.txno and b.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" left join gltxcostcentergltxcostcenter c on b.txno=c.flow_refdocno and c.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and c.txno is null ", "").size()>0) facade=GltxcostcenterFacade parameter=model#model#setpredefinemodel#F_58_06_CreateGltxcostcenter[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_PathGltxcostcenter condition=[RTV]Create_Gltxcostcenter[ERTV] != null [AND] [RT]Create_Gltxcostcenter[ERT].getProperty("txNo") != null facade=GltxcostcenterFacade parameter=oldTxNo#String#System#[RT]Create_Gltxcostcenter[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_58_06_UpdatePathGltxcostcenter[RT]Create_Gltxcostcenter[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_GLC condition=[RTV]Create_Gltxcostcenter[ERTV] != null [AND] [RT]Create_Gltxcostcenter[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_Gltxcostcenter[ERT].getString("txType")$*$txNo#string#System#[RT]Create_Gltxcostcenter[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_CO_003
```

- mapping [F_48_06_Update_Gltx_AfterCreate_default](../../mappings/F_48_06_Update_Gltx_AfterCreate_default.md) - จาก `-` → `Gltx`
- mapping [F_58_06_CreateGltxcostcenter](../../mappings/F_58_06_CreateGltxcostcenter.md) - จาก `-` → `Gltxcostcenter`
- mapping [F_58_06_UpdatePathGltxcostcenter](../../mappings/F_58_06_UpdatePathGltxcostcenter.md) - จาก `-` → `Gltxcostcenter`

### FT_58_06_CreateGltxprofitcenter

```
action-handler-ejbs name=FT_58_06_CreateGltxprofitcenter
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate_default","GltxFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "(select b.detailorderno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, d.code as viewcode, e.profitcenterhierarchy1code as hierarchy from gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid inner join glaccountglaccount c on b.glaccountid=c.id and c.profitcenter="+red.kernel.dao.SQLTools.SQLString("Y")+" inner join profitcenterviewprofitcenterview d on d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" left join gltxgltxprofitcenterglitem e on a.id=e.gltxid and d.id=e.profitcenterviewid and c.id=e.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and e.profitcenterhierarchy1code is null ) union ( select b.detailorderno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, d.code as viewcode, e.costcenterhierarchy1code as hierarchy from gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid inner join glaccountglaccount c on b.glaccountid=c.id and c.costcenter="+red.kernel.dao.SQLTools.SQLString("Y")+" inner join costcenterviewcostcenterview d on d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" left join gltxgltxcostcenterglitem e on a.id=e.gltxid and d.id=e.costcenterviewid and c.id=e.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and e.costcenterhierarchy1code is null ) ", "").size()>0 && (!::RED:DATAFROM::.getString("movementtypeCode").equals("GL-05"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_Default_ProfitCost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_58_06_CreateGltxprofitcenter","GltxprofitcenterFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ProfitCenterGLItem").size()>0 && (::RED:DATAFROM::.getString("movementtypeCode").equals("GL-01") || ::RED:DATAFROM::.getString("movementtypeCode").equals("GL-02") || ::RED:DATAFROM::.getString("movementtypeCode").equals("GL-06") || red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.flow_refdocno=b.txno and b.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" left join gltxprofitcentergltxprofitcenter c on b.txno=c.flow_refdocno and c.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and c.txno is null ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxprofitcenterFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_Gltxprofitcenter
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"Create_Gltxprofitcenter"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_58_06_UpdatePathGltxprofitcenter","GltxprofitcenterFacade",$F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"Create_Gltxprofitcenter"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"Create_Gltxprofitcenter"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltxprofitcenter"} != null && $F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"Create_Gltxprofitcenter"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxprofitcenterFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_PathGltxprofitcenter
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"Create_Gltxprofitcenter"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"Create_Gltxprofitcenter"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_CO_004_GLProfitCenter")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltxprofitcenter"} != null && $F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"Create_Gltxprofitcenter"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_GLP
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_Default_ProfitCost condition=red.util.script.REDScriptCalculate.getQueryData($F, "(select b.detailorderno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, d.code as viewcode, e.profitcenterhierarchy1code as hierarchy from gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid inner join glaccountglaccount c on b.glaccountid=c.id and c.profitcenter="+red.kernel.dao.SQLTools.SQLString("Y")+" inner join profitcenterviewprofitcenterview d on d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" left join gltxgltxprofitcenterglitem e on a.id=e.gltxid and d.id=e.profitcenterviewid and c.id=e.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and e.profitcenterhierarchy1code is null )  union ( select b.detailorderno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, d.code as viewcode, e.costcenterhierarchy1code as hierarchy from gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid inner join glaccountglaccount c on b.glaccountid=c.id and c.costcenter="+red.kernel.dao.SQLTools.SQLString("Y")+" inner join costcenterviewcostcenterview d on d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" left join gltxgltxcostcenterglitem e on a.id=e.gltxid and d.id=e.costcenterviewid and c.id=e.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and e.costcenterhierarchy1code is null ) ", "").size()>0 [AND] (![RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-05")) facade=GltxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_48_06_Update_Gltx_AfterCreate_default[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_Gltxprofitcenter condition=[RT]returnactionmain[ERT].getProperty("ProfitCenterGLItem").size()>0 [AND] ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-01") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-02") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-06") [OR] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno from gltxgltx a left join gltxgltx b on a.flow_refdocno=b.txno and b.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" left join gltxprofitcentergltxprofitcenter c on b.txno=c.flow_refdocno and c.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and c.txno is null ", "").size()>0) facade=GltxprofitcenterFacade parameter=model#model#setpredefinemodel#F_58_06_CreateGltxprofitcenter[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_PathGltxprofitcenter condition=[RTV]Create_Gltxprofitcenter[ERTV] != null [AND] [RT]Create_Gltxprofitcenter[ERT].getProperty("txNo") != null facade=GltxprofitcenterFacade parameter=oldTxNo#String#System#[RT]Create_Gltxprofitcenter[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_58_06_UpdatePathGltxprofitcenter[RT]Create_Gltxprofitcenter[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_GLP condition=[RTV]Create_Gltxprofitcenter[ERTV] != null [AND] [RT]Create_Gltxprofitcenter[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_Gltxprofitcenter[ERT].getString("txType")$*$txNo#string#System#[RT]Create_Gltxprofitcenter[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_CO_004_GLProfitCenter
```

- mapping [F_48_06_Update_Gltx_AfterCreate_default](../../mappings/F_48_06_Update_Gltx_AfterCreate_default.md) - จาก `-` → `Gltx`
- mapping [F_58_06_CreateGltxprofitcenter](../../mappings/F_58_06_CreateGltxprofitcenter.md) - จาก `-` → `Gltxprofitcenter`
- mapping [F_58_06_UpdatePathGltxprofitcenter](../../mappings/F_58_06_UpdatePathGltxprofitcenter.md) - จาก `-` → `Gltxprofitcenter`

### FT_48_06_13_CreateARU_APU_From_Gltx_Manual

```
action-handler-ejbs name=FT_48_06_13_CreateARU_APU_From_Gltx_Manual
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARU_Update_RemarkCancel","ArsubledgerupdateFacade",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.txtype, a.fiscalyears, a.period, b.vat_businesspartnercode, b.glaccountcode, b.internal_refdoctype, b.internal_refdocno, b.dr, b.cr from arsubledgerupdatearsubledgerupdate a left join arsubledgerupdatearsubledgerupdateglaccountitem b on a.id=b.arsubledgerupdateid left join gltxgltx c on c.txtype=a.flow_refdoctype and c.txno=a.flow_refdocno left join gltxgltxsubledgeritem d on c.id=d.gltxid and a.txtype=d.remark and b.internal_refdoctype=d.internal_refdoctype and b.internal_refdocno=d.internal_refdocno and b.vat_businesspartnerid=d.vat_businesspartnerid and b.glaccountid=d.glaccountid where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and (b.vat_businesspartnerid<>d.vat_businesspartnerid or b.glaccountid<>d.glaccountid or b.dr<>d.dramount or b.cr<>d.cramount) ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=cancel_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_3",red.mapping.Model2ModelUtil.convert("ArsubledgerupdateModel","PostarsubledgerMovementModels",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_3 orderno=4 returnkey=Unpost_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARU_GL_new","ArsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ( (::RED:DATAFROM::.getString("movementtypeCode").equals("GL-02") || ::RED:DATAFROM::.getString("movementtypeCode").equals("GL-06") ) && $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") ) && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno as internal_refdocno FROM gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate)))" +" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and b.GLACCOUNTID=h.GLACCOUNTID left join glaccountglaccount gl on gl.id=b.GLACCOUNTID WHERE a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and gl.SUBLEDGERTYPE="+red.kernel.dao.SQLTools.SQLString("N")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having (if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SU"+"M(b.DRAMOUNT),0)+if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SU"+"M(b.CRAMOUNT),0) > 0) and glaccountcode is not null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_4 orderno=5 returnkey=Create_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_ARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=ChangeStateNewPI_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APU_Update_RemarkCancel","ApsubledgerupdateFacade",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.txtype, a.txno, a.flow_refdocno, a.fiscalyears, a.period, b.internal_refdoctype, b.internal_refdocno, b.vat_businesspartnercode, b.glaccountcode, b.dr, b.cr from apsubledgerupdateapsubledgerupdate a left join apsubledgerupdateapsubledgerupdateglaccountitem b on a.id=b.apsubledgerupdateid left join gltxgltx c on c.txtype=a.flow_refdoctype and c.txno=a.flow_refdocno left join gltxgltxsubledgeritem d on c.id=d.gltxid and a.txtype=d.remark and b.internal_refdoctype=d.internal_refdoctype and b.internal_refdocno=d.internal_refdocno and b.vat_businesspartnerid=d.vat_businesspartnerid and b.glaccountid=d.glaccountid where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and (b.vat_businesspartnerid<>d.vat_businesspartnerid or b.glaccountid<>d.glaccountid or b.dr<>d.dramount or b.cr<>d.cramount) ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=LoadAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=cancel_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_8",red.mapping.Model2ModelUtil.convert("ApsubledgerupdateModel","PostapsubledgerMovementModels",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_8 orderno=9 returnkey=Unpost_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPU_GL_new","ApsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ( (::RED:DATAFROM::.getString("movementtypeCode").equals("GL-02") || ::RED:DATAFROM::.getString("movementtypeCode").equals("GL-06") ) && $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") ) && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno as internal_refdocno FROM gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) "+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and b.GLACCOUNTID=h.GLACCOUNTID left join glaccountglaccount gl on gl.id=b.GLACCOUNTID WHERE a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and gl.SUBLEDGERTYPE="+red.kernel.dao.SQLTools.SQLString("N")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having (if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SU"+"M(b.DRAMOUNT),0)+if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SU"+"M(b.CRAMOUNT),0) > 0) and glaccountcode is not null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_9 orderno=10 returnkey=Create_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_10",$CURRENTUSERID}
      process ⇒ $P..{"txType_10",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_10",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_10",new String("new")}
      process ⇒ $P..{"bpName_10",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_APU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_10|txType_10|txNo_10|state_10|bpName_10 orderno=11 returnkey=ChangeStateNewPI_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_11",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARSU_GL","ArspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ( (::RED:DATAFROM::.getString("movementtypeCode").equals("GL-02") || ::RED:DATAFROM::.getString("movementtypeCode").equals("GL-06") ) && $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") ) && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno as internal_refdocno FROM gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) "+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and b.GLACCOUNTID=h.GLACCOUNTID left join glaccountglaccount gl on gl.id=b.GLACCOUNTID WHERE a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and gl.SUBLEDGERTYPE="+red.kernel.dao.SQLTools.SQLString("S")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having (if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SU"+"M(b.DRAMOUNT),0)+if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SU"+"M(b.CRAMOUNT),0) > 0) and glaccountcode is not null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=create parameter-list=model_11 orderno=12 returnkey=CreateARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_12",$CURRENTUSERID}
      process ⇒ $P..{"txType_12",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_12",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_12",new String("new")}
      process ⇒ $P..{"bpName_12",new String("GEN_FI_022_ARSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_12|txType_12|txNo_12|state_12|bpName_12 orderno=13 returnkey=ChangeStateNewPI_ARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_13",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPSU_GL","ApspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ( (::RED:DATAFROM::.getString("movementtypeCode").equals("GL-02") || ::RED:DATAFROM::.getString("movementtypeCode").equals("GL-06") ) && $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") ) && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno as internal_refdocno FROM gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) "+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and b.GLACCOUNTID=h.GLACCOUNTID left join glaccountglaccount gl on gl.id=b.GLACCOUNTID WHERE a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and gl.SUBLEDGERTYPE="+red.kernel.dao.SQLTools.SQLString("S")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having (if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SU"+"M(b.DRAMOUNT),0)+if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SU"+"M(b.CRAMOUNT),0) > 0) and glaccountcode is not null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=create parameter-list=model_13 orderno=14 returnkey=CreateAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_14",$CURRENTUSERID}
      process ⇒ $P..{"txType_14",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_14",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_14",new String("new")}
      process ⇒ $P..{"bpName_14",new String("GEN_FI_021_APSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_14|txType_14|txNo_14|state_14|bpName_14 orderno=15 returnkey=ChangeStateNewPI_APSU
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadARU condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txtype, a.fiscalyears, a.period, b.vat_businesspartnercode, b.glaccountcode, b.internal_refdoctype, b.internal_refdocno, b.dr, b.cr from arsubledgerupdatearsubledgerupdate a left join arsubledgerupdatearsubledgerupdateglaccountitem b on a.id=b.arsubledgerupdateid left join gltxgltx c on c.txtype=a.flow_refdoctype and c.txno=a.flow_refdocno left join gltxgltxsubledgeritem d on c.id=d.gltxid and a.txtype=d.remark and b.internal_refdoctype=d.internal_refdoctype and b.internal_refdocno=d.internal_refdocno and b.vat_businesspartnerid=d.vat_businesspartnerid and b.glaccountid=d.glaccountid where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+"  and (b.vat_businesspartnerid<>d.vat_businesspartnerid or b.glaccountid<>d.glaccountid or b.dr<>d.dramount or b.cr<>d.cramount) ", "").size()>0 facade=ArsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_ARU_Update_RemarkCancel[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null  facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=unpost_None2Begin actionname=Unpost_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null facade=PostarsubledgerFacade parameter=pendmodels#undefined#Model#ArsubledgerupdateModel2PostarsubledgerMovementModels[RT]LoadARU[ERT]
  handler-ejb action=create actionname=Create_ARU condition=( ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-02") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-06") ) [AND] $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") ) [AND] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno as internal_refdocno FROM gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate)))" +" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and b.GLACCOUNTID=h.GLACCOUNTID left join glaccountglaccount gl on gl.id=b.GLACCOUNTID WHERE a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and gl.SUBLEDGERTYPE="+red.kernel.dao.SQLTools.SQLString("N")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having (if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SU"+"M(b.DRAMOUNT),0)+if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SU"+"M(b.CRAMOUNT),0) > 0) and glaccountcode is not null", "").size()>0 facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARU_GL_new[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_ARU condition=[RTV]Create_ARU[ERTV] != null [AND] [RT]Create_ARU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_ARU[ERT].getString("txType")$*$txNo#string#System#[RT]Create_ARU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=update actionname=LoadAPU condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txtype, a.txno, a.flow_refdocno, a.fiscalyears, a.period, b.internal_refdoctype, b.internal_refdocno, b.vat_businesspartnercode, b.glaccountcode, b.dr, b.cr from apsubledgerupdateapsubledgerupdate a left join apsubledgerupdateapsubledgerupdateglaccountitem b on a.id=b.apsubledgerupdateid left join gltxgltx c on c.txtype=a.flow_refdoctype and c.txno=a.flow_refdocno left join gltxgltxsubledgeritem d on c.id=d.gltxid and a.txtype=d.remark and b.internal_refdoctype=d.internal_refdoctype and b.internal_refdocno=d.internal_refdocno and b.vat_businesspartnerid=d.vat_businesspartnerid and b.glaccountid=d.glaccountid where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and (b.vat_businesspartnerid<>d.vat_businesspartnerid or b.glaccountid<>d.glaccountid or b.dr<>d.dramount or b.cr<>d.cramount) ", "").size()>0 facade=ApsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_APU_Update_RemarkCancel[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_APU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=unpost_None2Begin actionname=Unpost_APU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null facade=PostapsubledgerFacade parameter=pendmodels#undefined#Model#ApsubledgerupdateModel2PostapsubledgerMovementModels[RT]LoadAPU[ERT]
  handler-ejb action=create actionname=Create_APU condition=( ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-02") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-06") ) [AND] $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") ) [AND] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno as internal_refdocno FROM gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) "+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and b.GLACCOUNTID=h.GLACCOUNTID left join glaccountglaccount gl on gl.id=b.GLACCOUNTID WHERE a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and gl.SUBLEDGERTYPE="+red.kernel.dao.SQLTools.SQLString("N")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having (if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SU"+"M(b.DRAMOUNT),0)+if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SU"+"M(b.CRAMOUNT),0) > 0) and glaccountcode is not null", "").size()>0 facade=ApsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPU_GL_new[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_APU condition=[RTV]Create_APU[ERTV] != null [AND] [RT]Create_APU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_APU[ERT].getString("txType")$*$txNo#string#System#[RT]Create_APU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_012_APUpdate
  handler-ejb action=create actionname=CreateARSU condition=( ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-02") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-06") ) [AND] $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") ) [AND] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno as internal_refdocno FROM gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) "+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and b.GLACCOUNTID=h.GLACCOUNTID left join glaccountglaccount gl on gl.id=b.GLACCOUNTID WHERE a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and gl.SUBLEDGERTYPE="+red.kernel.dao.SQLTools.SQLString("S")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having (if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SU"+"M(b.DRAMOUNT),0)+if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SU"+"M(b.CRAMOUNT),0) > 0) and glaccountcode is not null", "").size()>0 facade=ArspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARSU_GL[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_ARSU condition=[RTV]CreateARSU[ERTV] != null [AND] [RT]CreateARSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateARSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateARSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_022_ARSpecialUpdate
  handler-ejb action=create actionname=CreateAPSU condition=( ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-02") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("GL-06") ) [AND] $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") ) [AND] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno as internal_refdocno FROM gltxgltx a inner join gltxgltxglaccountitem b on a.id=b.gltxid left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) "+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and b.GLACCOUNTID=h.GLACCOUNTID left join glaccountglaccount gl on gl.id=b.GLACCOUNTID WHERE a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and gl.SUBLEDGERTYPE="+red.kernel.dao.SQLTools.SQLString("S")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having (if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SU"+"M(b.DRAMOUNT),0)+if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SU"+"M(b.CRAMOUNT),0) > 0) and glaccountcode is not null", "").size()>0 facade=ApspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPSU_GL[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_APSU condition=[RTV]CreateAPSU[ERTV] != null [AND] [RT]CreateAPSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateAPSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateAPSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_021_APSpecialUpdate
```

- mapping [GEN_AC_P_ARU_Update_RemarkCancel](../../mappings/GEN_AC_P_ARU_Update_RemarkCancel.md) - จาก `-` → `Arsubledgerupdate`
- mapping [F_41_04_01_CreateARU_GL_new](../../mappings/F_41_04_01_CreateARU_GL_new.md) - จาก `-` → `Arsubledgerupdate`
- mapping [GEN_AC_P_APU_Update_RemarkCancel](../../mappings/GEN_AC_P_APU_Update_RemarkCancel.md) - จาก `-` → `Apsubledgerupdate`
- mapping [F_41_04_02_CreateAPU_GL_new](../../mappings/F_41_04_02_CreateAPU_GL_new.md) - จาก `-` → `Apsubledgerupdate`
- mapping [F_41_04_01_CreateARSU_GL](../../mappings/F_41_04_01_CreateARSU_GL.md) - จาก `-` → `Arspecialsubledgerupdate`
- mapping [F_41_04_02_CreateAPSU_GL](../../mappings/F_41_04_02_CreateAPSU_GL.md) - จาก `-` → `Apspecialsubledgerupdate`

### GEN_PC_M_Create_PTX_BY_GLTX

```
action-handler-ejbs name=GEN_PC_M_Create_PTX_BY_GLTX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_PTX_BY_GLTX","PurchasetaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("init_type").equals("N") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=createPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_004_Purchase_TaxInvoice")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("init_type").equals("N") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=CHANGE_toFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createPTX condition=[RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] [RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_PTX_BY_GLTX[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=CHANGE_toFlow condition=[RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] [RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_004_Purchase_TaxInvoice
```

- mapping [GEN_PC_Create_PTX_BY_GLTX](../../mappings/GEN_PC_Create_PTX_BY_GLTX.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_PC_M_Create_STX_BY_GLTX

```
action-handler-ejbs name=GEN_PC_M_Create_STX_BY_GLTX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_STX_BY_GLTX","SalestaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("init_type").equals("N") && ::RED:DATAFROM::.getProperty("SalesTaxInvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=createSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_008_Sales_TaxInvoice")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("init_type").equals("N") && ::RED:DATAFROM::.getProperty("SalesTaxInvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=CHANGE_toFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createSTX condition=[RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] [RT]returnactionmain[ERT].getProperty("SalesTaxInvoiceItem").size()>0 facade=SalestaxinvoiceFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_STX_BY_GLTX[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=CHANGE_toFlow condition=[RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] [RT]returnactionmain[ERT].getProperty("SalesTaxInvoiceItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_008_Sales_TaxInvoice
```

- mapping [GEN_PC_Create_STX_BY_GLTX](../../mappings/GEN_PC_Create_STX_BY_GLTX.md) - จาก `-` → `Salestaxinvoice`

### GEN_PC_M_Create_WHT_BY_GLTX

```
action-handler-ejbs name=GEN_PC_M_Create_WHT_BY_GLTX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_WHT_BY_GLTX","TaxtxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("init_type").equals("N") && ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TaxtxFacade action=create parameter-list=model_1 orderno=2 returnkey=createWHT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("TaxtxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_015_Taxtx")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("init_type").equals("N") && ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=CHANGE_toFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createWHT condition=[RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] [RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").size()>0 facade=TaxtxFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_WHT_BY_GLTX[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=CHANGE_toFlow condition=[RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] [RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("TaxtxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_015_Taxtx
```

- mapping [GEN_PC_Create_WHT_BY_GLTX](../../mappings/GEN_PC_Create_WHT_BY_GLTX.md) - จาก `-` → `Taxtx`

## มุมมองเอกสารใน BP (bpbdview)

`API_CREATE_GL.xml`

```
bpbd-view
  businessprocess name=API_CREATE_GL
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_CREATE_GL.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 4,5,300004,300007,300008
- accept: roles `BS_by_system` → flow 4,5
- accept: roles `Super_SUPER_FLOW` → flow 3,6,300004,300007,300008

