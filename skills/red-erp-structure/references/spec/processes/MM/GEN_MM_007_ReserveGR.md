# BP GEN_MM_007_ReserveGR

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_007_ReserveGR.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_007_ReserveGR [null]
  [1] สร้างใบจองรับสินค้า | act=newFrom | src=RGR([INITIAL]) | scr=RGR/create | ejb=ReservestockFacade.create
  [2] รับสินค้าจากการจอง | act=newFrom | src=RGR(new) | scr=GR/create | ejb=GrFacade.create
  [3] ปิดใบจองรับสินค้า | act=confirm | src=RGR(new) | scr=/ | ejb=ReservestockFacade.getWFDIReferenceList
  [4] ปิดใบจองรับสินค้าอัตโนมัติ | act=waitstate | src=GR(success) | scr=/ | ejb=WFControllerFacade.waitstate
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_007_ReserveGR.xml`

```
bpbd-view
  businessprocess name=GEN_MM_007_ReserveGR
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_007_ReserveGR.xml`
- accept: roles `GEN_MM_007_ReserveGR_A1` → flow 1
- accept: roles `GEN_MM_007_ReserveGR_A2` → flow 2
- accept: roles `GEN_MM_007_ReserveGR_A3` → flow 3
- accept: roles `GEN_MM_007_ReserveGR_A4` → flow 4
- accept: roles `Super_SUPER_FLOW` → flow 1,2,3

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MM_007_ReserveGR.xml`
- accept: roles `GEN_MM_007_ReserveGR_A1_U` → flow 1
- accept: roles `GEN_MM_007_ReserveGR_A2_U` → flow 2
- accept: roles `GEN_MM_007_ReserveGR_A3_U` → flow 3
- accept: roles `Super_SUPER_FLOW` → flow 1,2,3

