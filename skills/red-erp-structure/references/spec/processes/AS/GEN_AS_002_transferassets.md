# BP GEN_AS_002_transferassets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AS_002_transferassets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== GEN_AS_002_transferassets [null]
  [1] สร้างใบโอนย้ายสินทรัพย์ | act=newFrom | src=AST([INITIAL]) | scr=AST/create | ejb=TransferassetsFacade.create
  [3] อนุมัติใบโอนย้ายสินทรัพย์ | act=confirm | src=AST(new) | scr=/ | ejb=TransferassetsFacade.getWFDIReferenceList,ApproveFacade.create
  [5] อนุมัติใบโอนย้ายสินทรัพย์ ระดับที่1 | act=approve | src=AST(approvestate) | scr=/ | ejb=TransferassetsFacade.getWFDIReferenceList
  [7] อนุมัติใบโอนย้ายสินทรัพย์ ระดับทีี่2 | act=approve | src=AST(approvestate) | scr=/ | ejb=TransferassetsFacade.getWFDIReferenceList
  [9] อนุมัติใบโอนย้ายสินททรัพย์ ระดับที่3 | act=approve | src=AST(approvestate) | scr=/ | ejb=TransferassetsFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_66_02_02_Create_Giassets_From_AST

```
action-handler-ejbs name=FT_66_02_02_Create_Giassets_From_AST
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("AA_P_002_Create_GiAssets_By_AST","GiassetsFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GiassetsItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiassetsFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Giassets
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"GiassetsFacade", $RETURN_EXEC.{"Create_Giassets"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"GiassetsFacade", $RETURN_EXEC.{"Create_Giassets"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_AS_003_giassets")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Giassets"} != null && $F.{"GiassetsFacade", $RETURN_EXEC.{"Create_Giassets"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=CHANGE_STATE
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_Giassets condition=[RT]returnactionmain[ERT].getProperty("GiassetsItem").size()>0 facade=GiassetsFacade parameter=model#model#setpredefinemodel#AA_P_002_Create_GiAssets_By_AST[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=CHANGE_STATE condition=[RTV]Create_Giassets[ERTV] != null [AND] [RT]Create_Giassets[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_Giassets[ERT].getString("txType")$*$txNo#string#System#[RT]Create_Giassets[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AS_003_giassets
```

- mapping [AA_P_002_Create_GiAssets_By_AST](../../mappings/AA_P_002_Create_GiAssets_By_AST.md) - จาก `-` → `Giassets`

### FT_66_02_02_Create_Grassets_From_AST

```
action-handler-ejbs name=FT_66_02_02_Create_Grassets_From_AST
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("AS_P_001_Create_GrAssets_By_AST","GrassetsFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GrassetsItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrassetsFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Grassets
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"GrassetsFacade", $RETURN_EXEC.{"Create_Grassets"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"GrassetsFacade", $RETURN_EXEC.{"Create_Grassets"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_AS_001_grassets")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Grassets"} != null && $F.{"GrassetsFacade", $RETURN_EXEC.{"Create_Grassets"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=CHANGE_STATE
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_Grassets condition=[RT]returnactionmain[ERT].getProperty("GrassetsItem").size()>0 facade=GrassetsFacade parameter=model#model#setpredefinemodel#AS_P_001_Create_GrAssets_By_AST[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=CHANGE_STATE condition=[RTV]Create_Grassets[ERTV] != null [AND] [RT]Create_Grassets[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_Grassets[ERT].getString("txType")$*$txNo#string#System#[RT]Create_Grassets[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AS_001_grassets
```

- mapping [AS_P_001_Create_GrAssets_By_AST](../../mappings/AS_P_001_Create_GrAssets_By_AST.md) - จาก `-` → `Grassets`

### AS_M_001_Update_Assets_GR_By_AST

