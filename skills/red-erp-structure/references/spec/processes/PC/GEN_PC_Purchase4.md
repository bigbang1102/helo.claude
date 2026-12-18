# BP GEN_PC_Purchase4

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_PC_Purchase4.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== GEN_PC_Purchase4 [General]
  [1] สร้างใบขออนุมัติซื้อ | act=newFrom | src=Pr([INITIAL]) | scr=Pr/create | ejb=PrFacade.create,ApproveFacade.create,PrFacade.update
  [2] อนุมัติใบขออนุมัติซื้อโดยหัวหน้างาน | act=approve | src=Pr(approvestate) | scr=/ | ejb=PrFacade.getWFDIReferenceList
  [4] ปรับปรุงราคาในใบขออนุมัติซื้อ | act=update | src=Pr(wait1) | scr=Pr/create | ejb=PrFacade.update
  [5] ส่งขออนุมัติซื้อ | act=confirm | src=Pr(wait1) | scr=/ | ejb=PrFacade.getWFDIReferenceList
  [6] รอสร้างใบสั่งซื้อ | act=waitstate | src=Pr(wait) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] สร้างใบสั่งซื้อ | act=newFrom | src=Pr(active) | scr=Po/create | ejb=PoFacade.create,ApproveFacade.create
  [8] สร้างใบรับสินค้า | act=newFrom | src=Po(active) | scr=IB/create | ejb=InbounddeliveryFacade.create
  [10] อนุมัติใบสั่งซื้อ 1 | act=approve | src=Po(approvestate) | scr=/ | ejb=PoFacade.getWFDIReferenceList
  [12] อนุมัติใบสั่งซื้อ 2 | act=approve | src=Po(approvestate) | scr=/ | ejb=PoFacade.getWFDIReferenceList
  [14] อนุมัติใบสั่งซื้อ 3 | act=approve | src=Po(approvestate) | scr=/ | ejb=PoFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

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

### GEN_PC_UPDATE_PR_CANCEL_PO

```
action-handler-ejbs name=GEN_PC_UPDATE_PR_CANCEL_PO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","true")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_UPDATE_PR_CANCEL_PR","PrFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateStatusPrMaterial
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_2|state_2 orderno=3 returnkey=changeStagePr
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateStatusPrMaterial facade=PrFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","true")$*$model#model#setpredefinemodel#GEN_PC_UPDATE_PR_CANCEL_PR[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeStagePr facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")$*$state#string#Const#active
```

- mapping [GEN_PC_UPDATE_PR_CANCEL_PR](../../mappings/GEN_PC_UPDATE_PR_CANCEL_PR.md) - จาก `-` → `Pr`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_PC_Purchase4.xml`

```
bpbd-view
  businessprocess name=GEN_PC_Purchase4
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_Purchase4.xml`
- accept: roles `admin` → flow 1,2,4,5,7,8,10,12,14

