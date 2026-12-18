# BP GEN_SD_006

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_SD_006.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== GEN_SD_006 [General]
  [1] สร้างใบรับคืนสินค้า | act=newFrom | src=OB5([INITIAL]) | scr=OB5/create | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.create,OutbounddeliveryFacade.update
  [4] ใบรับคืนสินค้า(Auto) ทันที | act=confirm | src=OB5(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.Update_RefOrderKey_Serialnumber,OutbounddeliveryFacade.update
  [6] Auto ยืนยันคืนสินค้า | act=confirm | src=OB5(new2),OB5(active2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,OutbounddeliveryFacade.update,PluginControllerFacade.changeStateParentOB5
  [5] ยืนยันใบรับคืนสินค้า | act=confirm | src=OB5(new1),OB5(new1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,OutbounddeliveryFacade.update
  [7] ขอแก้ไขใบรับคืนสินค้า | act=confirm | src=OB5(new1) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [3] ดึงใบกำกับภาษีอ้างอิงใหม่ | act=confirm | src=OB5(new1) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [12] แก้ไขใบรับคืนสินค้า | act=update | src=OB5(new3) | scr=OB5/create | ejb=OutbounddeliveryFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
  [9] รับคืนสินค้าจากการขาย | act=waitstate | src=OB5(wait_gr) | scr=/ | ejb=WFControllerFacade.waitstate
  [10] รับคืนจากการฝากสินค้า | act=waitstate | src=OB5(active2CN) | scr=/ | ejb=WFControllerFacade.waitstate
  [11] รับคืนากการฝากสินค้าจ | act=waitstate | src=OB5(active2CN) | scr=/ | ejb=WFControllerFacade.waitstate
  [13] Auto ยืนยันคืนสินค้า2 | act=confirm | src=OB5(success_gr) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentOB5
  [14] Auto ยืนยันคืนสินค้าฝาก2 | act=confirm | src=OB5(unsuccess_gr) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_SD_M_ChangeState_TSR2toWait

```
action-handler-ejbs name=GEN_SD_M_ChangeState_TSR2toWait
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_1",new String("wait")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("TSR2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=TSR2_toWait
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=TSR2_toWait condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("TSR2") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")$*$state#string#Const#wait
```


### GEN_SD_UpdateSTX_unReserve_fromOB5_undo

```
action-handler-ejbs name=GEN_SD_UpdateSTX_unReserve_fromOB5_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",::RED:DATAFROM::.getString("txNo")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxinvoiceItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select a.txno from outbounddeliveryoutbounddelivery a,outbounddeliveryoutbounddeliveryreferencetaxinvoiceitem b where a.id=b.outbounddeliveryid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.check_reserve=1","").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=GEN_SD_UpdateSTX_unReserve_fromOB5_undo parameter-list=paramP_1 orderno=2 returnkey=unReserve_STX_fromOB5
```

stringlist:
```
handler-ejbs
  handler-ejb action=GEN_SD_UpdateSTX_unReserve_fromOB5_undo actionname=unReserve_STX_fromOB5 condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxinvoiceItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select a.txno from outbounddeliveryoutbounddelivery a,outbounddeliveryoutbounddeliveryreferencetaxinvoiceitem b where a.id=b.outbounddeliveryid and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+"  and b.check_reserve=1","").size()==0 facade=PluginControllerFacade parameter=paramP#String#System#[RT]returnactionmain[ERT].getString("txNo")#String#System#[RT]returnactionmain[ERT]
```


### GEN_FI_OB5_CHECK_AND_UPDATE_RESERVE

```
action-handler-ejbs name=GEN_FI_OB5_CHECK_AND_UPDATE_RESERVE
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ (red.plugin.core.FIFunction.GEN_SD_UpdateSTX_Reserve_fromOB5($F,::RED:DATAFROM::.getString("txNo")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=debugLog parameter-list=paramP_1 orderno=2 returnkey=changeToNew3
```

stringlist:
```
handler-ejbs
  handler-ejb action=debugLog actionname=changeToNew3 condition=(red.plugin.core.FIFunction.GEN_SD_UpdateSTX_Reserve_fromOB5($F,[RT]returnactionmain[ERT].getString("txNo"))) facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
```


### FT_19_07_CreateGR_From_Outbound

```
action-handler-ejbs name=FT_19_07_CreateGR_From_Outbound
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_17_09_Update_Outbound_Stocktype_Stockstatus","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gr")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateOB1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_07_CreateGR_From_Outbound","GrFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gr") && red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_2 orderno=3 returnkey=createGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_19_13_Update_GR_AfterCreate_OB5","GrFacade",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=updateGR_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_19_14_Update_Sum_GR_AfterCreate_OB5","GrFacade",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=update_sum_headerGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_MM_001_GR")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=createFlowGR
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateOB1 condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gr") facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_17_09_Update_Outbound_Stocktype_Stockstatus[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=createGR condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gr") [AND] red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),([RT]returnactionmain[ERT].getProperty("MaterialItem"))) facade=GrFacade parameter=model#model#setpredefinemodel#F_19_07_CreateGR_From_Outbound[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updateGR_AfterCreate condition=[RTV]createGR[ERTV] != null [AND] [RT]createGR[ERT].getProperty("txNo") != null facade=GrFacade parameter=oldTxNo#String#System#[RT]createGR[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_13_Update_GR_AfterCreate_OB5[RT]createGR[ERT]
  handler-ejb action=update actionname=update_sum_headerGR condition=[RTV]createGR[ERTV] != null [AND] [RT]createGR[ERT].getProperty("txNo") != null facade=GrFacade parameter=oldTxNo#String#System#[RT]createGR[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_14_Update_Sum_GR_AfterCreate_OB5[RT]createGR[ERT]
  handler-ejb action=createDIPI actionname=createFlowGR condition=[RTV]createGR[ERTV] != null [AND] [RT]createGR[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGR[ERT].getString("txType")$*$txNo#string#System#[RT]createGR[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_001_GR
```

- mapping [F_17_09_Update_Outbound_Stocktype_Stockstatus](../../mappings/F_17_09_Update_Outbound_Stocktype_Stockstatus.md) - จาก `-` → `Outbounddelivery`
- mapping [F_19_07_CreateGR_From_Outbound](../../mappings/F_19_07_CreateGR_From_Outbound.md) - จาก `-` → `Gr`
- mapping [F_19_13_Update_GR_AfterCreate_OB5](../../mappings/F_19_13_Update_GR_AfterCreate_OB5.md) - จาก `-` → `Gr`
- mapping [F_19_14_Update_Sum_GR_AfterCreate_OB5](../../mappings/F_19_14_Update_Sum_GR_AfterCreate_OB5.md) - จาก `-` → `Gr`

### GEN_FI_OB5_Update_UsedAmount_STX_undo

```
action-handler-ejbs name=GEN_FI_OB5_Update_UsedAmount_STX_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",::RED:DATAFROM::.getString("txNo")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxinvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=GEN_FI_OB5_Update_UsedAmount_STX_undo parameter-list=paramP_1 orderno=2 returnkey=update_STX_for_OB5_Reserve
```

stringlist:
```
handler-ejbs
  handler-ejb action=GEN_FI_OB5_Update_UsedAmount_STX_undo actionname=update_STX_for_OB5_Reserve condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxinvoiceItem").size()>0 facade=PluginControllerFacade parameter=paramP#String#System#[RT]returnactionmain[ERT].getString("txNo")#String#System#[RT]returnactionmain[ERT]
```


### FT_19_13_CreateTSO_From_Outbound

```
action-handler-ejbs name=FT_19_13_CreateTSO_From_Outbound
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_OB_Update_stockType","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=before OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_OB_Update_PricePerUnit","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=after_OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_19_14_CreateTSO_From_Outbound","TransferstockFacade",$F.{"OutbounddeliveryFacade", $RETURN_EXEC.{"before OB"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),((Models)::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockFacade action=create parameter-list=model_3 orderno=4 returnkey=createTSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"TransferstockFacade", $RETURN_EXEC.{"createTSO"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"TransferstockFacade", $RETURN_EXEC.{"createTSO"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_MM_006_TransferStock")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),((Models)::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=createFlowTSO
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=before OB facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_MM_OB_Update_stockType[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=after_OB condition=false facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_SD_OB_Update_PricePerUnit[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=createTSO condition=red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),((Models)[RT]returnactionmain[ERT].getProperty("MaterialItem"))) facade=TransferstockFacade parameter=model#model#setpredefinemodel#F_19_14_CreateTSO_From_Outbound[RT]before OB[ERT]
  handler-ejb action=createDIPI actionname=createFlowTSO condition=red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),((Models)[RT]returnactionmain[ERT].getProperty("MaterialItem"))) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createTSO[ERT].getString("txType")$*$txNo#string#System#[RT]createTSO[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_006_TransferStock
```

- mapping [GEN_MM_OB_Update_stockType](../../mappings/GEN_MM_OB_Update_stockType.md) - จาก `-` → `Outbounddelivery`
- mapping [GEN_SD_OB_Update_PricePerUnit](../../mappings/GEN_SD_OB_Update_PricePerUnit.md) - จาก `-` → `Outbounddelivery`
- mapping [F_19_14_CreateTSO_From_Outbound](../../mappings/F_19_14_CreateTSO_From_Outbound.md) - จาก `-` → `Transferstock`

### GEN_FI_OB5_Update_UsedAmount_STX

```
action-handler-ejbs name=GEN_FI_OB5_Update_UsedAmount_STX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxinvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=GEN_FI_OB5_Update_UsedAmount_STX parameter-list=paramP_1 orderno=2 returnkey=update_stx_for_Reserve
```

stringlist:
```
handler-ejbs
  handler-ejb action=GEN_FI_OB5_Update_UsedAmount_STX actionname=update_stx_for_Reserve condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxinvoiceItem").size()>0 facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
```


### GEN_SD_M_autoAR5_by_OB5

```
action-handler-ejbs name=GEN_SD_M_autoAR5_by_OB5
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_autoAR5_by_OB5","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("araptype").equals("ready")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=autoAR5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ArFacade", $RETURN_EXEC.{"autoAR5"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AR_03_detailordernoMaterial_to_Reference","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"autoAR5"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"autoAR5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR5"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=ar5_refdetailorderno
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ArFacade", $RETURN_EXEC.{"autoAR5"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat_AR","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"autoAR5"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"autoAR5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR5"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=adjustVat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ArFacade", $RETURN_EXEC.{"autoAR5"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ArFacade", $RETURN_EXEC.{"autoAR5"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_005_AR5")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR5"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=changeState_FLOW
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STATUS2_OB5_auto_AR5","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR5"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=OB5_status
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_6",LIST( $F.getModels( "OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_6",new String("active2P")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR5"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=OB5_active2P
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=autoAR5 condition=[RT]returnactionmain[ERT].getString("araptype").equals("ready") facade=ArFacade parameter=model#model#setpredefinemodel#GEN_SD_P_autoAR5_by_OB5[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=ar5_refdetailorderno condition=[RTV]autoAR5[ERTV] != null [AND] [RT]autoAR5[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]autoAR5[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_AR_03_detailordernoMaterial_to_Reference[RT]autoAR5[ERT]
  handler-ejb action=update actionname=adjustVat condition=[RTV]autoAR5[ERTV] != null [AND] [RT]autoAR5[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]autoAR5[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat_AR[RT]autoAR5[ERT]
  handler-ejb action=createDIPI actionname=changeState_FLOW condition=[RTV]autoAR5[ERTV] != null [AND] [RT]autoAR5[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]autoAR5[ERT].getString("txType")$*$txNo#string#System#[RT]autoAR5[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR5
  handler-ejb action=update actionname=OB5_status condition=[RTV]autoAR5[ERTV] != null [AND] [RT]autoAR5[ERT].getProperty("txNo") != null facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_STATUS2_OB5_auto_AR5[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=OB5_active2P condition=[RTV]autoAR5[ERTV] != null [AND] [RT]autoAR5[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "OutbounddeliveryFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active2P
```

- mapping [GEN_SD_P_autoAR5_by_OB5](../../mappings/GEN_SD_P_autoAR5_by_OB5.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_AR_03_detailordernoMaterial_to_Reference](../../mappings/GEN_FI_P_AR_03_detailordernoMaterial_to_Reference.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_Update_AdjustVat_AR](../../mappings/GEN_FI_P_Update_AdjustVat_AR.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_STATUS2_OB5_auto_AR5](../../mappings/GEN_FI_P_STATUS2_OB5_auto_AR5.md) - จาก `-` → `Outbounddelivery`

### F_11_02_01_Update_return_Outstanding_SO_UNDO

```
action-handler-ejbs name=F_11_02_01_Update_return_Outstanding_SO_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_11_02_So_Update_RevertReceive_unit_UNDO","SaleorderFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_returnSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=success
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_returnSO condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=SaleorderFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")$*$model#model#setpredefinemodel#F_11_02_So_Update_RevertReceive_unit_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
```

- mapping [F_11_02_So_Update_RevertReceive_unit_UNDO](../../mappings/F_11_02_So_Update_RevertReceive_unit_UNDO.md) - จาก `-` → `Saleorder`

### F_11_02_01_Update_return_Outstanding_SO

```
action-handler-ejbs name=F_11_02_01_Update_return_Outstanding_SO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_11_02_So_Update_RevertReceive_unit","SaleorderFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_reverse_Receive_Unit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_2",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) && ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_3",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && !($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) && ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_4",new String("successAR1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=successAR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_5",new String("active2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=active2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) && ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_6",new String("active2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=active2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && !($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) && ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_7",new String("successAR2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=successAR2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")}
      process ⇒ $P..{"state_8",new String("active4")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=active4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_9",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=success
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_reverse_Receive_Unit condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=SaleorderFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")$*$model#model#setpredefinemodel#F_11_02_So_Update_RevertReceive_unit[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) [AND] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=successAR1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] !($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) [AND] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAR1
  handler-ejb action=changeStateWFDIList actionname=active2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2
  handler-ejb action=changeStateWFDIList actionname=active2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) [AND]($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2
  handler-ejb action=changeStateWFDIList actionname=successAR2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] !($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) [AND] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successAR2
  handler-ejb action=changeStateWFDIList actionname=active4 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")$*$state#string#Const#active4
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
```

- mapping [F_11_02_So_Update_RevertReceive_unit](../../mappings/F_11_02_So_Update_RevertReceive_unit.md) - จาก `-` → `Saleorder`

### GEN_SD_006_GroupMaterial_forOB5

```
action-handler-ejbs name=GEN_SD_006_GroupMaterial_forOB5
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_006_getMaterialItem_byOB5","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("TSR2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=tsr2_materialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_006_groupMaterialItem_byOB5","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getString("flow_refdoctype").equals("TSR2"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=group_materialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_65_03_Update_Price_Outbound","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_price
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_65_04_Update_Price_per_unit_Outbound","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=update_price_poer_unit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_65_05_Update_discount_value_Outbound","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=update_disValue
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_65_06_Update_MaterialItem_Amount_Outbound","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=update_amount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("F_65_07_Update_Header_Amount_Outbound","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=update_header
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=tsr2_materialItem condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("TSR2") facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_SD_P_006_getMaterialItem_byOB5[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=group_materialItem condition=!([RT]returnactionmain[ERT].getString("flow_refdoctype").equals("TSR2")) facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_SD_P_006_groupMaterialItem_byOB5[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_price condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_65_03_Update_Price_Outbound[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_price_poer_unit condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_65_04_Update_Price_per_unit_Outbound[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_disValue condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_65_05_Update_discount_value_Outbound[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_amount condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_65_06_Update_MaterialItem_Amount_Outbound[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_header condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_65_07_Update_Header_Amount_Outbound[RT]returnactionmain[ERT]
```

- mapping [GEN_SD_P_006_getMaterialItem_byOB5](../../mappings/GEN_SD_P_006_getMaterialItem_byOB5.md) - จาก `-` → `Outbounddelivery`
- mapping [GEN_SD_P_006_groupMaterialItem_byOB5](../../mappings/GEN_SD_P_006_groupMaterialItem_byOB5.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_03_Update_Price_Outbound](../../mappings/F_65_03_Update_Price_Outbound.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_04_Update_Price_per_unit_Outbound](../../mappings/F_65_04_Update_Price_per_unit_Outbound.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_05_Update_discount_value_Outbound](../../mappings/F_65_05_Update_discount_value_Outbound.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_06_Update_MaterialItem_Amount_Outbound](../../mappings/F_65_06_Update_MaterialItem_Amount_Outbound.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_07_Update_Header_Amount_Outbound](../../mappings/F_65_07_Update_Header_Amount_Outbound.md) - จาก `-` → `Outbounddelivery`

### GEN_SD_006_Update_getCN_newSTX

```
action-handler-ejbs name=GEN_SD_006_Update_getCN_newSTX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_006_Update_getCN_newSTX","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=new_STX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_65_07_Update_Header_Amount_Outbound","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=sumToheader
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_65_08_Update_AdjustVat_OB","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=adjust_vat
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=new_STX facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_SD_006_Update_getCN_newSTX[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=sumToheader condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_65_07_Update_Header_Amount_Outbound[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=adjust_vat condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_65_08_Update_AdjustVat_OB[RT]returnactionmain[ERT]
```

- mapping [GEN_SD_006_Update_getCN_newSTX](../../mappings/GEN_SD_006_Update_getCN_newSTX.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_07_Update_Header_Amount_Outbound](../../mappings/F_65_07_Update_Header_Amount_Outbound.md) - จาก `-` → `Outbounddelivery`
- mapping [F_65_08_Update_AdjustVat_OB](../../mappings/F_65_08_Update_AdjustVat_OB.md) - จาก `-` → `Outbounddelivery`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_SD_006.xml`

```
bpbd-view
  businessprocess name=GEN_SD_006
```

## ตัวกรอง worklist

`GEN_SD_006.xml`

```
workflow-filter
  business-process name=GEN_SD_006
    flows
      flow flow-id=1
      flow flow-id=5
      flow flow-id=4
        filter-attribute doc-id=1004
          filter-attribute-member businessdocument-from=OB5 data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel flow-destination=5,7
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
              attribute search-field=v3
              attribute data-from=vat_businesspartnerName data-type=java.lang.String search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=6,6
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SD_006.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 4,6,13,14,300006,300007,3000010,3000016,3000017
- accept: roles `BS_by_system` → flow 4,6,13,14
- accept: roles `Super_GEN_SD_006_A1` → flow 1,300006,300007,3000010,3000016,3000017
- accept: roles `Super_GEN_SD_006_A12` → flow 300006,300007,3000010,3000016,3000017
- accept: roles `Super_GEN_SD_006_A3` → flow 3,300006,300007,3000010,3000016,3000017
- accept: roles `Super_GEN_SD_006_A5` → flow 5,300006,300007,3000010,3000016,3000017
- accept: roles `Super_GEN_SD_006_A7` → flow 7,12,300006,300007,3000010,3000016,3000017
- accept: roles `Super_SUPER_FLOW` → flow 1,5,7,3,12,300006,300007,3000010,3000016,3000017

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_SD_006.xml`
- accept: roles `Super_GEN_SD_006_A13_U` → flow 13,300006,300007,3000010,3000012,3000014,3000015,3000016,3000017
- accept: roles `Super_GEN_SD_006_A14_U` → flow 14,300006,300007,3000010,3000012,3000014,3000015,3000016,3000017
- accept: roles `Super_GEN_SD_006_A1_U` → flow 1,300006,300007,3000010,3000012,3000014,3000015,3000016,3000017
- accept: roles `Super_GEN_SD_006_A3_U` → flow 300006,300007,3000010,3000012,3000014,3000015,3000016,3000017
- accept: roles `Super_GEN_SD_006_A4_U` → flow 4,300006,300007,3000010,3000012,3000014,3000015,3000016,3000017
- accept: roles `Super_GEN_SD_006_A5_U` → flow 5,300006,300007,3000010,3000012,3000014,3000015,3000016,3000017
- accept: roles `Super_GEN_SD_006_A6_U` → flow 6,300006,300007,3000010,3000012,3000014,3000015,3000016,3000017
- accept: roles `Super_SUPER_FLOW` → flow 5,1,4,6,13,14,300006,300007,3000010,3000012,3000014,3000015,3000016,3000017

