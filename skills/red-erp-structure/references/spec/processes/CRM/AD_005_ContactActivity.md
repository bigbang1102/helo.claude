# BP AD_005_ContactActivity

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AD_005_ContactActivity.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== AD_005_ContactActivity [null]
  [1] สร้างการติดต่อลูกค้า | act=newFrom | src=CAC([INITIAL]) | scr=CAC/create | ejb=ContactactivityFacade.create
  [3] auto ยืนยันเอกสารติดต่อลูกค้า | act=confirm | src=CAC(new) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
  [4] In progress | act=confirm | src=CAC(new1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
  [5] Resolved | act=confirm | src=CAC(wait1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
  [6] แก้ไข | act=update | src=CAC(wait1) | scr=CAC/create | ejb=ContactactivityFacade.update
  [7] Pending | act=confirm | src=CAC(wait1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
  [8] Canceled | act=confirm | src=CAC(wait1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
  [9] Escalated to approve | act=confirm | src=CAC(wait1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList,ApproveFacade.create
  [18] Approve | act=approve | src=CAC(approvestate),CAC(approvestate) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
  [10] Wait for customer | act=confirm | src=CAC(wait1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
  [12] Wait for customer | act=confirm | src=CAC(wait2),CAC(new2) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
  [15] Escalated to approve | act=confirm | src=CAC(wait2),CAC(new2) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList,ApproveFacade.create
  [13] In progress#2 | act=confirm | src=CAC(wait2) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
  [19] Approve | act=confirm | src=CAC(approve) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
  [20] Wait for customer | act=confirm | src=CAC(active1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
  [24] In progress#1 | act=confirm | src=CAC(active1) | scr=/ | ejb=ContactactivityFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`AD_005_ContactActivity.xml`

```
bpbd-view
  businessprocess name=AD_005_ContactActivity
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AD_005_ContactActivity.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,19,3000012,300006,300007,300009,3000011,3000017,3000018,3000019,3000023,3000025,3000028,3000029
- accept: roles `BS_by_system` → flow 3,19
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,6,7,8,9,10,12,15,13,18,20,24,3000012,300006,300007,300009,3000011,3000017,3000018,3000019,3000023,3000025,3000028,3000029

