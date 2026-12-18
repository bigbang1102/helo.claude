# BP CLT_033_AP6

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_033_AP6.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== CLT_033_AP6 [null]
  [1] newfrom | act=newFrom | src=DC1([INITIAL]),AP6(wait)@GEN_FI_001_AP6,AP6(wait1)@GEN_FI_001_AP6,AP6(wait2)@GEN_FI_001_AP6 | scr=DC1/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [4] รอยืนยัน | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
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

### F_32_02_01_Collective_Update

```
action-handler-ejbs name=F_32_02_01_Collective_Update
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=updateDoccontrol parameter-list=paramP_1 orderno=2 returnkey=Update_Doc
```

stringlist:
```
handler-ejbs
  handler-ejb action=updateDoccontrol actionname=Update_Doc facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
```



## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_033_AP6.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 300005,300006,300007,300008,300009,3000010,5,2
- accept: roles `BS_by_system` → flow 2,5
- accept: roles `Super_SUPER_FLOW` → flow 300005,300006,300007,300008,300009,3000010,1,4

