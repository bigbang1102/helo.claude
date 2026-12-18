# BP GEN_FI_013_Apmedium

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_013_Apmedium.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_013_Apmedium [null]
  [1] สร้างรายการจ่ายเงิน | act=newFrom | src=APM([INITIAL]),PV(active1)@GEN_FI_002_PV | scr=APM/create | ejb=WFControllerFacade.changeStateWFDIList,ApmediumFacade.create
  [2] ยืนยันรายการชำระเงิน | act=confirm | src=APM(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApmediumFacade.getWFDIReferenceList
  [4] รอ Bank Reconcile | act=waitstate | src=APM(wait) | scr=/ | ejb=WFControllerFacade.waitstate
  [5] ยืนยันรายการชำระเงิน | act=confirm | src=APM(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApmediumFacade.getWFDIReferenceList
  [7] ปิดReconcile Manual | act=confirm | src=APM(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApmediumFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_013_Apmedium.xml`

```
bpbd-view
  businessprocess name=GEN_FI_013_Apmedium
```

## ตัวกรอง worklist

`GEN_FI_013_Apmedium.xml`

```
workflow-filter
  business-process name=GEN_FI_013_Apmedium
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=APM data-type=red.inf.apmedium.apmedium.ApmediumModel flow-destination=5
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_013_Apmedium.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300005,300006,300007,300009
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_FI_013_Apmedium_A1` → flow 1,300005,300006,300007,300009
- accept: roles `GEN_FI_013_Apmedium_A4` → flow 7,300005,300006,300007,300009
- accept: roles `GEN_FI_013_Apmedium_A5` → flow 5,300005,300006,300007,300009
- accept: roles `Super_GEN_FI_013_Apmedium_A7` → flow 300005,300006,300007,300009,7
- accept: roles `Super_SUPER_FLOW` → flow 1,5,7,300005,300006,300007,300009

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_013_Apmedium.xml`
- accept: roles `Super_GEN_FI_013_Apmedium_A2_U` → flow 2,300005,300006,300007,300009
- accept: roles `Super_GEN_FI_013_Apmedium_A4_U` → flow 300005,300006,300007,300009
- accept: roles `Super_GEN_FI_013_Apmedium_A5_U` → flow 5,300005,300006,300007,300009
- accept: roles `Super_GEN_FI_013_Apmedium_A7_U` → flow 300005,300006,300007,300009,7
- accept: roles `Super_SUPER_FLOW` → flow 5,7,2,300005,300006,300007,300009

