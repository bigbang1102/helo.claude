# BP GEN_FI_006_RV

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_006_RV.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_006_RV [General]
  [1] สร้างใบรับเงิน | act=newFrom | src=RV([INITIAL]),AR3(active)@GEN_FI_005_AR3,AR3(activeP)@GEN_FI_005_AR3,AR1(active1)@GEN_FI_005_AR1,AR1(active1P)@GEN_FI_005_AR1,AR6(active)@GEN_FI_005_AR6,AR6(activeP)@GEN_FI_005_AR6,CLR(active)@GEN_FI_007_CLR,AR7(active)@GEN_FI_005_AR7,AR7(activeP)@GEN_FI_005_AR7,AP5(active1)@GEN_FI_001_AP5,AP5(active1P)@GEN_FI_001_AP5,AR4(active1)@GEN_FI_005_AR4,AR4(active1P)@GEN_FI_005_AR4,AR2(active)@GEN_FI_005_AR2,AR2(activeP)@GEN_FI_005_AR2,AP1(success1)@GEN_FI_001_AP1,AP5(activeP)@GEN_FI_001_AP5,NTG(active2)@GEN_GGW_NettingTrade | scr=RV/create | ejb=RvFacade.create,RvFacade.update
  [2] ยืนยันใบรับเงิน | act=confirm | src=RV(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,RvFacade.getWFDIReferenceList,RvFacade.update,PluginControllerFacade.UpdateAPNettingAllUndo
  [4] ยืนยันใบรับเงิน | act=confirm | src=RV(new1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PluginControllerFacade.UpdateAPNettingAllUndo,RvFacade.getWFDIReferenceList,PluginControllerFacade.UpdateAPNettingAll
  [11] แก้ไขใบรับเงิน | act=update | src=RV(new1) | scr=RV/create | ejb=RvFacade.update
  [5] รอปรับปรุงหนี้ | act=waitstate | src=RV(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] รอบันทึกรายการภาษี | act=waitstate | src=RV(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] รอ BankReconcile | act=waitstate | src=RV(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [8] รอบันทึกรายการลงบัญชี | act=waitstate | src=RV(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [9] บันทึกรายตัว | act=waitstate | src=RV(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [13] แก้ไขเลขที่ใบภาษีเงินได้หัก ณ ที่จ่าย | act=update | src=RV(active2) | scr=RV/create | ejb=RvFacade.update
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_M_Update_AR_notUNDO

```
action-handler-ejbs name=GEN_FI_M_Update_AR_notUNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($ITEM.{\"flow_refdoctype\"}.equals(\"AR2\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR3\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR6\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR7\"))")}
      process ⇒ $P..{"state_1",new String("activeP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR4\"))")}
      process ⇒ $P..{"state_2",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active1P
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=activeP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($ITEM.{\"flow_refdoctype\"}.equals(\"AR2\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR3\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR6\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR7\"))")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=active1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR4\"))")$*$state#string#Const#active1P
```


### GEN_FI_M_Update_AR_From_RV_notSAME

```
action-handler-ejbs name=GEN_FI_M_Update_AR_From_RV_notSAME
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AR_From_RV_notSAME","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_148802937649896
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AP5\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AP_From_PV_notSAME","ApFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AP5\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=RED_148803085500261
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_148802937649896 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AR_From_RV_notSAME[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=RED_148803085500261 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AP5\")[OR]$ITEM.{\"flow_refdoctype\"}.equals(\"AP1\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AP_From_PV_notSAME[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_Update_AR_From_RV_notSAME](../../mappings/GEN_FI_P_Update_AR_From_RV_notSAME.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_Update_AP_From_PV_notSAME](../../mappings/GEN_FI_P_Update_AP_From_PV_notSAME.md) - จาก `-` → `Ap`

### GEN_FI_RV_Update_PTX_AP5

```
action-handler-ejbs name=GEN_FI_RV_Update_PTX_AP5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_RV_Update_PTX_AP5","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_148827509455574
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_148827509455574 condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#GEN_FI_RV_Update_PTX_AP5[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_RV_Update_PTX_AP5](../../mappings/GEN_FI_RV_Update_PTX_AP5.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_FI_RV_BeforeConfirm_update_AR5

```
action-handler-ejbs name=GEN_FI_RV_BeforeConfirm_update_AR5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_RV_BeforeConfirm_update_AR5","ArFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_148827883511042
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_148827883511042 condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))")$*$model#model#setpredefinemodel#GEN_FI_RV_BeforeConfirm_update_AR5[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_RV_BeforeConfirm_update_AR5](../../mappings/GEN_FI_RV_BeforeConfirm_update_AR5.md) - จาก `-` → `Ar`

### GEN_FI_M_RV_Update_APNetting_staus2

```
action-handler-ejbs name=GEN_FI_M_RV_Update_APNetting_staus2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ARAPNettingItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && !$ITEM.{\"flow_refdoctype\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_RV_Update_APNetting_staus2","ApFacade",LIST(::RED:DATAFROM::.getProperty("ARAPNettingItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && !$ITEM.{\"flow_refdoctype\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARAPNettingItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateAP_status2
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateAP_status2 condition=[RT]returnactionmain[ERT].getProperty("ARAPNettingItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ARAPNettingItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] !$ITEM.{\"flow_refdoctype\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_RV_Update_APNetting_staus2[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_RV_Update_APNetting_staus2](../../mappings/GEN_FI_P_RV_Update_APNetting_staus2.md) - จาก `-` → `Ap`

### GEN_FI_M_Update_AR_notUNDO_UNDO

```
action-handler-ejbs name=GEN_FI_M_Update_AR_notUNDO_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR2\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR3\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR6\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR7\"))")}
      process ⇒ $P..{"state_1",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR4\"))")}
      process ⇒ $P..{"state_2",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active1
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=active condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AR2\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR3\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR6\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR7\"))")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR4\"))")$*$state#string#Const#active1
```


### GEN_FI_M_Update_AR_From_RV_notSAME_undo

```
action-handler-ejbs name=GEN_FI_M_Update_AR_From_RV_notSAME_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AR_From_RV_notSAME_undo","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_148802942193950
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AP5\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AP_From_PV_notSAME_undo","ApFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AP5\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=RED_148803094212223
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_148802942193950 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AR_From_RV_notSAME_undo[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=RED_148803094212223 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AP5\")[OR]$ITEM.{\"flow_refdoctype\"}.equals(\"AP1\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AP_From_PV_notSAME_undo[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_Update_AR_From_RV_notSAME_undo](../../mappings/GEN_FI_P_Update_AR_From_RV_notSAME_undo.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_Update_AP_From_PV_notSAME_undo](../../mappings/GEN_FI_P_Update_AP_From_PV_notSAME_undo.md) - จาก `-` → `Ap`

### GEN_FI_RV_Update_PTX_AP5_UNDO

```
action-handler-ejbs name=GEN_FI_RV_Update_PTX_AP5_UNDO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_RV_Update_PTX_AP5_UNDO","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_14882752700747
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_14882752700747 condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#GEN_FI_RV_Update_PTX_AP5_UNDO[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_RV_Update_PTX_AP5_UNDO](../../mappings/GEN_FI_RV_Update_PTX_AP5_UNDO.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_FI_RV_BeforeConfirm_update_AR5_undo

```
action-handler-ejbs name=GEN_FI_RV_BeforeConfirm_update_AR5_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_RV_BeforeConfirm_update_AR5_undo","ArFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_148827896433430
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_148827896433430 condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))")$*$model#model#setpredefinemodel#GEN_FI_RV_BeforeConfirm_update_AR5_undo[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_RV_BeforeConfirm_update_AR5_undo](../../mappings/GEN_FI_RV_BeforeConfirm_update_AR5_undo.md) - จาก `-` → `Ar`

### GEN_FI_M_RV_Update_APNetting_staus2_undo

```
action-handler-ejbs name=GEN_FI_M_RV_Update_APNetting_staus2_undo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ARAPNettingItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && !$ITEM.{\"flow_refdoctype\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_RV_Update_APNetting_staus2_undo","ApFacade",LIST(::RED:DATAFROM::.getProperty("ARAPNettingItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && !$ITEM.{\"flow_refdoctype\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARAPNettingItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateAP_status1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateAP_status1 condition=[RT]returnactionmain[ERT].getProperty("ARAPNettingItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ARAPNettingItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] !$ITEM.{\"flow_refdoctype\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_RV_Update_APNetting_staus2_undo[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_RV_Update_APNetting_staus2_undo](../../mappings/GEN_FI_P_RV_Update_APNetting_staus2_undo.md) - จาก `-` → `Ap`

### GEN_FI_M_Update_Payment_From_RV_UNDO

```
action-handler-ejbs name=GEN_FI_M_Update_Payment_From_RV_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AR_From_RV_UNDO","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_AR_Material
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\") || $ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_AR_INVOICEITEM_BY_RV_UNDO","ArFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\") || $ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR1"),"netamount_after_vat")!=0 || GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR3"),"netamount_after_vat")!=0 || GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR4"),"netamount_after_vat")!=0 || GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR6"),"netamount_after_vat")!=0 || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=AR_invoiceitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_UNDO","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR1"),"netamount_after_vat")!=0 || GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR3"),"netamount_after_vat")!=0 || GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR4"),"netamount_after_vat")!=0 || GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR6"),"netamount_after_vat")!=0 || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=STX_Header
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_08_RV_update_MatPay_amount_UNDO","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR1"),"netamount_after_vat")!=0 || GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR3"),"netamount_after_vat")!=0 || GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR4"),"netamount_after_vat")!=0 || GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR6"),"netamount_after_vat")!=0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=STX_MaterialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($ITEM.{\"flow_refdoctype\"}.equals(\"AR2\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR3\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR6\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR7\") || $ITEM.{\"flow_refdoctype\"}.equals(\"CLR\")) && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")!=0")}
      process ⇒ $P..{"state_5",new String("activeP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=AR_activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($ITEM.{\"flow_refdoctype\"}.equals(\"AR2\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR3\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR6\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR7\") || $ITEM.{\"flow_refdoctype\"}.equals(\"CLR\")) && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0")}
      process ⇒ $P..{"state_6",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=AR_active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR4\")) && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")!=0")}
      process ⇒ $P..{"state_7",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=Ar_active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR4\")) && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0")}
      process ⇒ $P..{"state_8",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=AP_active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_9",LIST(::RED:DATAFROM::.getProperty("CLRItem"),"taxinvoice_txno:txNo:key","!$ITEM.{\"taxinvoice_txno\"}.equals(\"\") && ($ITEM.{\"taxinvoice_txno\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_CLR_undo","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CLRItem"),"taxinvoice_txno:txNo:key","!$ITEM.{\"taxinvoice_txno\"}.equals(\"\") && ($ITEM.{\"taxinvoice_txno\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_9|model_9 orderno=10 returnkey=STX_header_CLR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_10",LIST(::RED:DATAFROM::.getProperty("CLRItem"),"taxinvoice_txno:txNo:key","!$ITEM.{\"taxinvoice_txno\"}.equals(\"\") && ($ITEM.{\"taxinvoice_txno\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_10",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_08_RV_update_MatPay_amount_CLR_undo","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CLRItem"),"taxinvoice_txno:txNo:key","!$ITEM.{\"taxinvoice_txno\"}.equals(\"\") && ($ITEM.{\"taxinvoice_txno\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_10|model_10 orderno=11 returnkey=STX_material_CLR
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_AR_Material condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AR_From_RV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=AR_invoiceitem condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR1"),"netamount_after_vat")!=0 [OR] GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR3"),"netamount_after_vat")!=0 [OR] GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR4"),"netamount_after_vat")!=0 [OR] GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR6"),"netamount_after_vat")!=0 [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR")) facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\") [OR] $ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_AR_INVOICEITEM_BY_RV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=STX_Header condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR1"),"netamount_after_vat")!=0 [OR] GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR3"),"netamount_after_vat")!=0 [OR] GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR4"),"netamount_after_vat")!=0 [OR] GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR6"),"netamount_after_vat")!=0 [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR")) facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=STX_MaterialItem condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR1"),"netamount_after_vat")!=0 [OR] GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR3"),"netamount_after_vat")!=0 [OR] GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR4"),"netamount_after_vat")!=0 [OR] GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("flow_refdoctype","AR6"),"netamount_after_vat")!=0) facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#F_32_02_08_RV_update_MatPay_amount_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=AR_activeP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($ITEM.{\"flow_refdoctype\"}.equals(\"AR2\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR3\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR6\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR7\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"CLR\")) [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")!=0")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=AR_active condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($ITEM.{\"flow_refdoctype\"}.equals(\"AR2\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR3\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR6\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR7\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"CLR\")) [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=Ar_active1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR4\")) [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")!=0")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=AP_active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") [OR] $ITEM.{\"flow_refdoctype\"}.equals(\"AR4\")) [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0")$*$state#string#Const#active1
  handler-ejb action=update actionname=STX_header_CLR condition=false facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CLRItem"),"taxinvoice_txno:txNo:key","!$ITEM.{\"taxinvoice_txno\"}.equals(\"\") [AND] ($ITEM.{\"taxinvoice_txno\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_CLR_undo[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=STX_material_CLR condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CLRItem"),"taxinvoice_txno:txNo:key","!$ITEM.{\"taxinvoice_txno\"}.equals(\"\") [AND] ($ITEM.{\"taxinvoice_txno\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#F_32_02_08_RV_update_MatPay_amount_CLR_undo[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_Update_AR_From_RV_UNDO](../../mappings/GEN_FI_P_Update_AR_From_RV_UNDO.md) - จาก `-` → `Ar`
- mapping [GEN_FI_UPDATE_AR_INVOICEITEM_BY_RV_UNDO](../../mappings/GEN_FI_UPDATE_AR_INVOICEITEM_BY_RV_UNDO.md) - จาก `-` → `Ar`
- mapping [GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_UNDO](../../mappings/GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_UNDO.md) - จาก `-` → `Salestaxinvoice`
- mapping [F_32_02_08_RV_update_MatPay_amount_UNDO](../../mappings/F_32_02_08_RV_update_MatPay_amount_UNDO.md) - จาก `-` → `Salestaxinvoice`
- mapping [GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_CLR_undo](../../mappings/GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_CLR_undo.md) - จาก `-` → `Salestaxinvoice`
- mapping [F_32_02_08_RV_update_MatPay_amount_CLR_undo](../../mappings/F_32_02_08_RV_update_MatPay_amount_CLR_undo.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_FTM_008_PV_CREATE_ARM_UNDO

```
action-handler-ejbs name=GEN_FI_FTM_008_PV_CREATE_ARM_UNDO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM rvrv a, armediumarmedium b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_006_RV_AUTO_CREATE_ARM").equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=cancel_ARM
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=cancel_ARM condition=$VG.getString("GEN_FI_006_RV_AUTO_CREATE_ARM").equals("Y") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM rvrv a, armediumarmedium b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")$*$state#string#Const#cancel
```


### GEN_FI_M_RV_UPDATE_STX_UNDO

```
action-handler-ejbs name=GEN_FI_M_RV_UPDATE_STX_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_RV_UPDATE_STX_UNDO","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_settleSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_03_Update_payAmount_STX_from_PV_UNDO","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update_payamountSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_PayAmount_STX_byCN_UNDO","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_payMatitemSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_4",new String("activeTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_5",new String("activeS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=activeS
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_settleSTX condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")$*$model#model#setpredefinemodel#GEN_FI_RV_UPDATE_STX_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_payamountSTX condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")$*$model#model#setpredefinemodel#F_31_02_03_Update_payAmount_STX_from_PV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_payMatitemSTX condition=false facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_PayAmount_STX_byCN_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=activeTS condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")$*$state#string#Const#activeTS
  handler-ejb action=changeStateWFDIList actionname=activeS condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")$*$state#string#Const#activeS
```

- mapping [GEN_FI_RV_UPDATE_STX_UNDO](../../mappings/GEN_FI_RV_UPDATE_STX_UNDO.md) - จาก `-` → `Salestaxinvoice`
- mapping [F_31_02_03_Update_payAmount_STX_from_PV_UNDO](../../mappings/F_31_02_03_Update_payAmount_STX_from_PV_UNDO.md) - จาก `-` → `Salestaxinvoice`
- mapping [GEN_FI_P_Update_PayAmount_STX_byCN_UNDO](../../mappings/GEN_FI_P_Update_PayAmount_STX_byCN_UNDO.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_M_05_ChangeState_STX_UNDO

```
action-handler-ejbs name=GEN_FI_M_05_ChangeState_STX_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")}
      process ⇒ $P..{"state_1",new String("activeTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")}
      process ⇒ $P..{"state_2",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")}
      process ⇒ $P..{"state_3",new String("activeS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"success\")")}
      process ⇒ $P..{"state_4",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=activeTS condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")$*$state#string#Const#activeTS
  handler-ejb action=changeStateWFDIList actionname=activeT condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=activeS condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")$*$state#string#Const#activeS
  handler-ejb action=changeStateWFDIList actionname=active condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"success\")")$*$state#string#Const#active
```


### GEN_AC_M_GL_Reverse

```
action-handler-ejbs name=GEN_AC_M_GL_Reverse
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_LoadGltx","GltxFacade",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=cancel_GLTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Reverse","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GL_REVERSE_MODE")==null || $VG.getString("GL_REVERSE_MODE").equals("REVERSE")) && $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Negative","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GL_REVERSE_MODE").equals("NEGATIVE") && $RETURN_EXEC.{"LoadGltx"} != null) && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_5 orderno=6 returnkey=CreateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=ChangeStateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is not null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=success_revert_GLTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARU_LoadARU","ArsubledgerupdateFacade",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM arsubledgerupdatearsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=LoadARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_9",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=cancel_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_10",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=success_revert_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_11",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_ARU_Reverse","ArsubledgerupdateFacade",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_11 orderno=12 returnkey=CreateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_12",$CURRENTUSERID}
      process ⇒ $P..{"txType_12",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_12",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_12",new String("new")}
      process ⇒ $P..{"bpName_12",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_12|txType_12|txNo_12|state_12|bpName_12 orderno=13 returnkey=ChangeStateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_13",(new Integer(0))}
      process ⇒ $P..{"refList_13",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_13",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_13|refList_13|state_13 orderno=14 returnkey=success_revert_h_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_14",red.mapping.Model2ModelUtil.convert("ArsubledgerupdateModel","PostarsubledgerMovementModels",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_14 orderno=15 returnkey=Unpost_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_15",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_15",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APU_LoadAPU","ApsubledgerupdateFacade",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM apsubledgerupdateapsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=update parameter-list=oldTxNo_15|model_15 orderno=16 returnkey=LoadAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_16",(new Integer(0))}
      process ⇒ $P..{"refList_16",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_16",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_16|refList_16|state_16 orderno=17 returnkey=cancel_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_17",(new Integer(0))}
      process ⇒ $P..{"refList_17",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_17",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_17|refList_17|state_17 orderno=18 returnkey=success_revert_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_18",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_APU_Reverse","ApsubledgerupdateFacade",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_18 orderno=19 returnkey=CreateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_19",$CURRENTUSERID}
      process ⇒ $P..{"txType_19",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_19",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_19",new String("new")}
      process ⇒ $P..{"bpName_19",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_19|txType_19|txNo_19|state_19|bpName_19 orderno=20 returnkey=ChangeStateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_20",(new Integer(0))}
      process ⇒ $P..{"refList_20",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_20",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_20|refList_20|state_20 orderno=21 returnkey=success_revert_h_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_21",red.mapping.Model2ModelUtil.convert("ApsubledgerupdateModel","PostapsubledgerMovementModels",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_21 orderno=22 returnkey=UnPostAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_22",$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_22",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APSU_LoadAPSU","ApspecialsubledgerupdateFacade",$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM apspecialsubledgerupdateapspecialsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=update parameter-list=oldTxNo_22|model_22 orderno=23 returnkey=LoadAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_23",(new Integer(0))}
      process ⇒ $P..{"refList_23",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_23",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_23|refList_23|state_23 orderno=24 returnkey=cancel_APSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_24",(new Integer(0))}
      process ⇒ $P..{"refList_24",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_24",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_24|refList_24|state_24 orderno=25 returnkey=success_revert_APSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_25",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_APSU_Reverse","ApspecialsubledgerupdateFacade",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=create parameter-list=model_25 orderno=26 returnkey=CreateReverseAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_26",$CURRENTUSERID}
      process ⇒ $P..{"txType_26",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_26",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_26",new String("new")}
      process ⇒ $P..{"bpName_26",new String("GEN_FI_021_APSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_26|txType_26|txNo_26|state_26|bpName_26 orderno=27 returnkey=ChangeStateReverseAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_27",(new Integer(0))}
      process ⇒ $P..{"refList_27",LIST($F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_27",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_27|refList_27|state_27 orderno=28 returnkey=success_revert_h_APSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_28",red.mapping.Model2ModelUtil.convert("ApspecialsubledgerupdateModel","PostapspecialsubledgerMovementModels",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapspecialsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_28 orderno=29 returnkey=UnPostAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_29",$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_29",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARSU_LoadARSU","ArspecialsubledgerupdateFacade",$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM arspecialsubledgerupdatearspecialsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=update parameter-list=oldTxNo_29|model_29 orderno=30 returnkey=LoadARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_30",(new Integer(0))}
      process ⇒ $P..{"refList_30",LIST($F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_30",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_30|refList_30|state_30 orderno=31 returnkey=cancel_ARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_31",(new Integer(0))}
      process ⇒ $P..{"refList_31",LIST($F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_31",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_31|refList_31|state_31 orderno=32 returnkey=success_revert_ARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_32",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_ARSU_Reverse","ArspecialsubledgerupdateFacade",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=create parameter-list=model_32 orderno=33 returnkey=CreateReverseARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_33",$CURRENTUSERID}
      process ⇒ $P..{"txType_33",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_33",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_33",new String("new")}
      process ⇒ $P..{"bpName_33",new String("GEN_FI_022_ARSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_33|txType_33|txNo_33|state_33|bpName_33 orderno=34 returnkey=ChangeStateReverseARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_34",(new Integer(0))}
      process ⇒ $P..{"refList_34",LIST($F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_34",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_34|refList_34|state_34 orderno=35 returnkey=success_revert_h_ARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_35",red.mapping.Model2ModelUtil.convert("ArspecialsubledgerupdateModel","PostarspecialsubledgerMovementModels",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"LoadARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarspecialsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_35 orderno=36 returnkey=UnPostARSU
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadGltx condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=GltxFacade parameter=oldTxNo#String#System#$F.getModel("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_GL_LoadGltx[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_GLTX condition=[RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having gltxno is null and revert is null", "").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=create actionname=CreateReverseGltx condition=($VG.getString("GL_REVERSE_MODE")==null [OR] $VG.getString("GL_REVERSE_MODE").equals("REVERSE")) [AND] [RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0 facade=GltxFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_Gltx_Reverse[RT]LoadGltx[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseGltx condition=[RTV]CreateReverseGltx[ERTV] != null [AND] [RT]CreateReverseGltx[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseGltx[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseGltx[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=create actionname=CreateNegativeGltx condition=($VG.getString("GL_REVERSE_MODE").equals("NEGATIVE") [AND] [RTV]LoadGltx[ERTV] != null) [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0 facade=GltxFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_Gltx_Negative[RT]LoadGltx[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNegativeGltx condition=[RTV]CreateNegativeGltx[ERTV] != null [AND] [RT]CreateNegativeGltx[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateNegativeGltx[ERT].getString("txType")$*$txNo#string#System#[RT]CreateNegativeGltx[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=changeStateWFDIList actionname=success_revert_GLTX condition=[RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+"  group by a.txno having gltxno is not null", "").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=update actionname=LoadARU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM arsubledgerupdatearsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=ArsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_ARU_LoadARU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null  [AND] ![RT]LoadARU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=success_revert_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null  [AND] [RT]LoadARU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_ARU_Reverse[RT]LoadARU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseARU condition=[RTV]CreateReverseARU[ERTV] != null [AND] [RT]CreateReverseARU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseARU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseARU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=changeStateWFDIList actionname=success_revert_h_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=Unpost_ARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostarsubledgerFacade parameter=pendmodels#undefined#Model#ArsubledgerupdateModel2PostarsubledgerMovementModels[RT]LoadARU[ERT]
  handler-ejb action=update actionname=LoadAPU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM apsubledgerupdateapsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=ApsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_APU_LoadAPU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_APU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] ![RT]LoadAPU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=success_revert_APU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] [RT]LoadAPU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseAPU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ApsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_APU_Reverse[RT]LoadAPU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseAPU condition=[RTV]CreateReverseAPU[ERTV] != null [AND] [RT]CreateReverseAPU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseAPU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseAPU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_012_APUpdate
  handler-ejb action=changeStateWFDIList actionname=success_revert_h_APU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=UnPostAPU condition=[RTV]LoadAPU[ERTV] != null [AND] [RT]LoadAPU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostapsubledgerFacade parameter=pendmodels#undefined#Model#ApsubledgerupdateModel2PostapsubledgerMovementModels[RT]LoadAPU[ERT]
  handler-ejb action=update actionname=LoadAPSU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM apspecialsubledgerupdateapspecialsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=ApspecialsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ApspecialsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_APSU_LoadAPSU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_APSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] ![RT]LoadAPSU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=success_revert_APSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] [RT]LoadAPSU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseAPSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ApspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_APSU_Reverse[RT]LoadAPSU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseAPSU condition=[RTV]CreateReverseAPSU[ERTV] != null [AND] [RT]CreateReverseAPSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseAPSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseAPSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_021_APSpecialUpdate
  handler-ejb action=changeStateWFDIList actionname=success_revert_h_APSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadAPSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=UnPostAPSU condition=[RTV]LoadAPSU[ERTV] != null [AND] [RT]LoadAPSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostapspecialsubledgerFacade parameter=pendmodels#undefined#Model#ApspecialsubledgerupdateModel2PostapspecialsubledgerMovementModels[RT]LoadAPSU[ERT]
  handler-ejb action=update actionname=LoadARSU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM arspecialsubledgerupdatearspecialsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=ArspecialsubledgerupdateFacade parameter=oldTxNo#String#System#$F.getModel("ArspecialsubledgerupdateFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_ARSU_LoadARSU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_ARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] ![RT]LoadARSU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=success_revert_ARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] [RT]LoadARSU[ERT].getString("status").equals("success") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ArspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_ARSU_Reverse[RT]LoadARSU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseARSU condition=[RTV]CreateReverseARSU[ERTV] != null [AND] [RT]CreateReverseARSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseARSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseARSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_022_ARSpecialUpdate
  handler-ejb action=changeStateWFDIList actionname=success_revert_h_ARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARSU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=UnPostARSU condition=[RTV]LoadARSU[ERTV] != null [AND] [RT]LoadARSU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostarspecialsubledgerFacade parameter=pendmodels#undefined#Model#ArspecialsubledgerupdateModel2PostarspecialsubledgerMovementModels[RT]LoadARSU[ERT]
```

- mapping [GEN_AC_P_GL_LoadGltx](../../mappings/GEN_AC_P_GL_LoadGltx.md) - จาก `-` → `Gltx`
- mapping [GEN_AC_P_GL_Create_Gltx_Reverse](../../mappings/GEN_AC_P_GL_Create_Gltx_Reverse.md) - จาก `-` → `Gltx`
- mapping [GEN_AC_P_GL_Create_Gltx_Negative](../../mappings/GEN_AC_P_GL_Create_Gltx_Negative.md) - จาก `-` → `Gltx`
- mapping [GEN_AC_P_ARU_LoadARU](../../mappings/GEN_AC_P_ARU_LoadARU.md) - จาก `-` → `Arsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_ARU_Reverse](../../mappings/GEN_AC_P_GL_Create_ARU_Reverse.md) - จาก `-` → `Arsubledgerupdate`
- mapping [GEN_AC_P_APU_LoadAPU](../../mappings/GEN_AC_P_APU_LoadAPU.md) - จาก `-` → `Apsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_APU_Reverse](../../mappings/GEN_AC_P_GL_Create_APU_Reverse.md) - จาก `-` → `Apsubledgerupdate`
- mapping [GEN_AC_P_APSU_LoadAPSU](../../mappings/GEN_AC_P_APSU_LoadAPSU.md) - จาก `-` → `Apspecialsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_APSU_Reverse](../../mappings/GEN_AC_P_GL_Create_APSU_Reverse.md) - จาก `-` → `Apspecialsubledgerupdate`
- mapping [GEN_AC_P_ARSU_LoadARSU](../../mappings/GEN_AC_P_ARSU_LoadARSU.md) - จาก `-` → `Arspecialsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_ARSU_Reverse](../../mappings/GEN_AC_P_GL_Create_ARSU_Reverse.md) - จาก `-` → `Arspecialsubledgerupdate`

### GEN_FI_M_AUTO_Create_Clearing_From_RV_UNDO

```
action-handler-ejbs name=GEN_FI_M_AUTO_Create_Clearing_From_RV_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO from rvrv a,clearingclearing b, clearingclearingaritem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY c.flow_refdocno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_UPDATE_AR_From_RV_CAR_UNDO","ArFacade",LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO from rvrv a,clearingclearing b, clearingclearingaritem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY c.flow_refdocno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_clearing_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM rvrv a, clearingclearing b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=cancel_CAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO,c.flow_refdoctype as FLOW_REFDOCTYPE from rvrv a,clearingclearing b, clearingclearingaritem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY c.flow_refdocno",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_3",new String("active")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0 && (::RED:DATAFROM::.getString("flow_refdoctype").equals("AR2") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR3") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR6") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR7"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=AR_active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO,c.flow_refdoctype as FLOW_REFDOCTYPE from rvrv a,clearingclearing b, clearingclearingaritem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY c.flow_refdocno",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_4",new String("active1")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0 && (::RED:DATAFROM::.getString("flow_refdoctype").equals("AR1") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR4"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=AR_active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO from rvrv a,clearingclearing b, clearingclearingaritem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY c.flow_refdocno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_UPDATE_ARinvoice_From_RV_CAR_UNDO","ArFacade",LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO from rvrv a,clearingclearing b, clearingclearingaritem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY c.flow_refdocno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=ARInvoice_CAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO from rvrv A, clearingclearing B, clearingclearingaritem C, arar D, ararinvoiceitem F , salestaxinvoicesalestaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.arid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_SetInvoice_AR_to_STX","SalestaxinvoiceFacade",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO from rvrv A, clearingclearing B, clearingclearingaritem C, arar D, ararinvoiceitem F , salestaxinvoicesalestaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.arid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=header_STX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO from rvrv A, clearingclearing B, clearingclearingaritem C, arar D, ararinvoiceitem F , salestaxinvoicesalestaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.arid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_PayAmount_STX_byCAR_UNDO","SalestaxinvoiceFacade",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO from rvrv A, clearingclearing B, clearingclearingaritem C, arar D, ararinvoiceitem F , salestaxinvoicesalestaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.arid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=Mat_STX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from rvrv A, clearingclearing B, clearingclearingaritem C, arar D, ararinvoiceitem F , salestaxinvoicesalestaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.arid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")}
      process ⇒ $P..{"state_8",new String("activeTS")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from rvrv A, clearingclearing B, clearingclearingaritem C, arar D, ararinvoiceitem F , salestaxinvoicesalestaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.arid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")}
      process ⇒ $P..{"state_9",new String("activeS")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=activeS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from rvrv A, clearingclearing B, clearingclearingaritem C, arar D, ararinvoiceitem F , salestaxinvoicesalestaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.arid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")}
      process ⇒ $P..{"state_10",new String("activeT")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",(new Integer(0))}
      process ⇒ $P..{"refList_11",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from rvrv A, clearingclearing B, clearingclearingaritem C, arar D, ararinvoiceitem F , salestaxinvoicesalestaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.arid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")")}
      process ⇒ $P..{"state_11",new String("active")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_11|refList_11|state_11 orderno=12 returnkey=active
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_clearing_AR condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=ArFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO from rvrv a,clearingclearing b, clearingclearingaritem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY c.flow_refdocno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_UPDATE_AR_From_RV_CAR_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_CAR condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM rvrv a, clearingclearing b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=AR_active condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 [AND] ([RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR2") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR3") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR6")[OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR7")) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO,c.flow_refdoctype as FLOW_REFDOCTYPE  from rvrv a,clearingclearing b, clearingclearingaritem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY c.flow_refdocno",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=AR_active1 condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 [AND]([RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR1") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR4")) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO,c.flow_refdoctype as FLOW_REFDOCTYPE  from rvrv a,clearingclearing b, clearingclearingaritem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY c.flow_refdocno",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#active1
  handler-ejb action=update actionname=ARInvoice_CAR condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=ArFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO from rvrv a,clearingclearing b, clearingclearingaritem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY c.flow_refdocno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_UPDATE_ARinvoice_From_RV_CAR_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=header_STX condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO from  rvrv A, clearingclearing B, clearingclearingaritem C, arar D, ararinvoiceitem F , salestaxinvoicesalestaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.arid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_SetInvoice_AR_to_STX[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Mat_STX condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO from  rvrv A, clearingclearing B, clearingclearingaritem C, arar D, ararinvoiceitem F , salestaxinvoicesalestaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.arid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_PayAmount_STX_byCAR_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=activeTS condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  rvrv A, clearingclearing B, clearingclearingaritem C, arar D, ararinvoiceitem F , salestaxinvoicesalestaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.arid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")$*$state#string#Const#activeTS
  handler-ejb action=changeStateWFDIList actionname=activeS condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  rvrv A, clearingclearing B, clearingclearingaritem C, arar D, ararinvoiceitem F , salestaxinvoicesalestaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.arid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")$*$state#string#Const#activeS
  handler-ejb action=changeStateWFDIList actionname=activeT condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  rvrv A, clearingclearing B, clearingclearingaritem C, arar D, ararinvoiceitem F , salestaxinvoicesalestaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.arid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=active condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  rvrv A, clearingclearing B, clearingclearingaritem C, arar D, ararinvoiceitem F , salestaxinvoicesalestaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.arid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")")$*$state#string#Const#active
```

- mapping [GEN_FI_P_UPDATE_AR_From_RV_CAR_UNDO](../../mappings/GEN_FI_P_UPDATE_AR_From_RV_CAR_UNDO.md) - จาก `-` → `Ar`
- mapping GEN_FI_P_UPDATE_ARinvoice_From_RV_CAR_UNDO — ไม่พบไฟล์
- mapping [GEN_FI_SetInvoice_AR_to_STX](../../mappings/GEN_FI_SetInvoice_AR_to_STX.md) - จาก `-` → `Salestaxinvoice`
- mapping [GEN_FI_P_Update_PayAmount_STX_byCAR_UNDO](../../mappings/GEN_FI_P_Update_PayAmount_STX_byCAR_UNDO.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_M_Update_AP5_From_RV_UNDO

```
action-handler-ejbs name=GEN_FI_M_Update_AP5_From_RV_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_M_Update_AP_From_PV_UNDO","ApFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=AP5_Material
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV_UNDO","ApFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=AP5_Invoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV_UNDO","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=PTX_header
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_03_Update_settle_PTX_from_RV_UNDO","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=PTX_Mat_settle
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_05_RV_Update_PayAmount_PTX_UNDO","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=PTX_Mat_payAmount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_6",new String("activeP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=state_AP5_activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0")}
      process ⇒ $P..{"state_7",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=state_AP5_active1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=AP5_Material condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))")$*$model#model#setpredefinemodel#GEN_FI_M_Update_AP_From_PV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=AP5_Invoice condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=PTX_header condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=PTX_Mat_settle condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#F_31_02_03_Update_settle_PTX_from_RV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=PTX_Mat_payAmount condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#F_31_02_05_RV_Update_PayAmount_PTX_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=state_AP5_activeP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=state_AP5_active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0")$*$state#string#Const#active1
```

- mapping [GEN_FI_M_Update_AP_From_PV_UNDO](../../mappings/GEN_FI_M_Update_AP_From_PV_UNDO.md) - จาก `-` → `Ap`
- mapping [GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV_UNDO](../../mappings/GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV_UNDO.md) - จาก `-` → `Ap`
- mapping [GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV_UNDO](../../mappings/GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV_UNDO.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [F_31_02_03_Update_settle_PTX_from_RV_UNDO](../../mappings/F_31_02_03_Update_settle_PTX_from_RV_UNDO.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [F_31_02_05_RV_Update_PayAmount_PTX_UNDO](../../mappings/F_31_02_05_RV_Update_PayAmount_PTX_UNDO.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_FI_M_07_ChangeState_PTX_from_RV_UNDO

```
action-handler-ejbs name=GEN_FI_M_07_ChangeState_PTX_from_RV_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")}
      process ⇒ $P..{"state_1",new String("activeTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"success\")")}
      process ⇒ $P..{"state_2",new String("activeS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=activeS
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=activeTS condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")$*$state#string#Const#activeTS
  handler-ejb action=changeStateWFDIList actionname=activeS condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"success\")")$*$state#string#Const#activeS
```


### F_32_01_01_Update_AR1_UNDO

```
action-handler-ejbs name=F_32_01_01_Update_AR1_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AR1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_01_Update_AR1_UNDO","ArFacade",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AR1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_AR1_Prepaid
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_2",new String("success1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=success1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_AR1_Prepaid condition=[RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") [AND] $ITEM.getString(\"flow_refdoctype\").equals(\"AR1\")")$*$model#model#setpredefinemodel#F_32_01_01_Update_AR1_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=success1 condition=[RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")$*$state#string#Const#success1
```

- mapping [F_32_01_01_Update_AR1_UNDO](../../mappings/F_32_01_01_Update_AR1_UNDO.md) - จาก `-` → `Ar`

### F_32_01_03_Update_AR5_from_RV_UNDO

```
action-handler-ejbs name=F_32_01_03_Update_AR5_from_RV_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_03_Update_AR5_from_RV_UNDO","ArFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=AR_Mat_creditnote
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_03_Update_AR5_invoiceItem_from_RV_UNDO","ArFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=AR_Invoice_creditnote
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_3",new String("activeP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=AR5_activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0")}
      process ⇒ $P..{"state_4",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=AR5_active
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=AR_Mat_creditnote condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))")$*$model#model#setpredefinemodel#F_32_01_03_Update_AR5_from_RV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=AR_Invoice_creditnote condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))")$*$model#model#setpredefinemodel#F_31_02_03_Update_AR5_invoiceItem_from_RV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=AR5_activeP condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=AR5_active condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0")$*$state#string#Const#active
```

- mapping [F_32_01_03_Update_AR5_from_RV_UNDO](../../mappings/F_32_01_03_Update_AR5_from_RV_UNDO.md) - จาก `-` → `Ar`
- mapping [F_31_02_03_Update_AR5_invoiceItem_from_RV_UNDO](../../mappings/F_31_02_03_Update_AR5_invoiceItem_from_RV_UNDO.md) - จาก `-` → `Ar`

### F_32_04_01_Update_CLR_From_RV_UNDO

```
action-handler-ejbs name=F_32_04_01_Update_CLR_From_RV_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_04_01_Update_CLR_From_RV_UNDO","ClrFacade",LIST(::RED:DATAFROM::.getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_CLR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("SELECT F.txno as FLOW_REFDOCNO FROM rvrv A left join rvrvreferencetaxinvoiceitem B on A.id=B.rvid left join salestaxinvoicesalestaxinvoice C on C.txno=B.taxinvoice_txno left join salestaxinvoicesalestaxinvoicematerialitem D on C.id=D.salestaxinvoiceid left join clrclrreferencetaxinvoiceitem E on E.flow_refdocno=C.txno left join clrclr F on F.id=E.clrid where A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and E.flow_refdetailorderno=D.detailorderno and D.pay_status=1 GROUP BY F.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem_AR_UNDO","ClrFacade",LIST(QUERYDATA("SELECT F.txno as FLOW_REFDOCNO FROM rvrv A left join rvrvreferencetaxinvoiceitem B on A.id=B.rvid left join salestaxinvoicesalestaxinvoice C on C.txno=B.taxinvoice_txno left join salestaxinvoicesalestaxinvoicematerialitem D on C.id=D.salestaxinvoiceid left join clrclrreferencetaxinvoiceitem E on E.flow_refdocno=C.txno left join clrclr F on F.id=E.clrid where A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and E.flow_refdetailorderno=D.detailorderno and D.pay_status=1 GROUP BY F.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClrFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=undo_CLR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(QUERYDATA("SELECT F.txno AS FLOW_REFDOCNO,F.txtype AS FLOW_REFDOCTYPE FROM rvrv A left join rvrvreferencetaxinvoiceitem B on A.id=B.rvid left join salestaxinvoicesalestaxinvoice C on C.txno=B.taxinvoice_txno left join salestaxinvoicesalestaxinvoicematerialitem D on C.id=D.salestaxinvoiceid left join clrclrreferencetaxinvoiceitem E on E.flow_refdocno=C.txno left join clrclr F on F.id=E.clrid where A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and E.flow_refdetailorderno=D.detailorderno and D.pay_status=1 GROUP BY F.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ClrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceTaxInvoiceItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_3",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=state_CLR_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ClrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceTaxInvoiceItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_4",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=state_CLR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(::RED:DATAFROM::.getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_RV_Update_CLR_Creditnote_undo","ClrFacade",LIST(::RED:DATAFROM::.getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditnoteItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClrFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=creditnote_undo
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_CLR condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("CLR") facade=ClrFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))")$*$model#model#setpredefinemodel#F_32_04_01_Update_CLR_From_RV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=undo_CLR1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") facade=ClrFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("SELECT F.txno as FLOW_REFDOCNO FROM rvrv A left join rvrvreferencetaxinvoiceitem B on A.id=B.rvid left join salestaxinvoicesalestaxinvoice C on C.txno=B.taxinvoice_txno left join salestaxinvoicesalestaxinvoicematerialitem D on C.id=D.salestaxinvoiceid left join clrclrreferencetaxinvoiceitem E on E.flow_refdocno=C.txno left join clrclr F on F.id=E.clrid where A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+"  and E.flow_refdetailorderno=D.detailorderno and D.pay_status=1 GROUP BY F.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem_AR_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=state_CLR_AR condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT F.txno AS FLOW_REFDOCNO,F.txtype AS FLOW_REFDOCTYPE FROM rvrv A left join rvrvreferencetaxinvoiceitem B on A.id=B.rvid left join salestaxinvoicesalestaxinvoice C on C.txno=B.taxinvoice_txno left join salestaxinvoicesalestaxinvoicematerialitem D on C.id=D.salestaxinvoiceid left join clrclrreferencetaxinvoiceitem E on E.flow_refdocno=C.txno left join clrclr F on F.id=E.clrid where A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+"  and E.flow_refdetailorderno=D.detailorderno and D.pay_status=1 GROUP BY F.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ClrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceTaxInvoiceItem\"),\"status\")!=0")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=state_CLR condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ClrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceTaxInvoiceItem\"),\"status\")!=0")$*$state#string#Const#active
  handler-ejb action=update actionname=creditnote_undo condition=[RT]returnactionmain[ERT].getProperty("CreditnoteItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=ClrFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))")$*$model#model#setpredefinemodel#GEN_FI_P_RV_Update_CLR_Creditnote_undo[RT]returnactionmain[ERT]
```

- mapping [F_32_04_01_Update_CLR_From_RV_UNDO](../../mappings/F_32_04_01_Update_CLR_From_RV_UNDO.md) - จาก `-` → `Clr`
- mapping [F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem_AR_UNDO](../../mappings/F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem_AR_UNDO.md) - จาก `-` → `Clr`
- mapping [GEN_FI_P_RV_Update_CLR_Creditnote_undo](../../mappings/GEN_FI_P_RV_Update_CLR_Creditnote_undo.md) - จาก `-` → `Clr`

### GEN_FI_M_RV_UPDATE_AP1_UNDO

```
action-handler-ejbs name=GEN_FI_M_RV_UPDATE_AP1_UNDO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_RV_UPDATE_AP1_UNDO","ApFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_settle_amount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_2",new String("success1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=change state to success1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_settle_amount condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP1") facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\")")$*$model#model#setpredefinemodel#GEN_FI_RV_UPDATE_AP1_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=change state to success1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP1") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")$*$state#string#Const#success1
```

- mapping [GEN_FI_RV_UPDATE_AP1_UNDO](../../mappings/GEN_FI_RV_UPDATE_AP1_UNDO.md) - จาก `-` → `Ap`

### GOLDX_TRADE_M_003_RV_ReturnMarginSell_undo

```
action-handler-ejbs name=GOLDX_TRADE_M_003_RV_ReturnMarginSell_undo
  industry-sector ⇒ TRADEX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GOLDX_TRADE_P_003_RV_ReturnMarginSell_undo","RvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("RV-29") || ::RED:DATAFROM::.getString("movementtypeCode").equals("RV-32") || ::RED:DATAFROM::.getString("document_categoryCode").equals("DT-RV-31-2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=WithdrawReturnMargin
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=WithdrawReturnMargin condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("RV-29") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("RV-32") [OR] [RT]returnactionmain[ERT].getString("document_categoryCode").equals("DT-RV-31-2") facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GOLDX_TRADE_P_003_RV_ReturnMarginSell_undo[RT]returnactionmain[ERT]
```

- mapping [GOLDX_TRADE_P_003_RV_ReturnMarginSell_undo](../../mappings/GOLDX_TRADE_P_003_RV_ReturnMarginSell_undo.md) - จาก `-` → `Rv`

### FT_19_09_01_CreateGoldpaidGPSByRv_undo

```
action-handler-ejbs name=FT_19_09_01_CreateGoldpaidGPSByRv_undo
  industry-sector ⇒ TRADEX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_01_GX_RV_CREATE_GPS_Revert","GoldpaidstockFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && (!::RED:DATAFROM::.getProperty("movementTypeCode").equals("RV-30")) && red.util.script.REDScriptCalculate.getQueryData($F, "select gps.txno from goldpaidstockgoldpaidstock gps where gps.internal_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and gps.movementtypecode="+red.kernel.dao.SQLTools.SQLString("GPS-01")+" and gps.status="+red.kernel.dao.SQLTools.SQLString("success")+" ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldpaidstockFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_GPS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_01_GX_OB_Update_GPS_AfterCreate","GoldpaidstockFacade",$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldpaidstockFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"docList_3",LIST($F.getModels("GoldpaidstockFacade","internal_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_GOLDX_001_GPS")}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && (!::RED:DATAFROM::.getProperty("movementTypeCode").equals("RV-30")) && red.util.script.REDScriptCalculate.getQueryData($F, "select gps.txno from goldpaidstockgoldpaidstock gps where gps.internal_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and gps.movementtypecode="+red.kernel.dao.SQLTools.SQLString("GPS-01")+" and gps.status="+red.kernel.dao.SQLTools.SQLString("success")+" ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_3|docList_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_GPS
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_GPS condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] (![RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("RV-30")) [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select gps.txno from goldpaidstockgoldpaidstock gps where gps.internal_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and gps.movementtypecode="+red.kernel.dao.SQLTools.SQLString("GPS-01")+" and gps.status="+red.kernel.dao.SQLTools.SQLString("success")+" ", "").size()>0 facade=GoldpaidstockFacade parameter=model#model#setpredefinemodel#F_19_12_01_GX_RV_CREATE_GPS_Revert[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=afterCreate condition=false facade=GoldpaidstockFacade parameter=oldTxNo#String#System#[RT]Create_GPS[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_12_01_GX_OB_Update_GPS_AfterCreate[RT]Create_GPS[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateNewPI_GPS condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] (![RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("RV-30")) [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select gps.txno from goldpaidstockgoldpaidstock gps where gps.internal_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and gps.movementtypecode="+red.kernel.dao.SQLTools.SQLString("GPS-01")+" and gps.status="+red.kernel.dao.SQLTools.SQLString("success")+" ", "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GoldpaidstockFacade","internal_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_GOLDX_001_GPS
```

- mapping [F_19_12_01_GX_RV_CREATE_GPS_Revert](../../mappings/F_19_12_01_GX_RV_CREATE_GPS_Revert.md) - จาก `-` → `Goldpaidstock`
- mapping [F_19_12_01_GX_OB_Update_GPS_AfterCreate](../../mappings/F_19_12_01_GX_OB_Update_GPS_AfterCreate.md) - จาก `-` → `Goldpaidstock`

### GEN_GGW_M_RVPV_WALLET_BY_RECEIVEMETHOD_UNDO

```
action-handler-ejbs name=GEN_GGW_M_RVPV_WALLET_BY_RECEIVEMETHOD_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_RV_WD_BY_RECEIVEMETHOD_UNDO","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("txType").equals("RV") && ((!::RED:DATAFROM::.getString("document_categoryCode").equals("DT-RV-31-1")) && (!::RED:DATAFROM::.getString("movementtypeCode").equals("RV-34")) && red.plugin.core.KYCCorporation.checkRVPVMoneywallet(::RED:DATAFROM::,"undo"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=rv_undo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_PV_TU_BY_PAYMENTMETHOD_UNDO","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("txType").equals("PV") && ((!::RED:DATAFROM::.getString("document_categoryCode").equals("DT-PV-30-1")) && (!::RED:DATAFROM::.getString("movementtypeCode").equals("PV-34")) && red.plugin.core.KYCCorporation.checkRVPVMoneywallet(::RED:DATAFROM::,"undo"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=pv_undo
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=rv_undo condition=[RT]returnactionmain[ERT].getString("txType").equals("RV") [AND] ((![RT]returnactionmain[ERT].getString("document_categoryCode").equals("DT-RV-31-1")) [AND] (![RT]returnactionmain[ERT].getString("movementtypeCode").equals("RV-34")) [AND] red.plugin.core.KYCCorporation.checkRVPVMoneywallet([RT]returnactionmain[ERT],"undo")) facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_GGW_P_RV_WD_BY_RECEIVEMETHOD_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=pv_undo condition=[RT]returnactionmain[ERT].getString("txType").equals("PV") [AND] ((![RT]returnactionmain[ERT].getString("document_categoryCode").equals("DT-PV-30-1")) [AND] (![RT]returnactionmain[ERT].getString("movementtypeCode").equals("PV-34")) [AND] red.plugin.core.KYCCorporation.checkRVPVMoneywallet([RT]returnactionmain[ERT],"undo")) facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_GGW_P_PV_TU_BY_PAYMENTMETHOD_UNDO[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_P_RV_WD_BY_RECEIVEMETHOD_UNDO](../../mappings/GEN_GGW_P_RV_WD_BY_RECEIVEMETHOD_UNDO.md) - จาก `-` → `Rv`
- mapping [GEN_GGW_P_PV_TU_BY_PAYMENTMETHOD_UNDO](../../mappings/GEN_GGW_P_PV_TU_BY_PAYMENTMETHOD_UNDO.md) - จาก `-` → `Pv`

### GEN_GGW_WEBHOOK_DOCUMENT

```
action-handler-ejbs name=GEN_GGW_WEBHOOK_DOCUMENT
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_CUSTOMERMARGIN","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").startsWith("CMG")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=CMG
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GI","GiFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GI")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=GI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GR","GrFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=GR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_IB","InbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("IB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_OB","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("OB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_PV","PvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("PV")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=PV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_RV","RvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("RV")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GAS","GoldavastockFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GAS")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldavastockFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=GAS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_9",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GDS","GolddepstockFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GDS")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GolddepstockFacade action=update parameter-list=oldTxNo_9|model_9 orderno=10 returnkey=GDS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_10",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_10",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GPS","GoldpaidstockFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GPS")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldpaidstockFacade action=update parameter-list=oldTxNo_10|model_10 orderno=11 returnkey=GPS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_11",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_11",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_APU","ApsubledgerupdateFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("APU")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=update parameter-list=oldTxNo_11|model_11 orderno=12 returnkey=APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_12",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_12",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_ARU","ArsubledgerupdateFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("ARU")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=update parameter-list=oldTxNo_12|model_12 orderno=13 returnkey=ARU
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=CMG condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").startsWith("CMG") facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_CUSTOMERMARGIN[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GI condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GI") facade=GiFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GI[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GR condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GR") facade=GrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=IB condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("IB") facade=InbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_IB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=OB condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("OB") facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_OB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=PV condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("PV") facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=RV condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("RV") facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GAS condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GAS") facade=GoldavastockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GAS[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GDS condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GDS") facade=GolddepstockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GDS[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GPS condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GPS") facade=GoldpaidstockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GPS[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=APU condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("APU") facade=ApsubledgerupdateFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_APU[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=ARU condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("ARU") facade=ArsubledgerupdateFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_ARU[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_WEBHOOK_CUSTOMERMARGIN](../../mappings/GEN_GGW_WEBHOOK_CUSTOMERMARGIN.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_WEBHOOK_GI](../../mappings/GEN_GGW_WEBHOOK_GI.md) - จาก `-` → `Gi`
- mapping [GEN_GGW_WEBHOOK_GR](../../mappings/GEN_GGW_WEBHOOK_GR.md) - จาก `-` → `Gr`
- mapping [GEN_GGW_WEBHOOK_IB](../../mappings/GEN_GGW_WEBHOOK_IB.md) - จาก `-` → `Inbounddelivery`
- mapping [GEN_GGW_WEBHOOK_OB](../../mappings/GEN_GGW_WEBHOOK_OB.md) - จาก `-` → `Outbounddelivery`
- mapping [GEN_GGW_WEBHOOK_PV](../../mappings/GEN_GGW_WEBHOOK_PV.md) - จาก `-` → `Pv`
- mapping [GEN_GGW_WEBHOOK_RV](../../mappings/GEN_GGW_WEBHOOK_RV.md) - จาก `-` → `Rv`
- mapping [GEN_GGW_WEBHOOK_GAS](../../mappings/GEN_GGW_WEBHOOK_GAS.md) - จาก `-` → `Goldavastock`
- mapping [GEN_GGW_WEBHOOK_GDS](../../mappings/GEN_GGW_WEBHOOK_GDS.md) - จาก `-` → `Golddepstock`
- mapping [GEN_GGW_WEBHOOK_GPS](../../mappings/GEN_GGW_WEBHOOK_GPS.md) - จาก `-` → `Goldpaidstock`
- mapping [GEN_GGW_WEBHOOK_APU](../../mappings/GEN_GGW_WEBHOOK_APU.md) - จาก `-` → `Apsubledgerupdate`
- mapping [GEN_GGW_WEBHOOK_ARU](../../mappings/GEN_GGW_WEBHOOK_ARU.md) - จาก `-` → `Arsubledgerupdate`

### GEN_FI_M_Update_Payment_From_RV

```
action-handler-ejbs name=GEN_FI_M_Update_Payment_From_RV
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FIFO_Payment_to_Material_RV","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_32_03_04_After_Update_RV","RvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("RV-09")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_RV1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AR_From_RV","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=changeStateAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").findAll("flow_refdoctype","AR1").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 && $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"vat_amount\")==0 && !($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypecode\").equals(\"AR-22\"))")}
      process ⇒ $P..{"state_5",new String("success1")}
    and-condition
      condition ⇒ (::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")) && ($VG.getString("GEN_FI_RV_Movementtype_notCreateSTX").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")==-1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=changeStateAR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_RV","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=Update_RV_RefTaxinvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\") || $ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_AR_INVOICEITEM_BY_RV","ArFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\") || $ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=Update_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=Update_STX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_9",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_08_RV_update_MatPay_amount","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_9|model_9 orderno=10 returnkey=update pay_amount STX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_10",LIST(::RED:DATAFROM::.getProperty("CLRItem"),"taxinvoice_txno:txNo:key","!$ITEM.{\"taxinvoice_txno\"}.equals(\"\") && ($ITEM.{\"taxinvoice_txno\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_10",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_CLR","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CLRItem"),"taxinvoice_txno:txNo:key","!$ITEM.{\"taxinvoice_txno\"}.equals(\"\") && ($ITEM.{\"taxinvoice_txno\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_10|model_10 orderno=11 returnkey=Update_STX_CLR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_11",LIST(::RED:DATAFROM::.getProperty("CLRItem"),"taxinvoice_txno:txNo:key","!$ITEM.{\"taxinvoice_txno\"}.equals(\"\") && ($ITEM.{\"taxinvoice_txno\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_11",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_08_RV_update_MatPay_amount_CLR","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CLRItem"),"taxinvoice_txno:txNo:key","!$ITEM.{\"taxinvoice_txno\"}.equals(\"\") && ($ITEM.{\"taxinvoice_txno\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_11|model_11 orderno=12 returnkey=update pay_amount STX_CLR
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_RV condition=false facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_FIFO_Payment_to_Material_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_RV1 condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("RV-09") facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_32_03_04_After_Update_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_AR condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AR_From_RV[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeStateAR condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=changeStateAR1 condition=([RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR")) [AND] ($VG.getString("GEN_FI_RV_Movementtype_notCreateSTX").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")==-1) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").findAll("flow_refdoctype","AR1").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 [AND] $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"vat_amount\")==0 [AND] !($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypecode\").equals(\"AR-22\"))")$*$state#string#Const#success1
  handler-ejb action=update actionname=Update_RV_RefTaxinvoice condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_AR condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\") [OR] $ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_AR_INVOICEITEM_BY_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_STX condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR")[OR][RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update pay_amount STX condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#F_32_02_08_RV_update_MatPay_amount[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_STX_CLR condition=false facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CLRItem"),"taxinvoice_txno:txNo:key","!$ITEM.{\"taxinvoice_txno\"}.equals(\"\") [AND] ($ITEM.{\"taxinvoice_txno\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_CLR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update pay_amount STX_CLR condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CLRItem"),"taxinvoice_txno:txNo:key","!$ITEM.{\"taxinvoice_txno\"}.equals(\"\") [AND] ($ITEM.{\"taxinvoice_txno\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#F_32_02_08_RV_update_MatPay_amount_CLR[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_FIFO_Payment_to_Material_RV](../../mappings/GEN_FI_P_FIFO_Payment_to_Material_RV.md) - จาก `-` → `Rv`
- mapping [F_32_03_04_After_Update_RV](../../mappings/F_32_03_04_After_Update_RV.md) - จาก `-` → `Rv`
- mapping [GEN_FI_P_Update_AR_From_RV](../../mappings/GEN_FI_P_Update_AR_From_RV.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_RV](../../mappings/GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_RV.md) - จาก `-` → `Rv`
- mapping [GEN_FI_UPDATE_AR_INVOICEITEM_BY_RV](../../mappings/GEN_FI_UPDATE_AR_INVOICEITEM_BY_RV.md) - จาก `-` → `Ar`
- mapping [GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV](../../mappings/GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV.md) - จาก `-` → `Salestaxinvoice`
- mapping [F_32_02_08_RV_update_MatPay_amount](../../mappings/F_32_02_08_RV_update_MatPay_amount.md) - จาก `-` → `Salestaxinvoice`
- mapping [GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_CLR](../../mappings/GEN_FI_UPDATE_STX_PAYAMOUNT_BY_RV_CLR.md) - จาก `-` → `Salestaxinvoice`
- mapping [F_32_02_08_RV_update_MatPay_amount_CLR](../../mappings/F_32_02_08_RV_update_MatPay_amount_CLR.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_FTM_008_PV_CREATE_ARM

```
action-handler-ejbs name=GEN_FI_FTM_008_PV_CREATE_ARM
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Create_ARM_BY_RV","ArmediumFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_006_RV_AUTO_CREATE_ARM").equals("Y") && !(::RED:DATAFROM::.getString("movementtypeCode").equals("RV-02-2") || ::RED:DATAFROM::.getString("movementtypeCode").equals("RV-05-2"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArmediumFacade action=create parameter-list=model_1 orderno=2 returnkey=createARM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("ArmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_014_Armedium")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_006_RV_AUTO_CREATE_ARM").equals("Y") && !(::RED:DATAFROM::.getString("movementtypeCode").equals("RV-02-2") || ::RED:DATAFROM::.getString("movementtypeCode").equals("RV-05-2"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createflowARM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_62_03_01_ConfirmRV_Update_PaymentItem_Status","RvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_RV_payment_status
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createARM condition=$VG.getString("GEN_FI_006_RV_AUTO_CREATE_ARM").equals("Y") [AND] !([RT]returnactionmain[ERT].getString("movementtypeCode").equals("RV-02-2") || [RT]returnactionmain[ERT].getString("movementtypeCode").equals("RV-05-2")) facade=ArmediumFacade parameter=model#model#setpredefinemodel#GEN_FI_Create_ARM_BY_RV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createflowARM condition=$VG.getString("GEN_FI_006_RV_AUTO_CREATE_ARM").equals("Y") [AND] !([RT]returnactionmain[ERT].getString("movementtypeCode").equals("RV-02-2") || [RT]returnactionmain[ERT].getString("movementtypeCode").equals("RV-05-2")) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("ArmediumFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_014_Armedium
  handler-ejb action=update actionname=update_RV_payment_status facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_62_03_01_ConfirmRV_Update_PaymentItem_Status[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_Create_ARM_BY_RV](../../mappings/GEN_FI_Create_ARM_BY_RV.md) - จาก `-` → `Armedium`
- mapping [F_62_03_01_ConfirmRV_Update_PaymentItem_Status](../../mappings/F_62_03_01_ConfirmRV_Update_PaymentItem_Status.md) - จาก `-` → `Rv`

### GEN_FI_FTM_004_RV_CREATE_STX

```
action-handler-ejbs name=GEN_FI_FTM_004_RV_CREATE_STX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_STX_BY_RV","SalestaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_006_RV_AUTO_CREATE_STX").equals("Y") && ($VG.getString("GEN_FI_RV_Movementtype_notCreateSTX").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")==-1) && (((GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","N"),"vat_type")!=0) || (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","D"),"vat_type")!=0)) && (($VG.getString("GEN_FI_STX_getRow0").equals("Y")) || ($VG.getString("GEN_FI_STX_getRow0").equals("N") && GETSUMVALUE(::RED:DATAFROM::.getProperty("MaterialItem"), "vat_amount")!=0)))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=createSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait_rv")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_008_Sales_TaxInvoice")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_006_RV_AUTO_CREATE_STX").equals("Y") && ($VG.getString("GEN_FI_RV_Movementtype_notCreateSTX").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")==-1) && (((GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","N"),"vat_type")!=0) || (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","D"),"vat_type")!=0)) && (($VG.getString("GEN_FI_STX_getRow0").equals("Y")) || ($VG.getString("GEN_FI_STX_getRow0").equals("N") && GETSUMVALUE(::RED:DATAFROM::.getProperty("MaterialItem"), "vat_amount")!=0)))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createflowSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,salestaxinvoicesalestaxinvoice b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AfterCreate_STX","SalestaxinvoiceFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,salestaxinvoicesalestaxinvoice b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_006_RV_AUTO_CREATE_STX").equals("Y") && ($VG.getString("GEN_FI_RV_Movementtype_notCreateSTX").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")==-1) && (((GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","N"),"vat_type")!=0) || (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","D"),"vat_type")!=0)) && (($VG.getString("GEN_FI_STX_getRow0").equals("Y")) || ($VG.getString("GEN_FI_STX_getRow0").equals("N") && GETSUMVALUE(::RED:DATAFROM::.getProperty("MaterialItem"), "vat_amount")!=0)))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,salestaxinvoicesalestaxinvoice b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_65_08_Update_AdjustVat_STX","SalestaxinvoiceFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,salestaxinvoicesalestaxinvoice b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=adjust_vat
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createSTX condition=$VG.getString("GEN_FI_006_RV_AUTO_CREATE_STX").equals("Y") [AND] ($VG.getString("GEN_FI_RV_Movementtype_notCreateSTX").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")==-1) [AND] (((GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","N"),"vat_type")!=0) [OR] (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","D"),"vat_type")!=0)) [AND] (($VG.getString("GEN_FI_STX_getRow0").equals("Y")) [OR] ($VG.getString("GEN_FI_STX_getRow0").equals("N") [AND] GETSUMVALUE([RT]returnactionmain[ERT].getProperty("MaterialItem"), "vat_amount")!=0))) facade=SalestaxinvoiceFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_STX_BY_RV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createflowSTX condition=$VG.getString("GEN_FI_006_RV_AUTO_CREATE_STX").equals("Y") [AND] ($VG.getString("GEN_FI_RV_Movementtype_notCreateSTX").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")==-1) [AND] (((GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","N"),"vat_type")!=0) [OR] (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","D"),"vat_type")!=0)) [AND] (($VG.getString("GEN_FI_STX_getRow0").equals("Y")) [OR] ($VG.getString("GEN_FI_STX_getRow0").equals("N") [AND] GETSUMVALUE([RT]returnactionmain[ERT].getProperty("MaterialItem"), "vat_amount")!=0))) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#wait_rv$*$bpName#string#Const#GEN_FI_008_Sales_TaxInvoice
  handler-ejb action=update actionname=afterCreate condition=$VG.getString("GEN_FI_006_RV_AUTO_CREATE_STX").equals("Y") [AND] ($VG.getString("GEN_FI_RV_Movementtype_notCreateSTX").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")==-1) [AND] (((GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","N"),"vat_type")!=0) [OR] (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","D"),"vat_type")!=0)) [AND] (($VG.getString("GEN_FI_STX_getRow0").equals("Y")) [OR] ($VG.getString("GEN_FI_STX_getRow0").equals("N") [AND] GETSUMVALUE([RT]returnactionmain[ERT].getProperty("MaterialItem"), "vat_amount")!=0))) facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,salestaxinvoicesalestaxinvoice b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_AfterCreate_STX[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=adjust_vat condition=false facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,salestaxinvoicesalestaxinvoice b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#F_65_08_Update_AdjustVat_STX[RT]returnactionmain[ERT]
```

- mapping [GEN_PC_Create_STX_BY_RV](../../mappings/GEN_PC_Create_STX_BY_RV.md) - จาก `-` → `Salestaxinvoice`
- mapping [GEN_FI_AfterCreate_STX](../../mappings/GEN_FI_AfterCreate_STX.md) - จาก `-` → `Salestaxinvoice`
- mapping [F_65_08_Update_AdjustVat_STX](../../mappings/F_65_08_Update_AdjustVat_STX.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_M_RV_UPDATE_STX

```
action-handler-ejbs name=GEN_FI_M_RV_UPDATE_STX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_RV_UPDATE_STX","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_settle_STX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_03_Update_payAmount_STX_from_PV","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=pay_amount header STX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_PayAmount_STX_byCN","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=pay_amount MatSTX
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_settle_STX condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")$*$model#model#setpredefinemodel#GEN_FI_RV_UPDATE_STX[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=pay_amount header STX condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")$*$model#model#setpredefinemodel#F_31_02_03_Update_payAmount_STX_from_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=pay_amount MatSTX condition=false facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_PayAmount_STX_byCN[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_RV_UPDATE_STX](../../mappings/GEN_FI_RV_UPDATE_STX.md) - จาก `-` → `Salestaxinvoice`
- mapping [F_31_02_03_Update_payAmount_STX_from_PV](../../mappings/F_31_02_03_Update_payAmount_STX_from_PV.md) - จาก `-` → `Salestaxinvoice`
- mapping [GEN_FI_P_Update_PayAmount_STX_byCN](../../mappings/GEN_FI_P_Update_PayAmount_STX_byCN.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_M_04_ChangeState_STX

```
action-handler-ejbs name=GEN_FI_M_04_ChangeState_STX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_1",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0 && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")")}
      process ⇒ $P..{"state_3",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successT
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=successT condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")$*$state#string#Const#successT
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=successT condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\") [AND] GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0 [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")")$*$state#string#Const#successT
```


### GEN_FI_M_05_ChangeState_STX

```
action-handler-ejbs name=GEN_FI_M_05_ChangeState_STX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")}
      process ⇒ $P..{"state_1",new String("successTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=successTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")}
      process ⇒ $P..{"state_2",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")}
      process ⇒ $P..{"state_3",new String("successS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"active\")")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR") || ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=success
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=successTS condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")$*$state#string#Const#successTS
  handler-ejb action=changeStateWFDIList actionname=successT condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")$*$state#string#Const#successT
  handler-ejb action=changeStateWFDIList actionname=successS condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")$*$state#string#Const#successS
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"active\")")$*$state#string#Const#success
```


### FT_48_06_06_CreateGltx_RV_wildfly

```
action-handler-ejbs name=FT_48_06_06_CreateGltx_RV_wildfly
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_06_CreateGltx_RV_wildfly","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.fi.ConditionList.checkCreateGLTX_new(::RED:DATAFROM::)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_AC_005")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=ChangeState_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARU_RV","ArsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") && ((::RED:DATAFROM::.getString("init_type").equals("Y") && (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid left join arsubledgerupdatearsubledgerupdate d on d.flow_refdocno=b.flow_refdocno where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) || (::RED:DATAFROM::.getString("init_type").equals("N") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) || (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvpaymentitem b on a.id=b.rvid inner join receivemethodreceivemethod rec on rec.id=b.receivemethodid left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARSU_RV","ArspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") && ((::RED:DATAFROM::.getString("init_type").equals("Y") && (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid left join arspecialsubledgerupdatearspecialsubledgerupdate d on d.flow_refdocno=b.flow_refdocno inner join arspecialsubledgerupdatearspecialsubledgerupdateglaccountitem f on d.id=f.arspecialsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and f.dr>0 and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) || (::RED:DATAFROM::.getString("init_type").equals("N") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) || (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvpaymentitem b on a.id=b.rvid inner join receivemethodreceivemethod rec on rec.id=b.receivemethodid left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=create parameter-list=model_5 orderno=6 returnkey=CreateARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_FI_022_ARSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=ChangeStateNewPI_ARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPU_RV","ApsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") && ((::RED:DATAFROM::.getString("init_type").equals("Y") && (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid left join apsubledgerupdateapsubledgerupdate d on d.flow_refdocno=b.flow_refdocno where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) || (::RED:DATAFROM::.getString("init_type").equals("N") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) || (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvpaymentitem b on a.id=b.rvid inner join receivemethodreceivemethod rec on rec.id=b.receivemethodid left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_7 orderno=8 returnkey=CreateAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_8",$CURRENTUSERID}
      process ⇒ $P..{"txType_8",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_8",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_8",new String("new")}
      process ⇒ $P..{"bpName_8",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_8|txType_8|txNo_8|state_8|bpName_8 orderno=9 returnkey=ChangeStateNewPI_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPSU_RV","ApspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") && ((::RED:DATAFROM::.getString("init_type").equals("Y") && (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid left join apspecialsubledgerupdateapspecialsubledgerupdate d on d.flow_refdocno=b.flow_refdocno inner join apspecialsubledgerupdateapspecialsubledgerupdateglaccountitem f on d.id=f.apspecialsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and f.cr>0 and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) || (::RED:DATAFROM::.getString("init_type").equals("N") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) || (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvpaymentitem b on a.id=b.rvid inner join receivemethodreceivemethod rec on rec.id=b.receivemethodid left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=create parameter-list=model_9 orderno=10 returnkey=CreateAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_10",$CURRENTUSERID}
      process ⇒ $P..{"txType_10",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_10",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_10",new String("new")}
      process ⇒ $P..{"bpName_10",new String("GEN_FI_021_APSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_10|txType_10|txNo_10|state_10|bpName_10 orderno=11 returnkey=ChangeStateNewPI_APSU
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_Gltx condition=red.plugin.core.fi.ConditionList.checkCreateGLTX_new([RT]returnactionmain[ERT]) facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_06_06_CreateGltx_RV_wildfly[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeState_Gltx condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a  where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=create actionname=CreateARU condition=$VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") [AND] (([RT]returnactionmain[ERT].getString("init_type").equals("Y") [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid  left join arsubledgerupdatearsubledgerupdate d on d.flow_refdocno=b.flow_refdocno where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) [OR] ([RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) [OR] (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvpaymentitem b on a.id=b.rvid inner join receivemethodreceivemethod rec on rec.id=b.receivemethodid left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0)) facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARU_RV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_ARU condition=[RTV]CreateARU[ERTV] != null [AND] [RT]CreateARU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateARU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateARU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=create actionname=CreateARSU condition=$VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") [AND] (([RT]returnactionmain[ERT].getString("init_type").equals("Y") [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid left join arspecialsubledgerupdatearspecialsubledgerupdate d on d.flow_refdocno=b.flow_refdocno inner join arspecialsubledgerupdatearspecialsubledgerupdateglaccountitem f on d.id=f.arspecialsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and f.dr>0 and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) [OR] ([RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) [OR] (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvpaymentitem b on a.id=b.rvid inner join receivemethodreceivemethod rec on rec.id=b.receivemethodid left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0)) facade=ArspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARSU_RV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_ARSU condition=[RTV]CreateARSU[ERTV] != null [AND] [RT]CreateARSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateARSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateARSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_022_ARSpecialUpdate
  handler-ejb action=create actionname=CreateAPU condition=$VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") [AND] (([RT]returnactionmain[ERT].getString("init_type").equals("Y") [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid left join apsubledgerupdateapsubledgerupdate d on d.flow_refdocno=b.flow_refdocno where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) [OR] ([RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) [OR] (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvpaymentitem b on a.id=b.rvid inner join receivemethodreceivemethod rec on rec.id=b.receivemethodid left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0)) facade=ApsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPU_RV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_APU condition=[RTV]CreateAPU[ERTV] != null [AND] [RT]CreateAPU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateAPU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateAPU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_012_APUpdate
  handler-ejb action=create actionname=CreateAPSU condition=$VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") [AND] (([RT]returnactionmain[ERT].getString("init_type").equals("Y") [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid left join apspecialsubledgerupdateapspecialsubledgerupdate d on d.flow_refdocno=b.flow_refdocno inner join apspecialsubledgerupdateapspecialsubledgerupdateglaccountitem f on d.id=f.apspecialsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and f.cr>0 and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) [OR] ([RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) [OR] (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from rvrv a inner join rvrvpaymentitem b on a.id=b.rvid inner join receivemethodreceivemethod rec on rec.id=b.receivemethodid left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0)) facade=ApspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPSU_RV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_APSU condition=[RTV]CreateAPSU[ERTV] != null [AND] [RT]CreateAPSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateAPSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateAPSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_021_APSpecialUpdate
```

- mapping [F_48_06_06_CreateGltx_RV_wildfly](../../mappings/F_48_06_06_CreateGltx_RV_wildfly.md) - จาก `-` → `Gltx`
- mapping [F_41_04_01_CreateARU_RV](../../mappings/F_41_04_01_CreateARU_RV.md) - จาก `-` → `Arsubledgerupdate`
- mapping [F_41_04_01_CreateARSU_RV](../../mappings/F_41_04_01_CreateARSU_RV.md) - จาก `-` → `Arspecialsubledgerupdate`
- mapping [F_41_04_02_CreateAPU_RV](../../mappings/F_41_04_02_CreateAPU_RV.md) - จาก `-` → `Apsubledgerupdate`
- mapping [F_41_04_02_CreateAPSU_RV](../../mappings/F_41_04_02_CreateAPSU_RV.md) - จาก `-` → `Apspecialsubledgerupdate`

### GEN_FI_M_AUTO_Create_Clearing_From_RV

```
action-handler-ejbs name=GEN_FI_M_AUTO_Create_Clearing_From_RV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_CREATE_CLEARING_BY_RV_AR","ClearingFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select c.txno,c.txtype,c.txdate,d.detailorderno,d.netamount_after_vat,d.pay_amount,d.materialcode,(d.netamount_after_vat-d.pay_amount) as unpaid from rvrv a,rvrvmaterialitem b,arar c,ararmaterialitem d where a.id=b.rvid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.flow_refdocno=c.txno and c.id=d.arid and d.check_tolerance="+red.kernel.dao.SQLTools.SQLString("Y")+" and d.status=1 and (d.netamount_after_vat-d.pay_amount<=if(d.tolerance_value_loss_amount<d.netamount_after_vat*d.tolerance_value_loss_percent/100,d.tolerance_value_loss_amount,d.netamount_after_vat*d.tolerance_value_loss_percent/100))","").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=create parameter-list=model_1 orderno=2 returnkey=clearing
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ClearingFacade", $RETURN_EXEC.{"clearing"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Update_AfterUpdate_Create_CAP","ClearingFacade",$F.{"ClearingFacade", $RETURN_EXEC.{"clearing"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ClearingFacade", $RETURN_EXEC.{"clearing"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"clearing"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"clearing"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=after_create
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"ClearingFacade", $RETURN_EXEC.{"clearing"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"ClearingFacade", $RETURN_EXEC.{"clearing"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_FI_009_Clearing_AR")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"clearing"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"clearing"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=changestate_clearing
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=clearing condition=red.util.script.REDScriptCalculate.getQueryData($F,"select c.txno,c.txtype,c.txdate,d.detailorderno,d.netamount_after_vat,d.pay_amount,d.materialcode,(d.netamount_after_vat-d.pay_amount) as unpaid from rvrv a,rvrvmaterialitem b,arar c,ararmaterialitem d where a.id=b.rvid and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+"  and b.flow_refdocno=c.txno  and c.id=d.arid and d.check_tolerance="+red.kernel.dao.SQLTools.SQLString("Y")+" and d.status=1 and (d.netamount_after_vat-d.pay_amount<=if(d.tolerance_value_loss_amount<d.netamount_after_vat*d.tolerance_value_loss_percent/100,d.tolerance_value_loss_amount,d.netamount_after_vat*d.tolerance_value_loss_percent/100))","").size()>0 facade=ClearingFacade parameter=model#model#setpredefinemodel#GEN_FI_CREATE_CLEARING_BY_RV_AR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=after_create condition=[RTV]clearing[ERTV] != null [AND] [RT]clearing[ERT].getProperty("txNo") != null facade=ClearingFacade parameter=oldTxNo#String#System#[RT]clearing[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_Update_AfterUpdate_Create_CAP[RT]clearing[ERT]
  handler-ejb action=createDIPI actionname=changestate_clearing condition=[RTV]clearing[ERTV] != null [AND] [RT]clearing[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]clearing[ERT].getString("txType")$*$txNo#string#System#[RT]clearing[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_009_Clearing_AR
```

- mapping [GEN_FI_CREATE_CLEARING_BY_RV_AR](../../mappings/GEN_FI_CREATE_CLEARING_BY_RV_AR.md) - จาก `-` → `Clearing`
- mapping [GEN_FI_Update_AfterUpdate_Create_CAP](../../mappings/GEN_FI_Update_AfterUpdate_Create_CAP.md) - จาก `-` → `Clearing`

### GEN_FI_M_Update_AP5_From_RV

```
action-handler-ejbs name=GEN_FI_M_Update_AP5_From_RV
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FIFO_Payment_to_Material_RV","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AP_From_RV","ApFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Ap
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP5\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_3",new String("activeP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=changeStateAP_activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP5\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=changeStateAP_success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_RV","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_RV_RefTaxinvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP5\"))")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV","ApFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=Update_AP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=Update_PTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_03_Update_settle_PTX_from_RV","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=Update_PTX_settle
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_9",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_05_RV_Update_PayAmount_PTX","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_9|model_9 orderno=10 returnkey=Update_PTX_pay
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_RV condition=false facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_FIFO_Payment_to_Material_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_Ap condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AP_From_RV[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeStateAP_activeP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AP5\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=changeStateAP_success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AP5\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
  handler-ejb action=update actionname=Update_RV_RefTaxinvoice condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_AP condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP5\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_PTX condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_PTX_settle condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#F_31_02_03_Update_settle_PTX_from_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_PTX_pay condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#F_31_02_05_RV_Update_PayAmount_PTX[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_FIFO_Payment_to_Material_RV](../../mappings/GEN_FI_P_FIFO_Payment_to_Material_RV.md) - จาก `-` → `Rv`
- mapping [GEN_FI_P_Update_AP_From_RV](../../mappings/GEN_FI_P_Update_AP_From_RV.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_RV](../../mappings/GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_RV.md) - จาก `-` → `Rv`
- mapping [GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV](../../mappings/GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV.md) - จาก `-` → `Ap`
- mapping [GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV](../../mappings/GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [F_31_02_03_Update_settle_PTX_from_RV](../../mappings/F_31_02_03_Update_settle_PTX_from_RV.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [F_31_02_05_RV_Update_PayAmount_PTX](../../mappings/F_31_02_05_RV_Update_PayAmount_PTX.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_FI_M_07_ChangeState_PTX_from_RV

```
action-handler-ejbs name=GEN_FI_M_07_ChangeState_PTX_from_RV
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")<=$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")}
      process ⇒ $P..{"state_1",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")<=$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")}
      process ⇒ $P..{"state_2",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")<=$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")}
      process ⇒ $P..{"state_3",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")<=$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"active\")")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=success
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=successT condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")<=$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")$*$state#string#Const#successT
  handler-ejb action=changeStateWFDIList actionname=successT condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")<=$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")$*$state#string#Const#successT
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")<=$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")<=$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"active\")")$*$state#string#Const#success
```


### F_36_07_01_Update_ClearingItem

```
action-handler-ejbs name=F_36_07_01_Update_ClearingItem
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_36_07_01_Update_ClearingItem","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select c.txno,c.txtype,c.txdate,d.detailorderno,d.netamount_after_vat,d.pay_amount,d.materialcode,(d.netamount_after_vat-d.pay_amount) as unpaid from rvrv a,rvrvmaterialitem b,arar c,ararmaterialitem d where a.id=b.rvid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.flow_refdocno=c.txno and c.id=d.arid and d.check_tolerance="+red.kernel.dao.SQLTools.SQLString("Y")+" and d.status=1 and (d.netamount_after_vat-d.pay_amount<=if(d.tolerance_value_loss_amount<d.netamount_after_vat*d.tolerance_value_loss_percent/100,d.tolerance_value_loss_amount,d.netamount_after_vat*d.tolerance_value_loss_percent/100))","").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update Clearing
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update Clearing condition=red.util.script.REDScriptCalculate.getQueryData($F,"select c.txno,c.txtype,c.txdate,d.detailorderno,d.netamount_after_vat,d.pay_amount,d.materialcode,(d.netamount_after_vat-d.pay_amount) as unpaid from rvrv a,rvrvmaterialitem b,arar c,ararmaterialitem d where a.id=b.rvid and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+"  and b.flow_refdocno=c.txno  and c.id=d.arid and d.check_tolerance="+red.kernel.dao.SQLTools.SQLString("Y")+" and d.status=1 and (d.netamount_after_vat-d.pay_amount<=if(d.tolerance_value_loss_amount<d.netamount_after_vat*d.tolerance_value_loss_percent/100,d.tolerance_value_loss_amount,d.netamount_after_vat*d.tolerance_value_loss_percent/100))","").size()>0 facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_36_07_01_Update_ClearingItem[RT]returnactionmain[ERT]
```

- mapping [F_36_07_01_Update_ClearingItem](../../mappings/F_36_07_01_Update_ClearingItem.md) - จาก `-` → `Rv`

### F_32_01_01_Update_AR1

```
action-handler-ejbs name=F_32_01_01_Update_AR1
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AR1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_01_Update_AR1","ArFacade",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AR1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=settle_AR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=update_stateAR1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=settle_AR1 condition=[RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") [AND] $ITEM.getString(\"flow_refdoctype\").equals(\"AR1\")")$*$model#model#setpredefinemodel#F_32_01_01_Update_AR1[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=update_stateAR1 condition=[RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")$*$state#string#Const#success
```

- mapping [F_32_01_01_Update_AR1](../../mappings/F_32_01_01_Update_AR1.md) - จาก `-` → `Ar`

### F_32_01_03_Update_AR5_from_RV

```
action-handler-ejbs name=F_32_01_03_Update_AR5_from_RV
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_03_Update_AR5_from_RV","ArFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update AR5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_03_Update_AR5_invoiceItem_from_RV","ArFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=state AR5 invoiceitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_3",new String("activeP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=success
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update AR5 condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))")$*$model#model#setpredefinemodel#F_32_01_03_Update_AR5_from_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=state AR5 invoiceitem condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AR5\"))")$*$model#model#setpredefinemodel#F_31_02_03_Update_AR5_invoiceItem_from_RV[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=activeP condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
```

- mapping [F_32_01_03_Update_AR5_from_RV](../../mappings/F_32_01_03_Update_AR5_from_RV.md) - จาก `-` → `Ar`
- mapping [F_31_02_03_Update_AR5_invoiceItem_from_RV](../../mappings/F_31_02_03_Update_AR5_invoiceItem_from_RV.md) - จาก `-` → `Ar`

### F_32_04_01_Update_CLR_From_RV

```
action-handler-ejbs name=F_32_04_01_Update_CLR_From_RV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem","ClrFacade",LIST(::RED:DATAFROM::.getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update status
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("SELECT F.txno as FLOW_REFDOCNO FROM rvrv A left join rvrvreferencetaxinvoiceitem B on A.id=B.rvid left join salestaxinvoicesalestaxinvoice C on C.txno=B.taxinvoice_txno left join salestaxinvoicesalestaxinvoicematerialitem D on C.id=D.salestaxinvoiceid left join clrclrreferencetaxinvoiceitem E on E.flow_refdocno=C.txno left join clrclr F on F.id=E.clrid where A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and E.flow_refdetailorderno=D.detailorderno and D.pay_status=0 GROUP BY F.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem_AR","ClrFacade",LIST(QUERYDATA("SELECT F.txno as FLOW_REFDOCNO FROM rvrv A left join rvrvreferencetaxinvoiceitem B on A.id=B.rvid left join salestaxinvoicesalestaxinvoice C on C.txno=B.taxinvoice_txno left join salestaxinvoicesalestaxinvoicematerialitem D on C.id=D.salestaxinvoiceid left join clrclrreferencetaxinvoiceitem E on E.flow_refdocno=C.txno left join clrclr F on F.id=E.clrid where A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and E.flow_refdetailorderno=D.detailorderno and D.pay_status=0 GROUP BY F.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClrFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update status
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(QUERYDATA("SELECT F.txno AS FLOW_REFDOCNO,F.txtype AS FLOW_REFDOCTYPE FROM rvrv A left join rvrvreferencetaxinvoiceitem B on A.id=B.rvid left join salestaxinvoicesalestaxinvoice C on C.txno=B.taxinvoice_txno left join salestaxinvoicesalestaxinvoicematerialitem D on C.id=D.salestaxinvoiceid left join clrclrreferencetaxinvoiceitem E on E.flow_refdocno=C.txno left join clrclr F on F.id=E.clrid where A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and E.flow_refdetailorderno=D.detailorderno and D.pay_status=0 GROUP BY F.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ClrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceTaxInvoiceItem\"),\"status\")==0")}
      process ⇒ $P..{"state_3",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=change_state_ByRV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ClrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceTaxInvoiceItem\"),\"status\")==0")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=change_state
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(::RED:DATAFROM::.getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_RV_Update_CLR_Creditnote","ClrFacade",LIST(::RED:DATAFROM::.getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditnoteItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("CLR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClrFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=creditnote_CLR
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update status condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("CLR") facade=ClrFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))")$*$model#model#setpredefinemodel#F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update status condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") facade=ClrFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("SELECT F.txno as FLOW_REFDOCNO FROM rvrv A left join rvrvreferencetaxinvoiceitem B on A.id=B.rvid left join salestaxinvoicesalestaxinvoice C on C.txno=B.taxinvoice_txno left join salestaxinvoicesalestaxinvoicematerialitem D on C.id=D.salestaxinvoiceid left join clrclrreferencetaxinvoiceitem E on E.flow_refdocno=C.txno left join clrclr F on F.id=E.clrid where A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+"  and E.flow_refdetailorderno=D.detailorderno and D.pay_status=0 GROUP BY F.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem_AR[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=change_state_ByRV condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT F.txno AS FLOW_REFDOCNO,F.txtype AS FLOW_REFDOCTYPE FROM rvrv A left join rvrvreferencetaxinvoiceitem B on A.id=B.rvid left join salestaxinvoicesalestaxinvoice C on C.txno=B.taxinvoice_txno left join salestaxinvoicesalestaxinvoicematerialitem D on C.id=D.salestaxinvoiceid left join clrclrreferencetaxinvoiceitem E on E.flow_refdocno=C.txno left join clrclr F on F.id=E.clrid where A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+"  and E.flow_refdetailorderno=D.detailorderno and D.pay_status=0 GROUP BY F.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ClrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceTaxInvoiceItem\"),\"status\")==0")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=change_state condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("CLR") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ClrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceTaxInvoiceItem\"),\"status\")==0")$*$state#string#Const#success
  handler-ejb action=update actionname=creditnote_CLR condition=[RT]returnactionmain[ERT].getProperty("CreditnoteItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("CLR") facade=ClrFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CLRItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"CLR\"))")$*$model#model#setpredefinemodel#GEN_FI_P_RV_Update_CLR_Creditnote[RT]returnactionmain[ERT]
```

- mapping [F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem](../../mappings/F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem.md) - จาก `-` → `Clr`
- mapping [F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem_AR](../../mappings/F_32_04_02_Update_CLR_ReferenceTaxInvoiceItem_AR.md) - จาก `-` → `Clr`
- mapping [GEN_FI_P_RV_Update_CLR_Creditnote](../../mappings/GEN_FI_P_RV_Update_CLR_Creditnote.md) - จาก `-` → `Clr`

### GEN_FI_M_RV_UPDATE_AP1

```
action-handler-ejbs name=GEN_FI_M_RV_UPDATE_AP1
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_RV_UPDATE_AP1","ApFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_settle_AP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=change state to success
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_settle_AP1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP1") facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\")")$*$model#model#setpredefinemodel#GEN_FI_RV_UPDATE_AP1[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=change state to success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP1") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")$*$state#string#Const#success
```

- mapping [GEN_FI_RV_UPDATE_AP1](../../mappings/GEN_FI_RV_UPDATE_AP1.md) - จาก `-` → `Ap`

### GoldTrade_API_M_Netting_Create_OB

```
action-handler-ejbs name=GoldTrade_API_M_Netting_Create_OB
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GoldTrade_API_P_Netting_createOB","OutbounddeliveryFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdocno")!="" && (::RED:DATAFROM::.getProperty("movementTypeCode").equals("RV-22") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("RV-22-1"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,outbounddeliveryoutbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("Goldtrade_GEN_SD_INITIAL_OUTBOUNDDELIVERY","OutbounddeliveryFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,outbounddeliveryoutbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdocno")!="" && (::RED:DATAFROM::.getProperty("movementTypeCode").equals("RV-22") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("RV-22-1"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=init_OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,outbounddeliveryoutbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GoldTrade_API_Netting_OB_Sumvalue","OutbounddeliveryFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,outbounddeliveryoutbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdocno")!="" && (::RED:DATAFROM::.getProperty("movementTypeCode").equals("RV-22") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("RV-22-1"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Sumvalue_OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("OutbounddeliveryFacade","parent_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_SD_002_Outbound")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdocno")!="" && (::RED:DATAFROM::.getProperty("movementTypeCode").equals("RV-22") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("RV-22-1"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=change_state
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GoldTrade_API_P_Netting_UpdateSO","RvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdocno")!="" && (::RED:DATAFROM::.getProperty("movementTypeCode").equals("RV-30") && (::RED:DATAFROM::.getProperty("document_categoryCode").equals("DT-RV-31") || ::RED:DATAFROM::.getProperty("document_categoryCode").equals("DT-RV-31-2")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_SO_nettingTRADEX
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_OB condition=[RT]returnactionmain[ERT].getString("parent_refdocno")!="" [AND] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("RV-22") [OR] [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("RV-22-1")) facade=OutbounddeliveryFacade parameter=model#model#setpredefinemodel#GoldTrade_API_P_Netting_createOB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=init_OB condition=[RT]returnactionmain[ERT].getString("parent_refdocno")!="" [AND] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("RV-22") [OR] [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("RV-22-1")) facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,outbounddeliveryoutbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#Goldtrade_GEN_SD_INITIAL_OUTBOUNDDELIVERY[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Sumvalue_OB condition=[RT]returnactionmain[ERT].getString("parent_refdocno")!="" [AND] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("RV-22") [OR] [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("RV-22-1")) facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,outbounddeliveryoutbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GoldTrade_API_Netting_OB_Sumvalue[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=change_state condition=[RT]returnactionmain[ERT].getString("parent_refdocno")!="" [AND] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("RV-22") [OR] [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("RV-22-1")) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("OutbounddeliveryFacade","parent_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_SD_002_Outbound
  handler-ejb action=update actionname=Update_SO_nettingTRADEX condition=[RT]returnactionmain[ERT].getString("parent_refdocno")!="" [AND] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("RV-30") [AND] ([RT]returnactionmain[ERT].getProperty("document_categoryCode").equals("DT-RV-31") [OR] [RT]returnactionmain[ERT].getProperty("document_categoryCode").equals("DT-RV-31-2"))) facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GoldTrade_API_P_Netting_UpdateSO[RT]returnactionmain[ERT]
```

- mapping [GoldTrade_API_P_Netting_createOB](../../mappings/GoldTrade_API_P_Netting_createOB.md) - จาก `-` → `Outbounddelivery`
- mapping [Goldtrade_GEN_SD_INITIAL_OUTBOUNDDELIVERY](../../mappings/Goldtrade_GEN_SD_INITIAL_OUTBOUNDDELIVERY.md) - จาก `-` → `Outbounddelivery`
- mapping [GoldTrade_API_Netting_OB_Sumvalue](../../mappings/GoldTrade_API_Netting_OB_Sumvalue.md) - จาก `-` → `Outbounddelivery`
- mapping [GoldTrade_API_P_Netting_UpdateSO](../../mappings/GoldTrade_API_P_Netting_UpdateSO.md) - จาก `-` → `Rv`

### GEN_FI_M_CreateAR7_ARU_FromRV

```
action-handler-ejbs name=GEN_FI_M_CreateAR7_ARU_FromRV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CreateAR7_ARU_FromRV","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0 && $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") && red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV(::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::.getString("txType"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_AR7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,arar b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_SumValue_AR","ArFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,arar b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0 && $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") && red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV(::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::.getString("txType"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=RED_165406168090744
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,arar b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat_AR7_APU","ArFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,arar b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0 && $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") && red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV(::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::.getString("txType"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=RED_165406168149712
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("ArFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_005_AR7")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0 && $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") && red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV(::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::.getString("txType"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=RED_165406168209264
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_AR7 condition=[RT]returnactionmain[ERT].getProperty("PaymentItem").size()>0 [AND] $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") [AND] red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV([RT]returnactionmain[ERT].getString("txNo"),[RT]returnactionmain[ERT].getString("txType")) facade=ArFacade parameter=model#model#setpredefinemodel#GEN_FI_P_CreateAR7_ARU_FromRV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=RED_165406168090744 condition=[RT]returnactionmain[ERT].getProperty("PaymentItem").size()>0 [AND] $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") [AND] red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV([RT]returnactionmain[ERT].getString("txNo"),[RT]returnactionmain[ERT].getString("txType")) facade=ArFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,arar b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_SumValue_AR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=RED_165406168149712 condition=[RT]returnactionmain[ERT].getProperty("PaymentItem").size()>0 [AND] $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") [AND] red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV([RT]returnactionmain[ERT].getString("txNo"),[RT]returnactionmain[ERT].getString("txType")) facade=ArFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,arar b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat_AR7_APU[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=RED_165406168209264 condition=[RT]returnactionmain[ERT].getProperty("PaymentItem").size()>0 [AND] $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") [AND] red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV([RT]returnactionmain[ERT].getString("txNo"),[RT]returnactionmain[ERT].getString("txType")) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("ArFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR7
```

- mapping [GEN_FI_P_CreateAR7_ARU_FromRV](../../mappings/GEN_FI_P_CreateAR7_ARU_FromRV.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_SumValue_AR](../../mappings/GEN_FI_P_SumValue_AR.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_Update_AdjustVat_AR7_APU](../../mappings/GEN_FI_P_Update_AdjustVat_AR7_APU.md) - จาก `-` → `Ar`

### GEN_FI_M_FLOORPLAN_001_Update_LoanContract_fromRV

```
action-handler-ejbs name=GEN_FI_M_FLOORPLAN_001_Update_LoanContract_fromRV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(QUERYDATA("select c.code from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid inner join loancontractloancontract c on c.materialid=b.materialid where c.contract_status="+red.kernel.dao.SQLTools.SQLString("active")+ " and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by a.txno",""), "code:code:key","true")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FLOORPLAN_001_Update_LoanContract_fromRV","LoancontractFacade",LIST(QUERYDATA("select c.code from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid inner join loancontractloancontract c on c.materialid=b.materialid where c.contract_status="+red.kernel.dao.SQLTools.SQLString("active")+ " and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by a.txno",""), "code:code:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypecode").equals("RV-25")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=LoancontractFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_LoanContract
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_LoanContract condition=[RT]returnactionmain[ERT].getString("movementtypecode").equals("RV-25") facade=LoancontractFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select c.code from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid inner join loancontractloancontract c on c.materialid=b.materialid where c.contract_status="+red.kernel.dao.SQLTools.SQLString("active")+ " and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" group by a.txno",""), "code:code:key","true")$*$model#model#setpredefinemodel#GEN_FI_P_FLOORPLAN_001_Update_LoanContract_fromRV[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_FLOORPLAN_001_Update_LoanContract_fromRV](../../mappings/GEN_FI_P_FLOORPLAN_001_Update_LoanContract_fromRV.md) - จาก `-` → `Loancontract`

