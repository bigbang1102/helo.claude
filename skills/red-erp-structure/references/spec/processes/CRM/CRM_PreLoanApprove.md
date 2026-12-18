# BP CRM_PreLoanApprove

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CRM_PreLoanApprove.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== CRM_PreLoanApprove [CRM]
  [1] สร้างใบอนุมัติวงเงินเบื้องต้น | act=newFrom | src=CP([INITIAL]),CS(active)@CRM_LOAN2,CS(wait)@CRM_LOAN2 | scr=CP/create | ejb=WFControllerFacade.changeStateWFDIList,PreloanapproveFacade.create
```

## มุมมองเอกสารใน BP (bpbdview)

`CRM_PreLoanApprove.xml`

```
bpbd-view
  businessprocess name=CRM_PreLoanApprove
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CRM_PreLoanApprove.xml`
- accept: roles `admin` → flow 1
- accept: roles `CRM_crmuser` → flow 1
- accept: roles `Super_SUPER_FLOW` → flow 1,300002

