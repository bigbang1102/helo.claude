# BP GEN_GGW_CUSTOMERMargin_Group

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_GGW_CUSTOMERMargin_Group.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_GGW_CUSTOMERMargin_Group [null]
  [1] สร้างเอกสารจัดการวงเงิน | act=newFrom | src=CMG([INITIAL]),KYC(active)@GEN_GGW_KYCCorporaTion,KYC(active)@GEN_GGW_KYCCorporaTion_2level | scr=CMG/create | ejb=GgwcustomermarginFacade.create
  [3] auto ยืนยันเอกสารจัดการวงเงิน | act=confirm | src=CMG(new) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [4] แยกส่งไปจัดการตามกลุ่ม | act=confirm | src=CMG(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [7] แก้ไขเอกสารจัดการวงเงิน | act=update | src=CMG(wait) | scr=CMG/create | ejb=GgwcustomermarginFacade.update
  [6] ยกเลิกเอกสารจัดการวงเงิน | act=confirm | src=CMG(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [5] รออนุมัติตามกลุ่ม | act=waitstate | src=CMG(wait1) | scr=/ | ejb=WFControllerFacade.waitstate
  [8] ทำกระบวนการเมื่ออนุมัติครบทุกกลุ่ม | act=confirm | src=CMG(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [9] อนุมัติเอกสาร | act=confirm | src=CMG(active) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_GGW_M_Margin_001_CreateCustomerTrader

```
action-handler-ejbs name=GEN_GGW_M_Margin_001_CreateCustomerTrader
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_001_CreateCustomerTrader","TraderpartnerFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ QUERYDATA("select code from traderpartnertraderpartner where usagestatus="+red.kernel.dao.SQLTools.SQLString("release") +" and removestatus<>"+red.kernel.dao.SQLTools.SQLString("remove") +" and businesspartnerCode="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("businesspartnerCode")),"").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TraderpartnerFacade action=create parameter-list=model_1 orderno=2 returnkey=createTraderPartner
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("businesspartnerCode")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_002_UpdateCustomerTrader","TraderpartnerFacade",::RED:DATAFROM::.getProperty("businesspartnerCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createTraderPartner"} == null && QUERYDATA("select code from traderpartnertraderpartner where usagestatus="+red.kernel.dao.SQLTools.SQLString("release") +" and removestatus<>"+red.kernel.dao.SQLTools.SQLString("remove") +" and businesspartnerCode="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("businesspartnerCode")),"").size()!=0 && QUERYDATA("select COU"+"NT(*) from ggwcustomermarginggwcustomermargin where status in ("+red.kernel.dao.SQLTools.SQLString("active1") + "," + red.kernel.dao.SQLTools.SQLString("active2") +") and businesspartnerCode="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("businesspartnerCode")) + " group by businesspartnerCode HA"+"VING CO"+"UNT(*)=1","").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TraderpartnerFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=updateTraderPartner
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_007_CreateBusinesspartnerO2O","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getBoolean("isvendor") && red.plugin.core.KYCCorporation.check_BusinesspartnerO2O(::RED:DATAFROM::)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=createBusinesspartner_O2O
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Customermargin_AfterCreate","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=after_update_ggwcustomermagin
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_010_ActiveAccMargin","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("margin_cust_type").equals("open")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=ActiveMarginAcc
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_010_ActiveAccMarginUSD","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (::RED:DATAFROM::.getString("margin_cust_type").equals("open") && ::RED:DATAFROM::.getString("currencyCode").equals("USD")) || (::RED:DATAFROM::.getString("currencyCode").equals("USD") && QUERYDATA("select code from traderpartnertraderpartner where usagestatus="+red.kernel.dao.SQLTools.SQLString("release") +" and removestatus<>"+red.kernel.dao.SQLTools.SQLString("remove") +" and businesspartnerCode="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("businesspartnerCode"))+ " and (creditlimit_buy_usd+creditlimit_sell_usd+temporally_creditlimit_buy_usd+temporally_creditlimit_sell_usd)=0 and margin_amount_usd=0 ","").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=createMarginAccUSD
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createTraderPartner condition=QUERYDATA("select code from traderpartnertraderpartner where usagestatus="+red.kernel.dao.SQLTools.SQLString("release") +" and removestatus<>"+red.kernel.dao.SQLTools.SQLString("remove") +" and businesspartnerCode="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("businesspartnerCode")),"").size()==0 facade=TraderpartnerFacade parameter=model#model#setpredefinemodel#GEN_GGW_Margin_001_CreateCustomerTrader[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updateTraderPartner condition=[RTV]createTraderPartner[ERTV] == null [AND] QUERYDATA("select code from traderpartnertraderpartner where usagestatus="+red.kernel.dao.SQLTools.SQLString("release") +" and removestatus<>"+red.kernel.dao.SQLTools.SQLString("remove") +" and businesspartnerCode="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("businesspartnerCode")),"").size()!=0 [AND] QUERYDATA("select COU"+"NT(*) from ggwcustomermarginggwcustomermargin where status in ("+red.kernel.dao.SQLTools.SQLString("active1") + "," + red.kernel.dao.SQLTools.SQLString("active2") +") and businesspartnerCode="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("businesspartnerCode")) + " group by businesspartnerCode HA"+"VING CO"+"UNT(*)=1","").size()==0 facade=TraderpartnerFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("businesspartnerCode")$*$model#model#setpredefinemodel#GEN_GGW_Margin_002_UpdateCustomerTrader[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=createBusinesspartner_O2O condition=[RT]returnactionmain[ERT].getBoolean("isvendor") [AND] red.plugin.core.KYCCorporation.check_BusinesspartnerO2O([RT]returnactionmain[ERT]) facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_Margin_007_CreateBusinesspartnerO2O[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=after_update_ggwcustomermagin condition=false facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_Customermargin_AfterCreate[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=ActiveMarginAcc condition=[RT]returnactionmain[ERT].getString("margin_cust_type").equals("open") facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_Margin_010_ActiveAccMargin[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=createMarginAccUSD condition=([RT]returnactionmain[ERT].getString("margin_cust_type").equals("open") [AND] [RT]returnactionmain[ERT].getString("currencyCode").equals("USD")) [OR] ([RT]returnactionmain[ERT].getString("currencyCode").equals("USD") [AND] QUERYDATA("select code from traderpartnertraderpartner where usagestatus="+red.kernel.dao.SQLTools.SQLString("release") +" and removestatus<>"+red.kernel.dao.SQLTools.SQLString("remove") +" and businesspartnerCode="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("businesspartnerCode"))+ " and (creditlimit_buy_usd+creditlimit_sell_usd+temporally_creditlimit_buy_usd+temporally_creditlimit_sell_usd)=0 and margin_amount_usd=0 ","").size()>0) facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_Margin_010_ActiveAccMarginUSD[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_Margin_001_CreateCustomerTrader](../../mappings/GEN_GGW_Margin_001_CreateCustomerTrader.md) - จาก `-` → `Traderpartner`
- mapping [GEN_GGW_Margin_002_UpdateCustomerTrader](../../mappings/GEN_GGW_Margin_002_UpdateCustomerTrader.md) - จาก `-` → `Traderpartner`
- mapping [GEN_GGW_Margin_007_CreateBusinesspartnerO2O](../../mappings/GEN_GGW_Margin_007_CreateBusinesspartnerO2O.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_Customermargin_AfterCreate](../../mappings/GEN_GGW_Customermargin_AfterCreate.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_Margin_010_ActiveAccMargin](../../mappings/GEN_GGW_Margin_010_ActiveAccMargin.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_Margin_010_ActiveAccMarginUSD](../../mappings/GEN_GGW_Margin_010_ActiveAccMarginUSD.md) - จาก `-` → `Ggwcustomermargin`

### GEN_GGW_M_Margin_002_CreateTransaction

```
action-handler-ejbs name=GEN_GGW_M_Margin_002_CreateTransaction
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_003_CreateRV","RvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (((::RED:DATAFROM::.getString("margin_cust_type").equals("open") || ::RED:DATAFROM::.getString("margin_cust_type").equals("deposit")) && ::RED:DATAFROM::.getBoolean("iscustomer")) || ((::RED:DATAFROM::.getString("margin_cust_type").equals("withdraw")) && ::RED:DATAFROM::.getBoolean("isvendor"))) && ::RED:DATAFROM::.getProperty("RvItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_003_CreateRV_SumValue","RvFacade",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_RV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=after_create
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_FI_006_RV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_RV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_004_CreateGR","GrFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (((::RED:DATAFROM::.getString("margin_cust_type").equals("open") || ::RED:DATAFROM::.getString("margin_cust_type").equals("deposit")) && ::RED:DATAFROM::.getBoolean("iscustomer")) || ((::RED:DATAFROM::.getString("margin_cust_type").equals("withdraw")) && ::RED:DATAFROM::.getBoolean("isvendor"))) && ::RED:DATAFROM::.getProperty("GrItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_4 orderno=5 returnkey=createGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_MM_001_GR")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=createflowGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_005_CreatePV","PvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (((::RED:DATAFROM::.getString("margin_cust_type").equals("withdraw")) && ::RED:DATAFROM::.getBoolean("iscustomer")) || ((::RED:DATAFROM::.getString("margin_cust_type").equals("open") || ::RED:DATAFROM::.getString("margin_cust_type").equals("deposit")) && ::RED:DATAFROM::.getBoolean("isvendor"))) && ::RED:DATAFROM::.getProperty("PvItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=create parameter-list=model_6 orderno=7 returnkey=Create_PV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_005_CreatePV_SumValue","PvFacade",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_PV"} != null && $F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=after_createPV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_8",$CURRENTUSERID}
      process ⇒ $P..{"txType_8",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_8",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_8",new String("new")}
      process ⇒ $P..{"bpName_8",new String("GEN_FI_002_PV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_PV"} != null && $F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_8|txType_8|txNo_8|state_8|bpName_8 orderno=9 returnkey=ChangeStateNewPI_PV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_006_CreateGI","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (((::RED:DATAFROM::.getString("margin_cust_type").equals("withdraw")) && ::RED:DATAFROM::.getBoolean("iscustomer")) || ((::RED:DATAFROM::.getString("margin_cust_type").equals("open") || ::RED:DATAFROM::.getString("margin_cust_type").equals("deposit")) && ::RED:DATAFROM::.getBoolean("isvendor"))) && ::RED:DATAFROM::.getProperty("GiItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_9 orderno=10 returnkey=createGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_10",$CURRENTUSERID}
      process ⇒ $P..{"txType_10",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_10",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_10",new String("new")}
      process ⇒ $P..{"bpName_10",new String("GEN_MM_002_GI")}
    and-condition
      condition ⇒ $VG.getString("GEN_MM_002_GI_2LEVEL_Workflow").equals("GEN_MM_002_GI") && $RETURN_EXEC.{"createGI"} != null && $F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_10|txType_10|txNo_10|state_10|bpName_10 orderno=11 returnkey=changeToFlow
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_11",$CURRENTUSERID}
      process ⇒ $P..{"txType_11",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_11",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_11",new String("new")}
      process ⇒ $P..{"bpName_11",new String("GEN_MM_002_GI_2LEVEL")}
    and-condition
      condition ⇒ $VG.getString("GEN_MM_002_GI_2LEVEL_Workflow").equals("GEN_MM_002_GI_2LEVEL") && $RETURN_EXEC.{"createGI"} != null && $F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_11|txType_11|txNo_11|state_11|bpName_11 orderno=12 returnkey=changeToFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_RV condition=((([RT]returnactionmain[ERT].getString("margin_cust_type").equals("open") [OR] [RT]returnactionmain[ERT].getString("margin_cust_type").equals("deposit")) [AND] [RT]returnactionmain[ERT].getBoolean("iscustomer")) [OR] (([RT]returnactionmain[ERT].getString("margin_cust_type").equals("withdraw")) [AND] [RT]returnactionmain[ERT].getBoolean("isvendor"))) [AND] [RT]returnactionmain[ERT].getProperty("RvItem").size()>0 facade=RvFacade parameter=model#model#setpredefinemodel#GEN_GGW_Margin_003_CreateRV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=after_create condition=[RTV]Create_RV[ERTV] != null [AND] [RT]Create_RV[ERT].getProperty("txNo") != null facade=RvFacade parameter=oldTxNo#String#System#[RT]Create_RV[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_GGW_Margin_003_CreateRV_SumValue[RT]Create_RV[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_RV condition=[RTV]Create_RV[ERTV] != null [AND] [RT]Create_RV[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_RV[ERT].getString("txType")$*$txNo#string#System#[RT]Create_RV[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_006_RV
  handler-ejb action=create actionname=createGR condition=((([RT]returnactionmain[ERT].getString("margin_cust_type").equals("open") [OR] [RT]returnactionmain[ERT].getString("margin_cust_type").equals("deposit")) [AND] [RT]returnactionmain[ERT].getBoolean("iscustomer")) [OR] (([RT]returnactionmain[ERT].getString("margin_cust_type").equals("withdraw")) [AND] [RT]returnactionmain[ERT].getBoolean("isvendor"))) [AND] [RT]returnactionmain[ERT].getProperty("GrItem").size()>0 facade=GrFacade parameter=model#model#setpredefinemodel#GEN_GGW_Margin_004_CreateGR[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=createflowGR condition=[RTV]createGR[ERTV] != null [AND] [RT]createGR[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGR[ERT].getString("txType")$*$txNo#string#System#[RT]createGR[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_001_GR
  handler-ejb action=create actionname=Create_PV condition=((([RT]returnactionmain[ERT].getString("margin_cust_type").equals("withdraw")) [AND] [RT]returnactionmain[ERT].getBoolean("iscustomer")) [OR] (([RT]returnactionmain[ERT].getString("margin_cust_type").equals("open") [OR] [RT]returnactionmain[ERT].getString("margin_cust_type").equals("deposit")) [AND] [RT]returnactionmain[ERT].getBoolean("isvendor"))) [AND] [RT]returnactionmain[ERT].getProperty("PvItem").size()>0 facade=PvFacade parameter=model#model#setpredefinemodel#GEN_GGW_Margin_005_CreatePV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=after_createPV condition=[RTV]Create_PV[ERTV] != null [AND] [RT]Create_PV[ERT].getProperty("txNo") != null facade=PvFacade parameter=oldTxNo#String#System#[RT]Create_PV[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_GGW_Margin_005_CreatePV_SumValue[RT]Create_PV[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_PV condition=[RTV]Create_PV[ERTV] != null [AND] [RT]Create_PV[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_PV[ERT].getString("txType")$*$txNo#string#System#[RT]Create_PV[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_002_PV
  handler-ejb action=create actionname=createGI condition=((([RT]returnactionmain[ERT].getString("margin_cust_type").equals("withdraw")) [AND] [RT]returnactionmain[ERT].getBoolean("iscustomer")) [OR] (([RT]returnactionmain[ERT].getString("margin_cust_type").equals("open") [OR] [RT]returnactionmain[ERT].getString("margin_cust_type").equals("deposit")) [AND] [RT]returnactionmain[ERT].getBoolean("isvendor"))) [AND] [RT]returnactionmain[ERT].getProperty("GiItem").size()>0 facade=GiFacade parameter=model#model#setpredefinemodel#GEN_GGW_Margin_006_CreateGI[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=changeToFlow condition=$VG.getString("GEN_MM_002_GI_2LEVEL_Workflow").equals("GEN_MM_002_GI") [AND] [RTV]createGI[ERTV] != null [AND] [RT]createGI[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGI[ERT].getString("txType")$*$txNo#string#System#[RT]createGI[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_002_GI
  handler-ejb action=createDIPI actionname=changeToFlow condition=$VG.getString("GEN_MM_002_GI_2LEVEL_Workflow").equals("GEN_MM_002_GI_2LEVEL") [AND] [RTV]createGI[ERTV] != null [AND] [RT]createGI[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createGI[ERT].getString("txType")$*$txNo#string#System#[RT]createGI[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_002_GI_2LEVEL
```

- mapping [GEN_GGW_Margin_003_CreateRV](../../mappings/GEN_GGW_Margin_003_CreateRV.md) - จาก `-` → `Rv`
- mapping [GEN_GGW_Margin_003_CreateRV_SumValue](../../mappings/GEN_GGW_Margin_003_CreateRV_SumValue.md) - จาก `-` → `Rv`
- mapping [GEN_GGW_Margin_004_CreateGR](../../mappings/GEN_GGW_Margin_004_CreateGR.md) - จาก `-` → `Gr`
- mapping [GEN_GGW_Margin_005_CreatePV](../../mappings/GEN_GGW_Margin_005_CreatePV.md) - จาก `-` → `Pv`
- mapping [GEN_GGW_Margin_005_CreatePV_SumValue](../../mappings/GEN_GGW_Margin_005_CreatePV_SumValue.md) - จาก `-` → `Pv`
- mapping [GEN_GGW_Margin_006_CreateGI](../../mappings/GEN_GGW_Margin_006_CreateGI.md) - จาก `-` → `Gi`

### GEN_GGW_M_Margin_003_APIMargin

```
action-handler-ejbs name=GEN_GGW_M_Margin_003_APIMargin
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_008_TopupMarginBuy","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("margin_cust_type").equals("open") || ::RED:DATAFROM::.getString("margin_cust_type").equals("deposit")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=TopupMarginBuy
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_008_TopupMarginSell","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("margin_cust_type").equals("open") || ::RED:DATAFROM::.getString("margin_cust_type").equals("deposit")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=TopupMarginSell
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_009_WithdrawMarginBuy","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("margin_cust_type").equals("withdraw")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=WithdrawMarginBuy
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_Margin_009_WithdrawMarginSell","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("margin_cust_type").equals("withdraw")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=WithdrawMarginSell
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=TopupMarginBuy condition=[RT]returnactionmain[ERT].getString("margin_cust_type").equals("open") [OR] [RT]returnactionmain[ERT].getString("margin_cust_type").equals("deposit") facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_Margin_008_TopupMarginBuy[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=TopupMarginSell condition=[RT]returnactionmain[ERT].getString("margin_cust_type").equals("open") [OR] [RT]returnactionmain[ERT].getString("margin_cust_type").equals("deposit") facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_Margin_008_TopupMarginSell[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=WithdrawMarginBuy condition=[RT]returnactionmain[ERT].getString("margin_cust_type").equals("withdraw") facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_Margin_009_WithdrawMarginBuy[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=WithdrawMarginSell condition=[RT]returnactionmain[ERT].getString("margin_cust_type").equals("withdraw") facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_Margin_009_WithdrawMarginSell[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_Margin_008_TopupMarginBuy](../../mappings/GEN_GGW_Margin_008_TopupMarginBuy.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_Margin_008_TopupMarginSell](../../mappings/GEN_GGW_Margin_008_TopupMarginSell.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_Margin_009_WithdrawMarginBuy](../../mappings/GEN_GGW_Margin_009_WithdrawMarginBuy.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_Margin_009_WithdrawMarginSell](../../mappings/GEN_GGW_Margin_009_WithdrawMarginSell.md) - จาก `-` → `Ggwcustomermargin`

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

### GEN_GGW_M_CUSTOMERMarginGroup_createCMGI

```
action-handler-ejbs name=GEN_GGW_M_CUSTOMERMarginGroup_createCMGI
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_CUSTOMERMarginGroup_createCMGC","GgwcustomermarginFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("RvItem").size()>0 || ::RED:DATAFROM::.getProperty("PvItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=create parameter-list=model_1 orderno=2 returnkey=createCMGC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GgwcustomermarginFacade", $RETURN_EXEC.{"createCMGC"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue","GgwcustomermarginFacade",$F.{"GgwcustomermarginFacade", $RETURN_EXEC.{"createCMGC"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GgwcustomermarginFacade", $RETURN_EXEC.{"createCMGC"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createCMGC"} != null && $F.{"GgwcustomermarginFacade", $RETURN_EXEC.{"createCMGC"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=sumHeader
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GgwcustomermarginFacade", $RETURN_EXEC.{"createCMGC"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GgwcustomermarginFacade", $RETURN_EXEC.{"createCMGC"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_GGW_CUSTOMERMargin_MONEY")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createCMGC"} != null && $F.{"GgwcustomermarginFacade", $RETURN_EXEC.{"createCMGC"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=createFlowCMGC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_CUSTOMERMarginGroup_createCMGG","GgwcustomermarginFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GrItem").size()>0 || ::RED:DATAFROM::.getProperty("GiItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=create parameter-list=model_4 orderno=5 returnkey=createCMGG
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"GgwcustomermarginFacade", $RETURN_EXEC.{"createCMGG"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue","GgwcustomermarginFacade",$F.{"GgwcustomermarginFacade", $RETURN_EXEC.{"createCMGG"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GgwcustomermarginFacade", $RETURN_EXEC.{"createCMGG"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createCMGG"} != null && $F.{"GgwcustomermarginFacade", $RETURN_EXEC.{"createCMGG"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=sumHeader
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"GgwcustomermarginFacade", $RETURN_EXEC.{"createCMGG"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"GgwcustomermarginFacade", $RETURN_EXEC.{"createCMGG"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_GGW_CUSTOMERMargin_GOLD")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createCMGG"} != null && $F.{"GgwcustomermarginFacade", $RETURN_EXEC.{"createCMGG"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=createFlowCMGG
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createCMGC condition=[RT]returnactionmain[ERT].getProperty("RvItem").size()>0 [OR] [RT]returnactionmain[ERT].getProperty("PvItem").size()>0 facade=GgwcustomermarginFacade parameter=model#model#setpredefinemodel#GEN_GGW_P_CUSTOMERMarginGroup_createCMGC[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=sumHeader condition=[RTV]createCMGC[ERTV] != null [AND] [RT]createCMGC[ERT].getProperty("txNo") != null facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]createCMGC[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue[RT]createCMGC[ERT]
  handler-ejb action=createDIPI actionname=createFlowCMGC condition=[RTV]createCMGC[ERTV] != null [AND] [RT]createCMGC[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createCMGC[ERT].getString("txType")$*$txNo#string#System#[RT]createCMGC[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_GGW_CUSTOMERMargin_MONEY
  handler-ejb action=create actionname=createCMGG condition=[RT]returnactionmain[ERT].getProperty("GrItem").size()>0 [OR] [RT]returnactionmain[ERT].getProperty("GiItem").size()>0 facade=GgwcustomermarginFacade parameter=model#model#setpredefinemodel#GEN_GGW_P_CUSTOMERMarginGroup_createCMGG[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=sumHeader condition=[RTV]createCMGG[ERTV] != null [AND] [RT]createCMGG[ERT].getProperty("txNo") != null facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]createCMGG[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue[RT]createCMGG[ERT]
  handler-ejb action=createDIPI actionname=createFlowCMGG condition=[RTV]createCMGG[ERTV] != null [AND] [RT]createCMGG[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createCMGG[ERT].getString("txType")$*$txNo#string#System#[RT]createCMGG[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_GGW_CUSTOMERMargin_GOLD
```

- mapping [GEN_GGW_P_CUSTOMERMarginGroup_createCMGC](../../mappings/GEN_GGW_P_CUSTOMERMarginGroup_createCMGC.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue](../../mappings/GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_P_CUSTOMERMarginGroup_createCMGG](../../mappings/GEN_GGW_P_CUSTOMERMarginGroup_createCMGG.md) - จาก `-` → `Ggwcustomermargin`


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_GGW_CUSTOMERMargin_Group.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,8,9,300007,300006,300009,3000012,3000013,3000014
- accept: roles `BS_by_system` → flow 3,8,9
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_Group_A1` → flow 300007,300006,300009,3000012,3000013,3000014,1
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_Group_A4` → flow 300007,300006,300009,3000012,3000013,3000014,4
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_Group_A6` → flow 300007,300006,300009,3000012,3000013,3000014,6
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_Group_A7` → flow 300007,300006,300009,3000012,3000013,3000014,7
- accept: roles `Super_SUPER_FLOW` → flow 1,4,7,6,300007,300006,300009,3000012,3000013,3000014

