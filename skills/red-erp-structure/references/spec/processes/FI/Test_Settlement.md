# BP Test_Settlement

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/Test_Settlement.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== Test_Settlement [Test]
  [1] Create STM | act=newFrom | src=STM([INITIAL]) | scr=STM/create | ejb=SettlementFacade.create
  [2] Confirm STM | act=confirm | src=STM(new) | scr=/ | ejb=SettlementFacade.getWFDIReferenceList
  [7] Update STM | act=update | src=STM(new) | scr=STM/create | ejb=SettlementFacade.update
  [4] waitstate | act=waitstate | src=STM(new) | scr=/ | ejb=WFControllerFacade.waitstate
  [5] Confirm CAP | act=confirm | src=CAP(new) | scr=/ | ejb=ClearingFacade.getWFDIReferenceList,SpecialledgerupdateFacade.create,PostspecialledgerFacade.repost_None2Begin
  [6] Confirm CAR | act=confirm | src=CAR(new) | scr=/ | ejb=ClearingFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_36_08_01_Create_NewAR4_From_STM

```
action-handler-ejbs name=FT_36_08_01_Create_NewAR4_From_STM
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_36_08_01_Create_NewAR4_From_STM","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARNewInvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_AR4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_AR_01_Reference_to_Material","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR4"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_AR4_MaterialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AR_AfterCreate","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR4"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_AR4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_005_AR4")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR4"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_AR4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_36_08_02_Update_STM_ARNewInvoice_TxNo","SettlementFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR4"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SettlementFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_STM_AR4_TxNo
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_AR4 condition=[RT]returnactionmain[ERT].getProperty("ARNewInvoiceItem").size()>0 facade=ArFacade parameter=model#model#setpredefinemodel#F_36_08_01_Create_NewAR4_From_STM[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_AR4_MaterialItem condition=[RTV]Create_AR4[ERTV] != null [AND] [RT]Create_AR4[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR4[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_AR_01_Reference_to_Material[RT]Create_AR4[ERT]
  handler-ejb action=update actionname=Update_AR4 condition=[RTV]Create_AR4[ERTV] != null [AND] [RT]Create_AR4[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR4[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_FI_AR_AfterCreate[RT]Create_AR4[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_AR4 condition=[RTV]Create_AR4[ERTV] != null [AND] [RT]Create_AR4[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_AR4[ERT].getString("txType")$*$txNo#string#System#[RT]Create_AR4[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR4
  handler-ejb action=update actionname=Update_STM_AR4_TxNo condition=[RTV]Create_AR4[ERTV] != null [AND] [RT]Create_AR4[ERT].getProperty("txNo") != null facade=SettlementFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_36_08_02_Update_STM_ARNewInvoice_TxNo[RT]returnactionmain[ERT]
```

- mapping [F_36_08_01_Create_NewAR4_From_STM](../../mappings/F_36_08_01_Create_NewAR4_From_STM.md) - จาก `-` → `Ar`
- mapping [GEN_PC_P_AR_01_Reference_to_Material](../../mappings/GEN_PC_P_AR_01_Reference_to_Material.md) - จาก `-` → `Ar`
- mapping [GEN_FI_AR_AfterCreate](../../mappings/GEN_FI_AR_AfterCreate.md) - จาก `-` → `Ar`
- mapping [F_36_08_02_Update_STM_ARNewInvoice_TxNo](../../mappings/F_36_08_02_Update_STM_ARNewInvoice_TxNo.md) - จาก `-` → `Settlement`

### FT_36_04_02_CreateClearingAR_STM

