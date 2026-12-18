# BP GEN_GGW_OverdueOrder

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_GGW_OverdueOrder.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_GGW_OverdueOrder [null]
  [1] สร้างเอกสารดอกเบี้ยผิดนัด | act=newFrom | src=VOR([INITIAL]) | scr=VOR/create | ejb=GgwoverdueorderFacade.create
  [3] auto ยืนยันเอกสารดอกเบี้ยผิดนัด | act=confirm | src=VOR(new) | scr=/ | ejb=GgwoverdueorderFacade.getWFDIReferenceList
  [4] ยืนยันเอกสารดอกเบี้ยผิดนัด | act=confirm | src=VOR(wait) | scr=/ | ejb=GgwoverdueorderFacade.getWFDIReferenceList
  [5] แก้ไขเอกสารดอกเบี้ยผิดนัด | act=update | src=VOR(wait) | scr=VOR/create | ejb=GgwoverdueorderFacade.update
  [6] ตั้งหนี้ | act=waitstate | src=VOR(active) | scr=/ | ejb=WFControllerFacade.waitstate
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_GGW_OverdueOrder.xml`

```
bpbd-view
  businessprocess name=GEN_GGW_OverdueOrder
```

`GEN_GGW_OverdueOrder_AP7.xml`

```
bpbd-view
  businessprocess name=GEN_GGW_OverdueOrder_AP7
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_GGW_OverdueOrder.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,300005,300006,300008
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,300005,300006,300008

