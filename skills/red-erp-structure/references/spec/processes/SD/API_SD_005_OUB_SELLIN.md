# BP API_SD_005_OUB_SELLIN

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_SD_005_OUB_SELLIN.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== API_SD_005_OUB_SELLIN [BTNC]
  [1] สร้างใบบันทึกรายการขาย Sell-In API | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=OutbounddeliveryFacade.create
  [2] ใบบันทึกรายการขาย Sell-In API(autoทันที) | act=confirm | src=OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,PluginControllerFacade.Update_RefOrderKey_Serialnumber
  [4] สร้างใบกำกับภาษีขาย Sell-In (อัตโนมัติ) | act=confirm | src=OB(wait) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList,WFControllerFacade.createDIPI
  [6] ใบเสร็จรับเงิน(อัตโนมัติ) | act=waitstate | src=OB(active) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### BTNC_01_01_02_Create_AR_Sell_In

```
action-handler-ejbs name=BTNC_01_01_02_Create_AR_Sell_In
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_01_02_Create_AR_Sell_In_From_OB","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_AR_01_Reference_to_Material","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_AR_MaterialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AR_03_detailordernoMaterial_to_Reference","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_referrenceItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat_AR","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=adjust_vat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_FI_005_AR4")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=ChangeStateNewPI_AR
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_AR facade=ArFacade parameter=model#model#setpredefinemodel#BTNC_01_01_02_Create_AR_Sell_In_From_OB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_AR_MaterialItem condition=[RTV]Create_AR[ERTV] != null [AND] [RT]Create_AR[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_AR_01_Reference_to_Material[RT]Create_AR[ERT]
  handler-ejb action=update actionname=update_referrenceItem condition=[RTV]Create_AR[ERTV] != null [AND] [RT]Create_AR[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_AR_03_detailordernoMaterial_to_Reference[RT]Create_AR[ERT]
  handler-ejb action=update actionname=adjust_vat condition=[RTV]Create_AR[ERTV] != null [AND] [RT]Create_AR[ERT].getProperty("txNo") != null facade=ArFacade parameter=oldTxNo#String#System#[RT]Create_AR[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat_AR[RT]Create_AR[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_AR condition=[RTV]Create_AR[ERTV] != null [AND] [RT]Create_AR[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_AR[ERT].getString("txType")$*$txNo#string#System#[RT]Create_AR[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR4
```

- mapping [BTNC_01_01_02_Create_AR_Sell_In_From_OB](../../mappings/BTNC_01_01_02_Create_AR_Sell_In_From_OB.md) - จาก `-` → `Ar`
- mapping [GEN_PC_P_AR_01_Reference_to_Material](../../mappings/GEN_PC_P_AR_01_Reference_to_Material.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_AR_03_detailordernoMaterial_to_Reference](../../mappings/GEN_FI_P_AR_03_detailordernoMaterial_to_Reference.md) - จาก `-` → `Ar`
- mapping [GEN_FI_P_Update_AdjustVat_AR](../../mappings/GEN_FI_P_Update_AdjustVat_AR.md) - จาก `-` → `Ar`

## มุมมองเอกสารใน BP (bpbdview)

`API_SD_005_OUB_SELLIN.xml`

```
bpbd-view
  businessprocess name=API_SD_005_OUB_SELLIN
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_SD_005_OUB_SELLIN.xml`
- accept: roles `AUTOACTION_Auto_API_BTNC` → flow 1,300005
- accept: roles `AUTOACTION_autoactionrole` → flow 2,4,300005
- accept: roles `BS_by_system` → flow 2,4
- accept: roles `Super_API_SD_005_OUB_SELLIN_A1` → flow 300005,1
- accept: roles `Super_API_SD_005_OUB_SELLIN_A2` → flow 300005,2
- accept: roles `Super_API_SD_005_OUB_SELLIN_A4` → flow 300005,4
- accept: roles `Super_API_SD_005_OUB_SELLIN_A6` → flow 300005,6
- accept: roles `Super_SUPER_FLOW` → flow 1,300005,2,4,6

