# BP CLT_015_STX_PRINT_2

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_015_STX_PRINT_2.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== CLT_015_STX_PRINT_2 [null]
  [1] newfrom | act=newFrom | src=DC([INITIAL]) | scr=DC/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`CLT_015_STX_PRINT_2.xml`

```
bpbd-view
  businessprocess name=CLT_015_STX_PRINT_2
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_015_STX_PRINT_2.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300003
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_CLT_015_STX_PRINT_2_A1` → flow 300003,1
- accept: roles `Super_CLT_015_STX_PRINT_2_A2` → flow 300003,2
- accept: roles `Super_GEN_CR_015_STX_PRINT_2_A1` → flow 1,300003
- accept: roles `Super_GEN_CR_015_STX_PRINT_2_A2` → flow 2,300003
- accept: roles `Super_SUPER_FLOW` → flow 1,2,300003

