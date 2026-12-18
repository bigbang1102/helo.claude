# BP GEN_CO_005

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_CO_005.xml`
- โมดูล: CO

## ขั้นตอน (flow)

```
== GEN_CO_005 [General]
  [1] สร้างใบปรับปรุงวงเงิน | act=newFrom | src=CDU([INITIAL]),SO(active1)@GEN_SD_001,SO(active2)@GEN_SD_001,SO(active3)@GEN_SD_001,OB(active1)@GEN_SD_002,AR(active1)@GEN_FI_005_AR,RV(active1)@GEN_FI_006_RV | scr=CDU/create | ejb=CreditupdateFacade.create
  [2] ยืนยันใบปรับปรุงวงเงิน | act=confirm | src=CDU(new) | scr=/ | ejb=CreditupdateFacade.getWFDIReferenceList
  [4] แก้ไขใบปรับปรุงวงเงิน | act=update | src=CDU(wait) | scr=CDU/create | ejb=CreditupdateFacade.update
  [5] ยืนยันใบปรับปรุงวงเงิน | act=confirm | src=CDU(wait) | scr=/ | ejb=CreditupdateFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_CO_005.xml`

```
bpbd-view
  businessprocess name=GEN_CO_005
```

## ตัวกรอง worklist

`GEN_CO_005.xml`

```
workflow-filter
  business-process name=GEN_CO_005
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=CDU data-type=red.inf.creditupdate.creditupdate.CreditupdateModel flow-destination=4,5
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_CO_005.xml`
- accept: roles `AUTOACTION__member` → flow 2
- accept: roles `Super_GEN_CO_005_A1` → flow 300003,300005,300007,1
- accept: roles `Super_GEN_CO_005_A4` → flow 300003,300005,300007,4
- accept: roles `Super_GEN_CO_005_A5` → flow 300003,300005,300007,5
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_CO_005.xml`
- accept: roles `Super_GEN_CO_005_A2_U` → flow 300003,300005,300007,2
- accept: roles `Super_GEN_CO_005_A5_U` → flow 300003,300005,300007,5
- accept: roles `Super_SUPER_FLOW` → flow 2,5