```
action-handler-ejbs name=FT_36_04_02_CreateClearingAR_STM
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_36_04_02_Create_ClearingAR_STM","ClearingFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select * from ( (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat, b.unpaid_amount, b.pay_amount from settlementsettlement a left join settlementsettlementaritem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AR%") + ") union (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat, b.unpaid_amount, b.pay_amount from settlementsettlement a left join settlementsettlementapitem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AR%") + ") ) as stm where pay_amount>0 order by flow_refdocno, flow_refdetailorderno ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_CAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_36_01_01_Update_Clearing_AfterCreate","ClearingFacade",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_CAR"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_CAR_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_FI_009_Clearing_AR")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_CAR"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeState_CAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_36_04_04_Create_ClearingAR5_STM","ClearingFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select * from ( (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat from settlementsettlement a left join settlementsettlementarcreditnoteitem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AR%") + ") union (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat from settlementsettlement a left join settlementsettlementapcreditnoteitem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AR%") + ") ) as stm where netamount_after_vat>0 order by flow_refdocno, flow_refdetailorderno ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=create parameter-list=model_4 orderno=5 returnkey=Create_CAR5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR5"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_36_01_01_Update_Clearing_AfterCreate","ClearingFacade",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR5"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_CAR5"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_CAR5_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR5"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR5"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_FI_009_Clearing_AR")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_CAR5"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=ChangeState_CAR5
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_CAR condition=red.util.script.REDScriptCalculate.getQueryData($F, "select * from ( (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat, b.unpaid_amount, b.pay_amount from settlementsettlement a left join settlementsettlementaritem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AR%") + ") union (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat, b.unpaid_amount, b.pay_amount from settlementsettlement a left join settlementsettlementapitem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AR%") + ") ) as stm where pay_amount>0 order by flow_refdocno, flow_refdetailorderno ", "").size()>0 facade=ClearingFacade parameter=model#model#setpredefinemodel#F_36_04_02_Create_ClearingAR_STM[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_CAR_AfterCreate condition=[RTV]Create_CAR[ERTV] != null [AND] [RT]Create_CAR[ERT].getProperty("txNo") != null facade=ClearingFacade parameter=oldTxNo#String#System#[RT]Create_CAR[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_36_01_01_Update_Clearing_AfterCreate[RT]Create_CAR[ERT]
  handler-ejb action=createDIPI actionname=ChangeState_CAR condition=[RTV]Create_CAR[ERTV] != null [AND] [RT]Create_CAR[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_CAR[ERT].getString("txType")$*$txNo#string#System#[RT]Create_CAR[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_009_Clearing_AR
  handler-ejb action=create actionname=Create_CAR5 condition=red.util.script.REDScriptCalculate.getQueryData($F, "select * from ( (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat from settlementsettlement a left join settlementsettlementarcreditnoteitem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AR%") + ") union (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat from settlementsettlement a left join settlementsettlementapcreditnoteitem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AR%") + ") ) as stm where netamount_after_vat>0 order by flow_refdocno, flow_refdetailorderno ", "").size()>0 facade=ClearingFacade parameter=model#model#setpredefinemodel#F_36_04_04_Create_ClearingAR5_STM[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_CAR5_AfterCreate condition=[RTV]Create_CAR5[ERTV] != null [AND] [RT]Create_CAR5[ERT].getProperty("txNo") != null facade=ClearingFacade parameter=oldTxNo#String#System#[RT]Create_CAR5[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_36_01_01_Update_Clearing_AfterCreate[RT]Create_CAR5[ERT]
  handler-ejb action=createDIPI actionname=ChangeState_CAR5 condition=[RTV]Create_CAR5[ERTV] != null [AND] [RT]Create_CAR5[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_CAR5[ERT].getString("txType")$*$txNo#string#System#[RT]Create_CAR5[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_009_Clearing_AR
```

- mapping [F_36_04_02_Create_ClearingAR_STM](../../mappings/F_36_04_02_Create_ClearingAR_STM.md) - จาก `-` → `Clearing`
- mapping [F_36_01_01_Update_Clearing_AfterCreate](../../mappings/F_36_01_01_Update_Clearing_AfterCreate.md) - จาก `-` → `Clearing`
- mapping [F_36_04_04_Create_ClearingAR5_STM](../../mappings/F_36_04_04_Create_ClearingAR5_STM.md) - จาก `-` → `Clearing`

