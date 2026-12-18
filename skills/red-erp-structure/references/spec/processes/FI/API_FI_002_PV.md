# BP API_FI_002_PV

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_FI_002_PV.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== API_FI_002_PV [BTNC]
  [1] สร้างใบจ่ายเงิน API | act=newFrom | src=PV([INITIAL]) | scr=PV/create | ejb=PvFacade.create
  [3] สร้างเอกสารคุมพิเศษ | act=confirm | src=PV(new),PV(new) | scr=/ | ejb=PvFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.createPIImportDI
  [4] ส่ง datainterface | act=confirm | src=PV(new1) | scr=/ | ejb=PvFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`API_FI_002_PV.xml`

```
bpbd-view
  businessprocess name=API_FI_002_PV
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_FI_002_PV.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,300004,300005
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_SUPER_FLOW` → flow 4,300004,300005

