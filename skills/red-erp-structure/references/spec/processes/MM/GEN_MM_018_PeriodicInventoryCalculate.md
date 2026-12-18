# BP GEN_MM_018_PeriodicInventoryCalculate

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_018_PeriodicInventoryCalculate.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_018_PeriodicInventoryCalculate [null]
  [1] สร้างเอกสารปิดต้นทุนวัตถุดิบสิ้นงวด | act=newFrom | src=INC([INITIAL]) | scr=INC/create | ejb=InventorycalculateFacade.create
  [3] auto ยืนยันเอกสารปิดต้นทุนวัตถุดิบสิ้นงวด | act=confirm | src=INC(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InventorycalculateFacade.getWFDIReferenceList
  [4] ยืนยันเอกสารปิดต้นทุนวัตถุดิบสิ้นงวด | act=confirm | src=INC(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InventorycalculateFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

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

### FT_48_06_20_CreateGltx_InventoryCalculate

```
action-handler-ejbs name=FT_48_06_20_CreateGltx_InventoryCalculate
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_21_CreateGltx_INC","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && (red.util.script.REDScriptCalculate.getQueryData($F, "select detailorderno, movementtype, document_category, itemcategory, materialcode, materialname, if(sum(gl.dr)>sum(gl.cr)," + red.kernel.dao.SQLTools.SQLString("dr") + "," + red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, gl.glaccountcode, gl.glaccountname, gl.auto_confirm , round(if(sum(gl.dr)>sum(gl.cr),sum(gl.dr)-sum(cr),0),5) as dr , round(if(sum(gl.cr)>sum(gl.dr),sum(gl.cr)-sum(dr),0),5) as cr , branchcode, outletcode, departmentcode, vat_businesspartnercode, internalorder, projectno from ( (select 0 as detailorderno, ifnull(a.movementtypecode," + red.kernel.dao.SQLTools.SQLString("") + ") as movementtype, ifnull(a.document_categorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as document_category, " + red.kernel.dao.SQLTools.SQLString("") + " as itemcategory, if(h.dr<>" + red.kernel.dao.SQLTools.SQLString("") + "," + red.kernel.dao.SQLTools.SQLString("dr") + "," + red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, ifnull(i.code," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountcode, ifnull(i.name," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountname, 0 as auto_confirm, " + red.kernel.dao.SQLTools.SQLString("") + " as materialgroupcode, " + red.kernel.dao.SQLTools.SQLString("") + " as materialgroupname , " + red.kernel.dao.SQLTools.SQLString("") + " as materialcode, " + red.kernel.dao.SQLTools.SQLString("") + " as materialname , " + red.kernel.dao.SQLTools.SQLString("") + " as branchcode, " + red.kernel.dao.SQLTools.SQLString("") + " as outletcode, " + red.kernel.dao.SQLTools.SQLString("") + " as departmentcode, " + red.kernel.dao.SQLTools.SQLString("") + " as vat_businesspartnercode, " + red.kernel.dao.SQLTools.SQLString("") + " as internalorder, " + red.kernel.dao.SQLTools.SQLString("") + " as projectno ,if(h.dr="+red.kernel.dao.SQLTools.SQLString("gr_amount")+",a.gr_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("stockcount_amount")+",a.stockcount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("usage_amount")+",a.usage_amount,0))) as dr,if(h.cr="+red.kernel.dao.SQLTools.SQLString("gr_amount")+",a.gr_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("stockcount_amount")+",a.stockcount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("usage_amount")+",a.usage_amount,0))) as cr from inventorycalculateinventorycalculate a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode=" + red.kernel.dao.SQLTools.SQLString("gl_formattype") + " left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and (a.document_categoryid=h.document_categoryid or g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("Y") + ") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" order by e.detailorderno, accountside desc, i.code) union (select b.detailorderno, ifnull(a.movementtypecode," + red.kernel.dao.SQLTools.SQLString("") + ") as movementtype, ifnull(a.document_categorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as document_category, ifnull(b.itemcategorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as itemcategory, if(h.dr<>" + red.kernel.dao.SQLTools.SQLString("") + "," + red.kernel.dao.SQLTools.SQLString("dr") + "," + red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, ifnull(i.code," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountcode, ifnull(i.name," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountname, k.auto_confirm , f.code as materialgroupcode, f.name as materialgroupname, " + red.kernel.dao.SQLTools.SQLString("") + " as materialcode, " + red.kernel.dao.SQLTools.SQLString("") + " as materialname , " + red.kernel.dao.SQLTools.SQLString("") + " as branchcode, " + red.kernel.dao.SQLTools.SQLString("") + " as outletcode, " + red.kernel.dao.SQLTools.SQLString("") + " as departmentcode, " + red.kernel.dao.SQLTools.SQLString("") + " as vat_businesspartnercode, " + red.kernel.dao.SQLTools.SQLString("") + " as internalorder, " + red.kernel.dao.SQLTools.SQLString("") + " as projectno , if(h.dr=" + red.kernel.dao.SQLTools.SQLString("gr_amount") + ",b.gr_cost_amount,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("stockcount_amount") + ",b.end_cost_amount,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("usage_amount") + ",b.usage_cost_amount,0))) as dr , if(h.cr=" + red.kernel.dao.SQLTools.SQLString("gr_amount") + ",b.gr_cost_amount,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("stockcount_amount") + ",b.end_cost_amount,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("usage_amount") + ",b.usage_cost_amount,0))) as cr from inventorycalculateinventorycalculate a left join inventorycalculateinventorycalculategrouprawmaterilitem b on a.id=b.inventorycalculateid left join materialgroupmaterialgroup f on b.materialgroupid=f.id left join gltypegltype k on f.gltypeid=k.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode=" + red.kernel.dao.SQLTools.SQLString("gl_formattype") + " left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatgltypeitem h on g.id=h.glprocessformatid and f.gltypeid=h.gltypeid and (g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("Y") + " or (g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("N") + " and a.document_categoryid=h.document_categoryid)) and (a.document_categoryid=h.document_categoryid or g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("Y") + ") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("f,d,g,k,l,i")+" order by b.detailorderno, accountside desc, i.code) ) as gl group by gl.materialcode, gl.glaccountcode having gl.glaccountcode <>" + red.kernel.dao.SQLTools.SQLString("") + " and abs(dr)>0 or abs(cr)>0 order by gl.accountside desc, gl.glaccountcode ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_GL
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARU_GL","ArsubledgerupdateFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txtype, a.txno, a.flow_refdoctype, a.flow_refdocno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, b.vat_businesspartnercode from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid left join arsubledgerarsubledger e on e.code= (select x.code from arsubledgerarsubledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and (y.yearvalue<a.fiscalyears or (y.yearvalue=a.fiscalyears and x.valid_from_period<=a.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join arsubledgerarsubledgerglaccountitem f on e.id=f.arsubledgerid and b.glaccountid=f.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("e")+" and f.glaccountid is not null order by b.detailorderno ", "").size()>0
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
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPU_GL","ApsubledgerupdateFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txtype, a.txno, a.flow_refdoctype, a.flow_refdocno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, b.vat_businesspartnercode from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid left join apsubledgerapsubledger e on e.code= (select x.code from apsubledgerapsubledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and (y.yearvalue<a.fiscalyears or (y.yearvalue=a.fiscalyears and x.valid_from_period<=a.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join apsubledgerapsubledgerglaccountitem f on e.id=f.apsubledgerid and b.glaccountid=f.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("e")+" and f.glaccountid is not null order by b.detailorderno ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_6 orderno=7 returnkey=Create_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_7",$CURRENTUSERID}
      process ⇒ $P..{"txType_7",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_7",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_7",new String("new")}
      process ⇒ $P..{"bpName_7",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_APU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_7|txType_7|txNo_7|state_7|bpName_7 orderno=8 returnkey=ChangeStateNewPI_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_8",new String("success1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && ::RED:DATAFROM::.getString("internal_refdoctype").equals("upload")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=success1_GLTX
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_Gltx condition=($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) [AND] red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx") [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select detailorderno, movementtype, document_category, itemcategory, materialcode, materialname, if(sum(gl.dr)>sum(gl.cr)," + red.kernel.dao.SQLTools.SQLString("dr") + "," + red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, gl.glaccountcode, gl.glaccountname, gl.auto_confirm , round(if(sum(gl.dr)>sum(gl.cr),sum(gl.dr)-sum(cr),0),5) as dr , round(if(sum(gl.cr)>sum(gl.dr),sum(gl.cr)-sum(dr),0),5) as cr , branchcode, outletcode, departmentcode, vat_businesspartnercode, internalorder, projectno from ( (select 0 as detailorderno, ifnull(a.movementtypecode," + red.kernel.dao.SQLTools.SQLString("") + ") as movementtype, ifnull(a.document_categorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as document_category, " + red.kernel.dao.SQLTools.SQLString("") + " as itemcategory, if(h.dr<>" + red.kernel.dao.SQLTools.SQLString("") + "," + red.kernel.dao.SQLTools.SQLString("dr") + "," + red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, ifnull(i.code," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountcode, ifnull(i.name," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountname, 0 as auto_confirm, " + red.kernel.dao.SQLTools.SQLString("") + " as materialgroupcode, " + red.kernel.dao.SQLTools.SQLString("") + " as materialgroupname , " + red.kernel.dao.SQLTools.SQLString("") + " as materialcode, " + red.kernel.dao.SQLTools.SQLString("") + " as materialname , " + red.kernel.dao.SQLTools.SQLString("") + " as branchcode, " + red.kernel.dao.SQLTools.SQLString("") + " as outletcode, " + red.kernel.dao.SQLTools.SQLString("") + " as departmentcode, " + red.kernel.dao.SQLTools.SQLString("") + " as vat_businesspartnercode, " + red.kernel.dao.SQLTools.SQLString("") + " as internalorder, " + red.kernel.dao.SQLTools.SQLString("") + " as projectno ,if(h.dr="+red.kernel.dao.SQLTools.SQLString("gr_amount")+",a.gr_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("stockcount_amount")+",a.stockcount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("usage_amount")+",a.usage_amount,0))) as dr,if(h.cr="+red.kernel.dao.SQLTools.SQLString("gr_amount")+",a.gr_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("stockcount_amount")+",a.stockcount_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("usage_amount")+",a.usage_amount,0))) as cr from inventorycalculateinventorycalculate a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on  d.id=e.businessdocumentattributeid and e.attributenamecode=" + red.kernel.dao.SQLTools.SQLString("gl_formattype") + " left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x  where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate([RT]returnactionmain[ERT].getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and (a.document_categoryid=h.document_categoryid or g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("Y") + ") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" order by e.detailorderno, accountside desc, i.code) union (select b.detailorderno, ifnull(a.movementtypecode," + red.kernel.dao.SQLTools.SQLString("") + ") as movementtype, ifnull(a.document_categorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as document_category, ifnull(b.itemcategorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as itemcategory, if(h.dr<>" + red.kernel.dao.SQLTools.SQLString("") + "," + red.kernel.dao.SQLTools.SQLString("dr") + "," + red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, ifnull(i.code," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountcode, ifnull(i.name," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountname, k.auto_confirm , f.code as materialgroupcode, f.name as materialgroupname, " + red.kernel.dao.SQLTools.SQLString("") + " as materialcode, " + red.kernel.dao.SQLTools.SQLString("") + " as materialname , " + red.kernel.dao.SQLTools.SQLString("") + " as branchcode, " + red.kernel.dao.SQLTools.SQLString("") + " as outletcode, " + red.kernel.dao.SQLTools.SQLString("") + " as departmentcode, " + red.kernel.dao.SQLTools.SQLString("") + " as vat_businesspartnercode, " + red.kernel.dao.SQLTools.SQLString("") + " as internalorder, " + red.kernel.dao.SQLTools.SQLString("") + " as projectno , if(h.dr=" + red.kernel.dao.SQLTools.SQLString("gr_amount") + ",b.gr_cost_amount,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("stockcount_amount") + ",b.end_cost_amount,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("usage_amount") + ",b.usage_cost_amount,0))) as dr , if(h.cr=" + red.kernel.dao.SQLTools.SQLString("gr_amount") + ",b.gr_cost_amount,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("stockcount_amount") + ",b.end_cost_amount,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("usage_amount") + ",b.usage_cost_amount,0))) as cr  from inventorycalculateinventorycalculate a left join inventorycalculateinventorycalculategrouprawmaterilitem b on a.id=b.inventorycalculateid left join materialgroupmaterialgroup f on b.materialgroupid=f.id left join gltypegltype k on f.gltypeid=k.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on  d.id=e.businessdocumentattributeid and e.attributenamecode=" + red.kernel.dao.SQLTools.SQLString("gl_formattype") + " left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x  where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate([RT]returnactionmain[ERT].getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatgltypeitem h on g.id=h.glprocessformatid and f.gltypeid=h.gltypeid and (g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("Y") + " or (g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("N") + " and a.document_categoryid=h.document_categoryid)) and (a.document_categoryid=h.document_categoryid or g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("Y") + ") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("f,d,g,k,l,i")+" order by b.detailorderno, accountside desc, i.code)  ) as gl group by gl.materialcode, gl.glaccountcode having gl.glaccountcode <>" + red.kernel.dao.SQLTools.SQLString("") + " and abs(dr)>0 or abs(cr)>0 order by gl.accountside desc, gl.glaccountcode ", "").size()>0) facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_06_21_CreateGltx_INC[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_Gltx_AfterCreate condition=[RTV]Create_Gltx[ERTV] != null [AND] [RT]Create_Gltx[ERT].getProperty("txNo") != null facade=GltxFacade parameter=oldTxNo#String#System#[RT]Create_Gltx[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_48_06_Update_Gltx_AfterCreate[RT]Create_Gltx[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_GL condition=[RTV]Create_Gltx[ERTV] != null [AND] [RT]Create_Gltx[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_Gltx[ERT].getString("txType")$*$txNo#string#System#[RT]Create_Gltx[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=create actionname=Create_ARU condition=[RTV]Create_Gltx[ERTV] != null [AND] [RT]Create_Gltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txtype, a.txno, a.flow_refdoctype, a.flow_refdocno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, b.vat_businesspartnercode from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid left join arsubledgerarsubledger e on e.code= (select x.code from arsubledgerarsubledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and (y.yearvalue<a.fiscalyears or (y.yearvalue=a.fiscalyears and x.valid_from_period<=a.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join arsubledgerarsubledgerglaccountitem f on e.id=f.arsubledgerid and b.glaccountid=f.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]Create_Gltx[ERT].getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("e")+" and f.glaccountid is not null order by b.detailorderno ", "").size()>0 facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARU_GL[RT]Create_Gltx[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_ARU condition=[RTV]Create_ARU[ERTV] != null [AND] [RT]Create_ARU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_ARU[ERT].getString("txType")$*$txNo#string#System#[RT]Create_ARU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=create actionname=Create_APU condition=[RTV]Create_Gltx[ERTV] != null [AND] [RT]Create_Gltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txtype, a.txno, a.flow_refdoctype, a.flow_refdocno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, b.vat_businesspartnercode from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid left join apsubledgerapsubledger e on e.code= (select x.code from apsubledgerapsubledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and (y.yearvalue<a.fiscalyears or (y.yearvalue=a.fiscalyears and x.valid_from_period<=a.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join apsubledgerapsubledgerglaccountitem f on e.id=f.apsubledgerid and b.glaccountid=f.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]Create_Gltx[ERT].getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("e")+" and f.glaccountid is not null order by b.detailorderno ", "").size()>0 facade=ApsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPU_GL[RT]Create_Gltx[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_APU condition=[RTV]Create_APU[ERTV] != null [AND] [RT]Create_APU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_APU[ERT].getString("txType")$*$txNo#string#System#[RT]Create_APU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_012_APUpdate
  handler-ejb action=changeStateWFDIList actionname=success1_GLTX condition=[RTV]Create_Gltx[ERTV] != null [AND] [RT]Create_Gltx[ERT].getProperty("txNo") != null [AND] [RT]returnactionmain[ERT].getString("internal_refdoctype").equals("upload") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]Create_Gltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success1
```

- mapping [F_48_06_21_CreateGltx_INC](../../mappings/F_48_06_21_CreateGltx_INC.md) - จาก `-` → `Gltx`
- mapping [F_48_06_Update_Gltx_AfterCreate](../../mappings/F_48_06_Update_Gltx_AfterCreate.md) - จาก `-` → `Gltx`
- mapping [F_41_04_01_CreateARU_GL](../../mappings/F_41_04_01_CreateARU_GL.md) - จาก `-` → `Arsubledgerupdate`
- mapping [F_41_04_02_CreateAPU_GL](../../mappings/F_41_04_02_CreateAPU_GL.md) - จาก `-` → `Apsubledgerupdate`

### BTNC_01_03_02_CreateGI_From_INC

```
action-handler-ejbs name=BTNC_01_03_02_CreateGI_From_INC
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_19_06_CreateGI_From_INC","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("RawmaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_1 orderno=2 returnkey=createGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_Update_GI_AfterCreate","GiFacade",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGI"} != null && $F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_MM_002_GI")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGI"} != null && $F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=changeToFlow
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST( $F.getModels( "CountstockdataFacade",::RED:DATAFROM::.getString("internal_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("internal_refdocno").equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=updateCST
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createGI condition=[RT]returnactionmain[ERT].getProperty("RawmaterialItem").size()>0 facade=GiFacade parameter=model#model#setpredefinemodel#F_19_06_CreateGI_From_INC[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=afterCreate condition=[RTV]createGI[ERTV] != null [AND] [RT]createGI[ERT].getProperty("txNo") != null facade=GiFacade parameter=oldTxNo#String#System#[RT]createGI[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_12_Update_GI_AfterCreate[RT]createGI[ERT]
  handler-ejb action=createDIPI actionname=changeToFlow condition=[RTV]createGI[ERTV] != null [AND] [RT]createGI[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGI[ERT].getString("txType")$*$txNo#string#System#[RT]createGI[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_002_GI
  handler-ejb action=changeStateWFDIList actionname=updateCST condition=![RT]returnactionmain[ERT].getString("internal_refdocno").equals("") facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "CountstockdataFacade",[RT]returnactionmain[ERT].getString("internal_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success
```

- mapping [F_19_06_CreateGI_From_INC](../../mappings/F_19_06_CreateGI_From_INC.md) - จาก `-` → `Gi`
- mapping [F_19_12_Update_GI_AfterCreate](../../mappings/F_19_12_Update_GI_AfterCreate.md) - จาก `-` → `Gi`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_018_PeriodicInventoryCalculate.xml`

```
bpbd-view
  businessprocess name=GEN_MM_018_PeriodicInventoryCalculate
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_018_PeriodicInventoryCalculate.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_SUPER_FLOW` → flow 1,4

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MM_018_PeriodicInventoryCalculate.xml`
- accept: roles `Super_SUPER_FLOW` → flow 1,3,4

