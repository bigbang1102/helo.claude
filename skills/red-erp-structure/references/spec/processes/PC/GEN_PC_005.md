# BP GEN_PC_005

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_PC_005.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== GEN_PC_005 [null]
  [1] สร้างใบรับสินค้า | act=newFrom | src=IB([INITIAL]),PO(active1)@GEN_PC_003,PO(active1P)@GEN_PC_003,PO(active2)@GEN_PC_003,PO(active2P)@GEN_PC_003,PO(active4)@GEN_PC_003,PO(active4P)@GEN_PC_003,PO(successAP1)@GEN_PC_003,PO(successAP1P)@GEN_PC_003,PO(successAP2)@GEN_PC_003,PO(successAP2P)@GEN_PC_003 | scr=IB/create | ejb=InbounddeliveryFacade.create,InbounddeliveryFacade.update,WFControllerFacade.changeStateWFDIList
  [2] ใบรับสินค้า (Auto ทันที) | act=confirm | src=IB(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList,InbounddeliveryFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
  [4] ยืนยันใบรับสินค้า | act=confirm | src=IB(new1),IB(new3) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,ApproveFacade.create,WFControllerFacade.changeStateWFDIList
  [5] แก้ไขใบรับสินค้า | act=update | src=IB(new1) | scr=IB/create | ejb=InbounddeliveryFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
  [6] ยืนยันใบรับสินค้า | act=confirm | src=IB(new2) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
  [9] อนุมัติใบรับสินค้าที่ติด Tolerance | act=approve | src=IB(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
  [7] รอยืนยันใบรับสินค้า | act=waitstate | src=IB(wait_gr) | scr=/ | ejb=WFControllerFacade.waitstate
  [17] แก้ไขใบรับสินค้า | act=update | src=IB(new3) | scr=IB/create | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
  [10] ยืนยันใบรับสินค้าที่ผ่านการอนุมัติ Tolerance | act=confirm | src=IB(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
  [8] Auto ปรับปรุงใบรับสินค้า (สำเร็จ) | act=confirm | src=IB(success_gr) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentIB
  [13] Auto ปรับปรุงใบรับสินค้า (ไม่สำเร็จ) | act=confirm | src=IB(unsuccess_gr) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList
  [11] รับสินค้าจากการซื้อ | act=waitstate | src=IB(wait_gr) | scr=/ | ejb=WFControllerFacade.waitstate
  [12] ส่งคืนสินค้าจากการซื้อ | act=waitstate | src=IB(active2) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_M_changeStatePO_IB

```
action-handler-ejbs name=GEN_FI_M_changeStatePO_IB
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_1",new String("active2P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=active2P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_2",new String("successAP2P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=successAP2P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_3",new String("successIBP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successIBP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","(red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")}
      process ⇒ $P..{"state_4",new String("active4P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active4P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","(red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_5",new String("active1P")}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_6",new String("successAP1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=successAP1
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=active2P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2P
  handler-ejb action=changeStateWFDIList actionname=successAP2P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successAP2P
  handler-ejb action=changeStateWFDIList actionname=successIBP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successIBP
  handler-ejb action=changeStateWFDIList actionname=active4P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","(red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")$*$state#string#Const#active4P
  handler-ejb action=changeStateWFDIList actionname=active1P condition=false facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","(red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=successAP1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAP1P
```


### GEN_PC_IB_UNDO_STATE_PO

```
action-handler-ejbs name=GEN_PC_IB_UNDO_STATE_PO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_1",new String("active2P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=active2P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_2",new String("active2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_3",new String("successAP2P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successAP2P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_4",new String("successAP2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=successAP2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"quantity\") && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_5",new String("successIB")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=successIB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")}
      process ⇒ $P..{"state_6",new String("active4P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=active4P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")}
      process ⇒ $P..{"state_7",new String("active4")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=active4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_8",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=active1P_payment
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_9",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=active1P_notPayment
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_10",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=active1_payment
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",(new Integer(0))}
      process ⇒ $P..{"refList_11",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_11",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_11|refList_11|state_11 orderno=12 returnkey=active1_notPayment
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_12",(new Integer(0))}
      process ⇒ $P..{"refList_12",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_12",new String("successAP1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_12|refList_12|state_12 orderno=13 returnkey=successAP1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_13",(new Integer(0))}
      process ⇒ $P..{"refList_13",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_13",new String("successAP1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_13|refList_13|state_13 orderno=14 returnkey=successAP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_14",(new Integer(0))}
      process ⇒ $P..{"refList_14",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_14",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_14|refList_14|state_14 orderno=15 returnkey=success
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=active2P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2P
  handler-ejb action=changeStateWFDIList actionname=active2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2
  handler-ejb action=changeStateWFDIList actionname=successAP2P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successAP2P
  handler-ejb action=changeStateWFDIList actionname=successAP2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successAP2
  handler-ejb action=changeStateWFDIList actionname=successIB condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"quantity\") [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successIB
  handler-ejb action=changeStateWFDIList actionname=active4P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")$*$state#string#Const#active4P
  handler-ejb action=changeStateWFDIList actionname=active4 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")$*$state#string#Const#active4
  handler-ejb action=changeStateWFDIList actionname=active1P_payment condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=active1P_notPayment condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=active1_payment condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=active1_notPayment condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=successAP1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAP1P
  handler-ejb action=changeStateWFDIList actionname=successAP1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAP1
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
```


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

### GEN_CO_FTM_004_UNREVERT_REF_POSTBG

```
action-handler-ejbs name=GEN_CO_FTM_004_UNREVERT_REF_POSTBG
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
      process ⇒ $P..{"aPredefineNameCR_1",new String("GEN_CO_FTP_004_UNREVERT_REF")}
    and-condition
      condition ⇒ ($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doRevertRefPostingProcess parameter-list=paramP_1|actionmainMD_1|aDocList_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameCR_1 orderno=2 returnkey=UnRevert
```

stringlist:
```
handler-ejbs
  handler-ejb action=doRevertRefPostingProcess actionname=UnRevert condition=($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aDocList#model#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem"),"flow_refdoctype:txType|flow_refdocno:txNo","true")$*$aPostTxFacade#string#Const#BudgetupdateFacade$*$aPostingFacade#string#Const#PostbudgetFacade$*$aPostingMapFrom#string#Const#BudgetupdateModel$*$aPostingMapTo#string#Const#PostbudgetMovementModels$*$aPredefineNameCR#string#Const#GEN_CO_FTP_004_UNREVERT_REF
```


### GEN_CO_FTM_003_CANCEL_POSTBG

```
action-handler-ejbs name=GEN_CO_FTM_003_CANCEL_POSTBG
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
    and-condition
      condition ⇒ ($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameCR_1 orderno=2 returnkey=CancelPostBG
```

stringlist:
```
handler-ejbs
  handler-ejb action=doCancelPostingProcess actionname=CancelPostBG condition=($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#BudgetupdateFacade$*$aPostingFacade#string#Const#PostbudgetFacade$*$aPostingMapFrom#string#Const#BudgetupdateModel$*$aPostingMapTo#string#Const#PostbudgetMovementModels$*$aPredefineNameCR#string#Const#GEN_CO_FTP_003_POST_CR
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


### FT_66_01_01_Create_Grassets_From_IB

```
action-handler-ejbs name=FT_66_01_01_Create_Grassets_From_IB
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("AA_P_006_Update_Inbounddelivery_Is_Asset","InbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_material
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_52_01_Create_AssetsGroup_By_Grassets","AssetsgroupFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GEN_PC_005_AUTO_CREATE_GRASSETS_MOVEMENTTYPE").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") >= 0) && red.util.script.REDScriptCalculate.getQueryData($F, "select b.MATERIALCODE,c.code,d.`CODE` from inbounddeliveryinbounddelivery a left join inbounddeliveryinbounddeliverymaterialitem b on a.id=b.INBOUNDDELIVERYID left join materialmaterial mat on mat.id=b.materialid left join materialgroupmaterialgroup mg on mat.materialgroupid=mg.id left join matgroupasassetmatgroupasasset c on mg.id=c.materialgroupid left join assetsclassassetsclass d on c.assetsclassid=d.id where d.code is not null and c.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" and c.removestatus="+red.kernel.dao.SQLTools.SQLString("")+" and d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" and d.removestatus="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=AssetsgroupFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_AssetsGroup
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("AS_P_001_Create_GrAssets_By_Inbounddelivery","GrassetsFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GEN_PC_005_AUTO_CREATE_GRASSETS_MOVEMENTTYPE").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") >= 0) && red.util.script.REDScriptCalculate.getQueryData($F, "select b.MATERIALCODE,c.code,d.`CODE` from inbounddeliveryinbounddelivery a left join inbounddeliveryinbounddeliverymaterialitem b on a.id=b.INBOUNDDELIVERYID left join materialmaterial mat on mat.id=b.materialid left join materialgroupmaterialgroup mg on mat.materialgroupid=mg.id left join matgroupasassetmatgroupasasset c on mg.id=c.materialgroupid left join assetsclassassetsclass d on c.assetsclassid=d.id where d.code is not null and c.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" and c.removestatus="+red.kernel.dao.SQLTools.SQLString("")+" and d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" and d.removestatus="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrassetsFacade action=create parameter-list=model_3 orderno=4 returnkey=Create_Grassets
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GrassetsFacade", $RETURN_EXEC.{"Create_Grassets"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GrassetsFacade", $RETURN_EXEC.{"Create_Grassets"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AS_001_grassets")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Grassets"} != null && $F.{"GrassetsFacade", $RETURN_EXEC.{"Create_Grassets"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStatePI_Grassets
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST($F.{"GrassetsFacade", $RETURN_EXEC.{"Create_Grassets"}.getProperty("refTxNo")}.getProperty("InbouddeliveryItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","true")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("AA_P_003_Update_Status_Assets_Inbound","InbounddeliveryFacade",LIST($F.{"GrassetsFacade", $RETURN_EXEC.{"Create_Grassets"}.getProperty("refTxNo")}.getProperty("InbouddeliveryItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","true"),$F.{"GrassetsFacade", $RETURN_EXEC.{"Create_Grassets"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Grassets"} != null && $F.{"GrassetsFacade", $RETURN_EXEC.{"Create_Grassets"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=update_itemstatus_inbound
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_material facade=InbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#AA_P_006_Update_Inbounddelivery_Is_Asset[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_AssetsGroup condition=($VG.getString("GEN_PC_005_AUTO_CREATE_GRASSETS_MOVEMENTTYPE").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") >= 0) [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.MATERIALCODE,c.code,d.`CODE` from inbounddeliveryinbounddelivery a left join inbounddeliveryinbounddeliverymaterialitem b on a.id=b.INBOUNDDELIVERYID left join materialmaterial mat on mat.id=b.materialid left join materialgroupmaterialgroup mg on mat.materialgroupid=mg.id left join matgroupasassetmatgroupasasset c on mg.id=c.materialgroupid left join assetsclassassetsclass d on c.assetsclassid=d.id where d.code is not null and c.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" and c.removestatus="+red.kernel.dao.SQLTools.SQLString("")+" and d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" and d.removestatus="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")), "").size()>0 facade=AssetsgroupFacade parameter=model#model#setpredefinemodel#F_52_01_Create_AssetsGroup_By_Grassets[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_Grassets condition=($VG.getString("GEN_PC_005_AUTO_CREATE_GRASSETS_MOVEMENTTYPE").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") >= 0) [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.MATERIALCODE,c.code,d.`CODE` from inbounddeliveryinbounddelivery a left join inbounddeliveryinbounddeliverymaterialitem b on a.id=b.INBOUNDDELIVERYID left join materialmaterial mat on mat.id=b.materialid left join materialgroupmaterialgroup mg on mat.materialgroupid=mg.id left join matgroupasassetmatgroupasasset c on mg.id=c.materialgroupid left join assetsclassassetsclass d on c.assetsclassid=d.id where d.code is not null and c.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" and c.removestatus="+red.kernel.dao.SQLTools.SQLString("")+" and d.usagestatus="+red.kernel.dao.SQLTools.SQLString("release")+" and d.removestatus="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")), "").size()>0 facade=GrassetsFacade parameter=model#model#setpredefinemodel#AS_P_001_Create_GrAssets_By_Inbounddelivery[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStatePI_Grassets condition=[RTV]Create_Grassets[ERTV] != null [AND] [RT]Create_Grassets[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_Grassets[ERT].getString("txType")$*$txNo#string#System#[RT]Create_Grassets[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AS_001_grassets
  handler-ejb action=update actionname=update_itemstatus_inbound condition=[RTV]Create_Grassets[ERTV] != null [AND] [RT]Create_Grassets[ERT].getProperty("txNo") != null facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]Create_Grassets[ERT].getProperty("InbouddeliveryItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","true")$*$model#model#setpredefinemodel#AA_P_003_Update_Status_Assets_Inbound[RT]Create_Grassets[ERT]
```

- mapping [AA_P_006_Update_Inbounddelivery_Is_Asset](../../mappings/AA_P_006_Update_Inbounddelivery_Is_Asset.md) - จาก `-` → `Inbounddelivery`
- mapping [F_52_01_Create_AssetsGroup_By_Grassets](../../mappings/F_52_01_Create_AssetsGroup_By_Grassets.md) - จาก `-` → `Assetsgroup`
- mapping [AS_P_001_Create_GrAssets_By_Inbounddelivery](../../mappings/AS_P_001_Create_GrAssets_By_Inbounddelivery.md) - จาก `-` → `Grassets`
- mapping [AA_P_003_Update_Status_Assets_Inbound](../../mappings/AA_P_003_Update_Status_Assets_Inbound.md) - จาก `-` → `Inbounddelivery`

### update_outstanding_expend

```
action-handler-ejbs name=update_outstanding_expend
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && $ITEM.{\"parent_refdoctype\"}.equals(\"PO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_09_01_Po_Update_Expend_value","PoFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && $ITEM.{\"parent_refdoctype\"}.equals(\"PO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("IB-08")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_153173496161931
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_153173496161931 condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("IB-08") facade=PoFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] $ITEM.{\"parent_refdoctype\"}.equals(\"PO\")")$*$model#model#setpredefinemodel#F_09_01_Po_Update_Expend_value[RT]returnactionmain[ERT]
```

- mapping [F_09_01_Po_Update_Expend_value](../../mappings/F_09_01_Po_Update_Expend_value.md) - จาก `-` → `Po`

### createUpdateSerial_By_IB

```
action-handler-ejbs name=createUpdateSerial_By_IB
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("createUpdateSerialnumberIB","InbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gr")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=createUpdateSerial
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=createUpdateSerial condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gr") facade=InbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#createUpdateSerialnumberIB[RT]returnactionmain[ERT]
```

- mapping [createUpdateSerialnumberIB](../../mappings/createUpdateSerialnumberIB.md) - จาก `-` → `Inbounddelivery`

### GEN_PC_CREATE_GI

```
action-handler-ejbs name=GEN_PC_CREATE_GI
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_UPDATE_INBOUNDDELIVERY","InbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateIB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_GI_BY_IB","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gi") && red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_2 orderno=3 returnkey=create_GI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GiFacade", $RETURN_EXEC.{"create_GI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_Update_GI_AfterCreate","GiFacade",$F.{"GiFacade", $RETURN_EXEC.{"create_GI"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GiFacade", $RETURN_EXEC.{"create_GI"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"create_GI"} != null && $F.{"GiFacade", $RETURN_EXEC.{"create_GI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=updateGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GiFacade", $RETURN_EXEC.{"create_GI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GiFacade", $RETURN_EXEC.{"create_GI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_MM_002_GI")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"create_GI"} != null && $F.{"GiFacade", $RETURN_EXEC.{"create_GI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=createFlowGI
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateIB facade=InbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_PC_UPDATE_INBOUNDDELIVERY[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=create_GI condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gi") [AND] red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),([RT]returnactionmain[ERT].getProperty("MaterialItem"))) facade=GiFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_GI_BY_IB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updateGI condition=[RTV]create_GI[ERTV] != null [AND] [RT]create_GI[ERT].getProperty("txNo") != null facade=GiFacade parameter=oldTxNo#String#System#[RT]create_GI[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_12_Update_GI_AfterCreate[RT]create_GI[ERT]
  handler-ejb action=createDIPI actionname=createFlowGI condition=[RTV]create_GI[ERTV] != null [AND] [RT]create_GI[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]create_GI[ERT].getString("txType")$*$txNo#string#System#[RT]create_GI[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_002_GI
```

- mapping [GEN_PC_UPDATE_INBOUNDDELIVERY](../../mappings/GEN_PC_UPDATE_INBOUNDDELIVERY.md) - จาก `-` → `Inbounddelivery`
- mapping [GEN_PC_Create_GI_BY_IB](../../mappings/GEN_PC_Create_GI_BY_IB.md) - จาก `-` → `Gi`
- mapping [F_19_12_Update_GI_AfterCreate](../../mappings/F_19_12_Update_GI_AfterCreate.md) - จาก `-` → `Gi`

### GEN_PC_M_IB_Update_PTX_CN

```
action-handler-ejbs name=GEN_PC_M_IB_Update_PTX_CN
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_IB_Update_PTX_CN","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PTX")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateCN_PTX
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateCN_PTX condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PTX") facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#GEN_PC_IB_Update_PTX_CN[RT]returnactionmain[ERT]
```

- mapping [GEN_PC_IB_Update_PTX_CN](../../mappings/GEN_PC_IB_Update_PTX_CN.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_GGW_WEBHOOK_DOCUMENT

```
action-handler-ejbs name=GEN_GGW_WEBHOOK_DOCUMENT
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_CUSTOMERMARGIN","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").startsWith("CMG")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=CMG
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GI","GiFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GI")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=GI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GR","GrFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=GR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_IB","InbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("IB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_OB","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("OB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_PV","PvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("PV")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=PV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_RV","RvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("RV")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GAS","GoldavastockFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GAS")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldavastockFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=GAS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_9",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GDS","GolddepstockFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GDS")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GolddepstockFacade action=update parameter-list=oldTxNo_9|model_9 orderno=10 returnkey=GDS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_10",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_10",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GPS","GoldpaidstockFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GPS")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldpaidstockFacade action=update parameter-list=oldTxNo_10|model_10 orderno=11 returnkey=GPS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_11",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_11",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_APU","ApsubledgerupdateFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("APU")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=update parameter-list=oldTxNo_11|model_11 orderno=12 returnkey=APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_12",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_12",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_ARU","ArsubledgerupdateFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("ARU")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=update parameter-list=oldTxNo_12|model_12 orderno=13 returnkey=ARU
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=CMG condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").startsWith("CMG") facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_CUSTOMERMARGIN[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GI condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GI") facade=GiFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GI[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GR condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GR") facade=GrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=IB condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("IB") facade=InbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_IB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=OB condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("OB") facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_OB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=PV condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("PV") facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=RV condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("RV") facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GAS condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GAS") facade=GoldavastockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GAS[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GDS condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GDS") facade=GolddepstockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GDS[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GPS condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GPS") facade=GoldpaidstockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GPS[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=APU condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("APU") facade=ApsubledgerupdateFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_APU[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=ARU condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("ARU") facade=ArsubledgerupdateFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_ARU[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_WEBHOOK_CUSTOMERMARGIN](../../mappings/GEN_GGW_WEBHOOK_CUSTOMERMARGIN.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_WEBHOOK_GI](../../mappings/GEN_GGW_WEBHOOK_GI.md) - จาก `-` → `Gi`
- mapping [GEN_GGW_WEBHOOK_GR](../../mappings/GEN_GGW_WEBHOOK_GR.md) - จาก `-` → `Gr`
- mapping [GEN_GGW_WEBHOOK_IB](../../mappings/GEN_GGW_WEBHOOK_IB.md) - จาก `-` → `Inbounddelivery`
- mapping [GEN_GGW_WEBHOOK_OB](../../mappings/GEN_GGW_WEBHOOK_OB.md) - จาก `-` → `Outbounddelivery`
- mapping [GEN_GGW_WEBHOOK_PV](../../mappings/GEN_GGW_WEBHOOK_PV.md) - จาก `-` → `Pv`
- mapping [GEN_GGW_WEBHOOK_RV](../../mappings/GEN_GGW_WEBHOOK_RV.md) - จาก `-` → `Rv`
- mapping [GEN_GGW_WEBHOOK_GAS](../../mappings/GEN_GGW_WEBHOOK_GAS.md) - จาก `-` → `Goldavastock`
- mapping [GEN_GGW_WEBHOOK_GDS](../../mappings/GEN_GGW_WEBHOOK_GDS.md) - จาก `-` → `Golddepstock`
- mapping [GEN_GGW_WEBHOOK_GPS](../../mappings/GEN_GGW_WEBHOOK_GPS.md) - จาก `-` → `Goldpaidstock`
- mapping [GEN_GGW_WEBHOOK_APU](../../mappings/GEN_GGW_WEBHOOK_APU.md) - จาก `-` → `Apsubledgerupdate`
- mapping [GEN_GGW_WEBHOOK_ARU](../../mappings/GEN_GGW_WEBHOOK_ARU.md) - จาก `-` → `Arsubledgerupdate`

### GEN_PC_CREATE_PRC

```
action-handler-ejbs name=GEN_PC_CREATE_PRC
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_PRC_BY_IB","PricechangeFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ExpendItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PricechangeFacade action=create parameter-list=model_1 orderno=2 returnkey=CREATE_PRC_BY_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("PriceChangeFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_MM_004_PriceChange")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ExpendItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=CHANGE_STATE
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=CREATE_PRC_BY_IB condition=[RT]returnactionmain[ERT].getProperty("ExpendItem").size()>0 facade=PricechangeFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_PRC_BY_IB[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=CHANGE_STATE condition=[RT]returnactionmain[ERT].getProperty("ExpendItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("PriceChangeFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_004_PriceChange
```

- mapping [GEN_PC_Create_PRC_BY_IB](../../mappings/GEN_PC_Create_PRC_BY_IB.md) - จาก `-` → `Pricechange`

### GEN_PC_CREATE_IB_EXPEND

```
action-handler-ejbs name=GEN_PC_CREATE_IB_EXPEND
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_CREATE_IB_EXPEND_BY_IB","InbounddeliveryFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ExpendItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=create parameter-list=model_1 orderno=2 returnkey=createIB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("InbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("new2")}
      process ⇒ $P..{"bpName_2",new String("GEN_PC_005")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ExpendItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=CHANGE_STATE_EXPEND
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_65_08_Update_AdjustVat_IB","InbounddeliveryFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("IB-08")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=adjust_vat
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createIB condition=[RT]returnactionmain[ERT].getProperty("ExpendItem").size()>0 facade=InbounddeliveryFacade parameter=model#model#setpredefinemodel#GEN_PC_CREATE_IB_EXPEND_BY_IB[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=CHANGE_STATE_EXPEND condition=[RT]returnactionmain[ERT].getProperty("ExpendItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("InbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new2$*$bpName#string#Const#GEN_PC_005
  handler-ejb action=update actionname=adjust_vat condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("IB-08") facade=InbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_65_08_Update_AdjustVat_IB[RT]returnactionmain[ERT]
```

- mapping [GEN_PC_CREATE_IB_EXPEND_BY_IB](../../mappings/GEN_PC_CREATE_IB_EXPEND_BY_IB.md) - จาก `-` → `Inbounddelivery`
- mapping [F_65_08_Update_AdjustVat_IB](../../mappings/F_65_08_Update_AdjustVat_IB.md) - จาก `-` → `Inbounddelivery`

### GEN_PC_M_autoAP_from_IB

```
action-handler-ejbs name=GEN_PC_M_autoAP_from_IB
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_autoAP_from_IB","ApFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("araptype").equals("ready")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=create parameter-list=model_1 orderno=2 returnkey=autoAP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_AP_01_Reference_to_Material","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAP"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=ref_to_mat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_AP_02_INIT_TOLERANCE","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAP"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=tolerance
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_INITIAL_AP_CalMatItem","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAP"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=cal_matItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AP_03_detailordernoMaterial_to_Reference_autoAP5","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAP"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=detailMat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAP"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=adjust_vat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_INITIAL_AP_InvoiceItem_autoAP","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_PC_005_AUTOCREATE_AP_INITIAL_INVOICE").equals("Y") && $RETURN_EXEC.{"autoAP"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=init_invoiceItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_8",$CURRENTUSERID}
      process ⇒ $P..{"txType_8",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_8",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_8",new String("new")}
      process ⇒ $P..{"bpName_8",new String("GEN_FI_001_AP4")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("IB-04") && ($RETURN_EXEC.{"autoAP"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo") != null)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_8|txType_8|txNo_8|state_8|bpName_8 orderno=9 returnkey=flowAP4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_9",$CURRENTUSERID}
      process ⇒ $P..{"txType_9",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_9",$F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_9",new String("new")}
      process ⇒ $P..{"bpName_9",new String("GEN_FI_001_AP3")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getString("movementtypeCode").equals("IB-04")) && ($RETURN_EXEC.{"autoAP"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo") != null)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_9|txType_9|txNo_9|state_9|bpName_9 orderno=10 returnkey=flowAP3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_10",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_10",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STATUS2_IB_autoAP","InbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAP"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_10|model_10 orderno=11 returnkey=IB_status
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_11",LIST( $F.getModels( "InbounddeliveryFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_11",new String("active1P")}
    and-condition
      condition ⇒ ($RETURN_EXEC.{"autoAP"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP"}.getProperty("refTxNo")}.getProperty("txNo") != null)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_11|refList_11|state_11 orderno=12 returnkey=IB_active1P
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=autoAP condition=[RT]returnactionmain[ERT].getString("araptype").equals("ready") facade=ApFacade parameter=model#model#setpredefinemodel#GEN_PC_P_autoAP_from_IB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=ref_to_mat condition=[RTV]autoAP[ERTV] != null [AND] [RT]autoAP[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]autoAP[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_AP_01_Reference_to_Material[RT]autoAP[ERT]
  handler-ejb action=update actionname=tolerance condition=[RTV]autoAP[ERTV] != null [AND] [RT]autoAP[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]autoAP[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_AP_02_INIT_TOLERANCE[RT]autoAP[ERT]
  handler-ejb action=update actionname=cal_matItem condition=[RTV]autoAP[ERTV] != null [AND] [RT]autoAP[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]autoAP[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_INITIAL_AP_CalMatItem[RT]autoAP[ERT]
  handler-ejb action=update actionname=detailMat condition=[RTV]autoAP[ERTV] != null [AND] [RT]autoAP[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]autoAP[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_AP_03_detailordernoMaterial_to_Reference_autoAP5[RT]autoAP[ERT]
  handler-ejb action=update actionname=adjust_vat condition=[RTV]autoAP[ERTV] != null [AND] [RT]autoAP[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]autoAP[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat[RT]autoAP[ERT]
  handler-ejb action=update actionname=init_invoiceItem condition=$VG.getString("GEN_PC_005_AUTOCREATE_AP_INITIAL_INVOICE").equals("Y") [AND] [RTV]autoAP[ERTV] != null [AND] [RT]autoAP[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]autoAP[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_INITIAL_AP_InvoiceItem_autoAP[RT]autoAP[ERT]
  handler-ejb action=createDIPI actionname=flowAP4 condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("IB-04") [AND] ([RTV]autoAP[ERTV] != null [AND] [RT]autoAP[ERT].getProperty("txNo") != null) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]autoAP[ERT].getString("txType")$*$txNo#string#System#[RT]autoAP[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_001_AP4
  handler-ejb action=createDIPI actionname=flowAP3 condition=!([RT]returnactionmain[ERT].getString("movementtypeCode").equals("IB-04")) [AND] ([RTV]autoAP[ERTV] != null [AND] [RT]autoAP[ERT].getProperty("txNo") != null) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]autoAP[ERT].getString("txType")$*$txNo#string#System#[RT]autoAP[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_001_AP3
  handler-ejb action=update actionname=IB_status condition=[RTV]autoAP[ERTV] != null [AND] [RT]autoAP[ERT].getProperty("txNo") != null facade=InbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_STATUS2_IB_autoAP[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=IB_active1P condition=([RTV]autoAP[ERTV] != null [AND] [RT]autoAP[ERT].getProperty("txNo") != null) facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "InbounddeliveryFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active1P
```

- mapping [GEN_PC_P_autoAP_from_IB](../../mappings/GEN_PC_P_autoAP_from_IB.md) - จาก `-` → `Ap`
- mapping [GEN_PC_P_AP_01_Reference_to_Material](../../mappings/GEN_PC_P_AP_01_Reference_to_Material.md) - จาก `-` → `Ap`
- mapping [GEN_PC_P_AP_02_INIT_TOLERANCE](../../mappings/GEN_PC_P_AP_02_INIT_TOLERANCE.md) - จาก `-` → `Ap`
- mapping [GEN_FI_INITIAL_AP_CalMatItem](../../mappings/GEN_FI_INITIAL_AP_CalMatItem.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_AP_03_detailordernoMaterial_to_Reference_autoAP5](../../mappings/GEN_FI_P_AP_03_detailordernoMaterial_to_Reference_autoAP5.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_Update_AdjustVat](../../mappings/GEN_FI_P_Update_AdjustVat.md) - จาก `-` → `Ap`
- mapping [GEN_FI_INITIAL_AP_InvoiceItem_autoAP](../../mappings/GEN_FI_INITIAL_AP_InvoiceItem_autoAP.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_STATUS2_IB_autoAP](../../mappings/GEN_FI_P_STATUS2_IB_autoAP.md) - จาก `-` → `Inbounddelivery`

### GOLDX_TRADE_M_006_CreateTSO_From_IB

```
action-handler-ejbs name=GOLDX_TRADE_M_006_CreateTSO_From_IB
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GOLDX_TRADE_P_006_CreateTSO_From_IB","TransferstockFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ($VG.getString("MOVEMENTTYPE_IB_TRADEX_CREATETSO").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")>-1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockFacade action=create parameter-list=model_1 orderno=2 returnkey=createTSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("TransferstockFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_GOLDX_002_TransferStock")}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ($VG.getString("MOVEMENTTYPE_IB_TRADEX_CREATETSO").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")>-1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createFlowTSO
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createTSO condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ($VG.getString("MOVEMENTTYPE_IB_TRADEX_CREATETSO").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")>-1) facade=TransferstockFacade parameter=model#model#setpredefinemodel#GOLDX_TRADE_P_006_CreateTSO_From_IB[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createFlowTSO condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ($VG.getString("MOVEMENTTYPE_IB_TRADEX_CREATETSO").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")>-1) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("TransferstockFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_GOLDX_002_TransferStock
```

- mapping [GOLDX_TRADE_P_006_CreateTSO_From_IB](../../mappings/GOLDX_TRADE_P_006_CreateTSO_From_IB.md) - จาก `-` → `Transferstock`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_PC_005.xml`

```
bpbd-view
  businessprocess name=GEN_PC_005
```

`GEN_PC_005_2.xml`

```
bpbd-view
  businessprocess name=GEN_PC_005_2
```

`GEN_PC_005_copy.xml`

```
bpbd-view
  businessprocess name=GEN_PC_005_copy
```

`GEN_PC_005_copy_IB.xml`

```
bpbd-view
  businessprocess name=GEN_PC_005_copy_IB
```

`GEN_PC_005_Inbound.xml`

```
bpbd-view
  businessprocess name=GEN_PC_005_Inbound
```

## ตัวกรอง worklist

`GEN_PC_005.xml`

```
workflow-filter
  business-process name=GEN_PC_005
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
      flow flow-id=10
      flow flow-id=1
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_005.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,6,10,8,13,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019
- accept: roles `BS_by_system` → flow 2,6,10,8,13
- accept: roles `GEN_PC_005_A1` → flow 1,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019
- accept: roles `GEN_PC_005_A10` → flow 10,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019
- accept: roles `GEN_PC_005_A4` → flow 4,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019
- accept: roles `GEN_PC_005_A5` → flow 5,17,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019
- accept: roles `GEN_PC_005_A9` → flow 9,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019
- accept: roles `Super_GEN_PC_005_A17` → flow 300008,300009,3000010,3000011,3000012,3000013,3000018,3000019,17
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,9,17,10,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_PC_005.xml`
- accept: roles `GEN_PC_005_A2_U` → flow 2,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019
- accept: roles `GEN_PC_005_A9_U` → flow 9,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019
- accept: roles `Super_GEN_PC_005_A10_U` → flow 10,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019
- accept: roles `Super_GEN_PC_005_A13_U` → flow 13,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019
- accept: roles `Super_GEN_PC_005_A17_U` → flow 300008,300009,3000010,3000011,3000012,3000013,3000018,3000019,17
- accept: roles `Super_GEN_PC_005_A4_U` → flow 4,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019
- accept: roles `Super_GEN_PC_005_A6_U` → flow 6,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019
- accept: roles `Super_GEN_PC_005_A8_U` → flow 8,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019
- accept: roles `Super_SUPER_FLOW` → flow 2,4,6,9,10,8,13,300008,300009,3000010,3000011,3000012,3000013,3000018,3000019,17

