# BP GEN_FI_008_Sales_TaxInvoice

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_008_Sales_TaxInvoice.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_008_Sales_TaxInvoice [null]
  [1] สร้างใบกำกับภาษีขาย | act=newFrom | src=STX([INITIAL]),AR5(active1)@GEN_FI_005_AR5,AR4(active)@GEN_FI_005_AR4 | scr=STX/create | ejb=WFControllerFacade.changeStateWFDIList,SalestaxinvoiceFacade.create,SalestaxinvoiceFacade.update
  [2] ยืนยันใบกำกับภาษีขาย | act=confirm | src=STX(new) | scr=/ | ejb=SalestaxinvoiceFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList,SalestaxinvoiceFacade.update
  [4] แก้ไขใบกำกับภาษีขาย | act=update | src=STX(wait1) | scr=STX/create | ejb=SalestaxinvoiceFacade.update
  [5] ยืนยันใบกำกับภาษีขาย | act=confirm | src=STX(wait1) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,SalestaxinvoiceFacade.getWFDIReferenceList,SalestaxinvoiceFacade.update
  [6] confirm | act=confirm | src=STX(wait2),STX(wait2) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,SalestaxinvoiceFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentSTX
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_STX_ChangeState_AR5_UNDO

```
action-handler-ejbs name=GEN_FI_STX_ChangeState_AR5_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","$F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STX_Update_RefAR_AR4AR5_UNDO","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","$F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR4") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_status_ARref_undo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceItem\"),\"status\")!=0 && ($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\"))")}
      process ⇒ $P..{"state_2",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=change_state_AR5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceItem\"),\"status\")!=0 && $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\")")}
      process ⇒ $P..{"state_3",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR4")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=change_state_AR4
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_status_ARref_undo condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR4") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","$F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") [OR] $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\") [OR] $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\")")$*$model#model#setpredefinemodel#GEN_FI_P_STX_Update_RefAR_AR4AR5_UNDO[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=change_state_AR5 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceItem\"),\"status\")!=0 [AND] ($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\")[OR] $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\"))")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=change_state_AR4 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR4") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceItem\"),\"status\")!=0 [AND] $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\")")$*$state#string#Const#active
```

- mapping [GEN_FI_P_STX_Update_RefAR_AR4AR5_UNDO](../../mappings/GEN_FI_P_STX_Update_RefAR_AR4AR5_UNDO.md) - จาก `-` → `Ar`

### GEN_FI_AUTO_OTX_BY_STX_UNDO

```
action-handler-ejbs name=GEN_FI_AUTO_OTX_BY_STX_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",::RED:DATAFROM::.getString("txNo")}
    and-condition
      condition ⇒ false && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT A.txNo FROM outputtaxoutputtax A left join outputtaxoutputtaxoutputtaxitem B on A.id=B.outputtaxid where A.vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and A.vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and A.vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchcode"))+" and A.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+") and B.flow_refdocno="+ red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) +" order by A.txNo", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=GEN_FI_Create_OTX_BY_STX_delete parameter-list=paramP_1 orderno=2 returnkey=delete_OTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",::RED:DATAFROM::.getString("txNo")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT A.txNo FROM outputtaxoutputtax A left join outputtaxoutputtaxoutputtaxitem B on A.id=B.outputtaxid where A.vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and A.vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and A.vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchcode"))+" and A.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+") and B.flow_refdocno="+ red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) +" order by A.txNo", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=GEN_FI_Create_OTX_BY_STX_clear_amount parameter-list=paramP_2 orderno=3 returnkey=clear_amount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",::RED:DATAFROM::.getString("txNo")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=GEN_FI_Create_OTX_BY_STX_add_SUMheader parameter-list=paramP_3 orderno=4 returnkey=SUM_Header
```

