# BP GEN_FI_002_PV

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_002_PV.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_002_PV [General]
  [1] สร้างใบสั่งจ่าย | act=newFrom | src=PV([INITIAL]),AP1(active1)@GEN_FI_001_AP1,AP1(active1P)@GEN_FI_001_AP1,AP4(active1)@GEN_FI_001_AP4,AP4(active1P)@GEN_FI_001_AP4,AP2(active)@GEN_FI_001_AP2,AP2(activeP)@GEN_FI_001_AP2,AP3(active)@GEN_FI_001_AP3,AP3(activeP)@GEN_FI_001_AP3,AP6(active)@GEN_FI_001_AP6,AP6(activeP)@GEN_FI_001_AP6,AP7(active)@GEN_FI_001_AP7,AP7(activeP)@GEN_FI_001_AP7,AR5(active)@GEN_FI_005_AR5,AR5(activeP)@GEN_FI_005_AR5,AP3(activeT)@GEN_FI_001_AP3,AR1(success1)@GEN_FI_005_AR1,NTG(active3)@GEN_GGW_NettingTrade,AP1(active1_sellstock)@GEN_FI_001_AP1 | scr=PV/create | ejb=PvFacade.create,PvFacade.update
  [2] ยืนยันใบสั่งจ่าย | act=confirm | src=PV(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PvFacade.getWFDIReferenceList
  [4] แก้ไขใบสั่งจ่าย | act=update | src=PV(new1) | scr=PV/create | ejb=WFControllerFacade.changeStateWFDIList,PvFacade.update
  [5] ยืนยันใบสั่งจ่าย | act=confirm | src=PV(new1),PV(new1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,PvFacade.getWFDIReferenceList,ApproveFacade.create
  [14] ยืนยันใบสั่งจ่าย | act=confirm | src=PV(new2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,PvFacade.getWFDIReferenceList
  [15] แก้ไขใบสั่งจ่าย | act=update | src=PV(new2) | scr=PV/create | ejb=PvFacade.update
  [6] อนุมัติใบสั่งจ่ายโดยผู้มีอำนาจคนที่ 1 | act=approve | src=PV(approvestate) | scr=/ | ejb=PvFacade.getWFDIReferenceList
  [8] อนุมัติใบสั่งจ่าย | act=confirm | src=PV(active),PV(active),PV(active),PV(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,PluginControllerFacade.UpdateARNettingAllUndo,PvFacade.getWFDIReferenceList
  [7] อนุมัติใบสั่งจ่ายโดยผู้มีอำนาจคนที่ 2 | act=approve | src=PV(approvestate) | scr=/ | ejb=PvFacade.getWFDIReferenceList
  [9] อนุมัติใบสั่งจ่ายระดับที่1 | act=approve | src=PV(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApFacade.update,PvFacade.getWFDIReferenceList,ApproveFacade.create
  [10] อนุมัติใบสั่งจ่ายระดับที่2 | act=approve | src=PV(approvestate) | scr=/ | ejb=PvFacade.getWFDIReferenceList
  [11] สร้างใบกำกับภาษีซื้อ | act=confirm | src=PV(active1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PluginControllerFacade.UpdateARNettingAllUndo,PvFacade.getWFDIReferenceList,ApproveFacade.remove
  [13] Reconcileครบ | act=waitstate | src=PV(success),PV(active2) | scr=/ | ejb=WFControllerFacade.waitstate
  [12] แก้ไขใบกำกับภาษีซื้อ | act=update | src=PV(activePTX) | scr=PV/create | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,PluginControllerFacade.UpdateARNettingAllUndo,PvFacade.update
  [17] แก้ไขใบกำกับ (Reconcileครบ) | act=update | src=PV(success1) | scr=PV/create | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,PluginControllerFacade.UpdateARNettingAllUndo,PvFacade.update
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_M_Update_AP_notUNDO

```
action-handler-ejbs name=GEN_FI_M_Update_AP_notUNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP2\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\") && ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"CLAIM_VAT\") + $F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"UNCLAIM_VAT\") + $F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PROHIBIT_VAT\"))>0) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP6\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP7\")))")}
      process ⇒ $P..{"state_1",new String("activeP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP1\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP4\")))")}
      process ⇒ $P..{"state_2",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\")) && ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")))")}
      process ⇒ $P..{"state_3",new String("activeTP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeTP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_4",new String("activeP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ar5_activeP
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=activeP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] (($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP2\")) [OR] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\") [AND] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"CLAIM_VAT\") + $F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"UNCLAIM_VAT\") + $F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PROHIBIT_VAT\"))>0) [OR]($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP6\")) [OR]($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP7\")))")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=active1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] (($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP1\")) [OR] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP4\")))")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=activeTP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] (($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\")) [AND] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")))")$*$state#string#Const#activeTP
  handler-ejb action=changeStateWFDIList actionname=ar5_activeP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#activeP
```


### GEN_FI_M_Update_AP_From_PV_notSAME

```
action-handler-ejbs name=GEN_FI_M_Update_AP_From_PV_notSAME
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AP_From_PV_notSAME","ApFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_148802928921878
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR5\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AR_From_RV_notSAME","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR5\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=RED_148803057169830
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_148802928921878 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AP_From_PV_notSAME[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=RED_148803057169830 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AR5\")[OR]$ITEM.{\"flow_refdoctype\"}.equals(\"AR1\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AR_From_RV_notSAME[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_Update_AP_From_PV_notSAME](../../mappings/GEN_FI_P_Update_AP_From_PV_notSAME.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_Update_AR_From_RV_notSAME](../../mappings/GEN_FI_P_Update_AR_From_RV_notSAME.md) - จาก `-` → `Ar`

### GEN_FI_PV_BeforeConfirm_update_AP5

```
action-handler-ejbs name=GEN_FI_PV_BeforeConfirm_update_AP5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_PV_BeforeConfirm_update_AP5","ApFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_148826989393851
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_148826989393851 condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))")$*$model#model#setpredefinemodel#GEN_FI_PV_BeforeConfirm_update_AP5[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_PV_BeforeConfirm_update_AP5](../../mappings/GEN_FI_PV_BeforeConfirm_update_AP5.md) - จาก `-` → `Ap`

### GEN_FI_PV_Update_STX_AR5

```
action-handler-ejbs name=GEN_FI_PV_Update_STX_AR5
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_PV_Update_STX_AR5","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_148827939170121
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_148827939170121 condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#GEN_FI_PV_Update_STX_AR5[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_PV_Update_STX_AR5](../../mappings/GEN_FI_PV_Update_STX_AR5.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_M_PV_Update_ARNetting_staus2

```
action-handler-ejbs name=GEN_FI_M_PV_Update_ARNetting_staus2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ARAPNettingItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && !$ITEM.{\"flow_refdoctype\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_PV_Update_ARNetting_staus2","ArFacade",LIST(::RED:DATAFROM::.getProperty("ARAPNettingItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && !$ITEM.{\"flow_refdoctype\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARAPNettingItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateAR_status2
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateAR_status2 condition=[RT]returnactionmain[ERT].getProperty("ARAPNettingItem").size()>0 facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ARAPNettingItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] !$ITEM.{\"flow_refdoctype\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_PV_Update_ARNetting_staus2[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_PV_Update_ARNetting_staus2](../../mappings/GEN_FI_P_PV_Update_ARNetting_staus2.md) - จาก `-` → `Ar`

### GEN_FI_M_Update_AP_notUNDO_UNDO

```
action-handler-ejbs name=GEN_FI_M_Update_AP_notUNDO_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && (($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP2\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP6\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP7\")))")}
      process ⇒ $P..{"state_1",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && (($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP1\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP4\")))")}
      process ⇒ $P..{"state_2",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\")) && (GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0) && ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"claim_vat\")+$F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"unclaim_vat\")+$F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"prohibit_vat\")==0)")}
      process ⇒ $P..{"state_3",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_4",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ar5_active
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=active condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] (($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP2\")) [OR] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\")) [OR]($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP6\")) [OR]($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP7\")))")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] (($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP1\")) [OR] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP4\")))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=activeT condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\")) [AND] (GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0) [AND] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"claim_vat\")+$F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"unclaim_vat\")+$F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"prohibit_vat\")==0)")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=ar5_active condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#active
```


### GEN_FI_M_Update_AP_From_PV_notSAME_undo

```
action-handler-ejbs name=GEN_FI_M_Update_AP_From_PV_notSAME_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AP_From_PV_notSAME_undo","ApFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_148802932391471
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR5\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AR_From_RV_notSAME_undo","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR5\") || $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=RED_148803069057056
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_148802932391471 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AP_From_PV_notSAME_undo[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=RED_148803069057056 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AR") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AR5\")[OR]$ITEM.{\"flow_refdoctype\"}.equals(\"AR1\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AR_From_RV_notSAME_undo[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_Update_AP_From_PV_notSAME_undo](../../mappings/GEN_FI_P_Update_AP_From_PV_notSAME_undo.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_Update_AR_From_RV_notSAME_undo](../../mappings/GEN_FI_P_Update_AR_From_RV_notSAME_undo.md) - จาก `-` → `Ar`

### GEN_FI_PV_BeforeConfirm_update_AP5_undo

```
action-handler-ejbs name=GEN_FI_PV_BeforeConfirm_update_AP5_undo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_PV_BeforeConfirm_update_AP5_undo","ApFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_148826992452147
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_148826992452147 condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))")$*$model#model#setpredefinemodel#GEN_FI_PV_BeforeConfirm_update_AP5_undo[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_PV_BeforeConfirm_update_AP5_undo](../../mappings/GEN_FI_PV_BeforeConfirm_update_AP5_undo.md) - จาก `-` → `Ap`

### GEN_FI_PV_Update_STX_AR5_UNDO

```
action-handler-ejbs name=GEN_FI_PV_Update_STX_AR5_UNDO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_PV_Update_STX_AR5_UNDO","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_148827942851793
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_148827942851793 condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#GEN_FI_PV_Update_STX_AR5_UNDO[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_PV_Update_STX_AR5_UNDO](../../mappings/GEN_FI_PV_Update_STX_AR5_UNDO.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_M_PV_Update_ARNetting_staus2_undo

```
action-handler-ejbs name=GEN_FI_M_PV_Update_ARNetting_staus2_undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ARAPNettingItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && !$ITEM.{\"flow_refdoctype\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_PV_Update_ARNetting_staus2_undo","ArFacade",LIST(::RED:DATAFROM::.getProperty("ARAPNettingItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && !$ITEM.{\"flow_refdoctype\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARAPNettingItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateAR_status1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateAR_status1 condition=[RT]returnactionmain[ERT].getProperty("ARAPNettingItem").size()>0 facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ARAPNettingItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] !$ITEM.{\"flow_refdoctype\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_PV_Update_ARNetting_staus2_undo[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_PV_Update_ARNetting_staus2_undo](../../mappings/GEN_FI_P_PV_Update_ARNetting_staus2_undo.md) - จาก `-` → `Ar`

### GEN_FI_M_CHQ_Update_ChequeBook_Form_Pv_Reserved_undo

```
action-handler-ejbs name=GEN_FI_M_CHQ_Update_ChequeBook_Form_Pv_Reserved_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Reserved_undo","ChequebookFacade",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ChequebookFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=unreserve_chaque
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=unreserve_chaque condition=LIST([RT]returnactionmain[ERT].getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")").size()>0 facade=ChequebookFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Reserved_undo[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Reserved_undo](../../mappings/GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Reserved_undo.md) - จาก `-` → `Chequebook`

### GEN_FI_M_CHQ_Update_ChequeBook_Form_Pv_Reserved

```
action-handler-ejbs name=GEN_FI_M_CHQ_Update_ChequeBook_Form_Pv_Reserved
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Reserved","ChequebookFacade",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ChequebookFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=reserve_chaque
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=reserve_chaque condition=LIST([RT]returnactionmain[ERT].getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")").size()>0 facade=ChequebookFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Reserved[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Reserved](../../mappings/GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Reserved.md) - จาก `-` → `Chequebook`

### GEN_FI_015_Taxtx_PV_CREATE_WHT_confirm

```
action-handler-ejbs name=GEN_FI_015_Taxtx_PV_CREATE_WHT_confirm
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Create_Taxtx_BY_PV","TaxtxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y") && ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TaxtxFacade action=create parameter-list=model_1 orderno=2 returnkey=createWHT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("TaxtxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_015_Taxtx")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y") && ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createflowWHT
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createWHT condition=$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y") [AND] [RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").size()>0 facade=TaxtxFacade parameter=model#model#setpredefinemodel#GEN_FI_Create_Taxtx_BY_PV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createflowWHT condition=$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y") [AND] [RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("TaxtxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_015_Taxtx
```

- mapping [GEN_FI_Create_Taxtx_BY_PV](../../mappings/GEN_FI_Create_Taxtx_BY_PV.md) - จาก `-` → `Taxtx`

### GEN_FI_FTM_007_PV_CREATE_APM_UNDO

```
action-handler-ejbs name=GEN_FI_FTM_007_PV_CREATE_APM_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM pvpv a, apmediumapmedium b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_002_PV_AUTO_CREATE_APM").equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=cancel_APM
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=cancel_APM condition=$VG.getString("GEN_FI_002_PV_AUTO_CREATE_APM").equals("Y") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM pvpv a, apmediumapmedium b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")$*$state#string#Const#cancel
```


### GEN_FI_M_Update_AP_From_PV_UNDO

```
action-handler-ejbs name=GEN_FI_M_Update_AP_From_PV_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_M_Update_AP_From_PV_UNDO","ApFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undoAP_pay.materialitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV_UNDO","ApFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=undoAP_pay.invoiceitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV_UNDO","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=undoPTX_pay.header
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_05_RV_Update_PayAmount_PTX_UNDO","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=undoPTX_pay.materialitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")!=0 && ((($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP2\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP6\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP7\"))))")}
      process ⇒ $P..{"state_5",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=AP_activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0 && ((($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP2\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP6\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP7\"))))")}
      process ⇒ $P..{"state_6",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=AP_active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")!=0 && (($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP1\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP4\")))")}
      process ⇒ $P..{"state_7",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=AP_active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0 && (($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP1\")) || ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP4\")))")}
      process ⇒ $P..{"state_8",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=AP_active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\")) && !($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AP-03\")) && ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"claim_vat\")+$F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"unclaim_vat\")+$F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"prohibit_vat\")==0)")}
      process ⇒ $P..{"state_9",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=activeT_waitPTX_AP3
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undoAP_pay.materialitem condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))")$*$model#model#setpredefinemodel#GEN_FI_M_Update_AP_From_PV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=undoAP_pay.invoiceitem condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=undoPTX_pay.header condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=undoPTX_pay.materialitem condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#F_31_02_05_RV_Update_PayAmount_PTX_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=AP_activeP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")!=0 [AND] ((($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP2\")) [OR] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\")) [OR]($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP6\")) [OR]($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP7\"))))")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=AP_active condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0 [AND] ((($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP2\")) [OR] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\")) [OR]($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP6\")) [OR]($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP7\"))))")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=AP_active1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")!=0 [AND] (($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP1\")) [OR] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP4\")))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=AP_active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0 [AND] (($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP1\")) [OR] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP4\")))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=activeT_waitPTX_AP3 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\")) [AND] !($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AP-03\")) [AND] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"claim_vat\")+$F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"unclaim_vat\")+$F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"prohibit_vat\")==0)")$*$state#string#Const#activeT
```

- mapping [GEN_FI_M_Update_AP_From_PV_UNDO](../../mappings/GEN_FI_M_Update_AP_From_PV_UNDO.md) - จาก `-` → `Ap`
- mapping [GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV_UNDO](../../mappings/GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV_UNDO.md) - จาก `-` → `Ap`
- mapping [GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV_UNDO](../../mappings/GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV_UNDO.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [F_31_02_05_RV_Update_PayAmount_PTX_UNDO](../../mappings/F_31_02_05_RV_Update_PayAmount_PTX_UNDO.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_FI_PV_UPDATE_PTX_UNDO

```
action-handler-ejbs name=GEN_FI_PV_UPDATE_PTX_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_PV_UPDATE_PTX_UNDO","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PVcreditnote_materialPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_03_Update_payAmount_PTX_from_PV_UNDO","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=PVcreditnote_headerPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_PayAmount_PTX_byCN_UNDO","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=PVcreditnote_payMatitemPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")!=0")}
      process ⇒ $P..{"state_4",new String("activeTS")}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=activeTS_header
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")!=0")}
      process ⇒ $P..{"state_5",new String("activeS")}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=activeS_header
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\") && GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_6",new String("activeTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") && GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_7",new String("activeS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=activeS
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=PVcreditnote_materialPTX condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#GEN_FI_PV_UPDATE_PTX_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=PVcreditnote_headerPTX condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#F_31_02_03_Update_payAmount_PTX_from_PV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=PVcreditnote_payMatitemPTX condition=false facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_PayAmount_PTX_byCN_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=activeTS_header condition=false facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")!=0")$*$state#string#Const#activeTS
  handler-ejb action=changeStateWFDIList actionname=activeS_header condition=false facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")!=0")$*$state#string#Const#activeS
  handler-ejb action=changeStateWFDIList actionname=activeTS condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\") [AND] GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")$*$state#string#Const#activeTS
  handler-ejb action=changeStateWFDIList actionname=activeS condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") [AND] GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")$*$state#string#Const#activeS
```

- mapping [GEN_FI_PV_UPDATE_PTX_UNDO](../../mappings/GEN_FI_PV_UPDATE_PTX_UNDO.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [F_31_02_03_Update_payAmount_PTX_from_PV_UNDO](../../mappings/F_31_02_03_Update_payAmount_PTX_from_PV_UNDO.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [GEN_FI_P_Update_PayAmount_PTX_byCN_UNDO](../../mappings/GEN_FI_P_Update_PayAmount_PTX_byCN_UNDO.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_FI_M_05_ChangeState_PTX_UNDO

```
action-handler-ejbs name=GEN_FI_M_05_ChangeState_PTX_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")) && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")}
      process ⇒ $P..{"state_1",new String("activeTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")) && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")}
      process ⇒ $P..{"state_2",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")) && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")}
      process ⇒ $P..{"state_3",new String("activeS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")) && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")")}
      process ⇒ $P..{"state_4",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=activeTS condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")$*$state#string#Const#activeTS
  handler-ejb action=changeStateWFDIList actionname=activeT condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=activeS condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")$*$state#string#Const#activeS
  handler-ejb action=changeStateWFDIList actionname=active condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")")$*$state#string#Const#active
```


### GEN_FI_M_AUTO_Create_Clearing_From_PV_UNDO

```
action-handler-ejbs name=GEN_FI_M_AUTO_Create_Clearing_From_PV_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO from pvpv a,clearingclearing b, clearingclearingapitem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY c.flow_refdocno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_UPDATE_AP_From_PV_CAP_UNDO","ApFacade",LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO from pvpv a,clearingclearing b, clearingclearingapitem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY c.flow_refdocno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateAP_CAP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM pvpv a, clearingclearing b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=close_CAP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO,c.flow_refdoctype as FLOW_REFDOCTYPE from pvpv a,clearingclearing b, clearingclearingapitem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY c.flow_refdocno",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_3",new String("active")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0 && (::RED:DATAFROM::.getString("flow_refdoctype").equals("AP2") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP3") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP6") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP7"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ap_active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO,c.flow_refdoctype as FLOW_REFDOCTYPE from pvpv a,clearingclearing b, clearingclearingapitem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY c.flow_refdocno",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_4",new String("active1")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0 && (::RED:DATAFROM::.getString("flow_refdoctype").equals("AP1") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP4"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ap_active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO from pvpv a,clearingclearing b, clearingclearingapitem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY c.flow_refdocno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_UPDATE_APinvoice_From_PV_CAP_UNDO","ApFacade",LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO from pvpv a,clearingclearing b, clearingclearingapitem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY c.flow_refdocno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=invoiceAP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO from pvpv A, clearingclearing B, clearingclearingapitem C, apap D, apapinvoiceitem F , purchasetaxinvoicepurchasetaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.apid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_SetInvoice_AP_to_PTX","PurchasetaxinvoiceFacade",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO from pvpv A, clearingclearing B, clearingclearingapitem C, apap D, apapinvoiceitem F , purchasetaxinvoicepurchasetaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.apid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=header_PTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO from pvpv A, clearingclearing B, clearingclearingapitem C, apap D, apapinvoiceitem F , purchasetaxinvoicepurchasetaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.apid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_PayAmount_PTX_byCAP_UNDO","PurchasetaxinvoiceFacade",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO from pvpv A, clearingclearing B, clearingclearingapitem C, apap D, apapinvoiceitem F , purchasetaxinvoicepurchasetaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.apid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=Mat_PTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, clearingclearing B, clearingclearingapitem C, apap D, apapinvoiceitem F , purchasetaxinvoicepurchasetaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.apid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")}
      process ⇒ $P..{"state_8",new String("activeTS")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, clearingclearing B, clearingclearingapitem C, apap D, apapinvoiceitem F , purchasetaxinvoicepurchasetaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.apid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")}
      process ⇒ $P..{"state_9",new String("activeT")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, clearingclearing B, clearingclearingapitem C, apap D, apapinvoiceitem F , purchasetaxinvoicepurchasetaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.apid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")}
      process ⇒ $P..{"state_10",new String("activeS")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=activeS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",(new Integer(0))}
      process ⇒ $P..{"refList_11",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, clearingclearing B, clearingclearingapitem C, apap D, apapinvoiceitem F , purchasetaxinvoicepurchasetaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.apid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")")}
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
  handler-ejb action=update actionname=updateAP_CAP condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO from pvpv a,clearingclearing b, clearingclearingapitem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY c.flow_refdocno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_UPDATE_AP_From_PV_CAP_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=close_CAP condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM pvpv a, clearingclearing b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")$*$state#string#Const#cancel
  handler-ejb action=changeStateWFDIList actionname=ap_active condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 [AND] ([RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP2") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP3") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP6")[OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP7")) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO,c.flow_refdoctype as FLOW_REFDOCTYPE  from pvpv a,clearingclearing b, clearingclearingapitem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY c.flow_refdocno",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=ap_active1 condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 [AND]([RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP1") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AP4")) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO,c.flow_refdoctype as FLOW_REFDOCTYPE  from pvpv a,clearingclearing b, clearingclearingapitem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY c.flow_refdocno",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#active1
  handler-ejb action=update actionname=invoiceAP condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select c.flow_refdocno as FLOW_REFDOCNO from pvpv a,clearingclearing b, clearingclearingapitem c where b.flow_refdocno=a.txno and b.id=c.clearingid and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY c.flow_refdocno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_UPDATE_APinvoice_From_PV_CAP_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=header_PTX condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO from  pvpv A, clearingclearing B, clearingclearingapitem C, apap D, apapinvoiceitem F , purchasetaxinvoicepurchasetaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.apid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_SetInvoice_AP_to_PTX[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Mat_PTX condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO from  pvpv A, clearingclearing B, clearingclearingapitem C, apap D, apapinvoiceitem F , purchasetaxinvoicepurchasetaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.apid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_PayAmount_PTX_byCAP_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=activeTS condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, clearingclearing B, clearingclearingapitem C, apap D, apapinvoiceitem F , purchasetaxinvoicepurchasetaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.apid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")$*$state#string#Const#activeTS
  handler-ejb action=changeStateWFDIList actionname=activeT condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, clearingclearing B, clearingclearingapitem C, apap D, apapinvoiceitem F , purchasetaxinvoicepurchasetaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.apid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=activeS condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, clearingclearing B, clearingclearingapitem C, apap D, apapinvoiceitem F , purchasetaxinvoicepurchasetaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.apid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")$*$state#string#Const#activeS
  handler-ejb action=changeStateWFDIList actionname=active condition=red.util.script.REDScriptCalculate.getQueryData($F,"select A.txno from clearingclearing A where A.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, clearingclearing B, clearingclearingapitem C, apap D, apapinvoiceitem F , purchasetaxinvoicepurchasetaxinvoice E where A.txno=B.flow_refdocno and B.id=C.clearingid and C.flow_refdocno=D.txno and D.id=F.apid and F.flow_refdocno=E.txno and A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")")$*$state#string#Const#active
```

- mapping [GEN_FI_P_UPDATE_AP_From_PV_CAP_UNDO](../../mappings/GEN_FI_P_UPDATE_AP_From_PV_CAP_UNDO.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_UPDATE_APinvoice_From_PV_CAP_UNDO](../../mappings/GEN_FI_P_UPDATE_APinvoice_From_PV_CAP_UNDO.md) - จาก `-` → `Ap`
- mapping [GEN_FI_SetInvoice_AP_to_PTX](../../mappings/GEN_FI_SetInvoice_AP_to_PTX.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [GEN_FI_P_Update_PayAmount_PTX_byCAP_UNDO](../../mappings/GEN_FI_P_Update_PayAmount_PTX_byCAP_UNDO.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_FI_M_Update_AR5_From_PV_UNDO

```
action-handler-ejbs name=GEN_FI_M_Update_AR5_From_PV_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AR_From_PV_UNDO","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PV_updateAR_materialitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_2",new String("activeP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changestateAR_activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0")}
      process ⇒ $P..{"state_3",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=changestateAR_active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR5\"))")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_AR_INVOICEITEM_BY_PV_UNDO","ArFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=PV_updateAR_invoiceitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_STX_PAYAMOUNT_BY_PV_UNDO","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=PV_STX_payHeader
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_07_Update_settle_STX_from_PV_UNDO","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=PV_STX_settleMaterialitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_08_RV_update_MatPay_amount_UNDO","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=PV_STX_payMaterialitem
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=PV_updateAR_materialitem condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AR_From_PV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changestateAR_activeP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=changestateAR_active condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0")$*$state#string#Const#active
  handler-ejb action=update actionname=PV_updateAR_invoiceitem condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR5\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_AR_INVOICEITEM_BY_PV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=PV_STX_payHeader condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_STX_PAYAMOUNT_BY_PV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=PV_STX_settleMaterialitem condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#F_32_02_07_Update_settle_STX_from_PV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=PV_STX_payMaterialitem condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#F_32_02_08_RV_update_MatPay_amount_UNDO[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_Update_AR_From_PV_UNDO](../../mappings/GEN_FI_P_Update_AR_From_PV_UNDO.md) - จาก `-` → `Ar`
- mapping [GEN_FI_UPDATE_AR_INVOICEITEM_BY_PV_UNDO](../../mappings/GEN_FI_UPDATE_AR_INVOICEITEM_BY_PV_UNDO.md) - จาก `-` → `Ar`
- mapping [GEN_FI_UPDATE_STX_PAYAMOUNT_BY_PV_UNDO](../../mappings/GEN_FI_UPDATE_STX_PAYAMOUNT_BY_PV_UNDO.md) - จาก `-` → `Salestaxinvoice`
- mapping [F_32_02_07_Update_settle_STX_from_PV_UNDO](../../mappings/F_32_02_07_Update_settle_STX_from_PV_UNDO.md) - จาก `-` → `Salestaxinvoice`
- mapping [F_32_02_08_RV_update_MatPay_amount_UNDO](../../mappings/F_32_02_08_RV_update_MatPay_amount_UNDO.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_M_05_ChangeState_STX_from_PV_UNDO

```
action-handler-ejbs name=GEN_FI_M_05_ChangeState_STX_from_PV_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")}
      process ⇒ $P..{"state_1",new String("activeTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"success\")")}
      process ⇒ $P..{"state_2",new String("activeS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=activeS
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=activeTS condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")$*$state#string#Const#activeTS
  handler-ejb action=changeStateWFDIList actionname=activeS condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")>$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"success\")")$*$state#string#Const#activeS
```


### GEN_FI_M_PV_UPDATE_AP1_UNDO

```
action-handler-ejbs name=GEN_FI_M_PV_UPDATE_AP1_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AP1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_PV_UPDATE_AP1_UNDO","ApFacade",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AP1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=pv_prepaid_updateAP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_2",new String("success1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changeState
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=pv_prepaid_updateAP1 condition=[RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") [AND] $ITEM.getString(\"flow_refdoctype\").equals(\"AP1\")")$*$model#model#setpredefinemodel#GEN_FI_P_PV_UPDATE_AP1_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeState condition=[RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")$*$state#string#Const#success1
```

- mapping [GEN_FI_P_PV_UPDATE_AP1_UNDO](../../mappings/GEN_FI_P_PV_UPDATE_AP1_UNDO.md) - จาก `-` → `Ap`

### GEN_FI_M_CHQ_Update_ChequeBook_Form_Pv_new_UNDO

```
action-handler-ejbs name=GEN_FI_M_CHQ_Update_ChequeBook_Form_Pv_new_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new_UNDO","ChequebookFacade",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ChequebookFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=chaquebook_void
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=chaquebook_void condition=LIST([RT]returnactionmain[ERT].getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")").size()>0 facade=ChequebookFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new_UNDO[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new_UNDO](../../mappings/GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new_UNDO.md) - จาก `-` → `Chequebook`

### F_31_01_02_Update_AP5_from_PV_UNDO

```
action-handler-ejbs name=F_31_01_02_Update_AP5_from_PV_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_31_01_02_Update_AP5_from_PV_UNDO","ApFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=payAmount_AP5_Mat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_31_01_03_Update_AP5_invoiceItem_from_PV_UNDO","ApFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=payAmount_AP5_Invoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_3",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeP_AP5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0")}
      process ⇒ $P..{"state_4",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active1_AP5
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=payAmount_AP5_Mat condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))")$*$model#model#setpredefinemodel#F_31_01_02_Update_AP5_from_PV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=payAmount_AP5_Invoice condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))")$*$model#model#setpredefinemodel#F_31_01_03_Update_AP5_invoiceItem_from_PV_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=activeP_AP5 condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=active1_AP5 condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0 [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_amount\")==0")$*$state#string#Const#active1
```

- mapping [F_31_01_02_Update_AP5_from_PV_UNDO](../../mappings/F_31_01_02_Update_AP5_from_PV_UNDO.md) - จาก `-` → `Ap`
- mapping [F_31_01_03_Update_AP5_invoiceItem_from_PV_UNDO](../../mappings/F_31_01_03_Update_AP5_invoiceItem_from_PV_UNDO.md) - จาก `-` → `Ap`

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

### GEN_FI_M_PV_UPDATE_AR1_UNDO

```
action-handler-ejbs name=GEN_FI_M_PV_UPDATE_AR1_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_PV_UPDATE_AR1_UNDO","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_AR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_2",new String("success1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=AR1_success1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_AR1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR1") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\")")$*$model#model#setpredefinemodel#GEN_FI_PV_UPDATE_AR1_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=AR1_success1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR1") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")$*$state#string#Const#success1
```

- mapping [GEN_FI_PV_UPDATE_AR1_UNDO](../../mappings/GEN_FI_PV_UPDATE_AR1_UNDO.md) - จาก `-` → `Ar`

### GOLDX_TRADE_M_005_PV_ReturnMarginBuy_undo

```
action-handler-ejbs name=GOLDX_TRADE_M_005_PV_ReturnMarginBuy_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GOLDX_TRADE_P_005_PV_ReturnMarginBuy_undo","PvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && (::RED:DATAFROM::.getString("movementtypeCode").equals("PV-28") || ::RED:DATAFROM::.getString("movementtypeCode").equals("PV-30") || ::RED:DATAFROM::.getString("movementtypeCode").equals("PV-29"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=ReturnMarginBuy_revert
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=ReturnMarginBuy_revert condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("PV-28") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("PV-30") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("PV-29")) facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GOLDX_TRADE_P_005_PV_ReturnMarginBuy_undo[RT]returnactionmain[ERT]
```

- mapping [GOLDX_TRADE_P_005_PV_ReturnMarginBuy_undo](../../mappings/GOLDX_TRADE_P_005_PV_ReturnMarginBuy_undo.md) - จาก `-` → `Pv`

### GEN_GGW_M_Margin_004_UnApprove_PV_GI

```
action-handler-ejbs name=GEN_GGW_M_Margin_004_UnApprove_PV_GI
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_011_UnApprove_PV","PvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && (::RED:DATAFROM::.getString("movementtypeCode").equals("PV-26"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undoReturnMarginBuy
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_012_UnApprove_GI","GiFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && (::RED:DATAFROM::.getString("movementtypeCode").equals("GI-44"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=undoReturnMarginBuy_GI
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undoReturnMarginBuy condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("PV-26")) facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_Margin_011_UnApprove_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=undoReturnMarginBuy_GI condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("GI-44")) facade=GiFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_Margin_012_UnApprove_GI[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_Margin_011_UnApprove_PV](../../mappings/GEN_GGW_Margin_011_UnApprove_PV.md) - จาก `-` → `Pv`
- mapping [GEN_GGW_Margin_012_UnApprove_GI](../../mappings/GEN_GGW_Margin_012_UnApprove_GI.md) - จาก `-` → `Gi`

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

### GEN_FI_FTM_007_PV_CREATE_APM

```
action-handler-ejbs name=GEN_FI_FTM_007_PV_CREATE_APM
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_status_PaymentItem","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updatePaymentPV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Create_APM_BY_PV","ApmediumFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_002_PV_AUTO_CREATE_APM").equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApmediumFacade action=create parameter-list=model_2 orderno=3 returnkey=createAPM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"docList_3",LIST($F.getModels("ApmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_FI_013_Apmedium")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_002_PV_AUTO_CREATE_APM").equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_3|docList_3|state_3|bpName_3 orderno=4 returnkey=createflowAPM
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updatePaymentPV condition=[RT]returnactionmain[ERT].getProperty("PaymentItem").size()>0 facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Update_status_PaymentItem[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=createAPM condition=$VG.getString("GEN_FI_002_PV_AUTO_CREATE_APM").equals("Y") facade=ApmediumFacade parameter=model#model#setpredefinemodel#GEN_FI_Create_APM_BY_PV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createflowAPM condition=$VG.getString("GEN_FI_002_PV_AUTO_CREATE_APM").equals("Y") facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("ApmediumFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_013_Apmedium
```

- mapping [GEN_FI_P_Update_status_PaymentItem](../../mappings/GEN_FI_P_Update_status_PaymentItem.md) - จาก `-` → `Pv`
- mapping [GEN_FI_Create_APM_BY_PV](../../mappings/GEN_FI_Create_APM_BY_PV.md) - จาก `-` → `Apmedium`

### GEN_FI_015_Taxtx_PV_CREATE_WHT

```
action-handler-ejbs name=GEN_FI_015_Taxtx_PV_CREATE_WHT
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Create_Taxtx_BY_PV","TaxtxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (!$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) && ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TaxtxFacade action=create parameter-list=model_1 orderno=2 returnkey=createWHT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("TaxtxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_015_Taxtx")}
    and-condition
      condition ⇒ (!$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) && ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createflowWHT
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createWHT condition=(!$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) [AND] [RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").size()>0 facade=TaxtxFacade parameter=model#model#setpredefinemodel#GEN_FI_Create_Taxtx_BY_PV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createflowWHT condition=(!$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) [AND] [RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("TaxtxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_015_Taxtx
```

- mapping [GEN_FI_Create_Taxtx_BY_PV](../../mappings/GEN_FI_Create_Taxtx_BY_PV.md) - จาก `-` → `Taxtx`

### GEN_FI_M_Update_AP_From_PV

```
action-handler-ejbs name=GEN_FI_M_Update_AP_From_PV
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FIFO_Payment_to_Material_PV","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=FIFO_PayToMat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AP_From_PV","ApFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update_ap
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AP3\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AP4\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AP6\"))")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FIFO_PV_to_AP_InvoiceItem","ApFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AP3\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AP4\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AP6\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=FIFO_Pay_APInvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_PV","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Update_PV_RefTaxinvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP\"))")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV","ApFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_AP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=Update_PTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_05_RV_Update_PayAmount_PTX","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=Update_PTX_payMatitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_8",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=changeStateAP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(::RED:DATAFROM::.getProperty("MaterialItem").findAll("flow_refdoctype","AP1").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 && $F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"vat_amount\")==0")}
      process ⇒ $P..{"state_9",new String("success1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP") && ($VG.getString("GEN_FI_PV_Movementtype_notCreatePTX").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")==-1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=changeStateAP1_settle
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\")) && !($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AP-03\")) && ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"claim_vat\")+$F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"unclaim_vat\")+$F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"prohibit_vat\")==0) && $F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"vat_type\")!=0 && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_10",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=successT_waitPTX_AP3
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=FIFO_PayToMat condition=false facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_FIFO_Payment_to_Material_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_ap condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AP_From_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=FIFO_Pay_APInvoice condition=false facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AP3\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AP4\")||$ITEM.{\"flow_refdoctype\"}.equals(\"AP6\"))")$*$model#model#setpredefinemodel#GEN_FI_P_FIFO_PV_to_AP_InvoiceItem[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_PV_RefTaxinvoice condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_AP condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_PTX condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_PTX_payMatitem condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")$*$model#model#setpredefinemodel#F_31_02_05_RV_Update_PayAmount_PTX[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeStateAP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=changeStateAP1_settle condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") [AND] ($VG.getString("GEN_FI_PV_Movementtype_notCreatePTX").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")==-1) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").findAll("flow_refdoctype","AP1").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0 [AND] $F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"vat_amount\")==0")$*$state#string#Const#success1
  handler-ejb action=changeStateWFDIList actionname=successT_waitPTX_AP3 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\").equals(\"AP3\")) [AND] !($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AP-03\")) [AND] ($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"claim_vat\")+$F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"unclaim_vat\")+$F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"prohibit_vat\")==0) [AND] $F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"vat_type\")!=0 [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#successT
```

- mapping [GEN_FI_P_FIFO_Payment_to_Material_PV](../../mappings/GEN_FI_P_FIFO_Payment_to_Material_PV.md) - จาก `-` → `Pv`
- mapping [GEN_FI_P_Update_AP_From_PV](../../mappings/GEN_FI_P_Update_AP_From_PV.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_FIFO_PV_to_AP_InvoiceItem](../../mappings/GEN_FI_P_FIFO_PV_to_AP_InvoiceItem.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_PV](../../mappings/GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_PV.md) - จาก `-` → `Pv`
- mapping [GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV](../../mappings/GEN_FI_UPDATE_AP_INVOICEITEM_BY_RV.md) - จาก `-` → `Ap`
- mapping [GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV](../../mappings/GEN_FI_UPDATE_PTX_PAYAMOUNT_BY_RV.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [F_31_02_05_RV_Update_PayAmount_PTX](../../mappings/F_31_02_05_RV_Update_PayAmount_PTX.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_FI_M_PV_UPDATE_PTX

```
action-handler-ejbs name=GEN_FI_M_PV_UPDATE_PTX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_PV_UPDATE_PTX","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update settle PTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_03_Update_payAmount_PTX_from_PV","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update pay_amount PTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_PayAmount_PTX_byCN","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update Matpay_amount PTX
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update settle PTX condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#GEN_FI_PV_UPDATE_PTX[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update pay_amount PTX condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#F_31_02_03_Update_payAmount_PTX_from_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update Matpay_amount PTX condition=false facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_PayAmount_PTX_byCN[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_PV_UPDATE_PTX](../../mappings/GEN_FI_PV_UPDATE_PTX.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [F_31_02_03_Update_payAmount_PTX_from_PV](../../mappings/F_31_02_03_Update_payAmount_PTX_from_PV.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [GEN_FI_P_Update_PayAmount_PTX_byCN](../../mappings/GEN_FI_P_Update_PayAmount_PTX_byCN.md) - จาก `-` → `Purchasetaxinvoice`

### GEN_FI_M_04_ChangeState_PTX

```
action-handler-ejbs name=GEN_FI_M_04_ChangeState_PTX
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")==0")}
      process ⇒ $P..{"state_1",new String("successT")}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\") && GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_3",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\") && GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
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
  handler-ejb action=changeStateWFDIList actionname=successT condition=false facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")==0")$*$state#string#Const#successT
  handler-ejb action=changeStateWFDIList actionname=success condition=false facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"settlement_status\")==0")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=successT condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\") [AND] GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")$*$state#string#Const#successT
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\") [AND] GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")$*$state#string#Const#success
```


### GEN_FI_M_05_ChangeState_PTX

```
action-handler-ejbs name=GEN_FI_M_05_ChangeState_PTX
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(-1)) || (red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(0))) && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")}
      process ⇒ $P..{"state_1",new String("successTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=successTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(-1)) || (red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(0))) && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")}
      process ⇒ $P..{"state_2",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(-1)) || (red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(0))) && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")}
      process ⇒ $P..{"state_3",new String("successS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(-1)) || (red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\")+$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"positive_adjust_vat\")))==(0))) && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\")")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=success
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=successTS condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\"))==(-1))[OR](red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\"))==(0))) [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")$*$state#string#Const#successTS
  handler-ejb action=changeStateWFDIList actionname=successT condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\"))==(-1))[OR](red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\"))==(0))) [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")$*$state#string#Const#successT
  handler-ejb action=changeStateWFDIList actionname=successS condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\"))==(-1))[OR](red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\"))==(0))) [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")$*$state#string#Const#successS
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("AP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","((red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\"))==(-1))[OR](red.kernel.util.MyMath.myCompareDouble($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\"),$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\"))==(0))) [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\")")$*$state#string#Const#success
```


### GEN_FI_M_AUTO_Create_Clearing_From_PV

```
action-handler-ejbs name=GEN_FI_M_AUTO_Create_Clearing_From_PV
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_CREATE_CLEARING_BY_PV_AP","ClearingFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select c.txno,c.txtype,c.txdate,d.detailorderno,d.netamount_after_vat,d.pay_amount,d.materialcode,(d.netamount_after_vat-d.pay_amount) as unpaid from pvpv a,pvpvmaterialitem b,apap c,apapmaterialitem d where a.id=b.pvid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.flow_refdocno=c.txno and c.id=d.apid and d.check_tolerance="+red.kernel.dao.SQLTools.SQLString("Y")+" and d.status<>0 and (d.netamount_after_vat-d.pay_amount<=if(d.tolerance_value_loss_amount<d.netamount_after_vat*d.tolerance_value_loss_percent/100,d.tolerance_value_loss_amount,d.netamount_after_vat*d.tolerance_value_loss_percent/100))","").size()>0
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
      process ⇒ $P..{"bpName_3",new String("GEN_FI_009_Clearing_AP")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"clearing"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"clearing"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=changestate_clearing
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=clearing condition=red.util.script.REDScriptCalculate.getQueryData($F,"select c.txno,c.txtype,c.txdate,d.detailorderno,d.netamount_after_vat,d.pay_amount,d.materialcode,(d.netamount_after_vat-d.pay_amount) as unpaid from pvpv a,pvpvmaterialitem b,apap c,apapmaterialitem d where a.id=b.pvid and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+"  and b.flow_refdocno=c.txno  and c.id=d.apid and d.check_tolerance="+red.kernel.dao.SQLTools.SQLString("Y")+" and d.status<>0 and (d.netamount_after_vat-d.pay_amount<=if(d.tolerance_value_loss_amount<d.netamount_after_vat*d.tolerance_value_loss_percent/100,d.tolerance_value_loss_amount,d.netamount_after_vat*d.tolerance_value_loss_percent/100))","").size()>0 facade=ClearingFacade parameter=model#model#setpredefinemodel#GEN_FI_CREATE_CLEARING_BY_PV_AP[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=after_create condition=[RTV]clearing[ERTV] != null [AND] [RT]clearing[ERT].getProperty("txNo") != null facade=ClearingFacade parameter=oldTxNo#String#System#[RT]clearing[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_Update_AfterUpdate_Create_CAP[RT]clearing[ERT]
  handler-ejb action=createDIPI actionname=changestate_clearing condition=[RTV]clearing[ERTV] != null [AND] [RT]clearing[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]clearing[ERT].getString("txType")$*$txNo#string#System#[RT]clearing[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_009_Clearing_AP
```

- mapping [GEN_FI_CREATE_CLEARING_BY_PV_AP](../../mappings/GEN_FI_CREATE_CLEARING_BY_PV_AP.md) - จาก `-` → `Clearing`
- mapping [GEN_FI_Update_AfterUpdate_Create_CAP](../../mappings/GEN_FI_Update_AfterUpdate_Create_CAP.md) - จาก `-` → `Clearing`

### GEN_FI_M_Update_AR5_From_PV

```
action-handler-ejbs name=GEN_FI_M_Update_AR5_From_PV
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FIFO_Payment_to_Material_PV","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_PV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AR_From_PV","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_3",new String("activeP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=changeStateAR_activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=changeStateAR_success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_PV","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_PV_RefTaxinvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR5\"))")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_AR_INVOICEITEM_BY_PV","ArFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=Update_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_STX_PAYAMOUNT_BY_PV","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=Update_STX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_07_Update_settle_STX_from_PV","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=Update_STX_settlement
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_9",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_08_RV_update_MatPay_amount","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0 && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_9|model_9 orderno=10 returnkey=Update_STX_payamount
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_PV condition=false facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_FIFO_Payment_to_Material_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_AR condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AR_From_PV[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeStateAR_activeP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=changeStateAR_success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
  handler-ejb action=update actionname=Update_PV_RefTaxinvoice condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_AR condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR5\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_AR_INVOICEITEM_BY_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_STX condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_STX_PAYAMOUNT_BY_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_STX_settlement condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#F_32_02_07_Update_settle_STX_from_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_STX_payamount condition=[RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")$*$model#model#setpredefinemodel#F_32_02_08_RV_update_MatPay_amount[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_FIFO_Payment_to_Material_PV](../../mappings/GEN_FI_P_FIFO_Payment_to_Material_PV.md) - จาก `-` → `Pv`
- mapping [GEN_FI_P_Update_AR_From_PV](../../mappings/GEN_FI_P_Update_AR_From_PV.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_PV](../../mappings/GEN_FI_P_FIFO_Payment_to_RefTaxinvoice_PV.md) - จาก `-` → `Pv`
- mapping [GEN_FI_UPDATE_AR_INVOICEITEM_BY_PV](../../mappings/GEN_FI_UPDATE_AR_INVOICEITEM_BY_PV.md) - จาก `-` → `Ar`
- mapping [GEN_FI_UPDATE_STX_PAYAMOUNT_BY_PV](../../mappings/GEN_FI_UPDATE_STX_PAYAMOUNT_BY_PV.md) - จาก `-` → `Salestaxinvoice`
- mapping [F_32_02_07_Update_settle_STX_from_PV](../../mappings/F_32_02_07_Update_settle_STX_from_PV.md) - จาก `-` → `Salestaxinvoice`
- mapping [F_32_02_08_RV_update_MatPay_amount](../../mappings/F_32_02_08_RV_update_MatPay_amount.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_M_05_ChangeState_STX_from_PV

```
action-handler-ejbs name=GEN_FI_M_05_ChangeState_STX_from_PV
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")}
      process ⇒ $P..{"state_1",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")}
      process ⇒ $P..{"state_2",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")}
      process ⇒ $P..{"state_3",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"active\")")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=success
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=successT condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")$*$state#string#Const#successT
  handler-ejb action=changeStateWFDIList actionname=successT condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")$*$state#string#Const#successT
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getDouble(\"pay_amount\") [AND] $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"status\").equals(\"active\")")$*$state#string#Const#success
```


### GEN_FI_M_PV_UPDATE_AP1

```
action-handler-ejbs name=GEN_FI_M_PV_UPDATE_AP1
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AP1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_PV_UPDATE_AP1","ApFacade",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AP1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=settle_AP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changeState_AP1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=settle_AP1 condition=[RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") [AND] $ITEM.getString(\"flow_refdoctype\").equals(\"AP1\")")$*$model#model#setpredefinemodel#GEN_FI_P_PV_UPDATE_AP1[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeState_AP1 condition=[RT]returnactionmain[ERT].getProperty("PrepaidItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")$*$state#string#Const#success
```

- mapping [GEN_FI_P_PV_UPDATE_AP1](../../mappings/GEN_FI_P_PV_UPDATE_AP1.md) - จาก `-` → `Ap`

### FT_48_06_04_CreateGltx_PV_wildfly

```
action-handler-ejbs name=FT_48_06_04_CreateGltx_PV_wildfly
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_58_06_05_AssignDistributeprofitcenterPV","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && !::RED:DATAFROM::.getProperty("distribute_cost").equals("userdefine") && !::RED:DATAFROM::.getProperty("distribute_cost").equals("N")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=AssignDistributecostcenter
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_04_CreateGltx_PV_wildfly","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.fi.ConditionList.checkCreateGLTX_new(::RED:DATAFROM::)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"docList_3",LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_AC_005")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_3|docList_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_GL
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPU_PV","ApsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ((::RED:DATAFROM::.getString("init_type").equals("Y") && (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid left join apsubledgerupdateapsubledgerupdate d on d.flow_refdocno=b.flow_refdocno where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) || (::RED:DATAFROM::.getString("init_type").equals("N") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) || (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvpaymentitem b on a.id=b.pvid inner join paymentmethodpaymentmethod rec on rec.id=b.paymentmethodid left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_4 orderno=5 returnkey=CreateAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=ChangeStateNewPI_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPSU_PV","ApspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") && ((::RED:DATAFROM::.getString("init_type").equals("Y") && (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid left join apspecialsubledgerupdateapspecialsubledgerupdate d on d.flow_refdocno=b.flow_refdocno inner join apspecialsubledgerupdateapspecialsubledgerupdateglaccountitem f on d.id=f.apspecialsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and f.cr>0 and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) || (::RED:DATAFROM::.getString("init_type").equals("N") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) || (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvpaymentitem b on a.id=b.pvid inner join paymentmethodpaymentmethod rec on rec.id=b.paymentmethodid left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=create parameter-list=model_6 orderno=7 returnkey=CreateAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_7",$CURRENTUSERID}
      process ⇒ $P..{"txType_7",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_7",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_7",new String("new")}
      process ⇒ $P..{"bpName_7",new String("GEN_FI_021_APSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_7|txType_7|txNo_7|state_7|bpName_7 orderno=8 returnkey=ChangeStateNewPI_APSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARU_PV","ArsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") && ((::RED:DATAFROM::.getString("init_type").equals("Y") && (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid left join arsubledgerupdatearsubledgerupdate d on d.flow_refdocno=b.flow_refdocno where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) || (::RED:DATAFROM::.getString("init_type").equals("N") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) || (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvpaymentitem b on a.id=b.pvid inner join paymentmethodpaymentmethod rec on rec.id=b.paymentmethodid left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_8 orderno=9 returnkey=CreateARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_9",$CURRENTUSERID}
      process ⇒ $P..{"txType_9",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_9",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_9",new String("new")}
      process ⇒ $P..{"bpName_9",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_9|txType_9|txNo_9|state_9|bpName_9 orderno=10 returnkey=ChangeStateNewPI_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_10",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARSU_PV","ArspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") && ((::RED:DATAFROM::.getString("init_type").equals("Y") && (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid left join arspecialsubledgerupdatearspecialsubledgerupdate d on d.flow_refdocno=b.flow_refdocno inner join arspecialsubledgerupdatearspecialsubledgerupdateglaccountitem f on d.id=f.arspecialsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and f.dr>0 and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) || (::RED:DATAFROM::.getString("init_type").equals("N") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) || (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvpaymentitem b on a.id=b.pvid inner join paymentmethodpaymentmethod rec on rec.id=b.paymentmethodid left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=create parameter-list=model_10 orderno=11 returnkey=CreateARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_11",$CURRENTUSERID}
      process ⇒ $P..{"txType_11",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_11",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_11",new String("new")}
      process ⇒ $P..{"bpName_11",new String("GEN_FI_022_ARSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_11|txType_11|txNo_11|state_11|bpName_11 orderno=12 returnkey=ChangeStateNewPI_ARSU
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=AssignDistributecostcenter condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "gltx")  [AND] ![RT]returnactionmain[ERT].getProperty("distribute_cost").equals("userdefine") [AND] ![RT]returnactionmain[ERT].getProperty("distribute_cost").equals("N") facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_58_06_05_AssignDistributeprofitcenterPV[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_Gltx condition=red.plugin.core.fi.ConditionList.checkCreateGLTX_new([RT]returnactionmain[ERT]) facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_06_04_CreateGltx_PV_wildfly[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateNewPI_GL condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a  where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=create actionname=CreateAPU condition=(([RT]returnactionmain[ERT].getString("init_type").equals("Y") [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid left join apsubledgerupdateapsubledgerupdate d on d.flow_refdocno=b.flow_refdocno where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) [OR] ([RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) [OR]  (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvpaymentitem b on a.id=b.pvid inner join paymentmethodpaymentmethod rec on rec.id=b.paymentmethodid left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0)) facade=ApsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPU_PV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_APU condition=[RTV]CreateAPU[ERTV] != null [AND] [RT]CreateAPU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateAPU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateAPU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_012_APUpdate
  handler-ejb action=create actionname=CreateAPSU condition=$VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") [AND] (([RT]returnactionmain[ERT].getString("init_type").equals("Y") [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid left join apspecialsubledgerupdateapspecialsubledgerupdate d on d.flow_refdocno=b.flow_refdocno inner join apspecialsubledgerupdateapspecialsubledgerupdateglaccountitem f on d.id=f.apspecialsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and f.cr>0 and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) [OR] ([RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0)  [OR]  (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvpaymentitem b on a.id=b.pvid inner join paymentmethodpaymentmethod rec on rec.id=b.paymentmethodid left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0)) facade=ApspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPSU_PV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_APSU condition=[RTV]CreateAPSU[ERTV] != null [AND] [RT]CreateAPSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateAPSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateAPSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_021_APSpecialUpdate
  handler-ejb action=create actionname=CreateARU condition=$VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") [AND] (([RT]returnactionmain[ERT].getString("init_type").equals("Y") [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid left join arsubledgerupdatearsubledgerupdate d on d.flow_refdocno=b.flow_refdocno where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) [OR] ([RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) [OR] (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvpaymentitem b on a.id=b.pvid inner join paymentmethodpaymentmethod rec on rec.id=b.paymentmethodid left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("N")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0)) facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARU_PV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_ARU condition=[RTV]CreateARU[ERTV] != null [AND] [RT]CreateARU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateARU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateARU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=create actionname=CreateARSU condition=$VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") [AND] (([RT]returnactionmain[ERT].getString("init_type").equals("Y") [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select d.txno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid left join arspecialsubledgerupdatearspecialsubledgerupdate d on d.flow_refdocno=b.flow_refdocno inner join arspecialsubledgerupdatearspecialsubledgerupdateglaccountitem f on d.id=f.arspecialsubledgerupdateid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and f.dr>0 and d.status n"+"ot in ( "+red.kernel.dao.SQLTools.SQLString("cancel") + "," +red.kernel.dao.SQLTools.SQLString("success_revert") + ") gro"+"up by b.flow_refdocno " , "").size()>0)) [OR] ([RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.netamount_after_vat),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.netamount_after_vat),0) as cramount, b.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or  ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in  (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , b.vat_businesspartnercode having SUM(b.netamount_after_vat)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.vat_businesspartnercode ", "").size()>0) [OR] (red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.MEDIUM_AMOUNT),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.MEDIUM_AMOUNT),0) as cramount, b.PAYEECODE as vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from pvpv a inner join pvpvpaymentitem b on a.id=b.pvid inner join paymentmethodpaymentmethod rec on rec.id=b.paymentmethodid left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x  where x.movementtypeid=a.movementtypeid  and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.glaccountid= rec.glaccountid left join glaccountglaccount gl on gl.id=rec.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("rec")+" and gl.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and gl.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" group by h.glaccountcode , h.side , b.PAYEECODE having SUM(b.MEDIUM_AMOUNT)>0 and h.glaccountcode is not null  order by h.glaccountcode , h.side , b.PAYEECODE ", "").size()>0)) facade=ArspecialsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARSU_PV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_ARSU condition=[RTV]CreateARSU[ERTV] != null [AND] [RT]CreateARSU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateARSU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateARSU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_022_ARSpecialUpdate
```

- mapping [F_58_06_05_AssignDistributeprofitcenterPV](../../mappings/F_58_06_05_AssignDistributeprofitcenterPV.md) - จาก `-` → `Pv`
- mapping [F_48_06_04_CreateGltx_PV_wildfly](../../mappings/F_48_06_04_CreateGltx_PV_wildfly.md) - จาก `-` → `Gltx`
- mapping [F_41_04_02_CreateAPU_PV](../../mappings/F_41_04_02_CreateAPU_PV.md) - จาก `-` → `Apsubledgerupdate`
- mapping [F_41_04_02_CreateAPSU_PV](../../mappings/F_41_04_02_CreateAPSU_PV.md) - จาก `-` → `Apspecialsubledgerupdate`
- mapping [F_41_04_01_CreateARU_PV](../../mappings/F_41_04_01_CreateARU_PV.md) - จาก `-` → `Arsubledgerupdate`
- mapping [F_41_04_01_CreateARSU_PV](../../mappings/F_41_04_01_CreateARSU_PV.md) - จาก `-` → `Arspecialsubledgerupdate`

### GEN_FI_M_CHQ_Update_ChequeBook_Form_Pv_new

```
action-handler-ejbs name=GEN_FI_M_CHQ_Update_ChequeBook_Form_Pv_new
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new","ChequebookFacade",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ChequebookFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_chquebook
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select a.code from chequebookchequebook a,chequebookchequebookchequeitem b where a.id=b.chequebookid and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by a.code",""), "code:code:key","true")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CHQ_Update_ChequeBook_is_complete_Form_Pv","ChequebookFacade",LIST(QUERYDATA("select a.code from chequebookchequebook a,chequebookchequebookchequeitem b where a.id=b.chequebookid and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by a.code",""), "code:code:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ChequebookFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update_chquebook2
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_chquebook condition=LIST([RT]returnactionmain[ERT].getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")").size()>0 facade=ChequebookFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_chquebook2 condition=LIST([RT]returnactionmain[ERT].getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")").size()>0 facade=ChequebookFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select a.code from chequebookchequebook a,chequebookchequebookchequeitem b where a.id=b.chequebookid and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" group by a.code",""), "code:code:key","true")$*$model#model#setpredefinemodel#GEN_FI_P_CHQ_Update_ChequeBook_is_complete_Form_Pv[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new](../../mappings/GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new.md) - จาก `-` → `Chequebook`
- mapping [GEN_FI_P_CHQ_Update_ChequeBook_is_complete_Form_Pv](../../mappings/GEN_FI_P_CHQ_Update_ChequeBook_is_complete_Form_Pv.md) - จาก `-` → `Chequebook`

### F_36_06_01_Update_CAP

```
action-handler-ejbs name=F_36_06_01_Update_CAP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_36_06_01_Update_CAP","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select c.txno,c.txtype,c.txdate,d.detailorderno,d.netamount_after_vat,d.pay_amount,d.materialcode,(d.netamount_after_vat-d.pay_amount) as unpaid from pvpv a,pvpvmaterialitem b,apap c,apapmaterialitem d where a.id=b.pvid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.flow_refdocno=c.txno and c.id=d.apid and d.check_tolerance="+red.kernel.dao.SQLTools.SQLString("Y")+" and d.status=1 and (d.netamount_after_vat-d.pay_amount<=if(d.tolerance_value_loss_amount<d.netamount_after_vat*d.tolerance_value_loss_percent/100,d.tolerance_value_loss_amount,d.netamount_after_vat*d.tolerance_value_loss_percent/100))","").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_clearingItem
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_clearingItem condition=red.util.script.REDScriptCalculate.getQueryData($F,"select c.txno,c.txtype,c.txdate,d.detailorderno,d.netamount_after_vat,d.pay_amount,d.materialcode,(d.netamount_after_vat-d.pay_amount) as unpaid from pvpv a,pvpvmaterialitem b,apap c,apapmaterialitem d where a.id=b.pvid and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+"  and b.flow_refdocno=c.txno  and c.id=d.apid and d.check_tolerance="+red.kernel.dao.SQLTools.SQLString("Y")+" and d.status=1 and (d.netamount_after_vat-d.pay_amount<=if(d.tolerance_value_loss_amount<d.netamount_after_vat*d.tolerance_value_loss_percent/100,d.tolerance_value_loss_amount,d.netamount_after_vat*d.tolerance_value_loss_percent/100))","").size()>0 facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_36_06_01_Update_CAP[RT]returnactionmain[ERT]
```

- mapping [F_36_06_01_Update_CAP](../../mappings/F_36_06_01_Update_CAP.md) - จาก `-` → `Pv`

### F_31_01_02_Update_AP5_from_PV

```
action-handler-ejbs name=F_31_01_02_Update_AP5_from_PV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_31_01_02_Update_AP5_from_PV","ApFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update pay ap5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_31_01_03_Update_AP5_invoiceItem_from_PV","ApFacade",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=inoice AP5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_3",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("CreditNoteItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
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
  handler-ejb action=update actionname=update pay ap5 condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))")$*$model#model#setpredefinemodel#F_31_01_02_Update_AP5_from_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=inoice AP5 condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"parent_refdoctype\"}.startsWith(\"AP5\"))")$*$model#model#setpredefinemodel#F_31_01_03_Update_AP5_invoiceItem_from_PV[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=activeP condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#active1P
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getProperty("CreditNoteItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("CreditNoteItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"parent_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#success
```

- mapping [F_31_01_02_Update_AP5_from_PV](../../mappings/F_31_01_02_Update_AP5_from_PV.md) - จาก `-` → `Ap`
- mapping [F_31_01_03_Update_AP5_invoiceItem_from_PV](../../mappings/F_31_01_03_Update_AP5_invoiceItem_from_PV.md) - จาก `-` → `Ap`

### GEN_FI_M_PV_UPDATE_AR1

```
action-handler-ejbs name=GEN_FI_M_PV_UPDATE_AR1
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_PV_UPDATE_AR1","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_AR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=AR1_success
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_AR1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR1") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\")")$*$model#model#setpredefinemodel#GEN_FI_PV_UPDATE_AR1[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=AR1_success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR1") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")$*$state#string#Const#success
```

- mapping [GEN_FI_PV_UPDATE_AR1](../../mappings/GEN_FI_PV_UPDATE_AR1.md) - จาก `-` → `Ar`

### GEN_FI_002_PV_changeState_WHT

```
action-handler-ejbs name=GEN_FI_002_PV_changeState_WHT
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, taxtxtaxtx E where A.txno=E.flow_refdocno AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"wait1\")")}
      process ⇒ $P..{"state_1",new String("wait")}
    and-condition
      condition ⇒ ($VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) && ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=wait
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, taxtxtaxtx E where A.txno=E.flow_refdocno AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1\")")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ ($VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) && ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, taxtxtaxtx E where A.txno=E.flow_refdocno AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1T\")")}
      process ⇒ $P..{"state_3",new String("activeT")}
    and-condition
      condition ⇒ ($VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) && ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from pvpv A, taxtxtaxtx E where A.txno=E.flow_refdocno AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1P\")")}
      process ⇒ $P..{"state_4",new String("activeP")}
    and-condition
      condition ⇒ ($VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) && ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=activeP
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=wait condition=($VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) [AND] [RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, taxtxtaxtx E where A.txno=E.flow_refdocno AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"wait1\")")$*$state#string#Const#wait
  handler-ejb action=changeStateWFDIList actionname=active condition=($VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) [AND] [RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, taxtxtaxtx E where A.txno=E.flow_refdocno AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1\")")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=activeT condition=($VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) [AND] [RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, taxtxtaxtx E where A.txno=E.flow_refdocno AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1T\")")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=activeP condition=($VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) [AND] [RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from  pvpv A, taxtxtaxtx E where A.txno=E.flow_refdocno AND A.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1P\")")$*$state#string#Const#activeP
```


### GoldTrade_API_M_Netting_Create_IB

```
action-handler-ejbs name=GoldTrade_API_M_Netting_Create_IB
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GoldTrade_API_P_Netting_createIB","InbounddeliveryFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdocno")!="" && (::RED:DATAFROM::.getProperty("movementTypeCode").equals("PV-22") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("PV-22-1") || (::RED:DATAFROM::.getProperty("movementTypeCode").equals("PV-30xx") && ::RED:DATAFROM::.getDouble("unpaid_amount")==::RED:DATAFROM::.getDouble("pay_amount")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,inbounddeliveryinbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("Goldtrade_GEN_PC_INITIAL_INBOUNDDELIVERY","InbounddeliveryFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,inbounddeliveryinbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdocno")!="" && (::RED:DATAFROM::.getProperty("movementTypeCode").equals("PV-22") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("PV-22-1") || (::RED:DATAFROM::.getProperty("movementTypeCode").equals("PV-30xx") && ::RED:DATAFROM::.getDouble("unpaid_amount")==::RED:DATAFROM::.getDouble("pay_amount")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=init_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,inbounddeliveryinbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GoldTrade_API_Netting_IB_Sumvalue","InbounddeliveryFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,inbounddeliveryinbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdocno")!="" && (::RED:DATAFROM::.getProperty("movementTypeCode").equals("PV-22") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("PV-22-1") || (::RED:DATAFROM::.getProperty("movementTypeCode").equals("PV-30xx") && ::RED:DATAFROM::.getDouble("unpaid_amount")==::RED:DATAFROM::.getDouble("pay_amount")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Sumvalue_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("InbounddeliveryFacade","parent_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_PC_005")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdocno")!="" && (::RED:DATAFROM::.getProperty("movementTypeCode").equals("PV-22") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("PV-22-1") || (::RED:DATAFROM::.getProperty("movementTypeCode").equals("PV-30xx") && ::RED:DATAFROM::.getDouble("unpaid_amount")==::RED:DATAFROM::.getDouble("pay_amount")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=change_state
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GoldTrade_API_P_Netting_UpdatePO","PvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdocno")!="" && (::RED:DATAFROM::.getProperty("movementTypeCode").equals("PV-30") && ::RED:DATAFROM::.getProperty("document_categoryCode").equals("DT-PV-30"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_PO_nettingTRADEX
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_IB condition=[RT]returnactionmain[ERT].getString("parent_refdocno")!="" [AND] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("PV-22") [OR] [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("PV-22-1") [OR] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("PV-30xx") [AND] [RT]returnactionmain[ERT].getDouble("unpaid_amount")==[RT]returnactionmain[ERT].getDouble("pay_amount"))) facade=InbounddeliveryFacade parameter=model#model#setpredefinemodel#GoldTrade_API_P_Netting_createIB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=init_IB condition=[RT]returnactionmain[ERT].getString("parent_refdocno")!="" [AND] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("PV-22") [OR] [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("PV-22-1") [OR] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("PV-30xx") [AND] [RT]returnactionmain[ERT].getDouble("unpaid_amount")==[RT]returnactionmain[ERT].getDouble("pay_amount"))) facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,inbounddeliveryinbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#Goldtrade_GEN_PC_INITIAL_INBOUNDDELIVERY[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Sumvalue_IB condition=[RT]returnactionmain[ERT].getString("parent_refdocno")!="" [AND] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("PV-22") [OR] [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("PV-22-1") [OR] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("PV-30xx") [AND] [RT]returnactionmain[ERT].getDouble("unpaid_amount")==[RT]returnactionmain[ERT].getDouble("pay_amount"))) facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,inbounddeliveryinbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GoldTrade_API_Netting_IB_Sumvalue[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=change_state condition=[RT]returnactionmain[ERT].getString("parent_refdocno")!="" [AND] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("PV-22") [OR] [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("PV-22-1") [OR] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("PV-30xx") [AND] [RT]returnactionmain[ERT].getDouble("unpaid_amount")==[RT]returnactionmain[ERT].getDouble("pay_amount"))) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("InbounddeliveryFacade","parent_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_PC_005
  handler-ejb action=update actionname=Update_PO_nettingTRADEX condition=[RT]returnactionmain[ERT].getString("parent_refdocno")!="" [AND] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("PV-30") [AND] [RT]returnactionmain[ERT].getProperty("document_categoryCode").equals("DT-PV-30")) facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GoldTrade_API_P_Netting_UpdatePO[RT]returnactionmain[ERT]
```

- mapping [GoldTrade_API_P_Netting_createIB](../../mappings/GoldTrade_API_P_Netting_createIB.md) - จาก `-` → `Inbounddelivery`
- mapping [Goldtrade_GEN_PC_INITIAL_INBOUNDDELIVERY](../../mappings/Goldtrade_GEN_PC_INITIAL_INBOUNDDELIVERY.md) - จาก `-` → `Inbounddelivery`
- mapping [GoldTrade_API_Netting_IB_Sumvalue](../../mappings/GoldTrade_API_Netting_IB_Sumvalue.md) - จาก `-` → `Inbounddelivery`
- mapping [GoldTrade_API_P_Netting_UpdatePO](../../mappings/GoldTrade_API_P_Netting_UpdatePO.md) - จาก `-` → `Pv`

### GEN_FI_M_CreateAP7_APU_FromPV

```
action-handler-ejbs name=GEN_FI_M_CreateAP7_APU_FromPV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CreateAP7_APU_FromPV","ApFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0 && $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") && red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV(::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::.getString("txType"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=create parameter-list=model_1 orderno=2 returnkey=RED_165399759264340
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,apap b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_SumValue_APAR","ApFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,apap b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0 && $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") && red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV(::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::.getString("txType"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=SumValue
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,apap b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat_AP7_APU","ApFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,apap b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0 && $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") && red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV(::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::.getString("txType"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=AdjustVat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("ApFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_001_AP7")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0 && $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") && red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV(::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::.getString("txType"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=change_to_flow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=RED_165399759264340 condition=[RT]returnactionmain[ERT].getProperty("PaymentItem").size()>0 [AND] $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") [AND] red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV([RT]returnactionmain[ERT].getString("txNo"),[RT]returnactionmain[ERT].getString("txType")) facade=ApFacade parameter=model#model#setpredefinemodel#GEN_FI_P_CreateAP7_APU_FromPV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=SumValue condition=[RT]returnactionmain[ERT].getProperty("PaymentItem").size()>0 [AND] $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") [AND] red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV([RT]returnactionmain[ERT].getString("txNo"),[RT]returnactionmain[ERT].getString("txType")) facade=ApFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,apap b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_SumValue_APAR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=AdjustVat condition=[RT]returnactionmain[ERT].getProperty("PaymentItem").size()>0 [AND] $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") [AND] red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV([RT]returnactionmain[ERT].getString("txNo"),[RT]returnactionmain[ERT].getString("txType")) facade=ApFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,apap b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat_AP7_APU[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=change_to_flow condition=[RT]returnactionmain[ERT].getProperty("PaymentItem").size()>0 [AND] $VG.getString("GEN_FI_AUTO_CREATE_SUBLEDGER_AP7AR7").equals("Y") [AND] red.plugin.core.CoreFunction.checkCreate_AP7AR7_fromPVRV([RT]returnactionmain[ERT].getString("txNo"),[RT]returnactionmain[ERT].getString("txType")) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("ApFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_001_AP7
```

- mapping [GEN_FI_P_CreateAP7_APU_FromPV](../../mappings/GEN_FI_P_CreateAP7_APU_FromPV.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_SumValue_APAR](../../mappings/GEN_FI_P_SumValue_APAR.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_Update_AdjustVat_AP7_APU](../../mappings/GEN_FI_P_Update_AdjustVat_AP7_APU.md) - จาก `-` → `Ap`

### GEN_FI_M_FLOORPLAN_002_Update_LoanContract_fromPV

```
action-handler-ejbs name=GEN_FI_M_FLOORPLAN_002_Update_LoanContract_fromPV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(QUERYDATA("select c.code from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid inner join loancontractloancontract c on c.materialid=b.materialid where c.contract_status="+red.kernel.dao.SQLTools.SQLString("active")+ " and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by a.txno",""), "code:code:key","true")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FLOORPLAN_002_Update_LoanContract_fromPV","LoancontractFacade",LIST(QUERYDATA("select c.code from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid inner join loancontractloancontract c on c.materialid=b.materialid where c.contract_status="+red.kernel.dao.SQLTools.SQLString("active")+ " and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by a.txno",""), "code:code:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypecode").equals("PV-25")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=LoancontractFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_Loan_PV25
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select c.code from pvpv a inner join pvpvpaymentitem b on a.id=b.pvid inner join loancontractloancontract c on c.paymentmethodid=b.paymentmethodid where c.contract_status="+red.kernel.dao.SQLTools.SQLString("active")+ " and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by a.txno",""), "code:code:key","true")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_FLOORPLAN_002_Update_LoanContract_fromPV","LoancontractFacade",LIST(QUERYDATA("select c.code from pvpv a inner join pvpvpaymentitem b on a.id=b.pvid inner join loancontractloancontract c on c.paymentmethodid=b.paymentmethodid where c.contract_status="+red.kernel.dao.SQLTools.SQLString("active")+ " and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by a.txno",""), "code:code:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypecode").equals("PV-02") && QUERYDATA("select c.code from pvpv a inner join pvpvpaymentitem b on a.id=b.pvid inner join loancontractloancontract c on c.paymentmethodid=b.paymentmethodid where c.contract_status="+red.kernel.dao.SQLTools.SQLString("active")+ " and a.txno ="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=LoancontractFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update_Loan_PV02
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_Loan_PV25 condition=[RT]returnactionmain[ERT].getString("movementtypecode").equals("PV-25") facade=LoancontractFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select c.code from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid inner join loancontractloancontract c on c.materialid=b.materialid where c.contract_status="+red.kernel.dao.SQLTools.SQLString("active")+ " and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" group by a.txno",""), "code:code:key","true")$*$model#model#setpredefinemodel#GEN_FI_P_FLOORPLAN_002_Update_LoanContract_fromPV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_Loan_PV02 condition=[RT]returnactionmain[ERT].getString("movementtypecode").equals("PV-02") [AND] QUERYDATA("select c.code from pvpv a inner join pvpvpaymentitem b on a.id=b.pvid inner join loancontractloancontract c on c.paymentmethodid=b.paymentmethodid where c.contract_status="+red.kernel.dao.SQLTools.SQLString("active")+ " and a.txno ="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),"").size()>0 facade=LoancontractFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select c.code from pvpv a inner join pvpvpaymentitem b on a.id=b.pvid inner join loancontractloancontract c on c.paymentmethodid=b.paymentmethodid where c.contract_status="+red.kernel.dao.SQLTools.SQLString("active")+ " and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" group by a.txno",""), "code:code:key","true")$*$model#model#setpredefinemodel#GEN_FI_P_FLOORPLAN_002_Update_LoanContract_fromPV[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_FLOORPLAN_002_Update_LoanContract_fromPV](../../mappings/GEN_FI_P_FLOORPLAN_002_Update_LoanContract_fromPV.md) - จาก `-` → `Loancontract`

### GOLDX_TRADE_M_005_PV_ReturnMarginBuy

```
action-handler-ejbs name=GOLDX_TRADE_M_005_PV_ReturnMarginBuy
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GOLDX_TRADE_P_005_PV_ReturnMarginBuy","PvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && (::RED:DATAFROM::.getString("movementtypeCode").equals("PV-28") || ::RED:DATAFROM::.getString("movementtypeCode").equals("PV-30") || ::RED:DATAFROM::.getString("movementtypeCode").equals("PV-29"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=ReturnMarginBuy
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(QUERYDATA("select A.TXNO as FLOW_REFDOCNO, A.TXTYPE as FLOW_REFDOCTYPE from ggwcustomermarginggwcustomermargin A where A.businesspartnerCode="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("payee_businesspartnerCode"))+" AND movementtypeCode="+red.kernel.dao.SQLTools.SQLString("CMGT-02")+" AND A.status in ("+red.kernel.dao.SQLTools.SQLString("active")+") AND A.temporally_sell=A.outstanding_temporally_sell GROUP BY A.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changeState_CMGT_success
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=ReturnMarginBuy condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("PV-28") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("PV-30") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("PV-29")) facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GOLDX_TRADE_P_005_PV_ReturnMarginBuy[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeState_CMGT_success condition=false facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select A.TXNO as FLOW_REFDOCNO, A.TXTYPE as FLOW_REFDOCTYPE from  ggwcustomermarginggwcustomermargin A where A.businesspartnerCode="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("payee_businesspartnerCode"))+" AND movementtypeCode="+red.kernel.dao.SQLTools.SQLString("CMGT-02")+" AND A.status in ("+red.kernel.dao.SQLTools.SQLString("active")+") AND A.temporally_sell=A.outstanding_temporally_sell GROUP BY A.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")$*$state#string#Const#success
```

- mapping [GOLDX_TRADE_P_005_PV_ReturnMarginBuy](../../mappings/GOLDX_TRADE_P_005_PV_ReturnMarginBuy.md) - จาก `-` → `Pv`

### GEN_GGW_M_NETTING_003_PVUpdateNTG

```
action-handler-ejbs name=GEN_GGW_M_NETTING_003_PVUpdateNTG
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_010_PV_UPDATE_NTG","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("document_categoryCode").equals("DT-PV-30-1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateNTG
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.getModels("GgwnettingtradeFacade","txNo="+::RED:DATAFROM::.getProperty("internal_refdoctype")),"txno:refTxNo|txtype:refTxType","$F.{\"GgwnettingtradeFacade\",GETSUMVALUE($F.{\"GgwnettingtradeFacade\",$ITEM.{\"txNo\"}}.getProperty(\"SellTradeItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success_pv")}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("document_categoryCode").equals("DT-PV-30-1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changeState
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_012_PV_TOPUP_CASHBALANCE","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("document_categoryCode").equals("DT-PV-30-1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=CASH_BALANCE
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=UpdateNTG condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("document_categoryCode").equals("DT-PV-30-1") facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_GGW_NETTING_010_PV_UPDATE_NTG[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeState condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("document_categoryCode").equals("DT-PV-30-1") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST($F.getModels("GgwnettingtradeFacade","txNo="+[RT]returnactionmain[ERT].getProperty("internal_refdoctype")),"txno:refTxNo|txtype:refTxType","$F.{\"GgwnettingtradeFacade\",GETSUMVALUE($F.{\"GgwnettingtradeFacade\",$ITEM.{\"txNo\"}}.getProperty(\"SellTradeItem\"),\"status\")==0")$*$state#string#Const#success_pv
  handler-ejb action=update actionname=CASH_BALANCE condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("document_categoryCode").equals("DT-PV-30-1") facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_GGW_NETTING_012_PV_TOPUP_CASHBALANCE[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_NETTING_010_PV_UPDATE_NTG](../../mappings/GEN_GGW_NETTING_010_PV_UPDATE_NTG.md) - จาก `-` → `Pv`
- mapping [GEN_GGW_NETTING_012_PV_TOPUP_CASHBALANCE](../../mappings/GEN_GGW_NETTING_012_PV_TOPUP_CASHBALANCE.md) - จาก `-` → `Pv`

### GEN_FI_M_Create_AR7_BY_PV

```
action-handler-ejbs name=GEN_FI_M_Create_AR7_BY_PV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Create_AR7_BY_PV","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ar from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.auto_ar="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 && $VG.getString("GEN_FI_PV_MOVEMENTTYPE_AUTO_AR_BYMATERIAL").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")>=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_AR7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,arar b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_SumValue_AR","ArFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,arar b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ar from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.auto_ar="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 && $VG.getString("GEN_FI_PV_MOVEMENTTYPE_AUTO_AR_BYMATERIAL").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")>=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=SumValue_APAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,arar b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat_AR7_APU","ArFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,arar b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ar from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.auto_ar="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 && $VG.getString("GEN_FI_PV_MOVEMENTTYPE_AUTO_AR_BYMATERIAL").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")>=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=RED_173976216011020
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("ArFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_005_AR7")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ar from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.auto_ar="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 && $VG.getString("GEN_FI_PV_MOVEMENTTYPE_AUTO_AR_BYMATERIAL").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")>=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=RED_17397623032775
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_AR7 condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ar from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and b.auto_ar="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 [AND] $VG.getString("GEN_FI_PV_MOVEMENTTYPE_AUTO_AR_BYMATERIAL").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")>=0 facade=ArFacade parameter=model#model#setpredefinemodel#GEN_FI_P_Create_AR7_BY_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=SumValue_APAR condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ar from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and b.auto_ar="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 [AND] $VG.getString("GEN_FI_PV_MOVEMENTTYPE_AUTO_AR_BYMATERIAL").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")>=0 facade=ArFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,arar b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_SumValue_AR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=RED_173976216011020 condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ar from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and b.auto_ar="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 [AND] $VG.getString("GEN_FI_PV_MOVEMENTTYPE_AUTO_AR_BYMATERIAL").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")>=0 facade=ArFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from pvpv a,arar b where b.flow_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat_AR7_APU[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=RED_17397623032775 condition=[RT]returnactionmain[ERT].getProperty("MaterialItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select b.auto_ar from pvpv a inner join pvpvmaterialitem b on a.id=b.pvid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and b.auto_ar="+red.kernel.dao.SQLTools.SQLString("Y")+" ","").size()>0 [AND] $VG.getString("GEN_FI_PV_MOVEMENTTYPE_AUTO_AR_BYMATERIAL").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")>=0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("ArFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR7
```

- mapping [GEN_FI_P_Create_AR7_BY_PV](../../mappings/GEN_FI_P_Create_AR7_BY_PV.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_SumValue_AR](../../mappings/GEN_FI_P_SumValue_AR.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_Update_AdjustVat_AR7_APU](../../mappings/GEN_FI_P_Update_AdjustVat_AR7_APU.md) - จาก `-` → `Ar`

### GOLDX_TRADE_M_006_CreateTSO_From_PV

```
action-handler-ejbs name=GOLDX_TRADE_M_006_CreateTSO_From_PV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GOLDX_TRADE_P_006_CreateTSO_From_PV","TransferstockFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && (::RED:DATAFROM::.getString("movementtypeCode").equals("PV-29"))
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
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && (::RED:DATAFROM::.getString("movementtypeCode").equals("PV-29"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createFlowTSO
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createTSO condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("PV-29")) facade=TransferstockFacade parameter=model#model#setpredefinemodel#GOLDX_TRADE_P_006_CreateTSO_From_PV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createFlowTSO condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] ([RT]returnactionmain[ERT].getString("movementtypeCode").equals("PV-29")) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("TransferstockFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_GOLDX_002_TransferStock
```

- mapping [GOLDX_TRADE_P_006_CreateTSO_From_PV](../../mappings/GOLDX_TRADE_P_006_CreateTSO_From_PV.md) - จาก `-` → `Transferstock`

### GEN_FI_M_CreateAR7_LOAN_FromPV

```
action-handler-ejbs name=GEN_FI_M_CreateAR7_LOAN_FromPV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CreateAR7_LOAN_FromPV","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_002_PV_MOVEMENTTYPE_LOAN_CREATEAR7").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")>=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_AR7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR7"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_SumValue_AR","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR7"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR7"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR7"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR7"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=SumValue
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR7"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat_AR","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR7"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR7"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR7"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR7"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=AdjustVat_AP7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR7"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR7"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_005_AR7")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR7"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR7"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=changeToFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_AR7 condition=$VG.getString("GEN_FI_002_PV_MOVEMENTTYPE_LOAN_CREATEAR7").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")>=0 facade=ArFacade parameter=model#model#setpredefinemodel#GEN_FI_P_CreateAR7_LOAN_FromPV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=SumValue condition=[RTV]Create_AR7[ERTV] != null [AND] [RT]Create_AR7[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR7[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_SumValue_AR[RT]Create_AR7[ERT]
  handler-ejb action=update actionname=AdjustVat_AP7 condition=[RTV]Create_AR7[ERTV] != null [AND] [RT]Create_AR7[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR7[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat_AR[RT]Create_AR7[ERT]
  handler-ejb action=createDIPI actionname=changeToFlow condition=[RTV]Create_AR7[ERTV] != null [AND] [RT]Create_AR7[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_AR7[ERT].getString("txType")$*$txNo#string#System#[RT]Create_AR7[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR7
```

- mapping [GEN_FI_P_CreateAR7_LOAN_FromPV](../../mappings/GEN_FI_P_CreateAR7_LOAN_FromPV.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_SumValue_AR](../../mappings/GEN_FI_P_SumValue_AR.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_Update_AdjustVat_AR](../../mappings/GEN_FI_P_Update_AdjustVat_AR.md) - จาก `-` → `Ar`

### GOLDX_TRADE_M_007_PV_WITHDRAW_CASHBALANCE

```
action-handler-ejbs name=GOLDX_TRADE_M_007_PV_WITHDRAW_CASHBALANCE
  industry-sector ⇒ TRADEX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GOLDX_TRADE_P_007_PV_WITHDRAW_CASHBALANCE","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("PV-34")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PV_WITHDRAWCashBalance
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=PV_WITHDRAWCashBalance condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("PV-34") facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GOLDX_TRADE_P_007_PV_WITHDRAW_CASHBALANCE[RT]returnactionmain[ERT]
```

- mapping [GOLDX_TRADE_P_007_PV_WITHDRAW_CASHBALANCE](../../mappings/GOLDX_TRADE_P_007_PV_WITHDRAW_CASHBALANCE.md) - จาก `-` → `Pv`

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

### GEN_FI_015_Taxtx_PV_CREATE_WHT_undo

```
action-handler-ejbs name=GEN_FI_015_Taxtx_PV_CREATE_WHT_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM pvpv a, taxtxtaxtx b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by b.txno","true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y") && ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=cancel_WHT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("SELECT wf.txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxformwitholdingtaxitem wfitem left join witholdingtaxformwitholdingtaxform wf on wfitem.WITHOLDINGTAXFORMID=wf.id left join pvpv pv on pv.txno=wfitem.parent_refdocno where wf.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+") and wfitem.parent_refdocno="+ red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) +" order by wf.txNo",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_DELETE_WF_BY_PV","WitholdingTaxFormFacade",LIST(QUERYDATA("SELECT wf.txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxformwitholdingtaxitem wfitem left join witholdingtaxformwitholdingtaxform wf on wfitem.WITHOLDINGTAXFORMID=wf.id left join pvpv pv on pv.txno=wfitem.parent_refdocno where wf.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+") and wfitem.parent_refdocno="+ red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) +" order by wf.txNo",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y") && ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WitholdingTaxFormFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=delte_from_WF
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("SELECT wf.txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxform wf,taxtxtaxtx wht,pvpv pv where wf.VAT_YEAR=YEAR(wht.TXDATE) and wf.VAT_MONTH=MONTH(wht.TXDATE) and wht.VAT_BRANCHCODE=wf.VAT_BRANCHCODE and wht.TAXFORM=wf.TAXFORM and wht.FLOW_REFDOCNO=pv.TXNO and pv.txno="+ red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) +" order by wf.txNo",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_DELETE_WF_BY_PV_SumHeader","WitholdingTaxFormFacade",LIST(QUERYDATA("SELECT wf.txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxform wf,taxtxtaxtx wht,pvpv pv where wf.VAT_YEAR=YEAR(wht.TXDATE) and wf.VAT_MONTH=MONTH(wht.TXDATE) and wht.VAT_BRANCHCODE=wf.VAT_BRANCHCODE and wht.TAXFORM=wf.TAXFORM and wht.FLOW_REFDOCNO=pv.TXNO and pv.txno="+ red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) +" order by wf.txNo",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WitholdingTaxFormFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=sumHeader
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=cancel_WHT condition=$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y") [AND] [RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM pvpv a, taxtxtaxtx b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" group by b.txno","true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")$*$state#string#Const#cancel
  handler-ejb action=update actionname=delte_from_WF condition=$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y") [AND] [RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").size()>0 facade=WitholdingTaxFormFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("SELECT wf.txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxformwitholdingtaxitem wfitem left join witholdingtaxformwitholdingtaxform wf on wfitem.WITHOLDINGTAXFORMID=wf.id left join pvpv pv on pv.txno=wfitem.parent_refdocno where wf.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+") and wfitem.parent_refdocno="+ red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) +" order by wf.txNo",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_DELETE_WF_BY_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=sumHeader facade=WitholdingTaxFormFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("SELECT wf.txNo as FLOW_REFDOCNO FROM witholdingtaxformwitholdingtaxform wf,taxtxtaxtx wht,pvpv pv where wf.VAT_YEAR=YEAR(wht.TXDATE) and wf.VAT_MONTH=MONTH(wht.TXDATE) and wht.VAT_BRANCHCODE=wf.VAT_BRANCHCODE and wht.TAXFORM=wf.TAXFORM and wht.FLOW_REFDOCNO=pv.TXNO and pv.txno="+ red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) +" order by wf.txNo",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_DELETE_WF_BY_PV_SumHeader[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_DELETE_WF_BY_PV](../../mappings/GEN_FI_DELETE_WF_BY_PV.md) - จาก `-` → `Witholdingtaxform`
- mapping [GEN_FI_DELETE_WF_BY_PV_SumHeader](../../mappings/GEN_FI_DELETE_WF_BY_PV_SumHeader.md) - จาก `-` → `Witholdingtaxform`

### GEN_FI_FTM_002_PV_CREATE_PTX

```
action-handler-ejbs name=GEN_FI_FTM_002_PV_CREATE_PTX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_PTX_BY_PV","PurchasetaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_002_PV_AUTO_CREATE_PTX").equals("Y") && ($VG.getString("GEN_FI_PV_Movementtype_notCreatePTX").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")==-1) && ((GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","N"),"pay_amount")!=0) || (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","D"),"pay_amount")!=0) || ::RED:DATAFROM::.getString("init_type").equals("N")) && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=createPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_004_Purchase_TaxInvoice")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_002_PV_AUTO_CREATE_PTX").equals("Y") && ($VG.getString("GEN_FI_PV_Movementtype_notCreatePTX").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")")==-1) && ((GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","N"),"pay_amount")!=0) || (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","D"),"pay_amount")!=0) || ::RED:DATAFROM::.getString("init_type").equals("N")) && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createflowPTX
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createPTX condition=$VG.getString("GEN_FI_002_PV_AUTO_CREATE_PTX").equals("Y") [AND] ($VG.getString("GEN_FI_PV_Movementtype_notCreatePTX").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")==-1) [AND] ((GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","N"),"pay_amount")!=0) [OR] (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","D"),"pay_amount")!=0) [OR] [RT]returnactionmain[ERT].getString("init_type").equals("N")) [AND] [RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_PTX_BY_PV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createflowPTX condition=$VG.getString("GEN_FI_002_PV_AUTO_CREATE_PTX").equals("Y") [AND] ($VG.getString("GEN_FI_PV_Movementtype_notCreatePTX").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")")==-1) [AND] ((GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","N"),"pay_amount")!=0) [OR] (GETSUMVALUE($P.{"model"}.getProperty("MaterialItem").findAll("is_vat","D"),"pay_amount")!=0) [OR] [RT]returnactionmain[ERT].getString("init_type").equals("N")) [AND] [RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_004_Purchase_TaxInvoice
```

- mapping [GEN_PC_Create_PTX_BY_PV](../../mappings/GEN_PC_Create_PTX_BY_PV.md) - จาก `-` → `Purchasetaxinvoice`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_002_PV.xml`

```
bpbd-view
  businessprocess name=GEN_FI_002_PV
```

## ตัวกรอง worklist

`GEN_FI_002_PV.xml`

```
workflow-filter
  business-process name=GEN_FI_002_PV
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=PV data-type=red.inf.pv.pv.PvModel flow-destination=4,5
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
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=PV data-type=red.inf.pv.pv.PvModel flow-destination=14,15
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
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=10
        filter-attribute doc-id=1010
          filter-attribute-member businessdocument-from=PV data-type=red.inf.pv.pv.PvModel flow-destination=8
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
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute data-from=payee_businesspartnerName data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=8,8,8,8
      flow flow-id=1
        filter-attribute doc-id=1001
          filter-attribute-member businessdocument-from=PV data-type=red.inf.pv.pv.PvModel flow-destination=2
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
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=7
        filter-attribute doc-id=1007
          filter-attribute-member businessdocument-from=PV data-type=red.inf.pv.pv.PvModel flow-destination=8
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
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute data-from=payee_businesspartnerName data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute default-value=0 description=f0 search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute default-value=0 description=f1 search-field=v8
              attribute default-value=0 description=f2 search-field=v9
              attribute default-value=0 description=f3 search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=6
        filter-attribute doc-id=1006
          filter-attribute-member businessdocument-from=PV data-type=red.inf.pv.pv.PvModel flow-destination=8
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
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute data-from=payee_businesspartnerName data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute default-value=0 description=f0 search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute default-value=0 description=f1 search-field=v8
              attribute default-value=0 description=f2 search-field=v9
              attribute default-value=0 description=f3 search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=9
        filter-attribute doc-id=1009
          filter-attribute-member businessdocument-from=PV data-type=red.inf.pv.pv.PvModel flow-destination=10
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
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=14
      flow flow-id=5,5
        filter-attribute doc-id=1005
          filter-attribute-member businessdocument-from=PV data-type=red.inf.pv.pv.PvModel flow-destination=6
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
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
        filter-attribute doc-id=2005
          filter-attribute-member businessdocument-from=PV data-type=red.inf.pv.pv.PvModel flow-destination=7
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
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
        filter-attribute doc-id=3005
          filter-attribute-member businessdocument-from=PV data-type=red.inf.pv.pv.PvModel flow-destination=9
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
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=11
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_002_PV.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,5,8,11,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `BS_by_system` → flow 2,5,8,11
- accept: roles `GEN_FI_002_PV_A1` → flow 1,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `GEN_FI_002_PV_A10` → flow 10,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `GEN_FI_002_PV_A11` → flow 300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `GEN_FI_002_PV_A12` → flow 12,17,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `GEN_FI_002_PV_A13` → flow 300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `GEN_FI_002_PV_A14` → flow 14,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `GEN_FI_002_PV_A15` → flow 15,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `GEN_FI_002_PV_A17` → flow 300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `GEN_FI_002_PV_A4` → flow 4,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `GEN_FI_002_PV_A5` → flow 300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `GEN_FI_002_PV_A6` → flow 6,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `GEN_FI_002_PV_A7` → flow 7,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `GEN_FI_002_PV_A8` → flow 300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `GEN_FI_002_PV_A9` → flow 9,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027
- accept: roles `Super_SUPER_FLOW` → flow 1,4,14,15,6,7,9,10,12,17,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000026,3000027

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_002_PV.xml`
- accept: roles `GEN_FI_002_PV_A11_U` → flow 11,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000024,3000026
- accept: roles `GEN_FI_002_PV_A14_U` → flow 8,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000024,3000026
- accept: roles `GEN_FI_002_PV_A1_U` → flow 1,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000024,3000026
- accept: roles `GEN_FI_002_PV_A2_U` → flow 2,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000024,3000026
- accept: roles `GEN_FI_002_PV_A4_U` → flow 4,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000024,3000026
- accept: roles `GEN_FI_002_PV_A5_U` → flow 5,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000024,3000026
- accept: roles `GEN_FI_002_PV_A8_U` → flow 8,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000024,3000026
- accept: roles `GEN_FI_002_PV_A9_U` → flow 9,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000024,3000026
- accept: roles `Super_SUPER_FLOW` → flow 1,2,14,5,8,11,4,9,300004,3000012,3000013,3000014,3000015,3000017,3000019,3000021,3000022,3000024,3000026

