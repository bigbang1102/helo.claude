# BP CRM_LoanAgreement

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CRM_LoanAgreement.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== CRM_LoanAgreement [null]
  [1] สร้างสัญญาเงินกู้ | act=newFrom | src=LA([INITIAL]),CS(active)@CRM_LOAN2,CS(wait)@CRM_LOAN2 | scr=LA/create | ejb=WFControllerFacade.changeStateWFDIList,LoanagreementFacade.create
```

## มุมมองเอกสารใน BP (bpbdview)

`CRM_LoanAgreement.xml`

```
bpbd-view
  businessprocess name=CRM_LoanAgreement
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CRM_LoanAgreement.xml`
- accept: roles `admin` → flow 1
- accept: roles `BD_BD_Staff` → flow 1
- accept: roles `CRM_crmuser` → flow 1
- accept: roles `Super_SUPER_FLOW` → flow 1,300002

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `CRM_LoanAgreement.xml`
- accept: roles `admin` → flow 1
- accept: roles `CRM_crmuser` → flow 1