stringlist:
```
handler-ejbs
  handler-ejb action=GEN_FI_Create_OTX_BY_STX_delete actionname=delete_OTX condition=false [AND] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT A.txNo FROM outputtaxoutputtax A left join outputtaxoutputtaxoutputtaxitem B on A.id=B.outputtaxid where A.vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and A.vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and A.vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchcode"))+" and A.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+") and B.flow_refdocno="+ red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) +" order by A.txNo", "").size()>0 facade=PluginControllerFacade parameter=paramP#String#System#[RT]returnactionmain[ERT].getString("txNo")#String#System#[RT]returnactionmain[ERT]
  handler-ejb action=GEN_FI_Create_OTX_BY_STX_clear_amount actionname=clear_amount condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT A.txNo FROM outputtaxoutputtax A left join outputtaxoutputtaxoutputtaxitem B on A.id=B.outputtaxid where A.vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and A.vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and A.vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchcode"))+" and A.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+") and B.flow_refdocno="+ red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) +" order by A.txNo", "").size()>0 facade=PluginControllerFacade parameter=paramP#String#System#[RT]returnactionmain[ERT].getString("txNo")#String#System#[RT]returnactionmain[ERT]
  handler-ejb action=GEN_FI_Create_OTX_BY_STX_add_SUMheader actionname=SUM_Header facade=PluginControllerFacade parameter=paramP#String#System#[RT]returnactionmain[ERT].getString("txNo")#String#System#[RT]returnactionmain[ERT]
```


### GEN_FI_M_UPDATE_FROM_DEPOSIT

```
action-handler-ejbs name=GEN_FI_M_UPDATE_FROM_DEPOSIT
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_UPDATE_STX_payamount_BY_DepositItem","SalestaxinvoiceFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=deposit_pay
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_UPDATE_STX_cnamount_BY_DepositItem","SalestaxinvoiceFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=deposit_cn
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=deposit_pay condition=[RT]returnactionmain[ERT].getProperty("DepositItem").size()>0 facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_UPDATE_STX_payamount_BY_DepositItem[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=deposit_cn condition=false facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_UPDATE_STX_cnamount_BY_DepositItem[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_UPDATE_STX_payamount_BY_DepositItem](../../mappings/GEN_FI_P_UPDATE_STX_payamount_BY_DepositItem.md) - จาก `-` → `Salestaxinvoice`
- mapping [GEN_FI_P_UPDATE_STX_cnamount_BY_DepositItem](../../mappings/GEN_FI_P_UPDATE_STX_cnamount_BY_DepositItem.md) - จาก `-` → `Salestaxinvoice`

### GEN_FI_STX_ChangeState_AR5

```
action-handler-ejbs name=GEN_FI_STX_ChangeState_AR5
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","$F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STX_Update_RefAR_AR4AR5","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","$F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (!$VG.getString("CONSIGN_SETTLEMENT_BY").equals("materialsubGroup")) && (::RED:DATAFROM::.getString("flow_refdoctype").equals("AR4") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_status_ARref
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","$F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STX_Update_RefAR_AR4AR5_matSubGroup","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","$F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("CONSIGN_SETTLEMENT_BY").equals("materialsubGroup")) && (::RED:DATAFROM::.getString("flow_refdoctype").equals("AR4") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update_status_ARref_matSubGroup
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\")) && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceItem\"),\"status\")==0")}
      process ⇒ $P..{"state_3",new String("active")}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=change_state_AR5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\") && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceItem\"),\"status\")==0")}
      process ⇒ $P..{"state_4",new String("active1")}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR4")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=change_state_AR4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","$F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\")")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STX_SET_INVOICEITEM_AR4AR5","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","$F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\") || $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR4") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=update_invoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"ar_txno_6",::RED:DATAFROM::.getString("flow_refdocno")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=finishUpdateAR5_Flow_STX parameter-list=ar_txno_6 orderno=7 returnkey=Finish_Update_AR
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_status_ARref condition=(!$VG.getString("CONSIGN_SETTLEMENT_BY").equals("materialsubGroup")) [AND] ([RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR4") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5")) facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","$F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") [OR] $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\") [OR] $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\")")$*$model#model#setpredefinemodel#GEN_FI_P_STX_Update_RefAR_AR4AR5[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_status_ARref_matSubGroup condition=($VG.getString("CONSIGN_SETTLEMENT_BY").equals("materialsubGroup")) [AND] ([RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR4") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5")) facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","$F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") [OR] $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\") [OR] $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\")")$*$model#model#setpredefinemodel#GEN_FI_P_STX_Update_RefAR_AR4AR5_matSubGroup[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=change_state_AR5 condition=false [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") [OR] $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\")) [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceItem\"),\"status\")==0")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=change_state_AR4 condition=false [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR4") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\") [AND] GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReferenceItem\"),\"status\")==0")$*$state#string#Const#active1
  handler-ejb action=update actionname=update_invoice condition=false [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR4") [OR] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("AR5") facade=ArFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","$F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-21\") [OR] $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-20\") [OR] $F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\").equals(\"AR-24\")")$*$model#model#setpredefinemodel#GEN_FI_P_STX_SET_INVOICEITEM_AR4AR5[RT]returnactionmain[ERT]
  handler-ejb action=finishUpdateAR5_Flow_STX actionname=Finish_Update_AR facade=PluginControllerFacade parameter=ar_txno#String#System#[RT]returnactionmain[ERT].getString("flow_refdocno")
