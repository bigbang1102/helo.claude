# BP GEN_AS_001_grassets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AS_001_grassets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== GEN_AS_001_grassets [null]
  [1] สร้างใบรับสินทรัพย์ | act=newFrom | src=ASP([INITIAL]),IB(active1)@GEN_PC_005 | scr=ASP/create | ejb=GrassetsFacade.create
  [2] ใบรับสินทรัพย์ | act=confirm | src=ASP(new) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
  [6] สร้างข้อมูลทรัพย์สิน | act=confirm | src=ASP(active) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList,AssetsFacade.update
  [3] แก้ไขใบรับสินทรัพย์ ระดับที่1 | act=update | src=ASP(wait) | scr=ASP/create | ejb=GrassetsFacade.update
  [4] ยืนยันใบรับสินทรัพย์ ระดับที่1 | act=confirm | src=ASP(wait) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
  [7] แก้ไขใบรับสินทรัพย์ ระดับที่2 | act=update | src=ASP(wait1) | scr=ASP/create | ejb=GrassetsFacade.update
  [8] ยืนยันใบรับสินทรัพย์ ระดับที่2 | act=confirm | src=ASP(wait1) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
  [9] แก้ไขใบรับสินทรัพย์ ระดับที่3 | act=update | src=ASP(wait2) | scr=ASP/create | ejb=GrassetsFacade.update
  [10] ยืนยันใบรับสินทรัพย์ ระดับที่3 | act=confirm | src=ASP(wait2) | scr=/ | ejb=GrassetsFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_66_01_01_Create_Grassets_From_IB_Undo

```
action-handler-ejbs name=FT_66_01_01_Create_Grassets_From_IB_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_1|state_1 orderno=2 returnkey=Cancel_GrAssets
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("AA_P_003_Update_Status_Assets_Inbound_Undo","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Inbound_AssetStatus
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"serialno:code:key","!$ITEM.{\"serialno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("AA_P_003_ASP_Undo_UpdateAssets","AssetsFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"serialno:code:key","!$ITEM.{\"serialno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.AAFunction.checkUndoASP(::RED:DATAFROM::)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=AssetsFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=cancel_assets
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=Cancel_GrAssets facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT],"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=update actionname=Update_Inbound_AssetStatus condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")$*$model#model#setpredefinemodel#AA_P_003_Update_Status_Assets_Inbound_Undo[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=cancel_assets condition=red.plugin.core.AAFunction.checkUndoASP([RT]returnactionmain[ERT]) facade=AssetsFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem"),"serialno:code:key","!$ITEM.{\"serialno\"}.equals(\"\")")$*$model#model#setpredefinemodel#AA_P_003_ASP_Undo_UpdateAssets[RT]returnactionmain[ERT]
```

- mapping [AA_P_003_Update_Status_Assets_Inbound_Undo](../../mappings/AA_P_003_Update_Status_Assets_Inbound_Undo.md) - จาก `-` → `Inbounddelivery`
- mapping [AA_P_003_ASP_Undo_UpdateAssets](../../mappings/AA_P_003_ASP_Undo_UpdateAssets.md) - จาก `-` → `Assets`

### FT_52_01_Create_Assets_From_Grassets

```
action-handler-ejbs name=FT_52_01_Create_Assets_From_Grassets
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_52_01_Create_Assets_By_Grassets","AssetsFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0 && !::RED:DATAFROM::.getString("flow_refdoctype").equals("AST")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=AssetsFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Assets
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("AA_P_003_Update_Status_Assets_Inbound","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0 && !::RED:DATAFROM::.getString("flow_refdoctype").equals("AST")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Inbound_AssetStatus
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_Assets condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 [AND] ![RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AST") facade=AssetsFacade parameter=model#model#setpredefinemodel#F_52_01_Create_Assets_By_Grassets[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_Inbound_AssetStatus condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 [AND] ![RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AST") facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")$*$model#model#setpredefinemodel#AA_P_003_Update_Status_Assets_Inbound[RT]returnactionmain[ERT]
```

- mapping [F_52_01_Create_Assets_By_Grassets](../../mappings/F_52_01_Create_Assets_By_Grassets.md) - จาก `Assets` → `Assets`
- mapping [AA_P_003_Update_Status_Assets_Inbound](../../mappings/AA_P_003_Update_Status_Assets_Inbound.md) - จาก `-` → `Inbounddelivery`

## มุมมองเอกสารใน BP (bpbdview)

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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_001_grassets.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,6,3000010,3000011,300007,3000012,3000013,3000014,3000015
- accept: roles `BS_by_system` → flow 2,6
- accept: roles `GEN_AS_001_grassets_A1` → flow 1,3000010,3000011,300007,3000012,3000013,3000014,3000015
- accept: roles `GEN_AS_001_grassets_A10` → flow 10,3000010,3000011,300007,3000012,3000013,3000014,3000015
- accept: roles `GEN_AS_001_grassets_A3` → flow 3,3000010,3000011,300007,3000012,3000013,3000014,3000015
- accept: roles `GEN_AS_001_grassets_A4` → flow 4,3000010,3000011,300007,3000012,3000013,3000014,3000015
- accept: roles `GEN_AS_001_grassets_A7` → flow 7,3000010,3000011,300007,3000012,3000013,3000014,3000015
- accept: roles `GEN_AS_001_grassets_A8` → flow 8,3000010,3000011,300007,3000012,3000013,3000014,3000015
- accept: roles `GEN_AS_001_grassets_A9` → flow 9,3000010,3000011,300007,3000012,3000013,3000014,3000015
- accept: roles `Super_SUPER_FLOW` → flow 3,4,7,8,9,10,1,6,2,3000010,3000011,300007,3000012,3000013,3000014,3000015

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AS_001_grassets.xml`
- accept: roles `GEN_AS_001_grassets_A10_U` → flow 10,3000010,3000011,300007,3000012,3000013,3000014,3000015
- accept: roles `GEN_AS_001_grassets_A2_U` → flow 2,3000010,3000011,300007,3000012,3000013,3000014,3000015
- accept: roles `GEN_AS_001_grassets_A4_U` → flow 4,3000010,3000011,300007,3000012,3000013,3000014,3000015
- accept: roles `GEN_AS_001_grassets_A8_U` → flow 8,3000010,3000011,300007,3000012,3000013,3000014,3000015
- accept: roles `Super_SUPER_FLOW` → flow 2,4,8,10,3000010,3000011,300007,3000012,3000013,3000014,3000015

