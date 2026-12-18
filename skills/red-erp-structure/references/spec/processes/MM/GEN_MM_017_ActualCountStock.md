# BP GEN_MM_017_ActualCountStock

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_017_ActualCountStock.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_017_ActualCountStock [null]
  [1] สร้างใบนับ Actual Stock | act=newFrom | src=ACD([INITIAL]) | scr=ACD/create | ejb=ActualstockdataFacade.create,GrFacade.update
  [2] ยืนยันใบตรวจนับ Actual Stock(Auto ทันที) | act=confirm | src=ACD(new) | scr=/ | ejb=ActualstockdataFacade.getWFDIReferenceList
  [4] ยืนยันปิดใบตรวจนับ Actual Stock | act=confirm | src=ACD(active),ACD(active) | scr=/ | ejb=ActualstockdataFacade.getWFDIReferenceList
  [5] ยืนยันใบตรวจนับ Actual Stock | act=confirm | src=ACD(wait) | scr=/ | ejb=ActualstockdataFacade.getWFDIReferenceList
  [7] แก้ไขใบตรวจนับ Actual Stock | act=update | src=ACD(wait) | scr=ACD/create | ejb=ActualstockdataFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_017_ActualCountStock.xml`

```
bpbd-view
  businessprocess name=GEN_MM_017_ActualCountStock
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_017_ActualCountStock.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300004
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_GEN_MM_017_ActualCountStock_A1` → flow 300004,1
- accept: roles `Super_GEN_MM_017_ActualCountStock_A4` → flow 300004,4
- accept: roles `Super_GEN_MM_017_ActualCountStock_A5` → flow 300004,5
- accept: roles `Super_GEN_MM_017_ActualCountStock_A7` → flow 300004,7
- accept: roles `Super_SUPER_FLOW` → flow 1,5,7,4,300004

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MM_017_ActualCountStock.xml`
- accept: roles `Super_GEN_MM_017_ActualCountStock_A2_U` → flow 300004,2
- accept: roles `Super_GEN_MM_017_ActualCountStock_A5_U` → flow 300004,5
- accept: roles `Super_SUPER_FLOW` → flow 300004,2,5

