# BP GEN_FI_021_APSpecialUpdate

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_021_APSpecialUpdate.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_021_APSpecialUpdate [General]
  [1] สร้างใบบันทึกเจ้าหนี้รายตัวพิเศษ | act=newFrom | src=APSU([INITIAL]) | scr=APSU/create | ejb=ApspecialsubledgerupdateFacade.create
  [2] ยืนยันใบบันทึกเจ้าหนี้รายตัวพิเศษ | act=confirm | src=APSU(new) | scr=/ | ejb=ApspecialsubledgerupdateFacade.getWFDIReferenceList
  [4] ยืนยันใบบันทึกเจ้าหนี้รายตัวพิเศษ | act=confirm | src=APSU(wait) | scr=/ | ejb=ApspecialsubledgerupdateFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_AC_M_APSU_Reverse

```
action-handler-ejbs name=GEN_AC_M_APSU_Reverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APSU_LoadAPSU","ApspecialsubledgerupdateFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM apspecialsubledgerupdateapspecialsubledgerupdate where txno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=RED_172561842890282
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_APSU_Reverse","ApspecialsubledgerupdateFacade",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_021_APSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseAPU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=RED_172561842991285
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("ApspecialsubledgerupdateModel","PostapspecialsubledgerMovementModels",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapspecialsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostReverseAPU
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadAPSU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM apspecialsubledgerupdateapspecialsubledgerupdate where txno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")), "").size()>0 facade=ApspecialsubledgerupdateFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_APSU_LoadAPSU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=RED_172561842890282 condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseAPU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ApspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_APSU_Reverse[RT]LoadAPSU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseAPU condition=[RTV]CreateReverseAPU[ERTV] != null [AND] [RT]CreateReverseAPU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseAPU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseAPU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_021_APSpecialUpdate
  handler-ejb action=changeStateWFDIList actionname=RED_172561842991285 condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseAPU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostapspecialsubledgerFacade parameter=pendmodels#undefined#Model#ApspecialsubledgerupdateModel2PostapspecialsubledgerMovementModels[RT]LoadAPSU[ERT]
```

- mapping [GEN_AC_P_APSU_LoadAPSU](../../mappings/GEN_AC_P_APSU_LoadAPSU.md) - จาก `-` → `Apspecialsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_APSU_Reverse](../../mappings/GEN_AC_P_GL_Create_APSU_Reverse.md) - จาก `-` → `Apspecialsubledgerupdate`

### FT_41_04_02_SubledgerProcedurePost_APSU

```
action-handler-ejbs name=FT_41_04_02_SubledgerProcedurePost_APSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("ApspecialsubledgerupdateModel","PostapspecialsubledgerMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapspecialsubledgerFacade action=repost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=RED_172475494050389
```

stringlist:
```
handler-ejbs
  handler-ejb action=repost_None2Begin actionname=RED_172475494050389 facade=PostapspecialsubledgerFacade parameter=pendmodels#undefined#Model#ApspecialsubledgerupdateModel2PostapspecialsubledgerMovementModels[RT]returnactionmain[ERT]
```


## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_021_APSpecialUpdate.xml`

```
bpbd-view
  businessprocess name=GEN_FI_021_APSpecialUpdate
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_021_APSpecialUpdate.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300004,300005
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,4,300004,300005

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_021_APSpecialUpdate.xml`
- accept: roles `Super_SUPER_FLOW` → flow 2,4,300004,300005

