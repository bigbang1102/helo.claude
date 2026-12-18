# BP CLT_023_PV_PRINT

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_023_PV_PRINT.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== CLT_023_PV_PRINT [null]
  [1] newfrom | act=newFrom | src=DC([INITIAL]),PV(active)@GEN_FI_002_PV,PV(active1)@GEN_FI_002_PV,PV(success)@GEN_FI_002_PV,PV(active2)@GEN_FI_002_PV | scr=DC/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_023_PV_PRINT.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 300003,2
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 300003,1