### FT_36_04_01_CreateClearingAP_STM

```
action-handler-ejbs name=FT_36_04_01_CreateClearingAP_STM
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_36_04_01_Create_ClearingAP_STM","ClearingFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select * from ( (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat, b.unpaid_amount, b.pay_amount from settlementsettlement a left join settlementsettlementaritem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AP%") + ") union (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat, b.unpaid_amount, b.pay_amount from settlementsettlement a left join settlementsettlementapitem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AP%") + ") ) as stm where pay_amount>0 order by flow_refdocno, flow_refdetailorderno ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_CAP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_36_01_01_Update_Clearing_AfterCreate","ClearingFacade",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_CAP"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_CAP_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_FI_009_Clearing_AP")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_CAP"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeState_CAP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_36_04_02_Create_ClearingAP5_STM","ClearingFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select * from ( (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat from settlementsettlement a left join settlementsettlementarcreditnoteitem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AP%") + ") union (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat from settlementsettlement a left join settlementsettlementapcreditnoteitem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AP%") + ") ) as stm where netamount_after_vat>0 order by flow_refdocno, flow_refdetailorderno ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=create parameter-list=model_4 orderno=5 returnkey=Create_CAP5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP5"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_36_01_01_Update_Clearing_AfterCreate","ClearingFacade",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP5"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_CAP5"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_CAP5_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP5"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP5"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_FI_009_Clearing_AP")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_CAP5"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=ChangeState_CAP5
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_CAP condition=red.util.script.REDScriptCalculate.getQueryData($F, "select * from ( (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat, b.unpaid_amount, b.pay_amount from settlementsettlement a left join settlementsettlementaritem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AP%") + ") union (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat, b.unpaid_amount, b.pay_amount from settlementsettlement a left join settlementsettlementapitem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AP%") + ") ) as stm where pay_amount>0 order by flow_refdocno, flow_refdetailorderno ", "").size()>0 facade=ClearingFacade parameter=model#model#setpredefinemodel#F_36_04_01_Create_ClearingAP_STM[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_CAP_AfterCreate condition=[RTV]Create_CAP[ERTV] != null [AND] [RT]Create_CAP[ERT].getProperty("txNo") != null facade=ClearingFacade parameter=oldTxNo#String#System#[RT]Create_CAP[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_36_01_01_Update_Clearing_AfterCreate[RT]Create_CAP[ERT]
  handler-ejb action=createDIPI actionname=ChangeState_CAP condition=[RTV]Create_CAP[ERTV] != null [AND] [RT]Create_CAP[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_CAP[ERT].getString("txType")$*$txNo#string#System#[RT]Create_CAP[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_009_Clearing_AP
  handler-ejb action=create actionname=Create_CAP5 condition=red.util.script.REDScriptCalculate.getQueryData($F, "select * from ( (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat from settlementsettlement a left join settlementsettlementarcreditnoteitem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AP%") + ") union (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat from settlementsettlement a left join settlementsettlementapcreditnoteitem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AP%") + ") ) as stm where netamount_after_vat>0 order by flow_refdocno, flow_refdetailorderno ", "").size()>0 facade=ClearingFacade parameter=model#model#setpredefinemodel#F_36_04_02_Create_ClearingAP5_STM[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_CAP5_AfterCreate condition=[RTV]Create_CAP5[ERTV] != null [AND] [RT]Create_CAP5[ERT].getProperty("txNo") != null facade=ClearingFacade parameter=oldTxNo#String#System#[RT]Create_CAP5[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_36_01_01_Update_Clearing_AfterCreate[RT]Create_CAP5[ERT]
  handler-ejb action=createDIPI actionname=ChangeState_CAP5 condition=[RTV]Create_CAP5[ERTV] != null [AND] [RT]Create_CAP5[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_CAP5[ERT].getString("txType")$*$txNo#string#System#[RT]Create_CAP5[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_009_Clearing_AP
```

