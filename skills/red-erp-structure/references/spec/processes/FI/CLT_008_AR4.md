# BP CLT_008_AR4

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_008_AR4.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== CLT_008_AR4 [null]
  [1] newfrom | act=newFrom | src=DC1([INITIAL]),AR4(wait)@GEN_FI_005_AR4,AR4(wait1)@GEN_FI_005_AR4,AR4(wait2)@GEN_FI_005_AR4 | scr=DC1/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC1(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [5] confirm | act=confirm | src=DC1(wait),DC1(wait),DC1(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [4] confirm | act=confirm | src=DC1(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### F_32_02_02_Collective_Confirm_sequence

```
action-handler-ejbs name=F_32_02_02_Collective_Confirm_sequence
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_02_Collective_Confirm_sequence","DoccontrolFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DoccontrolFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=CONFIRM_DOC
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=CONFIRM_DOC facade=DoccontrolFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_32_02_02_Collective_Confirm_sequence[RT]returnactionmain[ERT]
```

- mapping [F_32_02_02_Collective_Confirm_sequence](../../mappings/F_32_02_02_Collective_Confirm_sequence.md) - จาก `-` → `Doccontrol`

### F_32_02_01_Collective_Update_Sequence

```
action-handler-ejbs name=F_32_02_01_Collective_Update_Sequence
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=updateDoccontrolSequence parameter-list=paramP_1 orderno=2 returnkey=Update_Doc
```

stringlist:
```
handler-ejbs
  handler-ejb action=updateDoccontrolSequence actionname=Update_Doc facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
```


## มุมมองเอกสารใน BP (bpbdview)

`CLT_008_AR4.xml`

```
bpbd-view
  businessprocess name=CLT_008_AR4
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_008_AR4.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,5,300005,300006,300007,300008,300009,3000010
- accept: roles `BS_by_system` → flow 2,5
- accept: roles `Super_CLT_008_AR4_A1` → flow 300005,300006,300007,300008,300009,3000010,1
- accept: roles `Super_CLT_008_AR4_A2` → flow 300005,300006,300007,300008,300009,3000010,2
- accept: roles `Super_CLT_008_AR4_A4` → flow 300005,300006,300007,300008,300009,3000010,4
- accept: roles `Super_CLT_008_AR4_A5` → flow 300005,300006,300007,300008,300009,3000010,5
- accept: roles `Super_GEN_CR_008_AR4_A1` → flow 1,300005,300006,300007,300008,300009,3000010
- accept: roles `Super_GEN_CR_008_AR4_A2` → flow 2,300005,300006,300007,300008,300009,3000010
- accept: roles `Super_SUPER_FLOW` → flow 1,2,5,4,300005,300006,300007,300008,300009,3000010

