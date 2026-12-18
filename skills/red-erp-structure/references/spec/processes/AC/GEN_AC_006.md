# BP GEN_AC_006

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AC_006.xml`
- โมดูล: AC

## ขั้นตอน (flow)

```
== GEN_AC_006 [General]
  [1] ปิดสิ้นงวด | act=newFrom | src=PED([INITIAL]) | scr=PED/create | ejb=PeriodendFacade.create
  [2] ยืนยันปิดสิ้นงวด | act=confirm | src=PED(new) | scr=/ | ejb=PeriodendFacade.getWFDIReferenceList
  [5] แก้ไขข้อมูลปิดสิ้นงวด | act=update | src=PED(wait) | scr=PED/create | ejb=PeriodendFacade.update
  [4] ยืนยันปิดสิ้นงวด | act=confirm | src=PED(wait) | scr=/ | ejb=PeriodendFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_AC_006.xml`

```
bpbd-view
  businessprocess name=GEN_AC_006
```

## ตัวกรอง worklist

`GEN_AC_006.xml`

```
workflow-filter
  business-process name=GEN_AC_006
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=PED data-type=red.inf.periodend.periodend.PeriodendModel flow-destination=5,4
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AC_006.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_AC_006_A1` → flow 300003,300006,300007,1
- accept: roles `GEN_AC_006_A2` → flow 300003,300006,300007,2
- accept: roles `GEN_AC_006_A4` → flow 300003,300006,300007,4
- accept: roles `GEN_AC_006_A5` → flow 300003,300006,300007,5
- accept: roles `Super_SUPER_FLOW` → flow 1,5,4

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AC_006.xml`
- accept: roles `GEN_AC_006_A2_U` → flow 300003,300006,300007,2
- accept: roles `GEN_AC_006_A4_U` → flow 300003,300006,300007,4
- accept: roles `Super_SUPER_FLOW` → flow 2,4

