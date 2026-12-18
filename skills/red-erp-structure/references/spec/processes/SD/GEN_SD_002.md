# BP GEN_SD_002

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_SD_002.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== GEN_SD_002 [gen]
  [1] สร้างใบส่งสินค้า | act=newFrom | src=OB([INITIAL]),SO(active1)@GEN_SD_001,SO(active2)@GEN_SD_001,SO(successAR1)@GEN_SD_001,SO(active4)@GEN_SD_001,SO(successAR2)@GEN_SD_001 | scr=OB/create | ejb=OutbounddeliveryFacade.create,OutbounddeliveryFacade.update
  [2] ใบส่งสินค้า (Auto ทันที) | act=confirm | src=OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [4] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new1) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,ApproveFacade.create,WFControllerFacade.changeStateWFDIList
  [5] แก้ไขใบส่งสินค้า | act=update | src=OB(new1) | scr=OB/create | ejb=OutbounddeliveryFacade.update
  [6] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new2) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [9] อนุมัติใบส่งสินค้าที่ติด Tolerance | act=approve | src=OB(approvestate) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [10] ยืนยันใบส่งสินค้าที่ผ่านการอนุมัติ Tolerance | act=confirm | src=OB(active) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [11] ส่งสินค้าจากการขาย | act=waitstate | src=OB(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [12] รับคืนสินค้าจากการขาย | act=waitstate | src=OB(active2) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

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

### GEN_SD_CREATE_GI

```
action-handler-ejbs name=GEN_SD_CREATE_GI
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_UPDATE_OUTBOUNDDELIVERY","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateOB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_GI_BY_OB","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels($P.getProperty("model").getString("movementtypeCode"),((Models)$P.getProperty("model").getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_2 orderno=3 returnkey=createGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_MM_002_GI")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels($P.getProperty("model").getString("movementtypeCode"),((Models)$P.getProperty("model").getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=createFlowGI
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateOB facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_SD_UPDATE_OUTBOUNDDELIVERY[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=createGI condition=red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels($P.getProperty("model").getString("movementtypeCode"),((Models)$P.getProperty("model").getProperty("MaterialItem"))) facade=GiFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_GI_BY_OB[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=createFlowGI condition=red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels($P.getProperty("model").getString("movementtypeCode"),((Models)$P.getProperty("model").getProperty("MaterialItem"))) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGI[ERT].getString("txType")$*$txNo#string#System#[RT]createGI[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_002_GI
```

- mapping [GEN_SD_UPDATE_OUTBOUNDDELIVERY](../../mappings/GEN_SD_UPDATE_OUTBOUNDDELIVERY.md) - จาก `-` → `Outbounddelivery`
- mapping [GEN_PC_Create_GI_BY_OB](../../mappings/GEN_PC_Create_GI_BY_OB.md) - จาก `-` → `Gi`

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

### GEN_FI_FTM_006_OB_CREATE_STX

```
action-handler-ejbs name=GEN_FI_FTM_006_OB_CREATE_STX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_STX_BY_OB","SalestaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_SD_002_OB_AUTO_CREATE_STX").equals("Y") && GETSUMVALUE(::RED:DATAFROM::.getProperty("MaterialItem"), "status")>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=createSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_008_Sales_TaxInvoice")}
    and-condition
      condition ⇒ $VG.getString("GEN_SD_002_OB_AUTO_CREATE_STX").equals("Y") && GETSUMVALUE(::RED:DATAFROM::.getProperty("MaterialItem"), "status")>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createflowSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AfterCreate_STX","SalestaxinvoiceFacade",$F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_SD_002_OB_AUTO_CREATE_STX").equals("Y") && GETSUMVALUE(::RED:DATAFROM::.getProperty("MaterialItem"), "status")>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=afterCreate
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createSTX condition=$VG.getString("GEN_SD_002_OB_AUTO_CREATE_STX").equals("Y") [AND] GETSUMVALUE([RT]returnactionmain[ERT].getProperty("MaterialItem"), "status")>0  facade=SalestaxinvoiceFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_STX_BY_OB[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createflowSTX condition=$VG.getString("GEN_SD_002_OB_AUTO_CREATE_STX").equals("Y") [AND] GETSUMVALUE([RT]returnactionmain[ERT].getProperty("MaterialItem"), "status")>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_008_Sales_TaxInvoice
  handler-ejb action=update actionname=afterCreate condition=$VG.getString("GEN_SD_002_OB_AUTO_CREATE_STX").equals("Y") [AND] GETSUMVALUE([RT]returnactionmain[ERT].getProperty("MaterialItem"), "status")>0 facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#[RT]createSTX[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_AfterCreate_STX[RT]createSTX[ERT]
```

- mapping [GEN_PC_Create_STX_BY_OB](../../mappings/GEN_PC_Create_STX_BY_OB.md) - จาก `-` → `Salestaxinvoice`
- mapping [GEN_FI_AfterCreate_STX](../../mappings/GEN_FI_AfterCreate_STX.md) - จาก `-` → `Salestaxinvoice`

### GEN_SD_CREATE_GR

```
action-handler-ejbs name=GEN_SD_CREATE_GR
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_UPDATE_OUTBOUNDDELIVERY","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateOB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_GR_BY_IB","GrFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_2 orderno=3 returnkey=createGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_MM_001_GR")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=createflowGR
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=UpdateOB facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_SD_UPDATE_OUTBOUNDDELIVERY[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=createGR condition=red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),([RT]returnactionmain[ERT].getProperty("MaterialItem"))) facade=GrFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_GR_BY_IB[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=createflowGR condition=red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels([RT]returnactionmain[ERT].getString("movementtypeCode"),([RT]returnactionmain[ERT].getProperty("MaterialItem"))) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGR[ERT].getString("txType")$*$txNo#string#System#[RT]createGR[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_001_GR
```

- mapping [GEN_SD_UPDATE_OUTBOUNDDELIVERY](../../mappings/GEN_SD_UPDATE_OUTBOUNDDELIVERY.md) - จาก `-` → `Outbounddelivery`
- mapping [GEN_PC_Create_GR_BY_IB](../../mappings/GEN_PC_Create_GR_BY_IB.md) - จาก `-` → `Gr`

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

## มุมมองเอกสารใน BP (bpbdview)

`GEN_SD_002.xml`

```
bpbd-view
  businessprocess name=GEN_SD_002
```

`GEN_SD_002_Outbound.xml`

```
bpbd-view
  businessprocess name=GEN_SD_002_Outbound
```

## ตัวกรอง worklist

`GEN_SD_002.xml`

```
workflow-filter
  business-process name=GEN_SD_002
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
      flow flow-id=10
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
```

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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SD_002.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 6,2,10
- accept: roles `GEN_SD_002_A1` → flow 1
- accept: roles `GEN_SD_002_A11` → flow 11
- accept: roles `GEN_SD_002_A12` → flow 12
- accept: roles `GEN_SD_002_A4` → flow 4
- accept: roles `GEN_SD_002_A5` → flow 5
- accept: roles `GEN_SD_002_A9` → flow 9
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,9,10
- accept: roles `BS_by_system` → flow 2,6,10

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_SD_002.xml`
- accept: roles `GEN_SD_002_A2_U` → flow 2
- accept: roles `GEN_SD_002_A9_U` → flow 9
- accept: roles `Super_GEN_SD_002_A10_U` → flow 10,300007,300008,300009,3000010,3000011,3000012,3000016,3000019,3000020,3000021,3000022
- accept: roles `Super_GEN_SD_002_A1_U` → flow 1,300007,300008,300009,3000010,3000011,3000012,3000016,3000019,3000020,3000021,3000022
- accept: roles `Super_GEN_SD_002_A4_U` → flow 4,300007,300008,300009,3000010,3000011,3000012,3000016,3000019,3000020,3000021,3000022
- accept: roles `Super_GEN_SD_002_A6_U` → flow 6,300007,300008,300009,3000010,3000011,3000012,3000016,3000019,3000020,3000021,3000022
- accept: roles `Super_SUPER_FLOW` → flow 1,2,4,6,9,10,300007,300008,300009,3000010,3000011,3000012,3000016,3000019,3000020,3000021,3000022

