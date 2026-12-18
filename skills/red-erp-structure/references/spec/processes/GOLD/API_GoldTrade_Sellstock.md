# BP API_GoldTrade_Sellstock

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_GoldTrade_Sellstock.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== API_GoldTrade_Sellstock [null]
  [1] สร้างใบ Sellstock | act=newFrom | src=GTS([INITIAL]) | scr=GTS/create | ejb=GgwsellstockFacade.create
  [2] ยืนยันใบ Sellstock (Auto ทันที) | act=confirm | src=GTS(new) | scr=/ | ejb=GgwsellstockFacade.getWFDIReferenceList
  [5] ยืนยันใบ Sellstock | act=confirm | src=GTS(wait) | scr=/ | ejb=GgwsellstockFacade.getWFDIReferenceList
  [7] แก้ใบ Sellstock | act=update | src=GTS(wait) | scr=GTS/create | ejb=GgwsellstockFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`API_GoldTrade_Sellstock.xml`

```
bpbd-view
  businessprocess name=API_GoldTrade_Sellstock
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_GoldTrade_Sellstock.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300004,300006,300008
- accept: roles `BS_by_system` → flow 2

