# BP GEN_AS_007

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AS_007.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== GEN_AS_007 [null]
  [1] สร้างใบนำสินทรัพย์ออกนอก | act=newFrom | src=ASO([INITIAL]) | scr=ASO/create | ejb=RequestoutareaassetsFacade.create,AssetsFacade.update,RequestoutareaassetsFacade.update,ApproveFacade.create
  [3] ยันยืนรับสินทรัพย์คืน | act=confirm | src=ASO(active),ASO(active) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList,RequestoutareaassetsFacade.update,AssetsFacade.update
  [2] อนุมัติใบนำสินทรัพย์ออกนอก | act=approve | src=ASO(approvestate) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList,AssetsFacade.update,RequestoutareaassetsFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_AS_007.xml`

```
bpbd-view
  businessprocess name=GEN_AS_007
```

`GEN_AS_007_new.xml`

```
bpbd-view
  businessprocess name=GEN_AS_007_new
```

`GEN_AS_007_requestoutareaassets.xml`

```
bpbd-view
  businessprocess name=GEN_AS_007_requestoutareaassets
```

## ตัวกรอง worklist

`GEN_AS_007_requestoutareaassets.xml`

```
workflow-filter
  business-process name=GEN_AS_007_requestoutareaassets
    flows
      flow flow-id=3
        filter-attribute doc-id=1003
          filter-attribute-member businessdocument-from=ASO data-type=red.inf.requestoutareaassets.requestoutareaassets.RequestoutareaassetsModel flow-destination=4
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
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=price_assets data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
        filter-attribute doc-id=2003
          filter-attribute-member businessdocument-from=ASO data-type=red.inf.requestoutareaassets.requestoutareaassets.RequestoutareaassetsModel flow-destination=6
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
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=price_assets data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
        filter-attribute doc-id=3003
          filter-attribute-member businessdocument-from=ASO data-type=red.inf.requestoutareaassets.requestoutareaassets.RequestoutareaassetsModel flow-destination=8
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
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=price_assets data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
        filter-attribute doc-id=4003
          filter-attribute-member businessdocument-from=ASO data-type=red.inf.requestoutareaassets.requestoutareaassets.RequestoutareaassetsModel flow-destination=9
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
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=price_assets data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
      flow flow-id=6
      flow flow-id=9
      flow flow-id=8
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_007.xml`
- accept: roles `Super_SUPER_FLOW` → flow 1,2,3

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AS_007.xml`
- accept: roles `Super_SUPER_FLOW` → flow 1,2,3

