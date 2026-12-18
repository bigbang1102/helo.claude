# BP GEN_AS_007_requestoutareaassets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AS_007_requestoutareaassets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== GEN_AS_007_requestoutareaassets [null]
  [1] สร้างใบนำสินทรัพย์ออกนอก | act=newFrom | src=ASO([INITIAL]) | scr=ASO/create | ejb=RequestoutareaassetsFacade.create
  [3] อนุมัติใบนำสินทรัพย์ออกนอก | act=confirm | src=ASO(new) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList,ApproveFacade.create
  [4] ยันยืนรับสินทรัพย์คืน | act=confirm | src=ASO(active),ASO(active),ASO(active),ASO(active) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList
  [6] อนุมัติใบนำสินทรัพย์ออกนอก ระดับที่1 | act=approve | src=ASO(approvestate) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList
  [8] อนุมัติใบนำสินทรัพย์ออกนอก ระดับที่2 | act=approve | src=ASO(approvestate) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList
  [9] อนุมัติใบนำสินทรัพย์ออกนอก ระดับที่3 | act=approve | src=ASO(approvestate) | scr=/ | ejb=RequestoutareaassetsFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_007_requestoutareaassets.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3
- accept: roles `BS_by_system` → flow 3
- accept: roles `GEN_AS_007_A1` → flow 1
- accept: roles `GEN_AS_007_A4` → flow 4
- accept: roles `GEN_AS_007_A6` → flow 6
- accept: roles `GEN_AS_007_A8` → flow 8
- accept: roles `GEN_AS_007_A9` → flow 9
- accept: roles `Super_GEN_AS_007_requestoutareaassets_A1` → flow 300004,300008,300009,3000010,3000011,3000012,3000013,1
- accept: roles `Super_GEN_AS_007_requestoutareaassets_A3` → flow 300004,300008,300009,3000010,3000011,3000012,3000013,3
- accept: roles `Super_GEN_AS_007_requestoutareaassets_A4` → flow 300004,300008,300009,3000010,3000011,3000012,3000013,4
- accept: roles `Super_GEN_AS_007_requestoutareaassets_A6` → flow 300004,300008,300009,3000010,3000011,3000012,3000013,6
- accept: roles `Super_GEN_AS_007_requestoutareaassets_A8` → flow 300004,300008,300009,3000010,3000011,3000012,3000013,8
- accept: roles `Super_GEN_AS_007_requestoutareaassets_A9` → flow 300004,300008,300009,3000010,3000011,3000012,3000013,9
- accept: roles `Super_SUPER_FLOW` → flow 1,4,6,8,9,3

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AS_007_requestoutareaassets.xml`
- accept: roles `Super_GEN_AS_007_requestoutareaassets_A3_U` → flow 3,300004,300008,300009,3000010,3000011,3000012,3000013
- accept: roles `Super_GEN_AS_007_requestoutareaassets_A4_U` → flow 4,300004,300008,300009,3000010,3000011,3000012,3000013
- accept: roles `Super_GEN_AS_007_requestoutareaassets_A6_U` → flow 6,300004,300008,300009,3000010,3000011,3000012,3000013
- accept: roles `Super_GEN_AS_007_requestoutareaassets_A8_U` → flow 8,300004,300008,300009,3000010,3000011,3000012,3000013
- accept: roles `Super_GEN_AS_007_requestoutareaassets_A9_U` → flow 9,300004,300008,300009,3000010,3000011,3000012,3000013
- accept: roles `Super_SUPER_FLOW` → flow 3,4,6,8,9,300004,300008,300009,3000010,3000011,3000012,3000013

