# BP GEN_MM_011_MACostUpdate

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_011_MACostUpdate.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_011_MACostUpdate [General]
  [1] สร้างใบบันทึก Moving Average Cost | act=newFrom | src=MCU([INITIAL]) | scr=MCU/create | ejb=MacostupdateFacade.create
  [2] ยืนยันใบบันทึก Moving Average Cost | act=confirm | src=MCU(new) | scr=/ | ejb=MacostupdateFacade.getWFDIReferenceList
  [5] แก้ไขใบบันทึก Moving Average Cost | act=update | src=MCU(wait) | scr=MCU/create | ejb=MacostupdateFacade.update
  [6] ยืนยันใบบันทึก Moving Average Cost | act=confirm | src=MCU(wait) | scr=/ | ejb=MacostupdateFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_011_MACostUpdate.xml`

```
bpbd-view
  businessprocess name=GEN_MM_011_MACostUpdate
```

## ตัวกรอง worklist

`GEN_MM_011_MACostUpdate.xml`

```
workflow-filter
  business-process name=GEN_MM_011_MACostUpdate
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=MCU data-type=red.inf.macostupdate.macostupdate.MacostupdateModel flow-destination=5,6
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
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_011_MACostUpdate.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `GEN_MM_011_MACostUpdate_A1` → flow 1
- accept: roles `GEN_MM_011_MACostUpdate_A5` → flow 5
- accept: roles `GEN_MM_011_MACostUpdate_A6` → flow 6
- accept: roles `Super_SUPER_FLOW` → flow 1,5,6

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MM_011_MACostUpdate.xml`
- accept: roles `GEN_MM_011_MACostUpdate_A2_U` → flow 2
- accept: roles `GEN_MM_011_MACostUpdate_A5_U` → flow 5
- accept: roles `GEN_MM_011_MACostUpdate_A6_U` → flow 6
- accept: roles `Super_SUPER_FLOW` → flow 300003,300006,300007,2,5,6