### GEN_FI_M_CreateAP7_LOAN_FromRV

```
action-handler-ejbs name=GEN_FI_M_CreateAP7_LOAN_FromRV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CreateAP7_LOAN_FromRV","ApFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_006_RV_MOVEMENTTYPE_LOAN_CREATEAP7").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")>=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_AP7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP7"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_SumValue_APAR","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP7"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP7"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP7"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP7"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=SumValue
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP7"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP7"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP7"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP7"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP7"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=AdjustVat_AP7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP7"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP7"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_001_AP7")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP7"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP7"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=changeToFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_AP7 condition=$VG.getString("GEN_FI_006_RV_MOVEMENTTYPE_LOAN_CREATEAP7").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")>=0 facade=ApFacade parameter=model#model#setpredefinemodel#GEN_FI_P_CreateAP7_LOAN_FromRV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=SumValue condition=[RTV]Create_AP7[ERTV] != null [AND] [RT]Create_AP7[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]Create_AP7[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_SumValue_APAR[RT]Create_AP7[ERT]
  handler-ejb action=update actionname=AdjustVat_AP7 condition=[RTV]Create_AP7[ERTV] != null [AND] [RT]Create_AP7[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]Create_AP7[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat[RT]Create_AP7[ERT]
  handler-ejb action=createDIPI actionname=changeToFlow condition=[RTV]Create_AP7[ERTV] != null [AND] [RT]Create_AP7[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_AP7[ERT].getString("txType")$*$txNo#string#System#[RT]Create_AP7[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_001_AP7
```

