# BP GEN_POS_005_POSIV

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_POS_005_POSIV.xml`
- โมดูล: POS

## ขั้นตอน (flow)

```
== GEN_POS_005_POSIV [POS]
  [1] สร้างใบกำกับภาษีPOS | act=newFrom | src=POSIV([INITIAL]) | scr=POSIV/create | ejb=PossalestaxinvoiceFacade.create
  [2] AutoConfirmPOSIV | act=confirm | src=POSIV(new) | scr=/ | ejb=PossalestaxinvoiceFacade.getWFDIReferenceList,PosoutbounddeliveryFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_POS_005_POSIV.xml`

```
bpbd-view
  businessprocess name=GEN_POS_005_POSIV
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_POS_005_POSIV.xml`
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_GEN_POS_005_POSIV_A1` → flow 300003,1
- accept: roles `Super_GEN_POS_005_POSIV_A2` → flow 300003,2
- accept: roles `Super_SUPER_FLOW` → flow 300003,1,2

