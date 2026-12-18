# BP GEN_AS_005_repairrequestassets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AS_005_repairrequestassets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== GEN_AS_005_repairrequestassets [null]
  [1] สร้างใบแจ้งซ่อมสินทรัพย์ | act=newFrom | src=ASQ([INITIAL]) | scr=ASQ/create | ejb=RepairrequestassetsFacade.create
  [3] อนุมัติใบแจ้งซ่อมสินทรัย์ | act=confirm | src=ASQ(new) | scr=/ | ejb=RepairrequestassetsFacade.getWFDIReferenceList,ApproveFacade.create
  [5] อนุมัติใบแจ้งซ่อมสินทรัย์ ระดับที่1 | act=approve | src=ASQ(approvestate) | scr=/ | ejb=RepairrequestassetsFacade.getWFDIReferenceList
  [7] อนุมัติใบแจ้งซ่อมสินทรัย์ ระดับที่2 | act=approve | src=ASQ(approvestate) | scr=/ | ejb=RepairrequestassetsFacade.getWFDIReferenceList
  [9] อนุมัติใบแจ้งซ่อมสินทรัย์ ระดับที่3 | act=approve | src=ASQ(approvestate) | scr=/ | ejb=RepairrequestassetsFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_005_repairrequestassets.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3
- accept: roles `BS_by_system` → flow 3
- accept: roles `GEN_AS_005_A1` → flow 1
- accept: roles `GEN_AS_005_A5` → flow 5
- accept: roles `GEN_AS_005_A7` → flow 7
- accept: roles `GEN_AS_005_A9` → flow 9
- accept: roles `Super_GEN_AS_005_repairrequestassets_A1` → flow 1,300003,300007,300008,300009,3000010,3000011,3000012
- accept: roles `Super_GEN_AS_005_repairrequestassets_A3` → flow 3,300003,300007,300008,300009,3000010,3000011,3000012
- accept: roles `Super_GEN_AS_005_repairrequestassets_A5` → flow 5,300003,300007,300008,300009,3000010,3000011,3000012
- accept: roles `Super_GEN_AS_005_repairrequestassets_A7` → flow 7,300003,300007,300008,300009,3000010,3000011,3000012
- accept: roles `Super_GEN_AS_005_repairrequestassets_A9` → flow 9,300003,300007,300008,300009,3000010,3000011,3000012
- accept: roles `Super_SUPER_FLOW` → flow 1,5,7,9,3

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AS_005_repairrequestassets.xml`
- accept: roles `Super_GEN_AS_005_repairrequestassets_A3_U` → flow 3,300003,300007,300008,300009,3000010,3000011,3000012
- accept: roles `Super_GEN_AS_005_repairrequestassets_A5_U` → flow 5,300003,300007,300008,300009,3000010,3000011,3000012
- accept: roles `Super_GEN_AS_005_repairrequestassets_A7_U` → flow 7,300003,300007,300008,300009,3000010,3000011,3000012
- accept: roles `Super_GEN_AS_005_repairrequestassets_A9_U` → flow 9,300003,300007,300008,300009,3000010,3000011,3000012
- accept: roles `Super_SUPER_FLOW` → flow 3,5,7,9,300003,300007,300008,300009,3000010,3000011,3000012

