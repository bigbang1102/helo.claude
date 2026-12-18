# BP CLT_013_STX_PRINT

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_013_STX_PRINT.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== CLT_013_STX_PRINT [null]
  [1] newfrom | act=newFrom | src=DC([INITIAL]),STX(wait1)@GEN_FI_008_Sales_TaxInvoice,STX(wait2)@GEN_FI_008_Sales_TaxInvoice,STX(active)@GEN_FI_008_Sales_TaxInvoice,STX(activeS)@GEN_FI_008_Sales_TaxInvoice,STX(success)@GEN_FI_008_Sales_TaxInvoice | scr=DC/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`CLT_013_STX_PRINT.xml`

```
bpbd-view
  businessprocess name=CLT_013_STX_PRINT
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_013_STX_PRINT.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300003
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_CLT_013_STX_PRINT_A1` → flow 1,300003
- accept: roles `Super_CLT_013_STX_PRINT_A2` → flow 2,300003
- accept: roles `Super_GEN_CR_013_STX_PRINT_A1` → flow 1,300003
- accept: roles `Super_GEN_CR_013_STX_PRINT_A2` → flow 2,300003
- accept: roles `Super_SUPER_FLOW` → flow 1,2,300003