- mapping [GEN_FI_P_CreateAP7_LOAN_FromRV](../../mappings/GEN_FI_P_CreateAP7_LOAN_FromRV.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_SumValue_APAR](../../mappings/GEN_FI_P_SumValue_APAR.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_Update_AdjustVat](../../mappings/GEN_FI_P_Update_AdjustVat.md) - จาก `-` → `Ap`

### GOLDX_TRADE_M_003_RV_ReturnMarginSell

```
action-handler-ejbs name=GOLDX_TRADE_M_003_RV_ReturnMarginSell
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GOLDX_TRADE_P_003_RV_ReturnMarginSell","RvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("RV-29") || ::RED:DATAFROM::.getString("movementtypeCode").equals("RV-32") || ::RED:DATAFROM::.getString("document_categoryCode").equals("DT-RV-31-2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=returnMarginSell
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(QUERYDATA("select A.TXNO as FLOW_REFDOCNO, A.TXTYPE as FLOW_REFDOCTYPE from ggwcustomermarginggwcustomermargin A where A.businesspartnerCode="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("payer_businesspartnerCode"))+" AND movementtypeCode="+red.kernel.dao.SQLTools.SQLString("CMGT-01")+" AND A.status in ("+red.kernel.dao.SQLTools.SQLString("active")+") AND A.temporally_buy=A.outstanding_temporally_buy GROUP BY A.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=updateCMGTtosuccess
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=returnMarginSell condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("RV-29") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("RV-32") [OR] [RT]returnactionmain[ERT].getString("document_categoryCode").equals("DT-RV-31-2") facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GOLDX_TRADE_P_003_RV_ReturnMarginSell[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=updateCMGTtosuccess condition=false facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select A.TXNO as FLOW_REFDOCNO, A.TXTYPE as FLOW_REFDOCTYPE from  ggwcustomermarginggwcustomermargin A where A.businesspartnerCode="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("payer_businesspartnerCode"))+" AND movementtypeCode="+red.kernel.dao.SQLTools.SQLString("CMGT-01")+" AND A.status in ("+red.kernel.dao.SQLTools.SQLString("active")+") AND A.temporally_buy=A.outstanding_temporally_buy GROUP BY A.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")$*$state#string#Const#success
```

