# BP CRM_ServiceContract

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CRM_ServiceContract.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== CRM_ServiceContract [null]
  [1] สร้าง ServiceContract | act=newFrom | src=SC([INITIAL]),CS(active)@CRM_LOAN2,CS(wait)@CRM_LOAN2 | scr=SC/create | ejb=WFControllerFacade.changeStateWFDIList,ServicecontractFacade.create
  [3] แก้ไข ServiceContract | act=update | src=SC(wait),SC(wait1) | scr=SC/create | ejb=WFControllerFacade.changeStateWFDIList,ServicecontractFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`CRM_ServiceContract.xml`

```
bpbd-view
  businessprocess name=CRM_ServiceContract
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CRM_ServiceContract.xml`
- accept: roles `admin` → flow 1,3
- accept: roles `BD_BD_Staff` → flow 1,3
- accept: roles `CRM_crmuser` → flow 1,3
- accept: roles `Super_SUPER_FLOW` → flow 1,3,300003,300004,300005

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `CRM_ServiceContract.xml`
- accept: roles `admin` → flow 1
- accept: roles `CRM_crmuser` → flow 1

