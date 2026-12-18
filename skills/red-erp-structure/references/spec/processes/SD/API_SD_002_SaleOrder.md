# BP API_SD_002_SaleOrder

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_SD_002_SaleOrder.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== API_SD_002_SaleOrder [BTNC]
  [1] สร้างใบสั่งขายAPI | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
  [2] ใบสั่งขายAPI(autoทันที) | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
  [4] ยืนยันใบสั่งขาย | act=confirm | src=SO(active) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
  [5] สร้างใบรับสินค้าอัตโนมัติ | act=waitstate | src=SO(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] ยืนยันใบรับสินค้า (อัตโนมัติ) | act=confirm | src=IB(new2) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList
  [7] ยืนยันใบรับสินค้า | act=confirm | src=IB(new) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,GrFacade.create,WFControllerFacade.createPIImportDI,WFControllerFacade.createDIPI
  [8] สร้างใบส่งสินค้าอัตโนมัติ | act=waitstate | src=IB(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [9] ยืนยันใบส่งสินค้าอัตโนมัติ | act=confirm | src=OB(new2) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.createPIImportDI
  [10] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new1) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.createPIImportDI
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### BTNC_01_03_01_Create_IB

```
action-handler-ejbs name=BTNC_01_03_01_Create_IB
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_03_01_Create_IB_From_SO","InbounddeliveryFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateIB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("InbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("API_SD_002_SaleOrder")}
    and-condition
      condition ⇒ LIST($F.getModels("InbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty("status").equals("")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=ChangeState_IB
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=CreateIB facade=InbounddeliveryFacade parameter=model#model#setpredefinemodel#BTNC_01_03_01_Create_IB_From_SO[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeState_IB condition=LIST($F.getModels("InbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty("status").equals("")").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("InbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#API_SD_002_SaleOrder
```

- mapping [BTNC_01_03_01_Create_IB_From_SO](../../mappings/BTNC_01_03_01_Create_IB_From_SO.md) - จาก `-` → `Inbounddelivery`

### BTNC_01_03_02_Create_OB_From_SO

```
action-handler-ejbs name=BTNC_01_03_02_Create_OB_From_SO
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("SaleorderFacade",::RED:DATAFROM::.getProperty("flow_refdocno")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_03_03_Load_SO_From_IB","SaleorderFacade",$F.getModel("SaleorderFacade",::RED:DATAFROM::.getProperty("flow_refdocno")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txno FROM saleordersaleorder where txno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("flow_refdocno")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_03_02_Create_OB_From_SO","OutbounddeliveryFacade",$F.{"SaleorderFacade", $RETURN_EXEC.{"LoadSO"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadSO"} != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=create parameter-list=model_2 orderno=3 returnkey=CreateOB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"docList_3",LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+$F.{"SaleorderFacade", $RETURN_EXEC.{"LoadSO"}.getProperty("refTxNo")}.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_SD_002_Outbound")}
    and-condition
      condition ⇒ LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+$F.{"SaleorderFacade", $RETURN_EXEC.{"LoadSO"}.getProperty("refTxNo")}.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_3|docList_3|state_3|bpName_3 orderno=4 returnkey=ChangeState_OB
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadSO condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txno FROM saleordersaleorder where txno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("flow_refdocno")), "").size()>0 facade=SaleorderFacade parameter=oldTxNo#String#System#$F.getModel("SaleorderFacade",[RT]returnactionmain[ERT].getProperty("flow_refdocno")).getString("txNo")$*$model#model#setpredefinemodel#BTNC_01_03_03_Load_SO_From_IB[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=CreateOB condition=[RTV]LoadSO[ERTV] != null facade=OutbounddeliveryFacade parameter=model#model#setpredefinemodel#BTNC_01_03_02_Create_OB_From_SO[RT]LoadSO[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeState_OB condition=LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+[RT]LoadSO[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("OutbounddeliveryFacade","flow_refdocno="+[RT]LoadSO[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_SD_002_Outbound
```

- mapping [BTNC_01_03_03_Load_SO_From_IB](../../mappings/BTNC_01_03_03_Load_SO_From_IB.md) - จาก `-` → `Saleorder`
- mapping [BTNC_01_03_02_Create_OB_From_SO](../../mappings/BTNC_01_03_02_Create_OB_From_SO.md) - จาก `-` → `Outbounddelivery`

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

## มุมมองเอกสารใน BP (bpbdview)

`API_SD_002_SaleOrder.xml`

```
bpbd-view
  businessprocess name=API_SD_002_SaleOrder
```

`API_SD_002_SaleOrder_Deposit.xml`

```
bpbd-view
  businessprocess name=API_SD_002_SaleOrder_Deposit
```

`API_SD_002_SaleOrder_Deposit_dealer.xml`

```
bpbd-view
  businessprocess name=API_SD_002_SaleOrder_Deposit_dealer
```

`API_SD_002_SaleOrder_Deposit_dealer_NEW.xml`

```
bpbd-view
  businessprocess name=API_SD_002_SaleOrder_Deposit_dealer_NEW
```

`API_SD_002_SaleOrder_Deposit_NEW.xml`

```
bpbd-view
  businessprocess name=API_SD_002_SaleOrder_Deposit_NEW
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_SD_002_SaleOrder.xml`
- accept: roles `AUTOACTION_Auto_API_BTNC` → flow 1,4,7,10,300004,300008,3000012,3000013
- accept: roles `AUTOACTION_autoactionrole` → flow 2,6,9,300004,300008,3000012,3000013
- accept: roles `BS_by_system` → flow 2,6
- accept: roles `Super_API_SD_002_SaleOrder_A1` → flow 300004,300008,3000012,3000013,1
- accept: roles `Super_API_SD_002_SaleOrder_A10` → flow 300004,300008,3000012,3000013,10
- accept: roles `Super_API_SD_002_SaleOrder_A2` → flow 300004,300008,3000012,3000013,2
- accept: roles `Super_API_SD_002_SaleOrder_A4` → flow 300004,300008,3000012,3000013,4
- accept: roles `Super_API_SD_002_SaleOrder_A5` → flow 300004,300008,3000012,3000013,5
- accept: roles `Super_API_SD_002_SaleOrder_A6` → flow 300004,300008,3000012,3000013,6
- accept: roles `Super_API_SD_002_SaleOrder_A7` → flow 300004,300008,3000012,3000013,7
- accept: roles `Super_API_SD_002_SaleOrder_A8` → flow 300004,300008,3000012,3000013,8
- accept: roles `Super_API_SD_002_SaleOrder_A9` → flow 300004,300008,3000012,3000013,9
- accept: roles `Super_GEN_API_IB_A1` → flow 1,300004,300008,3000012,3000013
- accept: roles `Super_GEN_API_IB_A3` → flow 7,300004,300008,3000012,3000013
- accept: roles `Super_GEN_API_IB_A4` → flow 300004,300008,3000012,3000013
- accept: roles `Super_GEN_API_IB_A6` → flow 10,300004,300008,3000012,3000013
- accept: roles `Super_GEN_API_IB_A7` → flow 7,300004,300008,3000012,3000013
- accept: roles `Super_SUPER_FLOW` → flow 1,4,7,10,300004,300008,3000012,3000013,2,5,6,8,9