```
action-handler-ejbs name=AS_M_001_Update_Assets_GR_By_AST
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("GrassetsItem"),"assetsCode:code:key","!$ITEM.{\"assetsCode\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("AS_P_001_Update_Assets_GR_By_AST","AssetsFacade",LIST(::RED:DATAFROM::.getProperty("GrassetsItem"),"assetsCode:code:key","!$ITEM.{\"assetsCode\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GrassetsItem").size()>0 && !::RED:DATAFROM::.getString("movementtyeCode").equals("AST-03")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=AssetsFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateAsssets_flowAST
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateAsssets_flowAST condition=[RT]returnactionmain[ERT].getProperty("GrassetsItem").size()>0 [AND] ![RT]returnactionmain[ERT].getString("movementtyeCode").equals("AST-03") facade=AssetsFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("GrassetsItem"),"assetsCode:code:key","!$ITEM.{\"assetsCode\"}.equals(\"\")")$*$model#model#setpredefinemodel#AS_P_001_Update_Assets_GR_By_AST[RT]returnactionmain[ERT]
```

- mapping [AS_P_001_Update_Assets_GR_By_AST](../../mappings/AS_P_001_Update_Assets_GR_By_AST.md) - จาก `-` → `Assets`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_AS_002_transferassets.xml`

```
bpbd-view
  businessprocess name=GEN_AS_002_transferassets
```

## ตัวกรอง worklist

`GEN_AS_002_transferassets.xml`

```
workflow-filter
  business-process name=GEN_AS_002_transferassets
    flows
      flow flow-id=3
        filter-attribute doc-id=2003
          filter-attribute-member businessdocument-from=AST data-type=red.inf.transferassets.transferassets.TransferassetsModel flow-destination=5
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
              attribute data-from=departmentName data-type=java.lang.String search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=price_assets data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
        filter-attribute doc-id=3003
          filter-attribute-member businessdocument-from=AST data-type=red.inf.transferassets.transferassets.TransferassetsModel flow-destination=7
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
              attribute data-from=departmentName data-type=java.lang.String search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=price_assets data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
        filter-attribute doc-id=4003
          filter-attribute-member businessdocument-from=AST data-type=red.inf.transferassets.transferassets.TransferassetsModel flow-destination=9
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
              attribute data-from=departmentName data-type=java.lang.String search-field=v4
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AS_002_transferassets.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3
- accept: roles `BS_by_system` → flow 3
- accept: roles `GEN_AS_002_A1` → flow 1
- accept: roles `GEN_AS_002_A5` → flow 5
- accept: roles `GEN_AS_002_A7` → flow 7
- accept: roles `GEN_AS_002_A9` → flow 9
- accept: roles `Super_GEN_AS_002_transferassets_A1` → flow 300003,300007,300008,300009,3000010,3000011,3000012,1
- accept: roles `Super_GEN_AS_002_transferassets_A3` → flow 300003,300007,300008,300009,3000010,3000011,3000012,3
- accept: roles `Super_GEN_AS_002_transferassets_A5` → flow 300003,300007,300008,300009,3000010,3000011,3000012,5
- accept: roles `Super_GEN_AS_002_transferassets_A7` → flow 300003,300007,300008,300009,3000010,3000011,3000012,7
- accept: roles `Super_GEN_AS_002_transferassets_A9` → flow 300003,300007,300008,300009,3000010,3000011,3000012,9
- accept: roles `Super_SUPER_FLOW` → flow 1,5,7,9,3

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AS_002_transferassets.xml`
- accept: roles `Super_GEN_AS_002_transferassets_A3_U` → flow 3,300003,300007,300008,300009,3000010,3000011,3000012
- accept: roles `Super_GEN_AS_002_transferassets_A5_U` → flow 5,300003,300007,300008,300009,3000010,3000011,3000012
- accept: roles `Super_GEN_AS_002_transferassets_A7_U` → flow 7,300003,300007,300008,300009,3000010,3000011,3000012
- accept: roles `Super_GEN_AS_002_transferassets_A9_U` → flow 9,300003,300007,300008,300009,3000010,3000011,3000012
- accept: roles `Super_SUPER_FLOW` → flow 3,5,7,9,300003,300007,300008,300009,3000010,3000011,3000012

