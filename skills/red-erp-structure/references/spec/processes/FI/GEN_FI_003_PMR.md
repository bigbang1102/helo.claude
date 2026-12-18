# BP GEN_FI_003_PMR

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_003_PMR.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_003_PMR [General]
  [1] สร้างใบรับวางบิล | act=newFrom | src=PMR([INITIAL]),PTX(active)@GEN_FI_004_Purchase_TaxInvoice,PTX(activeS)@GEN_FI_004_Purchase_TaxInvoice,PTX(activeTS)@GEN_FI_004_Purchase_TaxInvoice,PTX(activeT)@GEN_FI_004_Purchase_TaxInvoice | scr=PMR/create | ejb=PmrFacade.create
  [2] ยืนยันใบรับวางบิล | act=confirm | src=PMR(new) | scr=/ | ejb=PmrFacade.getWFDIReferenceList
  [4] ยืนยันใบรับวางบิล | act=confirm | src=PMR(wait) | scr=/ | ejb=PmrFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_003_PMR.xml`

```
bpbd-view
  businessprocess name=GEN_FI_003_PMR
```

## ตัวกรอง worklist

`GEN_FI_003_PMR.xml`

```
workflow-filter
  business-process name=GEN_FI_003_PMR
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=PMR data-type=red.inf.pmr.pmr.PmrModel flow-destination=4
            attributes data-level=bp
              attribute search-field=v1
              attribute search-field=v2
              attribute search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute search-field=v11
              attribute search-field=v12
            attributes data-level=flow
              attribute data-from=txNo data-type=java.lang.String search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String search-field=v2
              attribute data-from=createbyName data-type=java.lang.String search-field=v3
              attribute data-from=vat_businesspartnerName data-type=java.lang.String search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_003_PMR.xml`
- accept: roles `GEN_FI_003_PMR_A1` → flow 1,300004,300005
- accept: roles `GEN_FI_003_PMR_A2` → flow 2,300004,300005
- accept: roles `GEN_FI_003_PMR_A4` → flow 4,300004,300005
- accept: roles `Super_SUPER_FLOW` → flow 1,2,4

