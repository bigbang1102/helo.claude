# BP GEN_GGW_CUSTOMERMargin_GOLD

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_GGW_CUSTOMERMargin_GOLD.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_GGW_CUSTOMERMargin_GOLD [null]
  [1] สร้างเอกสารจัดการวงเงิน (ทอง) | act=newFrom | src=CMGG([INITIAL]),KYC(active)@GEN_GGW_KYCCorporaTion,KYC(active)@GEN_GGW_KYCCorporaTion_2level | scr=CMGG/create | ejb=GgwcustomermarginFacade.create
  [3] auto ยืนยันเอกสารจัดการวงเงิน (ทอง) | act=confirm | src=CMGG(new) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [4] อนุมัติเอกสารจัดการวงเงิน (ทองระดับ 1) | act=confirm | src=CMGG(wait1) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [11] ไม่อนุมัติเอกสารจัดการวงเงิน (ทองระดับ 1) | act=confirm | src=CMGG(wait1) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [10] อนุมัติเอกสารจัดการวงเงิน (ทองระดับ 2) | act=confirm | src=CMGG(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [15] ไม่อนุมัติเอกสารจัดการวงเงิน (ทองระดับ 2) | act=confirm | src=CMGG(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_GGW_M_CUSTOMERMargin_GOLD_unApprove

```
action-handler-ejbs name=GEN_GGW_M_CUSTOMERMargin_GOLD_unApprove
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_CUSTOMERMargin_MONEY_clearGrItem","GgwcustomermarginFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GrItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=delGrItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_CUSTOMERMargin_MONEY_clearGiItem","GgwcustomermarginFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GiItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=delGitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue1","GgwcustomermarginFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GrItem").size()>0 || ::RED:DATAFROM::.getProperty("GiItem").size()>0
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
  handler-ejb action=update actionname=delGrItem condition=[RT]returnactionmain[ERT].getProperty("GrItem").size()>0 facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#GEN_GGW_CUSTOMERMargin_MONEY_clearGrItem[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=delGitem condition=[RT]returnactionmain[ERT].getProperty("GiItem").size()>0 facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#GEN_GGW_CUSTOMERMargin_MONEY_clearGiItem[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=sumHeader condition=[RT]returnactionmain[ERT].getProperty("GrItem").size()>0 [OR] [RT]returnactionmain[ERT].getProperty("GiItem").size()>0 facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("flow_refdocno")$*$model#model#setpredefinemodel#GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue1[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=active3 condition=red.plugin.core.KYCCorporation.checkCMGIstatus([RT]returnactionmain[ERT],"unapprove").equals("active3") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT],"flow_refdoctype:refTxType|flow_refdocno:refTxNo","")$*$state#string#Const#active3
  handler-ejb action=changeStateWFDIList actionname=cancel1 condition=red.plugin.core.KYCCorporation.checkCMGIstatus([RT]returnactionmain[ERT],"unapprove").equals("cancel1") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT],"flow_refdoctype:refTxType|flow_refdocno:refTxNo","")$*$state#string#Const#cancel1
  handler-ejb action=changeStateWFDIList actionname=active condition=red.plugin.core.KYCCorporation.checkCMGIstatus([RT]returnactionmain[ERT],"unapprove").equals("active") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT],"flow_refdoctype:refTxType|flow_refdocno:refTxNo","")$*$state#string#Const#active
```

- mapping [GEN_GGW_CUSTOMERMargin_MONEY_clearGrItem](../../mappings/GEN_GGW_CUSTOMERMargin_MONEY_clearGrItem.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_CUSTOMERMargin_MONEY_clearGiItem](../../mappings/GEN_GGW_CUSTOMERMargin_MONEY_clearGiItem.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue1](../../mappings/GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue1.md) - จาก `-` → `Ggwcustomermargin`

### GEN_GGW_M_CUSTOMERMargin_GOLD_Approve

```
action-handler-ejbs name=GEN_GGW_M_CUSTOMERMargin_GOLD_Approve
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_GGW_CUSTOMERMargin_GOLD.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,300005,300008,300009,3000010
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_GOLD_A1` → flow 300005,300008,300009,3000010,1
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_GOLD_A10` → flow 300005,300008,300009,3000010,10
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_GOLD_A11` → flow 300005,300008,300009,3000010,11
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_GOLD_A15` → flow 300005,300008,300009,3000010,15
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_GOLD_A4` → flow 300005,300008,300009,3000010,4
- accept: roles `Super_SUPER_FLOW` → flow 4,11,1,10,15,300005,300008,300009,3000010

