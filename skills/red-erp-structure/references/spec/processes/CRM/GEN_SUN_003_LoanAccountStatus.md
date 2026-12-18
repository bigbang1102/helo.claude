# BP GEN_SUN_003_LoanAccountStatus

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_SUN_003_LoanAccountStatus.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== GEN_SUN_003_LoanAccountStatus [null]
  [1] สร้างเอกสารสถานะบัญชีเงินกู้ | act=newFrom | src=LAS([INITIAL]) | scr=LAS/create | ejb=LoanaccountstatusFacade.create
  [3] ยืนยันเอกสารสถานะบัญชีเงินกู้ | act=confirm | src=LAS(new) | scr=/ | ejb=LoanaccountstatusFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_SUN_003_LoanAccountStatus.xml`

```
bpbd-view
  businessprocess name=GEN_SUN_003_LoanAccountStatus
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SUN_003_LoanAccountStatus.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 300003,3
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_SUPER_FLOW` → flow 300003,1

