# BP CLT_022_RV_PRINT

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_022_RV_PRINT.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== CLT_022_RV_PRINT [null]
  [1] newfrom | act=newFrom | src=DC([INITIAL]),RV(active)@GEN_FI_006_RV,RV(active1)@GEN_FI_006_RV,RV(new)@GEN_FI_006_RV,RV(new1)@GEN_FI_006_RV,RV(success)@GEN_FI_006_RV | scr=DC/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_022_RV_PRINT.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300003
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,300003

