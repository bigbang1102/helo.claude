# BP GEN_AS_005

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AS_005.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== GEN_AS_005 [null]
  [1] สร้างใบแจ้งซ่อมสินทรัพย์ | act=newFrom | src=ASQ([INITIAL]) | scr=ASQ/create | ejb=RepairrequestassetsFacade.create,ApproveFacade.create
  [2] อนุมัติใบแจ้งซ่อมสินทรัพย์ | act=approve | src=ASQ(approvestate) | scr=/ | ejb=RepairrequestassetsFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_AS_005.xml`

```
bpbd-view
  businessprocess name=GEN_AS_005
```

`GEN_AS_005_new.xml`

```
bpbd-view
  businessprocess name=GEN_AS_005_new
```

`GEN_AS_005_repairrequestassets.xml`

```
bpbd-view
  businessprocess name=GEN_AS_005_repairrequestassets
```

## ตัวกรอง worklist

`GEN_AS_005_repairrequestassets.xml`

```
workflow-filter
  business-process name=GEN_AS_005_repairrequestassets
    flows
      flow flow-id=3
        filter-attribute doc-id=2003
          filter-attribute-member businessdocument-from=ASQ data-type=red.inf.repairrequestassets.repairrequestassets.RepairrequestassetsModel flow-destination=5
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
              attribute data-from=businesspartnerName data-type=java.lang.String search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=price_assets data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
        filter-attribute doc-id=3003
          filter-attribute-member businessdocument-from=ASQ data-type=red.inf.repairrequestassets.repairrequestassets.RepairrequestassetsModel flow-destination=7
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
              attribute data-from=businesspartnerName data-type=java.lang.String search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=price_assets data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
        filter-attribute doc-id=4003
          filter-attribute-member businessdocument-from=ASQ data-type=red.inf.repairrequestassets.repairrequestassets.RepairrequestassetsModel flow-destination=9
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
              attribute data-from=price_assets data-type=java.lang.Double search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=price_assets data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_005.xml`
- accept: roles `Super_SUPER_FLOW` → flow 1,2

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AS_005.xml`
- accept: roles `Super_SUPER_FLOW` → flow 1,2

