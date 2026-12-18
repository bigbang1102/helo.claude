# BP GEN_GGW_CUSTOMERMargin_MONEY

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_GGW_CUSTOMERMargin_MONEY.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_GGW_CUSTOMERMargin_MONEY [null]
  [1] สร้างเอกสารจัดการวงเงิน (เงิน) | act=newFrom | src=CMGC([INITIAL]),KYC(active)@GEN_GGW_KYCCorporaTion,KYC(active)@GEN_GGW_KYCCorporaTion_2level | scr=CMGC/create | ejb=GgwcustomermarginFacade.create
  [3] auto ยืนยันเอกสารจัดการวงเงิน (เงิน) | act=confirm | src=CMGC(new) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [4] อนุมัติเอกสารจัดการวงเงิน (เงินระดับ 1) | act=confirm | src=CMGC(wait1) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [11] ไม่อนุมัติเอกสารจัดการวงเงิน (เงินระดับ 1) | act=confirm | src=CMGC(wait1) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [10] อนุมัติเอกสารจัดการวงเงิน (เงินระดับ 2) | act=confirm | src=CMGC(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [15] ไม่อนุมัติเอกสารจัดการวงเงิน (เงินระดับ 2) | act=confirm | src=CMGC(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_GGW_M_CUSTOMERMargin_MONEY_unApprove

```
action-handler-ejbs name=GEN_GGW_M_CUSTOMERMargin_MONEY_unApprove
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_CUSTOMERMargin_MONEY_clearRvItem","GgwcustomermarginFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("RvItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=delRvItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_CUSTOMERMargin_MONEY_clearPvItem","GgwcustomermarginFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PvItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=delPvItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue1","GgwcustomermarginFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("RvItem").size()>0 || ::RED:DATAFROM::.getProperty("PvItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=sumHeader
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::,"flow_refdoctype:refTxType|flow_refdocno:refTxNo","")}
      process ⇒ $P..{"state_4",new String("active3")}
    and-condition
      condition ⇒ red.plugin.core.KYCCorporation.checkCMGIstatus(::RED:DATAFROM::,"unapprove").equals("active3")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::,"flow_refdoctype:refTxType|flow_refdocno:refTxNo","")}
      process ⇒ $P..{"state_5",new String("cancel1")}
    and-condition
      condition ⇒ red.plugin.core.KYCCorporation.checkCMGIstatus(::RED:DATAFROM::,"unapprove").equals("cancel1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=cancel1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::,"flow_refdoctype:refTxType|flow_refdocno:refTxNo","")}
      process ⇒ $P..{"state_6",new String("active")}
    and-condition
      condition ⇒ red.plugin.core.KYCCorporation.checkCMGIstatus(::RED:DATAFROM::,"unapprove").equals("active")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=active
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=delRvItem condition=[RT]returnactionmain[ERT].getProperty("RvItem").size()>0 facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#GEN_GGW_CUSTOMERMargin_MONEY_clearRvItem[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=delPvItem condition=[RT]returnactionmain[ERT].getProperty("PvItem").size()>0 facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#GEN_GGW_CUSTOMERMargin_MONEY_clearPvItem[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=sumHeader condition=[RT]returnactionmain[ERT].getProperty("RvItem").size()>0 [OR] [RT]returnactionmain[ERT].getProperty("PvItem").size()>0 facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("flow_refdocno")$*$model#model#setpredefinemodel#GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue1[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=active3 condition=red.plugin.core.KYCCorporation.checkCMGIstatus([RT]returnactionmain[ERT],"unapprove").equals("active3") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT],"flow_refdoctype:refTxType|flow_refdocno:refTxNo","")$*$state#string#Const#active3
  handler-ejb action=changeStateWFDIList actionname=cancel1 condition=red.plugin.core.KYCCorporation.checkCMGIstatus([RT]returnactionmain[ERT],"unapprove").equals("cancel1") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT],"flow_refdoctype:refTxType|flow_refdocno:refTxNo","")$*$state#string#Const#cancel1
  handler-ejb action=changeStateWFDIList actionname=active condition=red.plugin.core.KYCCorporation.checkCMGIstatus([RT]returnactionmain[ERT],"unapprove").equals("active") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT],"flow_refdoctype:refTxType|flow_refdocno:refTxNo","")$*$state#string#Const#active
```

- mapping [GEN_GGW_CUSTOMERMargin_MONEY_clearRvItem](../../mappings/GEN_GGW_CUSTOMERMargin_MONEY_clearRvItem.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_CUSTOMERMargin_MONEY_clearPvItem](../../mappings/GEN_GGW_CUSTOMERMargin_MONEY_clearPvItem.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue1](../../mappings/GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue1.md) - จาก `-` → `Ggwcustomermargin`

### GEN_GGW_M_CUSTOMERMargin_MONEY_Approve

```
action-handler-ejbs name=GEN_GGW_M_CUSTOMERMargin_MONEY_Approve
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"flow_refdoctype:refTxType|flow_refdocno:refTxNo","")}
      process ⇒ $P..{"state_1",new String("active")}
    and-condition
      condition ⇒ red.plugin.core.KYCCorporation.checkCMGIstatus(::RED:DATAFROM::,"approve").equals("active")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::,"flow_refdoctype:refTxType|flow_refdocno:refTxNo","")}
      process ⇒ $P..{"state_2",new String("active3")}
    and-condition
      condition ⇒ red.plugin.core.KYCCorporation.checkCMGIstatus(::RED:DATAFROM::,"approve").equals("active3")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active3
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=active condition=red.plugin.core.KYCCorporation.checkCMGIstatus([RT]returnactionmain[ERT],"approve").equals("active") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT],"flow_refdoctype:refTxType|flow_refdocno:refTxNo","")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=active3 condition=red.plugin.core.KYCCorporation.checkCMGIstatus([RT]returnactionmain[ERT],"approve").equals("active3") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT],"flow_refdoctype:refTxType|flow_refdocno:refTxNo","")$*$state#string#Const#active3
```



## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_GGW_CUSTOMERMargin_MONEY.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,300005,300008,300009,3000010
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_MONEY_A1` → flow 300005,300008,300009,3000010,1
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_MONEY_A10` → flow 300005,300008,300009,3000010,10
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_MONEY_A11` → flow 300005,300008,300009,3000010,11
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_MONEY_A15` → flow 300005,300008,300009,3000010,15
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_MONEY_A4` → flow 300005,300008,300009,3000010,4
- accept: roles `Super_SUPER_FLOW` → flow 1,4,11,10,15,300005,300008,300009,3000010