- mapping [F_36_04_01_Create_ClearingAP_STM](../../mappings/F_36_04_01_Create_ClearingAP_STM.md) - จาก `-` → `Clearing`
- mapping [F_36_01_01_Update_Clearing_AfterCreate](../../mappings/F_36_01_01_Update_Clearing_AfterCreate.md) - จาก `-` → `Clearing`
- mapping F_36_04_02_Create_ClearingAP5_STM — ไม่พบไฟล์

### FT_32_03_03_Create_RV_from_STM

```
action-handler-ejbs name=FT_32_03_03_Create_RV_from_STM
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_03_03_Create_RV_from_STM","RvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReceiveItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("success1")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_006_RV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_RV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=ChangeStateFlowRV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Create_ARM_BY_RV","ArmediumFacade",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_RV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArmediumFacade action=create parameter-list=model_3 orderno=4 returnkey=Create_ARM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("ArmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_014_Armedium")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_ARM"} != null && $F.{"ArmediumFacade", $RETURN_EXEC.{"Create_ARM"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateFlowARM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_12_Create_STX_From_STM","SalestaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("ARItem").groupBy("flow_refdoctype"), "flow_refdoctype:code:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"AR7\")").size()>0 || ::RED:DATAFROM::.getProperty("ARInvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=create parameter-list=model_5 orderno=6 returnkey=Create_STX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"docList_6",LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_6",new String("successT")}
      process ⇒ $P..{"bpName_6",new String("GEN_FI_008_Sales_TaxInvoice")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_6|docList_6|state_6|bpName_6 orderno=7 returnkey=ChangeStateFlowSTX
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_RV condition=[RT]returnactionmain[ERT].getProperty("ReceiveItem").size()>0 facade=RvFacade parameter=model#model#setpredefinemodel#F_32_03_03_Create_RV_from_STM[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateFlowRV condition=[RTV]Create_RV[ERTV] != null [AND] [RT]Create_RV[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_RV[ERT].getString("txType")$*$txNo#string#System#[RT]Create_RV[ERT].getString("txNo")$*$state#string#Const#success1$*$bpName#string#Const#GEN_FI_006_RV
  handler-ejb action=create actionname=Create_ARM condition=[RTV]Create_RV[ERTV] != null [AND] [RT]Create_RV[ERT].getProperty("txNo") != null [AND] [RT]Create_RV[ERT].getProperty("PaymentItem").size()>0 facade=ArmediumFacade parameter=model#model#setpredefinemodel#GEN_FI_Create_ARM_BY_RV[RT]Create_RV[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateFlowARM condition=[RTV]Create_ARM[ERTV] != null [AND] [RT]Create_ARM[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("ArmediumFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_014_Armedium
  handler-ejb action=create actionname=Create_STX condition=LIST([RT]returnactionmain[ERT].getProperty("ARItem").groupBy("flow_refdoctype"), "flow_refdoctype:code:key","$ITEM.getProperty(\"flow_refdoctype\").equals(\"AR7\")").size()>0 [OR] [RT]returnactionmain[ERT].getProperty("ARInvoiceItem").size()>0 facade=SalestaxinvoiceFacade parameter=model#model#setpredefinemodel#F_32_02_12_Create_STX_From_STM[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateFlowSTX condition=[RT]returnactionmain[ERT].getProperty("ARItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#successT$*$bpName#string#Const#GEN_FI_008_Sales_TaxInvoice
```

- mapping [F_32_03_03_Create_RV_from_STM](../../mappings/F_32_03_03_Create_RV_from_STM.md) - จาก `-` → `Rv`
- mapping [GEN_FI_Create_ARM_BY_RV](../../mappings/GEN_FI_Create_ARM_BY_RV.md) - จาก `-` → `Armedium`
- mapping [F_32_02_12_Create_STX_From_STM](../../mappings/F_32_02_12_Create_STX_From_STM.md) - จาก `-` → `Salestaxinvoice`

