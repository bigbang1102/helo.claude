# BP GEN_FI_005_AR7

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_005_AR7.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_005_AR7 [General]
  [1] สร้างใบตั้งลูกหนี้ | act=newFrom | src=AR7([INITIAL]),SO(active3)@GEN_SD_001,SO(active3P)@GEN_SD_001,SO(successAR1)@GEN_SD_001,SO(successAR1P)@GEN_SD_001,VOR(active)@GEN_GGW_OverdueOrder | scr=AR7/create | ejb=ArFacade.create,ArFacade.update
  [2] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR7(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAR7
  [4] ยืนยันใบตั้งลูกหนี้ระดับที่ 1 | act=confirm | src=AR7(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAR7
  [7] แก้ไขใบตั้งลูกหนี้ระดับที่ 1 | act=update | src=AR7(wait) | scr=AR7/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
  [8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AR7(wait) | scr=AR7/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.changeStateParentAR7
  [5] ปิดใบตั้งลูกหนี้ | act=confirm | src=AR7(active),AR7(active),AR7(active),AR7(active),AR7(active),AR7(active),AR7(activeP) | scr=/ | ejb=ArFacade.getWFDIReferenceList
  [9] ยืนยันใบตั้งลูกหนี้ระดับที่ 2 | act=confirm | src=AR7(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAR7
  [11] แก้ไขใบตั้งลูกหนี้ระดับที่ 2 | act=update | src=AR7(wait1) | scr=AR7/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
  [12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AR7(wait1) | scr=AR7/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.changeStateParentAR7
  [13] ยืนยันใบตั้งลูกหนี้ระดับที่ 3 | act=confirm | src=AR7(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAR7
  [15] แก้ไขใบตั้งลูกหนี้ระดับที่ 3 | act=update | src=AR7(wait2) | scr=AR7/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update
  [16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AR7(wait2) | scr=AR7/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.changeStateParentAR7
  [18] รอปรับปรุงเจ้าหนี้ | act=waitstate | src=AR7(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AR7(success3) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_M_changeStateSO_AR7

```
action-handler-ejbs name=GEN_FI_M_changeStateSO_AR7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")}
      process ⇒ $P..{"state_1",new String("successAR1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=successAR1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 && ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\")) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")}
      process ⇒ $P..{"state_2",new String("active3P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active3P
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=successAR1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")$*$state#string#Const#successAR1P
  handler-ejb action=changeStateWFDIList actionname=active3P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 [AND] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\"))  [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")$*$state#string#Const#active3P
```


### GEN_FI_M_STATUS2_SO_AR7

```
action-handler-ejbs name=GEN_FI_M_STATUS2_SO_AR7
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STATUS2_SO_AR7","SaleorderFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=status2_SO_AR7
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=status2_SO_AR7 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=SaleorderFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")$*$model#model#setpredefinemodel#GEN_FI_P_STATUS2_SO_AR7[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_STATUS2_SO_AR7](../../mappings/GEN_FI_P_STATUS2_SO_AR7.md) - จาก `-` → `Saleorder`

### GEN_FI_M_STATUS2_VOR_AR7

```
action-handler-ejbs name=GEN_FI_M_STATUS2_VOR_AR7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"VOR\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STATUS2_VOR_AR7","GgwoverdueorderFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"VOR\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("VOR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwoverdueorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=VOR_materialitem
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=VOR_materialitem condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("VOR") facade=GgwoverdueorderFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"VOR\")")$*$model#model#setpredefinemodel#GEN_FI_P_STATUS2_VOR_AR7[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_STATUS2_VOR_AR7](../../mappings/GEN_FI_P_STATUS2_VOR_AR7.md) - จาก `-` → `Ggwoverdueorder`

### GEN_FI_M_changeStateSO_AR7_UNDO

```
action-handler-ejbs name=GEN_FI_M_changeStateSO_AR7_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")!=0 && (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!= $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size()) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")}
      process ⇒ $P..{"state_1",new String("successAR1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=successAR1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")==0 && (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!= $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size()) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")}
      process ⇒ $P..{"state_2",new String("successAR1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=successAR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")!=0 && (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")== $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size() || ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\"))) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")}
      process ⇒ $P..{"state_3",new String("active3P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active3P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")==0 && (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")== $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size() || ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\"))) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")}
      process ⇒ $P..{"state_4",new String("active3")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active3
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=successAR1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")!=0 [AND] (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!= $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size()) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")$*$state#string#Const#successAR1P
  handler-ejb action=changeStateWFDIList actionname=successAR1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")==0 [AND] (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!= $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size()) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")$*$state#string#Const#successAR1
  handler-ejb action=changeStateWFDIList actionname=active3P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")!=0 [AND] (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")== $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size() [OR] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\"))) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")$*$state#string#Const#active3P
  handler-ejb action=changeStateWFDIList actionname=active3 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")==0 [AND] (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")== $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size() [OR] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\"))) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")$*$state#string#Const#active3
```


### GEN_FI_M_STATUS2_SO_AR7_UNDO

```
action-handler-ejbs name=GEN_FI_M_STATUS2_SO_AR7_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STATUS2_SO_AR7_UNDO","SaleorderFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=status2_SO_AR7_UNDO
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=status2_SO_AR7_UNDO condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=SaleorderFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")$*$model#model#setpredefinemodel#GEN_FI_P_STATUS2_SO_AR7_UNDO[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_STATUS2_SO_AR7_UNDO](../../mappings/GEN_FI_P_STATUS2_SO_AR7_UNDO.md) - จาก `-` → `Saleorder`

### GEN_FI_M_STATUS2_VOR_AR7_UNDO

```
action-handler-ejbs name=GEN_FI_M_STATUS2_VOR_AR7_UNDO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"VOR\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STATUS2_VOR_AR7_UNDO","GgwoverdueorderFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"VOR\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("VOR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwoverdueorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=VOR_materialitem
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=VOR_materialitem condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("VOR") facade=GgwoverdueorderFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"VOR\")")$*$model#model#setpredefinemodel#GEN_FI_P_STATUS2_VOR_AR7_UNDO[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_STATUS2_VOR_AR7_UNDO](../../mappings/GEN_FI_P_STATUS2_VOR_AR7_UNDO.md) - จาก `-` → `Ggwoverdueorder`

### GEN_PC_M_Update_SO_From_AR7_UNDO

```
action-handler-ejbs name=GEN_PC_M_Update_SO_From_AR7_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_Update_SO_MaterialItem_from_AR2_UNDO","SaleorderFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_matSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")!=0 && (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!= $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size()) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")}
      process ⇒ $P..{"state_2",new String("successAR1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=successAR1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")==0 && (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!= $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size()) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")}
      process ⇒ $P..{"state_3",new String("successAR1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successAR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")!=0 && (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")== $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size() || ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\"))) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")}
      process ⇒ $P..{"state_4",new String("active3P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active3P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")==0 && (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")== $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size() || ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\"))) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")}
      process ⇒ $P..{"state_5",new String("active3")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=active3
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_matSO condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=SaleorderFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")$*$model#model#setpredefinemodel#GEN_PC_P_Update_SO_MaterialItem_from_AR2_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=successAR1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")!=0 [AND] (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!= $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size()) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")$*$state#string#Const#successAR1P
  handler-ejb action=changeStateWFDIList actionname=successAR1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")==0 [AND] (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!= $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size()) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")$*$state#string#Const#successAR1
  handler-ejb action=changeStateWFDIList actionname=active3P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")!=0 [AND] (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")== $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size() [OR] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\"))) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")$*$state#string#Const#active3P
  handler-ejb action=changeStateWFDIList actionname=active3 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 [AND] GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_amount\")==0 [AND] (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")== $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\").size() [OR] ($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\"))) [AND] (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")$*$state#string#Const#active3
```

- mapping [GEN_PC_P_Update_SO_MaterialItem_from_AR2_UNDO](../../mappings/GEN_PC_P_Update_SO_MaterialItem_from_AR2_UNDO.md) - จาก `-` → `Saleorder`

### GEN_AC_M_GL_Reverse

```
action-handler-ejbs name=GEN_AC_M_GL_Reverse
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_LoadGltx","GltxFacade",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=cancel_GLTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Reverse","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GL_REVERSE_MODE")==null || $VG.getString("GL_REVERSE_MODE").equals("REVERSE")) && $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Negative","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GL_REVERSE_MODE").equals("NEGATIVE") && $RETURN_EXEC.{"LoadGltx"} != null) && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_5 orderno=6 returnkey=CreateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=ChangeStateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is not null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=success_revert_GLTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARU_LoadARU","ArsubledgerupdateFacade",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM arsubledgerupdatearsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=LoadARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_9",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=cancel_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_10",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=success_revert_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_11",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_ARU_Reverse","ArsubledgerupdateFacade",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_11 orderno=12 returnkey=CreateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_12",$CURRENTUSERID}
      process ⇒ $P..{"txType_12",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_12",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_12",new String("new")}
      process ⇒ $P..{"bpName_12",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_12|txType_12|txNo_12|state_12|bpName_12 orderno=13 returnkey=ChangeStateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_13",(new Integer(0))}
      process ⇒ $P..{"refList_13",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_13",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_13|refList_13|state_13 orderno=14 returnkey=success_revert_h_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_14",red.mapping.Model2ModelUtil.convert("ArsubledgerupdateModel","PostarsubledgerMovementModels",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_14 orderno=15 returnkey=Unpost_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_15",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_15",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APU_LoadAPU","ApsubledgerupdateFacade",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM apsubledgerupdateapsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=update parameter-list=oldTxNo_15|model_15 orderno=16 returnkey=LoadAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_16",(new Integer(0))}
      process ⇒ $P..{"refList_16",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_16",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_16|refList_16|state_16 orderno=17 returnkey=cancel_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_17",(new Integer(0))}
      process ⇒ $P..{"refList_17",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_17",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_17|refList_17|state_17 orderno=18 returnkey=success_revert_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_18",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_APU_Reverse","ApsubledgerupdateFacade",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_18 orderno=19 returnkey=CreateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_19",$CURRENTUSERID}
      process ⇒ $P..{"txType_19",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_19",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_19",new String("new")}
      process ⇒ $P..{"bpName_19",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_19|txType_19|txNo_19|state_19|bpName_19 orderno=20 returnkey=ChangeStateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_20",(new Integer(0))}
      process ⇒ $P..{"refList_20",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_20",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_20|refList_20|state_20 orderno=21 returnkey=success_revert_h_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_21",red.mapping.Model2ModelUtil.convert("ApsubledgerupdateModel","PostapsubledgerMovementModels",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_21 orderno=22 returnkey=UnPostAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_22",$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_22",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APSU_LoadAPSU","ApspecialsubledgerupdateFacade",$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM apspecialsubledgerupdateapspecialsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=update parameter-list=oldTxNo_22|model_22 orderno=23 returnkey=LoadAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_23",(new Integer(0))}
      process ⇒ $P..{"refList_23",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_23",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_23|refList_23|state_23 orderno=24 returnkey=cancel_APSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_24",(new Integer(0))}
      process ⇒ $P..{"refList_24",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_24",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_24|refList_24|state_24 orderno=25 returnkey=success_revert_APSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_25",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_APSU_Reverse","ApspecialsubledgerupdateFacade",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=create parameter-list=model_25 orderno=26 returnkey=CreateReverseAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_26",$CURRENTUSERID}
      process ⇒ $P..{"txType_26",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_26",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_26",new String("new")}
      process ⇒ $P..{"bpName_26",new String("GEN_FI_021_APSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_26|txType_26|txNo_26|state_26|bpName_26 orderno=27 returnkey=ChangeStateReverseAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_27",(new Integer(0))}
      process ⇒ $P..{"refList_27",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_27",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_27|refList_27|state_27 orderno=28 returnkey=success_revert_h_APSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_28",red.mapping.Model2ModelUtil.convert("ApspecialsubledgerupdateModel","PostapspecialsubledgerMovementModels",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapspecialsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_28 orderno=29 returnkey=UnPostAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_29",$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_29",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARSU_LoadARSU","ArspecialsubledgerupdateFacade",$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM arspecialsubledgerupdatearspecialsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=update parameter-list=oldTxNo_29|model_29 orderno=30 returnkey=LoadARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_30",(new Integer(0))}
      process ⇒ $P..{"refList_30",LIST($F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_30",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_30|refList_30|state_30 orderno=31 returnkey=cancel_ARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_31",(new Integer(0))}
      process ⇒ $P..{"refList_31",LIST($F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_31",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_31|refList_31|state_31 orderno=32 returnkey=success_revert_ARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_32",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_ARSU_Reverse","ArspecialsubledgerupdateFacade",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=create parameter-list=model_32 orderno=33 returnkey=CreateReverseARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_33",$CURRENTUSERID}
      process ⇒ $P..{"txType_33",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_33",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_33",new String("new")}
      process ⇒ $P..{"bpName_33",new String("GEN_FI_022_ARSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_33|txType_33|txNo_33|state_33|bpName_33 orderno=34 returnkey=ChangeStateReverseARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_34",(new Integer(0))}
      process ⇒ $P..{"refList_34",LIST($F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_34",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_34|refList_34|state_34 orderno=35 returnkey=success_revert_h_ARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_35",red.mapping.Model2ModelUtil.convert("ArspecialsubledgerupdateModel","PostarspecialsubledgerMovementModels",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarspecialsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_35 orderno=36 returnkey=UnPostARSU
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadGltx condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=GltxFacade parameter=oldTxNo#String#System#$F.getModel("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_GL_LoadGltx[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_GLTX condition=[RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having gltxno is null and revert is null", "").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=create actionname=CreateReverseGltx condition=($VG.getString("GL_REVERSE_MODE")==null [OR] $VG.getString("GL_REVERSE_MODE").equals("REVERSE")) [AND] [RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0 facade=GltxFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_Gltx_Reverse[RT]LoadGltx[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseGltx condition=[RTV]CreateReverseGltx[ERTV] != null [AND] [RT]CreateReverseGltx[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseGltx[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseGltx[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=create actionname=CreateNegativeGltx condition=($VG.getString("GL_REVERSE_MODE").equals("NEGATIVE") [AND] [RTV]LoadGltx[ERTV] != null) [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0 facade=GltxFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_Gltx_Negative[RT]LoadGltx[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNegativeGltx condition=[RTV]CreateNegativeGltx[ERTV] != null [AND] [RT]CreateNegativeGltx[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateNegativeGltx[ERT].getString("txType")$*$txNo#string#System#[RT]CreateNegativeGltx[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=changeStateWFDIList actionname=success_revert_GLTX condition=[RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+"  group by a.txno having gltxno is not null", "").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=update actionname=LoadARU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM arsubledgerupdatearsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=ArsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_ARU_LoadARU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null  [AND] ![RT]LoadARU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=success_revert_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null  [AND] [RT]LoadARU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_ARU_Reverse[RT]LoadARU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseARU condition=[RTV]CreateReverseARU[ERTV] != null [AND] [RT]CreateReverseARU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseARU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseARU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=changeStateWFDIList actionname=success_revert_h_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=Unpost_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostarsubledgerFacade parameter=pendmodels#undefined#Model#ArsubledgerupdateModel2PostarsubledgerMovementModels[RT]LoadARU[ERT]
  handler-ejb action=update actionname=LoadAPU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM apsubledgerupdateapsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=ApsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_APU_LoadAPU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_APU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] ![RT]LoadAPU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=success_revert_APU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] [RT]LoadAPU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseAPU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ApsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_APU_Reverse[RT]LoadAPU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseAPU condition=[RTV]CreateReverseAPU[ERTV] != null [AND] [RT]CreateReverseAPU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseAPU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseAPU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_012_APUpdate
  handler-ejb action=changeStateWFDIList actionname=success_revert_h_APU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=UnPostAPU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostapsubledgerFacade parameter=pendmodels#undefined#Model#ApsubledgerupdateModel2PostapsubledgerMovementModels[RT]LoadAPU[ERT]
  handler-ejb action=update actionname=LoadAPSU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM apspecialsubledgerupdateapspecialsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=ApspecialsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_APSU_LoadAPSU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_APSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] ![RT]LoadAPSU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=success_revert_APSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] [RT]LoadAPSU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseAPSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ApspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_APSU_Reverse[RT]LoadAPSU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseAPSU condition=[RTV]CreateReverseAPSU[ERTV] != null [AND] [RT]CreateReverseAPSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseAPSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseAPSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_021_APSpecialUpdate
  handler-ejb action=changeStateWFDIList actionname=success_revert_h_APSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=UnPostAPSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostapspecialsubledgerFacade parameter=pendmodels#undefined#Model#ApspecialsubledgerupdateModel2PostapspecialsubledgerMovementModels[RT]LoadAPSU[ERT]
  handler-ejb action=update actionname=LoadARSU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM arspecialsubledgerupdatearspecialsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=ArspecialsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_ARSU_LoadARSU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_ARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] ![RT]LoadARSU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=success_revert_ARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] [RT]LoadARSU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ArspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_ARSU_Reverse[RT]LoadARSU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseARSU condition=[RTV]CreateReverseARSU[ERTV] != null [AND] [RT]CreateReverseARSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseARSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseARSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_022_ARSpecialUpdate
  handler-ejb action=changeStateWFDIList actionname=success_revert_h_ARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=UnPostARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostarspecialsubledgerFacade parameter=pendmodels#undefined#Model#ArspecialsubledgerupdateModel2PostarspecialsubledgerMovementModels[RT]LoadARSU[ERT]
```

- mapping [GEN_AC_P_GL_LoadGltx](../../mappings/GEN_AC_P_GL_LoadGltx.md) - จาก `-` → `Gltx`
- mapping [GEN_AC_P_GL_Create_Gltx_Reverse](../../mappings/GEN_AC_P_GL_Create_Gltx_Reverse.md) - จาก `-` → `Gltx`
- mapping [GEN_AC_P_GL_Create_Gltx_Negative](../../mappings/GEN_AC_P_GL_Create_Gltx_Negative.md) - จาก `-` → `Gltx`
- mapping [GEN_AC_P_ARU_LoadARU](../../mappings/GEN_AC_P_ARU_LoadARU.md) - จาก `-` → `Arsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_ARU_Reverse](../../mappings/GEN_AC_P_GL_Create_ARU_Reverse.md) - จาก `-` → `Arsubledgerupdate`
- mapping [GEN_AC_P_APU_LoadAPU](../../mappings/GEN_AC_P_APU_LoadAPU.md) - จาก `-` → `Apsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_APU_Reverse](../../mappings/GEN_AC_P_GL_Create_APU_Reverse.md) - จาก `-` → `Apsubledgerupdate`
- mapping [GEN_AC_P_APSU_LoadAPSU](../../mappings/GEN_AC_P_APSU_LoadAPSU.md) - จาก `-` → `Apspecialsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_APSU_Reverse](../../mappings/GEN_AC_P_GL_Create_APSU_Reverse.md) - จาก `-` → `Apspecialsubledgerupdate`
- mapping [GEN_AC_P_ARSU_LoadARSU](../../mappings/GEN_AC_P_ARSU_LoadARSU.md) - จาก `-` → `Arspecialsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_ARSU_Reverse](../../mappings/GEN_AC_P_GL_Create_ARSU_Reverse.md) - จาก `-` → `Arspecialsubledgerupdate`

### GEN_FI_M_AR7_UPDATE_STX_UNDO

```
action-handler-ejbs name=GEN_FI_M_AR7_UPDATE_STX_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AR3_UPDATE_STX_UNDO","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_settleSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_2",new String("activeTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_3",new String("activeS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_4",new String("successTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=successTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_5",new String("successS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=successS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_6",::RED:DATAFROM::.getString("txNo")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=UpdateAR1_deposit_settlementAmount_undo parameter-list=paramP_6 orderno=7 returnkey=update_AR1Dep
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_settleSTX condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")$*$model#model#setpredefinemodel#GEN_FI_AR3_UPDATE_STX_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=activeTS condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")$*$state#string#Const#activeTS
  handler-ejb action=changeStateWFDIList actionname=activeS condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")$*$state#string#Const#activeS
  handler-ejb action=changeStateWFDIList actionname=successTS condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")$*$state#string#Const#successTS
  handler-ejb action=changeStateWFDIList actionname=successS condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")$*$state#string#Const#successS
  handler-ejb action=UpdateAR1_deposit_settlementAmount_undo actionname=update_AR1Dep condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=PluginControllerFacade parameter=paramP#String#System#[RT]returnactionmain[ERT].getString("txNo")#String#System#[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_AR3_UPDATE_STX_UNDO](../../mappings/GEN_FI_AR3_UPDATE_STX_UNDO.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_M_Update_VOR_from_AR7_UNDO

```
action-handler-ejbs name=GEN_FI_M_Update_VOR_from_AR7_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"VOR\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_VOR_from_AR7_UNDO","GgwoverdueorderFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"VOR\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("VOR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwoverdueorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=VOR_materialitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"GgwoverdueorderFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("VOR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=VORactive
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=VOR_materialitem condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("VOR") facade=GgwoverdueorderFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"VOR\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_VOR_from_AR7_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=VORactive condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("VOR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"GgwoverdueorderFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#active
```

- mapping [GEN_FI_P_Update_VOR_from_AR7_UNDO](../../mappings/GEN_FI_P_Update_VOR_from_AR7_UNDO.md) - จาก `-` → `Ggwoverdueorder`

### GEN_PC_M_Update_SO_From_AR7

```
action-handler-ejbs name=GEN_PC_M_Update_SO_From_AR7
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_Update_SO_MaterialItem_from_AR2","SaleorderFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "salestaxinvoice,gltx") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=SO_materialitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"billing_status\")==0")}
      process ⇒ $P..{"state_2",new String("success2")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "salestaxinvoice,gltx") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changeStateSO1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 && !($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\"))")}
      process ⇒ $P..{"state_3",new String("successAR1")}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=changeStateSO2
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=SO_materialitem condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "salestaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=SaleorderFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"SO\")")$*$model#model#setpredefinemodel#GEN_PC_P_Update_SO_MaterialItem_from_AR2[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeStateSO1 condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "salestaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("SO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"billing_status\")==0")$*$state#string#Const#success2
  handler-ejb action=changeStateWFDIList actionname=changeStateSO2 condition=false facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0 [AND] !($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\").equals(\"credit_term\"))")$*$state#string#Const#successAR1
```

- mapping [GEN_PC_P_Update_SO_MaterialItem_from_AR2](../../mappings/GEN_PC_P_Update_SO_MaterialItem_from_AR2.md) - จาก `-` → `Saleorder`

### GEN_FI_M_AR7_UPDATE_STX

```
action-handler-ejbs name=GEN_FI_M_AR7_UPDATE_STX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AR3_UPDATE_STX","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "salestaxinvoice,gltx") && ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UPDATE SETTLEMENT STX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "salestaxinvoice,gltx") && ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=UpdateAR1_deposit_settlementAmount parameter-list=paramP_2 orderno=3 returnkey=UPDATE_AR1Dep
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=UPDATE SETTLEMENT STX condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "salestaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")$*$model#model#setpredefinemodel#GEN_FI_AR3_UPDATE_STX[RT]returnactionmain[ERT]
  handler-ejb action=UpdateAR1_deposit_settlementAmount actionname=UPDATE_AR1Dep condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "salestaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_AR3_UPDATE_STX](../../mappings/GEN_FI_AR3_UPDATE_STX.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_M_03_01_ChangeState_STX

