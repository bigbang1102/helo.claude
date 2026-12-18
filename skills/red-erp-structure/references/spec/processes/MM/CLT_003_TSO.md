# BP CLT_003_TSO

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_003_TSO.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== CLT_003_TSO [null]
  [1] newfrom | act=newFrom | src=DC([INITIAL]),TSO(wait)@GEN_MM_006_TransferStock | scr=DC/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`CLT_003_TSO.xml`

```
bpbd-view
  businessprocess name=CLT_003_TSO
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_003_TSO.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300003
- accept: roles `Super_CLT_003_TSO_A1` → flow 300003,1
- accept: roles `Super_CLT_003_TSO_A2` → flow 300003,2
- accept: roles `Super_GEN_CR_003_TSO_A1` → flow 1,300003
- accept: roles `Super_GEN_CR_003_TSO_A2` → flow 2,300003
- accept: roles `Super_SUPER_FLOW` → flow 1,2,300003

