# BP GEN_AS_003_giassets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AS_003_giassets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== GEN_AS_003_giassets [null]
  [1] สร้างใบขายสินทรัพย์ | act=newFrom | src=ASS([INITIAL]) | scr=ASS/create | ejb=GiassetsFacade.create
  [4] ยืนยันใบขายสินทรัพย์ | act=confirm | src=ASS(new) | scr=/ | ejb=GiassetsFacade.getWFDIReferenceList,GiassetsFacade.update,AssetsFacade.update,WFControllerFacade.changeStateWFDIList
  [3] แก้ไขใบขายสินทรัพย์ ระดับที่ 1 | act=update | src=ASS(wait) | scr=ASS/create | ejb=GiassetsFacade.update
  [5] ยืนยันใบขายสินทรัพย์ ระดับที่ 1 | act=confirm | src=ASS(wait) | scr=/ | ejb=GiassetsFacade.getWFDIReferenceList,GiassetsFacade.update,AssetsFacade.update
  [6] แก้ไขใบขายสินทรัพย์ ระดับที่ 2 | act=update | src=ASS(wait1) | scr=ASS/create | ejb=GiassetsFacade.update
  [8] ยืนยันใบขายสินทรัพย์ ระดับที่ 2 | act=confirm | src=ASS(wait1) | scr=/ | ejb=GiassetsFacade.getWFDIReferenceList,GiassetsFacade.update,AssetsFacade.update
  [9] แก้ไขใบขายสินทรัพย์ ระดับที่ 3 | act=update | src=ASS(wait2) | scr=ASS/create | ejb=GiassetsFacade.update
  [11] ยืนยันใบขายสินทรัพย์ ระดับที่ 3 | act=confirm | src=ASS(wait2) | scr=/ | ejb=GiassetsFacade.getWFDIReferenceList,GiassetsFacade.update,AssetsFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_AS_003_giassets.xml`

```
bpbd-view
  businessprocess name=GEN_AS_003_giassets
```

## ตัวกรอง worklist

`GEN_AS_003_giassets.xml`

```
workflow-filter
  business-process name=GEN_AS_003_giassets
    flows
      flow flow-id=1
        filter-attribute doc-id=1001
          filter-attribute-member businessdocument-from=ASS data-type=red.inf.giassets.giassets.GiassetsModel flow-destination=4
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
              attribute description=เลขที่เอกสาร search-field=v1
              attribute description=เลขที่อ้างอิง search-field=v2
              attribute description=ผู้จัดทำ search-field=v3
              attribute description=คู่ค้า search-field=v4
              attribute description=เสนอ search-field=v5
              attribute description=หมายเหตุ search-field=v6
              attribute description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute description=วันที่เสนอ search-field=v11
              attribute description=วันที่เอกสาร search-field=v12
      flow flow-id=4
        filter-attribute doc-id=2004
          filter-attribute-member businessdocument-from=ASS data-type=red.inf.giassets.giassets.GiassetsModel flow-destination=6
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
              attribute data-from=txNo data-type=java.lang.String description=เลขที่เอกสาร search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String description=เลขที่อ้างอิง search-field=v2
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute data-from=vat_businesspartnerName data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute description=เสนอ search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
        filter-attribute doc-id=3004
          filter-attribute-member businessdocument-from=ASS data-type=red.inf.giassets.giassets.GiassetsModel flow-destination=11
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
        filter-attribute doc-id=4004
          filter-attribute-member businessdocument-from=ASS data-type=red.inf.giassets.giassets.GiassetsModel flow-destination=14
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
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_003_giassets.xml`
- accept: roles `BS_by_system` → flow 4
- accept: roles `GEN_AS_003_giassets_A1` → flow 300003,300005,300008,300009,3000012,3000013,3000015,1
- accept: roles `GEN_AS_003_giassets_A11` → flow 300003,300005,300008,300009,3000012,3000013,3000015,11
- accept: roles `GEN_AS_003_giassets_A4` → flow 300003,300005,300008,300009,3000012,3000013,3000015,4
- accept: roles `GEN_AS_003_giassets_A6` → flow 300003,300005,300008,300009,3000012,3000013,3000015,6
- accept: roles `Super_GEN_AS_003_giassets_A3` → flow 300003,300005,300008,300009,3000012,3000013,3000015,3
- accept: roles `Super_GEN_AS_003_giassets_A5` → flow 300003,300005,300008,300009,3000012,3000013,3000015,5
- accept: roles `Super_GEN_AS_003_giassets_A8` → flow 300003,300005,300008,300009,3000012,3000013,3000015,8
- accept: roles `Super_GEN_AS_003_giassets_A9` → flow 300003,300005,300008,300009,3000012,3000013,3000015,9
- accept: roles `Super_SUPER_FLOW` → flow 300003,300005,300008,300009,3000012,3000013,3000015,1,4,3,5,6,8,9,11

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AS_003_giassets.xml`
- accept: roles `GEN_AS_003_giassets_A4_U` → flow 4,300003,300005,300008,300009,3000012,3000013,3000015
- accept: roles `Super_SUPER_FLOW` → flow 4,300003,300005,300008,300009,3000012,3000013,3000015