```
action-handler-ejbs name=GEN_FI_M_03_01_ChangeState_STX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$ITEM.{\"flow_refdoctype\"}.equals(\"STX\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_1",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$ITEM.{\"flow_refdoctype\"}.equals(\"STX\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$ITEM.{\"flow_refdoctype\"}.equals(\"STX\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_3",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$ITEM.{\"flow_refdoctype\"}.equals(\"STX\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=success
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=activeT condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$ITEM.{\"flow_refdoctype\"}.equals(\"STX\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=active condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$ITEM.{\"flow_refdoctype\"}.equals(\"STX\") [AND]    $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=successT condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$ITEM.{\"flow_refdoctype\"}.equals(\"STX\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")$*$state#string#Const#successT
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$ITEM.{\"flow_refdoctype\"}.equals(\"STX\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")$*$state#string#Const#success
```


### F_32_01_04_Average_AR7

```
action-handler-ejbs name=F_32_01_04_Average_AR7
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_04_Average_AR7","ArFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "salestaxinvoice,gltx") && ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Aver_AR7
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Aver_AR7 condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "salestaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=ArFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_32_01_04_Average_AR7[RT]returnactionmain[ERT]
```

- mapping [F_32_01_04_Average_AR7](../../mappings/F_32_01_04_Average_AR7.md) - จาก `-` → `Ar`

