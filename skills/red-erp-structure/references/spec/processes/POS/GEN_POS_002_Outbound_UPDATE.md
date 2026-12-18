# BP GEN_POS_002_Outbound_UPDATE

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_POS_002_Outbound_UPDATE.xml`
- โมดูล: POS

## ขั้นตอน (flow)

```
== GEN_POS_002_Outbound_UPDATE [gen]
  [1] สร้างใบส่งสินค้า | act=newFrom | src=OB([INITIAL]),SO(active1)@GEN_SD_001,SO(active2)@GEN_SD_001,SO(active4)@GEN_SD_001,SO(successAR1)@GEN_SD_001,SO(successAR2)@GEN_SD_001 | scr=OB/create | ejb=OutbounddeliveryFacade.create,OutbounddeliveryFacade.update
  [2] ใบส่งสินค้า (Auto ทันที) | act=confirm | src=OB(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,OutbounddeliveryFacade.getWFDIReferenceList
  [4] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new1) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [5] แก้ไขใบส่งสินค้า | act=update | src=OB(new1) | scr=OB/create | ejb=OutbounddeliveryFacade.update
  [6] ยืนยันใบส่งสินค้า | act=confirm | src=OB(new2) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [8] waitstate | act=waitstate | src=OB(wait) | scr=/ | ejb=WFControllerFacade.waitstate
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_POS_002_Outbound_UPDATE.xml`

```
bpbd-view
  businessprocess name=GEN_POS_002_Outbound_UPDATE
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_POS_002_Outbound_UPDATE.xml`
- accept: roles `BS_by_system` → flow 6
- accept: roles `Super_GEN_POS_002_Outbound_UPDATE_A1` → flow 1,300007,300008,300009
- accept: roles `Super_GEN_POS_002_Outbound_UPDATE_A2` → flow 2,300007,300008,300009
- accept: roles `Super_GEN_POS_002_Outbound_UPDATE_A4` → flow 4,300007,300008,300009
- accept: roles `Super_GEN_POS_002_Outbound_UPDATE_A5` → flow 5,300007,300008,300009
- accept: roles `Super_GEN_POS_002_Outbound_UPDATE_A6` → flow 6,300007,300008,300009
- accept: roles `Super_GEN_POS_002_Outbound_UPDATE_A8` → flow 8,300007,300008,300009
- accept: roles `Super_SUPER_FLOW` → flow 8,4,5,6,2,1,300007,300008,300009

