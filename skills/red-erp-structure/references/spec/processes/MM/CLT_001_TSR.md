# BP CLT_001_TSR

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_001_TSR.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== CLT_001_TSR [null]
  [1] newfrom | act=newFrom | src=DC([INITIAL]) | scr=DC/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### F_32_02_02_Collective_Confirm

```
action-handler-ejbs name=F_32_02_02_Collective_Confirm
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_02_Collective_Confirm","DoccontrolFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DoccontrolFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=CONFIRM_DOC
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=CONFIRM_DOC facade=DoccontrolFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_32_02_02_Collective_Confirm[RT]returnactionmain[ERT]
```

- mapping [F_32_02_02_Collective_Confirm](../../mappings/F_32_02_02_Collective_Confirm.md) - จาก `-` → `Doccontrol`

## มุมมองเอกสารใน BP (bpbdview)

`CLT_001_TSR.xml`

```
bpbd-view
  businessprocess name=CLT_001_TSR
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_001_TSR.xml`
- accept: roles `BS_by_system` → flow 1
- accept: roles `Super_CLT_001_TSR_A1` → flow 300003,1
- accept: roles `Super_CLT_001_TSR_A2` → flow 300003,2
- accept: roles `Super_SUPER_FLOW` → flow 300003,1,2

