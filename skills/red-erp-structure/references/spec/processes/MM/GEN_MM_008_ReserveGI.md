# BP GEN_MM_008_ReserveGI

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_008_ReserveGI.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_008_ReserveGI [null]
  [1] สร้างใบจองเบิกสินค้า | act=newFrom | src=RGI([INITIAL]) | scr=RGI/create | ejb=ReservestockFacade.create
  [2] เบิกสินค้าจากการจอง | act=newFrom | src=RGI(active) | scr=GI/create | ejb=GiFacade.create
  [3] ปิดใบจองเบิกสินค้า | act=confirm | src=RGI(active) | scr=/ | ejb=ReservestockFacade.getWFDIReferenceList
  [4] ปิดใบจองเบิกสินค้าอัตโนมัติ | act=waitstate | src=GI(success) | scr=/ | ejb=WFControllerFacade.waitstate
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_008_ReserveGI.xml`

```
bpbd-view
  businessprocess name=GEN_MM_008_ReserveGI
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_008_ReserveGI.xml`
- accept: roles `GEN_MM_008_ReserveGI_A1` → flow 1
- accept: roles `GEN_MM_008_ReserveGI_A2` → flow 2
- accept: roles `GEN_MM_008_ReserveGI_A3` → flow 3
- accept: roles `GEN_MM_008_ReserveGI_A4` → flow 4
- accept: roles `Super_SUPER_FLOW` → flow 1,2,3

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MM_008_ReserveGI.xml`
- accept: roles `GEN_MM_008_ReserveGI_A1_U` → flow 1
- accept: roles `GEN_MM_008_ReserveGI_A2_U` → flow 2
- accept: roles `GEN_MM_008_ReserveGI_A3_U` → flow 3
- accept: roles `Super_SUPER_FLOW` → flow 1,2,3

