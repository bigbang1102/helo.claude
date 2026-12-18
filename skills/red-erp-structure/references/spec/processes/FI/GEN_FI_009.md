# BP GEN_FI_009

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_009.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_009 [General]
  [1] สร้างใบปรับปรุงหนี้ | act=newFrom | src=CE([INITIAL]),AP(active)@GEN_FI_001_AP,AP(active1)@GEN_FI_001_AP,AP(active2)@GEN_FI_001_AP,AR(active)@GEN_FI_005_AR,AR(active1)@GEN_FI_005_AR,AR(active2)@GEN_FI_005_AR | scr=CE/create | ejb=ClearingFacade.create
  [2] ยืนยันใบปรับปรุงหนี้ | act=confirm | src=CE(new) | scr=/ | ejb=ClearingFacade.getWFDIReferenceList
  [4] อนุมัติใบปรับปรุงหนี้ | act=approve | src=CE(approvestate) | scr=/ | ejb=ClearingFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_009.xml`

```
bpbd-view
  businessprocess name=GEN_FI_009
```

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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_009.xml`
- accept: roles `Super_SUPER_FLOW` → flow 1,2,4
- accept: roles `BS_by_system` → flow 2

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_009.xml`
- accept: roles `Super_SUPER_FLOW` → flow 2,4

