# BP GEN_GGW_SellStock

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_GGW_SellStock.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_GGW_SellStock [null]
  [1] สร้างเอกสาร Sell Stock | act=newFrom | src=GTS([INITIAL]) | scr=GTS/create | ejb=GgwsellstockFacade.create
  [3] ยืนยันเอกสาร Sell Stock | act=confirm | src=GTS(new) | scr=/ | ejb=GgwsellstockFacade.getWFDIReferenceList
  [4] สร้างเอกสาร GI (AVA) | act=confirm | src=GTS(wait) | scr=/ | ejb=GgwsellstockFacade.getWFDIReferenceList
  [7] สร้างเอกสาร OB (GOLDPAID) | act=confirm | src=GTS(active),GTS(active) | scr=/ | ejb=GgwsellstockFacade.getWFDIReferenceList
  [5] ยืนยันเอกสาร Sell Stock | act=confirm | src=GTS(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,GgwsellstockFacade.getWFDIReferenceList
  [6] รอยืนยันเอกสาร GI (AVA) | act=waitstate | src=GTS(wait_gi) | scr=/ | ejb=WFControllerFacade.waitstate
  [9] สร้างเอกสาร IB (GOLDPAID) | act=confirm | src=GTS(active1),GTS(active1) | scr=/ | ejb=GgwsellstockFacade.getWFDIReferenceList
  [8] รอยืนยันเอกสาร OB (PAID) | act=waitstate | src=GTS(wait_OB) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_GGW_SellStock_M_001_updateAP1

```
action-handler-ejbs name=GEN_GGW_SellStock_M_001_updateAP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_SellStock_P_001_updateAP1","GgwsellstockFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && !::RED:DATAFROM::.getString("po_txno").equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwsellstockFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_AP1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_AP1 condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ![RT]returnactionmain[ERT].getString("po_txno").equals("") facade=GgwsellstockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_SellStock_P_001_updateAP1[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_SellStock_P_001_updateAP1](../../mappings/GEN_GGW_SellStock_P_001_updateAP1.md) - จาก `-` → `Ggwsellstock`

### GEN_GGW_SellStock_M_002_createGIAVA

```
action-handler-ejbs name=GEN_GGW_SellStock_M_002_createGIAVA
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_SellStock_P_002_createGIAVA","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("goldava_qty")>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_1 orderno=2 returnkey=createGIAVA
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GiFacade", $RETURN_EXEC.{"createGIAVA"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_SellStock_P_002_createGIAVA_afterCreate","GiFacade",$F.{"GiFacade", $RETURN_EXEC.{"createGIAVA"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GiFacade", $RETURN_EXEC.{"createGIAVA"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGIAVA"} != null && $F.{"GiFacade", $RETURN_EXEC.{"createGIAVA"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GiFacade", $RETURN_EXEC.{"createGIAVA"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GiFacade", $RETURN_EXEC.{"createGIAVA"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_MM_002_GI")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGIAVA"} != null && $F.{"GiFacade", $RETURN_EXEC.{"createGIAVA"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=changeTpFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createGIAVA condition=[RT]returnactionmain[ERT].getDouble("goldava_qty")>0 facade=GiFacade parameter=model#model#setpredefinemodel#GEN_GGW_SellStock_P_002_createGIAVA[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=afterCreate condition=[RTV]createGIAVA[ERTV] != null [AND] [RT]createGIAVA[ERT].getProperty("txNo") != null facade=GiFacade parameter=oldTxNo#String#System#[RT]createGIAVA[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_SellStock_P_002_createGIAVA_afterCreate[RT]createGIAVA[ERT]
  handler-ejb action=createDIPI actionname=changeTpFlow condition=[RTV]createGIAVA[ERTV] != null [AND] [RT]createGIAVA[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGIAVA[ERT].getString("txType")$*$txNo#string#System#[RT]createGIAVA[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_002_GI
```

- mapping [GEN_GGW_SellStock_P_002_createGIAVA](../../mappings/GEN_GGW_SellStock_P_002_createGIAVA.md) - จาก `-` → `Gi`
- mapping [GEN_GGW_SellStock_P_002_createGIAVA_afterCreate](../../mappings/GEN_GGW_SellStock_P_002_createGIAVA_afterCreate.md) - จาก `-` → `Gi`

### GEN_GGW_SellStock_M_003_createOBGoldpaid

```
action-handler-ejbs name=GEN_GGW_SellStock_M_003_createOBGoldpaid
  industry-sector ⇒ TRADEX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_SellStock_P_003_createOBGoldpaid","OutbounddeliveryFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GoldpaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=create parameter-list=model_1 orderno=2 returnkey=createOB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("OutbounddeliveryFacade","parent_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_SD_002_Outbound")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GoldpaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=OB_toFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createOB condition=[RT]returnactionmain[ERT].getProperty("GoldpaidItem").size()>0 facade=OutbounddeliveryFacade parameter=model#model#setpredefinemodel#GEN_GGW_SellStock_P_003_createOBGoldpaid[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=OB_toFlow condition=[RT]returnactionmain[ERT].getProperty("GoldpaidItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("OutbounddeliveryFacade","parent_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_SD_002_Outbound
```

- mapping [GEN_GGW_SellStock_P_003_createOBGoldpaid](../../mappings/GEN_GGW_SellStock_P_003_createOBGoldpaid.md) - จาก `-` → `Outbounddelivery`

### GEN_GGW_SellStock_M_004_createIBGoldpaid

```
action-handler-ejbs name=GEN_GGW_SellStock_M_004_createIBGoldpaid
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_SellStock_P_004_createIBGoldpaid","InbounddeliveryFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && !::RED:DATAFROM::.getString("po_txno").equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=create parameter-list=model_1 orderno=2 returnkey=createIB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("InbounddeliveryFacade","parent_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_PC_005")}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && !::RED:DATAFROM::.getString("po_txno").equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=IB_toFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createIB condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ![RT]returnactionmain[ERT].getString("po_txno").equals("") facade=InbounddeliveryFacade parameter=model#model#setpredefinemodel#GEN_GGW_SellStock_P_004_createIBGoldpaid[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=IB_toFlow condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ![RT]returnactionmain[ERT].getString("po_txno").equals("") facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("InbounddeliveryFacade","parent_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_PC_005
```

- mapping [GEN_GGW_SellStock_P_004_createIBGoldpaid](../../mappings/GEN_GGW_SellStock_P_004_createIBGoldpaid.md) - จาก `-` → `Inbounddelivery`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_GGW_SellStock.xml`

```
bpbd-view
  businessprocess name=GEN_GGW_SellStock
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_GGW_SellStock.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,4,7,9,300006,300007,3000010,3000012
- accept: roles `BS_by_system` → flow 3,4,7,9
- accept: roles `Super_SUPER_FLOW` → flow 5,300006,300007,3000010,3000012

