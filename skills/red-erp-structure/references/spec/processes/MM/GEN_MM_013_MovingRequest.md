# BP GEN_MM_013_MovingRequest

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_013_MovingRequest.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_013_MovingRequest [General]
  [1] สร้างใบขอโอนย้ายสินค้า | act=newFrom | src=TSR2([INITIAL]) | scr=TSR2/create | ejb=TransferstockrequestFacade.create
  [2] เลือกการยืนยันใบขอโอนย้ายสินค้า | act=confirm | src=TSR2(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockrequestFacade.getWFDIReferenceList,TransferstockrequestFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
  [3] ยืนยันใบขอโอนย้ายสินค้าอัตโนมัติ | act=confirm | src=TSR2(active),TSR2(active) | scr=/ | ejb=TransferstockrequestFacade.getWFDIReferenceList
  [12] ยืนยันใบขอโอนย้ายสินค้า | act=confirm | src=TSR2(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockrequestFacade.getWFDIReferenceList,TransferstockrequestFacade.update
  [13] แก้ไขใบขอโอนย้ายสินค้า | act=update | src=TSR2(wait) | scr=TSR2/create | ejb=TransferstockrequestFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
  [5] ยืนยันการโอนสินค้า | act=confirm | src=TSR2(active1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockrequestFacade.getWFDIReferenceList
  [6] ยืนยันโอนออกสินค้าฝาก | act=confirm | src=TSR2(active2) | scr=/ | ejb=TransferstockrequestFacade.getWFDIReferenceList
  [7] ยืนยันส่งสินค้าฝาก | act=confirm | src=TSR2(active3) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockrequestFacade.getWFDIReferenceList
  [8] สร้างใบโอนสินค้าอัตโนมัติ | act=waitstate | src=TSR2(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [9] ตรวจสอบใบโอนสินค้าฝาก | act=confirm | src=TSR2(success1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,TransferstockrequestFacade.getWFDIReferenceList
  [10] โอนออกสินค้าฝาก | act=waitstate | src=TSR2(success1) | scr=/ | ejb=WFControllerFacade.waitstate
  [11] รับโอนสินค้าฝาก | act=waitstate | src=TSR2(success) | scr=/ | ejb=WFControllerFacade.waitstate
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

### FT_65_02_CreateOB_From_TSR

```
action-handler-ejbs name=FT_65_02_CreateOB_From_TSR
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_65_02_CreateOB_From_TSR","OutbounddeliveryFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=create parameter-list=model_1 orderno=2 returnkey=createOB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_65_03_Update_Price_Outbound","OutbounddeliveryFacade",LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_OB_Price
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_65_04_Update_Price_per_unit_Outbound","OutbounddeliveryFacade",LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_OB_Price_per_unit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_65_05_Update_discount_value_Outbound","OutbounddeliveryFacade",LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Update_OB_Discount_value
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_65_06_Update_MaterialItem_Amount_Outbound","OutbounddeliveryFacade",LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_OB_ITEM_Amount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_65_07_Update_Header_Amount_Outbound","OutbounddeliveryFacade",LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=Update_OB_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",((Model)QUERYDATA("select txno from outbounddeliveryoutbounddelivery a where flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and a.status<>"+red.kernel.dao.SQLTools.SQLString("cancel")+" order by id desc limit 1","").get(0)).getString("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("Load_Data_OB","OutbounddeliveryFacade",((Model)QUERYDATA("select txno from outbounddeliveryoutbounddelivery a where flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and a.status<>"+red.kernel.dao.SQLTools.SQLString("cancel")+" order by id desc limit 1","").get(0)).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ QUERYDATA("select txno from outbounddeliveryoutbounddelivery a where flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and a.status<>"+red.kernel.dao.SQLTools.SQLString("cancel")+" order by id desc limit 1","").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=loadOB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",$F.{"OutbounddeliveryFacade", $RETURN_EXEC.{"loadOB"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("F_65_08_Update_AdjustVat_OB","OutbounddeliveryFacade",$F.{"OutbounddeliveryFacade", $RETURN_EXEC.{"loadOB"}.getProperty("refTxNo")}.getString("txNo"),$F.{"OutbounddeliveryFacade", $RETURN_EXEC.{"loadOB"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $F.{"OutbounddeliveryFacade", $RETURN_EXEC.{"loadOB"}.getProperty("refTxNo")}.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=update_adjustVat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_9",$CURRENTUSERID}
      process ⇒ $P..{"docList_9",LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_9",new String("new")}
      process ⇒ $P..{"bpName_9",new String("GEN_SD_002_Outbound")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_9|docList_9|state_9|bpName_9 orderno=10 returnkey=RED_1568a70642191090
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createOB facade=OutbounddeliveryFacade parameter=model#model#setpredefinemodel#F_65_02_CreateOB_From_TSR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_OB_Price condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:txNo:key","true")$*$model#model#setpredefinemodel#F_65_03_Update_Price_Outbound[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_OB_Price_per_unit condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:txNo:key","true")$*$model#model#setpredefinemodel#F_65_04_Update_Price_per_unit_Outbound[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_OB_Discount_value condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:txNo:key","true")$*$model#model#setpredefinemodel#F_65_05_Update_discount_value_Outbound[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_OB_ITEM_Amount condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:txNo:key","true")$*$model#model#setpredefinemodel#F_65_06_Update_MaterialItem_Amount_Outbound[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_OB_AfterCreate condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:txNo:key","true")$*$model#model#setpredefinemodel#F_65_07_Update_Header_Amount_Outbound[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=loadOB condition= QUERYDATA("select txno from outbounddeliveryoutbounddelivery a where flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and a.status<>"+red.kernel.dao.SQLTools.SQLString("cancel")+" order by id desc limit 1","").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#((Model)QUERYDATA("select txno from outbounddeliveryoutbounddelivery a where flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and a.status<>"+red.kernel.dao.SQLTools.SQLString("cancel")+" order by id desc limit 1","").get(0)).getString("txNo")$*$model#model#setpredefinemodel#Load_Data_OB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_adjustVat condition=[RT]loadOB[ERT].getProperty("MaterialItem").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]loadOB[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_65_08_Update_AdjustVat_OB[RT]loadOB[ERT]
  handler-ejb action=createDIPIByDocList actionname=RED_1568a70642191090 condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_SD_002_Outbound
```

- mapping [F_65_02_CreateOB_From_TSR](../../mappings/F_65_02_CreateOB_From_TSR.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_03_Update_Price_Outbound](../../mappings/F_65_03_Update_Price_Outbound.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_04_Update_Price_per_unit_Outbound](../../mappings/F_65_04_Update_Price_per_unit_Outbound.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_05_Update_discount_value_Outbound](../../mappings/F_65_05_Update_discount_value_Outbound.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_06_Update_MaterialItem_Amount_Outbound](../../mappings/F_65_06_Update_MaterialItem_Amount_Outbound.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_07_Update_Header_Amount_Outbound](../../mappings/F_65_07_Update_Header_Amount_Outbound.md) - จาก `-` → `Outbounddelivery`
- mapping [Load_Data_OB](../../mappings/Load_Data_OB.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_08_Update_AdjustVat_OB](../../mappings/F_65_08_Update_AdjustVat_OB.md) - จาก `-` → `Outbounddelivery`

### FT_65_02_CreateOB5_From_TSR

```
action-handler-ejbs name=FT_65_02_CreateOB5_From_TSR
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_65_02_CreateOB5_From_TSR","OutbounddeliveryFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=create parameter-list=model_1 orderno=2 returnkey=createOB5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_30_01_Update_OB5_AfterCreate","OutbounddeliveryFacade",LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_OB5_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("UPDATE_OB5_FOR_TSR2","OutbounddeliveryFacade",LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=UPDATE_OB5_FOR_STX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_65_07_Update_Header_Amount_Outbound","OutbounddeliveryFacade",LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Update_OB5_HeaderAmount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_65_03_Update_Price_Outbound5","OutbounddeliveryFacade",LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_OB5_Tagprice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_65_08_Update_AdjustVat_OB","OutbounddeliveryFacade",LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=adjustVat_OB5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_7",$CURRENTUSERID}
      process ⇒ $P..{"docList_7",LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("new")}
      process ⇒ $P..{"bpName_7",new String("GEN_SD_006")}
    and-condition
      condition ⇒ LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_7|docList_7|state_7|bpName_7 orderno=8 returnkey=ChangeStateNewPI
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createOB5 facade=OutbounddeliveryFacade parameter=model#model#setpredefinemodel#F_65_02_CreateOB5_From_TSR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_OB5_AfterCreate condition=LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:txNo:key","true").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true")$*$model#model#setpredefinemodel#F_30_01_Update_OB5_AfterCreate[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=UPDATE_OB5_FOR_STX condition=LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:txNo:key","true").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true")$*$model#model#setpredefinemodel#UPDATE_OB5_FOR_TSR2[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_OB5_HeaderAmount condition=LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:txNo:key","true").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true")$*$model#model#setpredefinemodel#F_65_07_Update_Header_Amount_Outbound[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_OB5_Tagprice condition=LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:txNo:key","true").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true")$*$model#model#setpredefinemodel#F_65_03_Update_Price_Outbound5[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=adjustVat_OB5 condition=LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:txNo:key","true").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txNo:txNo:key","true")$*$model#model#setpredefinemodel#F_65_08_Update_AdjustVat_OB[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateNewPI condition=LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:txNo:key","true").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("OutbounddeliveryFacade","@SW@ (flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" AND status="+red.kernel.dao.SQLTools.SQLString("")+") @EW@"),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_SD_006
```

- mapping [F_65_02_CreateOB5_From_TSR](../../mappings/F_65_02_CreateOB5_From_TSR.md) - จาก `-` → `Outbounddelivery`
- mapping [F_30_01_Update_OB5_AfterCreate](../../mappings/F_30_01_Update_OB5_AfterCreate.md) - จาก `-` → `Outbounddelivery`
- mapping [UPDATE_OB5_FOR_TSR2](../../mappings/UPDATE_OB5_FOR_TSR2.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_07_Update_Header_Amount_Outbound](../../mappings/F_65_07_Update_Header_Amount_Outbound.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_03_Update_Price_Outbound5](../../mappings/F_65_03_Update_Price_Outbound5.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_08_Update_AdjustVat_OB](../../mappings/F_65_08_Update_AdjustVat_OB.md) - จาก `-` → `Outbounddelivery`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_013_MovingRequest.xml`

```
bpbd-view
  businessprocess name=GEN_MM_013_MovingRequest
```

## ตัวกรอง worklist

`GEN_MM_013_MovingRequest.xml`

```
workflow-filter
  business-process name=GEN_MM_013_MovingRequest
    flows
      flow flow-id=3,3
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=TSR2 data-type=red.inf.transferstockrequest.transferstockrequest.TransferstockrequestModel flow-destination=12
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
      flow flow-id=1
      flow flow-id=7
      flow flow-id=6
      flow flow-id=5
      flow flow-id=12
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_013_MovingRequest.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,3,5,6,7,9,300008,3000010,3000013,3000014,3000015,3000016,3000017,3000018,3000019
- accept: roles `BS_by_system` → flow 2,3,5,6,7,9
- accept: roles `Super_GEN_MM_005_A1` → flow 12,13,300008,3000010,3000013,3000014,3000015,3000016,3000017,3000018,3000019
- accept: roles `Super_GEN_MM_013_MovingRequest_A1` → flow 1,13,300008,3000010,3000013,3000014,3000015,3000016,3000017,3000018,3000019
- accept: roles `Super_GEN_MM_013_MovingRequest_A12` → flow 12,300008,3000010,3000013,3000014,3000015,3000016,3000017,3000018,3000019
- accept: roles `Super_GEN_MM_013_MovingRequest_A13` → flow 13,300008,3000010,3000013,3000014,3000015,3000016,3000017,3000018,3000019
- accept: roles `Super_SUPER_FLOW` → flow 1,13,12,300008,3000010,3000013,3000014,3000015,3000016,3000017,3000018,3000019

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MM_013_MovingRequest.xml`
- accept: roles `Super_GEN_MM_013_MovingRequest_A12_U` → flow 300008,3000010,3000013,3000014,3000015,3000016,3000017,3000018,3000019,12
- accept: roles `Super_GEN_MM_013_MovingRequest_A2_U` → flow 300008,3000010,3000013,3000014,3000015,3000016,3000017,3000018,3000019,2
- accept: roles `Super_GEN_MM_013_MovingRequest_A5_U` → flow 300008,3000010,3000013,3000014,3000015,3000016,3000017,3000018,3000019,5
- accept: roles `Super_GEN_MM_013_MovingRequest_A7_U` → flow 300008,3000010,3000013,3000014,3000015,3000016,3000017,3000018,3000019,7
- accept: roles `Super_GEN_MM_013_MovingRequest_A9_U` → flow 300008,3000010,3000013,3000014,3000015,3000016,3000017,3000018,3000019,9
- accept: roles `Super_SUPER_FLOW` → flow 300008,3000010,3000013,3000014,3000015,3000016,3000017,3000018,3000019,9,7,5,12,2,1
- accept: roles `Super_Super_GEN_MM_013_MovingRequest_A1_U` → flow 300008,3000010,3000013,3000014,3000015,3000016,3000017,3000018,3000019,1

