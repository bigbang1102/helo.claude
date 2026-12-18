# BP GEN_MM_012_STCostUpdate

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_012_STCostUpdate.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_012_STCostUpdate [General]
  [1] สร้างใบบันทึก Standard Cost | act=newFrom | src=SCU([INITIAL]) | scr=SCU/create | ejb=StcostupdateFacade.create
  [2] ยืนยันใบบันทึก Standard Cost | act=confirm | src=SCU(new) | scr=/ | ejb=StcostupdateFacade.getWFDIReferenceList
  [5] แก้ไขใบบันทึก Standard Cost | act=update | src=SCU(wait) | scr=SCU/create | ejb=StcostupdateFacade.update
  [6] ยืนยันใบบันทึก Standard Cost | act=confirm | src=SCU(wait) | scr=/ | ejb=StcostupdateFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_012_STCostUpdate.xml`

```
bpbd-view
  businessprocess name=GEN_MM_012_STCostUpdate
```

## ตัวกรอง worklist

`GEN_MM_012_STCostUpdate.xml`

```
workflow-filter
  business-process name=GEN_MM_012_STCostUpdate
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=SCU data-type=red.inf.stcostupdate.stcostupdate.StcostupdateModel flow-destination=5,6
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_012_STCostUpdate.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `GEN_MM_012_STCostUpdate_A1` → flow 1
- accept: roles `GEN_MM_012_STCostUpdate_A5` → flow 5
- accept: roles `GEN_MM_012_STCostUpdate_A6` → flow 6
- accept: roles `Super_SUPER_FLOW` → flow 1,5,6

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MM_012_STCostUpdate.xml`
- accept: roles `GEN_MM_011_MACostUpdate_A2_U` → flow 2
- accept: roles `GEN_MM_011_MACostUpdate_A5_U` → flow 5
- accept: roles `GEN_MM_011_MACostUpdate_A6_U` → flow 6
- accept: roles `Super_SUPER_FLOW` → flow 2,5,6

