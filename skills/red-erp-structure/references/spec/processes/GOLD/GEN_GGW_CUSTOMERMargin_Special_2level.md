# BP GEN_GGW_CUSTOMERMargin_Special_2level

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_GGW_CUSTOMERMargin_Special_2level.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_GGW_CUSTOMERMargin_Special_2level [null]
  [1] สร้างเอกสารเปิดวงเงินตามราคาตลาด | act=newFrom | src=CMGS([INITIAL]),KYC(active)@GEN_GGW_KYCCorporaTion,KYC(active)@GEN_GGW_KYCCorporaTion_2level | scr=CMGS/create | ejb=GgwcustomermarginFacade.create
  [3] auto ยืนยันเอกสารเปิดวงเงินตามราคาตลาด | act=confirm | src=CMGS(new) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [4] อนุมัติเอกสารเปิดวงเงินตามราคาตลาด (ระดับ 1) | act=confirm | src=CMGS(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [5] ไม่อนุมัติเอกสารเปิดวงเงินตามราคาตลาด (ระดับ 1) | act=confirm | src=CMGS(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [6] ยกเลิกเอกสารเปิดวงเงินตามราคาตลาด | act=confirm | src=CMGS(wait) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [7] แก้ไขเอกสารเปิดวงเงินตามราคาตลาด | act=update | src=CMGS(wait) | scr=CMGS/create | ejb=GgwcustomermarginFacade.update
  [8] อนุมัติเอกสารเปิดวงเงินตามราคาตลาด (ระดับ 2) | act=confirm | src=CMGS(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
  [9] ไม่อนุมัติเอกสารเปิดวงเงินตามราคาตลาด(ระดับ 2) | act=confirm | src=CMGS(wait2) | scr=/ | ejb=GgwcustomermarginFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_GGW_M_CMG_Special_002_UpdateTraderPartner

```
action-handler-ejbs name=GEN_GGW_M_CMG_Special_002_UpdateTraderPartner
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("businesspartnerCode")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_CMG_Special_001_UpdateTraderPartner","TraderpartnerFacade",::RED:DATAFROM::.getProperty("businesspartnerCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("special_buy")>0 || ::RED:DATAFROM::.getDouble("special_sell")>0 || ::RED:DATAFROM::.getDouble("special_buy_965")>0 || ::RED:DATAFROM::.getDouble("special_sell_965")>0 || ::RED:DATAFROM::.getDouble("special_buy_999")>0 || ::RED:DATAFROM::.getDouble("special_sell_999")>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TraderpartnerFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_TraderPartner
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_CMG_Special_002_TopupBUY","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("CMGS-01") && ( ::RED:DATAFROM::.getDouble("special_buy")>0 || ::RED:DATAFROM::.getDouble("special_buy_965")>0 || ::RED:DATAFROM::.getDouble("special_buy_999")>0 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=TopupMarginBuy
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_CMG_Special_002_TopupSELL","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("CMGS-01") && ( ::RED:DATAFROM::.getDouble("special_sell")>0 || ::RED:DATAFROM::.getDouble("special_sell_965")>0 || ::RED:DATAFROM::.getDouble("special_sell_999")>0 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=TopupMarginSell
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_CMG_Special_002_WithdrawBUY","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("CMGS-02") && ( ::RED:DATAFROM::.getDouble("special_buy")>0 || ::RED:DATAFROM::.getDouble("special_buy_965")>0 || ::RED:DATAFROM::.getDouble("special_buy_999")>0 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=WithdrawMarginBuy
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_CMG_Special_002_WithdrawSELL","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("CMGS-02") && ( ::RED:DATAFROM::.getDouble("special_sell")>0 || ::RED:DATAFROM::.getDouble("special_sell_965")>0 || ::RED:DATAFROM::.getDouble("special_sell_999")>0 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=WithdrawMarginSell
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_TraderPartner condition=[RT]returnactionmain[ERT].getDouble("special_buy")>0 [OR] [RT]returnactionmain[ERT].getDouble("special_sell")>0 [OR] [RT]returnactionmain[ERT].getDouble("special_buy_965")>0 [OR] [RT]returnactionmain[ERT].getDouble("special_sell_965")>0 [OR] [RT]returnactionmain[ERT].getDouble("special_buy_999")>0 [OR] [RT]returnactionmain[ERT].getDouble("special_sell_999")>0 facade=TraderpartnerFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("businesspartnerCode")$*$model#model#setpredefinemodel#GEN_GGW_P_CMG_Special_001_UpdateTraderPartner[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=TopupMarginBuy condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("CMGS-01") [AND] ( [RT]returnactionmain[ERT].getDouble("special_buy")>0 [OR] [RT]returnactionmain[ERT].getDouble("special_buy_965")>0 [OR] [RT]returnactionmain[ERT].getDouble("special_buy_999")>0 ) facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_P_CMG_Special_002_TopupBUY[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=TopupMarginSell condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("CMGS-01") [AND] ( [RT]returnactionmain[ERT].getDouble("special_sell")>0 [OR] [RT]returnactionmain[ERT].getDouble("special_sell_965")>0 [OR] [RT]returnactionmain[ERT].getDouble("special_sell_999")>0 ) facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_P_CMG_Special_002_TopupSELL[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=WithdrawMarginBuy condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("CMGS-02") [AND] ( [RT]returnactionmain[ERT].getDouble("special_buy")>0 [OR] [RT]returnactionmain[ERT].getDouble("special_buy_965")>0 [OR] [RT]returnactionmain[ERT].getDouble("special_buy_999")>0 ) facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_P_CMG_Special_002_WithdrawBUY[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=WithdrawMarginSell condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("CMGS-02") [AND] ( [RT]returnactionmain[ERT].getDouble("special_sell")>0 [OR] [RT]returnactionmain[ERT].getDouble("special_sell_965")>0 [OR] [RT]returnactionmain[ERT].getDouble("special_sell_999")>0 ) facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_P_CMG_Special_002_WithdrawSELL[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_P_CMG_Special_001_UpdateTraderPartner](../../mappings/GEN_GGW_P_CMG_Special_001_UpdateTraderPartner.md) - จาก `-` → `Traderpartner`
- mapping [GEN_GGW_P_CMG_Special_002_TopupBUY](../../mappings/GEN_GGW_P_CMG_Special_002_TopupBUY.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_P_CMG_Special_002_TopupSELL](../../mappings/GEN_GGW_P_CMG_Special_002_TopupSELL.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_P_CMG_Special_002_WithdrawBUY](../../mappings/GEN_GGW_P_CMG_Special_002_WithdrawBUY.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_P_CMG_Special_002_WithdrawSELL](../../mappings/GEN_GGW_P_CMG_Special_002_WithdrawSELL.md) - จาก `-` → `Ggwcustomermargin`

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


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_GGW_CUSTOMERMargin_Special_2level.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,300007,3000010,3000011,3000012,3000013,3000014
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_Special_2level_A1` → flow 1,300007,3000010,3000011,3000012,3000013,3000014
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_Special_2level_A4` → flow 4,300007,3000010,3000011,3000012,3000013,3000014
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_Special_2level_A5` → flow 5,300007,3000010,3000011,3000012,3000013,3000014
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_Special_2level_A6` → flow 6,300007,3000010,3000011,3000012,3000013,3000014
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_Special_2level_A7` → flow 7,300007,3000010,3000011,3000012,3000013,3000014
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_Special_2level_A8` → flow 8,300007,3000010,3000011,3000012,3000013,3000014
- accept: roles `Super_GEN_GGW_CUSTOMERMargin_Special_2level_A9` → flow 9,300007,3000010,3000011,3000012,3000013,3000014
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,6,7,8,9,300007,3000010,3000011,3000012,3000013,3000014

