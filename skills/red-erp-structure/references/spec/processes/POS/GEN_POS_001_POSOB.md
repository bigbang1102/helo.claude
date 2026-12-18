# BP GEN_POS_001_POSOB

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_POS_001_POSOB.xml`
- โมดูล: POS

## ขั้นตอน (flow)

```
== GEN_POS_001_POSOB [null]
  [1] CreatePOSOB | act=newFrom | src=POSOB([INITIAL]) | scr=POSOB/create | ejb=WFControllerFacade.changeStateWFDIList,PosoutbounddeliveryFacade.create,ApproveFacade.create
  [8] waitstate | act=waitstate | src=POSOB(wait) | scr=/ | ejb=WFControllerFacade.waitstate
  [3] Send | act=confirm | src=POSOB(wait) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList
  [9] VoidPOSOB | act=confirm | src=POSOB(wait) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList
  [7] auto ยืนยัน | act=confirm | src=POSOB(new1) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList,ApproveFacade.create
  [5] อนุมัติรายการ | act=approve | src=POSOB(approvestate) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList
  [4] ยืนยันรายการหลังอนุมัติ | act=confirm | src=POSOB(wait1) | scr=/ | ejb=PosoutbounddeliveryFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_POS_004_M_UPDATE_POSOB5_STATUS

```
action-handler-ejbs name=GEN_POS_004_M_UPDATE_POSOB5_STATUS
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.getModels("PosoutbounddeliveryFacade",::RED:DATAFROM::.getString("parent_refdocno")) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("parent_refdoctype").equals("POSOB5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=void_POSOB5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select a.FLOW_REFDOCNO as FLOW_REFDOCNO from posoutbounddeliveryposoutbounddelivery a where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("flow_refdocno"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_POS_006_P_UPDATE_POSOB5_ITEMSTATUS","PosoutbounddeliveryFacade",LIST(QUERYDATA("select a.FLOW_REFDOCNO as FLOW_REFDOCNO from posoutbounddeliveryposoutbounddelivery a where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("flow_refdocno"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("parent_refdoctype").equals("POSOB5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PosoutbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update_POSOB_itemstatus
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=void_POSOB5 condition=[RT]returnactionmain[ERT].getProperty("parent_refdoctype").equals("POSOB5") facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("PosoutbounddeliveryFacade",[RT]returnactionmain[ERT].getString("parent_refdocno")) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=update actionname=update_POSOB_itemstatus condition=[RT]returnactionmain[ERT].getProperty("parent_refdoctype").equals("POSOB5") facade=PosoutbounddeliveryFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select a.FLOW_REFDOCNO as FLOW_REFDOCNO from posoutbounddeliveryposoutbounddelivery a where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("flow_refdocno"))+" group by a.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_POS_006_P_UPDATE_POSOB5_ITEMSTATUS[RT]returnactionmain[ERT]
```

- mapping [GEN_POS_006_P_UPDATE_POSOB5_ITEMSTATUS](../../mappings/GEN_POS_006_P_UPDATE_POSOB5_ITEMSTATUS.md) - จาก `-` → `Posoutbounddelivery`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_POS_001_POSOB.xml`

```
bpbd-view
  businessprocess name=GEN_POS_001_POSOB
```

## ตัวกรอง worklist

`GEN_POS_001_POSOB.xml`

```
workflow-filter
  business-process name=GEN_POS_001_POSOB
    flows
      flow flow-id=1
      flow flow-id=5
      flow flow-id=7
        filter-attribute doc-id=1007
          filter-attribute-member businessdocument-from=POSOB data-type=red.inf.posoutbounddelivery.posoutbounddelivery.PosoutbounddeliveryModel flow-destination=5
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
              attribute data-from=vat_businesspartner_name data-type=java.lang.String search-field=v4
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_POS_001_POSOB.xml`
- accept: roles `BS_by_system` → flow 7
- accept: roles `Super_GEN_POS_001_POSOB_A5` → flow 5,300003,300006,300007,3000011,3000012
- accept: roles `Super_SUPER_FLOW` → flow 300003,300006,300007,3000011,3000012,5

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_POS_001_POSOB.xml`
- accept: roles `Super_GEN_POS_001_POSOB_A1_U` → flow 1,300003,300006,300007,300009,3000010
- accept: roles `Super_SUPER_FLOW` → flow 1,300003,300006,300007,300009,3000010

