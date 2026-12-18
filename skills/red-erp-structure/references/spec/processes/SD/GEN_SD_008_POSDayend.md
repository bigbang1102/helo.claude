# BP GEN_SD_008_POSDayend

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_SD_008_POSDayend.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== GEN_SD_008_POSDayend [null]
  [1] สร้างใบปิดสิ้นวันจากPOS | act=newFrom | src=PDE([INITIAL]) | scr=PDE/create | ejb=PosdayendFacade.create
  [3] ยืนยันใบปิดสิ้นวันจากPOS(Auto ทันที) | act=confirm | src=PDE(new) | scr=/ | ejb=PosdayendFacade.getWFDIReferenceList
  [4] แก้ไขใบปิดสิ้นวันจากPOS | act=update | src=PDE(wait) | scr=PDE/create | ejb=PosdayendFacade.update
  [9] ยืนยันใบปิดสิ้นวันจากPOS | act=confirm | src=PDE(wait) | scr=/ | ejb=PosdayendFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_SD_Update_POSDayend_undo

```
action-handler-ejbs name=GEN_SD_Update_POSDayend_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST( ::RED:DATAFROM:: , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=to_cancel
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNO")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("undoposdayend_update_dayend_status","PosdayendFacade",::RED:DATAFROM::.getString("txNO"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PosdayendFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update_dayend_status
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST($F.getModels("QRFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select txno from qrqr where flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=cancelQR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getString("txNO")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("undoposdayend_shift","PosdayendFacade",::RED:DATAFROM::.getString("txNO"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.getSystemParameterAdmin("POS_SHIFT_USED").toLowerCase().equals("y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PosdayendFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=reset_POSDayend_SHIFT
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=to_cancel facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST( [RT]returnactionmain[ERT]  , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=update actionname=update_dayend_status facade=PosdayendFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNO")$*$model#model#setpredefinemodel#undoposdayend_update_dayend_status[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancelQR condition=red.util.script.REDScriptCalculate.getQueryData($F,"select txno from qrqr where flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("txNo")),"").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST($F.getModels("QRFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=update actionname=reset_POSDayend_SHIFT condition=red.plugin.core.CoreFunction.getSystemParameterAdmin("POS_SHIFT_USED").toLowerCase().equals("y") facade=PosdayendFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNO")$*$model#model#setpredefinemodel#undoposdayend_shift[RT]returnactionmain[ERT]
```

- mapping [undoposdayend_update_dayend_status](../../mappings/undoposdayend_update_dayend_status.md) - จาก `-` → `Posdayend`
- mapping [undoposdayend_shift](../../mappings/undoposdayend_shift.md) - จาก `-` → `Posdayend`

### GEN_SD_Update_POSDayend

