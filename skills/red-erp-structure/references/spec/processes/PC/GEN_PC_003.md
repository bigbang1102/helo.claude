# BP GEN_PC_003

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_PC_003.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== GEN_PC_003 [null]
  [1] สร้างใบสั่งซื้อ | act=newFrom | src=PO([INITIAL]),PR(active)@GEN_PC_001,PR(activeP)@GEN_PC_001 | scr=PO/create | ejb=WFControllerFacade.changeStateWFDIList,PoFacade.create,PoFacade.update
  [2] แก้ไขใบสั่งซื้อ | act=update | src=PO(new) | scr=PO/create | ejb=WFControllerFacade.changeStateWFDIList,PoFacade.update
  [3] ส่งไปอนุมัติใบสั่งซื้อ | act=confirm | src=PO(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PoFacade.getWFDIReferenceList,ApproveFacade.create
  [18] waitstate | act=waitstate | src=PO(deliver) | scr=/ | ejb=WFControllerFacade.waitstate
  [11] ปิดใบสั่งซื้อ | act=confirm | src=PO(successAP1),PO(active2),PO(active3),PO(active4),PO(active5),PO(active1) | scr=/ | ejb=PoFacade.getWFDIReferenceList
  [4] อนุมัติใบสั่งซื้อเงื่อนไขแบบที่1 | act=approve | src=PO(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PoFacade.getWFDIReferenceList
  [5] อนุมัติใบสั่งซื้อเงื่อนไขแบบที่2 | act=approve | src=PO(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PoFacade.getWFDIReferenceList
  [6] อนุมัติใบสั่งซื้อเงื่อนไขแบบที่3 | act=approve | src=PO(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PoFacade.getWFDIReferenceList
  [7] Auto ยืนยันใบ PO | act=confirm | src=PO(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PoFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentPO
  [8] เอกสารแนบการอนุมัติใบสั่งซื้อ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [14] ซื้อสินค้าเชื่อ | act=waitstate | src=PO(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [10] Auto ปิดถ้า Po หมดอายุ | act=confirm | src=PO(active1) | scr=/ | ejb=PoFacade.getWFDIReferenceList
  [12] ซื้อเงินมัดจำ/ซื้อเงินสด | act=waitstate | src=PO(active2) | scr=/ | ejb=WFControllerFacade.waitstate
  [13] ซื้อบริการ | act=waitstate | src=PO(active3) | scr=/ | ejb=WFControllerFacade.waitstate
  [17] ซื้อ Consignment | act=waitstate | src=PO(active4) | scr=/ | ejb=WFControllerFacade.waitstate
  [16] ซื้อบริการชำระเงินตามสัญญา | act=waitstate | src=PO(active5) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_PC_P_PR_005_UNDO_PR

```
action-handler-ejbs name=GEN_PC_P_PR_005_UNDO_PR
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","true")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_PR_005_SET_STATUS_3_ITEM_PR","PrFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_status
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","(GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")/3)==($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","(GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")/3)!=($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")}
      process ⇒ $P..{"state_3",new String("activeP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"txtype_4",::RED:DATAFROM::.getString("txType")}
      process ⇒ $P..{"txno_4",::RED:DATAFROM::.getString("txNo")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApproveFacade action=remove parameter-list=txtype_4|txno_4 orderno=5 returnkey=remove_approve
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_status condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PR") facade=PrFacade parameter=oldTxNo#model#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","true")$*$model#model#setpredefinemodel#GEN_PC_P_PR_005_SET_STATUS_3_ITEM_PR[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=active condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","(GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")/3)==($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=activeP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","(GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")/3)!=($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")$*$state#string#Const#activeP
  handler-ejb action=remove actionname=remove_approve facade=ApproveFacade parameter=txtype#string#System#[RT]returnactionmain[ERT].getString("txType")$*$txno#string#System#[RT]returnactionmain[ERT].getString("txNo")
```

- mapping [GEN_PC_P_PR_005_SET_STATUS_3_ITEM_PR](../../mappings/GEN_PC_P_PR_005_SET_STATUS_3_ITEM_PR.md) - จาก `-` → `Pr`

### GEN_PC_M_PO_001_UPDATE_AFTER_CREATE

```
action-handler-ejbs name=GEN_PC_M_PO_001_UPDATE_AFTER_CREATE
  industry-sector ⇒ GEN_PC_M_PO_001_UPDATE_AFTER_CREATE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","true")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_PR_004_SET_STATUS_0_ITEM_PR","PrFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getString("flow_refdoctype").equals("PR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PC_SET_STATUS_0_ITEM_PR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_2",new String("activeP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=CHANGE_STATE_PR_activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_3",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=CHANGE_STATE_PR_success
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=PC_SET_STATUS_0_ITEM_PR condition=false [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PR") facade=PrFacade parameter=oldTxNo#model#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","true")$*$model#model#setpredefinemodel#GEN_PC_P_PR_004_SET_STATUS_0_ITEM_PR[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_PR_activeP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_PR_success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
```

- mapping [GEN_PC_P_PR_004_SET_STATUS_0_ITEM_PR](../../mappings/GEN_PC_P_PR_004_SET_STATUS_0_ITEM_PR.md) - จาก `-` → `Pr`

### GEN_PC_M_PO_001_UPDATE_AFTER_CONFIRM

```
action-handler-ejbs name=GEN_PC_M_PO_001_UPDATE_AFTER_CONFIRM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","true")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_PR_004_SET_STATUS_0_ITEM_PR","PrFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PC_SET_STATUS_0_ITEM_PR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=CHANGE_STATE_PR_success
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=PC_SET_STATUS_0_ITEM_PR condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PR") facade=PrFacade parameter=oldTxNo#model#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","true")$*$model#model#setpredefinemodel#GEN_PC_P_PR_004_SET_STATUS_0_ITEM_PR[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_PR_success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
```

- mapping [GEN_PC_P_PR_004_SET_STATUS_0_ITEM_PR](../../mappings/GEN_PC_P_PR_004_SET_STATUS_0_ITEM_PR.md) - จาก `-` → `Pr`

### GEN_PC_M_PO_003_DELETE_UNAPPROVE

```
action-handler-ejbs name=GEN_PC_M_PO_003_DELETE_UNAPPROVE
  industry-sector ⇒ GEN_PC_M_PO_003_DELETE_UNAPPROVE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_POA_BY_PO","PoaFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("approve_status=1").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoaFacade action=create parameter-list=model_1 orderno=2 returnkey=createPOA
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"PoaFacade", $RETURN_EXEC.{"createPOA"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_SumHeader_Poa","PoaFacade",$F.{"PoaFacade", $RETURN_EXEC.{"createPOA"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"PoaFacade", $RETURN_EXEC.{"createPOA"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createPOA"} != null && $F.{"PoaFacade", $RETURN_EXEC.{"createPOA"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoaFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=sumToheader
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"PoaFacade", $RETURN_EXEC.{"createPOA"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("new")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createPOA"} != null && $F.{"PoaFacade", $RETURN_EXEC.{"createPOA"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=changestatePOA
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_Delete_Po_UnApproveStatus","PoFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createPOA"} != null && $F.{"PoaFacade", $RETURN_EXEC.{"createPOA"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=deletePoItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_Recal_Po_Standard","PoFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createPOA"} != null && $F.{"PoaFacade", $RETURN_EXEC.{"createPOA"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Recal_PO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_65_08_Update_AdjustVat_PO","PoFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createPOA"} != null && $F.{"PoaFacade", $RETURN_EXEC.{"createPOA"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=Adjust_PO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_SumHeader_Po_UnApprove","PoFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createPOA"} != null && $F.{"PoaFacade", $RETURN_EXEC.{"createPOA"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=sumHeaderPO
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createPOA condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").getModelsByCondition("approve_status=1").size()>0 facade=PoaFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_POA_BY_PO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=sumToheader condition=[RTV]createPOA[ERTV] != null [AND] [RT]createPOA[ERT].getProperty("txNo") != null facade=PoaFacade parameter=oldTxNo#String#System#[RT]createPOA[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_SumHeader_Poa[RT]createPOA[ERT]
  handler-ejb action=changeStateWFDIList actionname=changestatePOA condition=[RTV]createPOA[ERTV] != null [AND] [RT]createPOA[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]createPOA[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new
  handler-ejb action=update actionname=deletePoItem condition=[RTV]createPOA[ERTV] != null [AND] [RT]createPOA[ERT].getProperty("txNo") != null facade=PoFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_Delete_Po_UnApproveStatus[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Recal_PO condition=[RTV]createPOA[ERTV] != null [AND] [RT]createPOA[ERT].getProperty("txNo") != null facade=PoFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_Recal_Po_Standard[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Adjust_PO condition=[RTV]createPOA[ERTV] != null [AND] [RT]createPOA[ERT].getProperty("txNo") != null facade=PoFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_65_08_Update_AdjustVat_PO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=sumHeaderPO condition=[RTV]createPOA[ERTV] != null [AND] [RT]createPOA[ERT].getProperty("txNo") != null facade=PoFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_SumHeader_Po_UnApprove[RT]returnactionmain[ERT]
```

- mapping [GEN_PC_Create_POA_BY_PO](../../mappings/GEN_PC_Create_POA_BY_PO.md) - จาก `-` → `Poa`
- mapping [GEN_PC_P_SumHeader_Poa](../../mappings/GEN_PC_P_SumHeader_Poa.md) - จาก `-` → `Poa`
- mapping [GEN_PC_P_Delete_Po_UnApproveStatus](../../mappings/GEN_PC_P_Delete_Po_UnApproveStatus.md) - จาก `-` → `Po`
- mapping [GEN_PC_P_Recal_Po_Standard](../../mappings/GEN_PC_P_Recal_Po_Standard.md) - จาก `-` → `Po`
- mapping [F_65_08_Update_AdjustVat_PO](../../mappings/F_65_08_Update_AdjustVat_PO.md) - จาก `-` → `Po`
- mapping [GEN_PC_P_SumHeader_Po_UnApprove](../../mappings/GEN_PC_P_SumHeader_Po_UnApprove.md) - จาก `-` → `Po`

### GEN_PC_M_PO_003_CANCEL_IRU

```
action-handler-ejbs name=GEN_PC_M_PO_003_CANCEL_IRU
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST( $F.getModels( "PoFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangePOToCancel
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_2",red.mapping.Model2ModelUtil.convert("PoModel","InforecordMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InforecordFacade action=unpost_None2Begin parameter-list=pendmodels_2 orderno=3 returnkey=RED_144781371880085
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=ChangePOToCancel facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "PoFacade",[RT]returnactionmain[ERT].getString("txNo")) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=unpost_None2Begin actionname=RED_144781371880085 facade=InforecordFacade parameter=pendmodels#undefined#Model#PoModel2InforecordMovementModels[RT]returnactionmain[ERT]
```


### GEN_PC_FM_10_02

```
action-handler-ejbs name=GEN_PC_FM_10_02
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_10_02_Contract_Update_RevertOpen_unit","ContractFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("CO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ContractFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_reverseOutstandingContract
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_reverseOutstandingContract condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("CO") facade=ContractFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#F_10_02_Contract_Update_RevertOpen_unit[RT]returnactionmain[ERT]
```

- mapping F_10_02_Contract_Update_RevertOpen_unit — ไม่พบไฟล์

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


### GEN_CO_FTM_004_UNREVERT_REF_POSTBG

```
action-handler-ejbs name=GEN_CO_FTM_004_UNREVERT_REF_POSTBG
  industry-sector ⇒ gen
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
      action-handler-ejb facade=PluginControllerFacade action=doRevertRefPostingProcess parameter-list=paramP_1|actionmainMD_1|aDocList_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameCR_1 orderno=2 returnkey=UnRevert
```

stringlist:
```
handler-ejbs
  handler-ejb action=doRevertRefPostingProcess actionname=UnRevert condition=($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aDocList#model#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem"),"flow_refdoctype:txType|flow_refdocno:txNo","true")$*$aPostTxFacade#string#Const#BudgetupdateFacade$*$aPostingFacade#string#Const#PostbudgetFacade$*$aPostingMapFrom#string#Const#BudgetupdateModel$*$aPostingMapTo#string#Const#PostbudgetMovementModels$*$aPredefineNameCR#string#Const#GEN_CO_FTP_004_UNREVERT_REF
```


### GEN_CO_FTM_001

```
action-handler-ejbs name=GEN_CO_FTM_001
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_CO_FTP_001","PoFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !((::RED:DATAFROM::.getString("movementtypeCode").equals("PO-11") || ::RED:DATAFROM::.getString("movementtypeCode").equals("PO-11-1")) && ::RED:DATAFROM::.getString("user_owner").equals("autoactionuser"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=setTolerance
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=setTolerance condition=!(([RT]returnactionmain[ERT].getString("movementtypeCode").equals("PO-11") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("PO-11-1")) [AND] [RT]returnactionmain[ERT].getString("user_owner").equals("autoactionuser")) facade=PoFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_CO_FTP_001[RT]returnactionmain[ERT]
```

- mapping [GEN_CO_FTP_001](../../mappings/GEN_CO_FTP_001.md) - จาก `-` → `Po`

### GEN_PC_M_PO_003_POST2_INFORECORD

```
action-handler-ejbs name=GEN_PC_M_PO_003_POST2_INFORECORD
  industry-sector ⇒ gen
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


### GEN_PC_FM_10_01

```
action-handler-ejbs name=GEN_PC_FM_10_01
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_10_01_Contract_Update_Open_unit","ContractFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("CO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ContractFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_OutstandingContract
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_OutstandingContract condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("CO") facade=ContractFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#F_10_01_Contract_Update_Open_unit[RT]returnactionmain[ERT]
```

- mapping [F_10_01_Contract_Update_Open_unit](../../mappings/F_10_01_Contract_Update_Open_unit.md) - จาก `-` → `Contract`

### GEN_CO_FTM_004_REVERT_REF_POSTBG

```
action-handler-ejbs name=GEN_CO_FTM_004_REVERT_REF_POSTBG
  industry-sector ⇒ gen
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


### GEN_CO_FTM_002_POSTBG

```
action-handler-ejbs name=GEN_CO_FTM_002_POSTBG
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
      process ⇒ $P..{"aPredefineNameDR_1",new String("GEN_CO_FTP_002_POST_DR")}
    and-condition
      condition ⇒ ($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameCR_1|aPredefineNameDR_1 orderno=2 returnkey=PostBG
```

stringlist:
```
handler-ejbs
  handler-ejb action=doPostingProcess actionname=PostBG condition=($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#BudgetupdateFacade$*$aPostingFacade#string#Const#PostbudgetFacade$*$aPostingMapFrom#string#Const#BudgetupdateModel$*$aPostingMapTo#string#Const#PostbudgetMovementModels$*$aPredefineNameCR#string#Const#GEN_CO_FTP_003_POST_CR$*$aPredefineNameDR#string#Const#GEN_CO_FTP_002_POST_DR
```


### GEN_PC_Update_AfterCreate

```
action-handler-ejbs name=GEN_PC_Update_AfterCreate
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_UPDATE_PO_Settlement","PoFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !((::RED:DATAFROM::.getString("movementtypeCode").equals("PO-11") || ::RED:DATAFROM::.getString("movementtypeCode").equals("PO-11-1")) && ::RED:DATAFROM::.getString("user_owner").equals("autoactionuser"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=is_settlement
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=is_settlement condition=!(([RT]returnactionmain[ERT].getString("movementtypeCode").equals("PO-11") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("PO-11-1")) [AND] [RT]returnactionmain[ERT].getString("user_owner").equals("autoactionuser")) facade=PoFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_UPDATE_PO_Settlement[RT]returnactionmain[ERT]
```

- mapping [GEN_PC_UPDATE_PO_Settlement](../../mappings/GEN_PC_UPDATE_PO_Settlement.md) - จาก `-` → `Po`

### GEN_SD_UPDATE_SO_BY_PO_Undo

```
action-handler-ejbs name=GEN_SD_UPDATE_SO_BY_PO_Undo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_11_01_So_Update_Receive_unit_PO_Undo","SaleorderFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_revert_receive_unit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 && ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1P\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4P\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1P\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2P\"))")}
      process ⇒ $P..{"state_2",new String("successAR1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=CHANGE_STATE_SO
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_revert_receive_unit condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=SaleorderFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")$*$model#model#setpredefinemodel#F_11_01_So_Update_Receive_unit_PO_Undo[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_SO condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 [AND] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1P\")[OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4P\")[OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1P\")[OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2P\"))")$*$state#string#Const#successAR1
```

- mapping [F_11_01_So_Update_Receive_unit_PO_Undo](../../mappings/F_11_01_So_Update_Receive_unit_PO_Undo.md) - จาก `-` → `Saleorder`

### GEN_SD_UPDATE_SO_BY_PO

```
action-handler-ejbs name=GEN_SD_UPDATE_SO_BY_PO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_11_01_So_Update_Receive_unit_PO","SaleorderFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_receive_unit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 && ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1P\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4P\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1P\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2P\"))")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=CHANGE_STATE_SO
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_receive_unit condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=SaleorderFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")$*$model#model#setpredefinemodel#F_11_01_So_Update_Receive_unit_PO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_SO condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 [AND] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1P\")[OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4P\")[OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1P\")[OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2P\"))")$*$state#string#Const#success
```

- mapping [F_11_01_So_Update_Receive_unit_PO](../../mappings/F_11_01_So_Update_Receive_unit_PO.md) - จาก `-` → `Saleorder`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_PC_003.xml`

```
bpbd-view
  businessprocess name=GEN_PC_003
```

## ตัวกรอง worklist

`GEN_PC_003.xml`

```
workflow-filter
  business-process name=GEN_PC_003
    flows
      flow flow-id=3
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=PO data-type=red.inf.po.po.PoModel flow-destination=4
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
        filter-attribute doc-id=1003
          filter-attribute-member businessdocument-from=PO data-type=red.inf.po.po.PoModel flow-destination=5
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
        filter-attribute doc-id=2003
          filter-attribute-member businessdocument-from=PO data-type=red.inf.po.po.PoModel flow-destination=6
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
              attribute data-from=refDocNo data-type=java.lang.String description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
        filter-attribute doc-id=3003
          filter-attribute-member businessdocument-from=PO data-type=red.inf.po.po.PoModel flow-destination=6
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
      flow flow-id=1
        filter-attribute doc-id=1001
          filter-attribute-member businessdocument-from=PO data-type=red.inf.po.po.PoModel flow-destination=2,3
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
      flow flow-id=7
      flow flow-id=4
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_003.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 7,300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042
- accept: roles `GEN_PC_003_A1` → flow 1,300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042
- accept: roles `GEN_PC_003_A10` → flow 10,300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042
- accept: roles `GEN_PC_003_A11` → flow 11,300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042
- accept: roles `GEN_PC_003_A2` → flow 2,300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042
- accept: roles `GEN_PC_003_A3` → flow 3,300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042
- accept: roles `GEN_PC_003_A4` → flow 4,300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042
- accept: roles `GEN_PC_003_A5` → flow 5,300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042
- accept: roles `GEN_PC_003_A6` → flow 6,300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042
- accept: roles `Super_SUPER_FLOW` → flow 4,5,6,3,1,2,10,11,300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_PC_003.xml`
- accept: roles `GEN_PC_003_A1_U` → flow 300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042,1
- accept: roles `GEN_PC_003_A3_U` → flow 300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042,3
- accept: roles `GEN_PC_003_A4_U` → flow 300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042,4
- accept: roles `GEN_PC_003_A5_U` → flow 300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042,5
- accept: roles `GEN_PC_003_A6_U` → flow 300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042,6
- accept: roles `GEN_PC_003_A7_U` → flow 300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042,7
- accept: roles `Super_SUPER_FLOW` → flow 300004,300009,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000037,3000039,3000042,1,3,4,5,6,7

