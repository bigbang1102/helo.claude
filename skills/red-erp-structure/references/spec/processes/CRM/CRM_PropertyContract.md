# BP CRM_PropertyContract

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CRM_PropertyContract.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== CRM_PropertyContract [CRM]
  [1] สร้างสัญญาโครงการอสังหาริมทรัพย์ | act=newFrom | src=PC([INITIAL]),CS(active)@CRM_LOAN2,CS(wait)@CRM_LOAN2 | scr=PC/create | ejb=WFControllerFacade.changeStateWFDIList,PropertycontractFacade.create
```

## มุมมองเอกสารใน BP (bpbdview)

`CRM_PropertyContract.xml`

```
bpbd-view
  businessprocess name=CRM_PropertyContract
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CRM_PropertyContract.xml`
- accept: roles `admin` → flow 1
- accept: roles `CRM_crmuser` → flow 1
- accept: roles `Super_SUPER_FLOW` → flow 1,300002

