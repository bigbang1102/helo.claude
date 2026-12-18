# BP PM_Repair_ASSET

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/PM_Repair_ASSET.xml`
- โมดูล: PROJECT

## ขั้นตอน (flow)

```
== PM_Repair_ASSET [PM]
  [1] สร้างใบแจ้งซ่อมสินทรัพย์ | act=newFrom | src=WOA([INITIAL]) | scr=WOA/create | ejb=WorkorderFacade.create,JobticketFacade.create,WFControllerFacade.changeStateWFDIList
  [2] นัดหมายซ่อมสินทรัพย์ | act=newFrom | src=WOA(new) | scr=JTA/create | ejb=JobticketFacade.create,WFControllerFacade.changeStateWFDIList
  [4] ดำเนินการซ่อมสินทรัพย์ | act=update | src=JTA(new),JTA(wait) | scr=JTA/create | ejb=JobticketFacade.update,WFControllerFacade.changeStateWFDIList
  [5] ปิดงานซ่อมสินทรัพย์ | act=update | src=JTA(active) | scr=JTA/create | ejb=JobticketFacade.update,WFControllerFacade.changeStateWFDIList
```

## มุมมองเอกสารใน BP (bpbdview)

`PM_Repair_ASSET_TMP.xml`

```
bpbd-view
  businessprocess name=PM_Repair_ASSET_TMP
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `PM_Repair_ASSET.xml`
- accept: roles `admin` → flow 1,2,4,5
- accept: roles `IT_IT_Demo` → flow 1,2,4,5
- accept: roles `IT_IT_Demo1` → flow 1,2,4,5
- accept: roles `IT_IT_Manager` → flow 1,2,4,5

