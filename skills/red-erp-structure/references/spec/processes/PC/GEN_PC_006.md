# BP GEN_PC_006

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_PC_006.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== GEN_PC_006 [null]
  [1] สร้างใบคืนสินค้า | act=newFrom | src=IB5([INITIAL]),PO(success)@GEN_PC_003,PO(successIBP)@GEN_PC_003,PO(successIB)@GEN_PC_003,PO(active1)@GEN_PC_003,PO(active2)@GEN_PC_003,PO(active1P)@GEN_PC_003,IB(active)@GEN_PC_005,IB(active1)@GEN_PC_005,IB(active1P)@GEN_PC_005,IB(active2)@GEN_PC_005,IB(active3)@GEN_PC_005,IB(success)@GEN_PC_005 | scr=IB5/create | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.create,InbounddeliveryFacade.update
  [4] ใบส่งคืนสินค้า(Auto) ทันที | act=confirm | src=IB5(new),IB5(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.Update_RefOrderKey_Serialnumber
  [5] ยืนยันใบส่งคืนสินค้า | act=confirm | src=IB5(new1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
  [7] ขอแก้ไขใบส่งคืนสินค้า | act=confirm | src=IB5(new1) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList
  [8] ยืนยันใบส่งคืนสินค้า | act=confirm | src=IB5(new2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
  [6] ส่งคืนสินค้าจากการซื้อ | act=waitstate | src=IB5(wait_gi) | scr=/ | ejb=WFControllerFacade.waitstate
  [11] แก้ไขใบส่งคืนสินค้า | act=update | src=IB5(new3) | scr=IB5/create | ejb=InbounddeliveryFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
  [9] Auto ปรับปรุง ใบส่งคืน(สำเร็จ) | act=confirm | src=IB5(success_gi) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentIB
  [10] Auto ปรับปรุงใบส่งคืนสินค้า(ไม่สำเร็จ) | act=confirm | src=IB5(unsuccess_gi) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,InbounddeliveryFacade.getWFDIReferenceList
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


### GEN_PC_M_UpdatePTX_Reserve_fromIB5_undo

```
action-handler-ejbs name=GEN_PC_M_UpdatePTX_Reserve_fromIB5_undo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PD_UpdatePTX_unReserve_fromIB5_undo","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxinvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=unreserve_ptx_fromOB5
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=unreserve_ptx_fromOB5 condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxinvoiceItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#GEN_PD_UpdatePTX_unReserve_fromIB5_undo[RT]returnactionmain[ERT]
```

- mapping [GEN_PD_UpdatePTX_unReserve_fromIB5_undo](../../mappings/GEN_PD_UpdatePTX_unReserve_fromIB5_undo.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_PC_M_UpdatePTX_Reserve_fromIB5

```
action-handler-ejbs name=GEN_PC_M_UpdatePTX_Reserve_fromIB5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_UpdatePTX_Reserve_fromIB5","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxinvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=reserve_ptx_fromOB5
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=reserve_ptx_fromOB5 condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxinvoiceItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#GEN_PC_UpdatePTX_Reserve_fromIB5[RT]returnactionmain[ERT]
```

- mapping [GEN_PC_UpdatePTX_Reserve_fromIB5](../../mappings/GEN_PC_UpdatePTX_Reserve_fromIB5.md) - จาก `-` → `Purchasetaxinvoice`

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

### F_09_01_01_Update_return_Outstanding_PO_UNDO

```
action-handler-ejbs name=F_09_01_01_Update_return_Outstanding_PO_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_09_02_Po_Update_RevertReceive_unit_UNDO","PoFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_return
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_2",new String("active1P")}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_3",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_4",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_5",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_6",new String("successAP1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=successAP1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_7",new String("successAP1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=successAP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_8",new String("active2P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=active2P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_9",new String("active2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=active2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_10",new String("successAP2P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=successAP2P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",(new Integer(0))}
      process ⇒ $P..{"refList_11",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_11",new String("successAP2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_11|refList_11|state_11 orderno=12 returnkey=successAP2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_12",(new Integer(0))}
      process ⇒ $P..{"refList_12",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")}
      process ⇒ $P..{"state_12",new String("active4P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_12|refList_12|state_12 orderno=13 returnkey=active4P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_13",(new Integer(0))}
      process ⇒ $P..{"refList_13",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")}
      process ⇒ $P..{"state_13",new String("active4")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_13|refList_13|state_13 orderno=14 returnkey=active4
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
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_15",(new Integer(0))}
      process ⇒ $P..{"refList_15",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_15",new String("successIB")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_15|refList_15|state_15 orderno=16 returnkey=successIB
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_return condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=PoFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")")$*$model#model#setpredefinemodel#F_09_02_Po_Update_RevertReceive_unit_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=active1P condition=false facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=active1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=successAP1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAP1P
  handler-ejb action=changeStateWFDIList actionname=successAP1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAP1
  handler-ejb action=changeStateWFDIList actionname=active2P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2P
  handler-ejb action=changeStateWFDIList actionname=active2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2
  handler-ejb action=changeStateWFDIList actionname=successAP2P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successAP2P
  handler-ejb action=changeStateWFDIList actionname=successAP2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successAP2
  handler-ejb action=changeStateWFDIList actionname=active4P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")$*$state#string#Const#active4P
  handler-ejb action=changeStateWFDIList actionname=active4 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")$*$state#string#Const#active4
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=successIB condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successIB
```

- mapping [F_09_02_Po_Update_RevertReceive_unit_UNDO](../../mappings/F_09_02_Po_Update_RevertReceive_unit_UNDO.md) - จาก `-` → `Po`

### GEN_FI_IB5_Update_UsedAmount_PTX_undo

```
action-handler-ejbs name=GEN_FI_IB5_Update_UsedAmount_PTX_undo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_IB5_Update_UsedAmount_PTX_undo","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxinvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_usedamount_PTX
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_usedamount_PTX condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxinvoiceItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#GEN_FI_IB5_Update_UsedAmount_PTX_undo[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_IB5_Update_UsedAmount_PTX_undo](../../mappings/GEN_FI_IB5_Update_UsedAmount_PTX_undo.md) - จาก `-` → `Purchasetaxinvoice`

### F_09_01_02_Update_return_Outstanding_IB_UNDO

```
action-handler-ejbs name=F_09_01_02_Update_return_Outstanding_IB_UNDO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_09_04_IB_Update_Return_unit_undo","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=return_IB_undo
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=return_IB_undo condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("IB") facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")$*$model#model#setpredefinemodel#F_09_04_IB_Update_Return_unit_undo[RT]returnactionmain[ERT]
```

- mapping [F_09_04_IB_Update_Return_unit_undo](../../mappings/F_09_04_IB_Update_Return_unit_undo.md) - จาก `-` → `Inbounddelivery`

### F_09_01_01_Update_return_Outstanding_PO

```
action-handler-ejbs name=F_09_01_01_Update_return_Outstanding_PO
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_09_02_Po_Update_RevertReceive_unit","PoFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update receive return
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_2",new String("successAP1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=successAP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_3",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_4",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_5",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_6",new String("successAP1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=successAP1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_7",new String("successAP1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=successAP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_8",new String("active2P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=active2P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_9",new String("active2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=active2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_10",new String("successAP2P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=successAP2P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",(new Integer(0))}
      process ⇒ $P..{"refList_11",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_11",new String("successAP2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_11|refList_11|state_11 orderno=12 returnkey=successAP2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_12",(new Integer(0))}
      process ⇒ $P..{"refList_12",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")}
      process ⇒ $P..{"state_12",new String("active4P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_12|refList_12|state_12 orderno=13 returnkey=active4P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_13",(new Integer(0))}
      process ⇒ $P..{"refList_13",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")}
      process ⇒ $P..{"state_13",new String("active4")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_13|refList_13|state_13 orderno=14 returnkey=active4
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
  handler-ejb action=update actionname=update receive return condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=PoFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PO\")")$*$model#model#setpredefinemodel#F_09_02_Po_Update_RevertReceive_unit[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=successAP1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAP1
  handler-ejb action=changeStateWFDIList actionname=active1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=successAP1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAP1P
  handler-ejb action=changeStateWFDIList actionname=successAP1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] ($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAP1
  handler-ejb action=changeStateWFDIList actionname=active2P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2P
  handler-ejb action=changeStateWFDIList actionname=active2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2
  handler-ejb action=changeStateWFDIList actionname=successAP2P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successAP2P
  handler-ejb action=changeStateWFDIList actionname=successAP2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successAP2
  handler-ejb action=changeStateWFDIList actionname=active4P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")$*$state#string#Const#active4P
  handler-ejb action=changeStateWFDIList actionname=active4 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_PC_003\", \"confirmPO\" , $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")$*$state#string#Const#active4
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("PO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
```

- mapping [F_09_02_Po_Update_RevertReceive_unit](../../mappings/F_09_02_Po_Update_RevertReceive_unit.md) - จาก `-` → `Po`

### GEN_FI_IB5_Update_UsedAmount_PTX

```
action-handler-ejbs name=GEN_FI_IB5_Update_UsedAmount_PTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_IB5_Update_UsedAmount_PTX","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxinvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=used_amount_ptx
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=used_amount_ptx condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxinvoiceItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#GEN_FI_IB5_Update_UsedAmount_PTX[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_IB5_Update_UsedAmount_PTX](../../mappings/GEN_FI_IB5_Update_UsedAmount_PTX.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_PC_M_autoAP5_from_IB5

```
action-handler-ejbs name=GEN_PC_M_autoAP5_from_IB5
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_autoAP5_from_IB5","ApFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("araptype").equals("ready")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=create parameter-list=model_1 orderno=2 returnkey=autoAP5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_AP_02_INIT_TOLERANCE","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=init_tolerance
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AP_03_detailordernoMaterial_to_Reference_autoAP5","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=detailorder_Mat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=adjustVat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_FI_001_AP5")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=change_toFlow
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STATUS2_IB_autoAP","InbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=status2_IBMat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_7",LIST( $F.getModels( "InbounddeliveryFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("active2P")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"autoAP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=IB_active2P
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=autoAP5 condition=[RT]returnactionmain[ERT].getString("araptype").equals("ready") facade=ApFacade parameter=model#model#setpredefinemodel#GEN_PC_P_autoAP5_from_IB5[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=init_tolerance condition=[RTV]autoAP5[ERTV] != null [AND] [RT]autoAP5[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]autoAP5[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_AP_02_INIT_TOLERANCE[RT]autoAP5[ERT]
  handler-ejb action=update actionname=detailorder_Mat condition=[RTV]autoAP5[ERTV] != null [AND] [RT]autoAP5[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]autoAP5[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_AP_03_detailordernoMaterial_to_Reference_autoAP5[RT]autoAP5[ERT]
  handler-ejb action=update actionname=adjustVat condition=[RTV]autoAP5[ERTV] != null [AND] [RT]autoAP5[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]autoAP5[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat[RT]autoAP5[ERT]
  handler-ejb action=createDIPI actionname=change_toFlow condition=[RTV]autoAP5[ERTV] != null [AND] [RT]autoAP5[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]autoAP5[ERT].getString("txType")$*$txNo#string#System#[RT]autoAP5[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_001_AP5
  handler-ejb action=update actionname=status2_IBMat condition=[RTV]autoAP5[ERTV] != null [AND] [RT]autoAP5[ERT].getProperty("txNo") != null facade=InbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_STATUS2_IB_autoAP[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=IB_active2P condition=[RTV]autoAP5[ERTV] != null [AND] [RT]autoAP5[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "InbounddeliveryFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active2P
```

- mapping [GEN_PC_P_autoAP5_from_IB5](../../mappings/GEN_PC_P_autoAP5_from_IB5.md) - จาก `-` → `Ap`
- mapping [GEN_PC_P_AP_02_INIT_TOLERANCE](../../mappings/GEN_PC_P_AP_02_INIT_TOLERANCE.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_AP_03_detailordernoMaterial_to_Reference_autoAP5](../../mappings/GEN_FI_P_AP_03_detailordernoMaterial_to_Reference_autoAP5.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_Update_AdjustVat](../../mappings/GEN_FI_P_Update_AdjustVat.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_STATUS2_IB_autoAP](../../mappings/GEN_FI_P_STATUS2_IB_autoAP.md) - จาก `-` → `Inbounddelivery`

### F_09_01_02_Update_return_Outstanding_IB

```
action-handler-ejbs name=F_09_01_02_Update_return_Outstanding_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_09_04_IB_Update_Return_unit","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=return_IB
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=return_IB condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("IB") facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")$*$model#model#setpredefinemodel#F_09_04_IB_Update_Return_unit[RT]returnactionmain[ERT]
```

- mapping [F_09_04_IB_Update_Return_unit](../../mappings/F_09_04_IB_Update_Return_unit.md) - จาก `-` → `Inbounddelivery`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_PC_006.xml`

```
bpbd-view
  businessprocess name=GEN_PC_006
```

## ตัวกรอง worklist

`GEN_PC_006.xml`

```
workflow-filter
  business-process name=GEN_PC_006
    flows
      flow flow-id=1
      flow flow-id=5
      flow flow-id=4
        filter-attribute doc-id=1004
          filter-attribute-member businessdocument-from=IB5 data-type=red.inf.inbounddelivery.inbounddelivery.InbounddeliveryModel flow-destination=5,7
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
        filter-attribute doc-id=2004
          filter-attribute-member businessdocument-from=IB5 data-type=red.inf.inbounddelivery.inbounddelivery.InbounddeliveryModel flow-destination=8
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
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_006.xml`
- accept: roles `BS_by_system` → flow 4,8,9,10
- accept: roles `GEN_PC_006_A1` → flow 1,300007,300009,3000010,3000011
- accept: roles `Super_GEN_PC_006_A11` → flow 11,300007,300009,3000010,3000011
- accept: roles `Super_GEN_PC_006_A5` → flow 5,300007,300009,3000010,3000011
- accept: roles `Super_GEN_PC_006_A7` → flow 7,300007,300009,3000010,3000011
- accept: roles `Super_GEN_PC_006_A8` → flow 8,300007,300009,3000010,3000011
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,7,8,6,11,9,10,300007,300009,3000010,3000011

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_PC_006.xml`
- accept: roles `GEN_PC_006_A1_U` → flow 1,300007,300009,3000010,3000011
- accept: roles `Super_GEN_PC_006_A10_U` → flow 10,300007,300009,3000010,3000011
- accept: roles `Super_GEN_PC_006_A4_U` → flow 4,300007,300009,3000010,3000011
- accept: roles `Super_GEN_PC_006_A5_U` → flow 5,300007,300009,3000010,3000011
- accept: roles `Super_GEN_PC_006_A8_U` → flow 8,300007,300009,3000010,3000011
- accept: roles `Super_GEN_PC_006_A9_U` → flow 9,300007,300009,3000010,3000011
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,8,9,10,300007,300009,3000010,3000011

