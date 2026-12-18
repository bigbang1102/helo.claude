# BP GEN_Reminder

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_Reminder.xml`
- โมดูล: PROJECT

## ขั้นตอน (flow)

```
== GEN_Reminder [Reminder]
  [1] Create Reminder | act=newFrom | src=REM([INITIAL]) | scr=REM/create | ejb=ReminderFacade.create
  [2] waitstate | act=waitstate | src=REM(new) | scr=/ | ejb=WFControllerFacade.waitstate
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_Reminder.xml`

```
bpbd-view
  businessprocess name=GEN_Reminder
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_Reminder.xml`
- accept: roles `CRM_crmuser` → flow 1

