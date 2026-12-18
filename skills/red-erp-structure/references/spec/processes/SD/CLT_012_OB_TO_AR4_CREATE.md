# BP CLT_012_OB_TO_AR4_CREATE

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CLT_012_OB_TO_AR4_CREATE.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== CLT_012_OB_TO_AR4_CREATE [null]
  [1] newfrom | act=newFrom | src=DC2([INITIAL]),OB(active2)@GEN_SD_002_Outbound,OB(active2P)@GEN_SD_002_Outbound,OB(active1)@GEN_SD_002_Outbound | scr=DC2/create | ejb=DoccontrolFacade.create
  [2] confirm | act=confirm | src=DC2(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [4] confirm | act=confirm | src=DC2(wait),DC2(wait),DC2(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [6] confirm | act=confirm | src=DC2(wait3) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### CLT_01_01_Changestate_by_DC_confirm

```
action-handler-ejbs name=CLT_01_01_Changestate_by_DC_confirm
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("DocumentItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_1",new String("waitDCtoConfirm")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangestateDCtoConfirm
```


### F_32_02_20_Create_AR4_By_OB_List

```
action-handler-ejbs name=F_32_02_20_Create_AR4_By_OB_List
  industry-sector ⇒ AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_15_Create_AR_By_OB_List","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateAR4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("ArFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_005_AR4")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=changeState_AR4
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=CreateAR4 facade=ArFacade parameter=model#model#setpredefinemodel#F_32_02_15_Create_AR_By_OB_List[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=changeState_AR4 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("ArFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR4
```

- mapping [F_32_02_15_Create_AR_By_OB_List](../../mappings/F_32_02_15_Create_AR_By_OB_List.md) - จาก `-` → `Ar`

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


## มุมมองเอกสารใน BP (bpbdview)

`CLT_012_OB_TO_AR4_CREATE.xml`

```
bpbd-view
  businessprocess name=CLT_012_OB_TO_AR4_CREATE
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CLT_012_OB_TO_AR4_CREATE.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,4,300005,300006,300007,300008,300009,3000010
- accept: roles `BS_by_system` → flow 2,4
- accept: roles `Super_CLT_012_OB_TO_AR4_CREATE_A1` → flow 1,300005,300006,300007,300008,300009,3000010
- accept: roles `Super_CLT_012_OB_TO_AR4_CREATE_A2` → flow 2,300005,300006,300007,300008,300009,3000010
- accept: roles `Super_CLT_012_OB_TO_AR4_CREATE_A4` → flow 4,300005,300006,300007,300008,300009,3000010
- accept: roles `Super_CLT_012_OB_TO_AR4_CREATE_A6` → flow 6,300005,300006,300007,300008,300009,3000010
- accept: roles `Super_GEN_CR_012_OB_TO_AR4_CREATE_A1` → flow 1,6,300005,300006,300007,300008,300009,3000010
- accept: roles `Super_GEN_CR_012_OB_TO_AR4_CREATE_A2` → flow 1,6,300005,300006,300007,300008,300009,3000010
- accept: roles `Super_SUPER_FLOW` → flow 1,2,4,6,300005,300006,300007,300008,300009,3000010

