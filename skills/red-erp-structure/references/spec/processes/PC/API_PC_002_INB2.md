# BP API_PC_002_INB2

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_PC_002_INB2.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== API_PC_002_INB2 [BTNC]
  [1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=IB([INITIAL]) | scr=IB/create | ejb=InbounddeliveryFacade.create
  [2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=IB(new),OB(new) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
  [4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=IB(new1) | scr=/ | ejb=WFControllerFacade.waitstate
  [5] ยืนยันการขาย(API) | act=confirm | src=IB(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [7] ยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
  [8] สร้างใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [9] ยืนยันใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### BTNC_01_02_02_Create_AP3

```
action-handler-ejbs name=BTNC_01_02_02_Create_AP3
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("parent_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_03_04_Load_IB_From_API_INB","InbounddeliveryFacade",::RED:DATAFROM::.getString("parent_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdocno")!=""
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=load_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_autoAP_from_IB","ApFacade",$F.{"InbounddeliveryFacade", $RETURN_EXEC.{"load_IB"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ( QUERYDATA("select movementTypeCode from inbounddeliveryinbounddelivery where movementtypecode in (select b.movementtypetocode from movementtyperulemovementtyperule a inner join movementtyperulemovementtyperulemovementtyperuleitem b on a.id=b.movementtyperuleid where a.code="+red.kernel.dao.SQLTools.SQLString("POSIB-IB")+" group by b.movementtypetocode) and txno ="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("parent_refdocno")),"").size()>0 ) || ( ::RED:DATAFROM::.getProperty("flow_refdocno").equals("") && (::RED:DATAFROM::.getProperty("movementTypeCode").equals("IB-01")) )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_AP3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("Update_DC_From_AP","DoccontrolFacade",::RED:DATAFROM::.getString("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP3"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DoccontrolFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_dc_ap_txno
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_AP_01_Reference_to_Material","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP3"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Ref_to_Mat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_AP_02_INIT_TOLERANCE","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP3"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=INIT_TOLERANCE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_INITIAL_AP_CalMatItem","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP3"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=CalMatItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AP_03_detailordernoMaterial_to_Reference_autoAP5","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP3"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=detailordernoMaterial
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP3"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=AdjustVat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_9",$CURRENTUSERID}
      process ⇒ $P..{"txType_9",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_9",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_9",new String("new")}
      process ⇒ $P..{"bpName_9",new String("GEN_FI_001_AP3")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP3"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_9|txType_9|txNo_9|state_9|bpName_9 orderno=10 returnkey=changeToFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=load_IB condition=[RT]returnactionmain[ERT].getString("parent_refdocno")!="" facade=InbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("parent_refdocno")$*$model#model#setpredefinemodel#BTNC_01_03_04_Load_IB_From_API_INB[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_AP3 condition=( QUERYDATA("select movementTypeCode from inbounddeliveryinbounddelivery where movementtypecode in (select b.movementtypetocode from movementtyperulemovementtyperule a inner join movementtyperulemovementtyperulemovementtyperuleitem b on a.id=b.movementtyperuleid where a.code="+red.kernel.dao.SQLTools.SQLString("POSIB-IB")+" group by b.movementtypetocode) and txno ="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("parent_refdocno")),"").size()>0 ) [OR] ( [RT]returnactionmain[ERT].getProperty("flow_refdocno").equals("") [AND] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("IB-01")) ) facade=ApFacade parameter=model#model#setpredefinemodel#GEN_PC_P_autoAP_from_IB[RT]load_IB[ERT]
  handler-ejb action=update actionname=update_dc_ap_txno condition=[RTV]Create_AP3[ERTV] != null [AND] [RT]Create_AP3[ERT].getProperty("txNo") != null facade=DoccontrolFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#Update_DC_From_AP[RT]Create_AP3[ERT]
  handler-ejb action=update actionname=Ref_to_Mat condition=[RTV]Create_AP3[ERTV] != null [AND] [RT]Create_AP3[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]Create_AP3[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_AP_01_Reference_to_Material[RT]Create_AP3[ERT]
  handler-ejb action=update actionname=INIT_TOLERANCE condition=[RTV]Create_AP3[ERTV] != null [AND] [RT]Create_AP3[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]Create_AP3[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_AP_02_INIT_TOLERANCE[RT]Create_AP3[ERT]
  handler-ejb action=update actionname=CalMatItem condition=[RTV]Create_AP3[ERTV] != null [AND] [RT]Create_AP3[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]Create_AP3[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_INITIAL_AP_CalMatItem[RT]Create_AP3[ERT]
  handler-ejb action=update actionname=detailordernoMaterial condition=[RTV]Create_AP3[ERTV] != null [AND] [RT]Create_AP3[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]Create_AP3[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_AP_03_detailordernoMaterial_to_Reference_autoAP5[RT]Create_AP3[ERT]
  handler-ejb action=update actionname=AdjustVat condition=[RTV]Create_AP3[ERTV] != null [AND] [RT]Create_AP3[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]Create_AP3[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat[RT]Create_AP3[ERT]
  handler-ejb action=createDIPI actionname=changeToFlow condition=[RTV]Create_AP3[ERTV] != null [AND] [RT]Create_AP3[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_AP3[ERT].getString("txType")$*$txNo#string#System#[RT]Create_AP3[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_001_AP3
```

- mapping [BTNC_01_03_04_Load_IB_From_API_INB](../../mappings/BTNC_01_03_04_Load_IB_From_API_INB.md) - จาก `-` → `Inbounddelivery`
- mapping [GEN_PC_P_autoAP_from_IB](../../mappings/GEN_PC_P_autoAP_from_IB.md) - จาก `-` → `Ap`
- mapping [Update_DC_From_AP](../../mappings/Update_DC_From_AP.md) - จาก `-` → `Doccontrol`
- mapping [GEN_PC_P_AP_01_Reference_to_Material](../../mappings/GEN_PC_P_AP_01_Reference_to_Material.md) - จาก `-` → `Ap`
- mapping [GEN_PC_P_AP_02_INIT_TOLERANCE](../../mappings/GEN_PC_P_AP_02_INIT_TOLERANCE.md) - จาก `-` → `Ap`
- mapping [GEN_FI_INITIAL_AP_CalMatItem](../../mappings/GEN_FI_INITIAL_AP_CalMatItem.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_AP_03_detailordernoMaterial_to_Reference_autoAP5](../../mappings/GEN_FI_P_AP_03_detailordernoMaterial_to_Reference_autoAP5.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_Update_AdjustVat](../../mappings/GEN_FI_P_Update_AdjustVat.md) - จาก `-` → `Ap`

### BTNC_01_02_02_Create_new_PV2

```
action-handler-ejbs name=BTNC_01_02_02_Create_new_PV2
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_API_IB_LOAD_AP3","ApFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_AP3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_autoCreate_PV_by_AP","PvFacade",$F.{"ApFacade", $RETURN_EXEC.{"Load_AP3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AP3"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Load_AP3"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApFacade", $RETURN_EXEC.{"Load_AP3"}.getProperty("refTxNo")}.getProperty("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_PV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Update_AfterUpdate_Create_PV","PvFacade",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_PV"} != null && $F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Pv_Initial_Witholdingtax","PvFacade",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_PV"} != null && $F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=init_WHT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_FI_002_PV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_PV"} != null && $F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=ChangeStateNewPI_PV
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Load_AP3 facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("flow_refdocno")$*$model#model#setpredefinemodel#GEN_API_IB_LOAD_AP3[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_PV condition=[RTV]Load_AP3[ERTV] != null [AND] [RT]Load_AP3[ERT].getProperty("txNo") != null  [AND] ![RT]Load_AP3[ERT].getProperty("status").equals("success") facade=PvFacade parameter=model#model#setpredefinemodel#GEN_FI_P_autoCreate_PV_by_AP[RT]Load_AP3[ERT]
  handler-ejb action=update actionname=afterCreate condition=[RTV]Create_PV[ERTV] != null [AND] [RT]Create_PV[ERT].getProperty("txNo") != null facade=PvFacade parameter=oldTxNo#String#System#[RT]Create_PV[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_Update_AfterUpdate_Create_PV[RT]Create_PV[ERT]
  handler-ejb action=update actionname=init_WHT condition=[RTV]Create_PV[ERTV] != null [AND] [RT]Create_PV[ERT].getProperty("txNo") != null facade=PvFacade parameter=oldTxNo#String#System#[RT]Create_PV[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Pv_Initial_Witholdingtax[RT]Create_PV[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_PV condition=[RTV]Create_PV[ERTV] != null [AND] [RT]Create_PV[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_PV[ERT].getString("txType")$*$txNo#string#System#[RT]Create_PV[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_002_PV
```

- mapping [GEN_API_IB_LOAD_AP3](../../mappings/GEN_API_IB_LOAD_AP3.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_autoCreate_PV_by_AP](../../mappings/GEN_FI_P_autoCreate_PV_by_AP.md) - จาก `-` → `Pv`
- mapping [GEN_FI_Update_AfterUpdate_Create_PV](../../mappings/GEN_FI_Update_AfterUpdate_Create_PV.md) - จาก `-` → `Pv`
- mapping [GEN_FI_P_Pv_Initial_Witholdingtax](../../mappings/GEN_FI_P_Pv_Initial_Witholdingtax.md) - จาก `-` → `Pv`

## มุมมองเอกสารใน BP (bpbdview)

`API_PC_002_INB2.xml`

```
bpbd-view
  businessprocess name=API_PC_002_INB2
```

`API_PC_002_INB2_2.xml`

```
bpbd-view
  businessprocess name=API_PC_002_INB2_2
```

`API_PC_002_INB2_2_NEW.xml`

```
bpbd-view
  businessprocess name=API_PC_002_INB2_2_NEW
```

`API_PC_002_INB2_NEW.xml`

```
bpbd-view
  businessprocess name=API_PC_002_INB2_NEW
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_PC_002_INB2.xml`
- accept: roles `BS_by_system` → flow 2,6,7,8,9
- accept: roles `Super_API_PC_002_INB2_A1` → flow 1,300006,300008,300007,3000011,300009,3000010
- accept: roles `Super_API_PC_002_INB2_A2` → flow 2,300006,300008,300007,3000011,300009,3000010
- accept: roles `Super_API_PC_002_INB2_A4` → flow 4,300006,300008,300007,3000011,300009,3000010
- accept: roles `Super_API_PC_002_INB2_A5` → flow 5,300006,300008,300007,3000011,300009,3000010
- accept: roles `Super_API_PC_002_INB2_A6` → flow 6,300006,300008,300007,3000011,300009,3000010
- accept: roles `Super_API_PC_002_INB2_A7` → flow 7,300006,300008,300007,3000011,300009,3000010
- accept: roles `Super_API_PC_002_INB2_A8` → flow 8,300006,300008,300007,3000011,300009,3000010
- accept: roles `Super_API_PC_002_INB2_A9` → flow 9,300006,300008,300007,3000011,300009,3000010
- accept: roles `Super_SUPER_FLOW` → flow 9,8,7,6,5,4,2,1,300006,300008,300007,3000011,300009,3000010

