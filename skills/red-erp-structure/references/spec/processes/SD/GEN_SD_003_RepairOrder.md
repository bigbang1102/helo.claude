# BP GEN_SD_003_RepairOrder

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_SD_003_RepairOrder.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== GEN_SD_003_RepairOrder [General]
  [1] สร้างใบสั่งซ่อมสินค้า | act=newFrom | src=RO([INITIAL]),SO(active1DL)@GEN_SD_001,SO(active1DL_R)@GEN_SD_001,SO(active2DL)@GEN_SD_001,SO(active2DL_R)@GEN_SD_001,SO(success_R)@GEN_SD_001,SO(success)@GEN_SD_001 | scr=RO/create | ejb=RepairorderFacade.create
  [2] ยืนยันใบสั่งซ่อมสินค้า | act=confirm | src=RO(new) | scr=/ | ejb=RepairorderFacade.getWFDIReferenceList,ApproveFacade.create
  [5] แก้ไขใบสั่งซ่อมสินค้า | act=update | src=RO(wait) | scr=RO/create | ejb=RepairorderFacade.update
  [4] อนุมัติใบสั่งซ่อมสินค้า | act=approve | src=RO(approvestate) | scr=/ | ejb=RepairorderFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_SD_003_RepairOrder.xml`

```
bpbd-view
  businessprocess name=GEN_SD_003_RepairOrder
```

## ตัวกรอง worklist

`GEN_SD_003_RepairOrder.xml`

```
workflow-filter
  business-process name=GEN_SD_003_RepairOrder
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=RO data-type=red.inf.repairorder.repairorder.RepairorderModel flow-destination=5,4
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
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SD_003_RepairOrder.xml`
- accept: roles `AUTOACTION__member` → flow 2
- accept: roles `GEN_SD_003_RepairOrder_A1` → flow 1
- accept: roles `GEN_SD_003_RepairOrder_A4` → flow 4
- accept: roles `GEN_SD_003_RepairOrder_A5` → flow 5
- accept: roles `Super_SUPER_FLOW` → flow 1,5,4

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_SD_003_RepairOrder.xml`
- accept: roles `GEN_SD_003_RepairOrder_A2_U` → flow 2
- accept: roles `GEN_SD_003_RepairOrder_A4_U` → flow 4
- accept: roles `GEN_SD_003_RepairOrder_A5_U` → flow 5
- accept: roles `Super_SUPER_FLOW` → flow 2,4,5

