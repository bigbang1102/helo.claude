# BP GEN_SD_004_RebateUpdate

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_SD_004_RebateUpdate.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== GEN_SD_004_RebateUpdate [General]
  [1] สร้างใบปรับปรุงคะแนนสะสม | act=newFrom | src=RBU([INITIAL]) | scr=RBU/create | ejb=RebateupdateFacade.create
  [2] ยืนยันใบปรับปรุงคะแนนสะสม | act=confirm | src=RBU(new) | scr=/ | ejb=RebateupdateFacade.getWFDIReferenceList
  [5] แก้ไขใบปรับปรุงคะแนนสะสม | act=update | src=RBU(wait) | scr=RBU/create | ejb=RebateupdateFacade.update
  [6] ยืนยันใบปรับปรุงคะแนนสะสม | act=confirm | src=RBU(wait) | scr=/ | ejb=RebateupdateFacade.getWFDIReferenceList
```

## ตัวกรอง worklist

`GEN_SD_004_RebateUpdate.xml`

```
workflow-filter
  business-process name=GEN_SD_004_RebateUpdate
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=RBU data-type=red.inf.rebateupdate.rebateupdate.RebateupdateModel flow-destination=5,6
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
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SD_004_RebateUpdate.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `GEN_SD_005_RebateUpdate_A1` → flow 1
- accept: roles `GEN_SD_005_RebateUpdate_A5` → flow 5
- accept: roles `GEN_SD_005_RebateUpdate_A6` → flow 6

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_SD_004_RebateUpdate.xml`
- accept: roles `GEN_SD_005_RebateUpdate_A2_U` → flow 2
- accept: roles `GEN_SD_005_RebateUpdate_A5_U` → flow 5
- accept: roles `GEN_SD_005_RebateUpdate_A6_U` → flow 6

