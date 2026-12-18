# BP GEN_AS_010_adjustassets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AS_010_adjustassets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== GEN_AS_010_adjustassets [null]
  [1] สร้างใบ Adjust Asset | act=newFrom | src=ASJ([INITIAL]) | scr=ASJ/create | ejb=AdjustassetsFacade.create
  [3] ยืนยันใบ Adjust Asset | act=confirm | src=ASJ(new) | scr=/ | ejb=AdjustassetsFacade.getWFDIReferenceList
  [4] ยืนยันใบ Adjust Asset ระดับที่1 | act=confirm | src=ASJ(wait) | scr=/ | ejb=AdjustassetsFacade.getWFDIReferenceList
  [5] ยืนยันใบ Adjust Asset ระดับที่2 | act=confirm | src=ASJ(wait1) | scr=/ | ejb=AdjustassetsFacade.getWFDIReferenceList
  [6] ยืนยันใบ Adjust Asset ระดับที่3 | act=confirm | src=ASJ(wait2) | scr=/ | ejb=AdjustassetsFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_67_Update_Assets_Adjust

```
action-handler-ejbs name=FT_67_Update_Assets_Adjust
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("AssetItem"),"assetsCode:code:key","!$ITEM.{\"assetsCode\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("AS_P_003_Update_Assets_Adjust","AssetsFacade",LIST(::RED:DATAFROM::.getProperty("AssetItem"),"assetsCode:code:key","!$ITEM.{\"assetsCode\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("AssetItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=AssetsFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=adjustAssets
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=adjustAssets condition=[RT]returnactionmain[ERT].getProperty("AssetItem").size()>0 facade=AssetsFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("AssetItem"),"assetsCode:code:key","!$ITEM.{\"assetsCode\"}.equals(\"\")")$*$model#model#setpredefinemodel#AS_P_003_Update_Assets_Adjust[RT]returnactionmain[ERT]
```

- mapping [AS_P_003_Update_Assets_Adjust](../../mappings/AS_P_003_Update_Assets_Adjust.md) - จาก `-` → `Assets`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_AS_010_adjustassets.xml`

```
bpbd-view
  businessprocess name=GEN_AS_010_adjustassets
```

## ตัวกรอง worklist

`GEN_AS_010_adjustassets.xml`

```
workflow-filter
  business-process name=GEN_AS_010_adjustassets
    flows
      flow flow-id=3
        filter-attribute doc-id=2003
          filter-attribute-member businessdocument-from=ASJ data-type=red.inf.adjustassets.adjustassets.AdjustassetsModel flow-destination=4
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
              attribute data-from=price_assets data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
        filter-attribute doc-id=3003
          filter-attribute-member businessdocument-from=ASJ data-type=red.inf.adjustassets.adjustassets.AdjustassetsModel flow-destination=5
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
              attribute data-from=price_assets data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
        filter-attribute doc-id=4003
          filter-attribute-member businessdocument-from=ASJ data-type=red.inf.adjustassets.adjustassets.AdjustassetsModel flow-destination=6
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
              attribute data-from=price_assets data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_010_adjustassets.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3
- accept: roles `BS_by_system` → flow 3
- accept: roles `GEN_AS_010_A1` → flow 1
- accept: roles `GEN_AS_010_A4` → flow 4
- accept: roles `GEN_AS_010_A5` → flow 5
- accept: roles `GEN_AS_010_A6` → flow 6
- accept: roles `Super_GEN_AS_010_adjustassets_A1` → flow 300003,300007,300008,300009,1
- accept: roles `Super_GEN_AS_010_adjustassets_A3` → flow 300003,300007,300008,300009,3
- accept: roles `Super_GEN_AS_010_adjustassets_A4` → flow 300003,300007,300008,300009,4
- accept: roles `Super_GEN_AS_010_adjustassets_A5` → flow 300003,300007,300008,300009,5
- accept: roles `Super_GEN_AS_010_adjustassets_A6` → flow 300003,300007,300008,300009,6
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,6,3

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AS_010_adjustassets.xml`
- accept: roles `Super_GEN_AS_010_adjustassets_A3_U` → flow 3,300003,300007,300008,300009
- accept: roles `Super_GEN_AS_010_adjustassets_A4_U` → flow 4,300003,300007,300008,300009
- accept: roles `Super_GEN_AS_010_adjustassets_A5_U` → flow 5,300003,300007,300008,300009
- accept: roles `Super_GEN_AS_010_adjustassets_A6_U` → flow 6,300003,300007,300008,300009
- accept: roles `Super_SUPER_FLOW` → flow 3,4,5,6,300003,300007,300008,300009

