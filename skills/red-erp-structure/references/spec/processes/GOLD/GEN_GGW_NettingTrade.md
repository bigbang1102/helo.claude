# BP GEN_GGW_NettingTrade

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_GGW_NettingTrade.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_GGW_NettingTrade [null]
  [1] สร้างเอกสาร NettingTrade | act=newFrom | src=NTG([INITIAL]) | scr=NTG/create | ejb=GgwnettingtradeFacade.create
  [2] Marketing ยืนยันเอกสาร NettingTrade | act=confirm | src=NTG(new) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
  [6] Account ยืนยันเอกสาร NettingTrade | act=confirm | src=NTG(active),NTG(active) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
  [4] Marketing อนุมัติเอกสาร NettingTrade | act=confirm | src=NTG(wait) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
  [7] Marketing ไม่อนุมัติเอกสาร NettingTrade | act=confirm | src=NTG(wait) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
  [10] Management ยืนยันเอกสาร NettingTrade | act=confirm | src=NTG(active1),NTG(active1) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
  [8] Account อนุมัติเอกสาร NettingTrade | act=confirm | src=NTG(wait1) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
  [9] Account ไม่อนุมัติเอกสาร NettingTrade | act=confirm | src=NTG(wait1) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
  [11] Management อนุมัติเอกสาร NettingTrade | act=confirm | src=NTG(wait2) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
  [5] waitstate รอรับเงินครบ | act=waitstate | src=NTG(success_rv),NTG(active2) | scr=/ | ejb=WFControllerFacade.waitstate
  [13] waitstate รอชำระเงินครบ | act=waitstate | src=NTG(success_pv),NTG(active3) | scr=/ | ejb=WFControllerFacade.waitstate
  [12] Management ไม่อนุมัติเอกสาร NettingTrade | act=confirm | src=NTG(wait2) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList
  [14] คืนวงเงิน RV | act=confirm | src=NTG(success_rv) | scr=/ | ejb=GgwnettingtradeFacade.getWFDIReferenceList,GgwnettingtradeFacade.update
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_GGW_NETTING_M_007_UNLOCK

```
action-handler-ejbs name=GEN_GGW_NETTING_M_007_UNLOCK
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_P_007_UNLOCK","GgwnettingtradeFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwnettingtradeFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=unlock
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=unlock facade=GgwnettingtradeFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_GGW_NETTING_P_007_UNLOCK[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_NETTING_P_007_UNLOCK](../../mappings/GEN_GGW_NETTING_P_007_UNLOCK.md) - จาก `-` → `Ggwnettingtrade`

### GEN_GGW_M_NETTING_014_UNRESERVE_INTERESTRATE

```
action-handler-ejbs name=GEN_GGW_M_NETTING_014_UNRESERVE_INTERESTRATE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_014_UNRESERVE_INTERESTRATE","GgwnettingtradeFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("interest_rate_amount")>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwnettingtradeFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Unreserve
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Unreserve condition=[RT]returnactionmain[ERT].getDouble("interest_rate_amount")>0 facade=GgwnettingtradeFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_GGW_NETTING_014_UNRESERVE_INTERESTRATE[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_NETTING_014_UNRESERVE_INTERESTRATE](../../mappings/GEN_GGW_NETTING_014_UNRESERVE_INTERESTRATE.md) - จาก `-` → `Ggwnettingtrade`

### GEN_GGW_M_NETTING_015_CREATE_AR7_INTEREST

