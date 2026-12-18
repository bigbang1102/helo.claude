# BP GEN_MM_009_PeriodEnd

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_009_PeriodEnd.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_009_PeriodEnd [null]
  [1] สร้างใบปิดสิ้นงวดข้อมูลสินค้า | act=newFrom | src=PED([INITIAL]) | scr=PED/create | ejb=PeriodendFacade.create
  [2] ใบปิดสิ้นงวดข้อมูลสินค้า (Auto ทันที) | act=confirm | src=PED(new) | scr=/ | ejb=PeriodendFacade.getWFDIReferenceList,GltxFacade.create,GltxFacade.update,WFControllerFacade.createDIPI
  [4] ยืนยันใบปิดสิ้นงวดข้อมูลสินค้า | act=confirm | src=PED(wait) | scr=/ | ejb=PeriodendFacade.getWFDIReferenceList,GltxFacade.create,GltxFacade.update,WFControllerFacade.createDIPI
  [5] รอบันทึกรายการบัญชี | act=waitstate | src=PED(success),PED(success) | scr=/ | ejb=WFControllerFacade.waitstate
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_009_PeriodEnd.xml`

```
bpbd-view
  businessprocess name=GEN_MM_009_PeriodEnd
```

## ตัวกรอง worklist

`GEN_MM_009_PeriodEnd.xml`

```
workflow-filter
  business-process name=GEN_MM_009_PeriodEnd
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=PED data-type=red.inf.periodend.periodend.PeriodendModel flow-destination=4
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
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
      flow flow-id=4
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_009_PeriodEnd.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `GEN_MM_009_PeriodEnd_A1` → flow 1
- accept: roles `GEN_MM_009_PeriodEnd_A4` → flow 4
- accept: roles `GEN_MM_009_PeriodEnd_A5` → flow 5
- accept: roles `Super_SUPER_FLOW` → flow 1,4
- accept: roles `BS_by_system` → flow 2

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MM_009_PeriodEnd.xml`
- accept: roles `GEN_MM_009_PeriodEnd_A2_U` → flow 2
- accept: roles `GEN_MM_009_PeriodEnd_A4_U` → flow 4
- accept: roles `Super_SUPER_FLOW` → flow 2,4

