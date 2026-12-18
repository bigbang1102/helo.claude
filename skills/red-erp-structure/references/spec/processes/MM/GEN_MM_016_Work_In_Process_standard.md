# BP GEN_MM_016_Work_In_Process_standard

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_016_Work_In_Process_standard.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_016_Work_In_Process_standard [null]
  [1] สร้างใบ Work in process | act=newFrom | src=WIP2([INITIAL]) | scr=WIP2/create | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.create,WorkinprocessFacade.update
  [3] ยืนยันใบ Work in process อัตโนมัติ1 | act=confirm | src=WIP2(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
  [5] โอนR/Mออก | act=confirm | src=WIP2(wait) | scr=/ | ejb=WorkinprocessFacade.getWFDIReferenceList
  [4] ยืนยัน Plan | act=confirm | src=WIP2(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
  [6] แก้ไข Plan | act=update | src=WIP2(wait1) | scr=WIP2/create | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.update
  [7] โอนR/M ออก สำเร็จ | act=waitstate | src=WIP2(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [8] รับR/Mเข้า | act=confirm | src=WIP2(success_gi1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
  [9] รับ R/M เข้า สำเร็จ | act=waitstate | src=WIP2(active2) | scr=/ | ejb=WFControllerFacade.waitstate
  [10] ตัด Stock R/M | act=confirm | src=WIP2(success_gr1) | scr=/ | ejb=WorkinprocessFacade.getWFDIReferenceList
  [11] ตัด Stock R/M สำเร็จ | act=waitstate | src=WIP2(activeA) | scr=/ | ejb=WFControllerFacade.waitstate
  [12] ยืนยันตัด R/M | act=confirm | src=WIP2(success_gi2) | scr=/ | ejb=WorkinprocessFacade.getWFDIReferenceList
  [13] รับ F/G | act=confirm | src=WIP2(activeAGI) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
  [16] ปิด WIP | act=confirm | src=WIP2(activeAGIGR),WIP2(wait_success) | scr=/ | ejb=WorkinprocessFacade.getWFDIReferenceList
  [14] waitstate | act=waitstate | src=WIP2(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [17] รอปิด WIP | act=waitstate | src=WIP2(success1) | scr=/ | ejb=WFControllerFacade.waitstate
  [15] ปิด WIP | act=confirm | src=WIP2(success2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WorkinprocessFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_19_14__CreateGI_From_WIP_standard

```
action-handler-ejbs name=FT_19_14__CreateGI_From_WIP_standard
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_CREATE_GI_By_WIP_standard","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ActualIssueItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_1 orderno=2 returnkey=createGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_Update_GI_AfterCreate","GiFacade",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGI"} != null && $F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_MM_002_GI")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGI"} != null && $F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=change_to_flow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createGI condition=[RT]returnactionmain[ERT].getProperty("ActualIssueItem").size()>0 facade=GiFacade parameter=model#model#setpredefinemodel#GEN_MM_CREATE_GI_By_WIP_standard[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=AfterCreate condition=[RTV]createGI[ERTV] != null [AND] [RT]createGI[ERT].getProperty("txNo") != null facade=GiFacade parameter=oldTxNo#String#System#[RT]createGI[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_12_Update_GI_AfterCreate[RT]createGI[ERT]
  handler-ejb action=createDIPI actionname=change_to_flow condition=[RTV]createGI[ERTV] != null [AND] [RT]createGI[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGI[ERT].getString("txType")$*$txNo#string#System#[RT]createGI[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_002_GI
```

- mapping [GEN_MM_CREATE_GI_By_WIP_standard](../../mappings/GEN_MM_CREATE_GI_By_WIP_standard.md) - จาก `-` → `Gi`
- mapping [F_19_12_Update_GI_AfterCreate](../../mappings/F_19_12_Update_GI_AfterCreate.md) - จาก `-` → `Gi`

### FT_19_15__CreateGR_From_WIP_standard

```
action-handler-ejbs name=FT_19_15__CreateGR_From_WIP_standard
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_CREATE_GR_By_WIP_standard","GrFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ActualIssueItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_1 orderno=2 returnkey=createGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_13_Update_GR_AfterCreate","GrFacade",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_MM_001_GR")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=change_to_flow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createGR condition=[RT]returnactionmain[ERT].getProperty("ActualIssueItem").size()>0 facade=GrFacade parameter=model#model#setpredefinemodel#GEN_MM_CREATE_GR_By_WIP_standard[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=AfterCreate condition=[RTV]createGR[ERTV] != null [AND] [RT]createGR[ERT].getProperty("txNo") != null facade=GrFacade parameter=oldTxNo#String#System#[RT]createGR[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_13_Update_GR_AfterCreate[RT]createGR[ERT]
  handler-ejb action=createDIPI actionname=change_to_flow condition=[RTV]createGR[ERTV] != null [AND] [RT]createGR[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGR[ERT].getString("txType")$*$txNo#string#System#[RT]createGR[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_001_GR
```

- mapping [GEN_MM_CREATE_GR_By_WIP_standard](../../mappings/GEN_MM_CREATE_GR_By_WIP_standard.md) - จาก `-` → `Gr`
- mapping [F_19_13_Update_GR_AfterCreate](../../mappings/F_19_13_Update_GR_AfterCreate.md) - จาก `-` → `Gr`

### FT_19_16__CreateGI_From_WIP2_standard

```
action-handler-ejbs name=FT_19_16__CreateGI_From_WIP2_standard
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_CREATE_GI_WIP2_standard1","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ActualIssueItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_1 orderno=2 returnkey=createGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_Update_GI_AfterCreate","GiFacade",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGI"} != null && $F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_MM_002_GI")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGI"} != null && $F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=change_to_flow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createGI condition=[RT]returnactionmain[ERT].getProperty("ActualIssueItem").size()>0 facade=GiFacade parameter=model#model#setpredefinemodel#GEN_MM_CREATE_GI_WIP2_standard1[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=AfterCreate condition=[RTV]createGI[ERTV] != null [AND] [RT]createGI[ERT].getProperty("txNo") != null facade=GiFacade parameter=oldTxNo#String#System#[RT]createGI[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_12_Update_GI_AfterCreate[RT]createGI[ERT]
  handler-ejb action=createDIPI actionname=change_to_flow condition=[RTV]createGI[ERTV] != null [AND] [RT]createGI[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGI[ERT].getString("txType")$*$txNo#string#System#[RT]createGI[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_002_GI
```

- mapping [GEN_MM_CREATE_GI_WIP2_standard1](../../mappings/GEN_MM_CREATE_GI_WIP2_standard1.md) - จาก `-` → `Gi`
- mapping [F_19_12_Update_GI_AfterCreate](../../mappings/F_19_12_Update_GI_AfterCreate.md) - จาก `-` → `Gi`

### FT_19_17__CreateGR2_From_WIP

```
action-handler-ejbs name=FT_19_17__CreateGR2_From_WIP
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_CREATE_GR2_By_WIP","GrFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ActualReceiveItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_1 orderno=2 returnkey=createGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("GrFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")+",status=new"),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_MM_001_GR")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ActualReceiveItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=change_state
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createGR condition=[RT]returnactionmain[ERT].getProperty("ActualReceiveItem").size()>0 facade=GrFacade parameter=model#model#setpredefinemodel#GEN_MM_CREATE_GR2_By_WIP[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=change_state condition=[RT]returnactionmain[ERT].getProperty("ActualReceiveItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GrFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")+",status=new"),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_001_GR
```

- mapping [GEN_MM_CREATE_GR2_By_WIP](../../mappings/GEN_MM_CREATE_GR2_By_WIP.md) - จาก `-` → `Gr`

### GEN_MM_016_WIP_CloseWIP_Manual

```
action-handler-ejbs name=GEN_MM_016_WIP_CloseWIP_Manual
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("updateWorkinprocessActualReceiveitem2_standard","WorkinprocessFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ActualReceiveItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_163835254342890
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_016_Work_In_Process_Sumvalue_standard","WorkinprocessFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ActualReceiveItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=sumValue
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_163835254342890 condition=[RT]returnactionmain[ERT].getProperty("ActualReceiveItem").size()>0 facade=WorkinprocessFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#updateWorkinprocessActualReceiveitem2_standard[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=sumValue condition=[RT]returnactionmain[ERT].getProperty("ActualReceiveItem").size()>0 facade=WorkinprocessFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_MM_016_Work_In_Process_Sumvalue_standard[RT]returnactionmain[ERT]
```

- mapping [updateWorkinprocessActualReceiveitem2_standard](../../mappings/updateWorkinprocessActualReceiveitem2_standard.md) - จาก `-` → `Workinprocess`
- mapping [GEN_MM_016_Work_In_Process_Sumvalue_standard](../../mappings/GEN_MM_016_Work_In_Process_Sumvalue_standard.md) - จาก `-` → `Workinprocess`

### FT_48_06_18_CreateGltx_WIP_wildfly

```
action-handler-ejbs name=FT_48_06_18_CreateGltx_WIP_wildfly
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_18_CreateGltx_WIP_wildfly","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.fi.ConditionList.checkCreateGLTX_new(::RED:DATAFROM::)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_AC_005")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=toFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_Gltx condition=red.plugin.core.fi.ConditionList.checkCreateGLTX_new([RT]returnactionmain[ERT]) facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_06_18_CreateGltx_WIP_wildfly[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=toFlow condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a  where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
```

- mapping [F_48_06_18_CreateGltx_WIP_wildfly](../../mappings/F_48_06_18_CreateGltx_WIP_wildfly.md) - จาก `-` → `Gltx`

### GEN_MM_016_Work_In_Process_M_Update_ActualReceiveItem

```
action-handler-ejbs name=GEN_MM_016_Work_In_Process_M_Update_ActualReceiveItem
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_016_Work_In_Process_Update_ActualReceiveItem","WorkinprocessFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateActualReceiveItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("updateWorkinprocessActualReceiveitem2","WorkinprocessFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=updateActualReceiveItem2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_016_Work_In_Process_Sumvalue","WorkinprocessFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=sumValue
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateActualReceiveItem facade=WorkinprocessFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_MM_016_Work_In_Process_Update_ActualReceiveItem[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updateActualReceiveItem2 facade=WorkinprocessFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#updateWorkinprocessActualReceiveitem2[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=sumValue facade=WorkinprocessFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_MM_016_Work_In_Process_Sumvalue[RT]returnactionmain[ERT]
```

- mapping [GEN_MM_016_Work_In_Process_Update_ActualReceiveItem](../../mappings/GEN_MM_016_Work_In_Process_Update_ActualReceiveItem.md) - จาก `-` → `Workinprocess`
- mapping [updateWorkinprocessActualReceiveitem2](../../mappings/updateWorkinprocessActualReceiveitem2.md) - จาก `-` → `Workinprocess`
- mapping [GEN_MM_016_Work_In_Process_Sumvalue](../../mappings/GEN_MM_016_Work_In_Process_Sumvalue.md) - จาก `-` → `Workinprocess`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_016_Work_In_Process_standard.xml`

```
bpbd-view
  businessprocess name=GEN_MM_016_Work_In_Process_standard
```

`GEN_MM_016_Work_In_Process_standard_FG.xml`

```
bpbd-view
  businessprocess name=GEN_MM_016_Work_In_Process_standard_FG
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_016_Work_In_Process_standard.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,8,10,12,13,15,300007,300008,300009,3000010,3000013,3000016,3000020,3000021,3000024,3000025,3000023
- accept: roles `BS_by_system` → flow 3,8,10,12,13,15
- accept: roles `Super_SUPER_FLOW` → flow 1,5,4,6,16,300007,300008,300009,3000010,3000013,3000016,3000020,3000021,3000024,3000025,3000023

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MM_016_Work_In_Process_standard.xml`
- accept: roles `Super_GEN_MM_016_Work_In_Process_standard_A14_U` → flow 3,5,4,6,7,8,9,14,16,300007,300008,300009,3000010,3000012,3000013,3000017,3000018,3000015,3000016,3000020,3000019,3000021,3000023,3000033,3000035,3000034,3000039,3000040
- accept: roles `Super_SUPER_FLOW` → flow 3,5,4,6,7,8,9,14,16,300007,300008,300009,3000010,3000012,3000013,3000017,3000018,3000015,3000016,3000020,3000019,3000021,3000023,3000033,3000035,3000034,3000039,3000040

