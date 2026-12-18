# BP GEN_CR_001_PeriodLock

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_CR_001_PeriodLock.xml`
- โมดูล: AC

## ขั้นตอน (flow)

```
== GEN_CR_001_PeriodLock [null]
  [1] Lock ห้ามแก้ไขข้อมูล | act=newFrom | src=LCK([INITIAL]) | scr=LCK/create | ejb=PeriodlockFacade.create
  [2] Lock ห้ามแก้ไขข้อมูล (Auto | act=confirm | src=LCK(new) | scr=/ | ejb=PeriodlockFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_CR_001_PeriodLock.xml`

```
bpbd-view
  businessprocess name=GEN_CR_001_PeriodLock
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_CR_001_PeriodLock.xml`
- accept: roles `Super_GEN_CR_001_PeriodLock_A1` → flow 300003,1
- accept: roles `Super_SUPER_FLOW` → flow 1

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_CR_001_PeriodLock.xml`
- accept: roles `Super_SUPER_FLOW` → flow 1,2

