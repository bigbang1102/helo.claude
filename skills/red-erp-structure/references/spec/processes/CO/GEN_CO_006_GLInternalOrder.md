# BP GEN_CO_006_GLInternalOrder

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_CO_006_GLInternalOrder.xml`
- โมดูล: CO

## ขั้นตอน (flow)

```
== GEN_CO_006_GLInternalOrder [General]
  [1] ใบบันทึกรายการ InternalOrder | act=newFrom | src=GLI([INITIAL]) | scr=GLI/create | ejb=GltxinternalorderFacade.create
  [2] บันทึกรายการ InternalOrder | act=confirm | src=GLI(new) | scr=/ | ejb=GltxinternalorderFacade.getWFDIReferenceList
  [4] แก้ไขบันทึกรายการ InternalOrder | act=update | src=GLI(wait) | scr=GLI/create | ejb=GltxinternalorderFacade.update
  [5] บันทึกรายการ InternalOrder | act=confirm | src=GLI(wait) | scr=/ | ejb=GltxinternalorderFacade.getWFDIReferenceList
```

## ตัวกรอง worklist

`GEN_CO_006_GLInternalOrder.xml`

```
workflow-filter
  business-process name=GEN_CO_006_GLInternalOrder
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=GLI data-type=red.inf.gltxinternalorder.gltxinternalorder.GltxinternalorderModel flow-destination=4,5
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_CO_006_GLInternalOrder.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5

