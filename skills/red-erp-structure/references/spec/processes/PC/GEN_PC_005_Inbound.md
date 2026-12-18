# BP GEN_PC_005_Inbound

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_PC_005_Inbound.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== GEN_PC_005_Inbound [null]
  [1] สร้างใบรับสินค้า | act=newFrom | src=IB([INITIAL]),PO(active1)@GEN_PC_003,PO(active2)@GEN_PC_003,PO(active4)@GEN_PC_003,PO(successAP1)@GEN_PC_003,PO(successAP2)@GEN_PC_003 | scr=IB/create | ejb=InbounddeliveryFacade.create,InbounddeliveryFacade.update
  [2] ใบรับสินค้า (Auto ทันที) | act=confirm | src=IB(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
  [4] ยืนยันใบรับสินค้า | act=confirm | src=IB(new1) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,ApproveFacade.create,WFControllerFacade.changeStateWFDIList
  [5] แก้ไขใบรับสินค้า | act=update | src=IB(new1) | scr=IB/create | ejb=InbounddeliveryFacade.update
  [6] ยืนยันใบรับสินค้า | act=confirm | src=IB(new2) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
  [9] อนุมัติใบรับสินค้าที่ติด Tolerance | act=approve | src=IB(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
  [7] Auto ยืนยันใบรับสินค้า | act=confirm | src=IB(active) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList
  [10] ยืนยันใบรับสินค้าที่ผ่านการอนุมัติ Tolerance | act=confirm | src=IB(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
  [8] รับสินค้าจากการขาย | act=waitstate | src=IB(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [11] ส่งคืนสินค้าจากการขาย | act=waitstate | src=IB(active1CN) | scr=/ | ejb=WFControllerFacade.waitstate
  [12] รับสินค้าจากการซื้อฝาก | act=waitstate | src=IB(active2) | scr=/ | ejb=WFControllerFacade.waitstate
  [13] ส่งคืนสินค้าจากการซื้อฝาก | act=waitstate | src=IB(active2CN) | scr=/ | ejb=WFControllerFacade.waitstate
  [14] ซื้อฝากสินค้า | act=waitstate | src=IB(active3) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_PC_FM_09_02

```
action-handler-ejbs name=GEN_PC_FM_09_02
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_09_02_Po_Update_RevertReceive_unit","PoFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_reverseReceive_unit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_IB_notAP3_revert","inbounddeliveryFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=inbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=revert_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_3",new String("active2P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active2P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_4",new String("active2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_5",new String("successAP2P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=successAP2P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_6",new String("successAP2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=successAP2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")}
      process ⇒ $P..{"state_7",new String("active4P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=active4P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")}
      process ⇒ $P..{"state_8",new String("active4")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=active4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_9",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=active1P_payment
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_10",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=active1P_notpayment
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",(new Integer(0))}
      process ⇒ $P..{"refList_11",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_11",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_11|refList_11|state_11 orderno=12 returnkey=active1_payment
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_12",(new Integer(0))}
      process ⇒ $P..{"refList_12",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_12",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_12|refList_12|state_12 orderno=13 returnkey=active1_notpayment
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_13",(new Integer(0))}
      process ⇒ $P..{"refList_13",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_13",new String("successAP1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_13|refList_13|state_13 orderno=14 returnkey=successAP1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_14",(new Integer(0))}
      process ⇒ $P..{"refList_14",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_14",new String("successAP1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_14|refList_14|state_14 orderno=15 returnkey=successAP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_15",LIST(::RED:DATAFROM::.getProperty("ExpendItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")")}
      process ⇒ $P..{"model_15",red.mapping.Model2ModelUtil.setpredefineModel("F_09_03_PO_Update_Outstanding_ExpendItem_UNDO","PoFacade",LIST(::RED:DATAFROM::.getProperty("ExpendItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ExpendItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_15|model_15 orderno=16 returnkey=undo_expend
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_reverseReceive_unit condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=PoFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")")$*$model#model#setpredefinemodel#F_09_02_Po_Update_RevertReceive_unit[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=revert_IB condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=inbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_IB_notAP3_revert[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=active2P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2P
  handler-ejb action=changeStateWFDIList actionname=active2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2
  handler-ejb action=changeStateWFDIList actionname=successAP2P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successAP2P
  handler-ejb action=changeStateWFDIList actionname=successAP2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successAP2
  handler-ejb action=changeStateWFDIList actionname=active4P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")$*$state#string#Const#active4P
  handler-ejb action=changeStateWFDIList actionname=active4 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")$*$state#string#Const#active4
  handler-ejb action=changeStateWFDIList actionname=active1P_payment condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=active1P_notpayment condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=active1_payment condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=active1_notpayment condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=successAP1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAP1P
  handler-ejb action=changeStateWFDIList actionname=successAP1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAP1
  handler-ejb action=update actionname=undo_expend condition=[RT]returnactionmain[ERT].getProperty("ExpendItem").size()>0 facade=PoFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ExpendItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")")$*$model#model#setpredefinemodel#F_09_03_PO_Update_Outstanding_ExpendItem_UNDO[RT]returnactionmain[ERT]
```

- mapping [F_09_02_Po_Update_RevertReceive_unit](../../mappings/F_09_02_Po_Update_RevertReceive_unit.md) - จาก `-` → `Po`
- mapping [GEN_PC_P_IB_notAP3_revert](../../mappings/GEN_PC_P_IB_notAP3_revert.md) - จาก `-` → `Inbounddelivery`
- mapping [F_09_03_PO_Update_Outstanding_ExpendItem_UNDO](../../mappings/F_09_03_PO_Update_Outstanding_ExpendItem_UNDO.md) - จาก `-` → `Po`

### GEN_PC_CREATE_GR_UNDO

```
action-handler-ejbs name=GEN_PC_CREATE_GR_UNDO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM inbounddeliveryinbounddelivery a, grgr b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels($P.getProperty("model").getString("movementtypeCode"),((Models)$P.getProperty("model").getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=UNDO_GR
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=UNDO_GR condition=red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels($P.getProperty("model").getString("movementtypeCode"),((Models)$P.getProperty("model").getProperty("MaterialItem"))) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM inbounddeliveryinbounddelivery a, grgr b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")$*$state#string#Const#cancel
```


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


### GEN_PC_FM_09_01

```
action-handler-ejbs name=GEN_PC_FM_09_01
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_09_01_Po_Update_Receive_unit","PoFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_receive_unit_PO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_IB_notAP3","inbounddeliveryFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=inbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=changeStateIB_POAP2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 && (!($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active2\")) || !($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active2P\")))")}
      process ⇒ $P..{"state_3",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO") && red.util.script.REDScriptCalculate.getQueryData($F,"select distinct c.status from inbounddeliveryinbounddelivery A, inbounddeliveryinbounddeliverymaterialitem B, popo C, popomaterialitem D where A.ID=B.inbounddeliveryID and D.poID=C.ID and A.txNo = "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and c.status not in ("+red.kernel.dao.SQLTools.SQLString("active2")+" ,"+red.kernel.dao.SQLTools.SQLString("active2P")+") "+"and B.flow_refdocno=C.txNo","").size()!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=CHANGE_STATE_PO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 && ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active2\") || $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active2P\"))")}
      process ⇒ $P..{"state_4",new String("successIB")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO") && red.util.script.REDScriptCalculate.getQueryData($F,"select distinct c.status from inbounddeliveryinbounddelivery A, inbounddeliveryinbounddeliverymaterialitem B, popo C, popomaterialitem D where A.ID=B.inbounddeliveryID and D.poID=C.ID and A.txNo = "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and c.status not in ("+red.kernel.dao.SQLTools.SQLString("active2")+" ,"+red.kernel.dao.SQLTools.SQLString("active2P")+") "+"and B.flow_refdocno=C.txNo","").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=CHANGE_STATE_PO_successIB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && !($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_5",new String("successAP1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=CHANGE_STATE_notAP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST(::RED:DATAFROM::.getProperty("ExpendItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_09_03_PO_Update_Outstanding_ExpendItem","PoFacade",LIST(::RED:DATAFROM::.getProperty("ExpendItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ExpendItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=update_expend
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_receive_unit_PO condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=PoFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")")$*$model#model#setpredefinemodel#F_09_01_Po_Update_Receive_unit[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=changeStateIB_POAP2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=inbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_IB_notAP3[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_PO condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select distinct c.status from inbounddeliveryinbounddelivery A, inbounddeliveryinbounddeliverymaterialitem B, popo C, popomaterialitem D where A.ID=B.inbounddeliveryID and D.poID=C.ID and A.txNo = "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and c.status not in ("+red.kernel.dao.SQLTools.SQLString("active2")+" ,"+red.kernel.dao.SQLTools.SQLString("active2P")+") "+"and B.flow_refdocno=C.txNo","").size()!=0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 [AND] (!($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active2\")) [OR] !($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active2P\")))")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_PO_successIB condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select distinct c.status from inbounddeliveryinbounddelivery A, inbounddeliveryinbounddeliverymaterialitem B, popo C, popomaterialitem D where A.ID=B.inbounddeliveryID and D.poID=C.ID and A.txNo = "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and c.status not in ("+red.kernel.dao.SQLTools.SQLString("active2")+" ,"+red.kernel.dao.SQLTools.SQLString("active2P")+") "+"and B.flow_refdocno=C.txNo","").size()==0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 [AND] ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active2\") [OR] $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active2P\"))")$*$state#string#Const#successIB
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_notAP1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] !($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAP1
  handler-ejb action=update actionname=update_expend condition=[RT]returnactionmain[ERT].getProperty("ExpendItem").size()>0 facade=PoFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ExpendItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")")$*$model#model#setpredefinemodel#F_09_03_PO_Update_Outstanding_ExpendItem[RT]returnactionmain[ERT]
```

- mapping [F_09_01_Po_Update_Receive_unit](../../mappings/F_09_01_Po_Update_Receive_unit.md) - จาก `-` → `Po`
- mapping [GEN_PC_P_IB_notAP3](../../mappings/GEN_PC_P_IB_notAP3.md) - จาก `-` → `Inbounddelivery`
- mapping [F_09_03_PO_Update_Outstanding_ExpendItem](../../mappings/F_09_03_PO_Update_Outstanding_ExpendItem.md) - จาก `-` → `Po`

### GEN_PC_CREATE_GR

```
action-handler-ejbs name=GEN_PC_CREATE_GR
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_UPDATE_INBOUNDDELIVERY","InbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gr")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateIB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_GR_BY_IB","GrFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gr") && red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),((Models)::RED:DATAFROM::.getProperty("MaterialItem"))) && ($VG.getProperty("MOVEMENTTYPE_IB_SKUITEM")==null || $VG.getString("MOVEMENTTYPE_IB_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") == -1 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_2 orderno=3 returnkey=createGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_GR_BY_IB_SKU","GrFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gr") && red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),((Models)::RED:DATAFROM::.getProperty("MaterialItem"))) && ($VG.getProperty("MOVEMENTTYPE_IB_SKUITEM")!=null && $VG.getString("MOVEMENTTYPE_IB_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") != -1 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_3 orderno=4 returnkey=createGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_19_13_Update_GR_AfterCreate","GrFacade",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=updateGR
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
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=createflowGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_6",LIST( $F.getModels( "InbounddeliveryFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_6",new String("success_gr")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gr") || !red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),((Models)::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=ChangeIB_for_NonStock
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=UpdateIB condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gr") facade=InbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_PC_UPDATE_INBOUNDDELIVERY[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=createGR condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gr") [AND] red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),((Models)[RT]returnactionmain[ERT].getProperty("MaterialItem"))) [AND] ($VG.getProperty("MOVEMENTTYPE_IB_SKUITEM")==null ||  $VG.getString("MOVEMENTTYPE_IB_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") == -1 )  facade=GrFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_GR_BY_IB[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=createGR condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gr") [AND] red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),((Models)[RT]returnactionmain[ERT].getProperty("MaterialItem"))) [AND] ($VG.getProperty("MOVEMENTTYPE_IB_SKUITEM")!=null [AND]  $VG.getString("MOVEMENTTYPE_IB_SKUITEM").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") != -1 ) facade=GrFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_GR_BY_IB_SKU[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updateGR condition=[RTV]createGR[ERTV] != null [AND] [RT]createGR[ERT].getProperty("txNo") != null facade=GrFacade parameter=oldTxNo#String#System#[RT]createGR[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_13_Update_GR_AfterCreate[RT]createGR[ERT]
  handler-ejb action=createDIPI actionname=createflowGR condition=[RTV]createGR[ERTV] != null [AND] [RT]createGR[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGR[ERT].getString("txType")$*$txNo#string#System#[RT]createGR[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_001_GR
  handler-ejb action=changeStateWFDIList actionname=ChangeIB_for_NonStock condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gr") [OR] !red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),((Models)[RT]returnactionmain[ERT].getProperty("MaterialItem"))) facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "InbounddeliveryFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_gr
```

- mapping [GEN_PC_UPDATE_INBOUNDDELIVERY](../../mappings/GEN_PC_UPDATE_INBOUNDDELIVERY.md) - จาก `-` → `Inbounddelivery`
- mapping [GEN_PC_Create_GR_BY_IB](../../mappings/GEN_PC_Create_GR_BY_IB.md) - จาก `-` → `Gr`
- mapping [GEN_PC_Create_GR_BY_IB_SKU](../../mappings/GEN_PC_Create_GR_BY_IB_SKU.md) - จาก `-` → `Gr`
- mapping [F_19_13_Update_GR_AfterCreate](../../mappings/F_19_13_Update_GR_AfterCreate.md) - จาก `-` → `Gr`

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


## มุมมองเอกสารใน BP (bpbdview)

`GEN_PC_005_Inbound.xml`

```
bpbd-view
  businessprocess name=GEN_PC_005_Inbound
```

## ตัวกรอง worklist

`GEN_PC_005_Inbound.xml`

```
workflow-filter
  business-process name=GEN_PC_005_Inbound
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=IB data-type=red.inf.inbounddelivery.inbounddelivery.InbounddeliveryModel flow-destination=4,5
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
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=IB data-type=red.inf.inbounddelivery.inbounddelivery.InbounddeliveryModel flow-destination=6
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
              attribute data-from=flow_refdoctype data-type=java.lang.String search-field=v2
              attribute data-from=createbyName data-type=java.lang.String search-field=v3
              attribute data-from=vat_businesspartnerName data-type=java.lang.String search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
      flow flow-id=7
      flow flow-id=4
        filter-attribute doc-id=1004
          filter-attribute-member businessdocument-from=IB data-type=red.inf.inbounddelivery.inbounddelivery.InbounddeliveryModel flow-destination=9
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
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=9
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_005_Inbound.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,6,10,300008,300009,3000010,3000016,3000012,3000019,3000020,3000021,3000022,3000023,3000024,3000025,3000026,3000027
- accept: roles `BS_by_system` → flow 2,10
- accept: roles `GEN_PC_005_A1` → flow 1,300008,300009,3000010,3000016,3000012,3000019,3000020,3000021,3000022,3000023,3000024,3000025,3000026,3000027
- accept: roles `GEN_PC_005_A4` → flow 4,300008,300009,3000010,3000016,3000012,3000019,3000020,3000021,3000022,3000023,3000024,3000025,3000026,3000027
- accept: roles `GEN_PC_005_A5` → flow 5,300008,300009,3000010,3000016,3000012,3000019,3000020,3000021,3000022,3000023,3000024,3000025,3000026,3000027
- accept: roles `GEN_PC_005_A6` → flow 300008,300009,3000010,3000016,3000012,3000019,3000020,3000021,3000022,3000023,3000024,3000025,3000026,3000027
- accept: roles `GEN_PC_005_A9` → flow 9,300008,300009,3000010,3000016,3000012,3000019,3000020,3000021,3000022,3000023,3000024,3000025,3000026,3000027
- accept: roles `Super_SUPER_FLOW` → flow 300008,300009,3000010,3000016,3000012,3000019,3000020,3000021,3000022,3000023,3000024,3000025,3000026,3000027,1,4,5,6,9,7

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_PC_005_Inbound.xml`
- accept: roles `Super_GEN_PC_005_Inbound_A2_U` → flow 300008,300009,3000010,3000016,3000012,3000019,3000020,3000021,3000022,3000023,3000024,3000025,3000026,3000027,2
- accept: roles `Super_GEN_PC_005_Inbound_A4_U` → flow 300008,300009,3000010,3000016,3000012,3000019,3000020,3000021,3000022,3000023,3000024,3000025,3000026,3000027,4
- accept: roles `Super_GEN_PC_005_Inbound_A9_U` → flow 300008,300009,3000010,3000016,3000012,3000019,3000020,3000021,3000022,3000023,3000024,3000025,3000026,3000027,9
- accept: roles `Super_SUPER_FLOW` → flow 300008,300009,3000010,3000016,3000012,3000019,3000020,3000021,3000022,3000023,3000024,3000025,3000026,3000027,9,4,2

