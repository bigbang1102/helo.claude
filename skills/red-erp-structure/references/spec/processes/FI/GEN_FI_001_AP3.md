# BP GEN_FI_001_AP3

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_001_AP3.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_001_AP3 [null]
  [1] สร้างใบตั้งเจ้าหนี้ | act=newFrom | src=AP3([INITIAL]),IB(active1)@GEN_PC_005,IB(active1P)@GEN_PC_005,IB(active3)@GEN_PC_005 | scr=AP3/create | ejb=ApFacade.create
  [3] ยืนยันใบตั้งเจ้าหนี้ | act=confirm | src=AP3(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP3
  [4] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 1 | act=confirm | src=AP3(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP3
  [7] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 1 | act=update | src=AP3(wait) | scr=AP3/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
  [8] แก้ไขและยืนยันระดับที่ 1 | act=update | src=AP3(wait) | scr=AP3/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP3
  [5] ปิดใบตั้งเจ้าหนี้ | act=confirm | src=AP3(active),AP3(active),AP3(active),AP3(active),AP3(active),AP3(activeP),AP3(active) | scr=/ | ejb=ApFacade.getWFDIReferenceList
  [10] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 2 | act=confirm | src=AP3(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP3
  [9] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 2 | act=update | src=AP3(wait1) | scr=AP3/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
  [11] แก้ไขและยืนยันระดับที่ 2 | act=update | src=AP3(wait1) | scr=AP3/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP3
  [12] ยืนยันใบตั้งเจ้าหนี้ระดับที่ 3 | act=confirm | src=AP3(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentAP3
  [13] แก้ไขใบตั้งเจ้าหนี้ระดับที่ 3 | act=update | src=AP3(wait2) | scr=AP3/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
  [14] แก้ไขและยืนยันระดับที่ 3 | act=update | src=AP3(wait2) | scr=AP3/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PluginControllerFacade.changeStateParentAP3
  [15] รอปรับปรุงเจ้าหนี้ | act=waitstate | src=AP3(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [16] รอใบกำกับภาษี | act=waitstate | src=AP3(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [17] แก้ไขใบกำกับภาษี | act=update | src=AP3(successT),AP3(activeT) | scr=AP3/create | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update
  [6] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AP3(success3) | scr=/ | ejb=WFControllerFacade.waitstate
  [18] แก้ไขใบกำกับภาษี | act=update | src=AP3(success3T) | scr=AP3/create | ejb=ApFacade.update
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_M_AFTER_CREATE_CalRefItem_AP_1

```
action-handler-ejbs name=GEN_FI_M_AFTER_CREATE_CalRefItem_AP_1
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AFTER_CREATE_CalRefItem_AP","ApFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_162212043998321
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_162212043998321 facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_AFTER_CREATE_CalRefItem_AP[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_AFTER_CREATE_CalRefItem_AP](../../mappings/GEN_FI_AFTER_CREATE_CalRefItem_AP.md) - จาก `-` → `Ap`

### GEN_FI_AP_AfterCreate

```
action-handler-ejbs name=GEN_FI_AP_AfterCreate
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AP_deleteReferenceItem_add","ApFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=deleteRefitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AP_AfterCreate","ApFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")}
      process ⇒ $P..{"state_3",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString.("status").equals("__NEW") || ::RED:DATAFROM::.getString.("status").equals("new")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active1P
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=deleteRefitem condition=false facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_AP_deleteReferenceItem_add[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=afterCreate facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_AP_AfterCreate[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=active1P condition=[RT]returnactionmain[ERT].getString.("status").equals("__NEW") [OR] [RT]returnactionmain[ERT].getString.("status").equals("new") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")$*$state#string#Const#active1P
```

- mapping [GEN_FI_AP_deleteReferenceItem_add](../../mappings/GEN_FI_AP_deleteReferenceItem_add.md) - จาก `-` → `Ap`
- mapping [GEN_FI_AP_AfterCreate](../../mappings/GEN_FI_AP_AfterCreate.md) - จาก `-` → `Ap`

### GEN_FI_M_STATUS2_IB_AP3

```
action-handler-ejbs name=GEN_FI_M_STATUS2_IB_AP3
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"IB\") || $ITEM.{\"flow_refdoctype\"}.equals(\"IB5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STATUS2_IB_AP3","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"IB\") || $ITEM.{\"flow_refdoctype\"}.equals(\"IB5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=IB_STATUS2
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=IB_STATUS2 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("IB") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("IB5") facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"IB\")[OR]$ITEM.{\"flow_refdoctype\"}.equals(\"IB5\"))")$*$model#model#setpredefinemodel#GEN_FI_P_STATUS2_IB_AP3[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_STATUS2_IB_AP3](../../mappings/GEN_FI_P_STATUS2_IB_AP3.md) - จาก `-` → `Inbounddelivery`

### GEN_FI_M_STATUS2_IB_AP3_UNDO

```
action-handler-ejbs name=GEN_FI_M_STATUS2_IB_AP3_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"IB\") || $ITEM.{\"flow_refdoctype\"}.equals(\"IB5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STATUS2_IB_AP3_UNDO","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"IB\") || $ITEM.{\"flow_refdoctype\"}.equals(\"IB5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=IB_STATUS2_UNDO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (GETSUMVALUE($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))==($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")}
      process ⇒ $P..{"state_2",new String("active1")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (GETSUMVALUE($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))!=($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")}
      process ⇒ $P..{"state_3",new String("active1P")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active1P
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=IB_STATUS2_UNDO condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("IB") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("IB5") facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"IB\")[OR]$ITEM.{\"flow_refdoctype\"}.equals(\"IB5\"))")$*$model#model#setpredefinemodel#GEN_FI_P_STATUS2_IB_AP3_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=active1 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] (GETSUMVALUE($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))==($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=active1P facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] (GETSUMVALUE($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))!=($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")$*$state#string#Const#active1P
```

- mapping [GEN_FI_P_STATUS2_IB_AP3_UNDO](../../mappings/GEN_FI_P_STATUS2_IB_AP3_UNDO.md) - จาก `-` → `Inbounddelivery`

### GEN_FI_FTM_001_AP_CREATE_PTX_UNDO

```
action-handler-ejbs name=GEN_FI_FTM_001_AP_CREATE_PTX_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM apap a, purchasetaxinvoicepurchasetaxinvoice b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by b.txno","true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ false && $VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=cancel_PTX_createFromAP
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=cancel_PTX_createFromAP condition=false[AND]$VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y")[AND][RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0 [AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM apap a, purchasetaxinvoicepurchasetaxinvoice b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" group by b.txno","true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")$*$state#string#Const#cancel
```


### GEN_PC_M_Update_IB_From_AP_UNDO

```
action-handler-ejbs name=GEN_PC_M_Update_IB_From_AP_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_Update_IB_status_UNDO","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_IBstatus
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\") && (GETSUMVALUE($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))==($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")}
      process ⇒ $P..{"state_2",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=IB_active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\") && (GETSUMVALUE($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))!=($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")}
      process ⇒ $P..{"state_3",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=IB_active1P
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_IBstatus condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("IB") facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")$*$model#model#setpredefinemodel#GEN_PC_P_Update_IB_status_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=IB_active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("IB") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"IB\") [AND] (GETSUMVALUE($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))==($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=IB_active1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("IB") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"IB\") [AND] (GETSUMVALUE($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\"))!=($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")$*$state#string#Const#active1P
```

- mapping [GEN_PC_P_Update_IB_status_UNDO](../../mappings/GEN_PC_P_Update_IB_status_UNDO.md) - จาก `-` → `Inbounddelivery`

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


### GEN_FI_M_AP3_UPDATE_PTX_UNDO

```
action-handler-ejbs name=GEN_FI_M_AP3_UPDATE_PTX_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AP3_UPDATE_PTX_UNDO","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_settlePTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_10_Update_payAmount_PTX_from_AP_UNDO","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update_headerPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")!=0")}
      process ⇒ $P..{"state_3",new String("activeTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")!=0")}
      process ⇒ $P..{"state_4",new String("activeS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=activeS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")!=0")}
      process ⇒ $P..{"state_5",new String("successTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=successTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")!=0")}
      process ⇒ $P..{"state_6",new String("successS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=successS
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_settlePTX condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#GEN_FI_AP3_UPDATE_PTX_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_headerPTX condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#F_31_02_10_Update_payAmount_PTX_from_AP_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=activeTS condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")!=0")$*$state#string#Const#activeTS
  handler-ejb action=changeStateWFDIList actionname=activeS condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")!=0")$*$state#string#Const#activeS
  handler-ejb action=changeStateWFDIList actionname=successTS condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")!=0")$*$state#string#Const#successTS
  handler-ejb action=changeStateWFDIList actionname=successS condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")!=0")$*$state#string#Const#successS
```

- mapping [GEN_FI_AP3_UPDATE_PTX_UNDO](../../mappings/GEN_FI_AP3_UPDATE_PTX_UNDO.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [F_31_02_10_Update_payAmount_PTX_from_AP_UNDO](../../mappings/F_31_02_10_Update_payAmount_PTX_from_AP_UNDO.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_FI_M_AP3_UPDATE_AP1_UNDO

```
action-handler-ejbs name=GEN_FI_M_AP3_UPDATE_AP1_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AP3_UPDATE_AP1_UNDO","ApFacade",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_settleAP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_2",new String("success1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=AP1_success1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_settleAP1 condition=[RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\")")$*$model#model#setpredefinemodel#GEN_FI_AP3_UPDATE_AP1_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=AP1_success1 condition=[RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")$*$state#string#Const#success1
```

- mapping [GEN_FI_AP3_UPDATE_AP1_UNDO](../../mappings/GEN_FI_AP3_UPDATE_AP1_UNDO.md) - จาก `-` → `Ap`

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

### GEN_PC_M_Update_IB_From_AP

```
action-handler-ejbs name=GEN_PC_M_Update_IB_From_AP
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_Update_IB_status","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "purchasetaxinvoice,gltx") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=IB_Status
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\") && GETSUMVALUE($F.{\"InbounddeliveryFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "purchasetaxinvoice,gltx") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=IB_success
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=IB_Status condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "purchasetaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("IB") facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")$*$model#model#setpredefinemodel#GEN_PC_P_Update_IB_status[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=IB_success condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "purchasetaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("IB") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"IB\") [AND] GETSUMVALUE($F.{\"InbounddeliveryFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
```

- mapping [GEN_PC_P_Update_IB_status](../../mappings/GEN_PC_P_Update_IB_status.md) - จาก `-` → `Inbounddelivery`

### GEN_FI_M_AP3_UPDATE_PTX

```
action-handler-ejbs name=GEN_FI_M_AP3_UPDATE_PTX
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AP3_UPDATE_PTX","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "purchasetaxinvoice,gltx") && ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UPDATE SETTLEMENT PTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_10_Update_payAmount_PTX_from_AP","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "purchasetaxinvoice,gltx") && ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=UPDATE_PTX_HEADER
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=UPDATE SETTLEMENT PTX condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "purchasetaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#GEN_FI_AP3_UPDATE_PTX[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=UPDATE_PTX_HEADER condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "purchasetaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#F_31_02_10_Update_payAmount_PTX_from_AP[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_AP3_UPDATE_PTX](../../mappings/GEN_FI_AP3_UPDATE_PTX.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [F_31_02_10_Update_payAmount_PTX_from_AP](../../mappings/F_31_02_10_Update_payAmount_PTX_from_AP.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_FI_M_03_ChangeState_PTX

```
action-handler-ejbs name=GEN_FI_M_03_ChangeState_PTX
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")==0")}
      process ⇒ $P..{"state_1",new String("activeT")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")==0")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")==0")}
      process ⇒ $P..{"state_3",new String("successT")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")==0")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=success
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=activeT condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx") [AND] [RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")==0")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=active condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx") [AND] [RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")==0")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=successT condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx") [AND] [RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")==0")$*$state#string#Const#successT
  handler-ejb action=changeStateWFDIList actionname=success condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx") [AND] [RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")==0")$*$state#string#Const#success
```


### GEN_FI_M_AP3_UPDATE_AP1

```
action-handler-ejbs name=GEN_FI_M_AP3_UPDATE_AP1
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AP3_UPDATE_AP1","ApFacade",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "purchasetaxinvoice,gltx") && ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_settlement
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "purchasetaxinvoice,gltx") && ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=change state to success
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_settlement condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "purchasetaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\")")$*$model#model#setpredefinemodel#GEN_FI_AP3_UPDATE_AP1[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=change state to success condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "purchasetaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")$*$state#string#Const#success
```

- mapping [GEN_FI_AP3_UPDATE_AP1](../../mappings/GEN_FI_AP3_UPDATE_AP1.md) - จาก `-` → `Ap`

### GEN_FI_M_AverageAP

```
action-handler-ejbs name=GEN_FI_M_AverageAP
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Average_AP","ApFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "purchasetaxinvoice,gltx") && ::RED:DATAFROM::.getProperty("DepositItem").size()>0 || ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=averageAP
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=averageAP condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "purchasetaxinvoice,gltx") [AND] [RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 [OR] [RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Average_AP[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_Average_AP](../../mappings/GEN_FI_P_Average_AP.md) - จาก `-` → `Ap`

### GEN_FI_CREATE_PRC_BY_AP

```
action-handler-ejbs name=GEN_FI_CREATE_PRC_BY_AP
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_CREATE_PRC_BY_AP","PricechangeFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("movementtypeCode").equals("AP-03")) && (::RED:DATAFROM::.getDouble("positive_adjust") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust") > 0 || ::RED:DATAFROM::.getDouble("positive_adjust_from_exchangerate") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust_from_exchangerate") > 0 || ::RED:DATAFROM::.getDouble("positive_adjust_from_other") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust_from_other") > 0 || ::RED:DATAFROM::.getDouble("adjust_manual_amount") != 0) && (!red.plugin.core.MappingFunction.checkCreatePRCfromAP($F,::RED:DATAFROM::).equals("gltx"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PricechangeFacade action=create parameter-list=model_1 orderno=2 returnkey=CREATE PRC_BY_AP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_CREATE_PRC_BY_AP_EXPEND","PricechangeFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (::RED:DATAFROM::.getString("movementtypeCode").equals("AP-03")) && (::RED:DATAFROM::.getDouble("positive_adjust") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust") > 0 || ::RED:DATAFROM::.getDouble("positive_adjust_from_exchangerate") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust_from_exchangerate") > 0 || ::RED:DATAFROM::.getDouble("positive_adjust_from_other") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust_from_other") > 0 || ::RED:DATAFROM::.getDouble("adjust_manual_amount") != 0) && (!red.plugin.core.MappingFunction.checkCreatePRCfromAP($F,::RED:DATAFROM::).equals("gltx"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PricechangeFacade action=create parameter-list=model_2 orderno=3 returnkey=CREATE PRC_BY_AP_EXPEND
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"docList_3",LIST($F.getModels("PricechangeFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_MM_004_PriceChange")}
    and-condition
      condition ⇒ (::RED:DATAFROM::.getDouble("positive_adjust") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust") > 0 || ::RED:DATAFROM::.getDouble("positive_adjust_from_exchangerate") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust_from_exchangerate") > 0 || ::RED:DATAFROM::.getDouble("positive_adjust_from_other") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust_from_other") > 0 || ::RED:DATAFROM::.getDouble("adjust_manual_amount") != 0) && (!red.plugin.core.MappingFunction.checkCreatePRCfromAP($F,::RED:DATAFROM::).equals("gltx"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_3|docList_3|state_3|bpName_3 orderno=4 returnkey=CHANGE_STATE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_24_CreateGltx_AP_PRC","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ((::RED:DATAFROM::.getDouble("positive_adjust") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust") > 0 || ::RED:DATAFROM::.getDouble("positive_adjust_from_exchangerate") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust_from_exchangerate") > 0 || ::RED:DATAFROM::.getDouble("positive_adjust_from_other") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust_from_other") > 0 || ::RED:DATAFROM::.getDouble("adjust_manual_amount") != 0) && (!red.plugin.core.MappingFunction.checkCreatePRCfromAP($F,::RED:DATAFROM::).equals("prc")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_4 orderno=5 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate_AP_PRC","GltxFacade",LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ((::RED:DATAFROM::.getDouble("positive_adjust") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust") > 0 || ::RED:DATAFROM::.getDouble("positive_adjust_from_exchangerate") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust_from_exchangerate") > 0 || ::RED:DATAFROM::.getDouble("positive_adjust_from_other") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust_from_other") > 0 || ::RED:DATAFROM::.getDouble("adjust_manual_amount") != 0) && (!red.plugin.core.MappingFunction.checkCreatePRCfromAP($F,::RED:DATAFROM::).equals("prc")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"docList_6",LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"\")")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_AC_005")}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ((::RED:DATAFROM::.getDouble("positive_adjust") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust") > 0 || ::RED:DATAFROM::.getDouble("positive_adjust_from_exchangerate") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust_from_exchangerate") > 0 || ::RED:DATAFROM::.getDouble("positive_adjust_from_other") > 0 || ::RED:DATAFROM::.getDouble("negative_adjust_from_other") > 0 || ::RED:DATAFROM::.getDouble("adjust_manual_amount") != 0) && (!red.plugin.core.MappingFunction.checkCreatePRCfromAP($F,::RED:DATAFROM::).equals("prc")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_6|docList_6|state_6|bpName_6 orderno=7 returnkey=ChangeStateNewPI_GL
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=CREATE PRC_BY_AP condition=(![RT]returnactionmain[ERT].getString("movementtypeCode").equals("AP-03")) [AND] ([RT]returnactionmain[ERT].getDouble("positive_adjust") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust") > 0 [OR] [RT]returnactionmain[ERT].getDouble("positive_adjust_from_exchangerate") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust_from_exchangerate") > 0 [OR] [RT]returnactionmain[ERT].getDouble("positive_adjust_from_other") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust_from_other") > 0 [OR] [RT]returnactionmain[ERT].getDouble("adjust_manual_amount") != 0) [AND] (!red.plugin.core.MappingFunction.checkCreatePRCfromAP($F,[RT]returnactionmain[ERT]).equals("gltx")) facade=PricechangeFacade parameter=model#model#setpredefinemodel#GEN_FI_CREATE_PRC_BY_AP[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=CREATE PRC_BY_AP_EXPEND condition=([RT]returnactionmain[ERT].getString("movementtypeCode").equals("AP-03")) [AND] ([RT]returnactionmain[ERT].getDouble("positive_adjust") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust") > 0 [OR] [RT]returnactionmain[ERT].getDouble("positive_adjust_from_exchangerate") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust_from_exchangerate") > 0 [OR] [RT]returnactionmain[ERT].getDouble("positive_adjust_from_other") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust_from_other") > 0 [OR] [RT]returnactionmain[ERT].getDouble("adjust_manual_amount") != 0) [AND] (!red.plugin.core.MappingFunction.checkCreatePRCfromAP($F,[RT]returnactionmain[ERT]).equals("gltx")) facade=PricechangeFacade parameter=model#model#setpredefinemodel#GEN_FI_CREATE_PRC_BY_AP_EXPEND[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=CHANGE_STATE condition=([RT]returnactionmain[ERT].getDouble("positive_adjust") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust") > 0 [OR] [RT]returnactionmain[ERT].getDouble("positive_adjust_from_exchangerate") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust_from_exchangerate") > 0 [OR] [RT]returnactionmain[ERT].getDouble("positive_adjust_from_other") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust_from_other") > 0 [OR] [RT]returnactionmain[ERT].getDouble("adjust_manual_amount") != 0) [AND] (!red.plugin.core.MappingFunction.checkCreatePRCfromAP($F,[RT]returnactionmain[ERT]).equals("gltx")) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("PricechangeFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_004_PriceChange
  handler-ejb action=create actionname=Create_Gltx condition=($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) [AND] (([RT]returnactionmain[ERT].getDouble("positive_adjust") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust") > 0 [OR] [RT]returnactionmain[ERT].getDouble("positive_adjust_from_exchangerate") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust_from_exchangerate") > 0 [OR] [RT]returnactionmain[ERT].getDouble("positive_adjust_from_other") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust_from_other") > 0 [OR] [RT]returnactionmain[ERT].getDouble("adjust_manual_amount") != 0) [AND] (!red.plugin.core.MappingFunction.checkCreatePRCfromAP($F,[RT]returnactionmain[ERT]).equals("prc"))) facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_06_24_CreateGltx_AP_PRC[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_Gltx_AfterCreate condition=($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) [AND] (([RT]returnactionmain[ERT].getDouble("positive_adjust") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust") > 0 [OR] [RT]returnactionmain[ERT].getDouble("positive_adjust_from_exchangerate") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust_from_exchangerate") > 0 [OR] [RT]returnactionmain[ERT].getDouble("positive_adjust_from_other") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust_from_other") > 0 [OR] [RT]returnactionmain[ERT].getDouble("adjust_manual_amount") != 0) [AND] (!red.plugin.core.MappingFunction.checkCreatePRCfromAP($F,[RT]returnactionmain[ERT]).equals("prc"))) facade=GltxFacade parameter=oldTxNo#String#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:txNo:key","true")$*$model#model#setpredefinemodel#F_48_06_Update_Gltx_AfterCreate_AP_PRC[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateNewPI_GL condition=($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) [AND] (([RT]returnactionmain[ERT].getDouble("positive_adjust") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust") > 0 [OR] [RT]returnactionmain[ERT].getDouble("positive_adjust_from_exchangerate") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust_from_exchangerate") > 0 [OR] [RT]returnactionmain[ERT].getDouble("positive_adjust_from_other") > 0 [OR] [RT]returnactionmain[ERT].getDouble("negative_adjust_from_other") > 0 [OR] [RT]returnactionmain[ERT].getDouble("adjust_manual_amount") != 0) [AND] (!red.plugin.core.MappingFunction.checkCreatePRCfromAP($F,[RT]returnactionmain[ERT]).equals("prc"))) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
```

- mapping [GEN_FI_CREATE_PRC_BY_AP](../../mappings/GEN_FI_CREATE_PRC_BY_AP.md) - จาก `-` → `Pricechange`
- mapping [GEN_FI_CREATE_PRC_BY_AP_EXPEND](../../mappings/GEN_FI_CREATE_PRC_BY_AP_EXPEND.md) - จาก `-` → `Pricechange`
- mapping [F_48_06_24_CreateGltx_AP_PRC](../../mappings/F_48_06_24_CreateGltx_AP_PRC.md) - จาก `-` → `Gltx`
- mapping [F_48_06_Update_Gltx_AfterCreate_AP_PRC](../../mappings/F_48_06_Update_Gltx_AfterCreate_AP_PRC.md) - จาก `-` → `Gltx`

### GEN_FI_FTM_001_AP_CREATE_PTX

```
action-handler-ejbs name=GEN_FI_FTM_001_AP_CREATE_PTX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_PTX_BY_AP","PurchasetaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=createPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_004_Purchase_TaxInvoice")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createflowPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Update_Invoice_payStatus_after_auto_PTX","ApFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update state after create
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createPTX condition=$VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y")[AND][RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0[AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 facade=PurchasetaxinvoiceFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_PTX_BY_AP[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createflowPTX condition=$VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y")[AND][RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0[AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_004_Purchase_TaxInvoice
  handler-ejb action=update actionname=update state after create condition=$VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y")[AND][RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0[AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_Update_Invoice_payStatus_after_auto_PTX[RT]returnactionmain[ERT]
```

- mapping [GEN_PC_Create_PTX_BY_AP](../../mappings/GEN_PC_Create_PTX_BY_AP.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [GEN_FI_Update_Invoice_payStatus_after_auto_PTX](../../mappings/GEN_FI_Update_Invoice_payStatus_after_auto_PTX.md) - จาก `-` → `Ap`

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


### GEN_CO_FTM_002_POSTBG_AP

```
action-handler-ejbs name=GEN_CO_FTM_002_POSTBG_AP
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
      process ⇒ $P..{"aPredefineNameDR_1",new String("GEN_CO_FTP_002_POST_DR_AP")}
    and-condition
      condition ⇒ ($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && ::RED:DATAFROM::.getProperty("ReferenceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameCR_1|aPredefineNameDR_1 orderno=2 returnkey=PostBG
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("BudgetupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("PostbudgetFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("BudgetupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("PostbudgetMovementModels")}
      process ⇒ $P..{"aPredefineNameCR_2",new String("GEN_CO_FTP_003_POST_CR")}
      process ⇒ $P..{"aPredefineNameDR_2",new String("GEN_CO_FTP_002_POST_DR_AP_notRef")}
    and-condition
      condition ⇒ ($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && ::RED:DATAFROM::.getProperty("ReferenceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameCR_2|aPredefineNameDR_2 orderno=3 returnkey=PostBG
```

stringlist:
```
handler-ejbs
  handler-ejb action=doPostingProcess actionname=PostBG condition=($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) [AND] red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx") [AND] [RT]returnactionmain[ERT].getProperty("ReferenceItem").size()>0 facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#BudgetupdateFacade$*$aPostingFacade#string#Const#PostbudgetFacade$*$aPostingMapFrom#string#Const#BudgetupdateModel$*$aPostingMapTo#string#Const#PostbudgetMovementModels$*$aPredefineNameCR#string#Const#GEN_CO_FTP_003_POST_CR$*$aPredefineNameDR#string#Const#GEN_CO_FTP_002_POST_DR_AP
  handler-ejb action=doPostingProcess actionname=PostBG condition=($VG.getString("MOVEMENTTYPE_NOT_DO_BUDGET").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) [AND] red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx") [AND] [RT]returnactionmain[ERT].getProperty("ReferenceItem").size()>0 facade=PluginControllerFacade parameter=paramP#model#System#$P.clone()$*$actionmainMD#model#System#[RT]returnactionmain[ERT]$*$aPostTxFacade#string#Const#BudgetupdateFacade$*$aPostingFacade#string#Const#PostbudgetFacade$*$aPostingMapFrom#string#Const#BudgetupdateModel$*$aPostingMapTo#string#Const#PostbudgetMovementModels$*$aPredefineNameCR#string#Const#GEN_CO_FTP_003_POST_CR$*$aPredefineNameDR#string#Const#GEN_CO_FTP_002_POST_DR_AP_notRef
```


### FT_58_04_01_AssignCostcenterAP

```
action-handler-ejbs name=FT_58_04_01_AssignCostcenterAP
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_58_06_01_AssignCostcenterkeyValueAP","ApFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && ::RED:DATAFROM::.getProperty("distribute_cost").equals("auto")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=AssignCostcenterkeyValue
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ApFacade", $RETURN_EXEC.{"AssignCostcenterkeyValue"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_58_06_02_AssignDistributecostcenterAP","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"AssignCostcenterkeyValue"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"AssignCostcenterkeyValue"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && ::RED:DATAFROM::.getProperty("distribute_cost").equals("auto")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=AssignDistributecostcenter
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=AssignCostcenterkeyValue condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx") [AND] [RT]returnactionmain[ERT].getProperty("distribute_cost").equals("auto") facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_58_06_01_AssignCostcenterkeyValueAP[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=AssignDistributecostcenter condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx") [AND] [RT]returnactionmain[ERT].getProperty("distribute_cost").equals("auto") facade=ApFacade parameter=oldTxNo#String#System#[RT]AssignCostcenterkeyValue[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_58_06_02_AssignDistributecostcenterAP[RT]AssignCostcenterkeyValue[ERT]
```

- mapping [F_58_06_01_AssignCostcenterkeyValueAP](../../mappings/F_58_06_01_AssignCostcenterkeyValueAP.md) - จาก `-` → `Ap`
- mapping [F_58_06_02_AssignDistributecostcenterAP](../../mappings/F_58_06_02_AssignDistributecostcenterAP.md) - จาก `-` → `Ap`

### FT_48_06_03_CreateGltx_AP_wildfly

```
action-handler-ejbs name= FT_48_06_03_CreateGltx_AP_wildfly
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_03_CreateGltx_AP_wildfly","GltxFacade",::RED:DATAFROM::,$F,$P)}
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
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPU_AP","ApsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from apap a inner join apapmaterialitem b on a.id=b.apid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_4 orderno=5 returnkey=CreateAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=ChangeStateNewPI_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPSU_AP","ApspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from apap a inner join apapmaterialitem b on a.id=b.apid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=create parameter-list=model_6 orderno=7 returnkey=CreateAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_7",$CURRENTUSERID}
      process ⇒ $P..{"txType_7",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_7",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_7",new String("new")}
      process ⇒ $P..{"bpName_7",new String("GEN_FI_021_APSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_7|txType_7|txNo_7|state_7|bpName_7 orderno=8 returnkey=ChangeStateNewPI_APSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARU_AP","ArsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from apap a inner join apapmaterialitem b on a.id=b.apid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_8 orderno=9 returnkey=CreateARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_9",$CURRENTUSERID}
      process ⇒ $P..{"txType_9",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_9",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_9",new String("new")}
      process ⇒ $P..{"bpName_9",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_9|txType_9|txNo_9|state_9|bpName_9 orderno=10 returnkey=ChangeStateNewPI_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_10",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARSU_AP","ArspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from apap a inner join apapmaterialitem b on a.id=b.apid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=create parameter-list=model_10 orderno=11 returnkey=CreateARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_11",$CURRENTUSERID}
      process ⇒ $P..{"txType_11",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_11",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_11",new String("new")}
      process ⇒ $P..{"bpName_11",new String("GEN_FI_022_ARSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_11|txType_11|txNo_11|state_11|bpName_11 orderno=12 returnkey=ChangeStateNewPI_ARSU
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_Gltx condition=red.plugin.core.fi.ConditionList.checkCreateGLTX_new([RT]returnactionmain[ERT]) facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_06_03_CreateGltx_AP_wildfly[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateNewPI_Gltx condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a  where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 [AND] ![RT]returnactionmain[ERT].getString("internal_refdoctype").equals("upload") facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=createDIPIByDocList actionname=ChangeStateSuccess1PI_Gltx condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a  where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 [AND] [RT]returnactionmain[ERT].getString("internal_refdoctype").equals("upload") facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success1$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=create actionname=CreateAPU condition=$VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from apap a inner join apapmaterialitem b on a.id=b.apid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0 facade=ApsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPU_AP[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_APU condition=[RTV]CreateAPU[ERTV] != null [AND] [RT]CreateAPU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateAPU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateAPU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_012_APUpdate
  handler-ejb action=create actionname=CreateAPSU condition=$VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from apap a inner join apapmaterialitem b on a.id=b.apid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0 facade=ApspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPSU_AP[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_APSU condition=[RTV]CreateAPSU[ERTV] != null [AND] [RT]CreateAPSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateAPSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateAPSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_021_APSpecialUpdate
  handler-ejb action=create actionname=CreateARU condition=$VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from apap a inner join apapmaterialitem b on a.id=b.apid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0 facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARU_AP[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_ARU condition=[RTV]CreateARU[ERTV] != null [AND] [RT]CreateARU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateARU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateARU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=create actionname=CreateARSU condition=$VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from apap a inner join apapmaterialitem b on a.id=b.apid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0 facade=ArspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARSU_AP[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_ARSU condition=[RTV]CreateARSU[ERTV] != null [AND] [RT]CreateARSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateARSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateARSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_022_ARSpecialUpdate
```

- mapping [F_48_06_03_CreateGltx_AP_wildfly](../../mappings/F_48_06_03_CreateGltx_AP_wildfly.md) - จาก `-` → `Gltx`
- mapping [F_41_04_02_CreateAPU_AP](../../mappings/F_41_04_02_CreateAPU_AP.md) - จาก `-` → `Apsubledgerupdate`
- mapping [F_41_04_02_CreateAPSU_AP](../../mappings/F_41_04_02_CreateAPSU_AP.md) - จาก `-` → `Apspecialsubledgerupdate`
- mapping [F_41_04_01_CreateARU_AP](../../mappings/F_41_04_01_CreateARU_AP.md) - จาก `-` → `Arsubledgerupdate`
- mapping [F_41_04_01_CreateARSU_AP](../../mappings/F_41_04_01_CreateARSU_AP.md) - จาก `-` → `Arspecialsubledgerupdate`

### GEN_FI_M_SET_PARENT_RV_FROM_AP

```
action-handler-ejbs name=GEN_FI_M_SET_PARENT_RV_FROM_AP
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_SET_PARENT_RV_FROM_AP","ApFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=set_invoiceitem
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=set_invoiceitem facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_SET_PARENT_RV_FROM_AP[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_SET_PARENT_RV_FROM_AP](../../mappings/GEN_FI_P_SET_PARENT_RV_FROM_AP.md) - จาก `-` → `Ap`

### GEN_FI_M_AP_Update_PrepaidItem

```
action-handler-ejbs name=GEN_FI_M_AP_Update_PrepaidItem
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AP_Update_PrepaidItem","ApFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=prepaid_remain
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ red.kernel.util.MyMath.myCompareDouble(::RED:DATAFROM::.getDouble("netamount_after_vat"),::RED:DATAFROM::.getDouble("prepaid_amount"))== 0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_2|state_2 orderno=3 returnkey=updateState_AP3_notPV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_01_Average_InvoiceItem","ApFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=average prepaid to invoiceitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_02_Update_Payamount","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=update header PTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_09_Update_PTX_MatPayamount","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=update matItem payamount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")}
      process ⇒ $P..{"state_6",new String("successT")}
    and-condition
      condition ⇒ red.kernel.util.MyMath.myCompareDouble(::RED:DATAFROM::.getDouble("netamount_after_vat"),::RED:DATAFROM::.getDouble("prepaid_amount"))== 0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=changePTX to successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\")")}
      process ⇒ $P..{"state_7",new String("success")}
    and-condition
      condition ⇒ red.kernel.util.MyMath.myCompareDouble(::RED:DATAFROM::.getDouble("netamount_after_vat"),::RED:DATAFROM::.getDouble("prepaid_amount"))== 0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=changePTX to success
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=prepaid_remain condition=false facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_AP_Update_PrepaidItem[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=updateState_AP3_notPV condition=red.kernel.util.MyMath.myCompareDouble([RT]returnactionmain[ERT].getDouble("netamount_after_vat"),[RT]returnactionmain[ERT].getDouble("prepaid_amount"))== 0 facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT],"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#success
  handler-ejb action=update actionname=average prepaid to invoiceitem condition=[RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_31_02_01_Average_InvoiceItem[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update header PTX condition=[RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("InvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#F_31_02_02_Update_Payamount[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update matItem payamount condition=[RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("InvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#F_31_02_09_Update_PTX_MatPayamount[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changePTX to successT condition=red.kernel.util.MyMath.myCompareDouble([RT]returnactionmain[ERT].getDouble("netamount_after_vat"),[RT]returnactionmain[ERT].getDouble("prepaid_amount"))== 0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("InvoiceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")$*$state#string#Const#successT
  handler-ejb action=changeStateWFDIList actionname=changePTX to success condition=red.kernel.util.MyMath.myCompareDouble([RT]returnactionmain[ERT].getDouble("netamount_after_vat"),[RT]returnactionmain[ERT].getDouble("prepaid_amount"))== 0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("InvoiceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\")")$*$state#string#Const#success
```

- mapping [GEN_FI_AP_Update_PrepaidItem](../../mappings/GEN_FI_AP_Update_PrepaidItem.md) - จาก `-` → `Ap`
- mapping [F_31_02_01_Average_InvoiceItem](../../mappings/F_31_02_01_Average_InvoiceItem.md) - จาก `-` → `Ap`
- mapping [F_31_02_02_Update_Payamount](../../mappings/F_31_02_02_Update_Payamount.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [F_31_02_09_Update_PTX_MatPayamount](../../mappings/F_31_02_09_Update_PTX_MatPayamount.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_FI_M_autoCreate_PV_from_AP

```
action-handler-ejbs name=GEN_FI_M_autoCreate_PV_from_AP
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_autoCreate_PV_by_AP","PvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("paymenttype").equals("ready") && (red.kernel.util.MyMath.myCompareDouble(::RED:DATAFROM::.getDouble("netamount_after_vat"),::RED:DATAFROM::.getDouble("prepaid_amount"))!= 0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=create parameter-list=model_1 orderno=2 returnkey=autoPV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"PvFacade", $RETURN_EXEC.{"autoPV"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Update_AfterUpdate_Create_PV","PvFacade",$F.{"PvFacade", $RETURN_EXEC.{"autoPV"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"PvFacade", $RETURN_EXEC.{"autoPV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoPV"} != null && $F.{"PvFacade", $RETURN_EXEC.{"autoPV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"PvFacade", $RETURN_EXEC.{"autoPV"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Pv_Initial_Witholdingtax","PvFacade",$F.{"PvFacade", $RETURN_EXEC.{"autoPV"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"PvFacade", $RETURN_EXEC.{"autoPV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoPV"} != null && $F.{"PvFacade", $RETURN_EXEC.{"autoPV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=init_WHT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"PvFacade", $RETURN_EXEC.{"autoPV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"PvFacade", $RETURN_EXEC.{"autoPV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_002_PV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoPV"} != null && $F.{"PvFacade", $RETURN_EXEC.{"autoPV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=changeState
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AP_Update_Status_autoPV","ApFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"autoPV"} != null && $F.{"PvFacade", $RETURN_EXEC.{"autoPV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=update_AP
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=autoPV condition=[RT]returnactionmain[ERT].getString("paymenttype").equals("ready") [AND] (red.kernel.util.MyMath.myCompareDouble([RT]returnactionmain[ERT].getDouble("netamount_after_vat"),[RT]returnactionmain[ERT].getDouble("prepaid_amount"))!= 0) facade=PvFacade parameter=model#model#setpredefinemodel#GEN_FI_P_autoCreate_PV_by_AP[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=afterCreate condition=[RTV]autoPV[ERTV] != null [AND] [RT]autoPV[ERT].getProperty("txNo") != null facade=PvFacade parameter=oldTxNo#String#System#[RT]autoPV[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_Update_AfterUpdate_Create_PV[RT]autoPV[ERT]
  handler-ejb action=update actionname=init_WHT condition=[RTV]autoPV[ERTV] != null [AND] [RT]autoPV[ERT].getProperty("txNo") != null facade=PvFacade parameter=oldTxNo#String#System#[RT]autoPV[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Pv_Initial_Witholdingtax[RT]autoPV[ERT]
  handler-ejb action=createDIPI actionname=changeState condition=[RTV]autoPV[ERTV] != null [AND] [RT]autoPV[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]autoPV[ERT].getString("txType")$*$txNo#string#System#[RT]autoPV[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_002_PV
  handler-ejb action=update actionname=update_AP condition=[RTV]autoPV[ERTV] != null [AND] [RT]autoPV[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_AP_Update_Status_autoPV[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_autoCreate_PV_by_AP](../../mappings/GEN_FI_P_autoCreate_PV_by_AP.md) - จาก `-` → `Pv`
- mapping [GEN_FI_Update_AfterUpdate_Create_PV](../../mappings/GEN_FI_Update_AfterUpdate_Create_PV.md) - จาก `-` → `Pv`
- mapping [GEN_FI_P_Pv_Initial_Witholdingtax](../../mappings/GEN_FI_P_Pv_Initial_Witholdingtax.md) - จาก `-` → `Pv`
- mapping [GEN_FI_AP_Update_Status_autoPV](../../mappings/GEN_FI_AP_Update_Status_autoPV.md) - จาก `-` → `Ap`

### GEN_FI_M_AP3_changeState_waitPTX

```
action-handler-ejbs name=GEN_FI_M_AP3_changeState_waitPTX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST( $F.getModels( "ApFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("activeT")}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("movementtypeCode").equals("AP-03")) && $VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()==0 && ::RED:DATAFROM::.getInt("vat_type")!=0 && (::RED:DATAFROM::.getDouble("arap_vat")-::RED:DATAFROM::.getDouble("deposit_vat")!=0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=AP3_activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST( $F.getModels( "ApFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("successT")}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("movementtypeCode").equals("AP-03")) && $VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()==0 && ::RED:DATAFROM::.getInt("vat_type")!=0 && (::RED:DATAFROM::.getDouble("arap_vat")-::RED:DATAFROM::.getDouble("deposit_vat")!=0) && (::RED:DATAFROM::.getDouble("netamount_after_vat")-::RED:DATAFROM::.getDouble("prepaid_amount")==0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=AP3_successT
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=AP3_activeT condition=(![RT]returnactionmain[ERT].getString("movementtypeCode").equals("AP-03")) [AND] $VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y")[AND][RT]returnactionmain[ERT].getProperty("InvoiceItem").size()==0[AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 [AND]([RT]returnactionmain[ERT].getDouble("arap_vat")-[RT]returnactionmain[ERT].getDouble("deposit_vat")!=0) facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "ApFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=AP3_successT condition=(![RT]returnactionmain[ERT].getString("movementtypeCode").equals("AP-03")) [AND] $VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y")[AND][RT]returnactionmain[ERT].getProperty("InvoiceItem").size()==0[AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 [AND]([RT]returnactionmain[ERT].getDouble("arap_vat")-[RT]returnactionmain[ERT].getDouble("deposit_vat")!=0)[AND]([RT]returnactionmain[ERT].getDouble("netamount_after_vat")-[RT]returnactionmain[ERT].getDouble("prepaid_amount")==0) facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( $F.getModels( "ApFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#successT
```


### GEN_FI_M_AutoCreateClearing_From_AP

```
action-handler-ejbs name=GEN_FI_M_AutoCreateClearing_From_AP
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_CREATE_CLEARING_BY_AP","ClearingFacade",::RED:DATAFROM::,$F,$P)}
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
      process ⇒ $P..{"bpName_2",new String("GEN_FI_009_Clearing_AP")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"clearing"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"clearing"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=changestate_clearing
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=clearing facade=ClearingFacade parameter=model#model#setpredefinemodel#GEN_FI_CREATE_CLEARING_BY_AP[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=changestate_clearing condition=[RTV]clearing[ERTV] != null [AND] [RT]clearing[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]clearing[ERT].getString("txType")$*$txNo#string#System#[RT]clearing[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_009_Clearing_AP
```

- mapping [GEN_FI_CREATE_CLEARING_BY_AP](../../mappings/GEN_FI_CREATE_CLEARING_BY_AP.md) - จาก `-` → `Clearing`

### GEN_FI_FTM_001_AP_CREATE_PTX_waitPTX

```
action-handler-ejbs name=GEN_FI_FTM_001_AP_CREATE_PTX_waitPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_PTX_BY_AP","PurchasetaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=createPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_004_Purchase_TaxInvoice")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createflowPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Update_Invoice_payStatus_after_auto_PTX","ApFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update state after create
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createPTX condition=$VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y")[AND][RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0[AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 facade=PurchasetaxinvoiceFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_PTX_BY_AP[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createflowPTX condition=$VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y")[AND][RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0[AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_004_Purchase_TaxInvoice
  handler-ejb action=update actionname=update state after create condition=$VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y")[AND][RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0[AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_Update_Invoice_payStatus_after_auto_PTX[RT]returnactionmain[ERT]
```

- mapping [GEN_PC_Create_PTX_BY_AP](../../mappings/GEN_PC_Create_PTX_BY_AP.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [GEN_FI_Update_Invoice_payStatus_after_auto_PTX](../../mappings/GEN_FI_Update_Invoice_payStatus_after_auto_PTX.md) - จาก `-` → `Ap`

### GEN_FI_M_Update_invoice_waitPTX

```
action-handler-ejbs name=GEN_FI_M_Update_invoice_waitPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_AP_INVOICEITEM_waitPTX","ApFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_inv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_AP_waitPTX","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=header_PTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_06_AP3_Update_PayAmount_PTX_waitPTX","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=item_ptx
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_inv facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_AP_INVOICEITEM_waitPTX[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=header_PTX facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("InvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_AP_waitPTX[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=item_ptx facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("InvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#F_31_02_06_AP3_Update_PayAmount_PTX_waitPTX[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_UPDATE_AP_INVOICEITEM_waitPTX](../../mappings/GEN_FI_UPDATE_AP_INVOICEITEM_waitPTX.md) - จาก `-` → `Ap`
- mapping [GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_AP_waitPTX](../../mappings/GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_AP_waitPTX.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [F_31_02_06_AP3_Update_PayAmount_PTX_waitPTX](../../mappings/F_31_02_06_AP3_Update_PayAmount_PTX_waitPTX.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_FI_M_Update_invoiceState_waitPTX

```
action-handler-ejbs name=GEN_FI_M_Update_invoiceState_waitPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND C.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(-1)) || (red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(0))) && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")}
      process ⇒ $P..{"state_1",new String("successTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=successTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND C.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(-1)) || (red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(0))) && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")}
      process ⇒ $P..{"state_2",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND C.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(-1)) || (red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(0))) && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")}
      process ⇒ $P..{"state_3",new String("successS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND C.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(-1)) || (red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(0))) && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\")")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=success
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=successTS condition=[RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND C.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(-1))[OR](red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(0))) [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")$*$state#string#Const#successTS
  handler-ejb action=changeStateWFDIList actionname=successT condition=[RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND C.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(-1))[OR](red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(0))) [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")$*$state#string#Const#successT
  handler-ejb action=changeStateWFDIList actionname=successS condition=[RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND C.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(-1))[OR](red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(0))) [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")$*$state#string#Const#successS
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND C.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(-1))[OR](red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(0))) [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\")")$*$state#string#Const#success
```


## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_001_AP3.xml`

```
bpbd-view
  businessprocess name=GEN_FI_001_AP3
```

## ตัวกรอง worklist

`GEN_FI_001_AP3.xml`

```
workflow-filter
  business-process name=GEN_FI_001_AP3
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=AP3 data-type=red.inf.ap.ap.ApModel flow-destination=4,10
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
          filter-attribute-member businessdocument-from=AP3 data-type=red.inf.ap.ap.ApModel flow-destination=12,13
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
          filter-attribute-member businessdocument-from=AP3 data-type=red.inf.ap.ap.ApModel flow-destination=14,15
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
        filter-attribute doc-id=1009
          filter-attribute-member businessdocument-from=AP3 data-type=red.inf.ap.ap.ApModel flow-destination=11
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
      flow flow-id=14
      flow flow-id=12
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_001_AP3.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `BS_by_system` → flow 3
- accept: roles `GEN_FI_001_AP3_A1` → flow 1,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `GEN_FI_001_AP3_A10` → flow 10,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `GEN_FI_001_AP3_A12` → flow 12,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `GEN_FI_001_AP3_A13` → flow 13,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `GEN_FI_001_AP3_A13` → flow 13,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `GEN_FI_001_AP3_A14` → flow 14,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `GEN_FI_001_AP3_A14` → flow 14,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `GEN_FI_001_AP3_A4` → flow 4,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `GEN_FI_001_AP3_A8` → flow 8,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `GEN_FI_001_AP3_A9` → flow 9,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `Super_GEN_FI_001_AP3_A11` → flow 11,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `Super_GEN_FI_001_AP3_A17` → flow 17,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `Super_GEN_FI_001_AP3_A5` → flow 5,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `Super_GEN_FI_001_AP3_A7` → flow 7,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `Super_SUPER_FLOW` → flow 1,4,7,8,10,9,11,12,13,14,5,17,18,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_001_AP3.xml`
- accept: roles `GEN_FI_001_AP3_A10_U` → flow 10,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `GEN_FI_001_AP3_A12_U` → flow 12,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `GEN_FI_001_AP3_A14_U` → flow 14,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `GEN_FI_001_AP3_A4_U` → flow 4,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `GEN_FI_001_AP3_A9_U` → flow 9,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `Super_GEN_FI_001_AP3_A11_U` → flow 11,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `Super_GEN_FI_001_AP3_A13_U` → flow 300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035,13
- accept: roles `Super_GEN_FI_001_AP3_A3_U` → flow 3,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `Super_GEN_FI_001_AP3_A7_U` → flow 300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035,7
- accept: roles `Super_GEN_FI_001_AP3_A8_U` → flow 8,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035
- accept: roles `Super_SUPER_FLOW` → flow 1,3,4,7,8,10,9,11,12,13,14,300009,3000010,3000013,3000014,3000018,3000019,3000020,3000022,3000024,3000025,3000026,3000028,3000029,3000031,300007,3000035

