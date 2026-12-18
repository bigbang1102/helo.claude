# BP GEN_CO_003

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_CO_003.xml`
- โมดูล: CO

## ขั้นตอน (flow)

```
== GEN_CO_003 [General]
  [1] สร้างใบบันทึกรายการลงบัญชี Center | act=newFrom | src=GLC([INITIAL]) | scr=GLC/create | ejb=GltxcostcenterFacade.create,GltxcostcenterFacade.update
  [2] บันทึกรายการลงบัญชี Center | act=confirm | src=GLC(new) | scr=/ | ejb=GltxcostcenterFacade.getWFDIReferenceList
  [4] แก้ไขรายการลงบัญชี Center | act=update | src=GLC(wait) | scr=GLC/create | ejb=GltxcostcenterFacade.update
  [5] บันทึกรายการลงบัญชี Center | act=confirm | src=GLC(wait) | scr=/ | ejb=GltxcostcenterFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_58_05_GltxCostcenterProcedurePost_Undo

```
action-handler-ejbs name=FT_58_05_GltxCostcenterProcedurePost_Undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_58_05_01_LoadGltxCostcenter","GltxcostcenterFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno FROM gltxcostcentergltxcostcenter a left join gltxgltx b on a.flow_refdocno=b.txno left join gltxgltx c on b.flow_refdocno=c.txno and c.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and c.txno is null ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxcostcenterFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadGLC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxcostcenterFacade", $RETURN_EXEC.{"LoadGLC"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLC"} != null && $F.{"GltxcostcenterFacade", $RETURN_EXEC.{"LoadGLC"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=RED_149399010722477
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_58_05_02_Create_Gltxcostcenter_Reverse","GltxcostcenterFacade",$F.{"GltxcostcenterFacade", $RETURN_EXEC.{"LoadGLC"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLC"} != null && $F.{"GltxcostcenterFacade", $RETURN_EXEC.{"LoadGLC"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxcostcenterFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseGLC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxcostcenterFacade", $RETURN_EXEC.{"CreateReverseGLC"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxcostcenterFacade", $RETURN_EXEC.{"CreateReverseGLC"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_CO_003")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGLC"} != null && $F.{"GltxcostcenterFacade", $RETURN_EXEC.{"CreateReverseGLC"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseGLC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"GltxcostcenterFacade", $RETURN_EXEC.{"LoadGLC"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLC"} != null && $F.{"GltxcostcenterFacade", $RETURN_EXEC.{"LoadGLC"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=RED_14939901094087
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("GltxcostcenterModel","PostgltxcostcenterMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLC"} != null && $F.{"GltxcostcenterFacade", $RETURN_EXEC.{"LoadGLC"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxcostcenterFacade action=unpost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostReverseGLC
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadGLC condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno FROM gltxcostcentergltxcostcenter a left join gltxgltx b on a.flow_refdocno=b.txno left join gltxgltx c on b.flow_refdocno=c.txno and c.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and c.txno is null ", "").size()>0 facade=GltxcostcenterFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_58_05_01_LoadGltxCostcenter[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=RED_149399010722477 condition=[RTV]LoadGLC[ERTV] != null [AND] [RT]LoadGLC[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGLC[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseGLC condition=[RTV]LoadGLC[ERTV] != null [AND] [RT]LoadGLC[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=GltxcostcenterFacade parameter=model#model#setpredefinemodel#F_58_05_02_Create_Gltxcostcenter_Reverse[RT]LoadGLC[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseGLC condition=[RTV]CreateReverseGLC[ERTV] != null [AND] [RT]CreateReverseGLC[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseGLC[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseGLC[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_CO_003
  handler-ejb action=changeStateWFDIList actionname=RED_14939901094087 condition=[RTV]LoadGLC[ERTV] != null [AND] [RT]LoadGLC[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGLC[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseGLC condition=[RTV]LoadGLC[ERTV] != null [AND] [RT]LoadGLC[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostgltxcostcenterFacade parameter=pendmodels#undefined#Model#GltxcostcenterModel2PostgltxcostcenterMovementModels[RT]returnactionmain[ERT]
```

- mapping [F_58_05_01_LoadGltxCostcenter](../../mappings/F_58_05_01_LoadGltxCostcenter.md) - จาก `-` → `Gltxcostcenter`
- mapping [F_58_05_02_Create_Gltxcostcenter_Reverse](../../mappings/F_58_05_02_Create_Gltxcostcenter_Reverse.md) - จาก `-` → `Gltxcostcenter`

### FT_58_04_GltxcostcenterProcedurePost

```
action-handler-ejbs name=FT_58_04_GltxcostcenterProcedurePost
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("GltxcostcenterModel","PostgltxcostcenterMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxcostcenterFacade action=repost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=PostGltxCostCenter
```

stringlist:
```
handler-ejbs
  handler-ejb action=repost_None2Begin actionname=PostGltxCostCenter facade=PostgltxcostcenterFacade parameter=pendmodels#undefined#Model#GltxcostcenterModel2PostgltxcostcenterMovementModels[RT]returnactionmain[ERT]
```


## มุมมองเอกสารใน BP (bpbdview)

`GEN_CO_003.xml`

```
bpbd-view
  businessprocess name=GEN_CO_003
```

## ตัวกรอง worklist

`GEN_CO_003.xml`

```
workflow-filter
  business-process name=GEN_CO_003
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=GLC data-type=red.inf.gltxcostcenter.gltxcostcenter.GltxcostcenterModel flow-destination=4,5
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
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_CO_003.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `GEN_CO_003_A1` → flow 300003,300005,300007,1
- accept: roles `GEN_CO_003_A4` → flow 300003,300005,300007,4
- accept: roles `GEN_CO_003_A5` → flow 300003,300005,300007,5
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5
- accept: roles `BS_by_system` → flow 2

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_CO_003.xml`
- accept: roles `GEN_CO_003_A2_U` → flow 2,300003,300005,300007
- accept: roles `GEN_CO_003_A5_U` → flow 5,300003,300005,300007
- accept: roles `GEN_CO_004_A2_U` → flow 2,300003,300005,300007
- accept: roles `GEN_CO_004_A5_U` → flow 5,300003,300005,300007
- accept: roles `Super_SUPER_FLOW` → flow 2,4,5

