# BP GEN_POS_006_POSIB

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_POS_006_POSIB.xml`
- โมดูล: POS

## ขั้นตอน (flow)

```
== GEN_POS_006_POSIB [null]
  [1] CreatePOSIB | act=newFrom | src=POSIB([INITIAL]) | scr=POSIB/create | ejb=PosinbounddeliveryFacade.create
  [8] waitstate | act=waitstate | src=POSIB(wait) | scr=/ | ejb=WFControllerFacade.waitstate
  [3] Send | act=confirm | src=POSIB(wait) | scr=/ | ejb=PosinbounddeliveryFacade.getWFDIReferenceList
  [9] VoidPOSIB | act=confirm | src=POSIB(wait) | scr=/ | ejb=PosinbounddeliveryFacade.getWFDIReferenceList
  [5] auto ยืนยัน | act=confirm | src=POSIB(new1) | scr=/ | ejb=PosinbounddeliveryFacade.getWFDIReferenceList,ApproveFacade.create
  [10] อนุมัติรายการ | act=approve | src=POSIB(approvestate) | scr=/ | ejb=PosinbounddeliveryFacade.getWFDIReferenceList
  [4] ยืนยันรายการหลังอนุมัติ | act=confirm | src=POSIB(wait1) | scr=/ | ejb=PosinbounddeliveryFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_POS_006_POSIB.xml`

```
bpbd-view
  businessprocess name=GEN_POS_006_POSIB
```

## ตัวกรอง worklist

`GEN_POS_006_POSIB.xml`

```
workflow-filter
  business-process name=GEN_POS_006_POSIB
    flows
      flow flow-id=10
      flow flow-id=1
      flow flow-id=5
        filter-attribute doc-id=1005
          filter-attribute-member businessdocument-from=POSIB data-type=red.inf.posinbounddelivery.posinbounddelivery.PosinbounddeliveryModel flow-destination=10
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
              attribute data-from=vat_businesspartner_name data-type=java.lang.String search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_POS_006_POSIB.xml`
- accept: roles `BS_by_system` → flow 5
- accept: roles `Super_SUPER_FLOW` → flow 10,300003,300006,300007,3000011,3000012
- accept: roles `Super_Super_GEN_POS_006_POSIB_A10` → flow 300003,300006,300007,3000011,3000012,10

