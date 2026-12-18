# BP GEN_MM_014_CountStock

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_014_CountStock.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_014_CountStock [null]
  [1] สร้างใบนับสต๊อก | act=newFrom | src=CST([INITIAL]) | scr=CST/create | ejb=CountstockdataFacade.create
  [2] ตรวจสอบเงื่อนไขยืนยัน | act=confirm | src=CST(new) | scr=/ | ejb=CountstockdataFacade.getWFDIReferenceList
  [4] ยืนยันใบนับสต๊อก | act=confirm | src=CST(wait) | scr=/ | ejb=CountstockdataFacade.getWFDIReferenceList
  [5] ยืนยันเริ่มนับสต๊อก | act=confirm | src=CST(active),CST(active) | scr=/ | ejb=CountstockdataFacade.getWFDIReferenceList
  [6] แก้ไขใบนับสต๊อก | act=update | src=CST(wait) | scr=CST/create | ejb=CountstockdataFacade.update
  [7] แก้ไขยอดนับสต๊อก | act=update | src=CST(active1) | scr=CST/create | ejb=CountstockdataFacade.update
  [8] ยืนยันนับสต๊อกเสร็จ | act=confirm | src=CST(active1) | scr=/ | ejb=CountstockdataFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_014_CountStock.xml`

```
bpbd-view
  businessprocess name=GEN_MM_014_CountStock
```

## ตัวกรอง worklist

`GEN_MM_014_CountStock.xml`

```
workflow-filter
  business-process name=GEN_MM_014_CountStock
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=CST data-type=red.inf.countstockdata.countstockdata.CountstockdataModel flow-destination=4,6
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
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=CST data-type=red.inf.countstockdata.countstockdata.CountstockdataModel flow-destination=5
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
      flow flow-id=5,5
        filter-attribute doc-id=1005
          filter-attribute-member businessdocument-from=CST data-type=red.inf.countstockdata.countstockdata.CountstockdataModel flow-destination=7,8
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
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_014_CountStock.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300006,300008,3000010,3000011
- accept: roles `Super_GEN_MM_014_CountStock_A1` → flow 300006,300008,3000010,3000011,1
- accept: roles `Super_GEN_MM_014_CountStock_A4` → flow 300006,300008,3000010,3000011,4
- accept: roles `Super_GEN_MM_014_CountStock_A5` → flow 300006,300008,3000010,3000011,5
- accept: roles `Super_GEN_MM_014_CountStock_A6` → flow 300006,300008,3000010,3000011,6
- accept: roles `Super_GEN_MM_014_CountStock_A7` → flow 300006,300008,3000010,3000011,7
- accept: roles `Super_GEN_MM_014_CountStock_A8` → flow 300006,300008,3000010,3000011,8
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,6,8,7

