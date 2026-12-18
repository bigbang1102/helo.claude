# BP API_MatchOrder_SO_AR1_UNDO

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_MatchOrder_SO_AR1_UNDO.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== API_MatchOrder_SO_AR1_UNDO [null]
  [1] ยกเลิกใบตั้งลูกหนี้(AR1) | act=newFrom | src=DC([INITIAL]) | scr=DC/create | ejb=DoccontrolFacade.create
  [3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update,WFControllerFacade.changeStateWFDIList
  [5] สร้างเอกสารคุม | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] ยกเลิกใบสั่งขาย(SO) | act=confirm | src=DC(wait1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### MatchOrder_API_UPDATE_AR1_UNDO

```
action-handler-ejbs name=MatchOrder_API_UPDATE_AR1_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("API_MatchOrder_LOAD_AR1_UNDO","ArFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_AR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_Update_SO_PaymentItem_from_AR2_UNDO","SaleorderFacade",LIST($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")"),$F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=undo_paymentitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_Update_SO_MaterialItem_from_AR1_UNDO","SaleorderFacade",LIST($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")"),$F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=undo_materialitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 || GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_amount\")!=0) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_4",new String("active1P")}
    and-condition
      condition ⇒ $F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=SO_active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_amount\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_5",new String("active1")}
    and-condition
      condition ⇒ $F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=SO_active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_amount\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")}
      process ⇒ $P..{"state_6",new String("active3P")}
    and-condition
      condition ⇒ $F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=SO_active3P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_amount\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")}
      process ⇒ $P..{"state_7",new String("active3")}
    and-condition
      condition ⇒ $F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=SO_active3
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Load_AR1 facade=ArFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("flow_refdocno")$*$model#model#setpredefinemodel#API_MatchOrder_LOAD_AR1_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=undo_paymentitem condition=[RT]Load_AR1[ERT].getString("flow_refdoctype").equals("SO") facade=SaleorderFacade parameter=oldTxNo#String#System#LIST([RT]Load_AR1[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")$*$model#model#setpredefinemodel#GEN_PC_P_Update_SO_PaymentItem_from_AR2_UNDO[RT]Load_AR1[ERT]
  handler-ejb action=update actionname=undo_materialitem condition=[RT]Load_AR1[ERT].getString("flow_refdoctype").equals("SO") facade=SaleorderFacade parameter=oldTxNo#String#System#LIST([RT]Load_AR1[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")$*$model#model#setpredefinemodel#GEN_PC_P_Update_SO_MaterialItem_from_AR1_UNDO[RT]Load_AR1[ERT]
  handler-ejb action=changeStateWFDIList actionname=SO_active1P condition=[RT]Load_AR1[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]Load_AR1[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [OR] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_amount\")!=0) [AND]  (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=SO_active1 condition=[RT]Load_AR1[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]Load_AR1[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_amount\")==0 [AND]  (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=SO_active3P condition=[RT]Load_AR1[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]Load_AR1[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_amount\")!=0 [AND]  (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")$*$state#string#Const#active3P
  handler-ejb action=changeStateWFDIList actionname=SO_active3 condition=[RT]Load_AR1[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]Load_AR1[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_amount\")==0 [AND]  (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")$*$state#string#Const#active3
```

- mapping [API_MatchOrder_LOAD_AR1_UNDO](../../mappings/API_MatchOrder_LOAD_AR1_UNDO.md) - จาก `-` → `Ar`
- mapping [GEN_PC_P_Update_SO_PaymentItem_from_AR2_UNDO](../../mappings/GEN_PC_P_Update_SO_PaymentItem_from_AR2_UNDO.md) - จาก `-` → `Saleorder`
- mapping [GEN_PC_P_Update_SO_MaterialItem_from_AR1_UNDO](../../mappings/GEN_PC_P_Update_SO_MaterialItem_from_AR1_UNDO.md) - จาก `-` → `Saleorder`

### MatchOrder_API_UPDATE_AR1_UNDO_GLTX

```
action-handler-ejbs name=MatchOrder_API_UPDATE_AR1_UNDO_GLTX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("API_MatchOrder_LOAD_AR1_UNDO","ArFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_AR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.getModel("GltxFacade","flow_refdocno="+$F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_LoadGltx","GltxFacade",$F.getModel("GltxFacade","flow_refdocno="+$F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where flow_refdocno= "+red.kernel.dao.SQLTools.SQLString($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=LoadGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.txno having gltxno is null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=cancel_GLTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Reverse","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GL_REVERSE_MODE")==null || $VG.getString("GL_REVERSE_MODE").equals("REVERSE")) && $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_4 orderno=5 returnkey=CreateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=ChangeStateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Negative","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GL_REVERSE_MODE").equals("NEGATIVE") && $RETURN_EXEC.{"LoadGltx"} != null) && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_6 orderno=7 returnkey=CreateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_7",$CURRENTUSERID}
      process ⇒ $P..{"txType_7",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_7",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_7",new String("new")}
      process ⇒ $P..{"bpName_7",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_7|txType_7|txNo_7|state_7|bpName_7 orderno=8 returnkey=ChangeStateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_8",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.txno having gltxno is not null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=success_revert_GLTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_9",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARU_LoadARU","ArsubledgerupdateFacade",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM arsubledgerupdatearsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and parent_refdocno= "+red.kernel.dao.SQLTools.SQLString($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=update parameter-list=oldTxNo_9|model_9 orderno=10 returnkey=LoadARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_10",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=cancel_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",(new Integer(0))}
      process ⇒ $P..{"refList_11",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_11",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_11|refList_11|state_11 orderno=12 returnkey=success_revert_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_12",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_ARU_Reverse","ArsubledgerupdateFacade",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_12 orderno=13 returnkey=CreateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_13",$CURRENTUSERID}
      process ⇒ $P..{"txType_13",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_13",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_13",new String("new")}
      process ⇒ $P..{"bpName_13",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_13|txType_13|txNo_13|state_13|bpName_13 orderno=14 returnkey=ChangeStateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_14",(new Integer(0))}
      process ⇒ $P..{"refList_14",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_14",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_14|refList_14|state_14 orderno=15 returnkey=success_revert_h_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_15",red.mapping.Model2ModelUtil.convert("ArsubledgerupdateModel","PostarsubledgerMovementModels",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_15 orderno=16 returnkey=Unpost_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_16",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_16",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APU_LoadAPU","ApsubledgerupdateFacade",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM apsubledgerupdateapsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and parent_refdocno= "+red.kernel.dao.SQLTools.SQLString($F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=update parameter-list=oldTxNo_16|model_16 orderno=17 returnkey=LoadAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_17",(new Integer(0))}
      process ⇒ $P..{"refList_17",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_17",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_17|refList_17|state_17 orderno=18 returnkey=cancel_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_18",(new Integer(0))}
      process ⇒ $P..{"refList_18",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_18",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_18|refList_18|state_18 orderno=19 returnkey=success_revert_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_19",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_APU_Reverse","ApsubledgerupdateFacade",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_19 orderno=20 returnkey=CreateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_20",$CURRENTUSERID}
      process ⇒ $P..{"txType_20",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_20",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_20",new String("new")}
      process ⇒ $P..{"bpName_20",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_20|txType_20|txNo_20|state_20|bpName_20 orderno=21 returnkey=ChangeStateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_21",(new Integer(0))}
      process ⇒ $P..{"refList_21",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_21",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_21|refList_21|state_21 orderno=22 returnkey=success_revert_h_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_22",red.mapping.Model2ModelUtil.convert("ApsubledgerupdateModel","PostapsubledgerMovementModels",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_22 orderno=23 returnkey=UnPostAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_23",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_23",LIST( $F.getModels( "ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_23",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_23|refList_23|state_23 orderno=24 returnkey=RED_ChangeARToCancel
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Load_AR1 facade=ArFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("flow_refdocno")$*$model#model#setpredefinemodel#API_MatchOrder_LOAD_AR1_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=LoadGltx condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]Load_AR1[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=GltxFacade parameter=oldTxNo#String#System#$F.getModel("GltxFacade","flow_refdocno="+[RT]Load_AR1[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_GL_LoadGltx[RT]Load_AR1[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_GLTX condition=[RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]Load_AR1[ERT].getString("txNo"))+" group by a.txno having gltxno is null and revert is null", "").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=create actionname=CreateReverseGltx condition=($VG.getString("GL_REVERSE_MODE")==null [OR] $VG.getString("GL_REVERSE_MODE").equals("REVERSE")) [AND] [RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]Load_AR1[ERT].getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0 facade=GltxFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_Gltx_Reverse[RT]LoadGltx[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseGltx condition=[RTV]CreateReverseGltx[ERTV] != null [AND] [RT]CreateReverseGltx[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseGltx[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseGltx[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=create actionname=CreateNegativeGltx condition=($VG.getString("GL_REVERSE_MODE").equals("NEGATIVE") [AND] [RTV]LoadGltx[ERTV] != null) [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]Load_AR1[ERT].getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0 facade=GltxFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_Gltx_Negative[RT]LoadGltx[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNegativeGltx condition=[RTV]CreateNegativeGltx[ERTV] != null [AND] [RT]CreateNegativeGltx[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateNegativeGltx[ERT].getString("txType")$*$txNo#string#System#[RT]CreateNegativeGltx[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=changeStateWFDIList actionname=success_revert_GLTX condition=[RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]Load_AR1[ERT].getString("txNo"))+"  group by a.txno having gltxno is not null", "").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=update actionname=LoadARU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM arsubledgerupdatearsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and parent_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]Load_AR1[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=ArsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+[RT]LoadGltx[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_ARU_LoadARU[RT]Load_AR1[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null  [AND] ![RT]LoadARU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=success_revert_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null  [AND] [RT]LoadARU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_ARU_Reverse[RT]LoadARU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseARU condition=[RTV]CreateReverseARU[ERTV] != null [AND] [RT]CreateReverseARU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseARU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseARU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=changeStateWFDIList actionname=success_revert_h_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=Unpost_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostarsubledgerFacade parameter=pendmodels#undefined#Model#ArsubledgerupdateModel2PostarsubledgerMovementModels[RT]LoadARU[ERT]
  handler-ejb action=update actionname=LoadAPU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM apsubledgerupdateapsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and parent_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]Load_AR1[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=ApsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+[RT]LoadGltx[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_APU_LoadAPU[RT]Load_AR1[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_APU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] ![RT]LoadAPU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=success_revert_APU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] [RT]LoadAPU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseAPU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ApsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_APU_Reverse[RT]LoadAPU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseAPU condition=[RTV]CreateReverseAPU[ERTV] != null [AND] [RT]CreateReverseAPU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseAPU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseAPU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_012_APUpdate
  handler-ejb action=changeStateWFDIList actionname=success_revert_h_APU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=UnPostAPU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostapsubledgerFacade parameter=pendmodels#undefined#Model#ApsubledgerupdateModel2PostapsubledgerMovementModels[RT]LoadAPU[ERT]
  handler-ejb action=changeStateWFDIList actionname=RED_ChangeARToCancel facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "ArFacade",[RT]Load_AR1[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
```

- mapping [API_MatchOrder_LOAD_AR1_UNDO](../../mappings/API_MatchOrder_LOAD_AR1_UNDO.md) - จาก `-` → `Ar`
- mapping [GEN_AC_P_GL_LoadGltx](../../mappings/GEN_AC_P_GL_LoadGltx.md) - จาก `-` → `Gltx`
- mapping [GEN_AC_P_GL_Create_Gltx_Reverse](../../mappings/GEN_AC_P_GL_Create_Gltx_Reverse.md) - จาก `-` → `Gltx`
- mapping [GEN_AC_P_GL_Create_Gltx_Negative](../../mappings/GEN_AC_P_GL_Create_Gltx_Negative.md) - จาก `-` → `Gltx`
- mapping [GEN_AC_P_ARU_LoadARU](../../mappings/GEN_AC_P_ARU_LoadARU.md) - จาก `-` → `Arsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_ARU_Reverse](../../mappings/GEN_AC_P_GL_Create_ARU_Reverse.md) - จาก `-` → `Arsubledgerupdate`
- mapping [GEN_AC_P_APU_LoadAPU](../../mappings/GEN_AC_P_APU_LoadAPU.md) - จาก `-` → `Apsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_APU_Reverse](../../mappings/GEN_AC_P_GL_Create_APU_Reverse.md) - จาก `-` → `Apsubledgerupdate`