```
action-handler-ejbs name=GEN_SD_Update_POSDayend
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"POSOB\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_POSOB_from_POSDayend","PosoutbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"POSOB\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PosoutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_posob
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("ReturnPaymentItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_OB5_from_POSDayend","OutbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("ReturnPaymentItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update_ob5
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_posob facade=PosoutbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("PaymentItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"POSOB\")")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_POSOB_from_POSDayend[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_ob5 facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReturnPaymentItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\")")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_OB5_from_POSDayend[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_UPDATE_POSOB_from_POSDayend](../../mappings/GEN_FI_UPDATE_POSOB_from_POSDayend.md) - จาก `-` → `Posoutbounddelivery`
- mapping [GEN_FI_UPDATE_OB5_from_POSDayend](../../mappings/GEN_FI_UPDATE_OB5_from_POSDayend.md) - จาก `-` → `Outbounddelivery`

### FT_32_01_09_Create_AR7_From_PDE

```
action-handler-ejbs name=FT_32_01_09_Create_AR7_From_PDE
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_09_Create_AR7_From_PDE","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("RevenueItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_AR7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",((Model)LIST($F.getModels("ArFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")").get(0)).getProperty("refTxNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_00_Load_AR","ArFacade",((Model)LIST($F.getModels("ArFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")").get(0)).getProperty("refTxNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModels("ArFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Load_AR7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ArFacade", $RETURN_EXEC.{"Load_AR7"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_AR_01_Reference_to_Material_notGroup","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Load_AR7"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Load_AR7"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AR7"} !=null && $F.{"ArFacade", $RETURN_EXEC.{"Load_AR7"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_AR7_MaterialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"ArFacade", $RETURN_EXEC.{"Load_AR7"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AR_AfterCreate","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Load_AR7"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Load_AR7"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AR7"} !=null && $F.{"ArFacade", $RETURN_EXEC.{"Load_AR7"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Update_AR7_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"docList_5",LIST($F.getModels("ArFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_FI_005_AR7")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AR7"} !=null && $F.{"ArFacade", $RETURN_EXEC.{"Load_AR7"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_5|docList_5|state_5|bpName_5 orderno=6 returnkey=ChangeStateNewPI_AR7
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_AR7 condition=[RT]returnactionmain[ERT].getProperty("RevenueItem").size()>0 facade=ArFacade parameter=model#model#setpredefinemodel#F_32_01_09_Create_AR7_From_PDE[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Load_AR7 condition=LIST($F.getModels("ArFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")").size()>0 facade=ArFacade parameter=oldTxNo#String#System#((Model)LIST($F.getModels("ArFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")").get(0)).getProperty("refTxNo")$*$model#model#setpredefinemodel#F_32_01_00_Load_AR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_AR7_MaterialItem condition=[RTV]Load_AR7[ERTV] !=null [AND] [RT]Load_AR7[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Load_AR7[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_AR_01_Reference_to_Material_notGroup[RT]Load_AR7[ERT]
  handler-ejb action=update actionname=Update_AR7_AfterCreate condition=[RTV]Load_AR7[ERTV] !=null [AND] [RT]Load_AR7[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Load_AR7[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_AR_AfterCreate[RT]Load_AR7[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateNewPI_AR7 condition=[RTV]Load_AR7[ERTV] !=null [AND] [RT]Load_AR7[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("ArFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR7
```

- mapping [F_32_01_09_Create_AR7_From_PDE](../../mappings/F_32_01_09_Create_AR7_From_PDE.md) - จาก `-` → `Ar`
- mapping [F_32_01_00_Load_AR](../../mappings/F_32_01_00_Load_AR.md) - จาก `-` → `Ar`
- mapping [GEN_PC_P_AR_01_Reference_to_Material_notGroup](../../mappings/GEN_PC_P_AR_01_Reference_to_Material_notGroup.md) - จาก `-` → `Ar`
- mapping [GEN_FI_AR_AfterCreate](../../mappings/GEN_FI_AR_AfterCreate.md) - จาก `-` → `Ar`

### FT_31_01_08_Create_AP7_From_PDE

```
action-handler-ejbs name=FT_31_01_08_Create_AP7_From_PDE
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_31_01_08_Create_AP7_From_PDE","ApFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ExpenseItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_AP7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",((Model)LIST($F.getModels("ApFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")").get(0)).getProperty("refTxNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_31_01_00_Load_AP","ApFacade",((Model)LIST($F.getModels("ApFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")").get(0)).getProperty("refTxNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModels("ApFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Load_AP7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ApFacade", $RETURN_EXEC.{"Load_AP7"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AP_AfterCreate","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"Load_AP7"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Load_AP7"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AP7"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Load_AP7"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_AP7_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("ApFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_001_AP7")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AP7"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Load_AP7"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_AP7
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_AP7 condition=[RT]returnactionmain[ERT].getProperty("ExpenseItem").size()>0 facade=ApFacade parameter=model#model#setpredefinemodel#F_31_01_08_Create_AP7_From_PDE[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Load_AP7 condition=LIST($F.getModels("ApFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")").size()>0 facade=ApFacade parameter=oldTxNo#String#System#((Model)LIST($F.getModels("ApFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")").get(0)).getProperty("refTxNo")$*$model#model#setpredefinemodel#F_31_01_00_Load_AP[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_AP7_AfterCreate condition=[RTV]Load_AP7[ERTV] != null [AND] [RT]Load_AP7[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]Load_AP7[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_AP_AfterCreate[RT]Load_AP7[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateNewPI_AP7 condition=[RTV]Load_AP7[ERTV] != null [AND] [RT]Load_AP7[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("ApFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_001_AP7
```

- mapping [F_31_01_08_Create_AP7_From_PDE](../../mappings/F_31_01_08_Create_AP7_From_PDE.md) - จาก `-` → `Ap`
- mapping [F_31_01_00_Load_AP](../../mappings/F_31_01_00_Load_AP.md) - จาก `-` → `Ap`
- mapping [GEN_FI_AP_AfterCreate](../../mappings/GEN_FI_AP_AfterCreate.md) - จาก `-` → `Ap`

### GEN_SD_Create_QR_From_PDE

```
action-handler-ejbs name=GEN_SD_Create_QR_From_PDE
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_Create_QR_From_PDE","QRFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ GETSUMVALUE(::RED:DATAFROM::.getProperty("CashItem"), "cash_amount")>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=QRFacade action=create parameter-list=model_1 orderno=2 returnkey=createQR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("QRFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_CO_008_QR")}
    and-condition
      condition ⇒ GETSUMVALUE(::RED:DATAFROM::.getProperty("CashItem"), "cash_amount")>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=ChangestateQR
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createQR condition=GETSUMVALUE([RT]returnactionmain[ERT].getProperty("CashItem"), "cash_amount")>0 facade=QRFacade parameter=model#model#setpredefinemodel#GEN_SD_Create_QR_From_PDE[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangestateQR condition=GETSUMVALUE([RT]returnactionmain[ERT].getProperty("CashItem"), "cash_amount")>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("QRFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_CO_008_QR
```

- mapping [GEN_SD_Create_QR_From_PDE](../../mappings/GEN_SD_Create_QR_From_PDE.md) - จาก `-` → `Qr`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_SD_008_POSDayend.xml`

```
bpbd-view
  businessprocess name=GEN_SD_008_POSDayend
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SD_008_POSDayend.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,300003,300006,300007
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_GEN_SD_008_POSDayend_A1` → flow 1,300003,300006,300007
- accept: roles `Super_GEN_SD_008_POSDayend_A1` → flow 1,300003,300006,300007
- accept: roles `Super_GEN_SD_008_POSDayend_A4` → flow 4,300003,300006,300007
- accept: roles `Super_GEN_SD_008_POSDayend_A9` → flow 9,300003,300006,300007
- accept: roles `Super_SUPER_FLOW` → flow 1,4,9,300003,300006,300007

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_SD_008_POSDayend.xml`
- accept: roles `Super_GEN_SD_008_POSDayend_A3_U` → flow 3,300003,300006,300007
- accept: roles `Super_GEN_SD_008_POSDayend_A4_U` → flow 4,300003,300006,300007
- accept: roles `Super_GEN_SD_008_POSDayend_A9_U` → flow 9,300003,300006,300007
- accept: roles `Super_SUPER_FLOW` → flow 3,4,9,300003,300006,300007

