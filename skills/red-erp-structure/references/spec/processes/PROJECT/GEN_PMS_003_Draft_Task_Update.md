# BP GEN_PMS_003_Draft_Task_Update

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_PMS_003_Draft_Task_Update.xml`
- โมดูล: PROJECT

## ขั้นตอน (flow)

```
== GEN_PMS_003_Draft_Task_Update [null]
  [1] สร้างใบ Draft Task Update | act=newFrom | src=DTU([INITIAL]) | scr=DTU/create | ejb=DrafttaskupdateFacade.create
  [4] รอยืนยันใบ Draft Task Update | act=confirm | src=DTU(new) | scr=/ | ejb=DrafttaskupdateFacade.getWFDIReferenceList
  [5] ยืนยันใบ Draft Task Update | act=confirm | src=DTU(wait) | scr=/ | ejb=DrafttaskupdateFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_PMS_M_001_createTask

```
action-handler-ejbs name=GEN_PMS_M_001_createTask
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PMS_001_Create_New_Task","ProjecttaskFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getInt("is_task")==2
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ProjecttaskFacade action=create parameter-list=model_1 orderno=2 returnkey=CREATE_NEW_TASK
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PMS_004_Create_Test_Task","ProjecttaskFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false && !(::RED:DATAFROM::.getString("test_personCode").equals("")) && ::RED:DATAFROM::.getInt("is_task")==2
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ProjecttaskFacade action=create parameter-list=model_2 orderno=3 returnkey=CREATE_TEST_TASK
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("project_taskCode")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PMS_003_Update_Task","ProjecttaskFacade",::RED:DATAFROM::.getProperty("project_taskCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getInt("is_task")==1
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ProjecttaskFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=UPDATE_TASK
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getProperty("project_taskCode")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PMS_009_Update_adjustTask","ProjecttaskFacade",::RED:DATAFROM::.getProperty("project_taskCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getInt("is_task")==3
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ProjecttaskFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Update_adjustTask
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=CREATE_NEW_TASK condition=[RT]returnactionmain[ERT].getInt("is_task")==2 facade=ProjecttaskFacade parameter=model#model#setpredefinemodel#GEN_PMS_001_Create_New_Task[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=CREATE_TEST_TASK condition=false [AND] !([RT]returnactionmain[ERT].getString("test_personCode").equals("")) [AND] [RT]returnactionmain[ERT].getInt("is_task")==2 facade=ProjecttaskFacade parameter=model#model#setpredefinemodel#GEN_PMS_004_Create_Test_Task[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=UPDATE_TASK condition=[RT]returnactionmain[ERT].getInt("is_task")==1 facade=ProjecttaskFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("project_taskCode")$*$model#model#setpredefinemodel#GEN_PMS_003_Update_Task[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_adjustTask condition=[RT]returnactionmain[ERT].getInt("is_task")==3 facade=ProjecttaskFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("project_taskCode")$*$model#model#setpredefinemodel#GEN_PMS_009_Update_adjustTask[RT]returnactionmain[ERT]
```

- mapping [GEN_PMS_001_Create_New_Task](../../mappings/GEN_PMS_001_Create_New_Task.md) - จาก `-` → `Projecttask`
- mapping [GEN_PMS_004_Create_Test_Task](../../mappings/GEN_PMS_004_Create_Test_Task.md) - จาก `-` → `Projecttask`
- mapping [GEN_PMS_003_Update_Task](../../mappings/GEN_PMS_003_Update_Task.md) - จาก `-` → `Projecttask`
- mapping [GEN_PMS_009_Update_adjustTask](../../mappings/GEN_PMS_009_Update_adjustTask.md) - จาก `-` → `Projecttask`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_PMS_003_Draft_Task_Update.xml`

```
bpbd-view
  businessprocess name=GEN_PMS_003_Draft_Task_Update
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PMS_003_Draft_Task_Update.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 4,300004
- accept: roles `BS_by_system` → flow 4
- accept: roles `Super_SUPER_FLOW` → flow 5,1,300004