### MatchOrder_API_UPDATE_OLD_STATUS

```
action-handler-ejbs name=MatchOrder_API_UPDATE_OLD_STATUS
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST($F.getModels( "ApFacade",::RED:DATAFROM::.getString("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$F.{\"ApFacade\",$ITEM.{\"txno\"}}.getString(\"status\").equals(\"waitcancel_active1\")")}
      process ⇒ $P..{"state_1",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=AP1_active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.getModels( "PoFacade",::RED:DATAFROM::.getString("parent_refdocno")),"txno:refTxNo|txtype:refTxType","$F.{\"PoFacade\",$ITEM.{\"txno\"}}.getString(\"status\").equals(\"waitcancel_successAP1\")")}
      process ⇒ $P..{"state_2",new String("successAP1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=PO_successAP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST($F.getModels( "PoFacade",::RED:DATAFROM::.getString("parent_refdocno")),"txno:refTxNo|txtype:refTxType","$F.{\"PoFacade\",$ITEM.{\"txno\"}}.getString(\"status\").equals(\"waitcancel_successAP1P\")")}
      process ⇒ $P..{"state_3",new String("successAP1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=PO_successAP1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST($F.getModels( "ArFacade",::RED:DATAFROM::.getString("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$F.{\"ArFacade\",$ITEM.{\"txno\"}}.getString(\"status\").equals(\"waitcancel_active1\")")}
      process ⇒ $P..{"state_4",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=AR1_active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.getModels( "SaleorderFacade",::RED:DATAFROM::.getString("parent_refdocno")),"txno:refTxNo|txtype:refTxType","$F.{\"SaleorderFacade\",$ITEM.{\"txno\"}}.getString(\"status\").equals(\"waitcancel_successAR1\")")}
      process ⇒ $P..{"state_5",new String("successAR1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=SO_successAR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST($F.getModels( "SaleorderFacade",::RED:DATAFROM::.getString("parent_refdocno")),"txno:refTxNo|txtype:refTxType","$F.{\"SaleorderFacade\",$ITEM.{\"txno\"}}.getString(\"status\").equals(\"waitcancel_successAR1P\")")}
      process ⇒ $P..{"state_6",new String("successAR1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=SO_successAR1P
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=AP1_active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP1") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST($F.getModels( "ApFacade",[RT]returnactionmain[ERT].getString("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$F.{\"ApFacade\",$ITEM.{\"txno\"}}.getString(\"status\").equals(\"waitcancel_active1\")")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=PO_successAP1 condition=[RT]returnactionmain[ERT].getString("parent_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST($F.getModels( "PoFacade",[RT]returnactionmain[ERT].getString("parent_refdocno")),"txno:refTxNo|txtype:refTxType","$F.{\"PoFacade\",$ITEM.{\"txno\"}}.getString(\"status\").equals(\"waitcancel_successAP1\")")$*$state#string#Const#successAP1
  handler-ejb action=changeStateWFDIList actionname=PO_successAP1P condition=[RT]returnactionmain[ERT].getString("parent_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST($F.getModels( "PoFacade",[RT]returnactionmain[ERT].getString("parent_refdocno")),"txno:refTxNo|txtype:refTxType","$F.{\"PoFacade\",$ITEM.{\"txno\"}}.getString(\"status\").equals(\"waitcancel_successAP1P\")")$*$state#string#Const#successAP1P
  handler-ejb action=changeStateWFDIList actionname=AR1_active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR1") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST($F.getModels( "ArFacade",[RT]returnactionmain[ERT].getString("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$F.{\"ArFacade\",$ITEM.{\"txno\"}}.getString(\"status\").equals(\"waitcancel_active1\")")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=SO_successAR1 condition=[RT]returnactionmain[ERT].getString("parent_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST($F.getModels( "SaleorderFacade",[RT]returnactionmain[ERT].getString("parent_refdocno")),"txno:refTxNo|txtype:refTxType","$F.{\"SaleorderFacade\",$ITEM.{\"txno\"}}.getString(\"status\").equals(\"waitcancel_successAR1\")")$*$state#string#Const#successAR1
  handler-ejb action=changeStateWFDIList actionname=SO_successAR1P condition=[RT]returnactionmain[ERT].getString("parent_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST($F.getModels( "SaleorderFacade",[RT]returnactionmain[ERT].getString("parent_refdocno")),"txno:refTxNo|txtype:refTxType","$F.{\"SaleorderFacade\",$ITEM.{\"txno\"}}.getString(\"status\").equals(\"waitcancel_successAR1P\")")$*$state#string#Const#successAR1P
```


