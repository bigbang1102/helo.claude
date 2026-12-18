# BP GEN_MM_001_GR

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_001_GR.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_001_GR
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_001_GR.xml`

```
bpbd-view
  businessprocess name=GEN_MM_001_GR
```

`GEN_MM_001_GR_Colleteral.xml`

```
bpbd-view
  businessprocess name=GEN_MM_001_GR_Colleteral
```

`GEN_MM_001_GR_loadtest.xml`

```
bpbd-view
  businessprocess name=GEN_MM_001_GR_loadtest
```

`GEN_MM_001_GR_NEW.xml`

```
bpbd-view
  businessprocess name=GEN_MM_001_GR_NEW
```

## ตัวกรอง worklist

`GEN_MM_001_GR.xml`

```
workflow-filter
  business-process name=GEN_MM_001_GR
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=GR data-type=red.inf.gr.gr.GrModel flow-destination=5,7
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
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
      flow flow-id=5
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_001_GR.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_MM_001_GR_A1` → flow 1
- accept: roles `GEN_MM_001_GR_A5` → flow 5
- accept: roles `GEN_MM_001_GR_A6` → flow 6
- accept: roles `GEN_MM_001_GR_A7` → flow 7
- accept: roles `Super_SUPER_FLOW` → flow 1,5,7

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MM_001_GR.xml`
- accept: roles `GEN_MM_001_GR_A2_U` → flow 2
- accept: roles `GEN_MM_001_GR_A5_U` → flow 5
- accept: roles `Super_SUPER_FLOW` → flow 2,5

