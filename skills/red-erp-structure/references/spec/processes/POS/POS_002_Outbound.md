# BP POS_002_Outbound

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/POS_002_Outbound.xml`
- โมดูล: POS

## ขั้นตอน (flow)

```
== POS_002_Outbound [POS]
  [1] สร้างใบส่งสินค้า | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.create
  [2] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new),OB(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList
  [4] แก้ไขใบส่งสินค้า | act=update | src=OB(new) | scr=OB/create | ejb=OutbounddeliveryFacade.update
  [5] ทำใบ Update OB | act=waitstate | src=OB(new1) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] Auto ยืนยันใบส่งสินค้า | act=confirm | src=OB(active) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [7] สร้าง RV | act=waitstate | src=OB(active1) | scr=/ | ejb=WFControllerFacade.waitstate
```

## มุมมองเอกสารใน BP (bpbdview)

`POS_002_Outbound.xml`

```
bpbd-view
  businessprocess name=POS_002_Outbound
```

`POS_002_Outbound_UPDATE.xml`

```
bpbd-view
  businessprocess name=POS_002_Outbound_UPDATE
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `POS_002_Outbound.xml`
- accept: roles `BS_by_system` → flow 6

