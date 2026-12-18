# BP SCL_001_CREATE

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/SCL_001_CREATE.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== SCL_001_CREATE [null]
  [1] สร้างSerialnumber | act=newFrom | src=SCL([INITIAL]) | scr=SCL/create | ejb=SerialcontrolFacade.create
  [2] confirm | act=confirm | src=SCL(new),SCL(new) | scr=/ | ejb=SerialcontrolFacade.getWFDIReferenceList
  [4] confirmbyuser | act=confirm | src=SCL(wait) | scr=/ | ejb=SerialcontrolFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`SCL_001_CREATE.xml`

```
bpbd-view
  businessprocess name=SCL_001_CREATE
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `SCL_001_CREATE.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300003,300005
- accept: roles `Super_SCL_001_CREATE_A1` → flow 1,300003,300005
- accept: roles `Super_SCL_001_CREATE_A2` → flow 2,300003,300005
- accept: roles `Super_SCL_001_CREATE_A3` → flow 300003,300005,4
- accept: roles `Super_SUPER_FLOW` → flow 1,2,4,300003,300005
- accept: roles `BS_by_system` → flow 2