### FT_58_04_01_AssignProfitcenterAR

```
action-handler-ejbs name=FT_58_04_01_AssignProfitcenterAR
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_58_06_01_AssignProfitcenterkeyValueAR","ArFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=AssignProfitcenterkeyValue
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ArFacade", $RETURN_EXEC.{"AssignProfitcenterkeyValue"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_58_06_02_AssignDistributeprofitcenterAR","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"AssignProfitcenterkeyValue"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"AssignProfitcenterkeyValue"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=AssignDistributeprofitcenter
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=AssignProfitcenterkeyValue condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx") facade=ArFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_58_06_01_AssignProfitcenterkeyValueAR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=AssignDistributeprofitcenter condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx") facade=ArFacade parameter=oldTxNo#String#System#[RT]AssignProfitcenterkeyValue[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_58_06_02_AssignDistributeprofitcenterAR[RT]AssignProfitcenterkeyValue[ERT]
```

- mapping [F_58_06_01_AssignProfitcenterkeyValueAR](../../mappings/F_58_06_01_AssignProfitcenterkeyValueAR.md) - จาก `-` → `Ar`
- mapping [F_58_06_02_AssignDistributeprofitcenterAR](../../mappings/F_58_06_02_AssignDistributeprofitcenterAR.md) - จาก `-` → `Ar`

