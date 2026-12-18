# BP API_SD_003_OUB_Deposit_dealer_NEW

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_SD_003_OUB_Deposit_dealer_NEW.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== API_SD_003_OUB_Deposit_dealer_NEW [BTNC]
  [1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=OutbounddeliveryFacade.create
  [2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=OB(new),OB(new),OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,PluginControllerFacade.Update_RefOrderKey_Serialnumber
  [10] รออนุมัติ | act=confirm | src=OB(new2) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=OB(new1) | scr=/ | ejb=WFControllerFacade.waitstate
  [5] รออนุมัติ | act=confirm | src=OB(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [7] รอยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
  [8] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [9] ยืนยันใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### DC_01_02_02_Create_AR3_02

```
action-handler-ejbs name=DC_01_02_02_Create_AR3_02
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("parent_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_03_01_Load_OB_From_API_OUB","OutbounddeliveryFacade",::RED:DATAFROM::.getString("parent_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_02_02_Create_AR3_From_OB","ArFacade",$F.{"OutbounddeliveryFacade", $RETURN_EXEC.{"Update_OB"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ( QUERYDATA("select movementTypeCode from outbounddeliveryoutbounddelivery where movementtypecode in ("+red.kernel.dao.SQLTools.SQLString("OB-03")+","+red.kernel.dao.SQLTools.SQLString("OB-04")+","+red.kernel.dao.SQLTools.SQLString("OB-09")+","+red.kernel.dao.SQLTools.SQLString("OB-17")+","+red.kernel.dao.SQLTools.SQLString("OB-01")+","+red.kernel.dao.SQLTools.SQLString("OB-14")+","+red.kernel.dao.SQLTools.SQLString("OB-13")+") and txno ="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("parent_refdocno")),"").size()>0 ) || ( ::RED:DATAFROM::.getProperty("flow_refdocno").equals("") && (::RED:DATAFROM::.getProperty("movementTypeCode").equals("OB-03") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("OB-09") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("OB-04") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("OB-17") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("OB-01") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("OB-14") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("OB-13") ) )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_AR3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("Update_DC_From_AR","DoccontrolFacade",::RED:DATAFROM::.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DoccontrolFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_dc_ar_txno
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_08_Update_AR_Reference_to_Material","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Update_AR3_MaterialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AR_03_detailordernoMaterial_to_Reference","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_referenceItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_10_FindSTX_deposit_forSOGoldReceive","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null && ( QUERYDATA("select b.txno from outbounddeliveryoutbounddelivery a INNER JOIN saleordersaleorder b on a.flow_refdocno=b.txno where b.collection_type="+red.kernel.dao.SQLTools.SQLString("deposit")+" and a.txno ="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("parent_refdocno")),"").size()>0 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=find_stx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_10_FindAR1_Prepaid_forSOGoldReceive","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null && ( QUERYDATA("select b.txno from outbounddeliveryoutbounddelivery a INNER JOIN saleordersaleorder b on a.flow_refdocno=b.txno where b.collection_type="+red.kernel.dao.SQLTools.SQLString("cash")+" and a.txno ="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("parent_refdocno")),"").size()>0 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=find_ar1_prepaid
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat_AR","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=adjustVat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_9",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_11_SumValue_AR","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null && ( QUERYDATA("select b.txno from outbounddeliveryoutbounddelivery a INNER JOIN saleordersaleorder b on a.flow_refdocno=b.txno where b.collection_type="+red.kernel.dao.SQLTools.SQLString("deposit")+" and a.txno ="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("parent_refdocno")),"").size()>0 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_9|model_9 orderno=10 returnkey=sumHeader
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_10",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_10",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_12_DelPayment_Deposit","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null && ( QUERYDATA("select b.txno from outbounddeliveryoutbounddelivery a INNER JOIN saleordersaleorder b on a.flow_refdocno=b.txno where (b.collection_type="+red.kernel.dao.SQLTools.SQLString("deposit")+" or (b.collection_type="+red.kernel.dao.SQLTools.SQLString("cash")+" and a.REFDOCNO like "+ red.kernel.dao.SQLTools.SQLString("LD:M%") +") ) and a.txno ="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("parent_refdocno")),"").size()>0 )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_10|model_10 orderno=11 returnkey=delete_payment_deposit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_11",$CURRENTUSERID}
      process ⇒ $P..{"txType_11",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_11",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_11",new String("new")}
      process ⇒ $P..{"bpName_11",new String("GEN_FI_005_AR3")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_11|txType_11|txNo_11|state_11|bpName_11 orderno=12 returnkey=ChangeStateNewPI_AR3
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_OB facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("parent_refdocno")$*$model#model#setpredefinemodel#BTNC_01_03_01_Load_OB_From_API_OUB[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_AR3 condition=( QUERYDATA("select movementTypeCode from outbounddeliveryoutbounddelivery where movementtypecode in ("+red.kernel.dao.SQLTools.SQLString("OB-03")+","+red.kernel.dao.SQLTools.SQLString("OB-04")+","+red.kernel.dao.SQLTools.SQLString("OB-09")+","+red.kernel.dao.SQLTools.SQLString("OB-17")+","+red.kernel.dao.SQLTools.SQLString("OB-01")+","+red.kernel.dao.SQLTools.SQLString("OB-14")+","+red.kernel.dao.SQLTools.SQLString("OB-13")+") and txno ="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("parent_refdocno")),"").size()>0 ) [OR] ( [RT]returnactionmain[ERT].getProperty("flow_refdocno").equals("") [AND] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("OB-03")  ||  [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("OB-09") || [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("OB-04")  || [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("OB-17") || [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("OB-01") || [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("OB-14") || [RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("OB-13") ) ) facade=ArFacade parameter=model#model#setpredefinemodel#BTNC_01_02_02_Create_AR3_From_OB[RT]Update_OB[ERT]
  handler-ejb action=update actionname=update_dc_ar_txno condition=[RTV]Create_AR3[ERTV] != null [AND] [RT]Create_AR3[ERT].getProperty("txNo") != null facade=DoccontrolFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#Update_DC_From_AR[RT]Create_AR3[ERT]
  handler-ejb action=update actionname=Update_AR3_MaterialItem condition=[RTV]Create_AR3[ERTV] != null [AND] [RT]Create_AR3[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR3[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_32_01_08_Update_AR_Reference_to_Material[RT]Create_AR3[ERT]
  handler-ejb action=update actionname=Update_referenceItem condition=[RTV]Create_AR3[ERTV] != null [AND] [RT]Create_AR3[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR3[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_AR_03_detailordernoMaterial_to_Reference[RT]Create_AR3[ERT]
  handler-ejb action=update actionname=find_stx condition=[RTV]Create_AR3[ERTV] != null [AND] [RT]Create_AR3[ERT].getProperty("txNo") != null [AND] ( QUERYDATA("select b.txno from outbounddeliveryoutbounddelivery a INNER JOIN saleordersaleorder b on a.flow_refdocno=b.txno where b.collection_type="+red.kernel.dao.SQLTools.SQLString("deposit")+" and a.txno ="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("parent_refdocno")),"").size()>0 ) facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR3[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_32_01_10_FindSTX_deposit_forSOGoldReceive[RT]Create_AR3[ERT]
  handler-ejb action=update actionname=find_ar1_prepaid condition=[RTV]Create_AR3[ERTV] != null [AND] [RT]Create_AR3[ERT].getProperty("txNo") != null [AND] ( QUERYDATA("select b.txno from outbounddeliveryoutbounddelivery a INNER JOIN saleordersaleorder b on a.flow_refdocno=b.txno where b.collection_type="+red.kernel.dao.SQLTools.SQLString("cash")+" and a.txno ="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("parent_refdocno")),"").size()>0 ) facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR3[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_32_01_10_FindAR1_Prepaid_forSOGoldReceive[RT]Create_AR3[ERT]
  handler-ejb action=update actionname=adjustVat condition=[RTV]Create_AR3[ERTV] != null [AND] [RT]Create_AR3[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR3[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat_AR[RT]Create_AR3[ERT]
  handler-ejb action=update actionname=sumHeader condition=[RTV]Create_AR3[ERTV] != null [AND] [RT]Create_AR3[ERT].getProperty("txNo") != null [AND] ( QUERYDATA("select b.txno from outbounddeliveryoutbounddelivery a INNER JOIN saleordersaleorder b on a.flow_refdocno=b.txno where b.collection_type="+red.kernel.dao.SQLTools.SQLString("deposit")+" and a.txno ="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("parent_refdocno")),"").size()>0 ) facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR3[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_32_01_11_SumValue_AR[RT]Create_AR3[ERT]
  handler-ejb action=update actionname=delete_payment_deposit condition=[RTV]Create_AR3[ERTV] != null [AND] [RT]Create_AR3[ERT].getProperty("txNo") != null [AND] ( QUERYDATA("select b.txno from outbounddeliveryoutbounddelivery a INNER JOIN saleordersaleorder b on a.flow_refdocno=b.txno where (b.collection_type="+red.kernel.dao.SQLTools.SQLString("deposit")+" or (b.collection_type="+red.kernel.dao.SQLTools.SQLString("cash")+" and a.REFDOCNO like "+ red.kernel.dao.SQLTools.SQLString("LD:M%") +") ) and a.txno ="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("parent_refdocno")),"").size()>0 ) facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR3[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_32_01_12_DelPayment_Deposit[RT]Create_AR3[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_AR3 condition=[RTV]Create_AR3[ERTV] != null [AND] [RT]Create_AR3[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_AR3[ERT].getString("txType")$*$txNo#string#System#[RT]Create_AR3[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR3
```

- mapping [BTNC_01_03_01_Load_OB_From_API_OUB](../../mappings/BTNC_01_03_01_Load_OB_From_API_OUB.md) - จาก `-` → `Outbounddelivery`
- mapping [BTNC_01_02_02_Create_AR3_From_OB](../../mappings/BTNC_01_02_02_Create_AR3_From_OB.md) - จาก `-` → `Ar`
- mapping [Update_DC_From_AR](../../mappings/Update_DC_From_AR.md) - จาก `-` → `Doccontrol`
- mapping [F_32_01_08_Update_AR_Reference_to_Material](../../mappings/F_32_01_08_Update_AR_Reference_to_Material.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_AR_03_detailordernoMaterial_to_Reference](../../mappings/GEN_FI_P_AR_03_detailordernoMaterial_to_Reference.md) - จาก `-` → `Ar`
- mapping [F_32_01_10_FindSTX_deposit_forSOGoldReceive](../../mappings/F_32_01_10_FindSTX_deposit_forSOGoldReceive.md) - จาก `-` → `Ar`
- mapping [F_32_01_10_FindAR1_Prepaid_forSOGoldReceive](../../mappings/F_32_01_10_FindAR1_Prepaid_forSOGoldReceive.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_Update_AdjustVat_AR](../../mappings/GEN_FI_P_Update_AdjustVat_AR.md) - จาก `-` → `Ar`
- mapping [F_32_01_11_SumValue_AR](../../mappings/F_32_01_11_SumValue_AR.md) - จาก `-` → `Ar`
- mapping [F_32_01_12_DelPayment_Deposit](../../mappings/F_32_01_12_DelPayment_Deposit.md) - จาก `-` → `Ar`

### BTNC_01_02_02_Create_new_RV_02_dealer

```
action-handler-ejbs name=BTNC_01_02_02_Create_new_RV_02_dealer
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_API_OB_LOAD_AR3","ArFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_AR3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_02_03_Create_RV_From_AR","RvFacade",$F.{"ArFacade", $RETURN_EXEC.{"Load_AR3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Load_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null && ((!$F.{"ArFacade", $RETURN_EXEC.{"Load_AR3"}.getProperty("refTxNo")}.getProperty("status").equals("success")) && ($F.{"ArFacade", $RETURN_EXEC.{"Load_AR3"}.getProperty("refTxNo")}.getProperty("flow_refdocno").indexOf("M13") == -1))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_02_03_Create_RV_From_AR1_dealer","RvFacade",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo"),$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_RV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F,"select b.netamount_before_vat from arar a left join ararmaterialitem b on a.id=b.arid where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("parent_refdocno"))+" and a.txtype="+red.kernel.dao.SQLTools.SQLString("AR1")+ " and a.status in ("+red.kernel.dao.SQLTools.SQLString("active1")+","+red.kernel.dao.SQLTools.SQLString("active1P")+") and b.status=1 order by a.txno, b.detailorderno","").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=insert_AR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_RV_SumValue","RvFacade",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo"),$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_RV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=GEN_FI_RV_SumValue
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_FI_006_RV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_RV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=ChangeStateNewPI_RV
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Load_AR3 facade=ArFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("flow_refdocno")$*$model#model#setpredefinemodel#GEN_API_OB_LOAD_AR3[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_RV condition=[RTV]Load_AR3[ERTV] != null [AND] [RT]Load_AR3[ERT].getProperty("txNo") != null  [AND] ((![RT]Load_AR3[ERT].getProperty("status").equals("success")) [AND] ([RT]Load_AR3[ERT].getProperty("flow_refdocno").indexOf("M13") == -1)) facade=RvFacade parameter=model#model#setpredefinemodel#BTNC_01_02_03_Create_RV_From_AR[RT]Load_AR3[ERT]
  handler-ejb action=update actionname=insert_AR1 condition=[RTV]Create_RV[ERTV] != null [AND] [RT]Create_RV[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select b.netamount_before_vat from arar a left join ararmaterialitem b on a.id=b.arid where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("parent_refdocno"))+"  and a.txtype="+red.kernel.dao.SQLTools.SQLString("AR1")+ " and a.status in ("+red.kernel.dao.SQLTools.SQLString("active1")+","+red.kernel.dao.SQLTools.SQLString("active1P")+") and b.status=1 order by a.txno, b.detailorderno","").size()>0 facade=RvFacade parameter=oldTxNo#String#System#[RT]Create_RV[ERT].getString("txNo")$*$model#model#setpredefinemodel#BTNC_01_02_03_Create_RV_From_AR1_dealer[RT]Create_RV[ERT]
  handler-ejb action=update actionname=GEN_FI_RV_SumValue condition=[RTV]Create_RV[ERTV] != null [AND] [RT]Create_RV[ERT].getProperty("txNo") != null facade=RvFacade parameter=oldTxNo#String#System#[RT]Create_RV[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_FI_RV_SumValue[RT]Create_RV[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_RV condition=[RTV]Create_RV[ERTV] != null [AND] [RT]Create_RV[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_RV[ERT].getString("txType")$*$txNo#string#System#[RT]Create_RV[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_006_RV
```

- mapping [GEN_API_OB_LOAD_AR3](../../mappings/GEN_API_OB_LOAD_AR3.md) - จาก `-` → `Ar`
- mapping [BTNC_01_02_03_Create_RV_From_AR](../../mappings/BTNC_01_02_03_Create_RV_From_AR.md) - จาก `-` → `Rv`
- mapping [BTNC_01_02_03_Create_RV_From_AR1_dealer](../../mappings/BTNC_01_02_03_Create_RV_From_AR1_dealer.md) - จาก `-` → `Rv`
- mapping [GEN_FI_RV_SumValue](../../mappings/GEN_FI_RV_SumValue.md) - จาก `-` → `Rv`

## มุมมองเอกสารใน BP (bpbdview)

`API_SD_003_OUB_Deposit_dealer_NEW.xml`

```
bpbd-view
  businessprocess name=API_SD_003_OUB_Deposit_dealer_NEW
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_SD_003_OUB_Deposit_dealer_NEW.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 300009,2,6,8,9
- accept: roles `BS_by_system` → flow 2,6,8,9
- accept: roles `Super_SUPER_FLOW` → flow 300009,10,5

