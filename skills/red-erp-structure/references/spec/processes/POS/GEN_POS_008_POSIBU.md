# BP GEN_POS_008_POSIBU

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_POS_008_POSIBU.xml`
- โมดูล: POS

## ขั้นตอน (flow)

```
== GEN_POS_008_POSIBU [null]
  [1] CreatePOSIBU | act=newFrom | src=POSIB([INITIAL]) | scr=POSIBU/create | ejb=PosinbounddeliveryupdateFacade.create
  [8] confirm | act=confirm | src=POSIBU(wait) | scr=/ | ejb=PosinbounddeliveryupdateFacade.getWFDIReferenceList
  [3] Send | act=confirm | src=POSIBU(wait) | scr=/ | ejb=PosinbounddeliveryupdateFacade.getWFDIReferenceList
  [9] VoidPOSIB | act=confirm | src=POSIBU(wait) | scr=/ | ejb=PosinbounddeliveryupdateFacade.getWFDIReferenceList
  [5] EditPOSIB | act=update | src=POSIBU(new) | scr=POSIBU/create | ejb=PosinbounddeliveryupdateFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_POS_008_POSIBU.xml`

```
bpbd-view
  businessprocess name=GEN_POS_008_POSIBU
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_POS_008_POSIBU.xml`
- accept: roles `Super_GEN_POS_008_POSIBU_A1` → flow 300003,300006,300007,300009,3000010,1
- accept: roles `Super_GEN_POS_008_POSIBU_A3` → flow 300003,300006,300007,300009,3000010,3
- accept: roles `Super_GEN_POS_008_POSIBU_A5` → flow 300003,300006,300007,300009,3000010,5
- accept: roles `Super_GEN_POS_008_POSIBU_A8` → flow 300003,300006,300007,300009,3000010,8
- accept: roles `Super_GEN_POS_008_POSIBU_A9` → flow 300003,300006,300007,300009,3000010,9
- accept: roles `Super_SUPER_FLOW` → flow 300003,300006,300007,300009,3000010,1,8,3,9,5

