# BP CLT_017_AR2_PRINT

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_017_AR2_PRINT.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== CLT_017_AR2_PRINT [null]
  [1] newfrom | act=newFrom | src=DC([INITIAL]),AR2(active)@GEN_FI_005_AR2,AR2(activeP)@GEN_FI_005_AR2,AR2(success)@GEN_FI_005_AR2,AR2(success3)@GEN_FI_005_AR2 | scr=DC/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_017_AR2_PRINT.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 300003,2
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 300003,1

