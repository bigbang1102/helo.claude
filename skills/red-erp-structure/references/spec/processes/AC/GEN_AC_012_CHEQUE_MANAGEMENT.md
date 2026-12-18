# BP GEN_AC_012_CHEQUE_MANAGEMENT

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AC_012_CHEQUE_MANAGEMENT.xml`
- โมดูล: AC

## ขั้นตอน (flow)

```
== GEN_AC_012_CHEQUE_MANAGEMENT [null]
  [1] สร้างใบจัดการเช็ค | act=newFrom | src=CQM([INITIAL]) | scr=CQM/create | ejb=ChequemanagementFacade.create
  [3] auto ยืนยันใบจัดการเช็ค | act=confirm | src=CQM(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ChequemanagementFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_AC_M_UPDATE_MEDIUM_UNDO

```
action-handler-ejbs name=GEN_AC_M_UPDATE_MEDIUM_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("APMItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"APM\")")}
      process ⇒ $P..{"state_1",new String("wait")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APMItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=waitAPM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ARMItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"ARM\")")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARMItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=waitARM
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=waitAPM condition=[RT]returnactionmain[ERT].getProperty("APMItem").size()>0 facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("APMItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"APM\")")$*$state#string#Const#wait
  handler-ejb action=changeStateWFDIList actionname=waitARM condition=[RT]returnactionmain[ERT].getProperty("ARMItem").size()>0 facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ARMItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"ARM\")")$*$state#string#Const#wait
```


### FT_48_06_22_CreateGltx_CQM

```
action-handler-ejbs name=FT_48_06_22_CreateGltx_CQM
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_22_CreateGltx_CQM_APM","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && ::RED:DATAFROM::.getProperty("APMItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_22_CreateGltx_CQM_ARM","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && ::RED:DATAFROM::.getProperty("APMItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_Gltx1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate_CQM","GltxFacade",LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && (::RED:DATAFROM::.getProperty("APMItem").size()>0 || ::RED:DATAFROM::.getProperty("ARMItem").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"\")")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_005")}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && (::RED:DATAFROM::.getProperty("APMItem").size()>0 || ::RED:DATAFROM::.getProperty("ARMItem").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_GL
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_Gltx condition=($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) [AND] ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) [AND] [RT]returnactionmain[ERT].getProperty("APMItem").size()>0 facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_06_22_CreateGltx_CQM_APM[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_Gltx1 condition=($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) [AND] ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) [AND] [RT]returnactionmain[ERT].getProperty("APMItem").size()>0 facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_06_22_CreateGltx_CQM_ARM[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_Gltx_AfterCreate condition=($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) [AND] ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) [AND] ([RT]returnactionmain[ERT].getProperty("APMItem").size()>0 || [RT]returnactionmain[ERT].getProperty("ARMItem").size()>0) facade=GltxFacade parameter=oldTxNo#String#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:txNo:key","true")$*$model#model#setpredefinemodel#F_48_06_Update_Gltx_AfterCreate_CQM[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateNewPI_GL condition=($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) [AND] ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) [AND] ([RT]returnactionmain[ERT].getProperty("APMItem").size()>0 || [RT]returnactionmain[ERT].getProperty("ARMItem").size()>0) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
```

- mapping [F_48_06_22_CreateGltx_CQM_APM](../../mappings/F_48_06_22_CreateGltx_CQM_APM.md) - จาก `-` → `Gltx`
- mapping [F_48_06_22_CreateGltx_CQM_ARM](../../mappings/F_48_06_22_CreateGltx_CQM_ARM.md) - จาก `-` → `Gltx`
- mapping [F_48_06_Update_Gltx_AfterCreate_CQM](../../mappings/F_48_06_Update_Gltx_AfterCreate_CQM.md) - จาก `-` → `Gltx`

### GEN_AC_M_UPDATE_MEDIUM

```
action-handler-ejbs name=GEN_AC_M_UPDATE_MEDIUM
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("APMItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"APM\")")}
      process ⇒ $P..{"state_1",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APMItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=APMsuccess
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ARMItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"ARM\")")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARMItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ARMsuccess
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=APMsuccess condition=[RT]returnactionmain[ERT].getProperty("APMItem").size()>0 facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("APMItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"APM\")")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=ARMsuccess condition=[RT]returnactionmain[ERT].getProperty("ARMItem").size()>0 facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ARMItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"ARM\")")$*$state#string#Const#success
```


## มุมมองเอกสารใน BP (bpbdview)

`GEN_AC_012_CHEQUE_MANAGEMENT.xml`

```
bpbd-view
  businessprocess name=GEN_AC_012_CHEQUE_MANAGEMENT
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AC_012_CHEQUE_MANAGEMENT.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,300003
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_SUPER_FLOW` → flow 1,300003

