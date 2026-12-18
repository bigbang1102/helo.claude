# BP GEN_AS_001

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AS_001.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== GEN_AS_001 [null]
  [1] สร้างใบรับสินทรัพย์ | act=newFrom | src=ASP([INITIAL]) | scr=ASP/create | ejb=GrassetsFacade.create
  [2] ใบรับสินทรัพย์ | act=confirm | src=ASP(new) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
  [3] แก้ไขใบรับสินทรัพย์ ระดับที่1 | act=update | src=ASP(wait),ASP(wait) | scr=ASP/create | ejb=GrassetsFacade.update
  [4] ยืนยันใบรับสินทรัพย์ ระดับที่1 | act=confirm | src=ASP(wait) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
  [7] แก้ไขใบรับสินทรัพย์ ระดับที่2 | act=update | src=ASP(wait1) | scr=ASP/create | ejb=GrassetsFacade.update
  [8] ยืนยันใบรับสินทรัพย์ ระดับที่2 | act=confirm | src=ASP(wait1) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
  [9] แก้ไขใบรับสินทรัพย์ ระดับที่3 | act=update | src=ASP(wait2) | scr=ASP/create | ejb=GrassetsFacade.update
  [10] ยืนยันใบรับสินทรัพย์ ระดับที่3 | act=confirm | src=ASP(wait2) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_AS_001.xml`

```
bpbd-view
  businessprocess name=GEN_AS_001
```

`GEN_AS_001_grassets.xml`

```
bpbd-view
  businessprocess name=GEN_AS_001_grassets
```

## ตัวกรอง worklist

`GEN_AS_001_grassets.xml`

```
workflow-filter
  business-process name=GEN_AS_001_grassets
    flows
      flow flow-id=3,3
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=ASP data-type=red.inf.grassets.grassets.GrassetsModel flow-destination=3,4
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
        filter-attribute doc-id=3002
          filter-attribute-member businessdocument-from=ASP data-type=red.inf.grassets.grassets.GrassetsModel flow-destination=7,8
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
        filter-attribute doc-id=4002
          filter-attribute-member businessdocument-from=ASP data-type=red.inf.grassets.grassets.GrassetsModel flow-destination=9,10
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_001.xml`
- accept: roles `BS_by_system` → flow 2

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AS_001.xml`
- accept: roles `Super_SUPER_FLOW` → flow 1,2,3,4

