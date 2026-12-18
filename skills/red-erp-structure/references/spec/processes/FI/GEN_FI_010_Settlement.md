# BP GEN_FI_010_Settlement

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_010_Settlement.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_010_Settlement [General]
  [1] สร้างใบปิดรายการหนี้ | act=newFrom | src=STM([INITIAL]),AP(active)@GEN_FI_001_AP,AP(active1)@GEN_FI_001_AP,AP(active2)@GEN_FI_001_AP,AR(active)@GEN_FI_005_AR,AR(active1)@GEN_FI_005_AR,AR(active2)@GEN_FI_005_AR | scr=STM/create | ejb=SettlementFacade.create
  [2] ยืนยันใบปิดรายการหนี้ | act=confirm | src=STM(new) | scr=/ | ejb=SettlementFacade.getWFDIReferenceList,ApproveFacade.create
  [4] แก้ไขใบปิดรายการหนี้ | act=update | src=STM(wait) | scr=STM/create | ejb=SettlementFacade.update
  [6] อนุมัติใบปิดรายการหนี้ | act=approve | src=STM(approvestate) | scr=/ | ejb=SettlementFacade.getWFDIReferenceList
  [7] รอปรับปรุงหนี้ | act=waitstate | src=STM(success) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### Undo_Consigment_Settlement

```
action-handler-ejbs name=Undo_Consigment_Settlement
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::, "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=changeSettlement_Cancel
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select b.stx_txno as flow_refdocno from consigmentlog a,consigmentlog_detail b where a.id=b.consigmentlog_id and a.settlement_txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+") group by b.stx_txno",""),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("Update_STX_By_Consigment_Undo","SalestaxinvoiceFacade",LIST(QUERYDATA("select b.stx_txno as flow_refdocno from consigmentlog a,consigmentlog_detail b where a.id=b.consigmentlog_id and a.settlement_txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+") group by b.stx_txno",""),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ QUERYDATA("select b.stx_txno from consigmentlog a,consigmentlog_detail b where a.id=b.consigmentlog_id and a.settlement_txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+") group by b.stx_txno","").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update_stx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(QUERYDATA("select b.ob_txno as flow_refdocno from consigmentlog a,consigmentlog_detail b where a.id=b.consigmentlog_id and a.settlement_txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+") group by b.ob_txno",""),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("Update_OB_By_Consigment_Undo","OutbounddeliveryFacade",LIST(QUERYDATA("select b.ob_txno as flow_refdocno from consigmentlog a,consigmentlog_detail b where a.id=b.consigmentlog_id and a.settlement_txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+") group by b.ob_txno",""),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ QUERYDATA("select b.ob_txno from consigmentlog a,consigmentlog_detail b where a.id=b.consigmentlog_id and a.settlement_txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+") group by b.ob_txno","").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_ob
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST(QUERYDATA("select b.ob_txno as txno ,"+red.kernel.dao.SQLTools.SQLString("OB")+" as txtype from consigmentlog a,consigmentlog_detail b where a.id=b.consigmentlog_id and a.settlement_txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+") group by b.ob_txno",""), "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("active1")}
    and-condition
      condition ⇒ QUERYDATA("select b.ob_txno as txno from consigmentlog a,consigmentlog_detail b where a.id=b.consigmentlog_id and a.settlement_txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+") group by b.ob_txno","").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=changeStateOB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_5",LIST(QUERYDATA("select a.txno as txno ,a.txtype as txtype from arar a where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+") group by a.txno",""), "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("cancel")}
    and-condition
      condition ⇒ QUERYDATA("select a.txno as txno ,a.txtype as txtype from arar a where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+") group by a.txno","").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=changeStateAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("updateStatusConsigmentlogBySTM","SettlementFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SettlementFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=update_status_consigmentlog
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=changeSettlement_Cancel facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST([RT]returnactionmain[ERT], "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=update actionname=update_stx condition=QUERYDATA("select b.stx_txno from consigmentlog a,consigmentlog_detail b where a.id=b.consigmentlog_id and a.settlement_txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+")  group by b.stx_txno","").size()>0 facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.stx_txno  as flow_refdocno from consigmentlog a,consigmentlog_detail b where a.id=b.consigmentlog_id and a.settlement_txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+") group by b.stx_txno",""),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#Update_STX_By_Consigment_Undo[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_ob condition=QUERYDATA("select b.ob_txno from consigmentlog a,consigmentlog_detail b where a.id=b.consigmentlog_id and a.settlement_txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+")  group by b.ob_txno","").size()>0 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select b.ob_txno  as flow_refdocno from consigmentlog a,consigmentlog_detail b where a.id=b.consigmentlog_id and a.settlement_txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+") group by b.ob_txno",""),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#Update_OB_By_Consigment_Undo[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeStateOB condition=QUERYDATA("select b.ob_txno as txno  from consigmentlog a,consigmentlog_detail b where a.id=b.consigmentlog_id and a.settlement_txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+")  group by b.ob_txno","").size()>0 facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST(QUERYDATA("select b.ob_txno as txno ,"+red.kernel.dao.SQLTools.SQLString("OB")+" as txtype from consigmentlog a,consigmentlog_detail b where a.id=b.consigmentlog_id and a.settlement_txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+")  group by b.ob_txno",""), "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active1
  handler-ejb action=changeStateWFDIList actionname=changeStateAR condition=QUERYDATA("select a.txno as txno ,a.txtype as txtype from arar a where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+")  group by a.txno","").size()>0 facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST(QUERYDATA("select a.txno as txno ,a.txtype as txtype from arar a where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" and a.status not in ("+red.kernel.dao.SQLTools.SQLString("success")+")  group by a.txno",""), "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=update actionname=update_status_consigmentlog facade=SettlementFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#updateStatusConsigmentlogBySTM[RT]returnactionmain[ERT]
```

- mapping [Update_STX_By_Consigment_Undo](../../mappings/Update_STX_By_Consigment_Undo.md) - จาก `-` → `Salestaxinvoice`
- mapping [Update_OB_By_Consigment_Undo](../../mappings/Update_OB_By_Consigment_Undo.md) - จาก `-` → `Outbounddelivery`
- mapping [updateStatusConsigmentlogBySTM](../../mappings/updateStatusConsigmentlogBySTM.md) - จาก `-` → `Settlement`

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

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_010_Settlement.xml`

```
bpbd-view
  businessprocess name=GEN_FI_010_Settlement
```

## ตัวกรอง worklist

`GEN_FI_010_Settlement.xml`

```
workflow-filter
  business-process name=GEN_FI_010_Settlement
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=STM data-type=red.inf.settlement.settlement.SettlementModel flow-destination=4,6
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
              attribute data-from=ap_netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
      flow flow-id=6
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_010_Settlement.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_FI_010_Settlement_A1` → flow 1,300003,300005,300008,300009
- accept: roles `GEN_FI_010_Settlement_A2` → flow 2,300003,300005,300008,300009
- accept: roles `GEN_FI_010_Settlement_A4` → flow 4,300003,300005,300008,300009
- accept: roles `GEN_FI_010_Settlement_A6` → flow 6,300003,300005,300008,300009
- accept: roles `GEN_FI_010_Settlement_A7` → flow 300003,300005,300008,300009,7
- accept: roles `Super_SUPER_FLOW` → flow 1,4,6,7

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_010_Settlement.xml`
- accept: roles `GEN_FI_010_Settlement_A2_U` → flow 300003,300005,300008,300009,2
- accept: roles `Super_SUPER_FLOW` → flow 300003,300005,300008,300009,2

