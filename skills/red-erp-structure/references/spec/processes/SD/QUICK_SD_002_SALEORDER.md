# BP QUICK_SD_002_SALEORDER

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/QUICK_SD_002_SALEORDER.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== QUICK_SD_002_SALEORDER [null]
  [1] สร้างใบสั่งขาย | act=newFrom | src=QSO([INITIAL]),QQT(new1)@QUICK_SD_001_QUOTATION_NEW,QQT(active)@QUICK_SD_001_QUOTATION_NEW,QQT(new1_patial)@QUICK_SD_001_QUOTATION_NEW,QQT(active_patial)@QUICK_SD_001_QUOTATION_NEW | scr=QSO/create | ejb=SaleorderFacade.create
  [3] auto action | act=confirm | src=QSO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
  [4] บันทึกการแก้ไข | act=update | src=QSO(new1),QSO(new1) | scr=QSO/create | ejb=SaleorderFacade.update
  [5] ปิดใบสั่งขาย | act=confirm | src=QSO(new1) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
  [15] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QSO(new1) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
  [16] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QSO(new1) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
  [6] ส่งอนุมัติ | act=waitstate | src=QSO(new1) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] อนุมัติใบสั่งซื้อ | act=confirm | src=QSO(wait) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
  [8] ไม่อนุมัติใบสั่งซื้อ | act=confirm | src=QSO(wait) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
  [9] ส่งคืนแก้ไข | act=confirm | src=QSO(wait) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
  [10] ปิดใบสั่งซื้อ | act=confirm | src=QSO(active) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
  [11] New Patial | act=waitstate | src=QSO(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [13] Approve Patial | act=waitstate | src=QSO(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [12] ปิดใบสั่งซื้อ | act=confirm | src=QSO(new1_patial) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
  [14] ปิดใบสั่งซื้อ | act=confirm | src=QSO(active_patial) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### QSO_M_002_UpdateQT

```
action-handler-ejbs name=QSO_M_002_UpdateQT
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"QQT\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("QSO_P_002_UpdateOutstandingQT","QuotationquickFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"QQT\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QQT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=QuotationquickFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_Outstanding_QT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QQT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=CHANGE_STATE_QT_success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && ($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1\"))")}
      process ⇒ $P..{"state_3",new String("new1_patial")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QQT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=CHANGE_STATE_QT_new1_patial
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && ($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\"))")}
      process ⇒ $P..{"state_4",new String("active_patial")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QQT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=CHANGE_STATE_QT_active_patial
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_Outstanding_QT condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QQT") facade=QuotationquickFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"QQT\")")$*$model#model#setpredefinemodel#QSO_P_002_UpdateOutstandingQT[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_QT_success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QQT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_QT_new1_patial condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QQT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] ($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1\"))")$*$state#string#Const#new1_patial
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_QT_active_patial condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QQT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] ($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\"))")$*$state#string#Const#active_patial
```

- mapping [QSO_P_002_UpdateOutstandingQT](../../mappings/QSO_P_002_UpdateOutstandingQT.md) - จาก `-` → `Quotationquick`

### QSO_M_003_setTolerance

```
action-handler-ejbs name=QSO_M_003_setTolerance
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("QSO_P_003_setTolerance","SaleorderFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("QSO-01")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=setTolerance
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=setTolerance condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("QSO-01") facade=SaleorderFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#QSO_P_003_setTolerance[RT]returnactionmain[ERT]
```

- mapping [QSO_P_003_setTolerance](../../mappings/QSO_P_003_setTolerance.md) - จาก `-` → `Saleorder`

### QSO_M_004_isSettlement

```
action-handler-ejbs name=QSO_M_004_isSettlement
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_UPDATE_SO_Settlement","SaleorderFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=is_settlement
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=is_settlement facade=SaleorderFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_SD_UPDATE_SO_Settlement[RT]returnactionmain[ERT]
```

- mapping [GEN_SD_UPDATE_SO_Settlement](../../mappings/GEN_SD_UPDATE_SO_Settlement.md) - จาก `-` → `Saleorder`

### QSO_M_005_deliveryStatus

```
action-handler-ejbs name=QSO_M_005_deliveryStatus
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_UPDATE_SO_DeliveryStatus","SaleorderFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=delivery_status
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=delivery_status facade=SaleorderFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_SD_UPDATE_SO_DeliveryStatus[RT]returnactionmain[ERT]
```

- mapping [GEN_SD_UPDATE_SO_DeliveryStatus](../../mappings/GEN_SD_UPDATE_SO_DeliveryStatus.md) - จาก `-` → `Saleorder`

### QSO_M_006_revertQT

```
action-handler-ejbs name=QSO_M_006_revertQT
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"QQT\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("QSO_P_004_revertOutstandingQT","QuotationquickFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"QQT\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QQT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=QuotationquickFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Revert_Outstanding_QT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"used_amount\")==0 && ($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1\") || $F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1_patial\") || $F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\"))")}
      process ⇒ $P..{"state_2",new String("new1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QQT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=CHANGE_STATE_QT_new1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"used_amount\")!=0 && ($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1\") || $F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1_patial\") || $F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\"))")}
      process ⇒ $P..{"state_3",new String("new1_patial")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QQT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=CHANGE_STATE_QT_new1_patial
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"used_amount\")==0 && ($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") || $F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active_patial\"))")}
      process ⇒ $P..{"state_4",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QQT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=CHANGE_STATE_QT_active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"used_amount\")!=0 && ($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") || $F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active_patial\"))")}
      process ⇒ $P..{"state_5",new String("active_patial")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QQT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=CHANGE_STATE_QT_active_patial
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Revert_Outstanding_QT condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QQT") facade=QuotationquickFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"QQT\")")$*$model#model#setpredefinemodel#QSO_P_004_revertOutstandingQT[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_QT_new1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QQT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"used_amount\")==0 [AND] ($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1\") [OR] $F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1_patial\") [OR] $F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\"))")$*$state#string#Const#new1
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_QT_new1_patial condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QQT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"used_amount\")!=0 [AND] ($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1\") [OR] $F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"new1_patial\") [OR] $F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\"))")$*$state#string#Const#new1_patial
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_QT_active condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QQT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"used_amount\")==0 [AND] ($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") [OR] $F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active_patial\"))")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_QT_active_patial condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QQT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"used_amount\")!=0 [AND] ($F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") [OR] $F.{\"QuotationquickFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active_patial\"))")$*$state#string#Const#active_patial
```

- mapping [QSO_P_004_revertOutstandingQT](../../mappings/QSO_P_004_revertOutstandingQT.md) - จาก `-` → `Quotationquick`

### QSO_M_007_changeStateToCancel

```
action-handler-ejbs name=QSO_M_007_changeStateToCancel
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST( $F.getModels( "SaleorderFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeSOToCancel
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=ChangeSOToCancel facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "SaleorderFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
```


### QUICK_M_002_UpadateToApproveState

```
action-handler-ejbs name=QUICK_M_002_UpadateToApproveState
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("wait")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("user_define_status").equals("y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_1|state_1 orderno=2 returnkey=toApproveState
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=toApproveState condition=[RT]returnactionmain[ERT].getString("user_define_status").equals("y") facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT],"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#wait
```


### QUICK_M_001_UpdateAfterEditApprove

```
action-handler-ejbs name=QUICK_M_001_UpdateAfterEditApprove
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ (red.plugin.core.sd.ActionList.changeStateToEditAfterSendApprove($F,$P.getProperty("model").getString("txNo"),$P.getProperty("model").getString("txType")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=debugLog parameter-list=paramP_1 orderno=2 returnkey=RED_178669528676826
```

stringlist:
```
handler-ejbs
  handler-ejb action=debugLog actionname=RED_178669528676826 condition=(red.plugin.core.sd.ActionList.changeStateToEditAfterSendApprove($F,$P.getProperty("model").getString("txNo"),$P.getProperty("model").getString("txType"))) facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
```


## มุมมองเอกสารใน BP (bpbdview)

`QUICK_SD_002_SALEORDER.xml`

```
bpbd-view
  businessprocess name=QUICK_SD_002_SALEORDER
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `QUICK_SD_002_SALEORDER.xml`
- accept: roles `Super_SUPER_FLOW` → flow 300005,300008,3000011,3000016,3000017,1,3,9,5,6,10,7,11,13