### FT_31_03_01_Create_PV_From_STM

```
action-handler-ejbs name=FT_31_03_01_Create_PV_From_STM
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_31_03_01_Create_PV_from_STM","PvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_PV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("success1")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_002_PV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_PV"} != null && $F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=ChangeStateFlowPV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Create_APM_BY_PV","ApmediumFacade",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_PV"} != null && $F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApmediumFacade action=create parameter-list=model_3 orderno=4 returnkey=Create_APM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("ApmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_013_Apmedium")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_APM"} != null && $F.{"ApmediumFacade", $RETURN_EXEC.{"Create_APM"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=ChangeState_APM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new","ChequebookFacade",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ChequebookFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_ChequeBook1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST(QUERYDATA("select a.code from chequebookchequebook a,chequebookchequebookchequeitem b where a.id=b.chequebookid and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by a.code",""), "code:code:key","true")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CHQ_Update_ChequeBook_is_complete_Form_Pv","ChequebookFacade",LIST(QUERYDATA("select a.code from chequebookchequebook a,chequebookchequebookchequeitem b where a.id=b.chequebookid and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by a.code",""), "code:code:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ChequebookFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=Update_ChequeBook2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("F_31_04_01_Create_Taxtx_from_STM","TaxtxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PVWitholdingtaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TaxtxFacade action=create parameter-list=model_7 orderno=8 returnkey=CreateWHT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_8",$CURRENTUSERID}
      process ⇒ $P..{"docList_8",LIST($F.getModels("TaxtxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_8",new String("new")}
      process ⇒ $P..{"bpName_8",new String("GEN_FI_015_Taxtx")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PVWitholdingtaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_8|docList_8|state_8|bpName_8 orderno=9 returnkey=ChangeStateFlowWHT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_08_Create_PTX_From_STM","PurchasetaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APInvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=create parameter-list=model_9 orderno=10 returnkey=Create_PTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_10",$CURRENTUSERID}
      process ⇒ $P..{"docList_10",LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_10",new String("successT")}
      process ⇒ $P..{"bpName_10",new String("GEN_FI_004_Purchase_TaxInvoice")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PVWitholdingtaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_10|docList_10|state_10|bpName_10 orderno=11 returnkey=ChangeState_PTX
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_PV condition=[RT]returnactionmain[ERT].getProperty("PaymentItem").size()>0 facade=PvFacade parameter=model#model#setpredefinemodel#F_31_03_01_Create_PV_from_STM[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateFlowPV condition=[RTV]Create_PV[ERTV] != null [AND] [RT]Create_PV[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_PV[ERT].getString("txType")$*$txNo#string#System#[RT]Create_PV[ERT].getString("txNo")$*$state#string#Const#success1$*$bpName#string#Const#GEN_FI_002_PV
  handler-ejb action=create actionname=Create_APM condition=[RTV]Create_PV[ERTV] != null [AND] [RT]Create_PV[ERT].getProperty("txNo") != null [AND] [RT]Create_PV[ERT].getProperty("PaymentItem").size()>0 facade=ApmediumFacade parameter=model#model#setpredefinemodel#GEN_FI_Create_APM_BY_PV[RT]Create_PV[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeState_APM condition=[RTV]Create_APM[ERTV] != null [AND] [RT]Create_APM[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("ApmediumFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_013_Apmedium
  handler-ejb action=update actionname=Update_ChequeBook1 condition=LIST([RT]returnactionmain[ERT].getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")").size()>0 facade=ChequebookFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")")$*$model#model#setpredefinemodel#GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_ChequeBook2 condition=LIST([RT]returnactionmain[ERT].getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")").size()>0 facade=ChequebookFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select a.code from chequebookchequebook a,chequebookchequebookchequeitem b where a.id=b.chequebookid and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo"))+" group by a.code",""), "code:code:key","true")$*$model#model#setpredefinemodel#GEN_FI_P_CHQ_Update_ChequeBook_is_complete_Form_Pv[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=CreateWHT condition=[RT]returnactionmain[ERT].getProperty("PVWitholdingtaxItem").size()>0 facade=TaxtxFacade parameter=model#model#setpredefinemodel#F_31_04_01_Create_Taxtx_from_STM[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateFlowWHT condition=[RT]returnactionmain[ERT].getProperty("PVWitholdingtaxItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("TaxtxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_015_Taxtx
  handler-ejb action=create actionname=Create_PTX condition=[RT]returnactionmain[ERT].getProperty("APInvoiceItem").size()>0 facade=PurchasetaxinvoiceFacade parameter=model#model#setpredefinemodel#F_31_02_08_Create_PTX_From_STM[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeState_PTX condition=[RT]returnactionmain[ERT].getProperty("PVWitholdingtaxItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#successT$*$bpName#string#Const#GEN_FI_004_Purchase_TaxInvoice
```

