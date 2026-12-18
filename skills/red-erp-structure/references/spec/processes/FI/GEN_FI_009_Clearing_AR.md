# BP GEN_FI_009_Clearing_AR

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_009_Clearing_AR.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_009_Clearing_AR [General]
  [1] สร้างใบปรับปรุงหนี้ | act=newFrom | src=CAR([INITIAL]) | scr=CAR/create | ejb=WFControllerFacade.changeStateWFDIList,ClearingFacade.create
  [2] ยืนยันใบปรับปรุงหนี้ | act=confirm | src=CAR(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ClearingFacade.getWFDIReferenceList,ApproveFacade.create
  [5] ยืนยันใบปรับปรุงหนี้ | act=approve | src=CAR(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ClearingFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_M_Update_AR_status_Clearing_UNDO

```
action-handler-ejbs name=GEN_FI_M_Update_AR_status_Clearing_UNDO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR2\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR3\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR6\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR7\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")}
      process ⇒ $P..{"state_1",new String("activeP")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR4\") )")}
      process ⇒ $P..{"state_2",new String("active1P")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active1P
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=activeP facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AR2\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR3\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR6\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR7\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=active1P facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR4\") )")$*$state#string#Const#active1P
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

### GEN_FI_M_Update_AR_From_Clearing_UNDO

```
action-handler-ejbs name=GEN_FI_M_Update_AR_From_Clearing_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ARItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AR_From_Clearing_UNDO","ArFacade",LIST(::RED:DATAFROM::.getProperty("ARItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR2\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR3\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR6\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR7\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")}
      process ⇒ $P..{"state_2",new String("activeP")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR4\") )")}
      process ⇒ $P..{"state_3",new String("active1P")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_AR facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ARItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND]  ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AR_From_Clearing_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=active facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AR2\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR3\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR6\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR7\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=active1 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR4\") )")$*$state#string#Const#active1P
