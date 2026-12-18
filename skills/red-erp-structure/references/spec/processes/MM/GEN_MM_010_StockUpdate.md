# BP GEN_MM_010_StockUpdate

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_010_StockUpdate.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_010_StockUpdate [General]
  [1] สร้างใบบันทึกสต๊อก | act=newFrom | src=STU([INITIAL]) | scr=STU/create | ejb=StockupdateFacade.create
  [2] ยืนยันใบบันทึกสต๊อก | act=confirm | src=STU(new) | scr=/ | ejb=StockupdateFacade.getWFDIReferenceList
  [5] แก้ไขใบบันทึกสต๊อก | act=update | src=STU(wait) | scr=STU/create | ejb=StockupdateFacade.update
  [6] ยืนยันใบบันทึกสต๊อก | act=confirm | src=STU(wait) | scr=/ | ejb=StockupdateFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_010_StockUpdate.xml`

```
bpbd-view
  businessprocess name=GEN_MM_010_StockUpdate
```

## ตัวกรอง worklist

`GEN_MM_010_StockUpdate.xml`

```
workflow-filter
  business-process name=GEN_MM_010_StockUpdate
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=STU data-type=red.inf.stockupdate.stockupdate.StockupdateModel flow-destination=5,6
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_010_StockUpdate.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `GEN_MM_010_StockUpdate_A1` → flow 1
- accept: roles `GEN_MM_010_StockUpdate_A5` → flow 5
- accept: roles `GEN_MM_010_StockUpdate_A6` → flow 6
- accept: roles `Super_SUPER_FLOW` → flow 1,6,5

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MM_010_StockUpdate.xml`
- accept: roles `GEN_MM_010_StockUpdate_A2_U` → flow 2
- accept: roles `GEN_MM_010_StockUpdate_A5_U` → flow 5
- accept: roles `GEN_MM_010_StockUpdate_A6_U` → flow 6
- accept: roles `Super_SUPER_FLOW` → flow 2,5,6

