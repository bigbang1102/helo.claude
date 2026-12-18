# BP CLT_007_IB_TO_PRC

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_007_IB_TO_PRC.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== CLT_007_IB_TO_PRC [null]
  [1] newfrom | act=newFrom | src=DC([INITIAL]),IB(active1)@GEN_PC_005 | scr=DC/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`CLT_007_IB_TO_PRC.xml`

```
bpbd-view
  businessprocess name=CLT_007_IB_TO_PRC
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_007_IB_TO_PRC.xml`
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_CLT_007_IB_TO_PRC_A1` → flow 300003,1
- accept: roles `Super_CLT_007_IB_TO_PRC_A2` → flow 300003,2
- accept: roles `Super_SUPER_FLOW` → flow 300003,1,2

