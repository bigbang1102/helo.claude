# BP CRM_FormIntent

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CRM_FormIntent.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== CRM_FormIntent [null]
  [1] สร้างใบเจตจำนงค์ | act=newFrom | src=CJ([INITIAL]),CS(active)@CRM_LOAN2,CS(wait)@CRM_LOAN2 | scr=CJ/create | ejb=WFControllerFacade.changeStateWFDIList,FormintentFacade.create
```

## มุมมองเอกสารใน BP (bpbdview)

`CRM_FormIntent.xml`

```
bpbd-view
  businessprocess name=CRM_FormIntent
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CRM_FormIntent.xml`
- accept: roles `admin` → flow 1
- accept: roles `BD_BD_Staff` → flow 1
- accept: roles `CRM_crmuser` → flow 1
- accept: roles `Super_SUPER_FLOW` → flow 1,300002

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `CRM_FormIntent.xml`
- accept: roles `admin` → flow 1
- accept: roles `CRM_crmuser` → flow 1

