# BP GEN_AC_007_SpecialLedger

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AC_007_SpecialLedger.xml`
- โมดูล: AC

## ขั้นตอน (flow)

```
== GEN_AC_007_SpecialLedger [General]
  [1] สร้างใบบันทึกรายตัวแบบพิเศษ | act=newFrom | src=SLU([INITIAL]) | scr=SLU/create | ejb=SpecialledgerupdateFacade.create
  [2] บันทึกรายตัวแบบพิเศษ | act=confirm | src=SLU(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,SpecialledgerupdateFacade.getWFDIReferenceList
  [5] แก้ไขใบบันทึกรายตัวแบบพิเศษ | act=update | src=SLU(wait) | scr=SLU/create | ejb=SpecialledgerupdateFacade.update
  [4] บันทึกรายตัวแบบพิเศษ | act=confirm | src=SLU(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,SpecialledgerupdateFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_49_05_01_SpecialLedgerProcedurePost_Undo_SLU

```
action-handler-ejbs name=FT_49_05_01_SpecialLedgerProcedurePost_Undo_SLU
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_49_07_01_LoadSpecialledgerUpdate","SpecialledgerupdateFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno FROM specialledgerupdatespecialledgerupdate a left join gltxgltx b on a.flow_refdocno=b.txno left join gltxgltx c on b.flow_refdocno=c.txno and c.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and c.txno is null ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SpecialledgerupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadSLU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadSLU"} != null && $F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=SLU_success_revert
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_49_07_02_Create_SpecialledgerUpdate_Reverse","SpecialledgerupdateFacade",$F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadSLU"} != null && $F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SpecialledgerupdateFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseSLU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"CreateReverseSLU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"CreateReverseSLU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_007_SpecialLedger")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadSLU"} != null && $F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseSLU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadSLU"} != null && $F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=SLU_success_revert_h
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("SpecialledgerupdateModel","PostspecialledgerMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadSLU"} != null && $F.{"SpecialledgerupdateFacade", $RETURN_EXEC.{"LoadSLU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SpecialledgerupdateFacade action=unpost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostReverseSLU
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadSLU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT a.txno FROM specialledgerupdatespecialledgerupdate a left join gltxgltx b on a.flow_refdocno=b.txno left join gltxgltx c on b.flow_refdocno=c.txno and c.status like "+red.kernel.dao.SQLTools.SQLString("success_revert%")+" where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and c.txno is null ", "").size()>0 facade=SpecialledgerupdateFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_49_07_01_LoadSpecialledgerUpdate[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=SLU_success_revert condition=[RTV]LoadSLU[ERTV] != null [AND] [RT]LoadSLU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadSLU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseSLU condition=[RTV]LoadSLU[ERTV] != null [AND] [RT]LoadSLU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=SpecialledgerupdateFacade parameter=model#model#setpredefinemodel#F_49_07_02_Create_SpecialledgerUpdate_Reverse[RT]LoadSLU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseSLU condition=[RTV]LoadSLU[ERTV] != null [AND] [RT]LoadSLU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseSLU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseSLU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_007_SpecialLedger
  handler-ejb action=changeStateWFDIList actionname=SLU_success_revert_h condition=[RTV]LoadSLU[ERTV] != null [AND] [RT]LoadSLU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadSLU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseSLU condition=[RTV]LoadSLU[ERTV] != null [AND] [RT]LoadSLU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=SpecialledgerupdateFacade parameter=pendmodels#undefined#Model#SpecialledgerupdateModel2PostspecialledgerMovementModels[RT]returnactionmain[ERT]
```

- mapping [F_49_07_01_LoadSpecialledgerUpdate](../../mappings/F_49_07_01_LoadSpecialledgerUpdate.md) - จาก `-` → `Specialledgerupdate`
- mapping [F_49_07_02_Create_SpecialledgerUpdate_Reverse](../../mappings/F_49_07_02_Create_SpecialledgerUpdate_Reverse.md) - จาก `-` → `Specialledgerupdate`

### FT_49_04_01_SpecialLedgerProcedurePost_SLU

```
action-handler-ejbs name=FT_49_04_01_SpecialLedgerProcedurePost_SLU
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("SpecialledgerupdateModel","PostspecialledgerMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostspecialledgerFacade action=repost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=Post_SLU
```

stringlist:
```
handler-ejbs
  handler-ejb action=repost_None2Begin actionname=Post_SLU facade=PostspecialledgerFacade parameter=pendmodels#undefined#Model#SpecialledgerupdateModel2PostspecialledgerMovementModels[RT]returnactionmain[ERT]
```


## มุมมองเอกสารใน BP (bpbdview)

`GEN_AC_007_SpecialLedger.xml`

```
bpbd-view
  businessprocess name=GEN_AC_007_SpecialLedger
```

## ตัวกรอง worklist

`GEN_AC_007_SpecialLedger.xml`

```
workflow-filter
  business-process name=GEN_AC_007_SpecialLedger
    flows
      flow flow-id=2
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AC_007_SpecialLedger.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300003,300006,300007
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_AC_007_SpecialLedger_A1` → flow 1,300003,300006,300007
- accept: roles `GEN_AC_007_SpecialLedger_A2` → flow 300003,300006,300007,2
- accept: roles `GEN_AC_007_SpecialLedger_A4` → flow 4,300003,300006,300007
- accept: roles `GEN_AC_007_SpecialLedger_A5` → flow 5,300003,300006,300007
- accept: roles `Super_SUPER_FLOW` → flow 1,5,4,2

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AC_007_SpecialLedger.xml`
- accept: roles `GEN_AC_007_SpecialLedger_A2_U` → flow 2,300003,300006,300007
- accept: roles `GEN_AC_007_SpecialLedger_A4_U` → flow 4,300003,300006,300007
- accept: roles `GEN_AC_007_SpecialLedger_A5_U` → flow 5,300003,300006,300007
- accept: roles `GEN_CO_009_SpecialLedger_CostCenter_A2_U` → flow 2,300003,300006,300007
- accept: roles `GEN_CO_009_SpecialLedger_CostCenter_A4_U` → flow 4,300003,300006,300007
- accept: roles `Super_SUPER_FLOW` → flow 2,4,5

