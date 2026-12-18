# BP GEN_FI_009_Clearing

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_009_Clearing.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_009_Clearing [General]
  [1] สร้างใบปรับปรุงหนี้ | act=newFrom | src=CE([INITIAL]) | scr=CE/create | ejb=ClearingFacade.create
  [2] ยืนยันใบปรับปรุงหนี้ | act=confirm | src=CE(new) | scr=/ | ejb=ClearingFacade.getWFDIReferenceList,ApproveFacade.create
  [5] อนุมัติใบปรับปรุงหนี้ | act=approve | src=CE(approvestate) | scr=/ | ejb=ClearingFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_M_Update_AP_From_Clearing

```
action-handler-ejbs name=GEN_FI_M_Update_AP_From_Clearing
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("APItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AP_From_Clearing","ApFacade",LIST(::RED:DATAFROM::.getProperty("APItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_ap
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("APItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=change_state
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("APItem").findAll("flow_refdoctype","AP1").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 && $F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"vat_amount\")==0")}
      process ⇒ $P..{"state_3",new String("success1")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=change_state2
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_ap facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("APItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AP_From_Clearing[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=change_state facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("APItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=change_state2 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("APItem").findAll("flow_refdoctype","AP1").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 [AND] $F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"vat_amount\")==0")$*$state#string#Const#success1
```

- mapping [GEN_FI_P_Update_AP_From_Clearing](../../mappings/GEN_FI_P_Update_AP_From_Clearing.md) - จาก `-` → `Ap`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_009_Clearing.xml`

```
bpbd-view
  businessprocess name=GEN_FI_009_Clearing
```

`GEN_FI_009_Clearing_AP.xml`

```
bpbd-view
  businessprocess name=GEN_FI_009_Clearing_AP
```

`GEN_FI_009_Clearing_AR.xml`

```
bpbd-view
  businessprocess name=GEN_FI_009_Clearing_AR
```

## ตัวกรอง worklist

`GEN_FI_009_Clearing.xml`

```
workflow-filter
  business-process name=GEN_FI_009_Clearing
    flows
      flow flow-id=2
      flow flow-id=1
        filter-attribute doc-id=1001
          filter-attribute-member businessdocument-from=CE data-type=red.inf.clearing.clearing.ClearingModel flow-destination=2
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
              attribute description=เสนอ search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=ar_clearing_amount data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
```

`GEN_FI_009_Clearing_AP.xml`

```
workflow-filter
  business-process name=GEN_FI_009_Clearing_AP
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=CAP data-type=red.inf.clearing.clearing.ClearingModel flow-destination=5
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
              attribute data-from=ap_clearing_amount data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```

`GEN_FI_009_Clearing_AR.xml`

```
workflow-filter
  business-process name=GEN_FI_009_Clearing_AR
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=CAR data-type=red.inf.clearing.clearing.ClearingModel flow-destination=5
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
              attribute data-from=vat_businesspartnerCode data-type=java.lang.String search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=ar_clearing_amount data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_009_Clearing.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,5
- accept: roles `BS_by_system` → flow 2

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_009_Clearing.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,5

