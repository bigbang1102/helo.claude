# BP GEN_SD_005_SaleOperationPlan

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_SD_005_SaleOperationPlan.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== GEN_SD_005_SaleOperationPlan [null]
  [1] สร้างใบประมาณการยอดขาย | act=newFrom | src=SOP([INITIAL]) | scr=SOP/create | ejb=SopFacade.create
  [2] ยืนยันใบประมาณการยอดขาย (Auto ทันที) | act=confirm | src=SOP(new) | scr=/ | ejb=SopFacade.getWFDIReferenceList
  [3] ยืนยันใบประมาณการยอดขาย | act=confirm | src=SOP(wait) | scr=/ | ejb=SopFacade.getWFDIReferenceList
  [5] รอบันทึกรายการบัญชี | act=waitstate | src=SOP(success),SOP(success) | scr=/ | ejb=WFControllerFacade.waitstate
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_SD_005_SaleOperationPlan.xml`

```
bpbd-view
  businessprocess name=GEN_SD_005_SaleOperationPlan
```

## ตัวกรอง worklist

`GEN_SD_005_SaleOperationPlan.xml`

```
workflow-filter
  business-process name=GEN_SD_005_SaleOperationPlan
    flows
      flow flow-id=3
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=SOP data-type=red.inf.sop.sop.SopModel flow-destination=3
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
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SD_005_SaleOperationPlan.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `GEN_SD_005_SaleOperationPlan_A1` → flow 1
- accept: roles `GEN_SD_005_SaleOperationPlan_A3` → flow 3
- accept: roles `GEN_SD_005_SaleOperationPlan_A5` → flow 5
- accept: roles `Super_SUPER_FLOW` → flow 1,3,5

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_SD_005_SaleOperationPlan.xml`
- accept: roles `GEN_SD_005_SaleOperationPlan_A2_U` → flow 2
- accept: roles `GEN_SD_005_SaleOperationPlan_A3_U` → flow 3
- accept: roles `Super_GEN_SD_005_SaleOperationPlan_A5_U` → flow 300005,300006,5
- accept: roles `Super_SUPER_FLOW` → flow 2,3,5

