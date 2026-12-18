# BP API_FI_001_RV

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_FI_001_RV.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== API_FI_001_RV [BTNC]
  [1] สร้างใบรับเงิน API | act=newFrom | src=RV([INITIAL]) | scr=RV/create | ejb=RvFacade.create
  [4] สร้างเอกสารคุมพิเศษ | act=confirm | src=RV(new),RV(new) | scr=/ | ejb=RvFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
  [5] ส่ง datainterface | act=confirm | src=RV(new1) | scr=/ | ejb=RvFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`API_FI_001_RV.xml`

```
bpbd-view
  businessprocess name=API_FI_001_RV
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_FI_001_RV.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 4,300004,300005
- accept: roles `BS_by_system` → flow 4
- accept: roles `Super_SUPER_FLOW` → flow 5,300004,300005

