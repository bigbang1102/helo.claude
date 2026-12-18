# BP GEN_MW_JobTrack2

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MW_JobTrack2.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_MW_JobTrack2 [General]
  [1] สร้างทะเบียนคุมงาน | act=newFrom | src=JB([INITIAL]) | scr=JB/create | ejb=JobformFacade.create
  [2] ของาน | act=newFrom | src=JB(active) | scr=JQ/create | ejb=JobrequestFacade.create
  [4] เปลี่ยนสถานะงาน | act=newFrom | src=JB(active) | scr=JS/create | ejb=JobsubmitFacade.create,ApproveFacade.create
  [5] ส่งงาน | act=newFrom | src=JQ(wait),JQ(wait) | scr=JD/create | ejb=WFControllerFacade.changeStateWFDIList,JobdeliveryFacade.create,ApproveFacade.create,JobdeliveryFacade.update
  [7] ยืนยันเปลี่ยนสถานะงาน | act=approve | src=JS(approvestate) | scr=/ | ejb=JobsubmitFacade.getWFDIReferenceList
  [11] waitstate | act=waitstate | src=JS(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [9] รับงาน | act=approve | src=JD(approvestate) | scr=/ | ejb=JobdeliveryFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
  [10] waitstate | act=waitstate | src=JS(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] waitstate | act=waitstate | src=JD(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [8] รับทราบของานเพิ่มเติม | act=confirm | src=JA(active) | scr=/ | ejb=JobappendFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_MW_M_JobForm_Reminder

```
action-handler-ejbs name=GEN_MW_M_JobForm_Reminder
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_Reminder_Create_From_JobForm","ReminderFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ReminderFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateAutoReminder
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_Reminder_Create_From_JobForm_ReminderItem","ReminderFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReminderItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ReminderFacade action=create parameter-list=model_2 orderno=3 returnkey=CreateManualReminder
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.getModels("ReminderFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("new")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateReminder
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=CreateAutoReminder facade=ReminderFacade parameter=model#model#setpredefinemodel#GEN_MW_P_Reminder_Create_From_JobForm[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=CreateManualReminder condition=[RT]returnactionmain[ERT].getProperty("ReminderItem").size()>0 facade=ReminderFacade parameter=model#model#setpredefinemodel#GEN_MW_P_Reminder_Create_From_JobForm_ReminderItem[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateReminder facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("ReminderFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#new
```

- mapping [GEN_MW_P_Reminder_Create_From_JobForm](../../mappings/GEN_MW_P_Reminder_Create_From_JobForm.md) - จาก `-` → `Reminder`
- mapping [GEN_MW_P_Reminder_Create_From_JobForm_ReminderItem](../../mappings/GEN_MW_P_Reminder_Create_From_JobForm_ReminderItem.md) - จาก `-` → `Reminder`

### GEN_MW_M_JobRequest_Create_Undo

```
action-handler-ejbs name=GEN_MW_M_JobRequest_Create_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateJobRequest
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=ChangeStateJobRequest facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]returnactionmain[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
```


### GEN_MW_M_JobRequest_Create

```
action-handler-ejbs name=GEN_MW_M_JobRequest_Create
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_JobRequest_Update_Destination_Owner","JobrequestFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=JobrequestFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateJobRequest
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=UpdateJobRequest facade=JobrequestFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_MW_P_JobRequest_Update_Destination_Owner[RT]returnactionmain[ERT]
```

- mapping [GEN_MW_P_JobRequest_Update_Destination_Owner](../../mappings/GEN_MW_P_JobRequest_Update_Destination_Owner.md) - จาก `-` → `Jobrequest`

### GEN_MW_M_JobRequest_Reminder

```
action-handler-ejbs name=GEN_MW_M_JobRequest_Reminder
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_Reminder_Create_From_JobRequest","ReminderFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ReminderFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateAutoReminder
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_Reminder_Create_From_JobRequest_ReminderItem","ReminderFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReminderItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ReminderFacade action=create parameter-list=model_2 orderno=3 returnkey=CreateManualReminder
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.getModels("ReminderFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("new")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateReminder
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=CreateAutoReminder facade=ReminderFacade parameter=model#model#setpredefinemodel#GEN_MW_P_Reminder_Create_From_JobRequest[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=CreateManualReminder condition=[RT]returnactionmain[ERT].getProperty("ReminderItem").size()>0 facade=ReminderFacade parameter=model#model#setpredefinemodel#GEN_MW_P_Reminder_Create_From_JobRequest_ReminderItem[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateReminder facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("ReminderFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#new
```

- mapping [GEN_MW_P_Reminder_Create_From_JobRequest](../../mappings/GEN_MW_P_Reminder_Create_From_JobRequest.md) - จาก `-` → `Reminder`
- mapping [GEN_MW_P_Reminder_Create_From_JobRequest_ReminderItem](../../mappings/GEN_MW_P_Reminder_Create_From_JobRequest_ReminderItem.md) - จาก `-` → `Reminder`

### GEN_MW_M_JobRequest_Notification

```
action-handler-ejbs name=GEN_MW_M_JobRequest_Notification
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_Notification_Create_From_JobRequest","NotificationFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("mail_to") != null && !::RED:DATAFROM::.getProperty("mail_to").trim().equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=NotificationFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateNotification
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("NotificationFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("sending")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("mail_to") != null && !::RED:DATAFROM::.getProperty("mail_to").trim().equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateNotification
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=CreateNotification condition=[RT]returnactionmain[ERT].getProperty("mail_to") != null [AND] ![RT]returnactionmain[ERT].getProperty("mail_to").trim().equals("") facade=NotificationFacade parameter=model#model#setpredefinemodel#GEN_MW_P_Notification_Create_From_JobRequest[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateNotification condition=[RT]returnactionmain[ERT].getProperty("mail_to") != null [AND] ![RT]returnactionmain[ERT].getProperty("mail_to").trim().equals("") facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("NotificationFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#sending
```

- mapping [GEN_MW_P_Notification_Create_From_JobRequest](../../mappings/GEN_MW_P_Notification_Create_From_JobRequest.md) - จาก `-` → `Notification`

### GEN_MW_M_JobSubmit_Create_Undo

```
action-handler-ejbs name=GEN_MW_M_JobSubmit_Create_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateJobSubmit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::,"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateJobForm
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=ChangeStateJobSubmit facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]returnactionmain[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=ChangeStateJobForm facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]returnactionmain[ERT],"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")$*$state#string#Const#active
```


### GEN_MW_M_JobSubmit_Create

```
action-handler-ejbs name=GEN_MW_M_JobSubmit_Create
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_JobSubmit_Update_Destination_Owner","JobsubmitFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=JobsubmitFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateJobSubmit_DestinationRole
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::,"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateJobForm
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=UpdateJobSubmit_DestinationRole facade=JobsubmitFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_MW_P_JobSubmit_Update_Destination_Owner[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateJobForm facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]returnactionmain[ERT],"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")$*$state#string#Const#wait
```

- mapping [GEN_MW_P_JobSubmit_Update_Destination_Owner](../../mappings/GEN_MW_P_JobSubmit_Update_Destination_Owner.md) - จาก `-` → `Jobsubmit`

### GEN_MW_M_JobSubmit_Notification

```
action-handler-ejbs name=GEN_MW_M_JobSubmit_Notification
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_Notification_Create_From_JobSubmit","NotificationFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("mail_to") != null && !::RED:DATAFROM::.getProperty("mail_to").trim().equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=NotificationFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateNotification
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("NotificationFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("sending")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("mail_to") != null && !::RED:DATAFROM::.getProperty("mail_to").trim().equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateNotification
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=CreateNotification condition=[RT]returnactionmain[ERT].getProperty("mail_to") != null [AND] ![RT]returnactionmain[ERT].getProperty("mail_to").trim().equals("") facade=NotificationFacade parameter=model#model#setpredefinemodel#GEN_MW_P_Notification_Create_From_JobSubmit[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateNotification condition=[RT]returnactionmain[ERT].getProperty("mail_to") != null [AND] ![RT]returnactionmain[ERT].getProperty("mail_to").trim().equals("") facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("NotificationFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#sending
```

- mapping [GEN_MW_P_Notification_Create_From_JobSubmit](../../mappings/GEN_MW_P_Notification_Create_From_JobSubmit.md) - จาก `-` → `Notification`

### GEN_MW_M_JobSubmit_JobRequest

```
action-handler-ejbs name=GEN_MW_M_JobSubmit_JobRequest
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_JobRequest_Create_From_JobSubmit","JobrequestFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("jq_taskrequestCode") != null && !::RED:DATAFROM::.getProperty("jq_taskrequestCode").trim().equals("") && ::RED:DATAFROM::.getProperty("jq_send_toCode") != null && !::RED:DATAFROM::.getProperty("jq_send_toCode").trim().equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=JobrequestFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateJobRequest
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"JobrequestFacade", $RETURN_EXEC.{"CreateJobRequest"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateJobRequest"} != null && $F.{"JobrequestFacade", $RETURN_EXEC.{"CreateJobRequest"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateJobRequest
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_Reminder_Create_From_JobRequest","ReminderFacade",$F.{"JobrequestFacade", $RETURN_EXEC.{"CreateJobRequest"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateJobRequest"} != null && $F.{"JobrequestFacade", $RETURN_EXEC.{"CreateJobRequest"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ReminderFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateAutoReminder
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_Notification_Create_From_JobRequest","NotificationFacade",$F.{"JobrequestFacade", $RETURN_EXEC.{"CreateJobRequest"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateJobRequest"} != null && $F.{"JobrequestFacade", $RETURN_EXEC.{"CreateJobRequest"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=NotificationFacade action=create parameter-list=model_4 orderno=5 returnkey=CreateNotification1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_5",LIST($F.getModels("ReminderFacade","flow_refdocno="+$F.{"JobrequestFacade", $RETURN_EXEC.{"CreateJobRequest"}.getProperty("refTxNo")}.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_5",new String("new")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateJobRequest"} != null && $F.{"JobrequestFacade", $RETURN_EXEC.{"CreateJobRequest"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=ChangeStateReminder
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=CreateJobRequest condition=[RT]returnactionmain[ERT].getProperty("jq_taskrequestCode") != null [AND] ![RT]returnactionmain[ERT].getProperty("jq_taskrequestCode").trim().equals("") [AND] [RT]returnactionmain[ERT].getProperty("jq_send_toCode") != null [AND] ![RT]returnactionmain[ERT].getProperty("jq_send_toCode").trim().equals("") facade=JobrequestFacade parameter=model#model#setpredefinemodel#GEN_MW_P_JobRequest_Create_From_JobSubmit[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateJobRequest condition=[RTV]CreateJobRequest[ERTV] != null [AND] [RT]CreateJobRequest[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]CreateJobRequest[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#wait
  handler-ejb action=create actionname=CreateAutoReminder condition=[RTV]CreateJobRequest[ERTV] != null [AND] [RT]CreateJobRequest[ERT].getProperty("txNo") != null facade=ReminderFacade parameter=model#model#setpredefinemodel#GEN_MW_P_Reminder_Create_From_JobRequest[RT]CreateJobRequest[ERT]
  handler-ejb action=create actionname=CreateNotification1 condition=[RTV]CreateJobRequest[ERTV] != null [AND] [RT]CreateJobRequest[ERT].getProperty("txNo") != null facade=NotificationFacade parameter=model#model#setpredefinemodel#GEN_MW_P_Notification_Create_From_JobRequest[RT]CreateJobRequest[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateReminder condition=[RTV]CreateJobRequest[ERTV] != null [AND] [RT]CreateJobRequest[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("ReminderFacade","flow_refdocno="+[RT]CreateJobRequest[ERT].getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#new
```

- mapping [GEN_MW_P_JobRequest_Create_From_JobSubmit](../../mappings/GEN_MW_P_JobRequest_Create_From_JobSubmit.md) - จาก `-` → `Jobrequest`
- mapping [GEN_MW_P_Reminder_Create_From_JobRequest](../../mappings/GEN_MW_P_Reminder_Create_From_JobRequest.md) - จาก `-` → `Reminder`
- mapping [GEN_MW_P_Notification_Create_From_JobRequest](../../mappings/GEN_MW_P_Notification_Create_From_JobRequest.md) - จาก `-` → `Notification`

### GEN_MW_M_JobDelivery_Notification

```
action-handler-ejbs name=GEN_MW_M_JobDelivery_Notification
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_Notification_Create_From_InternalJobDelivery","NotificationFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("mail_to") != null && !::RED:DATAFROM::.getProperty("mail_to").trim().equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=NotificationFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateNotification
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("NotificationFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("sending")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("mail_to") != null && !::RED:DATAFROM::.getProperty("mail_to").trim().equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateNotification
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=CreateNotification condition=[RT]returnactionmain[ERT].getProperty("mail_to") != null [AND] ![RT]returnactionmain[ERT].getProperty("mail_to").trim().equals("") facade=NotificationFacade parameter=model#model#setpredefinemodel#GEN_MW_P_Notification_Create_From_InternalJobDelivery[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateNotification condition=[RT]returnactionmain[ERT].getProperty("mail_to") != null [AND] ![RT]returnactionmain[ERT].getProperty("mail_to").trim().equals("") facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("NotificationFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#sending
```

- mapping [GEN_MW_P_Notification_Create_From_InternalJobDelivery](../../mappings/GEN_MW_P_Notification_Create_From_InternalJobDelivery.md) - จาก `-` → `Notification`

### GEN_MW_M_JobSubmit_Accept

```
action-handler-ejbs name=GEN_MW_M_JobSubmit_Accept
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_JobForm_Update_From_JobSubmit","JobformFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=JobformFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_JobForm
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::,"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateJobForm
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_JobForm facade=JobformFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#GEN_MW_P_JobForm_Update_From_JobSubmit[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateJobForm facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]returnactionmain[ERT],"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")$*$state#string#Const#active
```

- mapping [GEN_MW_P_JobForm_Update_From_JobSubmit](../../mappings/GEN_MW_P_JobForm_Update_From_JobSubmit.md) - จาก `-` → `Jobform`

### GEN_MW_M_JobSubmit_Close_JobForm

```
action-handler-ejbs name=GEN_MW_M_JobSubmit_Close_JobForm
  industry-sector ⇒ MyWork
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_JobForm_Close","JobformFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ((Model)QUERYDATA("select e.code as jobstatuscode from jobsubmitjobsubmit a left join jobformjobform b on a.flow_refdocno=b.txno left join jobtypejobtype c on b.jobtypeid=c.id left join jobtypejobtypejobstatusitem d on c.id=d.jobtypeid left join jobstatusjobstatus e on d.jobstatusid=e.id where a.txno='" + ::RED:DATAFROM::.getString("txNo") + "' and d.step_status=1 order by d.detailorderno limit 1", "").get(0)).getString("jobstatuscode").equals(::RED:DATAFROM::.getString("new_jobstatusCode"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=JobformFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateJobForm
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::,"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ((Model)QUERYDATA("select e.code as jobstatuscode from jobsubmitjobsubmit a left join jobformjobform b on a.flow_refdocno=b.txno left join jobtypejobtype c on b.jobtypeid=c.id left join jobtypejobtypejobstatusitem d on c.id=d.jobtypeid left join jobstatusjobstatus e on d.jobstatusid=e.id where a.txno='" + ::RED:DATAFROM::.getString("txNo") + "' and d.step_status=1 order by d.detailorderno limit 1", "").get(0)).getString("jobstatuscode").equals(::RED:DATAFROM::.getString("new_jobstatusCode"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateJobForm
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=UpdateJobForm condition=((Model)QUERYDATA("select e.code as jobstatuscode from jobsubmitjobsubmit a left join jobformjobform b on a.flow_refdocno=b.txno left join jobtypejobtype c on b.jobtypeid=c.id left join jobtypejobtypejobstatusitem d on c.id=d.jobtypeid left join jobstatusjobstatus e on d.jobstatusid=e.id where a.txno='" + [RT]returnactionmain[ERT].getString("txNo") + "' and d.step_status=1 order by d.detailorderno limit 1", "").get(0)).getString("jobstatuscode").equals([RT]returnactionmain[ERT].getString("new_jobstatusCode")) facade=JobformFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#GEN_MW_P_JobForm_Close[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateJobForm condition=((Model)QUERYDATA("select e.code as jobstatuscode from jobsubmitjobsubmit a left join jobformjobform b on a.flow_refdocno=b.txno left join jobtypejobtype c on b.jobtypeid=c.id left join jobtypejobtypejobstatusitem d on c.id=d.jobtypeid left join jobstatusjobstatus e on d.jobstatusid=e.id where a.txno='" + [RT]returnactionmain[ERT].getString("txNo") + "' and d.step_status=1 order by d.detailorderno limit 1", "").get(0)).getString("jobstatuscode").equals([RT]returnactionmain[ERT].getString("new_jobstatusCode")) facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]returnactionmain[ERT],"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")$*$state#string#Const#success
```

- mapping [GEN_MW_P_JobForm_Close](../../mappings/GEN_MW_P_JobForm_Close.md) - จาก `-` → `Jobform`

### GEN_MW_M_JobSubmit_Reject

```
action-handler-ejbs name=GEN_MW_M_JobSubmit_Reject
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("success1")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateJobSubmit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::,"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateJobForm
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=ChangeStateJobSubmit facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]returnactionmain[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success1
  handler-ejb action=changeStateWFDIList actionname=ChangeStateJobForm facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]returnactionmain[ERT],"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")$*$state#string#Const#active
```


### GEN_MW_M_JobDelivery_Append

```
action-handler-ejbs name=GEN_MW_M_JobDelivery_Append
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_JobAppend_Create_From_JobDelivery","JobappendFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=JobappendFacade action=create parameter-list=model_1 orderno=2 returnkey=AutoCreateJobAppend
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"JobappendFacade", $RETURN_EXEC.{"AutoCreateJobAppend"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"AutoCreateJobAppend"} != null && $F.{"JobappendFacade", $RETURN_EXEC.{"AutoCreateJobAppend"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateJobAppend
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=AutoCreateJobAppend facade=JobappendFacade parameter=model#model#setpredefinemodel#GEN_MW_P_JobAppend_Create_From_JobDelivery[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateJobAppend condition=[RTV]AutoCreateJobAppend[ERTV] != null [AND] [RT]AutoCreateJobAppend[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]AutoCreateJobAppend[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active
```

- mapping [GEN_MW_P_JobAppend_Create_From_JobDelivery](../../mappings/GEN_MW_P_JobAppend_Create_From_JobDelivery.md) - จาก `-` → `Jobappend`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MW_JobTrack2.xml`

```
bpbd-view
  businessprocess name=GEN_MW_JobTrack2
```

## ตัวกรอง worklist

`GEN_MW_JobTrack2.xml`

```
workflow-filter
  business-process name=GEN_MW_JobTrack2
    flows
      flow flow-id=2
      flow flow-id=1
      flow flow-id=7
      flow flow-id=6
      flow flow-id=4
        filter-attribute doc-id=1004
          filter-attribute-member businessdocument-from=JS data-type=red.inf.jobsubmit.jobsubmit.JobsubmitModel flow-destination=7,11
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
              attribute data-from=issue_byName data-type=java.lang.String search-field=v3
              attribute data-from=customerName data-type=java.lang.String search-field=v4
              attribute data-from=send_toName data-type=java.lang.String search-field=v5
              attribute data-from=subject data-type=java.lang.String search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=txDate data-type=java.sql.Date search-field=v12
      flow flow-id=9
      flow flow-id=5,5
      flow flow-id=11
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MW_JobTrack2.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