```

- mapping [GEN_FI_P_Update_AR_From_Clearing_UNDO](../../mappings/GEN_FI_P_Update_AR_From_Clearing_UNDO.md) - จาก `-` → `Ar`

### GEN_FI_Update_STX_After_Clearing_UNDO

```
action-handler-ejbs name=GEN_FI_Update_STX_After_Clearing_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR2\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR3\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR4\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR7\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR6\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FIFO_Clearing_to_invoiceAR_UNDO","ArFacade",LIST(::RED:DATAFROM::.getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR2\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR3\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR4\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR7\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR6\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=invoiceAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_SetInvoice_AR_to_STX","SalestaxinvoiceFacade",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=header_STX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_PayAmount_STX_byCAR_UNDO","SalestaxinvoiceFacade",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Mat_STX
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=invoiceAR facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR2\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR3\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR4\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR7\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AR6\"))")$*$model#model#setpredefinemodel#GEN_FI_P_FIFO_Clearing_to_invoiceAR_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=header_STX facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO FROM  clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_SetInvoice_AR_to_STX[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Mat_STX facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO FROM  clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_PayAmount_STX_byCAR_UNDO[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_FIFO_Clearing_to_invoiceAR_UNDO](../../mappings/GEN_FI_P_FIFO_Clearing_to_invoiceAR_UNDO.md) - จาก `-` → `Ar`
- mapping [GEN_FI_SetInvoice_AR_to_STX](../../mappings/GEN_FI_SetInvoice_AR_to_STX.md) - จาก `-` → `Salestaxinvoice`
- mapping [GEN_FI_P_Update_PayAmount_STX_byCAR_UNDO](../../mappings/GEN_FI_P_Update_PayAmount_STX_byCAR_UNDO.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_M_06_ChangeState_STX_UNDO

```
action-handler-ejbs name=GEN_FI_M_06_ChangeState_STX_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")}
      process ⇒ $P..{"state_1",new String("activeTS")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")}
      process ⇒ $P..{"state_2",new String("activeT")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")}
      process ⇒ $P..{"state_3",new String("activeS")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")")}
      process ⇒ $P..{"state_4",new String("active")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=activeTS facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")$*$state#string#Const#activeTS
  handler-ejb action=changeStateWFDIList actionname=activeT facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=activeS facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")$*$state#string#Const#activeS
  handler-ejb action=changeStateWFDIList actionname=active facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")")$*$state#string#Const#active
```


### GEN_FI_M_Update_AR_From_Clearing

```
action-handler-ejbs name=GEN_FI_M_Update_AR_From_Clearing
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ARItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AR_From_Clearing","ArFacade",LIST(::RED:DATAFROM::.getProperty("ARItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_ar
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=change_state
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("ARItem").findAll("flow_refdoctype","AR1").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 && $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"vat_amount\")==0")}
      process ⇒ $P..{"state_3",new String("success1")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=change_state2
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_ar facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ARItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AR_From_Clearing[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=change_state facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=change_state2 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ARItem").findAll("flow_refdoctype","AR1").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 [AND] $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"vat_amount\")==0")$*$state#string#Const#success1
```

- mapping [GEN_FI_P_Update_AR_From_Clearing](../../mappings/GEN_FI_P_Update_AR_From_Clearing.md) - จาก `-` → `Ar`

### FT_48_06_07_CreateGltx_ClearingAR_wildfly

```
action-handler-ejbs name=FT_48_06_07_CreateGltx_ClearingAR_wildfly
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_07_CreateGltx_ClearingAR_wildfly","GltxFacade",::RED:DATAFROM::,$F,$P)}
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
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=ChangeState_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARU_CAR","ArsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") && (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from clearingclearing a inner join clearingclearingaritem b on a.id=b.clearingid left join arar c on c.txno=b.flow_refdocno left join arsubledgerupdatearsubledgerupdate d on d.flow_refdocno=c.txno inner join arsubledgerupdatearsubledgerupdateglaccountitem w on d.id=w.arsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") and con"+"cat("+red.kernel.dao.SQLTools.SQLString("|")+",b.MATERIALCODE,"+red.kernel.dao.SQLTools.SQLString("|")+") like w.MATERIAL_LIST "+" gro"+"up by b.flow_refdocno " , "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARSU_CAR","ArspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") && (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from clearingclearing a inner join clearingclearingaritem b on a.id=b.clearingid left join arar c on c.txno=b.flow_refdocno left join arspecialsubledgerupdatearspecialsubledgerupdate d on d.flow_refdocno=c.txno inner join arspecialsubledgerupdatearspecialsubledgerupdateglaccountitem f on d.id=f.arspecialsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and f.dr>0 and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") and con"+"cat("+red.kernel.dao.SQLTools.SQLString("|")+",b.MATERIALCODE,"+red.kernel.dao.SQLTools.SQLString("|")+") like f.MATERIAL_LIST "+" gro"+"up by b.flow_refdocno " , "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=create parameter-list=model_5 orderno=6 returnkey=CreateARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_FI_022_ARSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=ChangeStateNewPI_ARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPU_CAR","ApsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") && (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from clearingclearing a inner join clearingclearingaritem b on a.id=b.clearingid left join arar c on c.txno=b.flow_refdocno left join apsubledgerupdateapsubledgerupdate d on d.flow_refdocno=c.txno inner join apsubledgerupdateapsubledgerupdateglaccountitem w on d.id=w.apsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") and con"+"cat("+red.kernel.dao.SQLTools.SQLString("|")+",b.MATERIALCODE,"+red.kernel.dao.SQLTools.SQLString("|")+") like w.MATERIAL_LIST "+" gro"+"up by b.flow_refdocno " , "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_7 orderno=8 returnkey=CreateAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_8",$CURRENTUSERID}
      process ⇒ $P..{"txType_8",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_8",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_8",new String("new")}
      process ⇒ $P..{"bpName_8",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_8|txType_8|txNo_8|state_8|bpName_8 orderno=9 returnkey=ChangeStateNewPI_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPSU_CAR","ApspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") && (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from clearingclearing a inner join clearingclearingaritem b on a.id=b.clearingid left join arar c on c.txno=b.flow_refdocno left join apspecialsubledgerupdateapspecialsubledgerupdate d on d.flow_refdocno=c.txno inner join apspecialsubledgerupdateapspecialsubledgerupdateglaccountitem f on d.id=f.apspecialsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and f.cr>0 and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") and con"+"cat("+red.kernel.dao.SQLTools.SQLString("|")+",b.MATERIALCODE,"+red.kernel.dao.SQLTools.SQLString("|")+") like f.MATERIAL_LIST "+" gro"+"up by b.flow_refdocno " , "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=create parameter-list=model_9 orderno=10 returnkey=CreateAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_10",$CURRENTUSERID}
      process ⇒ $P..{"txType_10",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_10",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_10",new String("new")}
      process ⇒ $P..{"bpName_10",new String("GEN_FI_021_APSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_10|txType_10|txNo_10|state_10|bpName_10 orderno=11 returnkey=ChangeStateNewPI_APSU
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_Gltx condition=red.plugin.core.fi.ConditionList.checkCreateGLTX_new([RT]returnactionmain[ERT]) facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_06_07_CreateGltx_ClearingAR_wildfly[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeState_Gltx condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a  where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=create actionname=CreateARU condition=$VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from clearingclearing a inner join clearingclearingaritem b on a.id=b.clearingid left join arar c on c.txno=b.flow_refdocno left join arsubledgerupdatearsubledgerupdate d on d.flow_refdocno=c.txno inner join arsubledgerupdatearsubledgerupdateglaccountitem w on d.id=w.arsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") and con"+"cat("+red.kernel.dao.SQLTools.SQLString("|")+",b.MATERIALCODE,"+red.kernel.dao.SQLTools.SQLString("|")+") like w.MATERIAL_LIST "+" gro"+"up by b.flow_refdocno " , "").size()>0) facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARU_CAR[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_ARU condition=[RTV]CreateARU[ERTV] != null [AND] [RT]CreateARU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateARU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateARU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=create actionname=CreateARSU condition=$VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from clearingclearing a inner join clearingclearingaritem b on a.id=b.clearingid left join arar c on c.txno=b.flow_refdocno left join arspecialsubledgerupdatearspecialsubledgerupdate d on d.flow_refdocno=c.txno inner join arspecialsubledgerupdatearspecialsubledgerupdateglaccountitem f on d.id=f.arspecialsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and f.dr>0 and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") and con"+"cat("+red.kernel.dao.SQLTools.SQLString("|")+",b.MATERIALCODE,"+red.kernel.dao.SQLTools.SQLString("|")+") like f.MATERIAL_LIST "+" gro"+"up by b.flow_refdocno " , "").size()>0) facade=ArspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARSU_CAR[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_ARSU condition=[RTV]CreateARSU[ERTV] != null [AND] [RT]CreateARSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateARSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateARSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_022_ARSpecialUpdate
  handler-ejb action=create actionname=CreateAPU condition=$VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from clearingclearing a inner join clearingclearingaritem b on a.id=b.clearingid left join arar c on c.txno=b.flow_refdocno left join apsubledgerupdateapsubledgerupdate d on d.flow_refdocno=c.txno inner join apsubledgerupdateapsubledgerupdateglaccountitem w on d.id=w.apsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") and con"+"cat("+red.kernel.dao.SQLTools.SQLString("|")+",b.MATERIALCODE,"+red.kernel.dao.SQLTools.SQLString("|")+") like w.MATERIAL_LIST "+" gro"+"up by b.flow_refdocno " , "").size()>0) facade=ApsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPU_CAR[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_APU condition=[RTV]CreateAPU[ERTV] != null [AND] [RT]CreateAPU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateAPU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateAPU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_012_APUpdate
  handler-ejb action=create actionname=CreateAPSU condition=$VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from clearingclearing a inner join clearingclearingaritem b on a.id=b.clearingid left join arar c on c.txno=b.flow_refdocno left join apspecialsubledgerupdateapspecialsubledgerupdate d on d.flow_refdocno=c.txno inner join apspecialsubledgerupdateapspecialsubledgerupdateglaccountitem f on d.id=f.apspecialsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and f.cr>0 and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") and con"+"cat("+red.kernel.dao.SQLTools.SQLString("|")+",b.MATERIALCODE,"+red.kernel.dao.SQLTools.SQLString("|")+") like f.MATERIAL_LIST "+" gro"+"up by b.flow_refdocno " , "").size()>0) facade=ApspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPSU_CAR[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_APSU condition=[RTV]CreateAPSU[ERTV] != null [AND] [RT]CreateAPSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateAPSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateAPSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_021_APSpecialUpdate
```

- mapping [F_48_06_07_CreateGltx_ClearingAR_wildfly](../../mappings/F_48_06_07_CreateGltx_ClearingAR_wildfly.md) - จาก `-` → `Gltx`
- mapping [F_41_04_01_CreateARU_CAR](../../mappings/F_41_04_01_CreateARU_CAR.md) - จาก `-` → `Arsubledgerupdate`
- mapping [F_41_04_01_CreateARSU_CAR](../../mappings/F_41_04_01_CreateARSU_CAR.md) - จาก `-` → `Arspecialsubledgerupdate`
- mapping [F_41_04_02_CreateAPU_CAR](../../mappings/F_41_04_02_CreateAPU_CAR.md) - จาก `-` → `Apsubledgerupdate`
- mapping [F_41_04_02_CreateAPSU_CAR](../../mappings/F_41_04_02_CreateAPSU_CAR.md) - จาก `-` → `Apspecialsubledgerupdate`

### GEN_FI_Update_STX_After_Clearing

```
action-handler-ejbs name=GEN_FI_Update_STX_After_Clearing
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FIFO_Clearing_to_invoiceAR","ArFacade",LIST(::RED:DATAFROM::.getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=AR_update_from_Clearing
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_SetInvoice_AR_to_STX","SalestaxinvoiceFacade",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update_AR34_toSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_PayAmount_STX_byCAR","SalestaxinvoiceFacade",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_Mat_PTX
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=AR_update_from_Clearing facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_FIFO_Clearing_to_invoiceAR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_AR34_toSTX facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO FROM  clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_SetInvoice_AR_to_STX[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_Mat_PTX facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO FROM  clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_PayAmount_STX_byCAR[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_FIFO_Clearing_to_invoiceAR](../../mappings/GEN_FI_P_FIFO_Clearing_to_invoiceAR.md) - จาก `-` → `Ar`
- mapping [GEN_FI_SetInvoice_AR_to_STX](../../mappings/GEN_FI_SetInvoice_AR_to_STX.md) - จาก `-` → `Salestaxinvoice`
- mapping [GEN_FI_P_Update_PayAmount_STX_byCAR](../../mappings/GEN_FI_P_Update_PayAmount_STX_byCAR.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_M_06_ChangeState_STX

```
action-handler-ejbs name=GEN_FI_M_06_ChangeState_STX
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")}
      process ⇒ $P..{"state_1",new String("successTS")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=successTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")}
      process ⇒ $P..{"state_2",new String("successT")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")}
      process ⇒ $P..{"state_3",new String("successS")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\")")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=success
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=successTS facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")$*$state#string#Const#successTS
  handler-ejb action=changeStateWFDIList actionname=successT facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")$*$state#string#Const#successT
  handler-ejb action=changeStateWFDIList actionname=successS facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")$*$state#string#Const#successS
  handler-ejb action=changeStateWFDIList actionname=success facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE FROM clearingclearing A, clearingclearingaritem B, arar C, ararinvoiceitem D, salestaxinvoicesalestaxinvoice E WHERE A.ID=B.CLEARINGID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.ARID AND E.TXNO=D.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO ",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\")")$*$state#string#Const#success
```


## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_009_Clearing_AR.xml`

```
bpbd-view
  businessprocess name=GEN_FI_009_Clearing_AR
```

## ตัวกรอง worklist

`GEN_FI_009_Clearing_AR.xml`

```
workflow-filter
  business-process name=GEN_FI_009_Clearing_AR
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=CAR data-type=red.inf.clearing.clearing.ClearingModel flow-destination=5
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
              attribute data-from=vat_businesspartnerCode data-type=java.lang.String search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=ar_clearing_amount data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_009_Clearing_AR.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_FI_009_Clearing_A1` → flow 300004,300005,300006
- accept: roles `GEN_FI_009_Clearing_A4` → flow 300004,300005,300006
- accept: roles `Super_GEN_FI_009_Clearing_AR_A1` → flow 1,300004,300005,300006
- accept: roles `Super_GEN_FI_009_Clearing_AR_A2` → flow 2,300004,300005,300006
- accept: roles `Super_GEN_FI_009_Clearing_AR_A5` → flow 5,300004,300005,300006
- accept: roles `Super_SUPER_FLOW` → flow 5,1

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_009_Clearing_AR.xml`
- accept: roles `Super_GEN_FI_009_Clearing_AR_A1_U` → flow 1,300004,300005,300006
- accept: roles `Super_GEN_FI_009_Clearing_AR_A2_U` → flow 2,300004,300005,300006
- accept: roles `Super_GEN_FI_009_Clearing_AR_A5_U` → flow 5,300004,300005,300006
- accept: roles `Super_SUPER_FLOW` → flow 2,1,5

