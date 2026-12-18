# BP CLT_016_AR1_PRINT

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_016_AR1_PRINT.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== CLT_016_AR1_PRINT [null]
  [1] newfrom | act=newFrom | src=DC([INITIAL]),AR1(active1)@GEN_FI_005_AR1,AR1(active1P)@GEN_FI_005_AR1,AR1(success)@GEN_FI_005_AR1,AR1(success1)@GEN_FI_005_AR1 | scr=DC/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`CLT_016_AR1_PRINT.xml`

```
bpbd-view
  businessprocess name=CLT_016_AR1_PRINT
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_016_AR1_PRINT.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 300003,2
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 300003,1

