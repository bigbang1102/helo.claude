# BP CRM_FormLoan

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CRM_FormLoan.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== CRM_FormLoan [null]
  [1] สร้างใบขอใช้บริการนิติกรรมและสินเชื่อ | act=newFrom | src=CA([INITIAL]),CS(active)@CRM_LOAN2,CS(wait)@CRM_LOAN2 | scr=CA/create | ejb=WFControllerFacade.changeStateWFDIList,FormloanFacade.create
```

## มุมมองเอกสารใน BP (bpbdview)

`CRM_FormLoan.xml`

```
bpbd-view
  businessprocess name=CRM_FormLoan
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CRM_FormLoan.xml`
- accept: roles `admin` → flow 1
- accept: roles `BD_BD_Staff` → flow 1
- accept: roles `CRM_crmuser` → flow 1
- accept: roles `Super_SUPER_FLOW` → flow 1,300002

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `CRM_FormLoan.xml`
- accept: roles `admin` → flow 1
- accept: roles `CRM_crmuser` → flow 1