```

- mapping [GEN_FI_P_STX_Update_RefAR_AR4AR5](../../mappings/GEN_FI_P_STX_Update_RefAR_AR4AR5.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_STX_Update_RefAR_AR4AR5_matSubGroup](../../mappings/GEN_FI_P_STX_Update_RefAR_AR4AR5_matSubGroup.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_STX_SET_INVOICEITEM_AR4AR5](../../mappings/GEN_FI_P_STX_SET_INVOICEITEM_AR4AR5.md) - จาก `-` → `Ar`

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

### GEN_FI_AUTO_OTX_BY_STX

```
action-handler-ejbs name=GEN_FI_AUTO_OTX_BY_STX
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ ((::RED:DATAFROM::.getString("init_type").equals("N") && ::RED:DATAFROM::.getString("auto_otx").equals("Y")) || ::RED:DATAFROM::.getString("init_type").equals("Y")) && ((red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM businessplacebusinessplace where code= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchcode"))+" and is_vat="+red.kernel.dao.SQLTools.SQLString("Y")+" order by code", "").size()>0)?((red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM posterminalposterminal where code= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("posidCode"))+" and is_vat="+red.kernel.dao.SQLTools.SQLString("Y")+" order by code", "").size()>0)?(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and posidcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("posidcode"))+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0):(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where posidcode="+red.kernel.dao.SQLTools.SQLString("")+" and vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0)):(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where posidcode="+red.kernel.dao.SQLTools.SQLString("")+" and vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=GEN_FI_Create_OTX_BY_STX_add parameter-list=paramP_1 orderno=2 returnkey=add_OTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ ((::RED:DATAFROM::.getString("init_type").equals("N") && ::RED:DATAFROM::.getString("auto_otx").equals("Y")) || ::RED:DATAFROM::.getString("init_type").equals("Y")) && ((red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM businessplacebusinessplace where code= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchcode"))+" and is_vat="+red.kernel.dao.SQLTools.SQLString("Y")+" order by code", "").size()>0)?((red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM posterminalposterminal where code= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("posidCode"))+" and is_vat="+red.kernel.dao.SQLTools.SQLString("Y")+" order by code", "").size()>0)?(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and posidcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("posidcode"))+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0):(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where posidcode="+red.kernel.dao.SQLTools.SQLString("")+" and vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0)):(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where posidcode="+red.kernel.dao.SQLTools.SQLString("")+" and vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=GEN_FI_Create_OTX_BY_STX_add_SUMheader parameter-list=paramP_2 orderno=3 returnkey=SUM_Header
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Create_OTX_BY_STX_new","OutputtaxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ((::RED:DATAFROM::.getString("init_type").equals("N") && ::RED:DATAFROM::.getString("auto_otx").equals("Y")) || ::RED:DATAFROM::.getString("init_type").equals("Y")) && ((red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM businessplacebusinessplace where code= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchcode"))+" and is_vat="+red.kernel.dao.SQLTools.SQLString("Y")+" order by code", "").size()>0)?((red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM posterminalposterminal where code= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("posidCode"))+" and is_vat="+red.kernel.dao.SQLTools.SQLString("Y")+" order by code", "").size()>0)?(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and posidcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("posidcode"))+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()==0):(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where posidcode="+red.kernel.dao.SQLTools.SQLString("")+" and vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()==0)):(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where posidcode="+red.kernel.dao.SQLTools.SQLString("")+" and vat_year= "+((::RED:DATAFROM::.getDate("txDate")).getYear()+1900)+" and vat_month= "+((::RED:DATAFROM::.getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()==0))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutputtaxFacade action=create parameter-list=model_3 orderno=4 returnkey=create_OTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("OutputtaxFacade",$F.{"OutputtaxFacade", $RETURN_EXEC.{"create_OTX"}.getProperty("refTxNo")}.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_002")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"create_OTX"} != null && $F.{"OutputtaxFacade", $RETURN_EXEC.{"create_OTX"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=change_toFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=GEN_FI_Create_OTX_BY_STX_add actionname=add_OTX condition=(([RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] [RT]returnactionmain[ERT].getString("auto_otx").equals("Y")) [OR] [RT]returnactionmain[ERT].getString("init_type").equals("Y")) [AND] ((red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM businessplacebusinessplace where code= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchcode"))+" and is_vat="+red.kernel.dao.SQLTools.SQLString("Y")+" order by code", "").size()>0)?((red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM posterminalposterminal where code= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("posidCode"))+" and is_vat="+red.kernel.dao.SQLTools.SQLString("Y")+" order by code", "").size()>0)?(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and posidcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("posidcode"))+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0):(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where posidcode="+red.kernel.dao.SQLTools.SQLString("")+" and vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0)):(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where posidcode="+red.kernel.dao.SQLTools.SQLString("")+" and vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0)) facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
  handler-ejb action=GEN_FI_Create_OTX_BY_STX_add_SUMheader actionname=SUM_Header condition=(([RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] [RT]returnactionmain[ERT].getString("auto_otx").equals("Y")) [OR] [RT]returnactionmain[ERT].getString("init_type").equals("Y")) [AND] ((red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM businessplacebusinessplace where code= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchcode"))+" and is_vat="+red.kernel.dao.SQLTools.SQLString("Y")+" order by code", "").size()>0)?((red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM posterminalposterminal where code= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("posidCode"))+" and is_vat="+red.kernel.dao.SQLTools.SQLString("Y")+" order by code", "").size()>0)?(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and posidcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("posidcode"))+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0):(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where posidcode="+red.kernel.dao.SQLTools.SQLString("")+" and vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0)):(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where posidcode="+red.kernel.dao.SQLTools.SQLString("")+" and vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()>0)) facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=create_OTX condition=(([RT]returnactionmain[ERT].getString("init_type").equals("N") [AND] [RT]returnactionmain[ERT].getString("auto_otx").equals("Y")) [OR] [RT]returnactionmain[ERT].getString("init_type").equals("Y")) [AND] ((red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM businessplacebusinessplace where code= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchcode"))+" and is_vat="+red.kernel.dao.SQLTools.SQLString("Y")+" order by code", "").size()>0)?((red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM posterminalposterminal where code= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("posidCode"))+" and is_vat="+red.kernel.dao.SQLTools.SQLString("Y")+" order by code", "").size()>0)?(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and posidcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("posidcode"))+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()==0):(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where posidcode="+red.kernel.dao.SQLTools.SQLString("")+" and vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()==0)):(red.util.script.REDScriptCalculate.getQueryData($F, "SELECT txNo FROM outputtaxoutputtax where posidcode="+red.kernel.dao.SQLTools.SQLString("")+" and vat_year= "+(([RT]returnactionmain[ERT].getDate("txDate")).getYear()+1900)+" and vat_month= "+(([RT]returnactionmain[ERT].getDate("txDate")).getMonth()+1)+" and vat_branchcode= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("vat_branchcode"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("success")+","+red.kernel.dao.SQLTools.SQLString("active")+","+red.kernel.dao.SQLTools.SQLString("cancel")+") order by txNo", "").size()==0)) facade=OutputtaxFacade parameter=model#model#setpredefinemodel#GEN_FI_Create_OTX_BY_STX_new[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=change_toFlow condition=[RTV]create_OTX[ERTV] != null [AND] [RT]create_OTX[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("OutputtaxFacade",[RT]create_OTX[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_002
```

- mapping [GEN_FI_Create_OTX_BY_STX_new](../../mappings/GEN_FI_Create_OTX_BY_STX_new.md) - จาก `-` → `Outputtax`

### FT_48_06_14_CreateGltx_STX_wildfly

```
action-handler-ejbs name=FT_48_06_14_CreateGltx_STX_wildfly
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_14_CreateGltx_STX_wildfly","GltxFacade",::RED:DATAFROM::,$F,$P)}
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
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 && !::RED:DATAFROM::.getString("internal_refdoctype").equals("upload")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=ChangeStateNewPI_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"docList_3",LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("success1")}
      process ⇒ $P..{"bpName_3",new String("GEN_AC_005")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 && ::RED:DATAFROM::.getString("internal_refdoctype").equals("upload")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_3|docList_3|state_3|bpName_3 orderno=4 returnkey=success1
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_Gltx condition=red.plugin.core.fi.ConditionList.checkCreateGLTX_new([RT]returnactionmain[ERT]) facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_06_14_CreateGltx_STX_wildfly[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateNewPI_Gltx condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a  where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 [AND] ![RT]returnactionmain[ERT].getString("internal_refdoctype").equals("upload") facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=createDIPIByDocList actionname=success1 condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a  where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0 [AND] [RT]returnactionmain[ERT].getString("internal_refdoctype").equals("upload") facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success1$*$bpName#string#Const#GEN_AC_005
```

- mapping [F_48_06_14_CreateGltx_STX_wildfly](../../mappings/F_48_06_14_CreateGltx_STX_wildfly.md) - จาก `-` → `Gltx`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_008_Sales_TaxInvoice.xml`

```
bpbd-view
  businessprocess name=GEN_FI_008_Sales_TaxInvoice
```

## ตัวกรอง worklist

`GEN_FI_008_Sales_TaxInvoice.xml`

```
workflow-filter
  business-process name=GEN_FI_008_Sales_TaxInvoice
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=STX data-type=red.inf.salestaxinvoice.salestaxinvoice.SalestaxinvoiceModel flow-destination=4,5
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
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=tax_netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_008_Sales_TaxInvoice.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,6,300006,300007,300008,300009,3000010,3000011
- accept: roles `BS_by_system` → flow 2,6
- accept: roles `GEN_FI_008_Sales_TaxInvoice_A1` → flow 1,300006,300007,300008,300009,3000010,3000011
- accept: roles `GEN_FI_008_Sales_TaxInvoice_A2` → flow 300006,300007,300008,300009,3000010,3000011
- accept: roles `GEN_FI_008_Sales_TaxInvoice_A4` → flow 4,300006,300007,300008,300009,3000010,3000011
- accept: roles `GEN_FI_008_Sales_TaxInvoice_A5` → flow 5,300006,300007,300008,300009,3000010,3000011
- accept: roles `Super_SUPER_FLOW` → flow 1,2,4,5,300006,300007,300008,300009,3000010,3000011

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_008_Sales_TaxInvoice.xml`
- accept: roles `GEN_FI_008_Sales_TaxInvoice_A2_U` → flow 300006,300007,300008,300009,3000010,3000011,2
- accept: roles `GEN_FI_008_Sales_TaxInvoice_A5_U` → flow 300006,300007,300008,300009,3000010,3000011,5
- accept: roles `Super_GEN_FI_008_Sales_TaxInvoice_A6_U` → flow 300006,300007,300008,300009,3000010,3000011,6
- accept: roles `Super_SUPER_FLOW` → flow 300006,300007,300008,300009,3000010,3000011,2,5,6

