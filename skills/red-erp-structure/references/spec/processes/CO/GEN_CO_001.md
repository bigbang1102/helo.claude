# BP GEN_CO_001

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_CO_001.xml`
- โมดูล: CO

## ขั้นตอน (flow)

```
== GEN_CO_001 [General]
  [1] สร้าง Bankstatement | act=newFrom | src=BST([INITIAL]) | scr=BST/create | ejb=BankstatementFacade.create
  [2] ยืนยัน Bankstatement | act=confirm | src=BST(new) | scr=/ | ejb=BankstatementFacade.getWFDIReferenceList
  [4] สร้างรายการ Reconcile | act=newFrom | src=BST(active) | scr=BSR/create | ejb=BankreconcileFacade.create
  [5] Auto Reconcile | act=confirm | src=BSR(new) | scr=/ | ejb=BankreconcileFacade.getWFDIReferenceList
  [6] ยกเลิกรายการ Reconcile | act=confirm | src=BSR(new) | scr=/ | ejb=BankreconcileFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_CO_001.xml`

```
bpbd-view
  businessprocess name=GEN_CO_001
```

## ตัวกรอง worklist

`GEN_CO_001.xml`

```
workflow-filter
  business-process name=GEN_CO_001
    flows
      flow flow-id=2
      flow flow-id=1
        filter-attribute doc-id=1001
          filter-attribute-member businessdocument-from=BST data-type=red.inf.bankstatement.bankstatement.BankstatementModel flow-destination=2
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
              attribute search-field=v2
              attribute search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=txDate data-type=java.sql.Date search-field=v12
      flow flow-id=4
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_CO_001.xml`
- accept: roles `GEN_CO_001_BST_A1` → flow 1
- accept: roles `GEN_CO_001_BST_A2` → flow 2
- accept: roles `Super_GEN_CO_001_A1` → flow 300006,300007,1
- accept: roles `Super_GEN_CO_001_A2` → flow 300006,300007,2
- accept: roles `Super_GEN_CO_001_A4` → flow 300006,300007,4
- accept: roles `Super_GEN_CO_001_A5` → flow 300006,300007,5
- accept: roles `Super_GEN_CO_001_A6` → flow 300006,300007,6
- accept: roles `Super_SUPER_FLOW` → flow 1,2,4,5,6

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_CO_001.xml`
- accept: roles `GEN_CO_001_BST_A1_U` → flow 1
- accept: roles `GEN_CO_001_BST_A2_U` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,2,4,5,6