- mapping [GOLDX_TRADE_P_003_RV_ReturnMarginSell](../../mappings/GOLDX_TRADE_P_003_RV_ReturnMarginSell.md) - จาก `-` → `Rv`

### GEN_GGW_M_NETTING_002_RVUpdateNTG

```
action-handler-ejbs name=GEN_GGW_M_NETTING_002_RVUpdateNTG
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_009_RV_UPDATE_NTG","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("document_categoryCode").equals("DT-RV-31-1") || ::RED:DATAFROM::.getString("document_categoryCode").equals("DT-RV-31-3")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateNTG
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.getModels("GgwnettingtradeFacade","txNo="+::RED:DATAFROM::.getProperty("internal_refdoctype")),"txno:refTxNo|txtype:refTxType","GETSUMVALUE($F.getModel(\"GgwnettingtradeFacade\",$ITEM.getProperty(\"txNo\")).getProperty(\"BuyTradeItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success_rv")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("document_categoryCode").equals("DT-RV-31-1") || ::RED:DATAFROM::.getString("document_categoryCode").equals("DT-RV-31-3")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changeState
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_013_RV_WITHDRAW_CASHBALANCE","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("document_categoryCode").equals("DT-RV-31-1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=CASH_BALANCE
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=UpdateNTG condition=[RT]returnactionmain[ERT].getString("document_categoryCode").equals("DT-RV-31-1") [OR] [RT]returnactionmain[ERT].getString("document_categoryCode").equals("DT-RV-31-3") facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_GGW_NETTING_009_RV_UPDATE_NTG[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeState condition=[RT]returnactionmain[ERT].getString("document_categoryCode").equals("DT-RV-31-1") [OR] [RT]returnactionmain[ERT].getString("document_categoryCode").equals("DT-RV-31-3") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST($F.getModels("GgwnettingtradeFacade","txNo="+[RT]returnactionmain[ERT].getProperty("internal_refdoctype")),"txno:refTxNo|txtype:refTxType","GETSUMVALUE($F.getModel(\"GgwnettingtradeFacade\",$ITEM.getProperty(\"txNo\")).getProperty(\"BuyTradeItem\"),\"status\")==0")$*$state#string#Const#success_rv
  handler-ejb action=update actionname=CASH_BALANCE condition=[RT]returnactionmain[ERT].getString("document_categoryCode").equals("DT-RV-31-1") facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_GGW_NETTING_013_RV_WITHDRAW_CASHBALANCE[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_NETTING_009_RV_UPDATE_NTG](../../mappings/GEN_GGW_NETTING_009_RV_UPDATE_NTG.md) - จาก `-` → `Rv`
- mapping [GEN_GGW_NETTING_013_RV_WITHDRAW_CASHBALANCE](../../mappings/GEN_GGW_NETTING_013_RV_WITHDRAW_CASHBALANCE.md) - จาก `-` → `Rv`

### GOLDX_TRADE_M_006_CreateTSO_From_RV

```
action-handler-ejbs name=GOLDX_TRADE_M_006_CreateTSO_From_RV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GOLDX_TRADE_P_006_CreateTSO_From_RV","TransferstockFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && (::RED:DATAFROM::.getString("movementtypeCode").equals("RV-29"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockFacade action=create parameter-list=model_1 orderno=2 returnkey=createTSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("TransferstockFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_GOLDX_002_TransferStock")}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && (::RED:DATAFROM::.getString("movementtypeCode").equals("RV-29"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createFlowTSO
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createTSO condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("RV-29")) facade=TransferstockFacade parameter=model#model#setpredefinemodel#GOLDX_TRADE_P_006_CreateTSO_From_RV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createFlowTSO condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("RV-29")) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("TransferstockFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_GOLDX_002_TransferStock
```

- mapping [GOLDX_TRADE_P_006_CreateTSO_From_RV](../../mappings/GOLDX_TRADE_P_006_CreateTSO_From_RV.md) - จาก `-` → `Transferstock`

### FT_19_09_01_CreateGoldpaidGPSByRv

```
action-handler-ejbs name=FT_19_09_01_CreateGoldpaidGPSByRv
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"rvTxNo_1",::RED:DATAFROM::.getString("txNo")}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getProperty("movementTypeCode").equals("RV-30"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=GEN_TRADEX_Create_GoldPaidStockByRv parameter-list=rvTxNo_1 orderno=2 returnkey=Create_GoldPaidStockByRv
```

stringlist:
```
handler-ejbs
  handler-ejb action=GEN_TRADEX_Create_GoldPaidStockByRv actionname=Create_GoldPaidStockByRv condition=(![RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("RV-30")) facade=PluginControllerFacade parameter=rvTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")
```


### GEN_FI_M_Create_AP7_BY_RV

```
action-handler-ejbs name=GEN_FI_M_Create_AP7_BY_RV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Create_AP7_BY_RV","ApFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ap from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.auto_ap="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 && $VG.getString("GEN_FI_RV_MOVEMENTTYPE_AUTO_AP_BYMATERIAL").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")>=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_AP7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,apap b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_SumValue_APAR","ApFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,apap b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ap from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.auto_ap="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 && $VG.getString("GEN_FI_RV_MOVEMENTTYPE_AUTO_AP_BYMATERIAL").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")>=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=SumValue_APAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,apap b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat_AP7_APU","ApFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,apap b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ap from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.auto_ap="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 && $VG.getString("GEN_FI_RV_MOVEMENTTYPE_AUTO_AP_BYMATERIAL").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")>=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=RED_173953163145131
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("ApFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_001_AP7")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ap from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.auto_ap="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 && $VG.getString("GEN_FI_RV_MOVEMENTTYPE_AUTO_AP_BYMATERIAL").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")>=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=RED_173953163145131
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_AP7 condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ap from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and b.auto_ap="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 [AND] $VG.getString("GEN_FI_RV_MOVEMENTTYPE_AUTO_AP_BYMATERIAL").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")>=0 facade=ApFacade parameter=model#model#setpredefinemodel#GEN_FI_P_Create_AP7_BY_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=SumValue_APAR condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ap from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and b.auto_ap="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 [AND] $VG.getString("GEN_FI_RV_MOVEMENTTYPE_AUTO_AP_BYMATERIAL").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")>=0 facade=ApFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,apap b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_SumValue_APAR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=RED_173953163145131 condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ap from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and b.auto_ap="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 [AND] $VG.getString("GEN_FI_RV_MOVEMENTTYPE_AUTO_AP_BYMATERIAL").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")>=0 facade=ApFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from rvrv a,apap b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat_AP7_APU[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=RED_173953163145131 condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ap from rvrv a inner join rvrvmaterialitem b on a.id=b.rvid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and b.auto_ap="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 [AND] $VG.getString("GEN_FI_RV_MOVEMENTTYPE_AUTO_AP_BYMATERIAL").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")>=0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("ApFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_001_AP7
```

- mapping [GEN_FI_P_Create_AP7_BY_RV](../../mappings/GEN_FI_P_Create_AP7_BY_RV.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_SumValue_APAR](../../mappings/GEN_FI_P_SumValue_APAR.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_Update_AdjustVat_AP7_APU](../../mappings/GEN_FI_P_Update_AdjustVat_AP7_APU.md) - จาก `-` → `Ap`

### GOLDX_TRADE_M_007_RV_TOPUP_CASHBALANCE

```
action-handler-ejbs name=GOLDX_TRADE_M_007_RV_TOPUP_CASHBALANCE
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GOLDX_TRADE_P_007_RV_TOPUP_CASHBALANCE","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("RV-34")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RV_TopupCashBalance
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RV_TopupCashBalance condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("RV-34") facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GOLDX_TRADE_P_007_RV_TOPUP_CASHBALANCE[RT]returnactionmain[ERT]
```

- mapping [GOLDX_TRADE_P_007_RV_TOPUP_CASHBALANCE](../../mappings/GOLDX_TRADE_P_007_RV_TOPUP_CASHBALANCE.md) - จาก `-` → `Rv`

### GEN_GGW_M_RVPV_WALLET_BY_RECEIVEMETHOD

```
action-handler-ejbs name=GEN_GGW_M_RVPV_WALLET_BY_RECEIVEMETHOD
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_RV_WD_BY_RECEIVEMETHOD","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("txType").equals("RV") && ((!::RED:DATAFROM::.getString("document_categoryCode").equals("DT-RV-31-1")) && (!::RED:DATAFROM::.getString("movementtypeCode").equals("RV-34")) && red.plugin.core.KYCCorporation.checkRVPVMoneywallet(::RED:DATAFROM::,"process"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=withdraw_rv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_PV_TU_BY_PAYMENTMETHOD","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("txType").equals("PV") && ((!::RED:DATAFROM::.getString("document_categoryCode").equals("DT-PV-30-1")) && (!::RED:DATAFROM::.getString("movementtypeCode").equals("PV-34")) && red.plugin.core.KYCCorporation.checkRVPVMoneywallet(::RED:DATAFROM::,"process"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=topuo_pv
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=withdraw_rv condition=[RT]returnactionmain[ERT].getString("txType").equals("RV") [AND] ((![RT]returnactionmain[ERT].getString("document_categoryCode").equals("DT-RV-31-1")) [AND] (![RT]returnactionmain[ERT].getString("movementtypeCode").equals("RV-34")) [AND] red.plugin.core.KYCCorporation.checkRVPVMoneywallet([RT]returnactionmain[ERT],"process")) facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_GGW_P_RV_WD_BY_RECEIVEMETHOD[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=topuo_pv condition=[RT]returnactionmain[ERT].getString("txType").equals("PV") [AND] ((![RT]returnactionmain[ERT].getString("document_categoryCode").equals("DT-PV-30-1")) [AND] (![RT]returnactionmain[ERT].getString("movementtypeCode").equals("PV-34")) [AND] red.plugin.core.KYCCorporation.checkRVPVMoneywallet([RT]returnactionmain[ERT],"process")) facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_GGW_P_PV_TU_BY_PAYMENTMETHOD[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_P_RV_WD_BY_RECEIVEMETHOD](../../mappings/GEN_GGW_P_RV_WD_BY_RECEIVEMETHOD.md) - จาก `-` → `Rv`
- mapping [GEN_GGW_P_PV_TU_BY_PAYMENTMETHOD](../../mappings/GEN_GGW_P_PV_TU_BY_PAYMENTMETHOD.md) - จาก `-` → `Pv`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_006_RV.xml`

```
bpbd-view
  businessprocess name=GEN_FI_006_RV
```

## ตัวกรอง worklist

`GEN_FI_006_RV.xml`

```
workflow-filter
  business-process name=GEN_FI_006_RV
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=RV data-type=red.inf.rv.rv.RvModel flow-destination=4,11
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
              attribute data-from=createbyName data-type=java.lang.String search-field=v3
              attribute data-from=vat_businesspartnerName data-type=java.lang.String search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
      flow flow-id=4
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_006_RV.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_FI_006_RV_A1` → flow 1
- accept: roles `GEN_FI_006_RV_A11` → flow 11
- accept: roles `GEN_FI_006_RV_A13` → flow 13,300004,300006,300007,300009,3000014,3000015,3000016,3000017,3000021,3000022
- accept: roles `GEN_FI_006_RV_A4` → flow 4
- accept: roles `Super_SUPER_FLOW` → flow 1,4,11,13

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_006_RV.xml`
- accept: roles `GEN_FI_006_RV_A2_U` → flow 2
- accept: roles `GEN_FI_006_RV_A4_U` → flow 4
- accept: roles `Super_SUPER_FLOW` → flow 2,4

