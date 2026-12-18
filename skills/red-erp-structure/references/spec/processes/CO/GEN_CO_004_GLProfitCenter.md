# BP GEN_CO_004_GLProfitCenter

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_CO_004_GLProfitCenter.xml`
- โมดูล: CO

## ขั้นตอน (flow)

```
== GEN_CO_004_GLProfitCenter [General]
  [1] สร้างใบบันทึกรายการลงบัญชี Profit Center | act=newFrom | src=GLP([INITIAL]) | scr=GLP/create | ejb=GltxprofitcenterFacade.create,GltxprofitcenterFacade.update
  [2] บันทึกรายการลงบัญชี Profit Center | act=confirm | src=GLP(new) | scr=/ | ejb=GltxprofitcenterFacade.getWFDIReferenceList
  [4] แก้ไขรายการลงบัญชี Profit Center | act=update | src=GLP(wait) | scr=GLP/create | ejb=GltxprofitcenterFacade.update
  [5] บันทึกรายการลงบัญชี Profit Center | act=confirm | src=GLP(wait) | scr=/ | ejb=GltxprofitcenterFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_59_05_ProfitCenterProcedurePost_Undo

```
action-handler-ejbs name=FT_59_05_ProfitCenterProcedurePost_Undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_59_05_01_LoadGltxprofitCenter","GltxprofitcenterFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno FROM gltxprofitcentergltxprofitcenter a left join gltxgltx b on a.flow_refdocno=b.txno left join gltxgltx c on b.flow_refdocno=c.txno and c.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and c.txno is null ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxprofitcenterFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadGLP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"LoadGLP"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLP"} != null && $F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"LoadGLP"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changestate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_59_05_02_Create_GltxprofitCenter_Reverse","GltxprofitcenterFacade",$F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"LoadGLP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLP"} != null && $F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"LoadGLP"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxprofitcenterFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseGLP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"CreateReverseGLP"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"CreateReverseGLP"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_CO_004_GLProfitCenter")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGLP"} != null && $F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"CreateReverseGLP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseGLP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"LoadGLP"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLP"} != null && $F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"LoadGLP"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=changestate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("GltxprofitcenterModel","PostgltxprofitcenterMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGLP"} != null && $F.{"GltxprofitcenterFacade", $RETURN_EXEC.{"LoadGLP"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxprofitcenterFacade action=unpost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostReverseGLP
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadGLP condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno FROM gltxprofitcentergltxprofitcenter a left join gltxgltx b on a.flow_refdocno=b.txno left join gltxgltx c on b.flow_refdocno=c.txno and c.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and c.txno is null ", "").size()>0 facade=GltxprofitcenterFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_59_05_01_LoadGltxprofitCenter[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changestate condition=[RTV]LoadGLP[ERTV] != null [AND] [RT]LoadGLP[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGLP[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseGLP condition=[RTV]LoadGLP[ERTV] != null [AND] [RT]LoadGLP[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=GltxprofitcenterFacade parameter=model#model#setpredefinemodel#F_59_05_02_Create_GltxprofitCenter_Reverse[RT]LoadGLP[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseGLP condition=[RTV]CreateReverseGLP[ERTV] != null [AND] [RT]CreateReverseGLP[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseGLP[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseGLP[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_CO_004_GLProfitCenter
  handler-ejb action=changeStateWFDIList actionname=changestate condition=[RTV]LoadGLP[ERTV] != null [AND] [RT]LoadGLP[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGLP[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseGLP condition=[RTV]LoadGLP[ERTV] != null [AND] [RT]LoadGLP[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostgltxprofitcenterFacade parameter=pendmodels#undefined#Model#GltxprofitcenterModel2PostgltxprofitcenterMovementModels[RT]returnactionmain[ERT]
```

- mapping [F_59_05_01_LoadGltxprofitCenter](../../mappings/F_59_05_01_LoadGltxprofitCenter.md) - จาก `-` → `Gltxprofitcenter`
- mapping [F_59_05_02_Create_GltxprofitCenter_Reverse](../../mappings/F_59_05_02_Create_GltxprofitCenter_Reverse.md) - จาก `-` → `Gltxprofitcenter`

### FT_59_04_ProfitCenterProcedurePost

```
action-handler-ejbs name=FT_59_04_ProfitCenterProcedurePost
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("GltxprofitcenterModel","PostgltxprofitcenterMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxprofitcenterFacade action=repost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=Postgltxprofitcenter
```

stringlist:
```
handler-ejbs
  handler-ejb action=repost_None2Begin actionname=Postgltxprofitcenter facade=PostgltxprofitcenterFacade parameter=pendmodels#undefined#Model#GltxprofitcenterModel2PostgltxprofitcenterMovementModels[RT]returnactionmain[ERT]
```


## มุมมองเอกสารใน BP (bpbdview)

`GEN_CO_004_GLProfitCenter.xml`

```
bpbd-view
  businessprocess name=GEN_CO_004_GLProfitCenter
```

## ตัวกรอง worklist

`GEN_CO_004_GLProfitCenter.xml`

```
workflow-filter
  business-process name=GEN_CO_004_GLProfitCenter
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=GLP data-type=red.inf.gltxprofitcenter.gltxprofitcenter.GltxprofitcenterModel flow-destination=4,5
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_CO_004_GLProfitCenter.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_CO_004_A1` → flow 1,300003,300005,300007
- accept: roles `GEN_CO_004_A4` → flow 4,300003,300005,300007
- accept: roles `GEN_CO_004_A5` → flow 5,300003,300005,300007
- accept: roles `Super_GEN_CO_004_GLProfitCenter_A1` → flow 300003,300005,300007,1
- accept: roles `Super_GEN_CO_004_GLProfitCenter_A4` → flow 300003,300005,300007,4
- accept: roles `Super_GEN_CO_004_GLProfitCenter_A5` → flow 300003,300005,300007,5
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_CO_004_GLProfitCenter.xml`
- accept: roles `Super_GEN_CO_004_GLProfitCenter_A2_U` → flow 2,300003,300005,300007
- accept: roles `Super_GEN_CO_004_GLProfitCenter_A5_U` → flow 5,300003,300005,300007
- accept: roles `Super_SUPER_FLOW` → flow 2,5,300003,300005,300007

