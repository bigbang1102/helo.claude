# BP PM_Repair_ASSET_TMP

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/PM_Repair_ASSET_TMP.xml`
- โมดูล: PROJECT

## ขั้นตอน (flow)

```
== PM_Repair_ASSET_TMP [PM]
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `PM_Repair_ASSET_TMP.xml`
- accept: roles `POS_pos_purchase_approve_po` → flow 1,2,4,5
- accept: roles `POS_pos_purchase_confirm_approve_pr` → flow 2
- accept: roles `POS_pos_purchase_confirm_ibgr` → flow 4
- accept: roles `POS_pos_purchase_confirm_po` → flow 5
- accept: roles `POS_pos_purchase_confirm_pr` → flow 4
- accept: roles `POS_pos_purchase_create_ibgr` → flow 5

