# BP GEN_POS_003_POSOB5

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_POS_003_POSOB5.xml`
- โมดูล: POS

## ขั้นตอน (flow)

```
== GEN_POS_003_POSOB5 [POS]
  [1] CreatePOSOB5 | act=newFrom | src=POSOB5([INITIAL]),POSOB5(wait) | scr=POSOB5/create | ejb=PosoutbounddeliveryFacade.create
  [5] waitstate | act=waitstate | src=POSOB5(wait) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] Send | act=confirm | src=POSOB5(new) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList
  [7] VoidPOSOB5 | act=confirm | src=POSOB5(new) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList
  [8] EditPOSOB5 | act=update | src=POSOB5(new) | scr=POSOB5/create | ejb=PosoutbounddeliveryFacade.update
  [10] auto confirm POSOB5 | act=confirm | src=POSOB5(new1) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_POS_003_M_UPDATE_POSOB_STATUS_UNDO

```
action-handler-ejbs name=GEN_POS_003_M_UPDATE_POSOB_STATUS_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"POSOB\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_POS_003_UPDATE_POSOB_STATUS_UNDO","PosoutbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"POSOB\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("flow_refdoctype").equals("POSOB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PosoutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_165605858905662
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_165605858905662 condition=[RT]returnactionmain[ERT].getProperty("flow_refdoctype").equals("POSOB") facade=PosoutbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"POSOB\")")$*$model#model#setpredefinemodel#GEN_POS_003_UPDATE_POSOB_STATUS_UNDO[RT]returnactionmain[ERT]
```

- mapping [GEN_POS_003_UPDATE_POSOB_STATUS_UNDO](../../mappings/GEN_POS_003_UPDATE_POSOB_STATUS_UNDO.md) - จาก `-` → `Posoutbounddelivery`

### GEN_POS_003_M_UPDATE_POSOB_STATUS

```
action-handler-ejbs name=GEN_POS_003_M_UPDATE_POSOB_STATUS
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"POSOB\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_POS_003_UPDATE_POSOB_STATUS","PosoutbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"POSOB\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("flow_refdoctype").equals("POSOB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PosoutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_165605839758160
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_165605839758160 condition=[RT]returnactionmain[ERT].getProperty("flow_refdoctype").equals("POSOB") facade=PosoutbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"POSOB\")")$*$model#model#setpredefinemodel#GEN_POS_003_UPDATE_POSOB_STATUS[RT]returnactionmain[ERT]
```

- mapping [GEN_POS_003_UPDATE_POSOB_STATUS](../../mappings/GEN_POS_003_UPDATE_POSOB_STATUS.md) - จาก `-` → `Posoutbounddelivery`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_POS_003_POSOB5.xml`

```
bpbd-view
  businessprocess name=GEN_POS_003_POSOB5
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_POS_003_POSOB5.xml`
- accept: roles `BS_by_system` → flow 10

