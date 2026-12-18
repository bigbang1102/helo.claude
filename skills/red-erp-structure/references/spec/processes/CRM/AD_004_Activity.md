# BP AD_004_Activity

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AD_004_Activity.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== AD_004_Activity [null]
  [1] สร้างการติดต่อลูกค้า | act=create | src=ACD([INITIAL]) | scr=ACD/create | ejb=ActualstockdataFacade.create
  [2] ยืนยันติดต่อลูกค้า (auto) | act=confirm | src=ACD(new) | scr=/ | ejb=ActualstockdataFacade.getWFDIReferenceList
  [4] แก้ไขการติดต่อลูกค้า | act=update | src=ACD(wait) | scr=ACD/create | ejb=ActualstockdataFacade.update
  [5] ยกเลิกการติดต่อลูกค้า | act=confirm | src=ACD(wait) | scr=/ | ejb=ActualstockdataFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`AD_004_Activity.xml`

```
bpbd-view
  businessprocess name=AD_004_Activity
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AD_004_Activity.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300005,300006
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,300005,300006

