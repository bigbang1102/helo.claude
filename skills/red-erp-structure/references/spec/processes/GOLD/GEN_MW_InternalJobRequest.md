# BP GEN_MW_InternalJobRequest

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MW_InternalJobRequest.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_MW_InternalJobRequest [General]
  [1] สร้างใบของานอื่น | act=newFrom | src=IJQ([INITIAL]) | scr=IJQ/create | ejb=InternaljobrequestFacade.create,ApproveFacade.create
  [4] รับทราบการของานอื่น | act=approve | src=IJQ(approvestate) | scr=/ | ejb=InternaljobrequestFacade.getWFDIReferenceList
  [3] NotifyInternalJobrequestIJQ | act=confirm | src=IJQ(wait),IJQ(new),IJQ(active) | scr=/ | ejb=InternaljobrequestFacade.getWFDIReferenceList,NotificationFacade.create,InternaljobrequestFacade.update
  [5] ส่งงานอื่น | act=newFrom | src=IJQ(wait) | scr=IJD/create | ejb=WFControllerFacade.changeStateWFDIList,InternaljobdeliveryFacade.create,ApproveFacade.create,InternaljobdeliveryFacade.update
  [7] รับงานอื่น | act=approve | src=IJD(approvestate) | scr=/ | ejb=InternaljobdeliveryFacade.getWFDIReferenceList,InternaljobrequestFacade.update,WFControllerFacade.changeStateWFDIList
  [10] waitstate | act=waitstate | src=IJD(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [8] waitstate | act=waitstate | src=IJD(success1) | scr=/ | ejb=WFControllerFacade.waitstate
  [9] รับทราบของานอื่นเพิ่มเติม | act=confirm | src=IJA(active) | scr=/ | ejb=InternaljobappendFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_MW_M_InternalJobRequest_Create_Undo

```
action-handler-ejbs name=GEN_MW_M_InternalJobRequest_Create_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateInternalJobRequest
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=ChangeStateInternalJobRequest facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]returnactionmain[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
```


### GEN_MW_M_InternalJobRequest_Create

```
action-handler-ejbs name=GEN_MW_M_InternalJobRequest_Create
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_InternalJobRequest_Update_Destination_Owner","InternaljobrequestFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InternaljobrequestFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateInternalJobRequest
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=UpdateInternalJobRequest facade=InternaljobrequestFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_MW_P_InternalJobRequest_Update_Destination_Owner[RT]returnactionmain[ERT]
```

- mapping [GEN_MW_P_InternalJobRequest_Update_Destination_Owner](../../mappings/GEN_MW_P_InternalJobRequest_Update_Destination_Owner.md) - จาก `-` → `Internaljobrequest`

### GEN_MW_M_InternalJobRequest_Reminder

```
action-handler-ejbs name=GEN_MW_M_InternalJobRequest_Reminder
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_Reminder_Create_From_InternalJobRequest","ReminderFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ReminderFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateAutoReminder
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_Reminder_Create_From_InternalJobRequest_ReminderItem","ReminderFacade",::RED:DATAFROM::,$F,$P)}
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
  handler-ejb action=create actionname=CreateAutoReminder facade=ReminderFacade parameter=model#model#setpredefinemodel#GEN_MW_P_Reminder_Create_From_InternalJobRequest[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=CreateManualReminder condition=[RT]returnactionmain[ERT].getProperty("ReminderItem").size()>0 facade=ReminderFacade parameter=model#model#setpredefinemodel#GEN_MW_P_Reminder_Create_From_InternalJobRequest_ReminderItem[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateReminder facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("ReminderFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#new
```

- mapping [GEN_MW_P_Reminder_Create_From_InternalJobRequest](../../mappings/GEN_MW_P_Reminder_Create_From_InternalJobRequest.md) - จาก `-` → `Reminder`
- mapping [GEN_MW_P_Reminder_Create_From_InternalJobRequest_ReminderItem](../../mappings/GEN_MW_P_Reminder_Create_From_InternalJobRequest_ReminderItem.md) - จาก `-` → `Reminder`

### GEN_MW_M_InternalJobRequest_Notification

```
action-handler-ejbs name=GEN_MW_M_InternalJobRequest_Notification
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_Notification_Create_From_InternalJobRequest","NotificationFacade",::RED:DATAFROM::,$F,$P)}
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
  handler-ejb action=create actionname=CreateNotification condition=[RT]returnactionmain[ERT].getProperty("mail_to") != null [AND] ![RT]returnactionmain[ERT].getProperty("mail_to").trim().equals("") facade=NotificationFacade parameter=model#model#setpredefinemodel#GEN_MW_P_Notification_Create_From_InternalJobRequest[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateNotification condition=[RT]returnactionmain[ERT].getProperty("mail_to") != null [AND] ![RT]returnactionmain[ERT].getProperty("mail_to").trim().equals("") facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("NotificationFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#sending
```

- mapping [GEN_MW_P_Notification_Create_From_InternalJobRequest](../../mappings/GEN_MW_P_Notification_Create_From_InternalJobRequest.md) - จาก `-` → `Notification`

### GEN_MW_M_InternalJobDelivery_Notification

```
action-handler-ejbs name=GEN_MW_M_InternalJobDelivery_Notification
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

### GEN_MW_M_InternalJobDelivery_Append

```
action-handler-ejbs name=GEN_MW_M_InternalJobDelivery_Append
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_InternalJobAppend_Create_From_InternalJobDelivery","InternaljobappendFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InternaljobappendFacade action=create parameter-list=model_1 orderno=2 returnkey=AutoCreateInternalJobAppend
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"InternaljobappendFacade", $RETURN_EXEC.{"AutoCreateInternalJobAppend"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"AutoCreateInternalJobAppend"} != null && $F.{"InternaljobappendFacade", $RETURN_EXEC.{"AutoCreateInternalJobAppend"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateInternalJobAppend
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=AutoCreateInternalJobAppend facade=InternaljobappendFacade parameter=model#model#setpredefinemodel#GEN_MW_P_InternalJobAppend_Create_From_InternalJobDelivery[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateInternalJobAppend condition=[RTV]AutoCreateInternalJobAppend[ERTV] != null [AND] [RT]AutoCreateInternalJobAppend[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]AutoCreateInternalJobAppend[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active
```

- mapping [GEN_MW_P_InternalJobAppend_Create_From_InternalJobDelivery](../../mappings/GEN_MW_P_InternalJobAppend_Create_From_InternalJobDelivery.md) - จาก `-` → `Internaljobappend`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MW_InternalJobRequest.xml`

```
bpbd-view
  businessprocess name=GEN_MW_InternalJobRequest
```

## ตัวกรอง worklist

`GEN_MW_InternalJobRequest.xml`

```
workflow-filter
  business-process name=GEN_MW_InternalJobRequest
    flows
      flow flow-id=1
        filter-attribute doc-id=1001
          filter-attribute-member businessdocument-from=IJQ data-type=red.inf.internaljobrequest.internaljobrequest.InternaljobrequestModel flow-destination=4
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
              attribute data-from=txNo data-type=java.lang.String description=เลขที่เอกสาร search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String description=เลขที่อ้างอิง search-field=v2
              attribute data-from=issue_byName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute description=ลูกค้า search-field=v4
              attribute data-from=assign_toName data-type=java.lang.String description=เสนอ search-field=v5
              attribute data-from=subject data-type=java.lang.String description=เรื่อง search-field=v6
              attribute description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เอกสาร search-field=v12
      flow flow-id=7
      flow flow-id=5
        filter-attribute doc-id=1005
          filter-attribute-member businessdocument-from=IJD data-type=red.inf.internaljobdelivery.internaljobdelivery.InternaljobdeliveryModel flow-destination=7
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
              attribute data-from=txNo data-type=java.lang.String description=เลขที่เอกสาร search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String description=เลขที่อ้างอิง search-field=v2
              attribute data-from=send_byName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute data-from=send_toName data-type=java.lang.String description=เสนอ search-field=v4
              attribute search-field=v5
              attribute data-from=subject data-type=java.lang.String description=เรื่อง search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เอกสาร search-field=v12
      flow flow-id=4
        filter-attribute doc-id=1004
          filter-attribute-member businessdocument-from=IJQ data-type=red.inf.internaljobrequest.internaljobrequest.InternaljobrequestModel flow-destination=5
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
              attribute data-from=txNo data-type=java.lang.String description=เลขที่เอกสาร search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String description=เลขที่อ้างอิง search-field=v2
              attribute data-from=issue_byName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute search-field=v4
              attribute data-from=assign_toName data-type=java.lang.String description=เสนอ search-field=v5
              attribute data-from=subject data-type=java.lang.String description=เรื่อง search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เอกสาร search-field=v12
      flow flow-id=8
        filter-attribute doc-id=1008
          filter-attribute-member businessdocument-from=IJA data-type=red.inf.internaljobappend.internaljobappend.InternaljobappendModel flow-destination=9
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
              attribute data-from=txNo data-type=java.lang.String description=เลขที่เอกสาร search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String description=เลขที่อ้างอิง search-field=v2
              attribute data-from=issue_byName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute data-from=assign_toName data-type=java.lang.String description=เสนอ search-field=v4
              attribute search-field=v5
              attribute data-from=subject data-type=java.lang.String description=เรื่อง search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เอกสาร search-field=v12
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MW_InternalJobRequest.xml`
- accept: roles `REDField` → flow 4|user|IJQ.user_destination,5|user|IJQ.user_destination,7|user|IJD.user_owner,9|user|IJA.user_destination
- accept: roles `AUTOACTION__member` → flow 3
- accept: roles `PD_Job_Track` → flow 1

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_MW_InternalJobRequest.xml`
- accept: roles `Super_GEN_MW_InternalJobRequest_A1_U` → flow 1,300005,300006,3000011,3000012,300009
- accept: roles `Super_GEN_MW_InternalJobRequest_A5_U` → flow 5,300005,300006,3000011,3000012,300009
- accept: roles `Super_SUPER_FLOW` → flow 1,5,300005,300006,3000011,3000012,300009

### สายอนุมัติ (approvebranchinfo) — `GEN_MW_InternalJobRequest.xml`
```
approve-branchinfo
  businessprocess name=GEN_MW_InternalJobRequest
    flows
      flow flow-id=4
        branchinfos
          branchinfo caption=รับงานที่แจ้งขอ name=approve orderno=1 value=approve
          branchinfo caption=ไม่รับงานแจ้งขอ name=unApprove orderno=2 value=unApprove
      flow flow-id=7
        branchinfos
          branchinfo caption=ของานเพิ่มเติม name=approve orderno=1 value=approve
          branchinfo caption=ยืนยันรับและปิดงาน name=unApprove orderno=2 value=unApprove
```

