# BP API_SD_001_SOP

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_SD_001_SOP.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== API_SD_001_SOP [null]
  [1] สร้างใบประมาณการยอดขายAPI | act=newFrom | src=SOP([INITIAL]) | scr=SOP/create | ejb=SopFacade.create
  [2] ใบประมาณการยอดขายAPI(autoทันที) | act=confirm | src=SOP(new) | scr=/ | ejb=SopFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`API_SD_001_SOP.xml`

```
bpbd-view
  businessprocess name=API_SD_001_SOP
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_SD_001_SOP.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `Super_API_SD_001_SOP_A1` → flow 300003,1
- accept: roles `Super_API_SD_001_SOP_A2` → flow 300003,2
- accept: roles `Super_SUPER_FLOW` → flow 1,2

