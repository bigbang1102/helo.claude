# BP GEN_AC_004

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AC_004.xml`
- โมดูล: AC

## ขั้นตอน (flow)

```
== GEN_AC_004 [General]
  [1] สร้างใบนำส่งภาษีเงินได้หัก ณ. ที่จ่าย | act=newFrom | src=WF([INITIAL]) | scr=WF/create | ejb=WitholdingtaxformFacade.create
  [4] แก้ไขใบนำส่งภาษีเงินได้หัก ณ. ที่จ่าย | act=update | src=WF(new) | scr=WF/create | ejb=WitholdingtaxformFacade.update
  [3] ยืนยันใบนำส่งภาษีเงินได้หัก ณ. ที่จ่าย | act=confirm | src=WF(new) | scr=/ | ejb=WitholdingtaxformFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_AC_004.xml`

```
bpbd-view
  businessprocess name=GEN_AC_004
```

`GEN_AC_004_WitholdingTaxForm.xml`

```
bpbd-view
  businessprocess name=GEN_AC_004_WitholdingTaxForm
```

## ตัวกรอง worklist

`GEN_AC_004_WitholdingTaxForm.xml`

```
workflow-filter
  business-process name=GEN_AC_004_WitholdingTaxForm
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=WF data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformModel flow-destination=6,7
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
              attribute search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=vat_month data-type=java.lang.Integer search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AC_004.xml`
- accept: roles `GEN_AC_004_WitholdingTaxForm_A1` → flow 1,300002,300005,300006
- accept: roles `GEN_AC_004_WitholdingTaxForm_A6` → flow 3,300002,300005,300006
- accept: roles `GEN_AC_004_WitholdingTaxForm_A7` → flow 4,300002,300005,300006
- accept: roles `Super_GEN_AC_004_A1` → flow 300002,300005,300006,1
- accept: roles `Super_GEN_AC_004_A3` → flow 300002,300005,300006,3
- accept: roles `Super_GEN_AC_004_A4` → flow 300002,300005,300006,4
- accept: roles `Super_SUPER_FLOW` → flow 1,4,3,300002,300005,300006

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AC_004.xml`
- accept: roles `Super_GEN_AC_004_A1_U` → flow 300002,300005,300006,1
- accept: roles `Super_GEN_AC_004_A3_U` → flow 300002,300005,300006,3
- accept: roles `Super_GEN_AC_004_A4_U` → flow 300002,300005,300006,4
- accept: roles `Super_SUPER_FLOW` → flow 300002,300005,300006,1,4,3

