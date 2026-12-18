# BP CLT_006_AR_TO_STX

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_006_AR_TO_STX.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== CLT_006_AR_TO_STX [null]
  [1] newfrom | act=newFrom | src=DC([INITIAL]),AR4(active)@GEN_FI_005_AR4,AR5(active1)@GEN_FI_005_AR5 | scr=DC/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`CLT_006_AR_TO_STX.xml`

```
bpbd-view
  businessprocess name=CLT_006_AR_TO_STX
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_006_AR_TO_STX.xml`
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_CLT_006_AR_TO_STX_A1` → flow 300003,1
- accept: roles `Super_CLT_006_AR_TO_STX_A2` → flow 300003,2
- accept: roles `Super_SUPER_FLOW` → flow 300003,1,2

