# BP GEN_SD_002_Outbound

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_SD_002_Outbound.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== GEN_SD_002_Outbound [gen]
  [1] สร้างใบส่งสินค้า | act=newFrom | src=OB([INITIAL]),SO(active1)@GEN_SD_001,SO(active2)@GEN_SD_001,SO(active4)@GEN_SD_001,SO(successAR1)@GEN_SD_001,SO(successAR2)@GEN_SD_001,SO(active1P)@GEN_SD_001,SO(active2P)@GEN_SD_001,SO(successAR1P)@GEN_SD_001,SO(active4P)@GEN_SD_001,SO(successAR2P)@GEN_SD_001 | scr=OB/create | ejb=OutbounddeliveryFacade.create,OutbounddeliveryFacade.update
  [2] ใบส่งสินค้า (Auto ทันที) | act=confirm | src=OB(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.Update_RefOrderKey_Serialnumber
  [4] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new1),OB(new3) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,ApproveFacade.create
  [5] แก้ไขใบส่งสินค้า | act=update | src=OB(new1) | scr=OB/create | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
  [6] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,ApproveFacade.create
  [9] อนุมัติใบส่งสินค้าที่ติด Tolerance | act=approve | src=OB(approvestate),OB(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList
  [8] Auto ยืนยันใบส่งสินค้า | act=confirm | src=OB(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentOB
  [18] แก้ไขใบส่งสินค้า | act=update | src=OB(new3) | scr=OB/create | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.update,PluginControllerFacade.Update_RefOrderKey_Serialnumber
  [10] ยืนยันใบส่งสินค้าที่ผ่านการอนุมัติ Tolerance | act=waitstate | src=OB(wait_gi) | scr=/ | ejb=WFControllerFacade.waitstate
  [11] ส่งสินค้าจากการขาย | act=waitstate | src=OB(wait_gi) | scr=/ | ejb=WFControllerFacade.waitstate
  [12] ส่งสินค้าจากการขายฝาก | act=waitstate | src=OB(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [13] ขายสินค้าฝาก | act=waitstate | src=OB(active2) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] settle บางส่วน | act=waitstate | src=OB(success1st) | scr=/ | ejb=WFControllerFacade.waitstate
  [14] เบิกสินค้าเพื่อขาย | act=waitstate | src=OB(success2st) | scr=/ | ejb=WFControllerFacade.waitstate
  [15] Auto ปรับปรุงใบส่งสินค้า(สำเร็จ) | act=confirm | src=OB(success_gi) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentOB
  [16] Auto ปรับปรุงใบส่งสินค้า(ไม่สำเร็จ) | act=confirm | src=OB(unsuccess_gi) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_M_changeStateSO_OB

```
action-handler-ejbs name=GEN_FI_M_changeStateSO_OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_1",new String("active2P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=active2P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_2",new String("successAR2P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=successAR2P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_3",new String("successOBP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successOBP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","(red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")}
      process ⇒ $P..{"state_4",new String("active4P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active4P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","(red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_5",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_6",new String("successAR1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=successAR1P
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=active2P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2P
  handler-ejb action=changeStateWFDIList actionname=successAR2P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successAR2P
  handler-ejb action=changeStateWFDIList actionname=successOBP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successOBP
  handler-ejb action=changeStateWFDIList actionname=active4P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","(red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")$*$state#string#Const#active4P
  handler-ejb action=changeStateWFDIList actionname=active1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","(red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=successAR1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAR1P
```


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


### GEN_PC_OB_UNDO_STATE_SO

```
action-handler-ejbs name=GEN_PC_OB_UNDO_STATE_SO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_1",new String("active2P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=active2P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_2",new String("active2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_3",new String("successAR2P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successAR2P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_4",new String("successAR2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=successAR2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"quantity\") && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_5",new String("successOB")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=successOB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")}
      process ⇒ $P..{"state_6",new String("active4P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=active4P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")}
      process ⇒ $P..{"state_7",new String("active4")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=active4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_8",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_9",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_10",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",(new Integer(0))}
      process ⇒ $P..{"refList_11",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_11",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_11|refList_11|state_11 orderno=12 returnkey=active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_12",(new Integer(0))}
      process ⇒ $P..{"refList_12",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_12",new String("successAR1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_12|refList_12|state_12 orderno=13 returnkey=successAR1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_13",(new Integer(0))}
      process ⇒ $P..{"refList_13",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_13",new String("successAR1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_13|refList_13|state_13 orderno=14 returnkey=successAR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_14",(new Integer(0))}
      process ⇒ $P..{"refList_14",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_14",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_14|refList_14|state_14 orderno=15 returnkey=success
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=active2P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2P
  handler-ejb action=changeStateWFDIList actionname=active2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2
  handler-ejb action=changeStateWFDIList actionname=successAR2P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successAR2P
  handler-ejb action=changeStateWFDIList actionname=successAR2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successAR2
  handler-ejb action=changeStateWFDIList actionname=successOB condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"quantity\") [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successOB
  handler-ejb action=changeStateWFDIList actionname=active4P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")$*$state#string#Const#active4P
  handler-ejb action=changeStateWFDIList actionname=active4 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")$*$state#string#Const#active4
  handler-ejb action=changeStateWFDIList actionname=active1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=active1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()==0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=successAR1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAR1P
  handler-ejb action=changeStateWFDIList actionname=successAR1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\")).size()!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAR1
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
```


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

### FT_19_09_01_OB_CreateGoldpaidGPSProcess_undo

```
action-handler-ejbs name=FT_19_09_01_OB_CreateGoldpaidGPSProcess_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_01_GX_OB_CREATE_GPS_Revert","GoldpaidstockFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (::RED:DATAFROM::.getString("movementtypeCode").equals("OB-25") || ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-26")) && red.util.script.REDScriptCalculate.getQueryData($F, "select txno from goldpaidstockgoldpaidstock where movementtypecode="+red.kernel.dao.SQLTools.SQLString("GPS-02")+" and status="+red.kernel.dao.SQLTools.SQLString("success")+" and refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("refDocNo")) + " and flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) , "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldpaidstockFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_GPS_revert
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS_revert"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_01_GX_OB_Update_GPS_AfterCreate","GoldpaidstockFacade",$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS_revert"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS_revert"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_GPS_revert"} != null && $F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS_revert"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldpaidstockFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS_revert"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS_revert"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_GOLDX_001_GPS")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_GPS_revert"} != null && $F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS_revert"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_GPS
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_GPS_revert condition=([RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-25") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-26")) [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select txno from goldpaidstockgoldpaidstock where movementtypecode="+red.kernel.dao.SQLTools.SQLString("GPS-02")+" and status="+red.kernel.dao.SQLTools.SQLString("success")+" and refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("refDocNo")) + " and flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) , "").size()>0 facade=GoldpaidstockFacade parameter=model#model#setpredefinemodel#F_19_12_01_GX_OB_CREATE_GPS_Revert[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=afterCreate condition=[RTV]Create_GPS_revert[ERTV] != null [AND] [RT]Create_GPS_revert[ERT].getProperty("txNo") != null facade=GoldpaidstockFacade parameter=oldTxNo#String#System#[RT]Create_GPS_revert[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_12_01_GX_OB_Update_GPS_AfterCreate[RT]Create_GPS_revert[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_GPS condition=[RTV]Create_GPS_revert[ERTV] != null [AND] [RT]Create_GPS_revert[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_GPS_revert[ERT].getString("txType")$*$txNo#string#System#[RT]Create_GPS_revert[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_GOLDX_001_GPS
```

- mapping [F_19_12_01_GX_OB_CREATE_GPS_Revert](../../mappings/F_19_12_01_GX_OB_CREATE_GPS_Revert.md) - จาก `-` → `Goldpaidstock`
- mapping [F_19_12_01_GX_OB_Update_GPS_AfterCreate](../../mappings/F_19_12_01_GX_OB_Update_GPS_AfterCreate.md) - จาก `-` → `Goldpaidstock`

### FT_19_09_01_OB_CreateGoldpaidGPSProcess

```
action-handler-ejbs name=FT_19_09_01_OB_CreateGoldpaidGPSProcess
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_01_GX_OB_CREATE_GPS","GoldpaidstockFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-25") || ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-26")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldpaidstockFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_GPS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_01_GX_OB_Update_GPS_AfterCreate","GoldpaidstockFacade",$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_GPS"} != null && $F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldpaidstockFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_GOLDX_001_GPS")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_GPS"} != null && $F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_GPS
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_GPS condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-25") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-26") facade=GoldpaidstockFacade parameter=model#model#setpredefinemodel#F_19_12_01_GX_OB_CREATE_GPS[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=afterCreate condition=[RTV]Create_GPS[ERTV] != null [AND] [RT]Create_GPS[ERT].getProperty("txNo") != null facade=GoldpaidstockFacade parameter=oldTxNo#String#System#[RT]Create_GPS[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_12_01_GX_OB_Update_GPS_AfterCreate[RT]Create_GPS[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_GPS condition=[RTV]Create_GPS[ERTV] != null [AND] [RT]Create_GPS[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_GPS[ERT].getString("txType")$*$txNo#string#System#[RT]Create_GPS[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_GOLDX_001_GPS
```

- mapping [F_19_12_01_GX_OB_CREATE_GPS](../../mappings/F_19_12_01_GX_OB_CREATE_GPS.md) - จาก `-` → `Goldpaidstock`
- mapping [F_19_12_01_GX_OB_Update_GPS_AfterCreate](../../mappings/F_19_12_01_GX_OB_Update_GPS_AfterCreate.md) - จาก `-` → `Goldpaidstock`

### FT_66_02_01_Create_Giassets_From_OB

```
action-handler-ejbs name=FT_66_02_01_Create_Giassets_From_OB
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("AA_P_006_Update_Outbounddelivery_Is_Asset","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_OB_asset
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("AA_P_002_Create_GiAssets_By_Outbounddelivery","GiassetsFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("AssetItem").size()>0 && ($VG.getString("GEN_SD_002_AUTO_CREATE_GIASSETS_MOVEMENTTYPE").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") >= 0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiassetsFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_Giassets
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GiassetsFacade", $RETURN_EXEC.{"Create_Giassets"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GiassetsFacade", $RETURN_EXEC.{"Create_Giassets"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_AS_003_giassets")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Giassets"} != null && $F.{"GiassetsFacade", $RETURN_EXEC.{"Create_Giassets"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=changeState_FLOW
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST($F.{"GiassetsFacade", $RETURN_EXEC.{"Create_Giassets"}.getProperty("refTxNo")}.getProperty("AssetItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","true")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("AA_P_003_Update_Status_Assets_Outbound","OutbounddeliveryFacade",LIST($F.{"GiassetsFacade", $RETURN_EXEC.{"Create_Giassets"}.getProperty("refTxNo")}.getProperty("AssetItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","true"),$F.{"GiassetsFacade", $RETURN_EXEC.{"Create_Giassets"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Giassets"} != null && $F.{"GiassetsFacade", $RETURN_EXEC.{"Create_Giassets"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=update_OB_assetsStatus
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_OB_asset facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#AA_P_006_Update_Outbounddelivery_Is_Asset[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_Giassets condition=[RT]returnactionmain[ERT].getProperty("AssetItem").size()>0 [AND] ($VG.getString("GEN_SD_002_AUTO_CREATE_GIASSETS_MOVEMENTTYPE").indexOf("("+$P.getProperty("model").getString("movementtypeCode")+")") >= 0) facade=GiassetsFacade parameter=model#model#setpredefinemodel#AA_P_002_Create_GiAssets_By_Outbounddelivery[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=changeState_FLOW condition=[RTV]Create_Giassets[ERTV] != null [AND] [RT]Create_Giassets[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_Giassets[ERT].getString("txType")$*$txNo#string#System#[RT]Create_Giassets[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AS_003_giassets
  handler-ejb action=update actionname=update_OB_assetsStatus condition=[RTV]Create_Giassets[ERTV] != null [AND] [RT]Create_Giassets[ERT].getProperty("txNo") != null facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]Create_Giassets[ERT].getProperty("AssetItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","true")$*$model#model#setpredefinemodel#AA_P_003_Update_Status_Assets_Outbound[RT]Create_Giassets[ERT]
```

- mapping [AA_P_006_Update_Outbounddelivery_Is_Asset](../../mappings/AA_P_006_Update_Outbounddelivery_Is_Asset.md) - จาก `-` → `Outbounddelivery`
- mapping [AA_P_002_Create_GiAssets_By_Outbounddelivery](../../mappings/AA_P_002_Create_GiAssets_By_Outbounddelivery.md) - จาก `-` → `Giassets`
- mapping [AA_P_003_Update_Status_Assets_Outbound](../../mappings/AA_P_003_Update_Status_Assets_Outbound.md) - จาก `-` → `Outbounddelivery`

### F_SD_10_02_revertOutstanding_SO

```
action-handler-ejbs name=F_SD_10_02_revertOutstanding_SO
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_11_02_So_Update_RevertReceive_unit","SaleorderFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_reverseReceive_unit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_OB_notAR3_revert","OutbounddeliveryFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=notAR3_revert
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_3",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) && (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_4",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && !($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_5",new String("successAR1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=successAR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")}
      process ⇒ $P..{"state_6",new String("active4")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=active4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_7",new String("active2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=active2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) && (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_8",new String("active2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=active2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && !($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")}
      process ⇒ $P..{"state_9",new String("successAR2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=successAR2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successOB\")")}
      process ⇒ $P..{"state_10",new String("active2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=active2_sucOB
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_reverseReceive_unit condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=SaleorderFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")$*$model#model#setpredefinemodel#F_11_02_So_Update_RevertReceive_unit[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=notAR3_revert condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_OB_notAR3_revert[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) [AND] (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=successAR1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] !($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")$*$state#string#Const#successAR1
  handler-ejb action=changeStateWFDIList actionname=active4 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active4\"))")$*$state#string#Const#active4
  handler-ejb action=changeStateWFDIList actionname=active2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2
  handler-ejb action=changeStateWFDIList actionname=active2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) [AND] (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#active2
  handler-ejb action=changeStateWFDIList actionname=successAR2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] !($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")==0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active2\"))")$*$state#string#Const#successAR2
  handler-ejb action=changeStateWFDIList actionname=active2_sucOB condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successOB\")")$*$state#string#Const#active2
```

- mapping [F_11_02_So_Update_RevertReceive_unit](../../mappings/F_11_02_So_Update_RevertReceive_unit.md) - จาก `-` → `Saleorder`
- mapping [GEN_PC_P_OB_notAR3_revert](../../mappings/GEN_PC_P_OB_notAR3_revert.md) - จาก `-` → `Outbounddelivery`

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

### F_SD_10_01_Outstanding_SO

```
action-handler-ejbs name=F_SD_10_01_Outstanding_SO
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_11_01_So_Update_Receive_unit","SaleorderFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_receive_unit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_OB_notAR3","OutbounddeliveryFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=changeStateOB_SOAR2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 && ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1P\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4P\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1P\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2P\"))")}
      process ⇒ $P..{"state_3",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=CHANGE_STATE_SO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 && ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active2\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active2P\"))")}
      process ⇒ $P..{"state_4",new String("successOB")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=CHANGE_STATE_SO1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success")}
    and-condition
      condition ⇒ GETSUMVALUE(::RED:DATAFROM::.getProperty("MaterialItem"), "status")==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_5|state_5 orderno=6 returnkey=changeState_OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1P\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4P\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1P\") || $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2P\")")}
      process ⇒ $P..{"state_6",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("refDocNo").indexOf("LD:M00")>=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=dealer_close_SO
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_receive_unit condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=SaleorderFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")$*$model#model#setpredefinemodel#F_11_01_So_Update_Receive_unit[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=changeStateOB_SOAR2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_OB_notAR3[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_SO condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 [AND] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1P\")[OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4P\")[OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1P\")[OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2P\"))")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_SO1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 [AND] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active2\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active2P\"))")$*$state#string#Const#successOB
  handler-ejb action=changeStateWFDIList actionname=changeState_OB condition=GETSUMVALUE([RT]returnactionmain[ERT].getProperty("MaterialItem"), "status")==0 facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT],"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=dealer_close_SO condition=[RT]returnactionmain[ERT].getString("refDocNo").indexOf("LD:M00")>=0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2\") [OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1P\")[OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active4P\")[OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR1P\")[OR] $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successAR2P\")")$*$state#string#Const#success
```

- mapping [F_11_01_So_Update_Receive_unit](../../mappings/F_11_01_So_Update_Receive_unit.md) - จาก `-` → `Saleorder`
- mapping [GEN_PC_P_OB_notAR3](../../mappings/GEN_PC_P_OB_notAR3.md) - จาก `-` → `Outbounddelivery`

### GEN_SD_M_autoAR_by_OB

```
action-handler-ejbs name=GEN_SD_M_autoAR_by_OB
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_autoAR_by_OB","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("araptype").equals("ready") && GETSUMVALUE(::RED:DATAFROM::.getProperty("MaterialItem"), "status")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=autoAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_AR_01_Reference_to_Material","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=groupMaterialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_INITIAL_AR_CalMatItem","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=calMaterialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AR_03_detailordernoMaterial_to_Reference","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=detailMat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AR_AfterCreate_notGroup_autoAR","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=sumHeader
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat_AR","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=adjustVat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_7",$CURRENTUSERID}
      process ⇒ $P..{"txType_7",$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_7",$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_7",new String("new")}
      process ⇒ $P..{"bpName_7",new String("GEN_FI_005_AR3")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo") != null && !(::RED:DATAFROM::.getString("movementtypeCode").equals("OB-04") || ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-05"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_7|txType_7|txNo_7|state_7|bpName_7 orderno=8 returnkey=flowAR3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_8",$CURRENTUSERID}
      process ⇒ $P..{"txType_8",$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_8",$F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_8",new String("new")}
      process ⇒ $P..{"bpName_8",new String("GEN_FI_005_AR4")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo") != null && (::RED:DATAFROM::.getString("movementtypeCode").equals("OB-04") || ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-05"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_8|txType_8|txNo_8|state_8|bpName_8 orderno=9 returnkey=flowAR4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_9",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STATUS2_OB5_auto_AR5","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_9|model_9 orderno=10 returnkey=ob_status
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_10",LIST( $F.getModels( "OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_10",new String("active1P")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo") != null && !(::RED:DATAFROM::.getString("movementtypeCode").equals("OB-04") || ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-05"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_11",LIST( $F.getModels( "OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_11",new String("active2P")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoAR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"autoAR"}.getProperty("refTxNo")}.getProperty("txNo") != null && (::RED:DATAFROM::.getString("movementtypeCode").equals("OB-04") || ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-05"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_11|refList_11|state_11 orderno=12 returnkey=active2P
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=autoAR condition=[RT]returnactionmain[ERT].getString("araptype").equals("ready") [AND] GETSUMVALUE([RT]returnactionmain[ERT].getProperty("MaterialItem"), "status")!=0 facade=ArFacade parameter=model#model#setpredefinemodel#GEN_SD_P_autoAR_by_OB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=groupMaterialItem condition=[RTV]autoAR[ERTV] != null [AND] [RT]autoAR[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]autoAR[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_AR_01_Reference_to_Material[RT]autoAR[ERT]
  handler-ejb action=update actionname=calMaterialItem condition=[RTV]autoAR[ERTV] != null [AND] [RT]autoAR[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]autoAR[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_INITIAL_AR_CalMatItem[RT]autoAR[ERT]
  handler-ejb action=update actionname=detailMat condition=[RTV]autoAR[ERTV] != null [AND] [RT]autoAR[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]autoAR[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_AR_03_detailordernoMaterial_to_Reference[RT]autoAR[ERT]
  handler-ejb action=update actionname=sumHeader condition=[RTV]autoAR[ERTV] != null [AND] [RT]autoAR[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]autoAR[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_AR_AfterCreate_notGroup_autoAR[RT]autoAR[ERT]
  handler-ejb action=update actionname=adjustVat condition=[RTV]autoAR[ERTV] != null [AND] [RT]autoAR[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]autoAR[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat_AR[RT]autoAR[ERT]
  handler-ejb action=createDIPI actionname=flowAR3 condition=[RTV]autoAR[ERTV] != null [AND] [RT]autoAR[ERT].getProperty("txNo") != null [AND] !([RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-04") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-05")) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]autoAR[ERT].getString("txType")$*$txNo#string#System#[RT]autoAR[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR3
  handler-ejb action=createDIPI actionname=flowAR4 condition=[RTV]autoAR[ERTV] != null [AND] [RT]autoAR[ERT].getProperty("txNo") != null [AND] ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-04") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-05")) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]autoAR[ERT].getString("txType")$*$txNo#string#System#[RT]autoAR[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR4
  handler-ejb action=update actionname=ob_status condition=[RTV]autoAR[ERTV] != null [AND] [RT]autoAR[ERT].getProperty("txNo") != null facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_STATUS2_OB5_auto_AR5[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=active1P condition=[RTV]autoAR[ERTV] != null [AND] [RT]autoAR[ERT].getProperty("txNo") != null [AND] !([RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-04") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-05")) facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "OutbounddeliveryFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=active2P condition=[RTV]autoAR[ERTV] != null [AND] [RT]autoAR[ERT].getProperty("txNo") != null [AND] ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-04") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-05")) facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "OutbounddeliveryFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active2P
```

- mapping [GEN_SD_P_autoAR_by_OB](../../mappings/GEN_SD_P_autoAR_by_OB.md) - จาก `-` → `Ar`
- mapping [GEN_PC_P_AR_01_Reference_to_Material](../../mappings/GEN_PC_P_AR_01_Reference_to_Material.md) - จาก `-` → `Ar`
- mapping [GEN_FI_INITIAL_AR_CalMatItem](../../mappings/GEN_FI_INITIAL_AR_CalMatItem.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_AR_03_detailordernoMaterial_to_Reference](../../mappings/GEN_FI_P_AR_03_detailordernoMaterial_to_Reference.md) - จาก `-` → `Ar`
- mapping [GEN_FI_AR_AfterCreate_notGroup_autoAR](../../mappings/GEN_FI_AR_AfterCreate_notGroup_autoAR.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_Update_AdjustVat_AR](../../mappings/GEN_FI_P_Update_AdjustVat_AR.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_STATUS2_OB5_auto_AR5](../../mappings/GEN_FI_P_STATUS2_OB5_auto_AR5.md) - จาก `-` → `Outbounddelivery`

### LOAD_GI_UNPOSSTOCK_OUB

```
action-handler-ejbs name=LOAD_GI_UNPOSSTOCK_OUB
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GiFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_SD_LOAD_GI","GiFacade",$F.getModel("GiFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=loadGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_2",new String("MacostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("MacostFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("MacostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("MacostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_17_05_01_CreateMCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2 orderno=3 returnkey=MAcost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",$P.clone()}
      process ⇒ $P..{"actionmainMD_3",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_3",new String("StcostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_3",new String("StcostFacade")}
      process ⇒ $P..{"aPostingMapFrom_3",new String("StcostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_3",new String("StcostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_3",new String("F_18_05_01_CreateSCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_3|actionmainMD_3|aPostTxFacade_3|aPostingFacade_3|aPostingMapFrom_3|aPostingMapTo_3|aPredefineNameRevert_3 orderno=4 returnkey=STcost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_4",$P.clone()}
      process ⇒ $P..{"actionmainMD_4",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_4",new String("StockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_4",new String("PoststockFacade")}
      process ⇒ $P..{"aPostingMapFrom_4",new String("StockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_4",new String("PoststockMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_4",new String("F_19_05_01_CreateSTU_Revert_GR_GI")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_4|actionmainMD_4|aPostTxFacade_4|aPostingFacade_4|aPostingMapFrom_4|aPostingMapTo_4|aPredefineNamePost_4 orderno=5 returnkey=Stock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_5",$P.clone()}
      process ⇒ $P..{"actionmainMD_5",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_5",new String("MacostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_5",new String("MacostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_5",new String("MacostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_5",new String("MacostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_5",new String("F_17_05_01_CreateMCCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_5|actionmainMD_5|aPostTxFacade_5|aPostingFacade_5|aPostingMapFrom_5|aPostingMapTo_5|aPredefineNameRevert_5 orderno=6 returnkey=MacostCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_6",$P.clone()}
      process ⇒ $P..{"actionmainMD_6",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_6",new String("StcostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_6",new String("StcostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_6",new String("StcostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_6",new String("StcostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_6",new String("F_18_05_01_CreateSCCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_6|actionmainMD_6|aPostTxFacade_6|aPostingFacade_6|aPostingMapFrom_6|aPostingMapTo_6|aPredefineNameRevert_6 orderno=7 returnkey=StcostCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_7",$P.clone()}
      process ⇒ $P..{"actionmainMD_7",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_7",new String("StockcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_7",new String("PoststockcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_7",new String("StockcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_7",new String("PoststockcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_7",new String("F_19_05_01_CreateSTCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_7|actionmainMD_7|aPostTxFacade_7|aPostingFacade_7|aPostingMapFrom_7|aPostingMapTo_7|aPredefineNamePost_7 orderno=8 returnkey=PoststockCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM outbounddeliveryoutbounddelivery a, gigi b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_8",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=undo_GR
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=loadGI facade=GiFacade parameter=oldTxNo#String#System#$F.getModel("GiFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_PC_SD_LOAD_GI[RT]returnactionmain[ERT]
  handler-ejb action=doCancelPostingProcess actionname=MAcost condition=!($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]loadGI[ERT]$*$aPostTxFacade#string#Const#MacostupdateFacade$*$aPostingFacade#string#Const#MacostFacade$*$aPostingMapFrom#string#Const#MacostupdateModel$*$aPostingMapTo#string#Const#MacostMovementModels$*$aPredefineNameRevert#string#Const#F_17_05_01_CreateMCU_Revert_GR_GI
  handler-ejb action=doCancelPostingProcess actionname=STcost condition=!($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]loadGI[ERT]$*$aPostTxFacade#string#Const#StcostupdateFacade$*$aPostingFacade#string#Const#StcostFacade$*$aPostingMapFrom#string#Const#StcostupdateModel$*$aPostingMapTo#string#Const#StcostMovementModels$*$aPredefineNameRevert#string#Const#F_18_05_01_CreateSCU_Revert_GR_GI
  handler-ejb action=doCancelPostingProcess actionname=Stock facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]loadGI[ERT]$*$aPostTxFacade#string#Const#StockupdateFacade$*$aPostingFacade#string#Const#PoststockFacade$*$aPostingMapFrom#string#Const#StockupdateModel$*$aPostingMapTo#string#Const#PoststockMovementModels$*$aPredefineNamePost#string#Const#F_19_05_01_CreateSTU_Revert_GR_GI
  handler-ejb action=doCancelPostingProcess actionname=MacostCompany condition=!([RT]loadGI[ERT].getProperty("flow_refdoctype").equals("TSO") [AND] $F.{"TransferstockFacade",[RT]loadGI[ERT].getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) [AND] ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]loadGI[ERT]$*$aPostTxFacade#string#Const#MacostcompanyupdateFacade$*$aPostingFacade#string#Const#MacostcompanyFacade$*$aPostingMapFrom#string#Const#MacostcompanyupdateModel$*$aPostingMapTo#string#Const#MacostcompanyMovementModels$*$aPredefineNameRevert#string#Const#F_17_05_01_CreateMCCU_Revert_GR_GI
  handler-ejb action=doCancelPostingProcess actionname=StcostCompany condition=!([RT]loadGI[ERT].getProperty("flow_refdoctype").equals("TSO") [AND] $F.{"TransferstockFacade",[RT]loadGI[ERT].getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) [AND] ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]loadGI[ERT]$*$aPostTxFacade#string#Const#StcostcompanyupdateFacade$*$aPostingFacade#string#Const#StcostcompanyFacade$*$aPostingMapFrom#string#Const#StcostcompanyupdateModel$*$aPostingMapTo#string#Const#StcostcompanyMovementModels$*$aPredefineNameRevert#string#Const#F_18_05_01_CreateSCCU_Revert_GR_GI
  handler-ejb action=doCancelPostingProcess actionname=PoststockCompany condition=!([RT]loadGI[ERT].getProperty("flow_refdoctype").equals("TSO") [AND] $F.{"TransferstockFacade",[RT]loadGI[ERT].getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]loadGI[ERT]$*$aPostTxFacade#string#Const#StockcompanyupdateFacade$*$aPostingFacade#string#Const#PoststockcompanyFacade$*$aPostingMapFrom#string#Const#StockcompanyupdateModel$*$aPostingMapTo#string#Const#PoststockcompanyMovementModels$*$aPredefineNamePost#string#Const#F_19_05_01_CreateSTCU_Revert_GR_GI
  handler-ejb action=changeStateWFDIList actionname=undo_GR facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM outbounddeliveryoutbounddelivery a, gigi b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")$*$state#string#Const#cancel
```

- mapping [GEN_PC_SD_LOAD_GI](../../mappings/GEN_PC_SD_LOAD_GI.md) - จาก `-` → `Gi`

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

### GEN_SD_002_ChangeState_success

```
action-handler-ejbs name=GEN_SD_002_ChangeState_success
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-20") || ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-21") || ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-23") || ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-20-1") || ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-21-1") || ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-23-1") || ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-01-2") || ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-25") || ::RED:DATAFROM::.getString("movementtypeCode").equals("OB-26")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_1|state_1 orderno=2 returnkey=changestateOB_not_create_ar
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=changestateOB_not_create_ar condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-20") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-21") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-23") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-20-1") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-21-1") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-23-1") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-01-2") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-25") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("OB-26") facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT],"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#success
```


### GOLDX_TRADE_M_006_CreateTSO_From_OB

```
action-handler-ejbs name=GOLDX_TRADE_M_006_CreateTSO_From_OB
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GOLDX_TRADE_P_006_CreateTSO_From_OB","TransferstockFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ($VG.getString("MOVEMENTTYPE_OB_TRADEX_CREATETSO").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")>-1)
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
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ($VG.getString("MOVEMENTTYPE_OB_TRADEX_CREATETSO").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")>-1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createFlowTSO
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createTSO condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ($VG.getString("MOVEMENTTYPE_OB_TRADEX_CREATETSO").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")>-1) facade=TransferstockFacade parameter=model#model#setpredefinemodel#GOLDX_TRADE_P_006_CreateTSO_From_OB[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createFlowTSO condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ($VG.getString("MOVEMENTTYPE_OB_TRADEX_CREATETSO").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")>-1) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("TransferstockFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_GOLDX_002_TransferStock
```

- mapping [GOLDX_TRADE_P_006_CreateTSO_From_OB](../../mappings/GOLDX_TRADE_P_006_CreateTSO_From_OB.md) - จาก `-` → `Transferstock`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_SD_002_Outbound.xml`

```
bpbd-view
  businessprocess name=GEN_SD_002_Outbound
```

## ตัวกรอง worklist

`GEN_SD_002_Outbound.xml`

```
workflow-filter
  business-process name=GEN_SD_002_Outbound
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=OB data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel flow-destination=4,5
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
      flow flow-id=1
      flow flow-id=4
        filter-attribute doc-id=1004
          filter-attribute-member businessdocument-from=OB data-type=red.inf.outbounddelivery.outbounddelivery.OutbounddeliveryModel flow-destination=9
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
        filter-attribute doc-id=1009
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
      flow flow-id=8
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SD_002_Outbound.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,6,8,15,16,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `BS_by_system` → flow 2,6,8,15,16
- accept: roles `GEN_SD_002_A1` → flow 1,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `GEN_SD_002_A10` → flow 300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `GEN_SD_002_A4` → flow 4,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `GEN_SD_002_A5` → flow 5,18,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `GEN_SD_002_A9` → flow 9,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_OUTBOUND_A1` → flow 1,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_Outbound_A18` → flow 18,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_OUTBOUND_A4` → flow 4,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_OUTBOUND_A5` → flow 5,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_OUTBOUND_A9` → flow 9,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,9,18,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_SD_002_Outbound.xml`
- accept: roles `Super_GEN_SD_002_Outbound_A15_U` → flow 15,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_Outbound_A15_U` → flow 15,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_Outbound_A16_U` → flow 16,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_Outbound_A18_U` → flow 18,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_Outbound_A2_U` → flow 2,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_Outbound_A4_U` → flow 4,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_Outbound_A5_U` → flow 5,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_Outbound_A5_U` → flow 5,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_Outbound_A6_U` → flow 6,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_Outbound_A8_U` → flow 8,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_GEN_SD_002_Outbound_A9_U` → flow 9,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026
- accept: roles `Super_SUPER_FLOW` → flow 2,4,6,9,8,18,15,16,1,5,300008,300009,3000010,3000011,3000013,3000021,3000017,3000018,3000019,3000022,3000024,3000026

