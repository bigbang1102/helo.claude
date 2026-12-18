# BP PDPA_Customer

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/PDPA_Customer.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== PDPA_Customer [null]
  [1] สร้างเอกสาร PDPA ลูกค้า | act=newFrom | src=PDC([INITIAL]) | scr=PDC/create | ejb=PdpacustomerFacade.create
  [2] เอกสาร PDPA ลูกค้า | act=confirm | src=PDC(new) | scr=/ | ejb=PdpacustomerFacade.getWFDIReferenceList,TaxinvoiceinfoFacade.update
  [4] ยืนยันเอกสาร PDPA ลูกค้า | act=confirm | src=PDC(wait) | scr=/ | ejb=PdpacustomerFacade.getWFDIReferenceList,TaxinvoiceinfoFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`PDPA_Customer.xml`

```
bpbd-view
  businessprocess name=PDPA_Customer
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `PDPA_Customer.xml`
- accept: roles `BS_by_system` → flow 2