- mapping [F_31_03_01_Create_PV_from_STM](../../mappings/F_31_03_01_Create_PV_from_STM.md) - จาก `-` → `Pv`
- mapping [GEN_FI_Create_APM_BY_PV](../../mappings/GEN_FI_Create_APM_BY_PV.md) - จาก `-` → `Apmedium`
- mapping [GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new](../../mappings/GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new.md) - จาก `-` → `Chequebook`
- mapping [GEN_FI_P_CHQ_Update_ChequeBook_is_complete_Form_Pv](../../mappings/GEN_FI_P_CHQ_Update_ChequeBook_is_complete_Form_Pv.md) - จาก `-` → `Chequebook`
- mapping [F_31_04_01_Create_Taxtx_from_STM](../../mappings/F_31_04_01_Create_Taxtx_from_STM.md) - จาก `-` → `Taxtx`
- mapping [F_31_02_08_Create_PTX_From_STM](../../mappings/F_31_02_08_Create_PTX_From_STM.md) - จาก `-` → `Purchasetaxinvoice`

### FT_48_05_GltxProcedurePost_Undo

```
action-handler-ejbs name=FT_48_05_GltxProcedurePost_Undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST( ::RED:DATAFROM:: , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("success_revert")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=cancelGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_05_01_LoadGltx","GltxFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where txno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=LoadGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_05_02_Create_Gltx_Reverse","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && ($VG.getString("GL_REVERSE_MODE")==null || $VG.getString("GL_REVERSE_MODE").equals("REVERSE"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeStateUnpostReverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_5",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("status").equals("wait1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_5 orderno=6 returnkey=PostReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels_AdjustGL",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("status").equals("wait1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostReverseGltxAdjustGL
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_7",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("status").equals("wait1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=ChangeStatePostReverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("F_48_05_03_Create_Gltx_Negative","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $VG.getString("GL_REVERSE_MODE").equals("NEGATIVE")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_8 orderno=9 returnkey=CreateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_9",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_9",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFConatrollerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=ChangeStateUnpostNegative
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_10",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("status").equals("wait1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_10 orderno=11 returnkey=PostNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_11",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels_AdjustGL",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("status").equals("wait1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_11 orderno=12 returnkey=PostNegativeGltxAdjustGL
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_12",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_12",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_12",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("status").equals("wait1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_12|refList_12|state_12 orderno=13 returnkey=ChangeStatePostReverseNegative
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=cancelGltx facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( [RT]returnactionmain[ERT]  , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=update actionname=LoadGltx condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where txno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")), "").size()>0 facade=GltxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_48_05_01_LoadGltx[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=CreateReverseGltx condition=[RTV]LoadGltx[ERTV] != null [AND] ($VG.getString("GL_REVERSE_MODE")==null [OR] $VG.getString("GL_REVERSE_MODE").equals("REVERSE")) facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_05_02_Create_Gltx_Reverse[RT]LoadGltx[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateUnpostReverse condition=[RTV]CreateReverseGltx[ERTV] != null [AND] [RT]CreateReverseGltx[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]CreateReverseGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#wait1
  handler-ejb action=repost_None2Begin actionname=PostReverseGltx condition=[RTV]CreateReverseGltx[ERTV] != null [AND] [RT]CreateReverseGltx[ERT].getProperty("txNo") != null [AND] [RT]CreateReverseGltx[ERT].getString("status").equals("wait1") facade=PostgltxFacade parameter=pendmodels#undefined#Model#GltxModel2PostgltxMovementModels[RT]CreateReverseGltx[ERT]
  handler-ejb action=repost_None2Begin actionname=PostReverseGltxAdjustGL condition=[RTV]CreateReverseGltx[ERTV] != null [AND] [RT]CreateReverseGltx[ERT].getProperty("txNo") != null [AND] [RT]CreateReverseGltx[ERT].getString("status").equals("wait1") facade=PostgltxFacade parameter=pendmodels#undefined#Model#GltxModel2PostgltxMovementModels_AdjustGL[RT]CreateReverseGltx[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStatePostReverse condition=[RTV]CreateReverseGltx[ERTV] != null [AND] [RT]CreateReverseGltx[ERT].getProperty("txNo") != null [AND] [RT]CreateReverseGltx[ERT].getString("status").equals("wait1") facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]CreateReverseGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success
  handler-ejb action=create actionname=CreateNegativeGltx condition=[RTV]LoadGltx[ERTV] != null [AND] $VG.getString("GL_REVERSE_MODE").equals("NEGATIVE") facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_05_03_Create_Gltx_Negative[RT]LoadGltx[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStateUnpostNegative condition=[RTV]CreateNegativeGltx[ERTV] != null [AND] [RT]CreateNegativeGltx[ERT].getProperty("txNo") != null facade=WFConatrollerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]CreateNegativeGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#wait1
  handler-ejb action=repost_None2Begin actionname=PostNegativeGltx condition=[RTV]CreateNegativeGltx[ERTV] != null [AND] [RT]CreateNegativeGltx[ERT].getProperty("txNo") != null [AND] [RT]CreateNegativeGltx[ERT].getString("status").equals("wait1") facade=PostgltxFacade parameter=pendmodels#undefined#Model#GltxModel2PostgltxMovementModels[RT]CreateNegativeGltx[ERT]
  handler-ejb action=repost_None2Begin actionname=PostNegativeGltxAdjustGL condition=[RTV]CreateNegativeGltx[ERTV] != null [AND] [RT]CreateNegativeGltx[ERT].getProperty("txNo") != null [AND] [RT]CreateNegativeGltx[ERT].getString("status").equals("wait1") facade=PostgltxFacade parameter=pendmodels#undefined#Model#GltxModel2PostgltxMovementModels_AdjustGL[RT]CreateNegativeGltx[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeStatePostReverseNegative condition=[RTV]CreateNegativeGltx[ERTV] != null [AND] [RT]CreateNegativeGltx[ERT].getProperty("txNo") != null [AND] [RT]CreateNegativeGltx[ERT].getString("status").equals("wait1") facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]CreateNegativeGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success
```

