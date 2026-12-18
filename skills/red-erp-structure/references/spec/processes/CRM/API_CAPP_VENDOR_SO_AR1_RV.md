# BP API_CAPP_VENDOR_SO_AR1_RV

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_CAPP_VENDOR_SO_AR1_RV.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== API_CAPP_VENDOR_SO_AR1_RV [null]
  [1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
  [3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
  [4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [5] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [6] ยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
  [7] สร้างใบรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [8] ยืนยันใบรับเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### MatchOrder_API_Create_AR1_From_SO

```
action-handler-ejbs name=MatchOrder_API_Create_AR1_From_SO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("parent_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_UPDATE_SO_Settlement","SaleorderFacade",::RED:DATAFROM::.getString("parent_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("parent_refdocno").equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_SO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("MatchOrder_Create_AR1_From_SO_API","ArFacade",$F.{"SaleorderFacade", $RETURN_EXEC.{"Update_SO"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_AR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("Update_DC_From_AR","DoccontrolFacade",::RED:DATAFROM::.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR1"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR1"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR1"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DoccontrolFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_DC_from_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR1"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR1"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_005_AR1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR1"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR1"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_AR1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_SO condition=![RT]returnactionmain[ERT].getString("parent_refdocno").equals("") facade=SaleorderFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("parent_refdocno")$*$model#model#setpredefinemodel#GEN_SD_UPDATE_SO_Settlement[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_AR1 facade=ArFacade parameter=model#model#setpredefinemodel#MatchOrder_Create_AR1_From_SO_API[RT]Update_SO[ERT]
  handler-ejb action=update actionname=Update_DC_from_AR condition=[RTV]Create_AR1[ERTV] != null [AND] [RT]Create_AR1[ERT].getProperty("txNo") != null facade=DoccontrolFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#Update_DC_From_AR[RT]Create_AR1[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_AR1 condition=[RTV]Create_AR1[ERTV] != null [AND] [RT]Create_AR1[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_AR1[ERT].getString("txType")$*$txNo#string#System#[RT]Create_AR1[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR1
```

- mapping [GEN_SD_UPDATE_SO_Settlement](../../mappings/GEN_SD_UPDATE_SO_Settlement.md) - จาก `-` → `Saleorder`
- mapping [MatchOrder_Create_AR1_From_SO_API](../../mappings/MatchOrder_Create_AR1_From_SO_API.md) - จาก `-` → `Ar`
- mapping [Update_DC_From_AR](../../mappings/Update_DC_From_AR.md) - จาก `-` → `Doccontrol`

### NAPP_TRADE_002_CREATE_RV

```
action-handler-ejbs name=NAPP_TRADE_002_CREATE_RV
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_API_OB_LOAD_AR3","ArFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_AR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("NAPP_FI_P_autoCreate_RV_by_AR","RvFacade",$F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AR1"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Load_AR1"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_RV_01_INIT_REFTAX_INV","RvFacade",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo"),$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_RV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=updateRV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_32_03_04_After_Update_RV","RvFacade",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo"),$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_RV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=updateRV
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
  handler-ejb action=update actionname=Load_AR1 facade=ArFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("flow_refdocno")$*$model#model#setpredefinemodel#GEN_API_OB_LOAD_AR3[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_RV condition=[RTV]Load_AR1[ERTV] != null [AND] [RT]Load_AR1[ERT].getProperty("txNo") != null facade=RvFacade parameter=model#model#setpredefinemodel#NAPP_FI_P_autoCreate_RV_by_AR[RT]Load_AR1[ERT]
  handler-ejb action=update actionname=updateRV condition=[RTV]Create_RV[ERTV] != null [AND] [RT]Create_RV[ERT].getProperty("txNo") != null facade=RvFacade parameter=oldTxNo#String#System#[RT]Create_RV[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_RV_01_INIT_REFTAX_INV[RT]Create_RV[ERT]
  handler-ejb action=update actionname=updateRV condition=[RTV]Create_RV[ERTV] != null [AND] [RT]Create_RV[ERT].getProperty("txNo") != null facade=RvFacade parameter=oldTxNo#String#System#[RT]Create_RV[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_32_03_04_After_Update_RV[RT]Create_RV[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_RV condition=[RTV]Create_RV[ERTV] != null [AND] [RT]Create_RV[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_RV[ERT].getString("txType")$*$txNo#string#System#[RT]Create_RV[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_006_RV
```

- mapping [GEN_API_OB_LOAD_AR3](../../mappings/GEN_API_OB_LOAD_AR3.md) - จาก `-` → `Ar`
- mapping [NAPP_FI_P_autoCreate_RV_by_AR](../../mappings/NAPP_FI_P_autoCreate_RV_by_AR.md) - จาก `-` → `Rv`
- mapping [GEN_FI_P_RV_01_INIT_REFTAX_INV](../../mappings/GEN_FI_P_RV_01_INIT_REFTAX_INV.md) - จาก `-` → `Rv`
- mapping [F_32_03_04_After_Update_RV](../../mappings/F_32_03_04_After_Update_RV.md) - จาก `-` → `Rv`

## มุมมองเอกสารใน BP (bpbdview)

`API_CAPP_VENDOR_SO_AR1_RV.xml`

```
bpbd-view
  businessprocess name=API_CAPP_VENDOR_SO_AR1_RV
```

`API_CAPP_VENDOR_SO_AR1_RV_NEW.xml`

```
bpbd-view
  businessprocess name=API_CAPP_VENDOR_SO_AR1_RV_NEW
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_CAPP_VENDOR_SO_AR1_RV.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,5,6,7,8,300006,300008,300009,3000011,3000012
- accept: roles `BS_by_system` → flow 3,5,6,7,8

