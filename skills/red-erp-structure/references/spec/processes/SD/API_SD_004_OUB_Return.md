# BP API_SD_004_OUB_Return

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_SD_004_OUB_Return.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== API_SD_004_OUB_Return [BTNC]
  [1] สร้างใบรับคืนสินค้าAPI | act=newFrom | src=OB5([INITIAL]) | scr=OB5/create | ejb=OutbounddeliveryFacade.create
  [2] ใบรับคืนสินค้าAPI(autoทันที) | act=confirm | src=OB5(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.createPIImportDI
  [4] ยืนยันใบรับคืนสินค้า | act=confirm | src=OB5(wait) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.createPIImportDI
  [5] แก้ไขใบรับคืนสินค้า | act=update | src=OB5(wait) | scr=OB5/create | ejb=OutbounddeliveryFacade.update
  [6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=waitstate | src=OB5(active) | scr=/ | ejb=WFControllerFacade.waitstate
```

## มุมมองเอกสารใน BP (bpbdview)

`API_SD_004_OUB_Return.xml`

```
bpbd-view
  businessprocess name=API_SD_004_OUB_Return
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_SD_004_OUB_Return.xml`
- accept: roles `AUTOACTION_Auto_API_BTNC` → flow 1,4,5,300005,300007,300008
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300005,300007,300008
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_API_SD_004_OUB_Return_A1` → flow 300005,300007,300008,1
- accept: roles `Super_API_SD_004_OUB_Return_A2` → flow 300005,300007,300008,2
- accept: roles `Super_API_SD_004_OUB_Return_A4` → flow 300005,300007,300008,4
- accept: roles `Super_API_SD_004_OUB_Return_A5` → flow 300005,300007,300008,5
- accept: roles `Super_API_SD_004_OUB_Return_A6` → flow 300005,300007,300008,6
- accept: roles `Super_SUPER_FLOW` → flow 300005,300007,300008,6,4,5,2,1