- mapping [F_48_05_01_LoadGltx](../../mappings/F_48_05_01_LoadGltx.md) - จาก `-` → `Gltx`
- mapping [F_48_05_02_Create_Gltx_Reverse](../../mappings/F_48_05_02_Create_Gltx_Reverse.md) - จาก `-` → `Gltx`
- mapping [F_48_05_03_Create_Gltx_Negative](../../mappings/F_48_05_03_Create_Gltx_Negative.md) - จาก `-` → `Gltx`

### FT_48_04_GltxProcedurePost

```
action-handler-ejbs name=FT_48_04_GltxProcedurePost
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_07_Update_Gltx_AdjustGL_DR","GltxFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.flow_refdocno, a.status, a.txno, sum(b.dramount) as dr, sum(b.cramount) as cr from gltxgltx a left join gltxgltxglaccountitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having round(dr-cr,5)<0 ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_Diff_DR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_07_Update_Gltx_AdjustGL_CR","GltxFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.flow_refdocno, a.status, a.txno, sum(b.dramount) as dr, sum(b.cramount) as cr from gltxgltx a left join gltxgltxglaccountitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having round(dr-cr,5)>0 ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Diff_CR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_3",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_3 orderno=4 returnkey=PostGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_4",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels_AdjustGL",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_4 orderno=5 returnkey=PostGltxAdjustGL
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_Diff_DR condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.flow_refdocno, a.status, a.txno, sum(b.dramount) as dr, sum(b.cramount) as cr from gltxgltx a left join gltxgltxglaccountitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having round(dr-cr,5)<0 ", "").size()>0 facade=GltxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_48_07_Update_Gltx_AdjustGL_DR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_Diff_CR condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.flow_refdocno, a.status, a.txno, sum(b.dramount) as dr, sum(b.cramount) as cr from gltxgltx a left join gltxgltxglaccountitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having round(dr-cr,5)>0 ", "").size()>0 facade=GltxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_48_07_Update_Gltx_AdjustGL_CR[RT]returnactionmain[ERT]
  handler-ejb action=repost_None2Begin actionname=PostGltx facade=PostgltxFacade parameter=pendmodels#undefined#Model#GltxModel2PostgltxMovementModels[RT]returnactionmain[ERT]
  handler-ejb action=repost_None2Begin actionname=PostGltxAdjustGL facade=PostgltxFacade parameter=pendmodels#undefined#Model#GltxModel2PostgltxMovementModels_AdjustGL[RT]returnactionmain[ERT]
```

