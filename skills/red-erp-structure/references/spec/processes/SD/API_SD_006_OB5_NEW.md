# BP API_SD_006_OB5_NEW

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_SD_006_OB5_NEW.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== API_SD_006_OB5_NEW [BTNC]
  [1] สร้างใบรับคืนสินค้า API | act=confirm | src=OB5([INITIAL]) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=OB5(new),OB5(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
  [4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=OB5(new1) | scr=/ | ejb=WFControllerFacade.waitstate
  [5] ยืนยันการรับคืนสินค้า(API) | act=confirm | src=OB5(waitapi) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
  [10] แก้ไขการรับคืนสินค้า(API) | act=update | src=OB5(waitapi) | scr=OB5/create | ejb=OutbounddeliveryFacade.update
  [6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [7] รอยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
  [8] สร้างใบจ่ายเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [9] ยืนยันใบจ่ายเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_DC_01_02_02_Create_AR5

```
action-handler-ejbs name=GEN_DC_01_02_02_Create_AR5
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("parent_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_03_01_Load_OB_From_API_OUB","OutbounddeliveryFacade",::RED:DATAFROM::.getString("parent_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdocno")!=""
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=load_OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_autoAR5_by_OB5","ArFacade",$F.{"OutbounddeliveryFacade", $RETURN_EXEC.{"load_OB"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_AR5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("Update_DC_From_AR","DoccontrolFacade",::RED:DATAFROM::.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR5"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DoccontrolFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_dc_ar_txno
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat_AR","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR5"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=adjust_vat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AR_03_detailordernoMaterial_to_Reference","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR5"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=detailorder_Mat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_FI_005_AR5")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR5"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=change_toFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=load_OB condition=[RT]returnactionmain[ERT].getString("parent_refdocno")!="" facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("parent_refdocno")$*$model#model#setpredefinemodel#BTNC_01_03_01_Load_OB_From_API_OUB[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_AR5 facade=ArFacade parameter=model#model#setpredefinemodel#GEN_SD_P_autoAR5_by_OB5[RT]load_OB[ERT]
  handler-ejb action=update actionname=update_dc_ar_txno condition=[RTV]Create_AR5[ERTV] != null [AND] [RT]Create_AR5[ERT].getProperty("txNo") != null facade=DoccontrolFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#Update_DC_From_AR[RT]Create_AR5[ERT]
  handler-ejb action=update actionname=adjust_vat condition=[RTV]Create_AR5[ERTV] != null [AND] [RT]Create_AR5[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR5[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat_AR[RT]Create_AR5[ERT]
  handler-ejb action=update actionname=detailorder_Mat condition=[RTV]Create_AR5[ERTV] != null [AND] [RT]Create_AR5[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR5[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_AR_03_detailordernoMaterial_to_Reference[RT]Create_AR5[ERT]
  handler-ejb action=createDIPI actionname=change_toFlow condition=[RTV]Create_AR5[ERTV] != null [AND] [RT]Create_AR5[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_AR5[ERT].getString("txType")$*$txNo#string#System#[RT]Create_AR5[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR5
```

- mapping [BTNC_01_03_01_Load_OB_From_API_OUB](../../mappings/BTNC_01_03_01_Load_OB_From_API_OUB.md) - จาก `-` → `Outbounddelivery`
- mapping [GEN_SD_P_autoAR5_by_OB5](../../mappings/GEN_SD_P_autoAR5_by_OB5.md) - จาก `-` → `Ar`
- mapping [Update_DC_From_AR](../../mappings/Update_DC_From_AR.md) - จาก `-` → `Doccontrol`
- mapping [GEN_FI_P_Update_AdjustVat_AR](../../mappings/GEN_FI_P_Update_AdjustVat_AR.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_AR_03_detailordernoMaterial_to_Reference](../../mappings/GEN_FI_P_AR_03_detailordernoMaterial_to_Reference.md) - จาก `-` → `Ar`

### BTNC_01_02_02_Create_new_PV

```
action-handler-ejbs name=BTNC_01_02_02_Create_new_PV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_API_OB_LOAD_AR3","ArFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_AR5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_02_03_Create_PV_From_AR5","PvFacade",$F.{"ArFacade", $RETURN_EXEC.{"Load_AR5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AR5"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Load_AR5"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ArFacade", $RETURN_EXEC.{"Load_AR5"}.getProperty("refTxNo")}.getProperty("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_PV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_FI_002_PV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_PV"} != null && $F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_PV
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Load_AR5 facade=ArFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("flow_refdocno")$*$model#model#setpredefinemodel#GEN_API_OB_LOAD_AR3[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_PV condition=[RTV]Load_AR5[ERTV] != null [AND] [RT]Load_AR5[ERT].getProperty("txNo") != null  [AND] ![RT]Load_AR5[ERT].getProperty("status").equals("success") facade=PvFacade parameter=model#model#setpredefinemodel#BTNC_01_02_03_Create_PV_From_AR5[RT]Load_AR5[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_PV condition=[RTV]Create_PV[ERTV] != null [AND] [RT]Create_PV[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_PV[ERT].getString("txType")$*$txNo#string#System#[RT]Create_PV[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_002_PV
```

- mapping [GEN_API_OB_LOAD_AR3](../../mappings/GEN_API_OB_LOAD_AR3.md) - จาก `-` → `Ar`
- mapping [BTNC_01_02_03_Create_PV_From_AR5](../../mappings/BTNC_01_02_03_Create_PV_From_AR5.md) - จาก `-` → `Pv`

## มุมมองเอกสารใน BP (bpbdview)

`API_SD_006_OB5_NEW.xml`

```
bpbd-view
  businessprocess name=API_SD_006_OB5_NEW
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_SD_006_OB5_NEW.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 300006,300008,300009,3000010,2,6,8,9
- accept: roles `BS_by_system` → flow 2,6,8,9
- accept: roles `Super_SUPER_FLOW` → flow 300006,300008,300009,3000010,5,10

