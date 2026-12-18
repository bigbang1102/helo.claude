# BP CLT_018_AR3_PRINT

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_018_AR3_PRINT.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== CLT_018_AR3_PRINT [null]
  [1] newfrom | act=newFrom | src=DC([INITIAL]),AR3(active)@GEN_FI_005_AR3,AR3(activeP)@GEN_FI_005_AR3,AR3(success)@GEN_FI_005_AR3,AR3(success3)@GEN_FI_005_AR3 | scr=DC/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_018_AR3_PRINT.xml`
- accept: roles `AUTOACTION__member` → flow 300003
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300003
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,300003

