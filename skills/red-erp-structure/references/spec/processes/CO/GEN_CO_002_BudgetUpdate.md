# BP GEN_CO_002_BudgetUpdate

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_CO_002_BudgetUpdate.xml`
- โมดูล: CO

## ขั้นตอน (flow)

```
== GEN_CO_002_BudgetUpdate [General]
  [1] สร้างใบปรับปรุงงบประมาณ | act=newFrom | src=BGU([INITIAL]) | scr=BGU/create | ejb=BudgetupdateFacade.create
  [2] ยืนยันใบปรับปรุงงบประมาณ | act=confirm | src=BGU(new) | scr=/ | ejb=BudgetupdateFacade.getWFDIReferenceList
  [4] แก้ไขใบปรับปรุงงบประมาณ | act=update | src=BGU(wait) | scr=BGU/create | ejb=BudgetupdateFacade.update
  [5] ยืนยันใบปรับปรุงงบประมาณ | act=confirm | src=BGU(wait) | scr=/ | ejb=BudgetupdateFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_CO_002_BudgetUpdate.xml`

```
bpbd-view
  businessprocess name=GEN_CO_002_BudgetUpdate
```

## ตัวกรอง worklist

`GEN_CO_002_BudgetUpdate.xml`

```
workflow-filter
  business-process name=GEN_CO_002_BudgetUpdate
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=BGU data-type=red.inf.budgetupdate.budgetupdate.BudgetupdateModel flow-destination=4,5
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_CO_002_BudgetUpdate.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300003,300005,300007
- accept: roles `GEN_CO_002_A1` → flow 1,300003,300005,300007
- accept: roles `GEN_CO_002_A4` → flow 4,300003,300005,300007
- accept: roles `GEN_CO_002_A5` → flow 5,300003,300005,300007
- accept: roles `Super_GEN_CO_002_BudgetUpdate_A1` → flow 300003,300005,300007
- accept: roles `Super_GEN_CO_002_BudgetUpdate_A1` → flow 300003,300005,300007,1
- accept: roles `Super_GEN_CO_002_BudgetUpdate_A2` → flow 300003,300005,300007,2
- accept: roles `Super_GEN_CO_002_BudgetUpdate_A4` → flow 300003,300005,300007,4
- accept: roles `Super_GEN_CO_002_BudgetUpdate_A5` → flow 300003,300005,300007,5
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,2

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_CO_002_BudgetUpdate.xml`
- accept: roles `GEN_CO_002_A2_U` → flow 2,300003,300005,300007
- accept: roles `GEN_CO_002_A5_U` → flow 5,300003,300005,300007
- accept: roles `Super_GEN_CO_002_BudgetUpdate_A2_U` → flow 2,300003,300005,300007
- accept: roles `Super_GEN_CO_002_BudgetUpdate_A5_U` → flow 5,300003,300005,300007
- accept: roles `Super_SUPER_FLOW` → flow 2,4,5

