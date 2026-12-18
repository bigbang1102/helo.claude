# BP GEN_POS_007_POSIB5

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_POS_007_POSIB5.xml`
- โมดูล: POS

## ขั้นตอน (flow)

```
== GEN_POS_007_POSIB5 [null]
  [1] CreatePOSIB | act=newFrom | src=POSIB([INITIAL]) | scr=POSIB5/create | ejb=PosinbounddeliveryFacade.create
  [8] waitstate | act=waitstate | src=POSIB5(wait) | scr=/ | ejb=WFControllerFacade.waitstate
  [3] confirm | act=confirm | src=POSIB5(wait) | scr=/ | ejb=PosinbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
  [9] confirm | act=confirm | src=POSIB5(wait) | scr=/ | ejb=PosinbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
  [5] update | act=update | src=POSIB5(new) | scr=POSIB5/create | ejb=PosinbounddeliveryFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_POS_007_POSIB5.xml`

```
bpbd-view
  businessprocess name=GEN_POS_007_POSIB5
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_POS_007_POSIB5.xml`
- accept: roles `Super_GEN_POS_007_POSIB5_A1` → flow 300003,300006,300007,300009,3000010,1
- accept: roles `Super_GEN_POS_007_POSIB5_A3` → flow 300003,300006,300007,300009,3000010,3
- accept: roles `Super_GEN_POS_007_POSIB5_A5` → flow 300003,300006,300007,300009,3000010,5
- accept: roles `Super_GEN_POS_007_POSIB5_A8` → flow 300003,300006,300007,300009,3000010,8
- accept: roles `Super_GEN_POS_007_POSIB5_A9` → flow 300003,300006,300007,300009,3000010,9
- accept: roles `Super_SUPER_FLOW` → flow 300003,300006,300007,300009,3000010,1,8,3,9,5

