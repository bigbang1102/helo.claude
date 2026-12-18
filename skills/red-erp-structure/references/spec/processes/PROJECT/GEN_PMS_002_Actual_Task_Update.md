# BP GEN_PMS_002_Actual_Task_Update

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_PMS_002_Actual_Task_Update.xml`
- โมดูล: PROJECT

## ขั้นตอน (flow)

```
== GEN_PMS_002_Actual_Task_Update [null]
  [1] สร้างใบ Actual Task Update | act=newFrom | src=ATU([INITIAL]),AR5(active1)@GEN_FI_005_AR5,AR4(active)@GEN_FI_005_AR4 | scr=ATU/create | ejb=ActualtaskupdateFacade.create
  [7] ยืนยันใบ Actual Task Update อัตโนมัติ | act=confirm | src=ATU(new) | scr=/ | ejb=ActualtaskupdateFacade.getWFDIReferenceList
  [3] ยืนยันใบ Actual Task Update | act=confirm | src=ATU(wait) | scr=/ | ejb=ActualtaskupdateFacade.getWFDIReferenceList
  [9] แก้ไขใบ Actual Task Update | act=update | src=ATU(wait) | scr=ATU/create | ejb=ActualtaskupdateFacade.update
  [5] auto update task | act=confirm | src=ATU(active) | scr=/ | ejb=ActualtaskupdateFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_PMS_M_002_createActualTask

```
action-handler-ejbs name=GEN_PMS_M_002_createActualTask
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("taskCode")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PMS_005_Create_Actual_Task","ProjecttaskFacade",::RED:DATAFROM::.getProperty("taskCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ProjecttaskFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Create_Actual_task
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Create_Actual_task facade=ProjecttaskFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("taskCode")$*$model#model#setpredefinemodel#GEN_PMS_005_Create_Actual_Task[RT]returnactionmain[ERT]
```

- mapping [GEN_PMS_005_Create_Actual_Task](../../mappings/GEN_PMS_005_Create_Actual_Task.md) - จาก `-` → `Projecttask`

### GEN_PMS_M_003_updateActualTask

```
action-handler-ejbs name=GEN_PMS_M_003_updateActualTask
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("taskCode")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PMS_006_Update_Actual_Task","ProjecttaskFacade",::RED:DATAFROM::.getProperty("taskCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ProjecttaskFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_Actual_task
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("SELECT code FROM projecttaskprojecttask where PREREQUISITE_TASKCODE= "+(red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taskCode")))+" and TASK_TYPECODE= "+red.kernel.dao.SQLTools.SQLString("test")+" order by code",""),"code:code:key","!$ITEM.{\"code\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PMS_007_chaneTaskTest_forTest","ProjecttaskFacade",LIST(QUERYDATA("SELECT code FROM projecttaskprojecttask where PREREQUISITE_TASKCODE= "+(red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taskCode")))+" and TASK_TYPECODE= "+red.kernel.dao.SQLTools.SQLString("test")+" order by code",""),"code:code:key","!$ITEM.{\"code\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("task_status_update").equals("finish development") && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM projecttaskprojecttask where PREREQUISITE_TASKCODE= "+(red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taskCode")))+" and TASK_TYPECODE= "+red.kernel.dao.SQLTools.SQLString("test")+" order by code", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ProjecttaskFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=changeStatus_tasktest
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PMS_008_adjustTestTask_afterFinish","PlantaskupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("task_status_update").equals("finish development") && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM projecttaskprojecttask where PREREQUISITE_TASKCODE= "+(red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taskCode")))+" order by code", "").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM projecttaskprojecttask where CODE= "+(red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taskCode")))+" and CURDATE() > PLAN_FINISH_DATE order by code", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PlantaskupdateFacade action=create parameter-list=model_3 orderno=4 returnkey=CreatePTU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"PlantaskupdateFacade", $RETURN_EXEC.{"CreatePTU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"PlantaskupdateFacade", $RETURN_EXEC.{"CreatePTU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_PMS_001_Plan_Task_Update")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreatePTU"} != null && $F.{"PlantaskupdateFacade", $RETURN_EXEC.{"CreatePTU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=change_toFlow
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getProperty("taskCode")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PMS_010_Update_PercentProgress","ProjecttaskFacade",::RED:DATAFROM::.getProperty("taskCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ProjecttaskFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=update_percentProgress
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_Actual_task facade=ProjecttaskFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("taskCode")$*$model#model#setpredefinemodel#GEN_PMS_006_Update_Actual_Task[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=changeStatus_tasktest condition=[RT]returnactionmain[ERT].getString("task_status_update").equals("finish development") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM projecttaskprojecttask where PREREQUISITE_TASKCODE= "+(red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("taskCode")))+" and TASK_TYPECODE= "+red.kernel.dao.SQLTools.SQLString("test")+" order by code", "").size()>0 facade=ProjecttaskFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("SELECT code FROM projecttaskprojecttask where PREREQUISITE_TASKCODE= "+(red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("taskCode")))+" and TASK_TYPECODE= "+red.kernel.dao.SQLTools.SQLString("test")+" order by code",""),"code:code:key","!$ITEM.{\"code\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_PMS_007_chaneTaskTest_forTest[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=CreatePTU condition=[RT]returnactionmain[ERT].getString("task_status_update").equals("finish development") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM projecttaskprojecttask where PREREQUISITE_TASKCODE= "+(red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("taskCode")))+" order by code", "").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM projecttaskprojecttask where CODE= "+(red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("taskCode")))+" and CURDATE() > PLAN_FINISH_DATE order by code", "").size()>0 facade=PlantaskupdateFacade parameter=model#model#setpredefinemodel#GEN_PMS_008_adjustTestTask_afterFinish[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=change_toFlow condition=[RTV]CreatePTU[ERTV] != null [AND] [RT]CreatePTU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreatePTU[ERT].getString("txType")$*$txNo#string#System#[RT]CreatePTU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_PMS_001_Plan_Task_Update
  handler-ejb action=update actionname=update_percentProgress facade=ProjecttaskFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("taskCode")$*$model#model#setpredefinemodel#GEN_PMS_010_Update_PercentProgress[RT]returnactionmain[ERT]
```