```
action-handler-ejbs name=GEN_GGW_M_NETTING_015_CREATE_AR7_INTEREST
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_015_CREATE_AR7_INTEREST","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("InterestRateItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.ar_txno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeinterestrateitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.ar_refdetailorderno=0" , "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=createAR7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from arar a where a.internal_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_SumValue_AR","ArFacade",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from arar a where a.internal_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getProperty("InterestRateItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.ar_txno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeinterestrateitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.ar_refdetailorderno=0" , "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=SumValue_APAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from arar a where a.internal_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat_AR7_APU","ArFacade",LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from arar a where a.internal_refdoctype="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getProperty("InterestRateItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.ar_txno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeinterestrateitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.ar_refdetailorderno=0" , "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=AdjustVat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("ArFacade","internal_refdoctype="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_005_AR7")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("InterestRateItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.ar_txno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeinterestrateitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.ar_refdetailorderno=0" , "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=toflow
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_016_UPDATE_AR7_TXNO","GgwnettingtradeFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("InterestRateItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwnettingtradeFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=update_AR7txno
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createAR7 condition=[RT]returnactionmain[ERT].getProperty("InterestRateItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.ar_txno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeinterestrateitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.ar_refdetailorderno=0" , "").size()>0 facade=ArFacade parameter=model#model#setpredefinemodel#GEN_GGW_NETTING_015_CREATE_AR7_INTEREST[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=SumValue_APAR condition=false [AND] [RT]returnactionmain[ERT].getProperty("InterestRateItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.ar_txno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeinterestrateitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.ar_refdetailorderno=0" , "").size()>0 facade=ArFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from arar a where a.internal_refdoctype="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_SumValue_AR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=AdjustVat condition=false [AND] [RT]returnactionmain[ERT].getProperty("InterestRateItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.ar_txno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeinterestrateitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.ar_refdetailorderno=0" , "").size()>0 facade=ArFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select a.txno as FLOW_REFDOCNO from arar a where a.internal_refdoctype="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat_AR7_APU[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=toflow condition=[RT]returnactionmain[ERT].getProperty("InterestRateItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.ar_txno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeinterestrateitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.ar_refdetailorderno=0" , "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("ArFacade","internal_refdoctype="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR7
  handler-ejb action=update actionname=update_AR7txno condition=[RT]returnactionmain[ERT].getProperty("InterestRateItem").size()>0 facade=GgwnettingtradeFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_GGW_NETTING_016_UPDATE_AR7_TXNO[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_NETTING_015_CREATE_AR7_INTEREST](../../mappings/GEN_GGW_NETTING_015_CREATE_AR7_INTEREST.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_SumValue_AR](../../mappings/GEN_FI_P_SumValue_AR.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_Update_AdjustVat_AR7_APU](../../mappings/GEN_FI_P_Update_AdjustVat_AR7_APU.md) - จาก `-` → `Ar`
- mapping [GEN_GGW_NETTING_016_UPDATE_AR7_TXNO](../../mappings/GEN_GGW_NETTING_016_UPDATE_AR7_TXNO.md) - จาก `-` → `Ggwnettingtrade`

### GEN_GGW_M_NETTING_001_CREATEDOC

```
action-handler-ejbs name=GEN_GGW_M_NETTING_001_CREATEDOC
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_002_CREATESO","SaleorderFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getProperty("BuyTradeItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradebuytradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(""), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=create parameter-list=model_1 orderno=2 returnkey=create_SO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("SaleorderFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("API_GOLDX_CUSTOMER_SO_AR1_RV_NEW")}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getProperty("BuyTradeItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradebuytradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(""), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=so_toflow
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_003_CREATEPO","PoFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getProperty("SellTradeItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeselltradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(""), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=create parameter-list=model_3 orderno=4 returnkey=create_PO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("PoFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("API_GOLDX_CUSTOMER_PO_AP1_PV_NEW")}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getProperty("SellTradeItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeselltradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(""), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=po_toflow
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_004_CREATERV","RvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("BuyTradeItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradebuytradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.flow_refdocno<>"+red.kernel.dao.SQLTools.SQLString(""), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_5 orderno=6 returnkey=create_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"docList_6",LIST($F.getModels("RvFacade","internal_refdoctype="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_FI_006_RV")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("BuyTradeItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradebuytradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.flow_refdocno<>"+red.kernel.dao.SQLTools.SQLString(""), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_6|docList_6|state_6|bpName_6 orderno=7 returnkey=RV_toFlow
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_005_CREATEPV","PvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("SellTradeItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeselltradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.flow_refdocno<>"+red.kernel.dao.SQLTools.SQLString(""), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=create parameter-list=model_7 orderno=8 returnkey=create_PV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_8",$CURRENTUSERID}
      process ⇒ $P..{"docList_8",LIST($F.getModels("PvFacade","internal_refdoctype="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_8",new String("new")}
      process ⇒ $P..{"bpName_8",new String("GEN_FI_002_PV")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("SellTradeItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeselltradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.flow_refdocno<>"+red.kernel.dao.SQLTools.SQLString(""), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_8|docList_8|state_8|bpName_8 orderno=9 returnkey=PV_toFlow
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_9",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_001_SETPOSO","GgwnettingtradeFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwnettingtradeFacade action=update parameter-list=oldTxNo_9|model_9 orderno=10 returnkey=update_netting
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=create_SO condition=false [AND] [RT]returnactionmain[ERT].getProperty("BuyTradeItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradebuytradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(""), "").size()>0 facade=SaleorderFacade parameter=model#model#setpredefinemodel#GEN_GGW_NETTING_002_CREATESO[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=so_toflow condition=false [AND] [RT]returnactionmain[ERT].getProperty("BuyTradeItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradebuytradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(""), "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("SaleorderFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#API_GOLDX_CUSTOMER_SO_AR1_RV_NEW
  handler-ejb action=create actionname=create_PO condition=false [AND] [RT]returnactionmain[ERT].getProperty("SellTradeItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeselltradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(""), "").size()>0 facade=PoFacade parameter=model#model#setpredefinemodel#GEN_GGW_NETTING_003_CREATEPO[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=po_toflow condition=false [AND] [RT]returnactionmain[ERT].getProperty("SellTradeItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeselltradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(""), "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("PoFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#API_GOLDX_CUSTOMER_PO_AP1_PV_NEW
  handler-ejb action=create actionname=create_RV condition=[RT]returnactionmain[ERT].getProperty("BuyTradeItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradebuytradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.flow_refdocno<>"+red.kernel.dao.SQLTools.SQLString(""), "").size()>0 facade=RvFacade parameter=model#model#setpredefinemodel#GEN_GGW_NETTING_004_CREATERV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=RV_toFlow condition=[RT]returnactionmain[ERT].getProperty("BuyTradeItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradebuytradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.flow_refdocno<>"+red.kernel.dao.SQLTools.SQLString(""), "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("RvFacade","internal_refdoctype="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_006_RV
  handler-ejb action=create actionname=create_PV condition=[RT]returnactionmain[ERT].getProperty("SellTradeItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeselltradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.flow_refdocno<>"+red.kernel.dao.SQLTools.SQLString(""), "").size()>0 facade=PvFacade parameter=model#model#setpredefinemodel#GEN_GGW_NETTING_005_CREATEPV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=PV_toFlow condition=[RT]returnactionmain[ERT].getProperty("SellTradeItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeselltradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.flow_refdocno<>"+red.kernel.dao.SQLTools.SQLString(""), "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("PvFacade","internal_refdoctype="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_002_PV
  handler-ejb action=update actionname=update_netting condition=false facade=GgwnettingtradeFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_GGW_NETTING_001_SETPOSO[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_NETTING_002_CREATESO](../../mappings/GEN_GGW_NETTING_002_CREATESO.md) - จาก `-` → `Saleorder`
- mapping [GEN_GGW_NETTING_003_CREATEPO](../../mappings/GEN_GGW_NETTING_003_CREATEPO.md) - จาก `-` → `Po`
- mapping [GEN_GGW_NETTING_004_CREATERV](../../mappings/GEN_GGW_NETTING_004_CREATERV.md) - จาก `-` → `Rv`
- mapping [GEN_GGW_NETTING_005_CREATEPV](../../mappings/GEN_GGW_NETTING_005_CREATEPV.md) - จาก `-` → `Pv`
- mapping [GEN_GGW_NETTING_001_SETPOSO](../../mappings/GEN_GGW_NETTING_001_SETPOSO.md) - จาก `-` → `Ggwnettingtrade`

### GEN_GGW_M_NETTING_004_DOC_CASHBALANCE

```
action-handler-ejbs name=GEN_GGW_M_NETTING_004_DOC_CASHBALANCE
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_004_CREATERV_CASHBALANCE","RvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("buy_unpaid_amount")>0 && ::RED:DATAFROM::.getProperty("BuyTradeItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradebuytradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.status<>"+red.kernel.dao.SQLTools.SQLString("0"), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_1 orderno=2 returnkey=create_RV_CASHBALANCE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("RvFacade","internal_refdoctype="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_006_RV")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("buy_unpaid_amount")>0 && ::RED:DATAFROM::.getProperty("BuyTradeItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradebuytradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.status<>"+red.kernel.dao.SQLTools.SQLString("0"), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=RV_toFlow
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_005_CREATEPV_CASHBALANCE","PvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("sell_unpaid_amount")>0 && ::RED:DATAFROM::.getProperty("SellTradeItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeselltradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.status<>"+red.kernel.dao.SQLTools.SQLString("0"), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=create parameter-list=model_3 orderno=4 returnkey=create_PV_CASHBALANCE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("PvFacade","internal_refdoctype="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_002_PV")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("sell_unpaid_amount")>0 && ::RED:DATAFROM::.getProperty("SellTradeItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeselltradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and b.status<>"+red.kernel.dao.SQLTools.SQLString("0"), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=PV_toFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=create_RV_CASHBALANCE condition=[RT]returnactionmain[ERT].getDouble("buy_unpaid_amount")>0 [AND] [RT]returnactionmain[ERT].getProperty("BuyTradeItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradebuytradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.status<>"+red.kernel.dao.SQLTools.SQLString("0"), "").size()>0 facade=RvFacade parameter=model#model#setpredefinemodel#GEN_GGW_NETTING_004_CREATERV_CASHBALANCE[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=RV_toFlow condition= [RT]returnactionmain[ERT].getDouble("buy_unpaid_amount")>0 [AND] [RT]returnactionmain[ERT].getProperty("BuyTradeItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradebuytradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.status<>"+red.kernel.dao.SQLTools.SQLString("0"), "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("RvFacade","internal_refdoctype="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_006_RV
  handler-ejb action=create actionname=create_PV_CASHBALANCE condition=[RT]returnactionmain[ERT].getDouble("sell_unpaid_amount")>0 [AND] [RT]returnactionmain[ERT].getProperty("SellTradeItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeselltradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.status<>"+red.kernel.dao.SQLTools.SQLString("0"), "").size()>0 facade=PvFacade parameter=model#model#setpredefinemodel#GEN_GGW_NETTING_005_CREATEPV_CASHBALANCE[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=PV_toFlow condition=[RT]returnactionmain[ERT].getDouble("sell_unpaid_amount")>0 [AND] [RT]returnactionmain[ERT].getProperty("SellTradeItem").size()>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select b.flow_refdocno from ggwnettingtradeggwnettingtrade a inner join ggwnettingtradeggwnettingtradeselltradeitem b on a.id=b.ggwnettingtradeid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and b.status<>"+red.kernel.dao.SQLTools.SQLString("0"), "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("PvFacade","internal_refdoctype="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_002_PV
```

- mapping [GEN_GGW_NETTING_004_CREATERV_CASHBALANCE](../../mappings/GEN_GGW_NETTING_004_CREATERV_CASHBALANCE.md) - จาก `-` → `Rv`
- mapping [GEN_GGW_NETTING_005_CREATEPV_CASHBALANCE](../../mappings/GEN_GGW_NETTING_005_CREATEPV_CASHBALANCE.md) - จาก `-` → `Pv`

### GEN_GGW_M_NETTING_016_CREATE_IB_OB

```
action-handler-ejbs name=GEN_GGW_M_NETTING_016_CREATE_IB_OB
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_017_CREATE_IB","InbounddeliveryFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("sell_amount")>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select txno from inbounddeliveryinbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("IB-27")+" and parent_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from ggwnettingtradeggwnettingtrade a,inbounddeliveryinbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("Goldtrade_GEN_PC_INITIAL_INBOUNDDELIVERY","InbounddeliveryFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from ggwnettingtradeggwnettingtrade a,inbounddeliveryinbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("sell_amount")>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select txno from inbounddeliveryinbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("IB-27")+" and parent_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=init_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from ggwnettingtradeggwnettingtrade a,inbounddeliveryinbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GoldTrade_API_Netting_IB_Sumvalue","InbounddeliveryFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from ggwnettingtradeggwnettingtrade a,inbounddeliveryinbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("sell_amount")>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select txno from inbounddeliveryinbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("IB-27")+" and parent_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Sumvalue_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("InbounddeliveryFacade","parent_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("success")}
      process ⇒ $P..{"bpName_4",new String("GEN_PC_005")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("sell_amount")>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select txno from inbounddeliveryinbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("IB-27")+" and parent_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=change_state
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_NETTING_018_CREATE_OB","OutbounddeliveryFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("buy_amount")>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select txno from outbounddeliveryoutbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("OB-27")+" and parent_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=create parameter-list=model_5 orderno=6 returnkey=Create_OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from ggwnettingtradeggwnettingtrade a,outbounddeliveryoutbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("Goldtrade_GEN_SD_INITIAL_OUTBOUNDDELIVERY","OutbounddeliveryFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from ggwnettingtradeggwnettingtrade a,outbounddeliveryoutbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("buy_amount")>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select txno from outbounddeliveryoutbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("OB-27")+" and parent_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=init_OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from ggwnettingtradeggwnettingtrade a,outbounddeliveryoutbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GoldTrade_API_Netting_OB_Sumvalue","OutbounddeliveryFacade",LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from ggwnettingtradeggwnettingtrade a,outbounddeliveryoutbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("buy_amount")>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select txno from outbounddeliveryoutbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("OB-27")+" and parent_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=Sumvalue_OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_8",$CURRENTUSERID}
      process ⇒ $P..{"docList_8",LIST($F.getModels("OutbounddeliveryFacade","parent_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_8",new String("success")}
      process ⇒ $P..{"bpName_8",new String("GEN_SD_002_Outbound")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("buy_amount")>0 && red.util.script.REDScriptCalculate.getQueryData($F,"select txno from outbounddeliveryoutbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("OB-27")+" and parent_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_8|docList_8|state_8|bpName_8 orderno=9 returnkey=change_state
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_IB condition=[RT]returnactionmain[ERT].getDouble("sell_amount")>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select txno from inbounddeliveryinbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("IB-27")+"  and parent_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and status not in  ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0 facade=InbounddeliveryFacade parameter=model#model#setpredefinemodel#GEN_GGW_NETTING_017_CREATE_IB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=init_IB condition=[RT]returnactionmain[ERT].getDouble("sell_amount")>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select txno from inbounddeliveryinbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("IB-27")+"  and parent_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and status not in  ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0 facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from ggwnettingtradeggwnettingtrade a,inbounddeliveryinbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#Goldtrade_GEN_PC_INITIAL_INBOUNDDELIVERY[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Sumvalue_IB condition=[RT]returnactionmain[ERT].getDouble("sell_amount")>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select txno from inbounddeliveryinbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("IB-27")+"  and parent_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and status not in  ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0 facade=InbounddeliveryFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from ggwnettingtradeggwnettingtrade a,inbounddeliveryinbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GoldTrade_API_Netting_IB_Sumvalue[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=change_state condition=[RT]returnactionmain[ERT].getDouble("sell_amount")>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select txno from inbounddeliveryinbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("IB-27")+"  and parent_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and status not in  ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("InbounddeliveryFacade","parent_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success$*$bpName#string#Const#GEN_PC_005
  handler-ejb action=create actionname=Create_OB condition=[RT]returnactionmain[ERT].getDouble("buy_amount")>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select txno from outbounddeliveryoutbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("OB-27")+"  and parent_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and status not in  ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0 facade=OutbounddeliveryFacade parameter=model#model#setpredefinemodel#GEN_GGW_NETTING_018_CREATE_OB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=init_OB condition=[RT]returnactionmain[ERT].getDouble("buy_amount")>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select txno from outbounddeliveryoutbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("OB-27")+"  and parent_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and status not in  ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from ggwnettingtradeggwnettingtrade a,outbounddeliveryoutbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#Goldtrade_GEN_SD_INITIAL_OUTBOUNDDELIVERY[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Sumvalue_OB condition=[RT]returnactionmain[ERT].getDouble("buy_amount")>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select txno from outbounddeliveryoutbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("OB-27")+"  and parent_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and status not in  ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.txno as FLOW_REFDOCNO from ggwnettingtradeggwnettingtrade a,outbounddeliveryoutbounddelivery b where b.parent_refdocno=a.txno and a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")),""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#GoldTrade_API_Netting_OB_Sumvalue[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=change_state condition=[RT]returnactionmain[ERT].getDouble("buy_amount")>0 [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select txno from outbounddeliveryoutbounddelivery where movementtypecode="+red.kernel.dao.SQLTools.SQLString("OB-27")+"  and parent_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" and status not in  ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("new")+")","").size()==0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("OutbounddeliveryFacade","parent_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success$*$bpName#string#Const#GEN_SD_002_Outbound
```

- mapping [GEN_GGW_NETTING_017_CREATE_IB](../../mappings/GEN_GGW_NETTING_017_CREATE_IB.md) - จาก `-` → `Inbounddelivery`
- mapping [Goldtrade_GEN_PC_INITIAL_INBOUNDDELIVERY](../../mappings/Goldtrade_GEN_PC_INITIAL_INBOUNDDELIVERY.md) - จาก `-` → `Inbounddelivery`
- mapping [GoldTrade_API_Netting_IB_Sumvalue](../../mappings/GoldTrade_API_Netting_IB_Sumvalue.md) - จาก `-` → `Inbounddelivery`
- mapping [GEN_GGW_NETTING_018_CREATE_OB](../../mappings/GEN_GGW_NETTING_018_CREATE_OB.md) - จาก `-` → `Outbounddelivery`
- mapping [Goldtrade_GEN_SD_INITIAL_OUTBOUNDDELIVERY](../../mappings/Goldtrade_GEN_SD_INITIAL_OUTBOUNDDELIVERY.md) - จาก `-` → `Outbounddelivery`
- mapping [GoldTrade_API_Netting_OB_Sumvalue](../../mappings/GoldTrade_API_Netting_OB_Sumvalue.md) - จาก `-` → `Outbounddelivery`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_GGW_NettingTrade.xml`

```
bpbd-view
  businessprocess name=GEN_GGW_NettingTrade
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_GGW_NettingTrade.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,6,10,14,300005,300007,3000010,3000012,3000015,3000016,3000019,3000020,3000022
- accept: roles `BS_by_system` → flow 2,6,10,14
- accept: roles `Super_GEN_GGW_NettingTrade_A11` → flow 11,300005,300007,3000010,3000012,3000015,3000016,3000019,3000020,3000022
- accept: roles `Super_GEN_GGW_NettingTrade_A12` → flow 12,300005,300007,3000010,3000012,3000015,3000016,3000019,3000020,3000022
- accept: roles `Super_GEN_GGW_NettingTrade_A4` → flow 4,300005,300007,3000010,3000012,3000015,3000016,3000019,3000020,3000022
- accept: roles `Super_GEN_GGW_NettingTrade_A7` → flow 7,300005,300007,3000010,3000012,3000015,3000016,3000019,3000020,3000022
- accept: roles `Super_GEN_GGW_NettingTrade_A8` → flow 8,300005,300007,3000010,3000012,3000015,3000016,3000019,3000020,3000022
- accept: roles `Super_GEN_GGW_NettingTrade_A9` → flow 9,300005,300007,3000010,3000012,3000015,3000016,3000019,3000020,3000022
- accept: roles `Super_SUPER_FLOW` → flow 1,4,7,8,9,11,12,300005,300007,3000010,3000012,3000015,3000016,3000019,3000020,3000022

