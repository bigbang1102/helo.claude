# BP GEN_MM_015_SerialUpdate

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_015_SerialUpdate.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_015_SerialUpdate [null]
  [1] สร้างใบ SerialUpdate | act=newFrom | src=SNU([INITIAL]) | scr=SNU/create | ejb=SerialnumberupdateFacade.create
  [2] SerialUpdate (Auto ทันที) | act=confirm | src=SNU(new) | scr=/ | ejb=SerialnumberupdateFacade.getWFDIReferenceList,SerialnumberupdateFacade.update,WFControllerFacade.changeStateWFDIList
  [5] ยืนยันใบ SerialUpdate | act=confirm | src=SNU(wait) | scr=/ | ejb=SerialnumberupdateFacade.update,WFControllerFacade.changeStateWFDIList,SerialnumberupdateFacade.getWFDIReferenceList
  [7] แก้ไขใบ SerialUpdate | act=update | src=SNU(wait) | scr=SNU/create | ejb=WFControllerFacade.changeStateWFDIList,SerialnumberupdateFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_015_SerialUpdate.xml`

```
bpbd-view
  businessprocess name=GEN_MM_015_SerialUpdate
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_015_SerialUpdate.xml`
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_GEN_MM_015_SerialUpdate_A1` → flow 300004,300006,300008,1
- accept: roles `Super_GEN_MM_015_SerialUpdate_A5` → flow 300004,300006,300008,5
- accept: roles `Super_GEN_MM_015_SerialUpdate_A7` → flow 300004,300006,300008,7
- accept: roles `Super_SUPER_FLOW` → flow 5,7,2,1,300004,300006,300008

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MM_015_SerialUpdate.xml`
- accept: roles `Super_GEN_MM_015_SerialUpdate_A2_U` → flow 300004,300006,300008,2
- accept: roles `Super_GEN_MM_015_SerialUpdate_A5_U` → flow 300004,300006,300008,5
- accept: roles `Super_SUPER_FLOW` → flow 300004,300006,300008,2,5