- mapping [F_48_07_Update_Gltx_AdjustGL_DR](../../mappings/F_48_07_Update_Gltx_AdjustGL_DR.md) - จาก `-` → `Gltx`
- mapping [F_48_07_Update_Gltx_AdjustGL_CR](../../mappings/F_48_07_Update_Gltx_AdjustGL_CR.md) - จาก `-` → `Gltx`

### FT_41_04_01_SubledgerProcedurePost_ARU_APU

```
action-handler-ejbs name=FT_41_04_01_SubledgerProcedurePost_ARU_APU
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARU_GL","ArsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_ARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=ChangeState_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPU_GL","ApsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_3 orderno=4 returnkey=Create_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_APU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeState_APU
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_ARU facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_01_CreateARU_GL[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeState_ARU condition=[RTV]Create_ARU[ERTV] != null [AND] [RT]Create_ARU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_ARU[ERT].getString("txType")$*$txNo#string#System#[RT]Create_ARU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=create actionname=Create_APU facade=ApsubledgerupdateFacade parameter=model#model#setpredefinemodel#F_41_04_02_CreateAPU_GL[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeState_APU condition=[RTV]Create_APU[ERTV] != null [AND] [RT]Create_APU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_APU[ERT].getString("txType")$*$txNo#string#System#[RT]Create_APU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_012_APUpdate
```

- mapping [F_41_04_01_CreateARU_GL](../../mappings/F_41_04_01_CreateARU_GL.md) - จาก `-` → `Arsubledgerupdate`
- mapping [F_41_04_02_CreateAPU_GL](../../mappings/F_41_04_02_CreateAPU_GL.md) - จาก `-` → `Apsubledgerupdate`

## มุมมองเอกสารใน BP (bpbdview)

`Test_Settlement.xml`

```
bpbd-view
  businessprocess name=Test_Settlement
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Test_Settlement.xml`
- accept: roles `Super_SUPER_FLOW` → flow 300007,1,2,7,5,6

