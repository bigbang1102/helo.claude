# BP API_SD_003_OUB

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_SD_003_OUB.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== API_SD_003_OUB [BTNC]
  [1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=OutbounddeliveryFacade.create
  [2] ใบบันทึกรายการขาย API(autoทันที) | act=confirm | src=OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [4] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=OB(wait) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.createPIImportDI,RvFacade.create,WFControllerFacade.createDIPI
  [6] ใบเสร็จรับเงิน(อัตโนมัติ) | act=waitstate | src=OB(active) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_19_06_CreateGI_From_Outbound

```
action-handler-ejbs name=FT_19_06_CreateGI_From_Outbound
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_17_09_Update_Outbound_Stocktype_Stockstatus","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateOB1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_06_CreateGI_From_Outbound","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gi",((!red.plugin.core.CoreFunction.getMovementTypeTo(::RED:DATAFROM::.getString("txType"), "GI" , ::RED:DATAFROM::.getString("movementtypeCode")).equals("")?"":red.plugin.core.CoreFunction.getMovementTypeTo(::RED:DATAFROM::.getString("txType"), "GI" , ::RED:DATAFROM::.getString("movementtypeCode"))+",")+"GI-09")) && red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem"))) && ($VG.getProperty("MOVEMENTTYPE_OB_SKUITEM")==null || $VG.getString("MOVEMENTTYPE_OB_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") == -1 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_2 orderno=3 returnkey=createGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_19_06_CreateGI_From_Outbound_SKU","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gi",((!red.plugin.core.CoreFunction.getMovementTypeTo(::RED:DATAFROM::.getString("txType"), "GI" , ::RED:DATAFROM::.getString("movementtypeCode")).equals("")?"":red.plugin.core.CoreFunction.getMovementTypeTo(::RED:DATAFROM::.getString("txType"), "GI" , ::RED:DATAFROM::.getString("movementtypeCode"))+",")+"GI-09")) && red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem"))) && ($VG.getProperty("MOVEMENTTYPE_OB_SKUITEM")!=null && $VG.getString("MOVEMENTTYPE_OB_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") != -1 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_3 orderno=4 returnkey=createGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_Update_GI_AfterCreate","GiFacade",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=updateGI_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_MM_002_GI")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem"))) && ($VG.getProperty("MOVEMENTTYPE_OB_SKUITEM")==null || $VG.getString("MOVEMENTTYPE_OB_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") == -1 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=createFlowGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("TRADE_MM_001_GI")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem"))) && ($VG.getProperty("MOVEMENTTYPE_OB_SKUITEM")!=null && $VG.getString("MOVEMENTTYPE_OB_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") != -1 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=createFlowGI
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateOB1 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_17_09_Update_Outbound_Stocktype_Stockstatus[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=createGI condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gi",((!red.plugin.core.CoreFunction.getMovementTypeTo([RT]returnactionmain[ERT].getString("txType"), "GI" , [RT]returnactionmain[ERT].getString("movementtypeCode")).equals("")?"":red.plugin.core.CoreFunction.getMovementTypeTo([RT]returnactionmain[ERT].getString("txType"), "GI" , [RT]returnactionmain[ERT].getString("movementtypeCode"))+",")+"GI-09")) [AND] red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),([RT]returnactionmain[ERT].getProperty("MaterialItem"))) [AND] ($VG.getProperty("MOVEMENTTYPE_OB_SKUITEM")==null ||  $VG.getString("MOVEMENTTYPE_OB_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") == -1 )  facade=GiFacade parameter=model#model#setpredefinemodel#F_19_06_CreateGI_From_Outbound[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=createGI condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gi",((!red.plugin.core.CoreFunction.getMovementTypeTo([RT]returnactionmain[ERT].getString("txType"), "GI" , [RT]returnactionmain[ERT].getString("movementtypeCode")).equals("")?"":red.plugin.core.CoreFunction.getMovementTypeTo([RT]returnactionmain[ERT].getString("txType"), "GI" , [RT]returnactionmain[ERT].getString("movementtypeCode"))+",")+"GI-09")) [AND] red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),([RT]returnactionmain[ERT].getProperty("MaterialItem"))) [AND] ($VG.getProperty("MOVEMENTTYPE_OB_SKUITEM")!=null [AND]  $VG.getString("MOVEMENTTYPE_OB_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") != -1 )  facade=GiFacade parameter=model#model#setpredefinemodel#F_19_06_CreateGI_From_Outbound_SKU[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updateGI_AfterCreate condition=red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),([RT]returnactionmain[ERT].getProperty("MaterialItem"))) facade=GiFacade parameter=oldTxNo#String#System#[RT]createGI[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_12_Update_GI_AfterCreate[RT]createGI[ERT]
  handler-ejb action=createDIPI actionname=createFlowGI condition=red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),([RT]returnactionmain[ERT].getProperty("MaterialItem"))) [AND] ($VG.getProperty("MOVEMENTTYPE_OB_SKUITEM")==null ||  $VG.getString("MOVEMENTTYPE_OB_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") == -1 ) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGI[ERT].getString("txType")$*$txNo#string#System#[RT]createGI[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_002_GI
  handler-ejb action=createDIPI actionname=createFlowGI condition=red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),([RT]returnactionmain[ERT].getProperty("MaterialItem"))) [AND] ($VG.getProperty("MOVEMENTTYPE_OB_SKUITEM")!=null [AND]  $VG.getString("MOVEMENTTYPE_OB_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") != -1 ) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGI[ERT].getString("txType")$*$txNo#string#System#[RT]createGI[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#TRADE_MM_001_GI
```

- mapping [F_17_09_Update_Outbound_Stocktype_Stockstatus](../../mappings/F_17_09_Update_Outbound_Stocktype_Stockstatus.md) - จาก `-` → `Outbounddelivery`
- mapping [F_19_06_CreateGI_From_Outbound](../../mappings/F_19_06_CreateGI_From_Outbound.md) - จาก `-` → `Gi`
- mapping [F_19_06_CreateGI_From_Outbound_SKU](../../mappings/F_19_06_CreateGI_From_Outbound_SKU.md) - จาก `-` → `Gi`
- mapping [F_19_12_Update_GI_AfterCreate](../../mappings/F_19_12_Update_GI_AfterCreate.md) - จาก `-` → `Gi`

### BTNC_01_02_02_Create_AR3

```
action-handler-ejbs name=BTNC_01_02_02_Create_AR3
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_02_02_Create_AR3_From_OB","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (( QUERYDATA("select movementTypeCode from outbounddeliveryoutbounddelivery where txno ="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("flow_refdocno")),"").size()>0 ) && ( QUERYDATA("select movementTypeCode from outbounddeliveryoutbounddelivery where txno ="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("flow_refdocno")),"").get(0).getString("movementTypeCode").equals("OB-03") || QUERYDATA("select movementTypeCode from outbounddeliveryoutbounddelivery where txno ="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("flow_refdocno")),"").get(0).getString("movementTypeCode").equals("OB-09")) ) || ( ::RED:DATAFROM::.getProperty("flow_refdocno").equals("") && (::RED:DATAFROM::.getProperty("movementTypeCode").equals("OB-03") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("OB-09")) )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_AR3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_08_Update_AR_Reference_to_Material","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_AR3_MaterialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AR_03_detailordernoMaterial_to_Reference","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_referenceItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_005_AR3")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_AR3
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_AR3 condition=(( QUERYDATA("select movementTypeCode from outbounddeliveryoutbounddelivery where txno ="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("flow_refdocno")),"").size()>0 ) [AND] ( QUERYDATA("select movementTypeCode from outbounddeliveryoutbounddelivery where txno ="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("flow_refdocno")),"").get(0).getString("movementTypeCode").equals("OB-03") [OR] QUERYDATA("select movementTypeCode from outbounddeliveryoutbounddelivery where txno ="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("flow_refdocno")),"").get(0).getString("movementTypeCode").equals("OB-09")) ) [OR] ( [RT]returnactionmain[ERT].getProperty("flow_refdocno").equals("") [AND] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("OB-03")  ||  [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("OB-09")) ) facade=ArFacade parameter=model#model#setpredefinemodel#BTNC_01_02_02_Create_AR3_From_OB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_AR3_MaterialItem condition=[RTV]Create_AR3[ERTV] != null [AND] [RT]Create_AR3[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR3[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_32_01_08_Update_AR_Reference_to_Material[RT]Create_AR3[ERT]
  handler-ejb action=update actionname=Update_referenceItem condition=[RTV]Create_AR3[ERTV] != null [AND] [RT]Create_AR3[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR3[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_AR_03_detailordernoMaterial_to_Reference[RT]Create_AR3[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_AR3 condition=[RTV]Create_AR3[ERTV] != null [AND] [RT]Create_AR3[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_AR3[ERT].getString("txType")$*$txNo#string#System#[RT]Create_AR3[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR3
```

- mapping [BTNC_01_02_02_Create_AR3_From_OB](../../mappings/BTNC_01_02_02_Create_AR3_From_OB.md) - จาก `-` → `Ar`
- mapping [F_32_01_08_Update_AR_Reference_to_Material](../../mappings/F_32_01_08_Update_AR_Reference_to_Material.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_AR_03_detailordernoMaterial_to_Reference](../../mappings/GEN_FI_P_AR_03_detailordernoMaterial_to_Reference.md) - จาก `-` → `Ar`

## มุมมองเอกสารใน BP (bpbdview)

`API_SD_003_OUB.xml`

```
bpbd-view
  businessprocess name=API_SD_003_OUB
```

`API_SD_003_OUB_Deposit.xml`

```
bpbd-view
  businessprocess name=API_SD_003_OUB_Deposit
```

`API_SD_003_OUB_Deposit_dealer.xml`

```
bpbd-view
  businessprocess name=API_SD_003_OUB_Deposit_dealer
```

`API_SD_003_OUB_Deposit_dealer_NEW.xml`

```
bpbd-view
  businessprocess name=API_SD_003_OUB_Deposit_dealer_NEW
```

`API_SD_003_OUB_Deposit_NEW.xml`

```
bpbd-view
  businessprocess name=API_SD_003_OUB_Deposit_NEW
```

## ตัวกรอง worklist

`API_SD_003_OUB_Deposit_dealer.xml`

```
workflow-filter
  business-process name=API_SD_003_OUB_Deposit_dealer
    flows
      flow flow-id=6,6
      flow flow-id=1
        filter-attribute doc-id=2001
          filter-attribute-member businessdocument-from=OB data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel flow-destination=10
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
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=4
      flow flow-id=5
      flow flow-id=7
      flow flow-id=8
      flow flow-id=2,2,2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=OB data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel flow-destination=5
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
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=10
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_SD_003_OUB.xml`
- accept: roles `AUTOACTION_Auto_API_BTNC` → flow 1,300005,300006
- accept: roles `AUTOACTION_autoactionrole` → flow 2,4,300005,300006
- accept: roles `BS_by_system` → flow 2,4
- accept: roles `Super_API_SD_003_OUB_A1` → flow 300005,300006,1
- accept: roles `Super_API_SD_003_OUB_A2` → flow 300005,300006,2
- accept: roles `Super_API_SD_003_OUB_A4` → flow 300005,300006,4
- accept: roles `Super_API_SD_003_OUB_A6` → flow 300005,300006,6
- accept: roles `Super_SUPER_FLOW` → flow 1,300005,300006,6,4,2

