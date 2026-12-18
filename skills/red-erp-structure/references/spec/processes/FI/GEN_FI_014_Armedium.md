# BP GEN_FI_014_Armedium

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_014_Armedium.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_014_Armedium [null]
  [1] สร้างรายการรับเงิน | act=newFrom | src=ARM([INITIAL]),RV(active1)@GEN_FI_006_RV | scr=ARM/create | ejb=ArmediumFacade.create
  [2] ยืนยันรายการรับเงิน | act=confirm | src=ARM(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArmediumFacade.getWFDIReferenceList
  [4] รอ Bank Reconcile | act=waitstate | src=ARM(wait) | scr=/ | ejb=WFControllerFacade.waitstate
  [5] ยืนยันรายการรับเงิน | act=confirm | src=ARM(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArmediumFacade.getWFDIReferenceList
  [7] ปิดReconcile Manual | act=confirm | src=ARM(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ArmediumFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_014_Armedium.xml`

```
bpbd-view
  businessprocess name=GEN_FI_014_Armedium
```

## ตัวกรอง worklist

`GEN_FI_014_Armedium.xml`

```
workflow-filter
  business-process name=GEN_FI_014_Armedium
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=ARM data-type=red.inf.armedium.armedium.ArmediumModel flow-destination=5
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
              attribute search-field=v3
              attribute data-from=businesspartnerName data-type=java.lang.String search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=amount data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=txDate data-type=java.sql.Date search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_014_Armedium.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300005,300006,300007,300009
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_FI_014_Armedium_A1` → flow 1,300005,300006,300007,300009
- accept: roles `GEN_FI_014_Armedium_A4` → flow 7,300005,300006,300007,300009
- accept: roles `GEN_FI_014_Armedium_A5` → flow 5,300005,300006,300007,300009
- accept: roles `Super_GEN_FI_014_Armedium_A7` → flow 300005,300006,300007,300009,7
- accept: roles `Super_SUPER_FLOW` → flow 5,7,1,300005,300006,300007,300009

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_014_Armedium.xml`
- accept: roles `Super_GEN_FI_014_Armedium_A2_U` → flow 2,300005,300006,300007,300009
- accept: roles `Super_GEN_FI_014_Armedium_A4_U` → flow 300005,300006,300007,300009
- accept: roles `Super_GEN_FI_014_Armedium_A5_U` → flow 5,300005,300006,300007,300009
- accept: roles `Super_GEN_FI_014_Armedium_A7_U` → flow 300005,300006,300007,300009,7
- accept: roles `Super_SUPER_FLOW` → flow 2,5,7,300005,300006,300007,300009

