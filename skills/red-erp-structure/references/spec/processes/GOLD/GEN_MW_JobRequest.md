# BP GEN_MW_JobRequest

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MW_JobRequest.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_MW_JobRequest [General]
  [1] ของานภายใน | act=newFrom | src=JQI([INITIAL]) | scr=JQI/create | ejb=JobrequestFacade.create
  [3] ส่งงานภายใน | act=newFrom | src=JQI(wait) | scr=JDI/create | ejb=WFControllerFacade.changeStateWFDIList,JobdeliveryFacade.create,ApproveFacade.create,JobdeliveryFacade.update
  [5] รับงาน | act=approve | src=JDI(approvestate) | scr=/ | ejb=JobdeliveryFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
  [6] waitstate | act=waitstate | src=JDI(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [4] รับทราบของานเพิ่มเติมงาน | act=confirm | src=JAI(active) | scr=/ | ejb=JobappendFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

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

`GEN_MW_JobRequest.xml`

```
bpbd-view
  businessprocess name=GEN_MW_JobRequest
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MW_JobRequest.xml`
- accept: roles `REDField` → flow 3|role|JQI.role_destination,5|role|JDI.role_owner,4|role|JAI.role_destination
- accept: roles `PD_Job_Track` → flow 1

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MW_JobRequest.xml`
- accept: roles `Super_GEN_MW_JobRequest_A3_U` → flow 300004,300007,3
- accept: roles `Super_SUPER_FLOW` → flow 300004,300007,3