- mapping [GEN_PMS_006_Update_Actual_Task](../../mappings/GEN_PMS_006_Update_Actual_Task.md) - จาก `-` → `Projecttask`
- mapping [GEN_PMS_007_chaneTaskTest_forTest](../../mappings/GEN_PMS_007_chaneTaskTest_forTest.md) - จาก `-` → `Projecttask`
- mapping [GEN_PMS_008_adjustTestTask_afterFinish](../../mappings/GEN_PMS_008_adjustTestTask_afterFinish.md) - จาก `-` → `Plantaskupdate`
- mapping [GEN_PMS_010_Update_PercentProgress](../../mappings/GEN_PMS_010_Update_PercentProgress.md) - จาก `-` → `Projecttask`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_PMS_002_Actual_Task_Update.xml`

```
bpbd-view
  businessprocess name=GEN_PMS_002_Actual_Task_Update
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PMS_002_Actual_Task_Update.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 300003,300006,300007,300009
- accept: roles `BS_by_system` → flow 7,5
- accept: roles `Super_GEN_PMS_002_Actual_Task_Update_A1` → flow 300003,300006,300007,300009
- accept: roles `Super_GEN_PMS_002_Actual_Task_Update_A3` → flow 3,300003,300006,300007,300009
- accept: roles `Super_GEN_PMS_002_Actual_Task_Update_A5` → flow 5,300003,300006,300007,300009
- accept: roles `Super_GEN_PMS_002_Actual_Task_Update_A7` → flow 7,300003,300006,300007,300009
- accept: roles `Super_GEN_PMS_002_Actual_Task_Update_A9` → flow 9,300003,300006,300007,300009
- accept: roles `Super_SUPER_FLOW` → flow 3,9,7,5,300003,300006,300007,300009

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_PMS_002_Actual_Task_Update.xml`
- accept: roles `Super_GEN_PMS_002_Actual_Task_Update_A3_U` → flow 300003,300006,300007,300009,3
- accept: roles `Super_GEN_PMS_002_Actual_Task_Update_A7_U` → flow 300003,300006,300007,300009,7
- accept: roles `Super_GEN_PMS_002_Actual_Task_Update_A9_U` → flow 300003,300006,300007,300009,9
- accept: roles `Super_SUPER_FLOW` → flow 300003,300006,300007,300009,7,3,9