### FT_48_06_05_CreateGltx_AR_wildfly

```
action-handler-ejbs name=FT_48_06_05_CreateGltx_AR_wildfly
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_05_CreateGltx_AR_wildfly","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.fi.ConditionList.checkCreateGLTX_new(::RED:DATAFROM::)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_AC_005")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 && !::RED:DATAFROM::.getString("internal_refdoctype").equals("upload")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=ChangeStateNewPI_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"docList_3",LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("success1")}
      process ⇒ $P..{"bpName_3",new String("GEN_AC_005")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 && ::RED:DATAFROM::.getString("internal_refdoctype").equals("upload")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_3|docList_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateSuccess1PI_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARU_AR","ArsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from arar a inner join ararmaterialitem b on a.id=b.arid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_4 orderno=5 returnkey=Create_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_ARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=ChangeStateNewPI_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARSU_AR","ArspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from arar a inner join ararmaterialitem b on a.id=b.arid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=create parameter-list=model_6 orderno=7 returnkey=CreateARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_7",$CURRENTUSERID}
      process ⇒ $P..{"txType_7",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_7",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_7",new String("new")}
      process ⇒ $P..{"bpName_7",new String("GEN_FI_022_ARSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_7|txType_7|txNo_7|state_7|bpName_7 orderno=8 returnkey=ChangeStateNewPI_ARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPU_AR","ApsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from arar a inner join ararmaterialitem b on a.id=b.arid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_8 orderno=9 returnkey=CreateAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_9",$CURRENTUSERID}
      process ⇒ $P..{"txType_9",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_9",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_9",new String("new")}
      process ⇒ $P..{"bpName_9",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_9|txType_9|txNo_9|state_9|bpName_9 orderno=10 returnkey=ChangeStateNewPI_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_10",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPSU_AR","ApspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from arar a inner join ararmaterialitem b on a.id=b.arid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=create parameter-list=model_10 orderno=11 returnkey=CreateAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_11",$CURRENTUSERID}
      process ⇒ $P..{"txType_11",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_11",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_11",new String("new")}
      process ⇒ $P..{"bpName_11",new String("GEN_FI_021_APSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_11|txType_11|txNo_11|state_11|bpName_11 orderno=12 returnkey=ChangeStateNewPI_APSU
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_Gltx condition=red.plugin.core.fi.ConditionList.checkCreateGLTX_new([RT]returnactionmain[ERT]) facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_06_05_CreateGltx_AR_wildfly[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateNewPI_Gltx condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a  where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 [AND] ![RT]returnactionmain[ERT].getString("internal_refdoctype").equals("upload") facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=createDIPIByDocList actionname=ChangeStateSuccess1PI_Gltx condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a  where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 [AND] [RT]returnactionmain[ERT].getString("internal_refdoctype").equals("upload") facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success1$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=create actionname=Create_ARU condition=$VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from arar a inner join ararmaterialitem b on a.id=b.arid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0 facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARU_AR[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_ARU condition=[RTV]Create_ARU[ERTV] != null [AND] [RT]Create_ARU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_ARU[ERT].getString("txType")$*$txNo#string#System#[RT]Create_ARU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=create actionname=CreateARSU condition=$VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from arar a inner join ararmaterialitem b on a.id=b.arid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0 facade=ArspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARSU_AR[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_ARSU condition=[RTV]CreateARSU[ERTV] != null [AND] [RT]CreateARSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateARSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateARSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_022_ARSpecialUpdate
  handler-ejb action=create actionname=CreateAPU condition=$VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from arar a inner join ararmaterialitem b on a.id=b.arid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0 facade=ApsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPU_AR[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_APU condition=[RTV]CreateAPU[ERTV] != null [AND] [RT]CreateAPU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateAPU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateAPU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_012_APUpdate
  handler-ejb action=create actionname=CreateAPSU condition=$VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from arar a inner join ararmaterialitem b on a.id=b.arid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0 facade=ApspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPSU_AR[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_APSU condition=[RTV]CreateAPSU[ERTV] != null [AND] [RT]CreateAPSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateAPSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateAPSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_021_APSpecialUpdate
```

