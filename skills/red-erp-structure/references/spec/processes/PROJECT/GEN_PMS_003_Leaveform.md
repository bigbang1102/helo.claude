# BP GEN_PMS_003_Leaveform

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_PMS_003_Leaveform.xml`
- โมดูล: PROJECT

## ขั้นตอน (flow)

```
== GEN_PMS_003_Leaveform [null]
  [1] สร้างใบลา | act=newFrom | src=LF([INITIAL]) | scr=LF/create | ejb=WFControllerFacade.changeStateWFDIList,LeaveformFacade.create
  [7] ยืนยันใบลา | act=confirm | src=LF(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,LeaveformFacade.getWFDIReferenceList
  [3] ยืนยันใบลา | act=confirm | src=LF(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,LeaveformFacade.getWFDIReferenceList
  [9] แก้ไขใบลา | act=update | src=LF(wait) | scr=LF/create | ejb=WFControllerFacade.changeStateWFDIList,LeaveformFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_PMS_003_Leaveform.xml`

```
bpbd-view
  businessprocess name=GEN_PMS_003_Leaveform
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PMS_003_Leaveform.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 300003,300006,300007
- accept: roles `BS_by_system` → flow 7
- accept: roles `Super_GEN_PMS_003_Leaveform_A1` → flow 1,300003,300006,300007
- accept: roles `Super_GEN_PMS_003_Leaveform_A3` → flow 3,300003,300006,300007
- accept: roles `Super_GEN_PMS_003_Leaveform_A7` → flow 300003,300006,300007
- accept: roles `Super_GEN_PMS_003_Leaveform_A9` → flow 9,300003,300006,300007
- accept: roles `Super_SUPER_FLOW` → flow 1,3,9,300003,300006,300007

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_PMS_003_Leaveform.xml`
- accept: roles `Super_GEN_PMS_003_Leaveform_A3_U` → flow 300003,300006,300007,3
- accept: roles `Super_GEN_PMS_003_Leaveform_A7_U` → flow 300003,300006,300007,7
- accept: roles `Super_GEN_PMS_003_Leaveform_A9_U` → flow 300003,300006,300007,9
- accept: roles `Super_SUPER_FLOW` → flow 300003,300006,300007,7,3,9

