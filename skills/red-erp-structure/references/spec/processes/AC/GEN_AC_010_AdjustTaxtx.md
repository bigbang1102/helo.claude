# BP GEN_AC_010_AdjustTaxtx

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AC_010_AdjustTaxtx.xml`
- โมดูล: AC

## ขั้นตอน (flow)

```
== GEN_AC_010_AdjustTaxtx [General]
  [1] สร้างใบปรับปรุงใบนำส่งภาษีหัก ณ ที่จ่าย | act=newFrom | src=AWF([INITIAL]) | scr=AWF/create | ejb=AdjusttaxtxFacade.create
  [2] waitstate | act=waitstate | src=AWF(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [4] แก้ไขใบปรับปรุงใบนำส่งภาษีหัก ณ ที่จ่าย | act=update | src=AWF(new) | scr=AWF/create | ejb=AdjusttaxtxFacade.update
  [5] ยืนยันใบปรับปรุงใบนำส่งภาษีหัก ณ ที่จ่าย | act=confirm | src=AWF(new) | scr=/ | ejb=AdjusttaxtxFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_M_Update_AWF

```
action-handler-ejbs name=GEN_FI_M_Update_AWF
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("WitholdingTaxItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WF\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_M_Update_AWF_add","WitholdingtaxformFacade",LIST(::RED:DATAFROM::.getProperty("WitholdingTaxItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WF\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("AWF-01")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WitholdingtaxformFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=add_WHT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("WitholdingTaxItem"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"wait\") || $F.{\"TaxtxFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")}
      process ⇒ $P..{"state_2",new String("activeP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("AWF-01")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changeState_activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("WitholdingTaxItem"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"active1T\")")}
      process ⇒ $P..{"state_3",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("AWF-01")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=changeState_active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(::RED:DATAFROM::.getProperty("WitholdingTaxItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WF\")")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_M_Update_AWF_delete","WitholdingtaxformFacade",LIST(::RED:DATAFROM::.getProperty("WitholdingTaxItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WF\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("AWF-02")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WitholdingtaxformFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=delete
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("WitholdingTaxItem"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"active\") || $F.{\"TaxtxFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeP\")")}
      process ⇒ $P..{"state_5",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("AWF-02")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=changeState_activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("WitholdingTaxItem"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"active1\") || $F.{\"TaxtxFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"active1P\")")}
      process ⇒ $P..{"state_6",new String("active1T")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("AWF-02")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=changeState_active1T
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",LIST(::RED:DATAFROM::.getProperty("WitholdingTaxItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WF\")")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_WF_from_AWF_SUMheader","WitholdingtaxformFacade",LIST(::RED:DATAFROM::.getProperty("WitholdingTaxItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"WF\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WitholdingtaxformFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=sumHeader
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=add_WHT condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("AWF-01") facade=WitholdingtaxformFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"WF\")")$*$model#model#setpredefinemodel#GEN_FI_M_Update_AWF_add[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeState_activeP condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("AWF-01") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingTaxItem"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"wait\") [OR] $F.{\"TaxtxFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=changeState_active1P condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("AWF-01") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingTaxItem"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"active1T\")")$*$state#string#Const#active1P
  handler-ejb action=update actionname=delete condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("AWF-02") facade=WitholdingtaxformFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"WF\")")$*$model#model#setpredefinemodel#GEN_FI_M_Update_AWF_delete[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeState_activeT condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("AWF-02") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingTaxItem"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"active\") [OR] $F.{\"TaxtxFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeP\")")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=changeState_active1T condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("AWF-02") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingTaxItem"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"active1\") [OR] $F.{\"TaxtxFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"active1P\")")$*$state#string#Const#active1T
  handler-ejb action=update actionname=sumHeader facade=WitholdingtaxformFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"WF\")")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_WF_from_AWF_SUMheader[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_M_Update_AWF_add](../../mappings/GEN_FI_M_Update_AWF_add.md) - จาก `-` → `Witholdingtaxform`
- mapping [GEN_FI_M_Update_AWF_delete](../../mappings/GEN_FI_M_Update_AWF_delete.md) - จาก `-` → `Witholdingtaxform`
- mapping [GEN_FI_UPDATE_WF_from_AWF_SUMheader](../../mappings/GEN_FI_UPDATE_WF_from_AWF_SUMheader.md) - จาก `-` → `Witholdingtaxform`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_AC_010_AdjustTaxtx.xml`

```
bpbd-view
  businessprocess name=GEN_AC_010_AdjustTaxtx
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AC_010_AdjustTaxtx.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 300004,300006,300008
- accept: roles `Super_GEN_AC_010_AdjustTaxtx_A1` → flow 1,300004,300006,300008
- accept: roles `Super_GEN_AC_010_AdjustTaxtx_A2` → flow 2,300004,300006,300008
- accept: roles `Super_GEN_AC_010_AdjustTaxtx_A4` → flow 4,300004,300006,300008
- accept: roles `Super_GEN_AC_010_AdjustTaxtx_A5` → flow 5,300004,300006,300008
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,2,300004,300006,300008

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AC_010_AdjustTaxtx.xml`
- accept: roles `Super_GEN_AC_010_AdjustTaxtx_A1_U` → flow 1,300004,300006,300008
- accept: roles `Super_SUPER_FLOW` → flow 1,300004,300006,300008

