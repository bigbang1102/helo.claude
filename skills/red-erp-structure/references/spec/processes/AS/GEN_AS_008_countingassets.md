# BP GEN_AS_008_countingassets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AS_008_countingassets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== GEN_AS_008_countingassets [null]
  [1] สร้างใบตรวจนับสินทรัพย์ | act=newFrom | src=ASC([INITIAL]) | scr=ASC/create | ejb=CountingassetsFacade.create
  [3] ใบตรวจนับสินทรัพย์ | act=confirm | src=ASC(new) | scr=/ | ejb=CountingassetsFacade.getWFDIReferenceList
  [4] แก้ไขใบตรวจนับ ระดับที่1 | act=update | src=ASC(wait) | scr=ASC/create | ejb=CountingassetsFacade.update
  [5] ยืนยันใบตรวจนับ ระดับที่1 | act=confirm | src=ASC(wait) | scr=/ | ejb=CountingassetsFacade.getWFDIReferenceList
  [6] แก้ไขใบตรวจนับ ระดับที่2 | act=update | src=ASC(wait1) | scr=ASC/create | ejb=CountingassetsFacade.update
  [7] ยืนยันใบตรวจนับ ระดับที่2 | act=confirm | src=ASC(wait1) | scr=/ | ejb=CountingassetsFacade.getWFDIReferenceList
  [8] แก้ไขใบตรวจนับ ระดับที่3 | act=update | src=ASC(wait2) | scr=ASC/create | ejb=CountingassetsFacade.update
  [9] ยืนยันใบตรวจนับ ระดับที่3 | act=confirm | src=ASC(wait2) | scr=/ | ejb=CountingassetsFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_AS_008_countingassets.xml`

```
bpbd-view
  businessprocess name=GEN_AS_008_countingassets
```

## ตัวกรอง worklist

`GEN_AS_008_countingassets.xml`

```
workflow-filter
  business-process name=GEN_AS_008_countingassets
    flows
      flow flow-id=3
        filter-attribute doc-id=2003
          filter-attribute-member businessdocument-from=ASC data-type=red.inf.countingassets.countingassets.CountingassetsModel flow-destination=4,5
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
          filter-attribute-member businessdocument-from=ASC data-type=red.inf.countingassets.countingassets.CountingassetsModel flow-destination=6,7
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
          filter-attribute-member businessdocument-from=ASC data-type=red.inf.countingassets.countingassets.CountingassetsModel flow-destination=8,9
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_008_countingassets.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3
- accept: roles `BS_by_system` → flow 3
- accept: roles `GEN_AS_008_A1` → flow 1
- accept: roles `GEN_AS_008_A4` → flow 4
- accept: roles `GEN_AS_008_A5` → flow 5
- accept: roles `GEN_AS_008_A6` → flow 6
- accept: roles `GEN_AS_008_A7` → flow 7
- accept: roles `GEN_AS_008_A8` → flow 8
- accept: roles `GEN_AS_008_A9` → flow 9
- accept: roles `Super_GEN_AS_008_countingassets_A1` → flow 300003,300005,3000011,3000012,3000013,3000014,3000015,1
- accept: roles `Super_GEN_AS_008_countingassets_A1` → flow 300003,300005,3000011,3000012,3000013,3000014,3000015
- accept: roles `Super_GEN_AS_008_countingassets_A3` → flow 300003,300005,3000011,3000012,3000013,3000014,3000015,3
- accept: roles `Super_GEN_AS_008_countingassets_A4` → flow 300003,300005,3000011,3000012,3000013,3000014,3000015,4
- accept: roles `Super_GEN_AS_008_countingassets_A5` → flow 300003,300005,3000011,3000012,3000013,3000014,3000015,5
- accept: roles `Super_GEN_AS_008_countingassets_A6` → flow 300003,300005,3000011,3000012,3000013,3000014,3000015,6
- accept: roles `Super_GEN_AS_008_countingassets_A7` → flow 300003,300005,3000011,3000012,3000013,3000014,3000015,7
- accept: roles `Super_GEN_AS_008_countingassets_A8` → flow 300003,300005,3000011,3000012,3000013,3000014,3000015,8
- accept: roles `Super_GEN_AS_008_countingassets_A9` → flow 300003,300005,3000011,3000012,3000013,3000014,3000015,9
- accept: roles `Super_SUPER_FLOW` → flow 4,5,6,7,8,9,1,3

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AS_008_countingassets.xml`
- accept: roles `Super_GEN_AS_008_countingassets_A3_U` → flow 3,300003,300005,3000011,3000012,3000013,3000014,3000015
- accept: roles `Super_GEN_AS_008_countingassets_A5_U` → flow 5,300003,300005,3000011,3000012,3000013,3000014,3000015
- accept: roles `Super_GEN_AS_008_countingassets_A7_U` → flow 7,300003,300005,3000011,3000012,3000013,3000014,3000015
- accept: roles `Super_GEN_AS_008_countingassets_A9_U` → flow 9,300003,300005,3000011,3000012,3000013,3000014,3000015
- accept: roles `Super_SUPER_FLOW` → flow 3,5,7,9,300003,300005,3000011,3000012,3000013,3000014,3000015

