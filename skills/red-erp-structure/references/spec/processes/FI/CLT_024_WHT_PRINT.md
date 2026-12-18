# BP CLT_024_WHT_PRINT

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_024_WHT_PRINT.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== CLT_024_WHT_PRINT [null]
  [1] newfrom | act=newFrom | src=DC([INITIAL]),WHT(active)@GEN_FI_015_Taxtx,WHT(active1P)@GEN_FI_015_Taxtx,WHT(activeP)@GEN_FI_015_Taxtx,WHT(activeT)@GEN_FI_015_Taxtx,WHT(success)@GEN_FI_015_Taxtx,WHT(activeT)@GEN_FI_015_Taxtx,WHT(new)@GEN_FI_015_Taxtx | scr=DC/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_024_WHT_PRINT.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300003
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,300003

