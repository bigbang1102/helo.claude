# BP GEN_MM_005_TransferStockRequest

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_005_TransferStockRequest.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_005_TransferStockRequest [General]
  [1] สร้างใบขอโอนย้ายสินค้า | act=newFrom | src=TSR([INITIAL]) | scr=TSR/create | ejb=TransferstockrequestFacade.create
  [5] เลือกการยืนยันใบขอโอนย้ายสินค้า | act=confirm | src=TSR(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockrequestFacade.getWFDIReferenceList
  [7] ยืนยันใบขอโอนย้ายสินค้าอัตโนมัติ | act=confirm | src=TSR(active),TSR(active) | scr=/ | ejb=TransferstockrequestFacade.getWFDIReferenceList
  [6] ยืนยันใบขอโอนย้ายสินค้า | act=confirm | src=TSR(wait) | scr=/ | ejb=TransferstockrequestFacade.getWFDIReferenceList
  [8] ยืนยันการโอนสินค้า | act=confirm | src=TSR(active1) | scr=/ | ejb=TransferstockrequestFacade.getWFDIReferenceList
  [9] สร้างใบโอนสินค้าอัตโนมัติ | act=waitstate | src=TSR(success) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_MM_TSR_AfterCreate

```
action-handler-ejbs name=GEN_MM_TSR_AfterCreate
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_TSR_AfterCreate","TransferstockrequestFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockrequestFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=afterCreate
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=afterCreate facade=TransferstockrequestFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_MM_TSR_AfterCreate[RT]returnactionmain[ERT]
```

- mapping [GEN_MM_TSR_AfterCreate](../../mappings/GEN_MM_TSR_AfterCreate.md) - จาก `-` → `Transferstockrequest`

### FT_65_01_CreateTSO_From_TSR

```
action-handler-ejbs name=FT_65_01_CreateTSO_From_TSR
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_65_01_CreateTSO_From_TSR","TransferstockFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockFacade action=create parameter-list=model_1 orderno=2 returnkey=createTSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"TransferstockFacade", $RETURN_EXEC.{"createTSO"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_15_UpdateTSO_AfterCreate","TransferstockFacade",$F.{"TransferstockFacade", $RETURN_EXEC.{"createTSO"}.getProperty("refTxNo")}.getString("txNo"),$F.{"TransferstockFacade", $RETURN_EXEC.{"createTSO"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createTSO"} != null && $F.{"TransferstockFacade", $RETURN_EXEC.{"createTSO"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=updateTSO_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("Update_TSR_By_TSO_transfered_quantity","TransferstockrequestFacade",::RED:DATAFROM::.getString("txNo"),$F.{"TransferstockFacade", $RETURN_EXEC.{"updateTSO_AfterCreate"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockrequestFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=UpdateTSR_qty
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"TransferstockFacade", $RETURN_EXEC.{"createTSO"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"TransferstockFacade", $RETURN_EXEC.{"createTSO"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_MM_006_TransferStock")}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("movementtypeCode").equals("TSR-11") && $RETURN_EXEC.{"createTSO"} != null && $F.{"TransferstockFacade", $RETURN_EXEC.{"createTSO"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_TSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"TransferstockFacade", $RETURN_EXEC.{"createTSO"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"TransferstockFacade", $RETURN_EXEC.{"createTSO"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_MM_006_TransferStock_SKU")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("TSR-11") && $RETURN_EXEC.{"createTSO"} != null && $F.{"TransferstockFacade", $RETURN_EXEC.{"createTSO"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=TSR_SKU
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createTSO facade=TransferstockFacade parameter=model#model#setpredefinemodel#F_65_01_CreateTSO_From_TSR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updateTSO_AfterCreate condition=[RTV]createTSO[ERTV] != null [AND] [RT]createTSO[ERT].getProperty("txNo") != null facade=TransferstockFacade parameter=oldTxNo#String#System#[RT]createTSO[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_15_UpdateTSO_AfterCreate[RT]createTSO[ERT]
  handler-ejb action=update actionname=UpdateTSR_qty facade=TransferstockrequestFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#Update_TSR_By_TSO_transfered_quantity[RT]updateTSO_AfterCreate[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_TSO condition=![RT]returnactionmain[ERT].getString("movementtypeCode").equals("TSR-11") [AND] [RTV]createTSO[ERTV] != null [AND] [RT]createTSO[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createTSO[ERT].getString("txType")$*$txNo#string#System#[RT]createTSO[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_006_TransferStock
  handler-ejb action=createDIPI actionname=TSR_SKU condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("TSR-11") [AND] [RTV]createTSO[ERTV] != null [AND] [RT]createTSO[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createTSO[ERT].getString("txType")$*$txNo#string#System#[RT]createTSO[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_006_TransferStock_SKU
```

- mapping [F_65_01_CreateTSO_From_TSR](../../mappings/F_65_01_CreateTSO_From_TSR.md) - จาก `-` → `Transferstock`
- mapping [F_19_15_UpdateTSO_AfterCreate](../../mappings/F_19_15_UpdateTSO_AfterCreate.md) - จาก `-` → `Transferstock`
- mapping [Update_TSR_By_TSO_transfered_quantity](../../mappings/Update_TSR_By_TSO_transfered_quantity.md) - จาก `-` → `Transferstockrequest`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_005_TransferStockRequest.xml`

```
bpbd-view
  businessprocess name=GEN_MM_005_TransferStockRequest
```

## ตัวกรอง worklist

`GEN_MM_005_TransferStockRequest.xml`

```
workflow-filter
  business-process name=GEN_MM_005_TransferStockRequest
    flows
      flow flow-id=2
      flow flow-id=1
        filter-attribute doc-id=1001
          filter-attribute-member businessdocument-from=TSR data-type=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestModel flow-destination=2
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
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_005_TransferStockRequest.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 7,8,5,300006,300008
- accept: roles `GEN_MM_005_TransferStockRequest_A1` → flow 1,300006,300008
- accept: roles `Super_GEN_MM_005_TransferstockRequest_A6` → flow 6,300006,300008
- accept: roles `Super_SUPER_FLOW` → flow 1,6,300006,300008
- accept: roles `BS_by_system` → flow 5,7,8

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MM_005_TransferStockRequest.xml`
- accept: roles `GEN_MM_005_TransferStockRequest_A1_U` → flow 1,300006,300008
- accept: roles `Super_SUPER_FLOW` → flow 1,300006,300008

