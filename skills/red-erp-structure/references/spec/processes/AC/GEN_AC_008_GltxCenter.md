# BP GEN_AC_008_GltxCenter

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AC_008_GltxCenter.xml`
- โมดูล: AC

## ขั้นตอน (flow)

```
== GEN_AC_008_GltxCenter [General]
  [1] สร้างใบลงรายการบัญชี center | act=newFrom | src=GLC([INITIAL]) | scr=GLC/create | ejb=GltxcostcenterFacade.create
  [2] บันทึกรายการลงบัญชี center | act=confirm | src=GLC(new) | scr=/ | ejb=GltxcostcenterFacade.getWFDIReferenceList
  [5] แก้ไขรายการลงบัญชี center | act=update | src=GLC(wait) | scr=GLC/create | ejb=GltxcostcenterFacade.update
  [4] บันทึกรายการลงบัญชี | act=confirm | src=GLC(wait) | scr=/ | ejb=GltxcostcenterFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_AC_008_GltxCenter.xml`

```
bpbd-view
  businessprocess name=GEN_AC_008_GltxCenter
```

## ตัวกรอง worklist

`GEN_AC_008_GltxCenter.xml`

```
workflow-filter
  business-process name=GEN_AC_008_GltxCenter
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=GLC data-type=red.inf.gltxcostcenter.gltxcostcenter.GltxcostcenterModel flow-destination=5,4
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
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AC_008_GltxCenter.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_AC_008_GltxCenter_A1` → flow 1,300003,300006,300007
- accept: roles `GEN_AC_008_GltxCenter_A2` → flow 300003,300006,300007,2
- accept: roles `GEN_AC_008_GltxCenter_A4` → flow 4,300003,300006,300007
- accept: roles `GEN_AC_008_GltxCenter_A5` → flow 5,300003,300006,300007
- accept: roles `Super_SUPER_FLOW` → flow 1,5,4,2

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AC_008_GltxCenter.xml`
- accept: roles `GEN_AC_008_GltxCenter_A2_U` → flow 2,300003,300006,300007
- accept: roles `GEN_AC_008_GltxCenter_A4_U` → flow 4,300003,300006,300007
- accept: roles `GEN_AC_008_GltxCenter_A5_U` → flow 5,300003,300006,300007
- accept: roles `Super_SUPER_FLOW` → flow 4,5,2