### MatchOrder_API_UPDATE_SO_UNDO

```
action-handler-ejbs name=MatchOrder_API_UPDATE_SO_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("parent_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("API_MatchOrder_LOAD_SO_UNDO","SaleorderFacade",::RED:DATAFROM::.getString("parent_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_SO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST( $F.getModels( "SaleorderFacade",$F.{"SaleorderFacade", $RETURN_EXEC.{"Load_SO"}.getProperty("refTxNo")}.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_SO"} != null && $F.{"SaleorderFacade", $RETURN_EXEC.{"Load_SO"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=cancel_SO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("Update_DC_From_SO_AR1_UNDO_CANCEL_SO","DoccontrolFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_SO"} != null && $F.{"SaleorderFacade", $RETURN_EXEC.{"Load_SO"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DoccontrolFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=DC_success
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Load_SO facade=SaleorderFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("parent_refdocno")$*$model#model#setpredefinemodel#API_MatchOrder_LOAD_SO_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_SO condition=[RTV]Load_SO[ERTV] != null [AND] [RT]Load_SO[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "SaleorderFacade",[RT]Load_SO[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=update actionname=DC_success condition=[RTV]Load_SO[ERTV] != null [AND] [RT]Load_SO[ERT].getProperty("txNo") != null facade=DoccontrolFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#Update_DC_From_SO_AR1_UNDO_CANCEL_SO[RT]returnactionmain[ERT]
```

- mapping [API_MatchOrder_LOAD_SO_UNDO](../../mappings/API_MatchOrder_LOAD_SO_UNDO.md) - จาก `-` → `Saleorder`
- mapping [Update_DC_From_SO_AR1_UNDO_CANCEL_SO](../../mappings/Update_DC_From_SO_AR1_UNDO_CANCEL_SO.md) - จาก `-` → `Doccontrol`

## มุมมองเอกสารใน BP (bpbdview)

`API_MatchOrder_SO_AR1_UNDO.xml`

```
bpbd-view
  businessprocess name=API_MatchOrder_SO_AR1_UNDO
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_MatchOrder_SO_AR1_UNDO.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,6,300004,300006,300007
- accept: roles `BS_by_system` → flow 3,6

