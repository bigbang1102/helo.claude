# BP GEN_AS_004_retirementassets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AS_004_retirementassets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== GEN_AS_004_retirementassets [null]
  [1] สร้างใบยกเลิกสินทรัพย์ | act=newFrom | src=ASR([INITIAL]) | scr=ASR/create | ejb=RetirementassetsFacade.create
  [3] อนุมัติใบยกเลิกสินทรัพย์ | act=confirm | src=ASR(success) | scr=/ | ejb=RetirementassetsFacade.getWFDIReferenceList,ApproveFacade.create
  [5] อนุมัติใบยกเลิกสินทรัพย์ ระดับที่1 | act=approve | src=ASR(approvestate) | scr=/ | ejb=RetirementassetsFacade.getWFDIReferenceList
  [8] อนุมัติใบยกเลิกสินทรัพย์ ระดับที่2 | act=approve | src=ASR(approvestate) | scr=/ | ejb=RetirementassetsFacade.getWFDIReferenceList
  [10] อนุมัติใบยกเลิกสินทรัพย์ ระดับที่3 | act=approve | src=ASR(approvestate) | scr=/ | ejb=RetirementassetsFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_AS_004_retirementassets.xml`

```
bpbd-view
  businessprocess name=GEN_AS_004_retirementassets
```

## ตัวกรอง worklist

`GEN_AS_004_retirementassets.xml`

```
workflow-filter
  business-process name=GEN_AS_004_retirementassets
    flows
      flow flow-id=3
        filter-attribute doc-id=2003
          filter-attribute-member businessdocument-from=ASR data-type=red.inf.retirementassets.retirementassets.RetirementassetsModel flow-destination=5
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
          filter-attribute-member businessdocument-from=ASR data-type=red.inf.retirementassets.retirementassets.RetirementassetsModel flow-destination=8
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
          filter-attribute-member businessdocument-from=ASR data-type=red.inf.retirementassets.retirementassets.RetirementassetsModel flow-destination=10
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
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_004_retirementassets.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3
- accept: roles `BS_by_system` → flow 3
- accept: roles `GEN_AS_004_A1` → flow 1
- accept: roles `GEN_AS_004_A10` → flow 10
- accept: roles `GEN_AS_004_A5` → flow 5
- accept: roles `GEN_AS_004_A8` → flow 8
- accept: roles `Super_GEN_AS_004_retirementassets_A1` → flow 300003,300006,300008,300009,3000010,3000011,3000012,1
- accept: roles `Super_GEN_AS_004_retirementassets_A10` → flow 300003,300006,300008,300009,3000010,3000011,3000012,10
- accept: roles `Super_GEN_AS_004_retirementassets_A3` → flow 300003,300006,300008,300009,3000010,3000011,3000012,3
- accept: roles `Super_GEN_AS_004_retirementassets_A5` → flow 300003,300006,300008,300009,3000010,3000011,3000012,5
- accept: roles `Super_GEN_AS_004_retirementassets_A8` → flow 300003,300006,300008,300009,3000010,3000011,3000012,8
- accept: roles `Super_SUPER_FLOW` → flow 1,5,8,10,3

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AS_004_retirementassets.xml`
- accept: roles `Super_GEN_AS_004_retirementassets_A10_U` → flow 10,300003,300006,300008,300009,3000010,3000011,3000012
- accept: roles `Super_GEN_AS_004_retirementassets_A3_U` → flow 3,300003,300006,300008,300009,3000010,3000011,3000012
- accept: roles `Super_GEN_AS_004_retirementassets_A5_U` → flow 5,300003,300006,300008,300009,3000010,3000011,3000012
- accept: roles `Super_GEN_AS_004_retirementassets_A8_U` → flow 8,300003,300006,300008,300009,3000010,3000011,3000012
- accept: roles `Super_SUPER_FLOW` → flow 3,5,8,10,300003,300006,300008,300009,3000010,3000011,3000012

