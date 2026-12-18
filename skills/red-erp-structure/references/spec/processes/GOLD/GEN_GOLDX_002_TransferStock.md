# BP GEN_GOLDX_002_TransferStock

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_GOLDX_002_TransferStock.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_GOLDX_002_TransferStock [null]
  [1] สร้างใบโอนสินค้า | act=newFrom | src=TSO([INITIAL]) | scr=TSO/create | ejb=TransferstockFacade.create
  [3] ยืนยันใบโอนสินค้า | act=confirm | src=TSO(new),TSO(wait3) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockFacade.getWFDIReferenceList
  [4] สร้างเอกสารโอนออก | act=confirm | src=TSO(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockFacade.getWFDIReferenceList
  [5] สร้างเอกสารรับเข้า | act=confirm | src=TSO(active2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockFacade.getWFDIReferenceList
  [6] ยืนยันใบโอนสินค้า | act=confirm | src=TSO(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockFacade.getWFDIReferenceList
  [8] ยกเลิกใบโอนสินค้า | act=confirm | src=TSO(wait) | scr=/ | ejb=TransferstockFacade.getWFDIReferenceList
  [7] รับเข้าสำเร็จ | act=waitstate | src=TSO(active3) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### TRADEX_CreateGI_From_Transfer

```
action-handler-ejbs name=TRADEX_CreateGI_From_Transfer
  industry-sector ⇒ TRADEX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_17_11_Update_Transfer_Stocktype","TransferstockFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gi")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateTSO1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_10_CreateGI_From_Transfer","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gi") && red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_2 orderno=3 returnkey=createGI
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
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=createFlowGI
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateTSO1 condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gi") facade=TransferstockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_17_11_Update_Transfer_Stocktype[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=createGI condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gi") [AND] red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),([RT]returnactionmain[ERT].getProperty("MaterialItem"))) facade=GiFacade parameter=model#model#setpredefinemodel#F_19_10_CreateGI_From_Transfer[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=createFlowGI condition=[RTV]createGI[ERTV] != null [AND] [RT]createGI[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGI[ERT].getString("txType")$*$txNo#string#System#[RT]createGI[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_002_GI
```

- mapping [F_17_11_Update_Transfer_Stocktype](../../mappings/F_17_11_Update_Transfer_Stocktype.md) - จาก `-` → `Transferstock`
- mapping [F_19_10_CreateGI_From_Transfer](../../mappings/F_19_10_CreateGI_From_Transfer.md) - จาก `-` → `Gi`

### TRADEX_CreateGR_From_Transfer

```
action-handler-ejbs name=TRADEX_CreateGR_From_Transfer
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_19_11_CreateGR_From_Transfer","GrFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gr") && red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_1 orderno=2 returnkey=createGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_13_Update_GR_AfterCreate","GrFacade",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ false && $RETURN_EXEC.{"createGR"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=updateGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_MM_001_GR")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=createFlowGR
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createGR condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gr") [AND] red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),([RT]returnactionmain[ERT].getProperty("MaterialItem"))) facade=GrFacade parameter=model#model#setpredefinemodel#F_19_11_CreateGR_From_Transfer[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updateGR condition=false [AND] [RTV]createGR[ERTV] != null [AND] [RT]createGR[ERT].getProperty("txNo") != null facade=GrFacade parameter=oldTxNo#String#System#[RT]createGR[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_13_Update_GR_AfterCreate[RT]createGR[ERT]
  handler-ejb action=createDIPI actionname=createFlowGR condition=[RTV]createGR[ERTV] != null [AND] [RT]createGR[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGR[ERT].getString("txType")$*$txNo#string#System#[RT]createGR[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_001_GR
```

- mapping [F_19_11_CreateGR_From_Transfer](../../mappings/F_19_11_CreateGR_From_Transfer.md) - จาก `-` → `Gr`
- mapping [F_19_13_Update_GR_AfterCreate](../../mappings/F_19_13_Update_GR_AfterCreate.md) - จาก `-` → `Gr`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_GOLDX_002_TransferStock.xml`

```
bpbd-view
  businessprocess name=GEN_GOLDX_002_TransferStock
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_GOLDX_002_TransferStock.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,4,5,300007,300009,300008
- accept: roles `BS_by_system` → flow 3,4,5
- accept: roles `Super_SUPER_FLOW` → flow 6,8,300007,300009,300008

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_GOLDX_002_TransferStock.xml`
- accept: roles `Super_SUPER_FLOW` → flow 300007,300008,3,4,6

