# BP GEN_FI_005_AR5

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_005_AR5.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_005_AR5 [General]
  [1] สร้างใบตั้งลูกหนี้ | act=newFrom | src=AR5([INITIAL]),OB5(active2)@GEN_SD_006,OB5(active2P)@GEN_SD_006,OB5(active1CN)@GEN_SD_006,OB5(active2CN)@GEN_SD_006 | scr=AR5/create | ejb=ArFacade.create,WFControllerFacade.changeStateWFDIList,ArFacade.update
  [2] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR5(new) | scr=/ | ejb=ArFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList,PluginControllerFacade.finishUpdateAR_Flow_AR5,PluginControllerFacade.changeStateParentAR5
  [4] ยืนยันใบตั้งลูกหนี้ระดับที่ 1 | act=confirm | src=AR5(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.finishUpdateAR_Flow_AR5,PluginControllerFacade.changeStateParentAR5
  [7] แก้ไขใบตั้งลูกหนี้ระดับที่ 1 | act=update | src=AR5(wait) | scr=AR5/create | ejb=ArFacade.update
  [8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AR5(wait) | scr=AR5/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.finishUpdateAR_Flow_AR5,PluginControllerFacade.changeStateParentAR5
  [5] ปิดใบตั้งลูกหนี้ | act=confirm | src=AR5(active),AR5(active),AR5(active),AR5(active),AR5(active),AR5(active),AR5(activeP) | scr=/ | ejb=ArFacade.getWFDIReferenceList
  [9] ยืนยันใบตั้งลูกหนี้ระดับที่ 2 | act=confirm | src=AR5(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.finishUpdateAR_Flow_AR5,PluginControllerFacade.changeStateParentAR5
  [11] แก้ไขใบตั้งลูกหนี้ระดับที่ 2 | act=update | src=AR5(wait1) | scr=AR5/create | ejb=ArFacade.update
  [12] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AR5(wait1) | scr=AR5/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.finishUpdateAR_Flow_AR5,PluginControllerFacade.changeStateParentAR5
  [13] ยืนยันใบตั้งลูกหนี้ระดับที่ 3 | act=confirm | src=AR5(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.getWFDIReferenceList,PluginControllerFacade.finishUpdateAR_Flow_AR5,PluginControllerFacade.changeStateParentAR5
  [15] แก้ไขใบตั้งลูกหนี้ระดับที่ 3 | act=update | src=AR5(wait2) | scr=AR5/create | ejb=ArFacade.update
  [16] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AR5(wait2) | scr=AR5/create | ejb=WFControllerFacade.changeStateWFDIList,ArFacade.update,PluginControllerFacade.finishUpdateAR_Flow_AR5,PluginControllerFacade.changeStateParentAR5
  [18] รอปรับปรุงลูกหนี้ | act=waitstate | src=AR5(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AR5(success3) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_M_STATUS2_OB_AR345

```
action-handler-ejbs name=GEN_FI_M_STATUS2_OB_AR345
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"OB\") || $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STATUS2_OB_AR345","OutbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"OB\") || $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_14985360700800
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_14985360700800 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB5") facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"OB\")[OR]$ITEM.{\"flow_refdoctype\"}.equals(\"OB5\"))")$*$model#model#setpredefinemodel#GEN_FI_P_STATUS2_OB_AR345[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_STATUS2_OB_AR345](../../mappings/GEN_FI_P_STATUS2_OB_AR345.md) - จาก `-` → `Outbounddelivery`

### GEN_FI_M_STATUS2_OB_AR345_UNDO

```
action-handler-ejbs name=GEN_FI_M_STATUS2_OB_AR345_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"OB\") || $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STATUS2_OB_AR345_UNDO","OutbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"OB\") || $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_149853609612050
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_149853609612050 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB5") facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"OB\")[OR]$ITEM.{\"flow_refdoctype\"}.equals(\"OB5\"))")$*$model#model#setpredefinemodel#GEN_FI_P_STATUS2_OB_AR345_UNDO[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_STATUS2_OB_AR345_UNDO](../../mappings/GEN_FI_P_STATUS2_OB_AR345_UNDO.md) - จาก `-` → `Outbounddelivery`

### GEN_FI_AR5_notUNDO

```
action-handler-ejbs name=GEN_FI_AR5_notUNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST( $F.getModels( "ArFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=RED_ChangeARToCancel
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((GETSUMVALUE($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))==($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()) && !($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdoctype\").equals(\"TSR2\"))")}
      process ⇒ $P..{"state_2",new String("active1CN")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB5") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("DC2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active1CN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((GETSUMVALUE($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))==($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()) && ($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdoctype\").equals(\"TSR2\"))")}
      process ⇒ $P..{"state_3",new String("active2CN")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB5") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("DC2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active2CN
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=RED_ChangeARToCancel facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "ArFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=active1CN condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB5") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("DC2") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((GETSUMVALUE($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))==($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()) [AND] !($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdoctype\").equals(\"TSR2\"))")$*$state#string#Const#active1CN
  handler-ejb action=changeStateWFDIList actionname=active2CN condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB5") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("DC2") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((GETSUMVALUE($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))==($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()) [AND] ($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdoctype\").equals(\"TSR2\"))")$*$state#string#Const#active2CN
```


### GEN_FI_FTM_003_AR_CREATE_STX_AR56_UNDO

```
action-handler-ejbs name=GEN_FI_FTM_003_AR_CREATE_STX_AR56_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM arar a, salestaxinvoicesalestaxinvoice b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by b.txno","true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") && ::RED:DATAFROM::.getDouble("netamount_after_vat")>0 && ::RED:DATAFROM::.getInt("vat_type")!=0 && !(::RED:DATAFROM::.getString("movementtypeCode").equals("AR-21"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=cancel_STX
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=cancel_STX condition= $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") [AND] [RT]returnactionmain[ERT].getDouble("netamount_after_vat")>0 [AND] [RT]returnactionmain[ERT].getInt("vat_type")!=0 [AND] !([RT]returnactionmain[ERT].getString("movementtypeCode").equals("AR-21")) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM arar a, salestaxinvoicesalestaxinvoice b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" group by b.txno","true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")$*$state#string#Const#cancel
```


### F_32_02_03_Update_CN_DN_amount_UNDO

```
action-handler-ejbs name=F_32_02_03_Update_CN_DN_amount_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",::RED:DATAFROM::.getString("txNo")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxinvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=F_32_02_03_Update_CN_DN_amount_UNDO parameter-list=paramP_1 orderno=2 returnkey=Update_CN_DN_amount_UNDO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"cn_status\")!=0")}
      process ⇒ $P..{"state_2",new String("successS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("AR-23")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=state_STX
```

stringlist:
```
handler-ejbs
  handler-ejb action=F_32_02_03_Update_CN_DN_amount_UNDO actionname=Update_CN_DN_amount_UNDO condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxinvoiceItem").size()>0 facade=PluginControllerFacade parameter=paramP#String#System#[RT]returnactionmain[ERT].getString("txNo")#String#System#[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=state_STX condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("AR-23") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"cn_status\")!=0")$*$state#string#Const#successS
```


### GEN_SD_M_Update_OB5_From_AR_UNDO

```
action-handler-ejbs name=GEN_SD_M_Update_OB5_From_AR_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"OB\") || $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_Update_OB_status_UNDO","OutbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"OB\") || $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB5") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("DC2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_OB5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((GETSUMVALUE($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))!=0) && !($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdoctype\").equals(\"TSR2\"))")}
      process ⇒ $P..{"state_2",new String("active1CN")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB5") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("DC2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active1CN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((GETSUMVALUE($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))!=0) && ($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdoctype\").equals(\"TSR2\"))")}
      process ⇒ $P..{"state_3",new String("active2CN")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB5") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("DC2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active2CN
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_OB5 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB5")[OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("DC2") facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"OB\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\"))")$*$model#model#setpredefinemodel#GEN_SD_P_Update_OB_status_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=active1CN condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB5")[OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("DC2") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((GETSUMVALUE($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))!=0) [AND] !($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdoctype\").equals(\"TSR2\"))")$*$state#string#Const#active1CN
  handler-ejb action=changeStateWFDIList actionname=active2CN condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB5")[OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("DC2") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((GETSUMVALUE($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))!=0) [AND] ($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdoctype\").equals(\"TSR2\"))")$*$state#string#Const#active2CN
```

- mapping [GEN_SD_P_Update_OB_status_UNDO](../../mappings/GEN_SD_P_Update_OB_status_UNDO.md) - จาก `-` → `Outbounddelivery`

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

### GEN_FI_AR5_Update_UsedAmount_STX_unReserve_undo

```
action-handler-ejbs name=GEN_FI_AR5_Update_UsedAmount_STX_unReserve_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_OB5_Update_UsedAmount_STX","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB5") && ::RED:DATAFROM::.getProperty("ReferenceTaxinvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Reserve_same
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Reserve_same condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB5") [AND] [RT]returnactionmain[ERT].getProperty("ReferenceTaxinvoiceItem").size()>0 facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")$*$model#model#setpredefinemodel#GEN_FI_OB5_Update_UsedAmount_STX[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_OB5_Update_UsedAmount_STX](../../mappings/GEN_FI_OB5_Update_UsedAmount_STX.md) - จาก `-` → `Salestaxinvoice`

### GEN_SD_M_Update_OB_From_AR

```
action-handler-ejbs name=GEN_SD_M_Update_OB_From_AR
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"OB\") || $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_Update_OB_status","OutbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"OB\") || $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "salestaxinvoice,gltx") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB5") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("DC2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=OB_Status
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"OutbounddeliveryFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "salestaxinvoice,gltx") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB5") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("DC2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=OB_success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST( $F.getModels( "ArFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("active1")}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getString("txtype").equals("AR5") && ::RED:DATAFROM::.getString("movementtypeCode").equals("AR-21")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=AR5_state
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST( $F.getModels( "ArFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("active")}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getString("txtype").equals("AR4") && ::RED:DATAFROM::.getString("movementtypeCode").equals("AR-20")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=AR4_state
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=OB_Status condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "salestaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB5")[OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("DC2") facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"OB\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\"))")$*$model#model#setpredefinemodel#GEN_SD_P_Update_OB_status[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=OB_success condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "salestaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB5")[OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("DC2") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"OutbounddeliveryFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=AR5_state condition=false [AND] [RT]returnactionmain[ERT].getString("txtype").equals("AR5") [AND] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("AR-21") facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "ArFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=AR4_state condition=false [AND] [RT]returnactionmain[ERT].getString("txtype").equals("AR4") [AND] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("AR-20") facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "ArFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active
```

- mapping [GEN_SD_P_Update_OB_status](../../mappings/GEN_SD_P_Update_OB_status.md) - จาก `-` → `Outbounddelivery`

### F_32_02_03_Update_CN_DN_amount

```
action-handler-ejbs name=F_32_02_03_Update_CN_DN_amount
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "salestaxinvoice,gltx") && ::RED:DATAFROM::.getProperty("ReferenceTaxinvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=F_32_02_03_Update_CN_DN_amount parameter-list=paramP_1 orderno=2 returnkey=update cn_dn_amount STX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"cn_status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "salestaxinvoice,gltx") && ::RED:DATAFROM::.getString("movementtypeCode").equals("AR-23")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=state_STX
```

stringlist:
```
handler-ejbs
  handler-ejb action=F_32_02_03_Update_CN_DN_amount actionname=update cn_dn_amount STX condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "salestaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getProperty("ReferenceTaxinvoiceItem").size()>0 facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=state_STX condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "salestaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("AR-23") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"cn_status\")==0")$*$state#string#Const#success
```


### GEN_FI_FTM_003_AR_CREATE_STX

```
action-handler-ejbs name=GEN_FI_FTM_003_AR_CREATE_STX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_STX_BY_AR","SalestaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "salestaxinvoice,gltx") && $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") && ::RED:DATAFROM::.getProperty("ReferenceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0 && (::RED:DATAFROM::.getDouble("arap_netamount_after_vat")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M03")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M09")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M14")>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=createSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("wait_ar")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_008_Sales_TaxInvoice")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createSTX"} != null && $F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")}.getProperty("txNo") != null && $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") && ::RED:DATAFROM::.getProperty("ReferenceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0 && (::RED:DATAFROM::.getDouble("arap_netamount_after_vat")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M03")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M09")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M14")>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createflowSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_SET_INVOICE_RV_FROM_AP","ArFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createSTX"} != null && $F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")}.getProperty("txNo") != null && $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") && ::RED:DATAFROM::.getProperty("ReferenceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0 && (::RED:DATAFROM::.getDouble("arap_netamount_after_vat")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M03")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M09")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M14")>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_invoiceItem_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_65_08_Update_AdjustVat_STX","SalestaxinvoiceFacade",$F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=adjust_vat
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createSTX condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "salestaxinvoice,gltx") [AND] $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") [AND] [RT]returnactionmain[ERT].getProperty("ReferenceItem").size()>0 [AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 [AND] ([RT]returnactionmain[ERT].getDouble("arap_netamount_after_vat")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M03")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M09")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M14")>0) facade=SalestaxinvoiceFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_STX_BY_AR[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createflowSTX condition=[RTV]createSTX[ERTV] != null [AND] [RT]createSTX[ERT].getProperty("txNo") != null [AND] $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") [AND] [RT]returnactionmain[ERT].getProperty("ReferenceItem").size()>0 [AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 [AND] ([RT]returnactionmain[ERT].getDouble("arap_netamount_after_vat")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M03")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M09")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M14")>0) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#wait_ar$*$bpName#string#Const#GEN_FI_008_Sales_TaxInvoice
  handler-ejb action=update actionname=update_invoiceItem_AR condition=[RTV]createSTX[ERTV] != null [AND] [RT]createSTX[ERT].getProperty("txNo") != null [AND] $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") [AND] [RT]returnactionmain[ERT].getProperty("ReferenceItem").size()>0 [AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 [AND] ([RT]returnactionmain[ERT].getDouble("arap_netamount_after_vat")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M03")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M09")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M14")>0) facade=ArFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_SET_INVOICE_RV_FROM_AP[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=adjust_vat condition=false facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#[RT]createSTX[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_65_08_Update_AdjustVat_STX[RT]createSTX[ERT]
```

- mapping [GEN_PC_Create_STX_BY_AR](../../mappings/GEN_PC_Create_STX_BY_AR.md) - จาก `-` → `Salestaxinvoice`
- mapping [GEN_FI_P_SET_INVOICE_RV_FROM_AP](../../mappings/GEN_FI_P_SET_INVOICE_RV_FROM_AP.md) - จาก `-` → `Ar`
- mapping [F_65_08_Update_AdjustVat_STX](../../mappings/F_65_08_Update_AdjustVat_STX.md) - จาก `-` → `Salestaxinvoice`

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

### GEN_FI_AR5_Update_UsedAmount_STX_unReserve

```
action-handler-ejbs name=GEN_FI_AR5_Update_UsedAmount_STX_unReserve
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_OB5_Update_UsedAmount_STX_undo","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB5") && ::RED:DATAFROM::.getProperty("ReferenceTaxinvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=unReserve_STX
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=unReserve_STX condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("OB5") [AND] [RT]returnactionmain[ERT].getProperty("ReferenceTaxinvoiceItem").size()>0 facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")$*$model#model#setpredefinemodel#GEN_FI_OB5_Update_UsedAmount_STX_undo[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_OB5_Update_UsedAmount_STX_undo](../../mappings/GEN_FI_OB5_Update_UsedAmount_STX_undo.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_M_AR5_CREATE_RV

```
action-handler-ejbs name=GEN_FI_M_AR5_CREATE_RV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AR5_CREATE_RV","RvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getString("deduct_type").equals("no")) && !(::RED:DATAFROM::.getString("movementtypeCode").equals("AR-23")) && red.plugin.core.CoreFunction.check_createRVfromAR5(::RED:DATAFROM::.getString("txNo")) && red.plugin.core.CoreFunction.check_not_createRVfromAR5(::RED:DATAFROM::.getString("flow_refdocno"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_1 orderno=2 returnkey=autoRV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_RV_01_INIT_REFTAX_INV","RvFacade",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getString("deduct_type").equals("no")) && !(::RED:DATAFROM::.getString("movementtypeCode").equals("AR-23")) && (::RED:DATAFROM::.getString("internal_refdoctype").equals("auto_rv"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=INIT_REFTAX_INV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_RV_initial_fromAR1","RvFacade",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getString("deduct_type").equals("no")) && !(::RED:DATAFROM::.getString("movementtypeCode").equals("AR-23")) && (::RED:DATAFROM::.getString("internal_refdoctype").equals("auto_rv"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=init_AR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_RV_01_INIT_PREPAIDITEM","RvFacade",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=init_Prepaid
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_RV_orderMaterialItem","RvFacade",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getString("deduct_type").equals("no")) && !(::RED:DATAFROM::.getString("movementtypeCode").equals("AR-23")) && (::RED:DATAFROM::.getString("internal_refdoctype").equals("auto_rv"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=orderMatItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AR5_CREATE_RV_SUMVALUE","RvFacade",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getString("deduct_type").equals("no")) && !(::RED:DATAFROM::.getString("movementtypeCode").equals("AR-23")) && (::RED:DATAFROM::.getString("internal_refdoctype").equals("auto_rv"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=after_create
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_RV","RvFacade",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getString("deduct_type").equals("no")) && !(::RED:DATAFROM::.getString("movementtypeCode").equals("AR-23")) && (::RED:DATAFROM::.getString("internal_refdoctype").equals("auto_rv"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=FIFO_Reftax
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AR5_CREATE_RV_Outstanding","RvFacade",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getString("deduct_type").equals("no")) && !(::RED:DATAFROM::.getString("movementtypeCode").equals("AR-23")) && (::RED:DATAFROM::.getString("internal_refdoctype").equals("auto_rv"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=outstanding
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_9",$CURRENTUSERID}
      process ⇒ $P..{"docList_9",LIST($F.getModels("RvFacade","external_refdoctype="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_9",new String("new")}
      process ⇒ $P..{"bpName_9",new String("GEN_FI_006_RV")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getString("deduct_type").equals("no")) && !(::RED:DATAFROM::.getString("movementtypeCode").equals("AR-23")) && (::RED:DATAFROM::.getString("internal_refdoctype").equals("auto_rv"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_9|docList_9|state_9|bpName_9 orderno=10 returnkey=changeToFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=autoRV condition=!([RT]returnactionmain[ERT].getString("deduct_type").equals("no")) [AND] !([RT]returnactionmain[ERT].getString("movementtypeCode").equals("AR-23")) [AND] red.plugin.core.CoreFunction.check_createRVfromAR5([RT]returnactionmain[ERT].getString("txNo")) [AND] red.plugin.core.CoreFunction.check_not_createRVfromAR5([RT]returnactionmain[ERT].getString("flow_refdocno")) facade=RvFacade parameter=model#model#setpredefinemodel#GEN_FI_P_AR5_CREATE_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=INIT_REFTAX_INV condition=!([RT]returnactionmain[ERT].getString("deduct_type").equals("no")) [AND] !([RT]returnactionmain[ERT].getString("movementtypeCode").equals("AR-23")) [AND] ([RT]returnactionmain[ERT].getString("internal_refdoctype").equals("auto_rv")) facade=RvFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_RV_01_INIT_REFTAX_INV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=init_AR1 condition=!([RT]returnactionmain[ERT].getString("deduct_type").equals("no")) [AND] !([RT]returnactionmain[ERT].getString("movementtypeCode").equals("AR-23")) [AND] ([RT]returnactionmain[ERT].getString("internal_refdoctype").equals("auto_rv")) facade=RvFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_RV_initial_fromAR1[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=init_Prepaid condition=false facade=RvFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_RV_01_INIT_PREPAIDITEM[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=orderMatItem condition=!([RT]returnactionmain[ERT].getString("deduct_type").equals("no")) [AND] !([RT]returnactionmain[ERT].getString("movementtypeCode").equals("AR-23")) [AND] ([RT]returnactionmain[ERT].getString("internal_refdoctype").equals("auto_rv")) facade=RvFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_RV_orderMaterialItem[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=after_create condition=!([RT]returnactionmain[ERT].getString("deduct_type").equals("no")) [AND] !([RT]returnactionmain[ERT].getString("movementtypeCode").equals("AR-23")) [AND] ([RT]returnactionmain[ERT].getString("internal_refdoctype").equals("auto_rv")) facade=RvFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_AR5_CREATE_RV_SUMVALUE[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=FIFO_Reftax condition=!([RT]returnactionmain[ERT].getString("deduct_type").equals("no")) [AND] !([RT]returnactionmain[ERT].getString("movementtypeCode").equals("AR-23")) [AND] ([RT]returnactionmain[ERT].getString("internal_refdoctype").equals("auto_rv")) facade=RvFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=outstanding condition=!([RT]returnactionmain[ERT].getString("deduct_type").equals("no")) [AND] !([RT]returnactionmain[ERT].getString("movementtypeCode").equals("AR-23")) [AND] ([RT]returnactionmain[ERT].getString("internal_refdoctype").equals("auto_rv")) facade=RvFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from rvrv a where a.external_refdoctype="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_AR5_CREATE_RV_Outstanding[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=changeToFlow condition=!([RT]returnactionmain[ERT].getString("deduct_type").equals("no")) [AND] !([RT]returnactionmain[ERT].getString("movementtypeCode").equals("AR-23")) [AND] ([RT]returnactionmain[ERT].getString("internal_refdoctype").equals("auto_rv")) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("RvFacade","external_refdoctype="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_006_RV
```

- mapping [GEN_FI_P_AR5_CREATE_RV](../../mappings/GEN_FI_P_AR5_CREATE_RV.md) - จาก `-` → `Rv`
- mapping [GEN_FI_P_RV_01_INIT_REFTAX_INV](../../mappings/GEN_FI_P_RV_01_INIT_REFTAX_INV.md) - จาก `-` → `Rv`
- mapping [GEN_FI_P_RV_initial_fromAR1](../../mappings/GEN_FI_P_RV_initial_fromAR1.md) - จาก `-` → `Rv`
- mapping [GEN_FI_P_RV_01_INIT_PREPAIDITEM](../../mappings/GEN_FI_P_RV_01_INIT_PREPAIDITEM.md) - จาก `-` → `Pv`
- mapping [GEN_FI_P_RV_orderMaterialItem](../../mappings/GEN_FI_P_RV_orderMaterialItem.md) - จาก `-` → `Rv`
- mapping [GEN_FI_P_AR5_CREATE_RV_SUMVALUE](../../mappings/GEN_FI_P_AR5_CREATE_RV_SUMVALUE.md) - จาก `-` → `Rv`
- mapping [GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_RV](../../mappings/GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_RV.md) - จาก `-` → `Rv`
- mapping [GEN_FI_P_AR5_CREATE_RV_Outstanding](../../mappings/GEN_FI_P_AR5_CREATE_RV_Outstanding.md) - จาก `-` → `Rv`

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

`GEN_FI_005_AR5.xml`

```
bpbd-view
  businessprocess name=GEN_FI_005_AR5
```

## ตัวกรอง worklist

`GEN_FI_005_AR5.xml`

```
workflow-filter
  business-process name=GEN_FI_005_AR5
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=AR5 data-type=red.inf.ar.ar.ArModel flow-destination=4,7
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
          filter-attribute-member businessdocument-from=AR5 data-type=red.inf.ar.ar.ArModel flow-destination=8,10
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
          filter-attribute-member businessdocument-from=AR5 data-type=red.inf.ar.ar.ArModel flow-destination=12,13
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_005_AR5.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_FI_005_AR5_A1` → flow 1,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028
- accept: roles `GEN_FI_005_AR5_A12` → flow 12,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028
- accept: roles `GEN_FI_005_AR5_A13` → flow 13,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028
- accept: roles `GEN_FI_005_AR5_A4` → flow 4,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028
- accept: roles `GEN_FI_005_AR5_A7` → flow 7,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028
- accept: roles `GEN_FI_005_AR5_A8` → flow 8,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028
- accept: roles `GEN_FI_005_AR5_A9` → flow 9,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028
- accept: roles `Super_GEN_FI_005_AR5_A11` → flow 11,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028
- accept: roles `Super_GEN_FI_005_AR5_A15` → flow 15,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028
- accept: roles `Super_GEN_FI_005_AR5_A16` → flow 16,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028
- accept: roles `Super_GEN_FI_005_AR5_A5` → flow 5,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,7,8,9,11,12,13,15,16,3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_005_AR5.xml`
- accept: roles `GEN_FI_005_AR5_A12_U` → flow 3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028,12
- accept: roles `GEN_FI_005_AR5_A2_U` → flow 3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028,2
- accept: roles `GEN_FI_005_AR5_A4_U` → flow 3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028,4
- accept: roles `GEN_FI_005_AR5_A8_U` → flow 3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028,8
- accept: roles `GEN_FI_005_AR5_A9_U` → flow 3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028,9
- accept: roles `Super_GEN_FI_005_AR5_A11_U` → flow 3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028,11
- accept: roles `Super_GEN_FI_005_AR5_A13_U` → flow 3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028,13
- accept: roles `Super_GEN_FI_005_AR5_A15_U` → flow 3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028,15
- accept: roles `Super_GEN_FI_005_AR5_A16_U` → flow 3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028,16
- accept: roles `Super_GEN_FI_005_AR5_A16_U` → flow 3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028,16
- accept: roles `Super_GEN_FI_005_AR5_A7_U` → flow 3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028,7
- accept: roles `Super_SUPER_FLOW` → flow 3000010,3000012,3000015,3000016,3000018,3000021,3000022,3000025,3000026,3000028,2,4,7,8,9,11,12,13,15,16