- mapping [F_48_06_05_CreateGltx_AR_wildfly](../../mappings/F_48_06_05_CreateGltx_AR_wildfly.md) - จาก `-` → `Gltx`
- mapping [F_41_04_01_CreateARU_AR](../../mappings/F_41_04_01_CreateARU_AR.md) - จาก `-` → `Arsubledgerupdate`
- mapping [F_41_04_01_CreateARSU_AR](../../mappings/F_41_04_01_CreateARSU_AR.md) - จาก `-` → `Arspecialsubledgerupdate`
- mapping [F_41_04_02_CreateAPU_AR](../../mappings/F_41_04_02_CreateAPU_AR.md) - จาก `-` → `Apsubledgerupdate`
- mapping [F_41_04_02_CreateAPSU_AR](../../mappings/F_41_04_02_CreateAPSU_AR.md) - จาก `-` → `Apspecialsubledgerupdate`

### GEN_FI_M_autoCreate_RV_from_AR7

```
action-handler-ejbs name=GEN_FI_M_autoCreate_RV_from_AR7
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_autoCreate_RV_by_AR7","RvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("paymenttype").equals("ready")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_1 orderno=2 returnkey=autoRV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"RvFacade", $RETURN_EXEC.{"autoRV"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Update_AfterUpdate_Create_RV","RvFacade",$F.{"RvFacade", $RETURN_EXEC.{"autoRV"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"RvFacade", $RETURN_EXEC.{"autoRV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoRV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"autoRV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"RvFacade", $RETURN_EXEC.{"autoRV"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_RV_01_INIT_REFTAX_INV","RvFacade",$F.{"RvFacade", $RETURN_EXEC.{"autoRV"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"RvFacade", $RETURN_EXEC.{"autoRV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoRV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"autoRV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=INIT_REFTAX_INV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"RvFacade", $RETURN_EXEC.{"autoRV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"RvFacade", $RETURN_EXEC.{"autoRV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_006_RV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoRV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"autoRV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=changeState
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AR_Update_Status_autoRV","ArFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoRV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"autoRV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=update_statusAR
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=autoRV condition=[RT]returnactionmain[ERT].getString("paymenttype").equals("ready") facade=RvFacade parameter=model#model#setpredefinemodel#GEN_FI_P_autoCreate_RV_by_AR7[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=afterCreate condition=[RTV]autoRV[ERTV] != null [AND] [RT]autoRV[ERT].getProperty("txNo") != null facade=RvFacade parameter=oldTxNo#String#System#[RT]autoRV[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_Update_AfterUpdate_Create_RV[RT]autoRV[ERT]
  handler-ejb action=update actionname=INIT_REFTAX_INV condition=[RTV]autoRV[ERTV] != null [AND] [RT]autoRV[ERT].getProperty("txNo") != null facade=RvFacade parameter=oldTxNo#String#System#[RT]autoRV[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_RV_01_INIT_REFTAX_INV[RT]autoRV[ERT]
  handler-ejb action=createDIPI actionname=changeState condition=[RTV]autoRV[ERTV] != null [AND] [RT]autoRV[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]autoRV[ERT].getString("txType")$*$txNo#string#System#[RT]autoRV[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_006_RV
  handler-ejb action=update actionname=update_statusAR condition=[RTV]autoRV[ERTV] != null [AND] [RT]autoRV[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_AR_Update_Status_autoRV[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_autoCreate_RV_by_AR7](../../mappings/GEN_FI_P_autoCreate_RV_by_AR7.md) - จาก `-` → `Rv`
- mapping [GEN_FI_Update_AfterUpdate_Create_RV](../../mappings/GEN_FI_Update_AfterUpdate_Create_RV.md) - จาก `-` → `Rv`
- mapping [GEN_FI_P_RV_01_INIT_REFTAX_INV](../../mappings/GEN_FI_P_RV_01_INIT_REFTAX_INV.md) - จาก `-` → `Rv`
- mapping [GEN_FI_AR_Update_Status_autoRV](../../mappings/GEN_FI_AR_Update_Status_autoRV.md) - จาก `-` → `Ar`

### GEN_FI_M_Update_VOR_from_AR7

```
action-handler-ejbs name=GEN_FI_M_Update_VOR_from_AR7
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"VOR\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_VOR_from_AR7","GgwoverdueorderFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"VOR\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("VOR") && ::RED:DATAFROM::.getString("internal_refdoctype").indexOf("NTG")<0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwoverdueorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=VOR_materialitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"GgwoverdueorderFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("VOR") && ::RED:DATAFROM::.getString("internal_refdoctype").indexOf("NTG")<0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=VORsuccess
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=VOR_materialitem condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("VOR") [AND] [RT]returnactionmain[ERT].getString("internal_refdoctype").indexOf("NTG")<0 facade=GgwoverdueorderFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"VOR\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_VOR_from_AR7[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=VORsuccess condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("VOR") [AND] [RT]returnactionmain[ERT].getString("internal_refdoctype").indexOf("NTG")<0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"GgwoverdueorderFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
```

- mapping [GEN_FI_P_Update_VOR_from_AR7](../../mappings/GEN_FI_P_Update_VOR_from_AR7.md) - จาก `-` → `Ggwoverdueorder`

### GEN_FI_M_AutoCreateClearing_From_AR

```
action-handler-ejbs name=GEN_FI_M_AutoCreateClearing_From_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_CREATE_CLEARING_BY_AR","ClearingFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=create parameter-list=model_1 orderno=2 returnkey=clearing
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"ClearingFacade", $RETURN_EXEC.{"clearing"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"ClearingFacade", $RETURN_EXEC.{"clearing"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_009_Clearing_AR")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"clearing"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"clearing"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=changeState
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=clearing facade=ClearingFacade parameter=model#model#setpredefinemodel#GEN_FI_CREATE_CLEARING_BY_AR[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=changeState condition=[RTV]clearing[ERTV] != null [AND] [RT]clearing[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]clearing[ERT].getString("txType")$*$txNo#string#System#[RT]clearing[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_009_Clearing_AR
```

- mapping [GEN_FI_CREATE_CLEARING_BY_AR](../../mappings/GEN_FI_CREATE_CLEARING_BY_AR.md) - จาก `-` → `Clearing`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_005_AR7.xml`

```
bpbd-view
  businessprocess name=GEN_FI_005_AR7
```

## ตัวกรอง worklist

`GEN_FI_005_AR7.xml`

```
workflow-filter
  business-process name=GEN_FI_005_AR7
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=AR7 data-type=red.inf.ar.ar.ArModel flow-destination=4,7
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
              attribute data-from=vat_businesspartnerName data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
        filter-attribute doc-id=3002
          filter-attribute-member businessdocument-from=AR7 data-type=red.inf.ar.ar.ArModel flow-destination=8,10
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
        filter-attribute doc-id=4002
          filter-attribute-member businessdocument-from=AR7 data-type=red.inf.ar.ar.ArModel flow-destination=12,13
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
      flow flow-id=5
      flow flow-id=4
      flow flow-id=9,9,9,9
      flow flow-id=8
      flow flow-id=12
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_005_AR7.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_FI_005_AR7_A1` → flow 1,3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038
- accept: roles `GEN_FI_005_AR7_A12` → flow 12,3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038
- accept: roles `GEN_FI_005_AR7_A13` → flow 13,3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038
- accept: roles `GEN_FI_005_AR7_A4` → flow 4,3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038
- accept: roles `GEN_FI_005_AR7_A7` → flow 7,3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038
- accept: roles `GEN_FI_005_AR7_A8` → flow 8,3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038
- accept: roles `GEN_FI_005_AR7_A9` → flow 9,3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038
- accept: roles `Super_GEN_FI_005_AR7_A11` → flow 11,3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038
- accept: roles `Super_GEN_FI_005_AR7_A15` → flow 15,3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038
- accept: roles `Super_GEN_FI_005_AR7_A16` → flow 16,3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038
- accept: roles `Super_GEN_FI_005_AR7_A5` → flow 5,3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,16,15,13,12,11,9,8,7,3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_005_AR7.xml`
- accept: roles `GEN_FI_005_AR7_A12_U` → flow 3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038,12
- accept: roles `GEN_FI_005_AR7_A2_U` → flow 3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038,2
- accept: roles `GEN_FI_005_AR7_A4_U` → flow 3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038,4
- accept: roles `GEN_FI_005_AR7_A8_U` → flow 3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038,8
- accept: roles `GEN_FI_005_AR7_A9_U` → flow 3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038,9
- accept: roles `Super_GEN_FI_005_AR7_A11_U` → flow 3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038,11
- accept: roles `Super_GEN_FI_005_AR7_A13_U` → flow 3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038,13
- accept: roles `Super_GEN_FI_005_AR7_A15_U` → flow 3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038,15
- accept: roles `Super_GEN_FI_005_AR7_A16_U` → flow 3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038,16
- accept: roles `Super_GEN_FI_005_AR7_A7_U` → flow 3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038,7
- accept: roles `Super_SUPER_FLOW` → flow 3000013,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000033,3000034,3000036,3000037,3000038,2,4,7,8,9,11,12,13,15,16

