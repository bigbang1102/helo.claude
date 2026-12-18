# BP GEN_AS_006_repairassets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AS_006_repairassets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== GEN_AS_006_repairassets [null]
  [1] สร้างใบซ่อมสินทรัพย์ | act=newFrom | src=ASW([INITIAL]),ASQ(active)@GEN_AS_005_repairrequestassets | scr=ASW/create | ejb=RepairassetsFacade.create
  [3] ยืนยันใบซ่อมสินทรัพย์ | act=confirm | src=ASW(new) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList
  [4] แก้ไขใบซ่อมสินทรัพย์ | act=update | src=ASW(active),ASW(active),ASW(active),ASW(active) | scr=ASW/create | ejb=RepairassetsFacade.update
  [6] ยืนยันใบซ่อมสินทรัพย์ ระดับที่1 | act=confirm | src=ASW(wait) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList
  [7] ยืนยันใบซ่อมสินทรัพย์ ระดับที่2 | act=confirm | src=ASW(wait1) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList
  [8] ยืนยันใบซ่อมสินทรัพย์ ระดับที่3 | act=confirm | src=ASW(wait2) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList
  [5] ยืนยันใบซ่อมสินทรัพย์ | act=confirm | src=ASW(active) | scr=/ | ejb=RepairassetsFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_AS_006_repairassets.xml`

```
bpbd-view
  businessprocess name=GEN_AS_006_repairassets
```

## ตัวกรอง worklist

`GEN_AS_006_repairassets.xml`

```
workflow-filter
  business-process name=GEN_AS_006_repairassets
    flows
      flow flow-id=3
        filter-attribute doc-id=2003
          filter-attribute-member businessdocument-from=ASW data-type=red.inf.repairassets.repairassets.RepairassetsModel flow-destination=6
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
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
        filter-attribute doc-id=3003
          filter-attribute-member businessdocument-from=ASW data-type=red.inf.repairassets.repairassets.RepairassetsModel flow-destination=7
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
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
        filter-attribute doc-id=4003
          filter-attribute-member businessdocument-from=ASW data-type=red.inf.repairassets.repairassets.RepairassetsModel flow-destination=8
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
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
      flow flow-id=7
      flow flow-id=6
        filter-attribute doc-id=1006
          filter-attribute-member businessdocument-from=ASW data-type=red.inf.repairassets.repairassets.RepairassetsModel flow-destination=4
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
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=4,4,4,4
        filter-attribute doc-id=1004
          filter-attribute-member businessdocument-from=ASW data-type=red.inf.repairassets.repairassets.RepairassetsModel flow-destination=5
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
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=8
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_006_repairassets.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3
- accept: roles `BS_by_system` → flow 3
- accept: roles `GEN_AS_006_A1` → flow 1
- accept: roles `GEN_AS_006_A4` → flow 4
- accept: roles `GEN_AS_006_A5` → flow 5
- accept: roles `GEN_AS_006_A6` → flow 6
- accept: roles `GEN_AS_006_A7` → flow 7
- accept: roles `GEN_AS_006_A8` → flow 8
- accept: roles `Super_GEN_AS_006_repairassets_A1` → flow 300008,300009,3000010,3000012,1
- accept: roles `Super_GEN_AS_006_repairassets_A3` → flow 300008,300009,3000010,3000012,3
- accept: roles `Super_GEN_AS_006_repairassets_A4` → flow 300008,300009,3000010,3000012,4
- accept: roles `Super_GEN_AS_006_repairassets_A5` → flow 300008,300009,3000010,3000012,5
- accept: roles `Super_GEN_AS_006_repairassets_A6` → flow 300008,300009,3000010,3000012,6
- accept: roles `Super_GEN_AS_006_repairassets_A7` → flow 300008,300009,3000010,3000012,7
- accept: roles `Super_GEN_AS_006_repairassets_A8` → flow 300008,300009,3000010,3000012,8
- accept: roles `Super_SUPER_FLOW` → flow 1,4,6,7,8,3,5

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AS_006_repairassets.xml`
- accept: roles `Super_GEN_AS_006_repairassets_A3_U` → flow 3,300008,300009,3000010,3000012
- accept: roles `Super_GEN_AS_006_repairassets_A5_U` → flow 5,300008,300009,3000010,3000012
- accept: roles `Super_GEN_AS_006_repairassets_A6_U` → flow 6,300008,300009,3000010,3000012
- accept: roles `Super_GEN_AS_006_repairassets_A7_U` → flow 7,300008,300009,3000010,3000012
- accept: roles `Super_GEN_AS_006_repairassets_A8_U` → flow 8,300008,300009,3000010,3000012
- accept: roles `Super_SUPER_FLOW` → flow 3,6,7,8,5,300008,300009,3000010,3000012

