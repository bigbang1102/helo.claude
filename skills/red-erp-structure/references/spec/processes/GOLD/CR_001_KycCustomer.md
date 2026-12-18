# BP CR_001_KycCustomer

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CR_001_KycCustomer.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== CR_001_KycCustomer [null]
  [1] สร้างเอกสาร KYC ลูกค้า | act=newFrom | src=KC([INITIAL]) | scr=KC/create | ejb=KyccustomerFacade.create
  [3] เอกสาร KYC ลูกค้า | act=confirm | src=KC(new) | scr=/ | ejb=KyccustomerFacade.getWFDIReferenceList,TaxinvoiceinfoFacade.update
  [4] ยืนยันเอกสาร KYC ลูกค้า | act=confirm | src=KC(wait) | scr=/ | ejb=KyccustomerFacade.getWFDIReferenceList,TaxinvoiceinfoFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`CR_001_KycCustomer.xml`

```
bpbd-view
  businessprocess name=CR_001_KycCustomer
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CR_001_KycCustomer.xml`
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_SUPER_FLOW` → flow 300004,300005,1,4

