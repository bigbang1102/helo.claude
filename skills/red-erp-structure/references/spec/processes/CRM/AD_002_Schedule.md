# BP AD_002_Schedule

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AD_002_Schedule.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== AD_002_Schedule [null]
  [1] สร้างใบนัดลูกค้า | act=create | src=SCD([INITIAL]) | scr=SCD/create | ejb=ScheduleFacade.create
  [2] ยืนยันใบนัดลูกค้า (auto) | act=confirm | src=SCD(new) | scr=/ | ejb=ScheduleFacade.getWFDIReferenceList
  [4] แก้ไขใบนัดลูกค้า | act=update | src=SCD(wait) | scr=SCD/create | ejb=ScheduleFacade.update
  [5] Approve ใบนัดลูกค้า | act=confirm | src=SCD(wait) | scr=/ | ejb=ScheduleFacade.getWFDIReferenceList
  [6] ยกเลิกใบนัดลูกค้า | act=confirm | src=SCD(wait) | scr=/ | ejb=ScheduleFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`AD_002_Schedule.xml`

```
bpbd-view
  businessprocess name=AD_002_Schedule
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AD_002_Schedule.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300005,300006,300008
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,6,300005,300006,300008

