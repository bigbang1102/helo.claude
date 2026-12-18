# BP AD_003_Lead

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AD_003_Lead.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== AD_003_Lead [null]
  [1] สร้าง Lead | act=create | src=LD([INITIAL]) | scr=LD/create | ejb=LeadFacade.create
  [2] ยืนยัน Lead (auto) | act=confirm | src=LD(new),LD(wait1) | scr=/ | ejb=LeadFacade.getWFDIReferenceList
  [4] แก้ไข Lead | act=update | src=LD(wait) | scr=LD/create | ejb=LeadFacade.update
  [5] Approve Lead | act=confirm | src=LD(wait) | scr=/ | ejb=LeadFacade.getWFDIReferenceList
  [6] ยกเลิก Lead | act=confirm | src=LD(wait) | scr=/ | ejb=LeadFacade.getWFDIReferenceList
  [7] wait_send | act=waitstate | src=LD(wait) | scr=/ | ejb=WFControllerFacade.waitstate
  [8] ยืนยัน Lead | act=confirm | src=LD(wait_send) | scr=/ | ejb=LeadFacade.getWFDIReferenceList
  [9] ยกเลิก Lead | act=confirm | src=LD(wait_send) | scr=/ | ejb=LeadFacade.getWFDIReferenceList
  [10] Approve Lead | act=confirm | src=LD(wait_send) | scr=/ | ejb=LeadFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`AD_003_Lead.xml`

```
bpbd-view
  businessprocess name=AD_003_Lead
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AD_003_Lead.xml`
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,6,8,9,10,300005,300006,300008,3000011,3000013,3000015

