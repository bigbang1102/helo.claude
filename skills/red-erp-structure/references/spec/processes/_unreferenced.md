# predefine action / mapping ที่ไม่มี BP ไหนอ้างถึงโดยตรง

อาจถูกเรียกจาก JSP/Java/API หรือเป็นของเก่า — 316 action, 1093 mapping

## action api_sd_002_updatedc

```
action-handler-ejbs name=API_SD_002_UpdateDC
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"txNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"status_1",new String("active")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=changeStateParentSO parameter-list=txNo_1|status_1 orderno=2 returnkey=changeStateParent
```

## action btnc_01_02_01_create_ar4

```
action-handler-ejbs name=BTNC_01_02_01_Create_AR4
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_01_02_Create_AR4_From_OB","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("movementTypeCode").equals("OB-04") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("OB-05") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("OB-08")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_AR4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_08_Update_AR_Reference_to_Material","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR4"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_AR4_MaterialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AR_03_detailordernoMaterial_to_Reference","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR4"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR4"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_referenceItem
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
```

## action btnc_01_02_01_create_ar_sell_out

```
action-handler-ejbs name=BTNC_01_02_01_Create_AR_Sell_Out
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_02_01_Create_AR_Sell_Out_From_OB","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_08_Update_AR_Reference_to_Material","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_AR_MaterialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_FI_005_AR3")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txType").equals("AR3")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_AR3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_005_AR4")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txType").equals("AR4")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_AR4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AR_03_detailordernoMaterial_to_Reference","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR"}.getProperty("refTxNo")}.getString("txType").equals("AR4")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=update_referenceItem
```

## action btnc_01_02_02_create_new_rv

```
action-handler-ejbs name=BTNC_01_02_02_Create_new_RV
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_02_03_Create_RV_From_AR","RvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_006_RV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_RV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=ChangeStateNewPI_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"predefinemodel_3",red.mapping.Model2ModelUtil.setpredefine("BTNC_01_04_02_Create_RV_From_webservice",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=::RED:USEFACADE:: action=update parameter-list=oldTxNo_3|predefinemodel_3 orderno=4 returnkey=Create_DC_from_RV
```

## action btnc_01_02_02_create_rv

```
action-handler-ejbs name=BTNC_01_02_02_Create_RV
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_02_03_Create_RV_From_AR","RvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_006_RV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_RV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=ChangeStateNewPI_RV
```

## action btnc_01_02_02_new_create_ar3

```
action-handler-ejbs name=BTNC_01_02_02_New_Create_AR3
  industry-sector ⇒ BTNC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_02_02_Create_AR3_From_OB","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("movementTypeCode").equals("OB-03") || ::RED:DATAFROM::.getProperty("movementTypeCode").equals("OB-09")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_AR3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_08_Update_AR_Reference_to_Material","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_AR3_MaterialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AR_03_detailordernoMaterial_to_Reference","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_referenceItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_005_AR3")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR3"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_AR3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_02_02_Create_AR3","DoccontrolFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR3"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DoccontrolFacade action=create parameter-list=model_5 orderno=6 returnkey=Create_AR3_From_DC
```

## action create_rv_ap5_api

```
action-handler-ejbs name=Create_RV_AP5_API
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_API_IB_LOAD_AP3","ApFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_AP5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("Create_RV_AP5_API","RvFacade",$F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_RV_01_INIT_REFTAX_INV","RvFacade",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo"),$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_32_03_04_After_Update_RV","RvFacade",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo"),$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_FI_006_RV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=ChangeStateNewPI_RV
```

## action crm_track_cuscontact

```
action-handler-ejbs name=CRM_TRACK_CUSCONTACT
  industry-sector ⇒ CRM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("cus_code")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_Customerinter_Update_From_CUSCONTACT","CustomerinterFacade",::RED:DATAFROM::.getProperty("cus_code"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=CustomerinterFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateCustomerinter
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_CUSFORM_Update_From_CUSCONTACT","FormcustomerFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=FormcustomerFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=UpdateFormCustomer
```

## action crm_track_cusform_create

```
action-handler-ejbs name=CRM_TRACK_CUSFORM_Create
  industry-sector ⇒ CRM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_Customerinter_AutoCreate_From_CUSFORM","CustomerinterFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=CustomerinterFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Customerinter
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_CUSCONTACT_AutoCreate_From_CUSUPDATE","FormcontactinterFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("doc_contact_detail") != null && !::RED:DATAFROM::.getProperty("doc_contact_detail").trim().equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=FormcontactinterFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_CusContact
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"FormcontactinterFacade", $RETURN_EXEC.{"Create_CusContact"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_CusContact"} != null && $F.{"FormcontactinterFacade", $RETURN_EXEC.{"Create_CusContact"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateCusContact
```

## action crm_track_cussubmit_accept

```
action-handler-ejbs name=CRM_TRACK_CUSSubmit_Accept
  industry-sector ⇒ CRM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_CUSFORM_Update_From_CUSSUBMIT","FormcustomerFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=FormcustomerFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_CusForm
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::,"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateCusForm
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"FormcustomerFacade", $RETURN_EXEC.{"Update_CusForm"}.getProperty("refTxNo")}.getProperty("cus_code")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_Customerinter_Update_From_CUSSUBMIT","CustomerinterFacade",$F.{"FormcustomerFacade", $RETURN_EXEC.{"Update_CusForm"}.getProperty("refTxNo")}.getProperty("cus_code"),$F.{"FormcustomerFacade", $RETURN_EXEC.{"Update_CusForm"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=CustomerinterFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=UpdateCustomerinter
```

## action crm_track_cussubmit_cancel

```
action-handler-ejbs name=CRM_TRACK_CUSSubmit_Cancel
  industry-sector ⇒ CRM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("active")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateCusForm
```

## action crm_track_cussubmit_create

```
action-handler-ejbs name=CRM_TRACK_CUSSubmit_Create
  industry-sector ⇒ CRM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_CUSSUBMIT_Update_Destination_Owner","FormsubmitFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=FormsubmitFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateFormSubmit_DestinationRole
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::,"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateCusForm
```

## action crm_track_custrans

```
action-handler-ejbs name=CRM_TRACK_CUSTrans
  industry-sector ⇒ CRM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_CUSFORM_Update_From_CUSTRANS","FormcustomerFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=FormcustomerFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_CusForm
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"FormcustomerFacade", $RETURN_EXEC.{"Update_CusForm"}.getProperty("refTxNo")}.getProperty("cus_code")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_Customerinter_Update_From_CUSTRANS","CustomerinterFacade",$F.{"FormcustomerFacade", $RETURN_EXEC.{"Update_CusForm"}.getProperty("refTxNo")}.getProperty("cus_code"),$F.{"FormcustomerFacade", $RETURN_EXEC.{"Update_CusForm"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=CustomerinterFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Customerinter
```

## action crm_track_cusupdate

```
action-handler-ejbs name=CRM_TRACK_CUSUpdate
  industry-sector ⇒ CRM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("cus_code")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_Customerinter_Update_From_CUSUPDATE","CustomerinterFacade",::RED:DATAFROM::.getProperty("cus_code"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=CustomerinterFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateCustomerinter
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_CUSFORM_Update_From_CUSUPDATE","FormcustomerFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=FormcustomerFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=UpdateCusForm
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_CUSCONTACT_AutoCreate_From_CUSUPDATE","FormcontactinterFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("doc_contact_detail") != null && !::RED:DATAFROM::.getProperty("doc_contact_detail").trim().equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=FormcontactinterFacade action=create parameter-list=model_3 orderno=4 returnkey=Create_CusContact
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"FormcontactinterFacade", $RETURN_EXEC.{"Create_CusContact"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_CusContact"} != null && $F.{"FormcontactinterFacade", $RETURN_EXEC.{"Create_CusContact"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeStateCusContact
```

## action crm_track_cusupload_verify

```
action-handler-ejbs name=CRM_TRACK_CUSUpload_Verify
  industry-sector ⇒ CRM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_CUSUPLOAD_Update_Verify","FormuploadFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=FormuploadFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateVerify
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_CUSFORM_Update_From_CUSUPLOAD","FormcustomerFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=FormcustomerFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=UpdateFormCustomer
```

## action crm_track_jobassign_create

```
action-handler-ejbs name=CRM_TRACK_JobAssign_Create
  industry-sector ⇒ CRM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_JobAssign_Update_Destination_Owner","JobassignFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=JobassignFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_DestinationRole
```

## action crm_track_reminder_from_fromcontactinter

```
action-handler-ejbs name=CRM_TRACK_Reminder_From_Fromcontactinter
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_Reminder_Create_From_Formcontactinter_1","ReminderFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReminderItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ReminderFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateReminder_1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_Reminder_Create_From_Formcontactinter_2","ReminderFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ReminderFacade action=create parameter-list=model_2 orderno=3 returnkey=CreateReminder_2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.getModels("ReminderFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("new")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateReminder
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_Formcontactinter_Update_Reminder_Status","FormcontactinterFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReminderItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=FormcontactinterFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=UpdateFormcontactinter
```

## action crm_track_reminder_from_fromupdate

```
action-handler-ejbs name=CRM_TRACK_Reminder_From_Fromupdate
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_Reminder_Create_From_Formupdate","ReminderFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReminderItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ReminderFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateReminder
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_Reminder_Create_From_Formupdate_2","ReminderFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("doc_contact_detail") != null && !::RED:DATAFROM::.getProperty("doc_contact_detail").trim().equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ReminderFacade action=create parameter-list=model_2 orderno=3 returnkey=CreateReminder_2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.getModels("ReminderFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("new")}
    and-condition
      condition ⇒ $F.getModels("ReminderFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateReminder
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_Formupdate_Update_Reminder_Status","FormupdateFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReminderItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=FormupdateFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=UpdateFormupdate 
```

## action crm_track_reminder_from_jobsubmit

```
action-handler-ejbs name=CRM_TRACK_Reminder_From_JobSubmit
  industry-sector ⇒ TRACK
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_Reminder_Create_From_JobAssign","ReminderFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReminderItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ReminderFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateReminder
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("ReminderFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReminderItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateReminder
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("CRM_TRACK_P_Formsubmit_Update_Reminder_Status","FormsubmitFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReminderItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=FormsubmitFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=UpdateFormsubmit
```

## action f17_01_checkconfigcostingprocedure

```
action-handler-ejbs name=F17_01_CheckConfigCostingProcedure
  action-handler-ejbs
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=repost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=Debit
  action-handler-ejbs
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=repost_None2Begin parameter-list=pendmodels_2 orderno=3 returnkey=RED_144721755706324
```

## action f_31_02_04_update_notrefunditem

```
action-handler-ejbs name=F_31_02_04_Update_NotRefundItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_04_Update_NotRefundItem","PurchasetaxinvoiceFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=notRefund PTX
```

## action f_32_02_05_create_stx_by_ar_notref

```
action-handler-ejbs name=F_32_02_05_Create_STX_BY_AR_notRef
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_05_Create_STX_BY_AR_notRef","SalestaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") && ::RED:DATAFROM::.getProperty("ReferenceItem").size()==0 && ::RED:DATAFROM::.getDouble("netamount_after_vat")>0 && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=createSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_008_Sales_TaxInvoice")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") && ::RED:DATAFROM::.getProperty("ReferenceItem").size()==0 && ::RED:DATAFROM::.getDouble("netamount_after_vat")>0 && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=auto STX by Matitem flow
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_SET_INVOICE_RV_FROM_AP","ArFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") && ::RED:DATAFROM::.getProperty("ReferenceItem").size()==0 && ::RED:DATAFROM::.getDouble("netamount_after_vat")>0 && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_invoiceItem_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_65_08_Update_AdjustVat_STX","SalestaxinvoiceFacade",$F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") && ::RED:DATAFROM::.getProperty("ReferenceItem").size()==0 && ::RED:DATAFROM::.getDouble("netamount_after_vat")>0 && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=adjust_vat
```

## action f_32_02_06_set_ar_invoiceitem

```
action-handler-ejbs name=F_32_02_06_set_AR_InvoiceItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_06_set_AR_InvoiceItem","ArFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("AR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=setARInvoice
```

## action f_32_02_19_create_stx_by_ar_list

```
action-handler-ejbs name=F_32_02_19_Create_STX_By_AR_List
  industry-sector ⇒ STX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_13_Create_STX_By_AR_List","SalestaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_008_Sales_TaxInvoice")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=ChangeState_STX
```

## action f_32_03_03_create_rv_from_stm

```
action-handler-ejbs name=F_32_03_03_Create_RV_from_STM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_36_01_06_Update_FIFO_PaymentAmount_to_APPrepaid_STM","SettlementFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARPrepaidItem").size()>0 && ::RED:DATAFROM::.getProperty("APPrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SettlementFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_STM_AP1_SettleAmount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_32_03_03_Create_RV_from_STM","RvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0 && ::RED:DATAFROM::.getProperty("ReceiveItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("success1")}
      process ⇒ $P..{"bpName_3",new String("GEN_FI_006_RV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_RV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateFlowRV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_12_Create_STX_From_STM","SalestaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=create parameter-list=model_4 orderno=5 returnkey=Create_STX
```

## action f_36_05_01_update_prepaiditem_undo

```
action-handler-ejbs name=F_36_05_01_Update_PrepaidItem_UNDO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_01_Update_Payamount_UNDO","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateSTX_payamount_header
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\") && $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")}
      process ⇒ $P..{"state_2",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("netamount_after_vat")==(::RED:DATAFROM::.getDouble("prepaid_amount"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=state_STX
```

## action f_59_06_creategltxprofit

```
action-handler-ejbs name=F_59_06_CreateGltxprofit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_59_06_CreateGltxprofit","GltxprofitFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxprofitFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltxprofit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxprofitFacade", $RETURN_EXEC.{"Create_Gltxprofit"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltxprofit"} != null && $F.{"GltxprofitFacade", $RETURN_EXEC.{"Create_Gltxprofit"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeState_Gltxcenter
```

## action f_67_01_01_update_asset_depreciation

```
action-handler-ejbs name=F_67_01_01_Update_Asset_Depreciation
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("DepreciationAssetItem").groupBy("assetsCode"),"assetsCode:code:key","!$ITEM.{\"assetsCode\"}.equals(\"\") && $ITEM.{\"depreciation_amount\"}>0")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_67_01_02_Update_AssetDepreciation","AssetsFacade",LIST(::RED:DATAFROM::.getProperty("DepreciationAssetItem").groupBy("assetsCode"),"assetsCode:code:key","!$ITEM.{\"assetsCode\"}.equals(\"\") && $ITEM.{\"depreciation_amount\"}>0"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=AssetsFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateAsset_Period_Depreciation
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("DepreciationAssetItem").groupBy("assetsCode"),"assetsCode:code:key","!$ITEM.{\"assetsCode\"}.equals(\"\") && $ITEM.{\"depreciation_amount\"}>0")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_67_01_03_Update_AssetDepreciation_Summary","AssetsFacade",LIST(::RED:DATAFROM::.getProperty("DepreciationAssetItem").groupBy("assetsCode"),"assetsCode:code:key","!$ITEM.{\"assetsCode\"}.equals(\"\") && $ITEM.{\"depreciation_amount\"}>0"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=AssetsFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=UpdateAsset_Depreciation_Summary
```

## action ft_19_04_01_stocktransitprocedurepost_gr_gi

```
action-handler-ejbs name=FT_19_04_01_StockTransitProcedurePost_GR_GI
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("MacosttransitupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("MacosttransitFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("MacosttransitupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("MacosttransitMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_17_05_01_CreateMCTU_Revert_GR_GI")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_17_04_01_CreateMCTU_GR_GI")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("movementtypeCode").equals("GI-09") || ::RED:DATAFROM::.getProperty("movementtypeCode").equals("GR-09"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1 orderno=2 returnkey=Macosttransit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("StcosttransitupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("StcosttransitFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("StcosttransitupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("StcosttransitMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_18_05_01_CreateSCTU_Revert_GR_GI")}
      process ⇒ $P..{"aPredefineNamePost_2",new String("F_18_04_01_CreateSCTU_GR_GI")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("movementtypeCode").equals("GI-09") || ::RED:DATAFROM::.getProperty("movementtypeCode").equals("GR-09"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2|aPredefineNamePost_2 orderno=3 returnkey=Stcosttransit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",$P.clone()}
      process ⇒ $P..{"actionmainMD_3",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_3",new String("StocktransitupdateFacade")}
      process ⇒ $P..{"aPostingFacade_3",new String("PoststocktransitFacade")}
      process ⇒ $P..{"aPostingMapFrom_3",new String("StocktransitupdateModel")}
      process ⇒ $P..{"aPostingMapTo_3",new String("PoststocktransitMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_3",new String("F_19_05_01_CreateSTTU_Revert_GR_GI")}
      process ⇒ $P..{"aPredefineNameRevert_3",new String("F_19_04_01_CreateSTTU_GR_GI")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("movementtypeCode").equals("GI-09") || ::RED:DATAFROM::.getProperty("movementtypeCode").equals("GR-09"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_3|actionmainMD_3|aPostTxFacade_3|aPostingFacade_3|aPostingMapFrom_3|aPostingMapTo_3|aPredefineNamePost_3|aPredefineNameRevert_3 orderno=4 returnkey=Poststocktransit
```

## action ft_19_04_01_stocktransitprocedurepost_gr_gi 

```
action-handler-ejbs name=FT_19_04_01_StockTransitProcedurePost_GR_GI 
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("MacosttransitupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("MacosttransitFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("MacosttransitupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("MacosttransitMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_17_05_01_CreateMCTU_Revert_GR_GI")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_17_04_01_CreateMCTU_GR_GI")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("movementtypeCode").equals("GI-09") || ::RED:DATAFROM::.getProperty("movementtypeCode").equals("GR-09"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1 orderno=2 returnkey=Macosttransit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("StcosttransitupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("StcosttransitFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("StcosttransitupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("StcosttransitMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_18_05_01_CreateSCTU_Revert_GR_GI")}
      process ⇒ $P..{"aPredefineNamePost_2",new String("F_18_04_01_CreateSCTU_GR_GI")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("movementtypeCode").equals("GI-09") || ::RED:DATAFROM::.getProperty("movementtypeCode").equals("GR-09"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2|aPredefineNamePost_2 orderno=3 returnkey=Stcosttransit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",$P.clone()}
      process ⇒ $P..{"actionmainMD_3",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_3",new String("StocktransitupdateFacade")}
      process ⇒ $P..{"aPostingFacade_3",new String("PoststocktransitFacade")}
      process ⇒ $P..{"aPostingMapFrom_3",new String("StocktransitupdateModel")}
      process ⇒ $P..{"aPostingMapTo_3",new String("PoststocktransitMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_3",new String("F_19_05_01_CreateSTTU_Revert_GR_GI")}
      process ⇒ $P..{"aPredefineNameRevert_3",new String("F_19_04_01_CreateSTTU_GR_GI")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("movementtypeCode").equals("GI-09") || ::RED:DATAFROM::.getProperty("movementtypeCode").equals("GR-09"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_3|actionmainMD_3|aPostTxFacade_3|aPostingFacade_3|aPostingMapFrom_3|aPostingMapTo_3|aPredefineNamePost_3|aPredefineNameRevert_3 orderno=4 returnkey=Poststocktransit
```

## action ft_19_04_02_stockprocedurepost_adjuststock

```
action-handler-ejbs name=FT_19_04_02_StockProcedurePost_Adjuststock
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("StockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PoststockFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("StockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PoststockMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_19_05_02_CreateSTU_Revert_Adjuststock")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_19_04_02_CreateSTU_Adjuststock")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNamePost_1|aPredefineNameRevert_1 orderno=2 returnkey=Poststock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("StockcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("PoststockcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("StockcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("PoststockcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_2",new String("F_19_05_02_CreateSTCU_Revert_Adjuststock")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_19_04_02_CreateSTCU_Adjuststock")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",::RED:DATAFROM::.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNamePost_2|aPredefineNameRevert_2 orderno=3 returnkey=PoststockCompany
```

## action ft_19_04_03_stockprocedurepost_transferstock

```
action-handler-ejbs name=FT_19_04_03_StockProcedurePost_Transferstock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("StockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PoststockFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("StockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PoststockMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_19_05_03_CreateSTU_Revert_Transferstock")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_19_04_03_CreateSTU_Transferstock")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1 orderno=2 returnkey=Poststock
```

## action ft_19_04_04_costingcompanyprocedurepost_pricechange

```
action-handler-ejbs name=FT_19_04_04_CostingCompanyProcedurePost_Pricechange
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("MacostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("MacostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("MacostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("MacostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_17_05_02_CreateMCCU_Revert_Pricechange")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_17_04_02_CreateMCCU_Pricechange")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",::RED:DATAFROM::.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) && red.plugin.core.CoreFunction.checkConfirmPricechange(::RED:DATAFROM::)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1 orderno=2 returnkey=MA_COST_COMPANY
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("StcostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("StcostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("StcostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("StcostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_18_05_02_CreateSCCU_Revert_Pricechange")}
      process ⇒ $P..{"aPredefineNamePost_2",new String("F_18_04_02_CreateSCCU_Pricechange")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",::RED:DATAFROM::.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) && red.plugin.core.CoreFunction.checkConfirmPricechange(::RED:DATAFROM::)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2|aPredefineNamePost_2 orderno=3 returnkey=ST_COST_COMPANY
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST( $F.getModels( "PricechangeFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("wait")}
    and-condition
      condition ⇒ !red.plugin.core.CoreFunction.checkConfirmPricechange(::RED:DATAFROM::)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=change_state_prc
```

## action ft_19_04_04_costingprocedurepost_pricechange

```
action-handler-ejbs name=FT_19_04_04_CostingProcedurePost_Pricechange
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("MacostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("MacostFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("MacostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("MacostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_17_05_02_CreateMCU_Revert_Pricechange")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_17_04_02_CreateMCU_Pricechange")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) && red.plugin.core.CoreFunction.checkConfirmPricechange(::RED:DATAFROM::)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1 orderno=2 returnkey=MACost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("StcostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("StcostFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("StcostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("StcostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_18_05_02_CreateSCU_Revert_Pricechange")}
      process ⇒ $P..{"aPredefineNamePost_2",new String("F_18_04_02_CreateSCU_Pricechange")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY")) && red.plugin.core.CoreFunction.checkConfirmPricechange(::RED:DATAFROM::)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2|aPredefineNamePost_2 orderno=3 returnkey=STCost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST( $F.getModels( "PricechangeFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("wait")}
    and-condition
      condition ⇒ !red.plugin.core.CoreFunction.checkConfirmPricechange(::RED:DATAFROM::)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=change_state_prc
```

## action ft_19_05_01_stocktransitprocedurepost_undo_gr_gi

```
action-handler-ejbs name=FT_19_05_01_StockTransitProcedurePost_Undo_GR_GI
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("MacosttransitupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("MacosttransitFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("MacosttransitupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("MacosttransitMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_17_05_01_CreateMCTU_Revert_GR_GI")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("movementtypeCode").equals("GI-09") || ::RED:DATAFROM::.getProperty("movementtypeCode").equals("GR-09"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=Macosttransit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("StcosttransitupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("StcosttransitFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("StcosttransitupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("StcosttransitMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_18_05_01_CreateSCTU_Revert_GR_GI")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("movementtypeCode").equals("GI-09") || ::RED:DATAFROM::.getProperty("movementtypeCode").equals("GR-09"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2 orderno=3 returnkey=Stcosttransit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",$P.clone()}
      process ⇒ $P..{"actionmainMD_3",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_3",new String("StocktransitupdateFacade")}
      process ⇒ $P..{"aPostingFacade_3",new String("PoststocktransitFacade")}
      process ⇒ $P..{"aPostingMapFrom_3",new String("StocktransitupdateModel")}
      process ⇒ $P..{"aPostingMapTo_3",new String("PoststocktransitMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_3",new String("F_19_05_01_CreateSTTU_Revert_GR_GI")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("movementtypeCode").equals("GI-09") || ::RED:DATAFROM::.getProperty("movementtypeCode").equals("GR-09"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_3|actionmainMD_3|aPostTxFacade_3|aPostingFacade_3|aPostingMapFrom_3|aPostingMapTo_3|aPredefineNamePost_3 orderno=4 returnkey=Poststocktransit
```

## action ft_19_05_02_stockprocedurepost_undo_adjuststock

```
action-handler-ejbs name=FT_19_05_02_StockProcedurePost_Undo_Adjuststock
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("StockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PoststockFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("StockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PoststockMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_19_05_02_CreateSTU_Revert_Adjuststock")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=Poststock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("StockcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("PoststockcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("StockcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("PoststockcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_2",new String("F_19_05_02_CreateSTCU_Revert_Adjuststock")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",::RED:DATAFROM::.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNamePost_2 orderno=3 returnkey=PoststockCompany
```

## action ft_19_05_03_stockprocedurepost_undo_transferstock

```
action-handler-ejbs name=FT_19_05_03_StockProcedurePost_Undo_Transferstock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("StockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PoststockFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("StockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PoststockMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_19_05_03_CreateSTU_Revert_Transferstock")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=Poststock
```

## action ft_19_05_04_costingcompanyprocedurepost_undo_pricechange

```
action-handler-ejbs name=FT_19_05_04_CostingCompanyProcedurePost_Undo_Pricechange
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("MacostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("MacostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("MacostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("MacostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_17_05_02_CreateMCCU_Revert_Pricechange")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",::RED:DATAFROM::.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=MA_COST_COMPANY
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("StcostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("StcostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("StcostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("StcostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_18_05_02_CreateSCCU_Revert_Pricechange")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",::RED:DATAFROM::.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2 orderno=3 returnkey=ST_COST_COMPANY
```

## action ft_19_05_04_costingcompanyprocedurepost_undo_pricechange_aj

```
action-handler-ejbs name=FT_19_05_04_CostingCompanyProcedurePost_Undo_Pricechange_AJ
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("PricechangeFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_P_LoadPRC","PricechangeFacade",$F.getModel("PricechangeFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select txno from pricechangepricechange a where a.status="+red.kernel.dao.SQLTools.SQLString("success")+" and a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PricechangeFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadPRC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",$F.{"PricechangeFacade", $RETURN_EXEC.{"LoadPRC"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_2",new String("MacostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("MacostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("MacostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("MacostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_17_05_02_CreateMCCU_Revert_Pricechange")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadPRC"} != null && $F.{"PricechangeFacade", $RETURN_EXEC.{"LoadPRC"}.getProperty("refTxNo")}.getProperty("txNo") != null && !(::RED:DATAFROM::.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",::RED:DATAFROM::.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2 orderno=3 returnkey=MA_COST_COMPANY
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",$P.clone()}
      process ⇒ $P..{"actionmainMD_3",$F.{"PricechangeFacade", $RETURN_EXEC.{"LoadPRC"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_3",new String("StcostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_3",new String("StcostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_3",new String("StcostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_3",new String("StcostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_3",new String("F_18_05_02_CreateSCCU_Revert_Pricechange")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadPRC"} != null && $F.{"PricechangeFacade", $RETURN_EXEC.{"LoadPRC"}.getProperty("refTxNo")}.getProperty("txNo") != null && !(::RED:DATAFROM::.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",::RED:DATAFROM::.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_3|actionmainMD_3|aPostTxFacade_3|aPostingFacade_3|aPostingMapFrom_3|aPostingMapTo_3|aPredefineNameRevert_3 orderno=4 returnkey=ST_COST_COMPANY
```

## action ft_19_05_04_costingprocedurepost_undo_pricechange

```
action-handler-ejbs name=FT_19_05_04_CostingProcedurePost_Undo_Pricechange
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("MacostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("MacostFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("MacostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("MacostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_17_05_02_CreateMCU_Revert_Pricechange")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=MACost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("StcostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("StcostFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("StcostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("StcostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_18_05_02_CreateSCU_Revert_Pricechange")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2 orderno=3 returnkey=STCost
```

## action ft_19_05_04_costingprocedurepost_undo_pricechange_aj

```
action-handler-ejbs name=FT_19_05_04_CostingProcedurePost_Undo_Pricechange_AJ
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("PricechangeFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_P_LoadPRC","PricechangeFacade",$F.getModel("PricechangeFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select txno from pricechangepricechange a where a.status="+red.kernel.dao.SQLTools.SQLString("success")+" and a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PricechangeFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadPRC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",$F.{"PricechangeFacade", $RETURN_EXEC.{"LoadPRC"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_2",new String("MacostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("MacostFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("MacostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("MacostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_17_05_02_CreateMCU_Revert_Pricechange")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadPRC"} != null && $F.{"PricechangeFacade", $RETURN_EXEC.{"LoadPRC"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2 orderno=3 returnkey=MACost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",$P.clone()}
      process ⇒ $P..{"actionmainMD_3",$F.{"PricechangeFacade", $RETURN_EXEC.{"LoadPRC"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_3",new String("StcostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_3",new String("StcostFacade")}
      process ⇒ $P..{"aPostingMapFrom_3",new String("StcostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_3",new String("StcostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_3",new String("F_18_05_02_CreateSCU_Revert_Pricechange")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadPRC"} != null && $F.{"PricechangeFacade", $RETURN_EXEC.{"LoadPRC"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_3|actionmainMD_3|aPostTxFacade_3|aPostingFacade_3|aPostingMapFrom_3|aPostingMapTo_3|aPredefineNameRevert_3 orderno=4 returnkey=STCost
```

## action ft_19_06_creategi_from_outbound_nonstock

```
action-handler-ejbs name=FT_19_06_CreateGI_From_Outbound_Nonstock
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_17_09_Update_Outbound_Stocktype_Stockstatus","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateOB1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_06_CreateGI_From_Outbound_(Nonstock)","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gi","GI-25") && red.plugin.core.CoreFunction.F19_02_CheckConfigCreateGIGRNonStockByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_2 orderno=3 returnkey=createGI_Non
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GiFacade", $RETURN_EXEC.{"createGI_Non"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_Update_GI_AfterCreate","GiFacade",$F.{"GiFacade", $RETURN_EXEC.{"createGI_Non"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GiFacade", $RETURN_EXEC.{"createGI_Non"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGI_Non"} != null && $F.{"GiFacade", $RETURN_EXEC.{"createGI_Non"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=updateGI_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GiFacade", $RETURN_EXEC.{"createGI_Non"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GiFacade", $RETURN_EXEC.{"createGI_Non"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_MM_002_GI")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGI_Non"} != null && $F.{"GiFacade", $RETURN_EXEC.{"createGI_Non"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=createFlowGI
```

## action ft_19_07_creategr_from_outbound_nonstock

```
action-handler-ejbs name=FT_19_07_CreateGR_From_Outbound_Nonstock
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_19_07_CreateGR_From_Outbound_(Nonstock)","GrFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gr","GR-25") && red.plugin.core.CoreFunction.F19_02_CheckConfigCreateGIGRNonStockByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_1 orderno=2 returnkey=createGR_Non
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GrFacade", $RETURN_EXEC.{"createGR_Non"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_13_Update_GR_AfterCreate_OB5","GrFacade",$F.{"GrFacade", $RETURN_EXEC.{"createGR_Non"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GrFacade", $RETURN_EXEC.{"createGR_Non"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR_Non"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR_Non"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=updateGR_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GrFacade", $RETURN_EXEC.{"createGR_Non"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_19_14_Update_Sum_GR_AfterCreate_OB5","GrFacade",$F.{"GrFacade", $RETURN_EXEC.{"createGR_Non"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GrFacade", $RETURN_EXEC.{"createGR_Non"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR_Non"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR_Non"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_sum_headerGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GrFacade", $RETURN_EXEC.{"createGR_Non"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GrFacade", $RETURN_EXEC.{"createGR_Non"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_MM_001_GR")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR_Non"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR_Non"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=createFlowGR
```

## action ft_19_09_01_creategoldavagasprocess_undo

```
action-handler-ejbs name=FT_19_09_01_CreateGoldavaGASProcess_undo
  industry-sector ⇒ TradeX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_01_GX_CREATE_GAS_Revert","GoldavastockFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("GR-46") && red.util.script.REDScriptCalculate.getQueryData($F, "select txno from goldavastockgoldavastock where movementtypecode="+red.kernel.dao.SQLTools.SQLString("GAS-01")+" and status="+red.kernel.dao.SQLTools.SQLString("success")+" and flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldavastockFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_GAS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GoldavastockFacade", $RETURN_EXEC.{"Create_GAS"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_01_GX_Update_GAS_AfterCreate","GoldavastockFacade",$F.{"GoldavastockFacade", $RETURN_EXEC.{"Create_GAS"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GoldavastockFacade", $RETURN_EXEC.{"Create_GAS"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_GAS"} != null && $F.{"GoldavastockFacade", $RETURN_EXEC.{"Create_GAS"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldavastockFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GoldavastockFacade", $RETURN_EXEC.{"Create_GAS"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GoldavastockFacade", $RETURN_EXEC.{"Create_GAS"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_GOLDX_001_GAS")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_GAS"} != null && $F.{"GoldavastockFacade", $RETURN_EXEC.{"Create_GAS"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_GAS
```

## action ft_19_09_01_creategoldavagasprocessgi_undo

```
action-handler-ejbs name=FT_19_09_01_CreateGoldavaGASProcessGI_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_01_GX_CREATE_GAS_GI_Revert","GoldavastockFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("GI-48") && red.util.script.REDScriptCalculate.getQueryData($F, "select txno from goldavastockgoldavastock where movementtypecode="+red.kernel.dao.SQLTools.SQLString("GAS-02")+" and status="+red.kernel.dao.SQLTools.SQLString("success")+" and flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldavastockFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_GAS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GoldavastockFacade", $RETURN_EXEC.{"Create_GAS"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_01_GX_Update_GAS_AfterCreate_GI","GoldavastockFacade",$F.{"GoldavastockFacade", $RETURN_EXEC.{"Create_GAS"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GoldavastockFacade", $RETURN_EXEC.{"Create_GAS"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_GAS"} != null && $F.{"GoldavastockFacade", $RETURN_EXEC.{"Create_GAS"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldavastockFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GoldavastockFacade", $RETURN_EXEC.{"Create_GAS"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GoldavastockFacade", $RETURN_EXEC.{"Create_GAS"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_GOLDX_001_GAS")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_GAS"} != null && $F.{"GoldavastockFacade", $RETURN_EXEC.{"Create_GAS"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_GAS
```

## action ft_19_09_01_creategoldpaidgpsprocess

```
action-handler-ejbs name=FT_19_09_01_CreateGoldpaidGPSProcess
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("parent_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("Load_SO_From_RV","SaleorderFacade",::RED:DATAFROM::.getString("parent_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("RV-29")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_SO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_01_GX_CREATE_GPS","GoldpaidstockFacade",$F.{"SaleorderFacade", $RETURN_EXEC.{"Load_SO"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_SO"} != null && $F.{"SaleorderFacade", $RETURN_EXEC.{"Load_SO"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldpaidstockFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_GPS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_01_GX_Update_GPS_AfterCreate","GoldpaidstockFacade",$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_GPS"} != null && $F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldpaidstockFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_GOLDX_001_GPS")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_GPS"} != null && $F.{"GoldpaidstockFacade", $RETURN_EXEC.{"Create_GPS"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_GPS
```

## action ft_19_12_01_goldavastockprocedurepost_undo

```
action-handler-ejbs name=FT_19_12_01_GoldavastockProcedurePost_Undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("wait_cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_1|state_1 orderno=2 returnkey=cancel_wait_goldPaidstock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("GoldavastockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("PostgoldavastockFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("GoldavastockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("PostgoldavastockMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_2",new String("F_19_12_01_CreateGASU_Revert_Goldavastock")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNamePost_2 orderno=3 returnkey=UnpostGoldavastock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_3|state_3 orderno=4 returnkey=cancelGoldavastock
```

## action ft_19_12_01_golddepstockprocedurepost_undo

```
action-handler-ejbs name=FT_19_12_01_GolddepstockProcedurePost_Undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("wait_cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_1|state_1 orderno=2 returnkey=cancel_wait_goldPaidstock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("GolddepstockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("PostgolddepstockFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("GolddepstockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("PostgolddepstockMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_2",new String("F_19_12_01_CreateGDSU_Revert_Golddepstock")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNamePost_2 orderno=3 returnkey=UnpostGolddepstock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_3|state_3 orderno=4 returnkey=cancelGolddepstock
```

## action ft_19_12_01_goldpaidstockprocedurepost_undo

```
action-handler-ejbs name=FT_19_12_01_GoldpaidstockProcedurePost_Undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("wait_cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_1|state_1 orderno=2 returnkey=cancel_wait_goldPaidstock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("GoldpaidstockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("PostgoldpaidstockFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("GoldpaidstockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("PostgoldpaidstockMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_2",new String("F_19_12_01_CreateGPSU_Revert_Goldpaidstock")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNamePost_2 orderno=3 returnkey=UnpostGoldpaidstock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_3|state_3 orderno=4 returnkey=cancelGoldpaidstock
```

## action ft_19_16__creategi_from_gr_wip

```
action-handler-ejbs name=FT_19_16__CreateGI_From_GR_WIP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(QUERYDATA("select c.txno as FLOW_REFDOCNO from grgr c where c.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and c.status= "+red.kernel.dao.SQLTools.SQLString("success")+" GROUP BY c.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_Load_GR1_By_WIP","GrFacade",LIST(QUERYDATA("select c.txno as FLOW_REFDOCNO from grgr c where c.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and c.status= "+red.kernel.dao.SQLTools.SQLString("success")+" GROUP BY c.txno",""),"FLOW_REFDOCNO:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=loadGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_CREATE_GI_By_GR_WIP","GiFacade",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"loadGR"} != null && $F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_2 orderno=3 returnkey=createGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_Update_GI_AfterCreate","GiFacade",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGI"} != null && $F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=updateGI_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_MM_002_GI")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGI"} != null && $F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=changeState
```

## action ft_31_01_05_update_ap1_settleamount_from_stm

```
action-handler-ejbs name=FT_31_01_05_Update_AP1_SettleAmount_From_STM
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("APPrepaidItem"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AP1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_31_01_05_Update_AP1_from_STM","ApFacade",LIST(::RED:DATAFROM::.getProperty("APPrepaidItem"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AP1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APPrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_AP1_SettleAmount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("APPrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APPrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeState_AP1
```

## action ft_31_01_05_update_ap1_settleamount_from_stm_undo

```
action-handler-ejbs name=FT_31_01_05_Update_AP1_SettleAmount_From_STM_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PrepaidItem"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AP1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_STM_UPDATE_AP1_Undo","ApFacade",LIST(::RED:DATAFROM::.getProperty("PrepaidItem"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AP1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APPrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Undo_Update_AP1_Settle
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AP1\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_2",new String("success1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APPrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=Undo_ChangeState_AP1
```

## action ft_31_01_06_update_ap_payamount_from_stm

```
action-handler-ejbs name=FT_31_01_06_Update_AP_payamount_from_STM
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("APItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_31_01_06_Update_AP_payamount_from_STM","ApFacade",LIST(::RED:DATAFROM::.getProperty("APItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_AP_payamount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_36_01_02_Update_STM_RefPTX","SettlementFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SettlementFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=STM_Insert_RefPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_36_01_03_Update_FIFO_Payment_to_RefPTX_STM","SettlementFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SettlementFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_STM_RefTaxinvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(::RED:DATAFROM::.getProperty("ReferencePTXItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP\"))")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_31_01_07_Update_AP_InvoiceItem_from_STM","ApFacade",LIST(::RED:DATAFROM::.getProperty("ReferencePTXItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Update_AP_InvoiceItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(::RED:DATAFROM::.getProperty("ReferencePTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_06_Update_PTX_payamount_from_STM","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferencePTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_PTX_Header_payamount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST(::RED:DATAFROM::.getProperty("ReferencePTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_07_Update_PTX_MaterialItem_payamount_from_STM","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferencePTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=Update_PTX_MaterialItem_payamount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("APItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_7",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=ChangeState_AP_success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from settlementsettlement A, settlementsettlementapitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.SETTLEMENTID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")<=$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")}
      process ⇒ $P..{"state_8",new String("successTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=PTX_sucessTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from settlementsettlement A, settlementsettlementapitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.SETTLEMENTID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")<=$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")}
      process ⇒ $P..{"state_9",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=PTX_sucessT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from settlementsettlement A, settlementsettlementapitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.SETTLEMENTID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")<=$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")}
      process ⇒ $P..{"state_10",new String("successS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=PTX_successS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",(new Integer(0))}
      process ⇒ $P..{"refList_11",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from settlementsettlement A, settlementsettlementapitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.SETTLEMENTID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")<=$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\")")}
      process ⇒ $P..{"state_11",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_11|refList_11|state_11 orderno=12 returnkey=PTX_sucess
```

## action ft_31_01_06_update_ap_payamount_from_stm_undo

```
action-handler-ejbs name=FT_31_01_06_Update_AP_payamount_from_STM_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_31_01_06_Update_AP_payamount_from_STM_Undo","ApFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AP5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Undo_Update_AP_payamount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_31_01_07_Update_AP_InvoiceItem_from_STM_Undo","ApFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AP\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Undo_Update_AP_InvoiceItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("ReferencePTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_06_Update_PTX_payamount_from_STM_Undo","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferencePTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Undo_Update_PTX_Header_payamount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(::RED:DATAFROM::.getProperty("ReferencePTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_07_Update_PTX_MaterialItem_payamount_from_STM","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferencePTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Undo_Update_PTX_MaterialItem_payamount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_5",new String("success1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=Undo_ChangeState_AP_success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from settlementsettlement A, settlementsettlementapitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.SETTLEMENTID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")}
      process ⇒ $P..{"state_6",new String("activeTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=Undo_PTX_successTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from settlementsettlement A, settlementsettlementapitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.SETTLEMENTID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")}
      process ⇒ $P..{"state_7",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=Undo_PTX_successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from settlementsettlement A, settlementsettlementapitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.SETTLEMENTID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")}
      process ⇒ $P..{"state_8",new String("activeS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=Undo_PTX_successS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO, E.TXTYPE as FLOW_REFDOCTYPE from settlementsettlement A, settlementsettlementapitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.SETTLEMENTID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"tax_netamount_after_vat\")>$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")")}
      process ⇒ $P..{"state_9",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferencePTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=Undo_PTX_success
```

## action ft_31_03_01_create_pv_from_stm_undo

```
action-handler-ejbs name=FT_31_03_01_Create_PV_From_STM_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.getModels("PvFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=Undo_Create_PV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.getModels("ApmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=Undo_Create_APM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new_UNDO","ChequebookFacade",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("paymedium_booknoCode"), "paymedium_booknoCode:code:key","!$ITEM.getProperty(\"paymedium_booknoCode\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ChequebookFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Undo_Update_ChequeBook
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST($F.getModels("TaxtxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PVWitholdingtaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=Undo_Create_WHT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APInvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=Undo_Create_PTX
```

## action ft_32_01_05_update_ar1_settleamount_from_stm

```
action-handler-ejbs name=FT_32_01_05_Update_AR1_SettleAmount_From_STM
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ARPrepaidItem"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AR1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_05_Update_AR1_from_STM","ArFacade",LIST(::RED:DATAFROM::.getProperty("ARPrepaidItem"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AR1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARPrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_AR1_SettleAmount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ARPrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARPrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeState_AR1
```

## action ft_32_01_05_update_ar1_settleamount_from_stm_undo

```
action-handler-ejbs name=FT_32_01_05_Update_AR1_SettleAmount_From_STM_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ARPrepaidItem"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AR1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_05_Update_AR1_from_STM_Undo","ArFacade",LIST(::RED:DATAFROM::.getProperty("ARPrepaidItem"),"flow_refdocno:txNo:key","!$ITEM.getString(\"flow_refdocno\").equals(\"\") && $ITEM.getString(\"flow_refdoctype\").equals(\"AR1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARPrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Undo_Update_AR1_SettleAmount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ARPrepaidItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\") && GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_2",new String("success1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARPrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=Undo_ChangeState_AR1
```

## action ft_32_01_06_update_ap_payamount_from_stm

```
action-handler-ejbs name=FT_32_01_06_Update_AP_payamount_from_STM
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ARItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_06_Update_AR_payamount_from_STM","ArFacade",LIST(::RED:DATAFROM::.getProperty("ARItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_AP_payamount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_36_01_04_Update_STM_RefSTX","SettlementFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SettlementFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=STM_Insert_RefSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_36_01_07_Update_FIFO_PaymentAmount_to_ARPrepaid_STM","SettlementFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceSTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SettlementFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_STM_RefSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(::RED:DATAFROM::.getProperty("ReferenceSTXItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\"))")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_07_Update_AR_InvoiceItem_from_STM","ArFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceSTXItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceSTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Update_AR_InvoiceItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(::RED:DATAFROM::.getProperty("ReferenceSTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_10_Update_STX_payamount_from_STM","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceSTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceSTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_STX_Header_payamount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST(::RED:DATAFROM::.getProperty("ReferenceSTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_11_Update_STX_MaterialItem_payamount_from_STM","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceSTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceSTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=Update_STX_MaterialItem_payamount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_7",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=ChangeState_AR_success
```

## action ft_32_01_06_update_ap_payamount_from_stm_undo

```
action-handler-ejbs name=FT_32_01_06_Update_AP_payamount_from_STM_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ARItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_06_Update_AR_payamount_from_STM_Undo","ArFacade",LIST(::RED:DATAFROM::.getProperty("ARItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && (!$ITEM.{\"flow_refdoctype\"}.equals(\"AR5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Undo_Update_AR_payamount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("ReferenceSTXItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_07_Update_AR_InvoiceItem_from_STM_Undo","ArFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceSTXItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"AR\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceSTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Undo_Update_AR_InvoiceItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("ReferenceSTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_10_Update_STX_payamount_from_STM_Undo","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceSTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceSTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Undo_Update_STX_Header_payamount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(::RED:DATAFROM::.getProperty("ReferenceSTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_11_Update_STX_MaterialItem_payamount_from_STM_Undo","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceSTXItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && ($ITEM.{\"parent_refdoctype\"}.startsWith(\"STX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceSTXItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Undo_Update_STX_MaterialItem_payamount
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("ARItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_5",new String("success1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=Undo_ChangeState_AR
```

## action ft_32_03_03_create_rv_from_stm_undo

```
action-handler-ejbs name=FT_32_03_03_Create_RV_from_STM_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.getModels("RvFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReceiveItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=Undo_Create_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.getModels("ApmediumFacade","refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReceiveItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=Undo_Create_ARM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ARItem").size()>0 || ::RED:DATAFROM::.getProperty("ARNewItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=Undo_Create_STX
```

## action ft_36_01_02_createclearing_ap

```
action-handler-ejbs name=FT_36_01_02_CreateClearing_AP
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_CREATE_CLEARING_BY_AP","ClearingFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select c.txno,c.txtype,c.txdate,d.detailorderno,d.netamount_after_vat,d.pay_amount,d.materialcode,(d.netamount_after_vat-d.pay_amount) as unpaid from pvpv a,pvpvmaterialitem b,apap c,apapmaterialitem d where a.id=b.pvid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.flow_refdocno=c.txno and c.id=d.apid and d.check_tolerance="+red.kernel.dao.SQLTools.SQLString("Y")+" and d.status=1 and (d.netamount_after_vat-d.pay_amount<=if(d.tolerance_value_loss_amount<d.netamount_after_vat*d.tolerance_value_loss_percent/100,d.tolerance_value_loss_amount,d.netamount_after_vat*d.tolerance_value_loss_percent/100))","").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Clearing
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_Clearing"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_36_01_01_Update_Clearing_AfterCreate","ClearingFacade",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_Clearing"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ClearingFacade", $RETURN_EXEC.{"Create_Clearing"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Clearing"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"Create_Clearing"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Clearing
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_Clearing"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_Clearing"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_FI_009_Clearing_AP")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Clearing"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"Create_Clearing"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_Clearing
```

## action ft_36_01_02_createclearing_ap 

```
action-handler-ejbs name=FT_36_01_02_CreateClearing_AP 
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_CREATE_CLEARING_BY_AP","ClearingFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select c.txno,c.txtype,c.txdate,d.detailorderno,d.netamount_after_vat,d.pay_amount,d.materialcode,(d.netamount_after_vat-d.pay_amount) as unpaid from pvpv a,pvpvmaterialitem b,apap c,apapmaterialitem d where a.id=b.pvid and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and b.flow_refdocno=c.txno and c.id=d.apid and d.check_tolerance="+red.kernel.dao.SQLTools.SQLString("Y")+" and d.status=1 and (d.netamount_after_vat-d.pay_amount<=if(d.tolerance_value_loss_amount<d.netamount_after_vat*d.tolerance_value_loss_percent/100,d.tolerance_value_loss_amount,d.netamount_after_vat*d.tolerance_value_loss_percent/100))","").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Clearing
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_Clearing"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_36_01_01_Update_Clearing_AfterCreate","ClearingFacade",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_Clearing"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ClearingFacade", $RETURN_EXEC.{"Create_Clearing"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Clearing"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"Create_Clearing"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Clearing
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_Clearing"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_Clearing"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_FI_009_Clearing_AP")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Clearing"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"Create_Clearing"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_Clearing
```

## action ft_36_04_01_createclearing_stm

```
action-handler-ejbs name=FT_36_04_01_CreateClearing_STM
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_36_04_02_Create_ClearingAR_STM","ClearingFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select * from ( (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat, b.pay_amount, b.unpaid_amount, b.clearing_amount from settlementsettlement a left join settlementsettlementaritem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AR%") + ") union (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat, b.pay_amount, b.unpaid_amount, b.clearing_amount from settlementsettlement a left join settlementsettlementapitem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AR%") + ") ) as stm where clearing_amount>0 order by flow_refdocno, flow_refdetailorderno ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_CAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_009_Clearing_AR")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_CAR"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=ChangeState_CAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_36_04_01_Create_ClearingAP_STM","ClearingFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select * from ( (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat, b.pay_amount, b.unpaid_amount, b.clearing_amount from settlementsettlement a left join settlementsettlementaritem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AP%") + ") union (select a.txtype, a.txno, a.txdate, b.flow_refdoctype, b.flow_refdocno, b.flow_refdetailorderno, b.materialcode , b.netamount_after_vat, b.pay_amount, b.unpaid_amount, b.clearing_amount from settlementsettlement a left join settlementsettlementapitem b on a.id=b.settlementid where a.txno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) + " and b.flow_refdoctype like " + red.kernel.dao.SQLTools.SQLString("AP%") + ") ) as stm where clearing_amount>0 order by flow_refdocno, flow_refdetailorderno ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ClearingFacade action=create parameter-list=model_3 orderno=4 returnkey=Create_CAP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_009_Clearing_AP")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_CAP"} != null && $F.{"ClearingFacade", $RETURN_EXEC.{"Create_CAP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeState_CAP
```

## action ft_36_08_02_create_newar5_from_stm

```
action-handler-ejbs name=FT_36_08_02_Create_NewAR5_From_STM
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_36_08_02_Create_NewAR5_Trade_From_STM","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("TradediscountItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_AR5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_08_Update_AR_Reference_to_Material","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getString("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR5"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_AR5_MaterialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AR_AfterCreate[RT]Create_AR5[ERT","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getString("txNo"),$P.{"actionmainModel"},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR5"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_AR5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_005_AR5")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR5"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_AR5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_36_08_04_Update_STM_Tradediscount_TxNo","SettlementFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR5"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SettlementFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_STM_AR5_TxNo
```

## action ft_41_04_01_subledgerprocedurepost_arsu 

```
action-handler-ejbs name=FT_41_04_01_SubledgerProcedurePost_ARSU 
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("ArspecialsubledgerupdateModel","PostarspecialsubledgerMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarspecialsubledgerFacade action=repost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=RED_172536100960481
```

## action ft_41_05_01_subledgerprocedurepost_undo_aru

```
action-handler-ejbs name=FT_41_05_01_SubledgerProcedurePost_Undo_ARU
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("ArsubledgerupdateModel","PostarsubledgerMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=UnPostARSubLedger
```

## action ft_41_05_01_subledgerprocedurepost_undo_aru_apu

```
action-handler-ejbs name=FT_41_05_01_SubledgerProcedurePost_Undo_ARU_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("ArsubledgerupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostarsubledgerFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("ArsubledgerupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostarsubledgerMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_41_05_01_CreateARU_Revert_GL")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_2",new String("ApsubledgerupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("PostapsubledgerFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("ApsubledgerupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("PostapsubledgerMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_41_05_02_CreateAPU_Revert_GL")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2 orderno=3 returnkey=APU
```

## action ft_41_05_02_subledgerprocedurepost_undo_apu

```
action-handler-ejbs name=FT_41_05_02_SubledgerProcedurePost_Undo_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("ApsubledgerupdateModel","PostapsubledgerMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=UnPostAPSubLedger
```

## action ft_41_06_01_subledgercreatearu_gltx

```
action-handler-ejbs name=FT_41_06_01_SubledgerCreateARU_Gltx
  industry-sector ⇒ General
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
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=ChangeStateNewPI_ARU
```

## action ft_41_06_02_subledgercreateapu_gltx

```
action-handler-ejbs name=FT_41_06_02_SubledgerCreateAPU_Gltx
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPU_GL","ApsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F," select a.txtype, a.txno, a.flow_refdoctype, a.flow_refdocno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, b.vat_businesspartnercode from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid left join fiscalyearsfiscalyears c on a.fiscalyears=c.code left join fiscalyearsfiscalyearsperioditem d on c.id=d.fiscalyearsid and a.period=d.periodno left join apsubledgerapsubledger e on e.code=(select code from apsubledgerapsubledger where valid_from_fiscalyearscode<year(a.txdate) or (valid_from_fiscalyearscode=year(a.txdate) and valid_from_period<=month(a.txdate)) order by valid_from_fiscalyearscode desc, valid_from_period desc limit 1) left join apsubledgerapsubledgerglaccountitem f on e.id=f.apsubledgerid and b.glaccountid=f.glaccountid where a.flow_refdocno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) + " and a.status<>"+red.kernel.dao.SQLTools.SQLString("cancel")+" and f.glaccountid is not null order by b.detailorderno ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_APU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=ChangeStateNewPI_APU
```

## action ft_41_06_02_subledgercreateapu_gltx 

```
action-handler-ejbs name=FT_41_06_02_SubledgerCreateAPU_Gltx 
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPU_GL","ApsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F," select a.txtype, a.txno, a.flow_refdoctype, a.flow_refdocno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, b.vat_businesspartnercode from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid left join fiscalyearsfiscalyears c on a.fiscalyears=c.code left join fiscalyearsfiscalyearsperioditem d on c.id=d.fiscalyearsid and a.period=d.periodno left join apsubledgerapsubledger e on e.code=(select code from apsubledgerapsubledger where valid_from_fiscalyearscode<year(a.txdate) or (valid_from_fiscalyearscode=year(a.txdate) and valid_from_period<=month(a.txdate)) order by valid_from_fiscalyearscode desc, valid_from_period desc limit 1) left join apsubledgerapsubledgerglaccountitem f on e.id=f.apsubledgerid and b.glaccountid=f.glaccountid where a.flow_refdocno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")) + " and a.status<>"+red.kernel.dao.SQLTools.SQLString("cancel")+" and f.glaccountid is not null order by b.detailorderno ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_APU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=ChangeStateNewPI_APU
```

## action ft_48_06_01_creategltx_gr_wildfly

```
action-handler-ejbs name=FT_48_06_01_CreateGltx_GR_wildfly
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_58_06_04_AssignDistributeprofitcenterGR","GrFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && !::RED:DATAFROM::.getProperty("distribute_cost").equals("userdefine") && !::RED:DATAFROM::.getProperty("distribute_cost").equals("N")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=AssignDistributeprofitcenter
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_01_CreateGltx_GR_wildfly","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.fi.ConditionList.checkCreateGLTX_new(::RED:DATAFROM::)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"docList_3",LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_AC_005")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" and a.status="+red.kernel.dao.SQLTools.SQLString("")+" ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_3|docList_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPSU_GR","ApspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_APSUBLEDGER_ALL_DOC").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.cost_amount),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.cost_amount),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from grgr a inner join grgrmaterialitem b on a.id=b.grid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join apsubledgerapsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from apsubledgerapsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join apsubledgerapsubledgerglaccountitem h on g.id=h.apsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from apsubledgerapsubledgerglaccountitem z where g.id=z.apsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from apsubledgerapsubledgerglaccountitem q where g.id=q.apsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.cost_amount)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApspecialsubledgerupdateFacade action=create parameter-list=model_4 orderno=5 returnkey=CreateAPSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_FI_021_APSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAPSU"} != null && $F.{"ApspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateAPSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=ChangeStateNewPI_APSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARSU_GR","ArspecialsubledgerupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("POST_ARSUBLEDGER_ALL_DOC").equals("Y") && red.util.script.REDScriptCalculate.getQueryData($F, "select h.glaccountcode, h.glaccountname,if(h.side="+red.kernel.dao.SQLTools.SQLString("dr")+",SUM(b.cost_amount),0) as dramount,if(h.side="+red.kernel.dao.SQLTools.SQLString("cr")+",SUM(b.cost_amount),0) as cramount, a.vat_businesspartnercode, a.txtype as internal_refdoctype, a.txno as internal_refdocno from grgr a inner join grgrmaterialitem b on a.id=b.grid inner join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join materialtypematerialtype j on f.materialtypeid=j.id left join arsubledgerarsubledger g on a.movementtypeid=g.movementtypeid and g.code=(select code from arsubledgerarsubledger x where x.movementtypeid=a.movementtypeid and a.txtype=x.document_type and (x.valid_from_fiscalyearscode<YEAR(a.txDate) or (x.valid_from_fiscalyearscode=YEAR(a.txDate) and valid_from_period<=MONTH(a.txDate))) order by x.valid_from_fiscalyearscode desc, x.valid_from_period desc limit 1 ) left join arsubledgerarsubledgerglaccountitem h on g.id=h.arsubledgerid and h.itemcategoryCode=b.itemcategoryCode and h.detailorderno=(select z.detailorderno from arsubledgerarsubledgerglaccountitem z where g.id=z.arsubledgerid and z.itemcategoryid=b.itemcategoryid and z.glaccountid in (select z1.id from glaccountglaccount z1 where z1.is_subledger="+red.kernel.dao.SQLTools.SQLString("Y")+" and z1.subledgertype="+red.kernel.dao.SQLTools.SQLString("S")+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("z1")+") and (z.materialgroupid=f.id or ((z.materialtypecode<>"+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+" and f.id not in (select q.materialgroupid from arsubledgerarsubledgerglaccountitem q where g.id=q.arsubledgerid and q.materialgroupid<>"+red.kernel.dao.SQLTools.SQLString("")+")) and z.materialtypeid=j.id) or (z.materialtypecode="+red.kernel.dao.SQLTools.SQLString("SMT00")+" and z.materialgroupcode="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) order by FI"+"ELD(z.materialgroupid, (select id from materialgroupmaterialgroup where code="+red.kernel.dao.SQLTools.SQLString("SMG00")+")) limit 1) where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,j,g")+" group by h.glaccountcode , h.side , a.vat_businesspartnercode having SUM(b.cost_amount)>0 and h.glaccountcode is not null order by h.glaccountcode , h.side , a.vat_businesspartnercode ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArspecialsubledgerupdateFacade action=create parameter-list=model_6 orderno=7 returnkey=CreateARSU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_7",$CURRENTUSERID}
      process ⇒ $P..{"txType_7",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_7",$F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_7",new String("new")}
      process ⇒ $P..{"bpName_7",new String("GEN_FI_022_ARSpecialUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateARSU"} != null && $F.{"ArspecialsubledgerupdateFacade", $RETURN_EXEC.{"CreateARSU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_7|txType_7|txNo_7|state_7|bpName_7 orderno=8 returnkey=ChangeStateNewPI_ARSU
```

## action ft_48_06_07_creategltx_ce

```
action-handler-ejbs name=FT_48_06_07_CreateGltx_CE
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_07_CreateGltx_CE","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_25_Update_Gltx_GLaccountitem_Sum0","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getString("POST_GLTX_GLACCOUNTITEM_SUM0").equals("Y") && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("GLAccountItem").size()==0 && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.id having s"+"um(b.dramount)=s"+"um(b.cramount) and s"+"um(b.dramount)+s"+"um(b.cramount)<>0 ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate_Sum0
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"GltxFacade", $RETURN_EXEC.{"Update_Gltx_AfterCreate"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeState_Gltx
```

## action ft_48_06_08_creategltx_stm

```
action-handler-ejbs name=FT_48_06_08_CreateGltx_STM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_08_CreateGltx_STM","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"GltxFacade", $RETURN_EXEC.{"Update_Gltx_AfterCreate"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeState_Gltx
```

## action ft_48_06_11_creategltx_itx

```
action-handler-ejbs name=FT_48_06_11_CreateGltx_ITX
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_11_CreateGltx_ITX","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && red.util.script.REDScriptCalculate.getQueryData($F, " select e.value, g.code, 0 as detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, "+red.kernel.dao.SQLTools.SQLString("")+" as itemcategory , "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname , if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm , if(h.dr="+red.kernel.dao.SQLTools.SQLString("claim_vat")+",a.claim_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("unclaim_vat")+",a.unclaim_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("prohibit_vat")+",a.prohibit_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_notrefund_amount")+",a.vat_notrefund_amount,0)))) as dr , if(h.cr="+red.kernel.dao.SQLTools.SQLString("claim_vat")+",a.claim_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("unclaim_vat")+",a.unclaim_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("prohibit_vat")+",a.prohibit_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_notrefund_amount")+",a.vat_notrefund_amount,0)))) as cr from inputtaxinputtax a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and ((g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+" or (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("N")+" and a.document_categoryid=h.document_categoryid)) or g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" group by h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by accountside desc, i.code ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_25_Update_Gltx_GLaccountitem_Sum0","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getString("POST_GLTX_GLACCOUNTITEM_SUM0").equals("Y") && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("GLAccountItem").size()==0 && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.id having s"+"um(b.dramount)=s"+"um(b.cramount) and s"+"um(b.dramount)+s"+"um(b.cramount)<>0 ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate_Sum0
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_GL
```

## action ft_48_06_12_creategltx_otx

```
action-handler-ejbs name=FT_48_06_12_CreateGltx_OTX
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_12_CreateGltx_OTX","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && red.util.script.REDScriptCalculate.getQueryData($F, " select e.value, g.code, 0 as detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, "+red.kernel.dao.SQLTools.SQLString("")+" as itemcategory , "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname , if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm , if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",a.vat_amount,0)) as dr , if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",a.vat_amount,0)) as cr from outputtaxoutputtax a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and ((g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+" or (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("N")+" and a.document_categoryid=h.document_categoryid)) or g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" group by h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by accountside desc, i.code ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_25_Update_Gltx_GLaccountitem_Sum0","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getString("POST_GLTX_GLACCOUNTITEM_SUM0").equals("Y") && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("GLAccountItem").size()==0 && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.id having s"+"um(b.dramount)=s"+"um(b.cramount) and s"+"um(b.dramount)+s"+"um(b.cramount)<>0 ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate_Sum0
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_GL
```

## action ft_48_06_13_createaru_apu_from_gltx_manual_undo

```
action-handler-ejbs name=FT_48_06_13_CreateARU_APU_From_Gltx_Manual_Undo
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARU_LoadARU","ArsubledgerupdateFacade",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM arsubledgerupdatearsubledgerupdate where parent_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=cancel_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_3",red.mapping.Model2ModelUtil.convert("ArsubledgerupdateModel","PostarsubledgerMovementModels",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_3 orderno=4 returnkey=UnPostARSubLedger
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APU_LoadAPU","ApsubledgerupdateFacade",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM apsubledgerupdateapsubledgerupdate where parent_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=LoadAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=cancel_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("ApsubledgerupdateModel","PostapsubledgerMovementModels",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=UnPostAPSubLedger
```

## action ft_48_06_13_creategltx_ptx

```
action-handler-ejbs name=FT_48_06_13_CreateGltx_PTX
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_13_CreateGltx_PTX","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdoctype").equals("GL")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && red.util.script.REDScriptCalculate.getQueryData($F, "select e.value, g.code, 0 as detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, "+red.kernel.dao.SQLTools.SQLString("")+" as itemcategory , "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname , if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm , if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.tax_netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",a.tax_netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("claim_vat")+",a.claim_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("unclaim_vat")+",a.unclaim_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("prohibit_vat")+",a.prohibit_vat,0))))) as dr , if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.tax_netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",a.tax_netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("claim_vat")+",a.claim_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("unclaim_vat")+",a.unclaim_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("prohibit_vat")+",a.prohibit_vat,0))))) as cr from purchasetaxinvoicepurchasetaxinvoice a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and ((g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+" or (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("N")+" and a.document_categoryid=h.document_categoryid)) or g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" group by h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by accountside desc, i.code ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_25_Update_Gltx_GLaccountitem_Sum0","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getString("POST_GLTX_GLACCOUNTITEM_SUM0").equals("Y") && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("GLAccountItem").size()==0 && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.id having s"+"um(b.dramount)=s"+"um(b.cramount) and s"+"um(b.dramount)+s"+"um(b.cramount)<>0 ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate_Sum0
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_GL
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPU_GL","ApsubledgerupdateFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ false && $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txtype, a.txno, a.flow_refdoctype, a.flow_refdocno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, b.vat_businesspartnercode from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid left join apsubledgerapsubledger e on e.code= (select x.code from apsubledgerapsubledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and (y.yearvalue<a.fiscalyears or (y.yearvalue=a.fiscalyears and x.valid_from_period<=a.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join apsubledgerapsubledgerglaccountitem f on e.id=f.apsubledgerid and b.glaccountid=f.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("e")+" and f.glaccountid is not null order by b.detailorderno ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_5 orderno=6 returnkey=Create_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_APU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=ChangeStateNewPI_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("success1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && ::RED:DATAFROM::.getString("internal_refdoctype").equals("upload")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=success1_GLTX
```

## action ft_48_06_14_creategltx_stx

```
action-handler-ejbs name=FT_48_06_14_CreateGltx_STX
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_14_CreateGltx_STX","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from outputtaxoutputtax a INNER JOIN outputtaxoutputtaxoutputtaxitem b on a.id=b.outputtaxid where a.status<>"+red.kernel.dao.SQLTools.SQLString("cancel")+" and b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0 && (($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && red.util.script.REDScriptCalculate.getQueryData($F, " select e.value, g.code, 0 as detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, "+red.kernel.dao.SQLTools.SQLString("")+" as itemcategory , "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname , if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm , if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",a.vat_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",a.netamount_after_vat,0))) as dr , if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",a.vat_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",a.netamount_after_vat,0))) as cr from salestaxinvoicesalestaxinvoice a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and ((g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+" or (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("N")+" and a.document_categoryid=h.document_categoryid)) or g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" group by h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by accountside desc, i.code ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_GL
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARU_GL","ArsubledgerupdateFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ false && $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txtype, a.txno, a.flow_refdoctype, a.flow_refdocno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, b.vat_businesspartnercode from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid left join arsubledgerarsubledger e on e.code= (select x.code from arsubledgerarsubledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and (y.yearvalue<a.fiscalyears or (y.yearvalue=a.fiscalyears and x.valid_from_period<=a.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join arsubledgerarsubledgerglaccountitem f on e.id=f.arsubledgerid and b.glaccountid=f.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("e")+" and f.glaccountid is not null order by b.detailorderno ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_4 orderno=5 returnkey=Create_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_ARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=ChangeStateNewPI_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",(new Integer(0))}
      process ⇒ $P..{"refList_6",LIST($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_6",new String("success1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && ::RED:DATAFROM::.getString("internal_refdoctype").equals("upload")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=success1_GLTX
```

## action ft_48_06_16_creategltx_clr

```
action-handler-ejbs name=FT_48_06_16_CreateGltx_CLR
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_16_CreateGltx_CLR","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && red.util.script.REDScriptCalculate.getQueryData($F, "select e.value, g.code, 0 as detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, "+red.kernel.dao.SQLTools.SQLString("")+" as itemcategory , "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname , if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm , if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust")+",a.positive_adjust,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust")+",a.negative_adjust,if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_other")+",a.positive_adjust_from_other,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_other")+",a.negative_adjust_from_other,if(h.dr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_exchangerate")+",a.positive_adjust_from_exchangerate,if(h.dr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_exchangerate")+",a.negative_adjust_from_exchangerate,0)))))) as dr , if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust")+",a.positive_adjust,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust")+",a.negative_adjust,if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_other")+",a.positive_adjust_from_other,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_other")+",a.negative_adjust_from_other,if(h.cr="+red.kernel.dao.SQLTools.SQLString("positive_adjust_from_exchangerate")+",a.positive_adjust_from_exchangerate,if(h.cr="+red.kernel.dao.SQLTools.SQLString("negative_adjust_from_exchangerate")+",a.negative_adjust_from_exchangerate,0)))))) as cr from clrclr a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and ((g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+" or (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("N")+" and a.document_categoryid=h.document_categoryid)) or g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" group by h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by accountside desc, i.code ","").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_25_Update_Gltx_GLaccountitem_Sum0","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getString("POST_GLTX_GLACCOUNTITEM_SUM0").equals("Y") && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("GLAccountItem").size()==0 && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.id having s"+"um(b.dramount)=s"+"um(b.cramount) and s"+"um(b.dramount)+s"+"um(b.cramount)<>0 ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate_Sum0
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_GL
```

## action ft_48_06_17_creategltx_gd

```
action-handler-ejbs name=FT_48_06_17_CreateGltx_GD
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_17_CreateGltx_GD","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && ($VG.getString("GEN_FI_CREATE_ALL_GLTX").equals("Y") || red.util.script.REDScriptCalculate.getQueryData($F, "select detailorderno, movementtypeCode, document_categoryCode, itemcategoryCode, materialgroupcode, materialgroupname, materialcode, materialname, if(sum(gl.dr)>sum(gl.cr),"+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, gl.glaccountcode, gl.glaccountname, gl.auto_confirm , round(if(sum(gl.dr)>sum(gl.cr),sum(gl.dr)-sum(cr),0),5) as dr , round(if(sum(gl.cr)>sum(gl.dr),sum(gl.cr)-sum(dr),0),5) as cr , branchcode, outletcode, departmentcode, vat_businesspartnercode, internalorder, projectno from ( (select 0 as detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtypeCode, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_categoryCode, "+red.kernel.dao.SQLTools.SQLString("")+" as itemcategoryCode, if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr") + ","+red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm, "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupname, "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname, if(a.init_type="+red.kernel.dao.SQLTools.SQLString("Y")+","+red.kernel.dao.SQLTools.SQLString("")+",a.branchcode) as branchcode, ifnull(ob.outletcode,"+red.kernel.dao.SQLTools.SQLString("")+") as outletcode, "+red.kernel.dao.SQLTools.SQLString("")+" as departmentcode, a.vat_businesspartnercode, "+red.kernel.dao.SQLTools.SQLString("")+" as internalorder, if(a.init_type="+red.kernel.dao.SQLTools.SQLString("Y")+","+red.kernel.dao.SQLTools.SQLString("")+",a.projectno) as projectno, if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",a.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",a.vat_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("cost_amount")+",a.cost_amount,0)))) as dr , if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",a.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",a.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",a.vat_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("cost_amount")+",a.cost_amount,0)))) as cr from gdgd a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and (a.document_categoryid=h.document_categoryid or g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id left join outbounddeliveryoutbounddelivery ob on a.flow_refdoctype=ob.txtype and a.flow_refdocno=ob.txno where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" order by e.detailorderno, accountside desc, i.code ) union (select b.detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtypeCode, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_categoryCode, ifnull(b.itemcategorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as itemcategoryCode, if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, k.auto_confirm, f.code as materialgroupcode, f.name as materialgroupname, b.materialcode, b.materialname, ifnull(a.branchcode,"+red.kernel.dao.SQLTools.SQLString("")+") as branchcode, ifnull(ob.outletcode,"+red.kernel.dao.SQLTools.SQLString("")+") as outletcode, "+red.kernel.dao.SQLTools.SQLString("")+" as departmentcode, ifnull(a.vat_businesspartnercode,"+red.kernel.dao.SQLTools.SQLString("")+") as vat_businesspartnercode, "+red.kernel.dao.SQLTools.SQLString("")+" as internalorder, ifnull(a.projectno,"+red.kernel.dao.SQLTools.SQLString("")+") as projectno , if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.dr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("cost_amount")+",b.cost_amount,0)))) as dr , if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_before_vat")+",b.netamount_before_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("netamount_after_vat")+",b.netamount_after_vat,if(h.cr="+red.kernel.dao.SQLTools.SQLString("vat_amount")+",b.vat_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("cost_amount")+",b.cost_amount,0)))) as cr from gdgd a left join gdgdmaterialitem b on a.id=b.gdid left join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup f on c.materialgroupid=f.id left join gltypegltype k on f.gltypeid=k.id left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatgltypeitem h on g.id=h.glprocessformatid and f.gltypeid=h.gltypeid and h.itemcategoryCode=b.itemcategoryCode and (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+" or (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("N")+" and a.document_categoryid=h.document_categoryid)) and (a.document_categoryid=h.document_categoryid or g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id left join outbounddeliveryoutbounddelivery ob on a.flow_refdoctype=ob.txtype and a.flow_refdocno=ob.txno where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,f,d,g,k,l,i")+" order by b.detailorderno, accountside desc, i.code ) ) as gl group by gl.materialcode, gl.glaccountcode having gl.glaccountcode <>"+red.kernel.dao.SQLTools.SQLString("")+" and abs(dr)>0 or abs(cr)>0 order by gl.accountside desc, gl.glaccountcode", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getProperty("distribute_cost").equals("userdefine") && $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_25_Update_Gltx_GLaccountitem_Sum0","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getString("POST_GLTX_GLACCOUNTITEM_SUM0").equals("Y") && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("GLAccountItem").size()==0 && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.id having s"+"um(b.dramount)=s"+"um(b.cramount) and s"+"um(b.dramount)+s"+"um(b.cramount)<>0 ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate_Sum0
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate_default","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getProperty("distribute_cost").equals("userdefine") && $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("CostCenterGLItem").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Update_Gltx_AfterCreate_default
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=ChangeStateNewPI_Gltx
```

## action ft_48_06_18_creategltx_wip

```
action-handler-ejbs name=FT_48_06_18_CreateGltx_WIP
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_18_CreateGltx_WIP","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && red.util.script.REDScriptCalculate.getQueryData($F, "select e.value, g.code, 0 as detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, "+red.kernel.dao.SQLTools.SQLString("")+" as itemcategory , "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname , if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm, if(h.dr="+red.kernel.dao.SQLTools.SQLString("actual_issue_cost_amount")+",a.actual_issue_cost_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("actual_receive_cost_amount")+",a.actual_receive_cost_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("diff_cost_amount")+",a.diff_cost_amount,0))) as dr , if(h.cr="+red.kernel.dao.SQLTools.SQLString("actual_issue_cost_amount")+",a.actual_issue_cost_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("actual_receive_cost_amount")+",a.actual_receive_cost_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("diff_cost_amount")+",a.diff_cost_amount,0))) as cr from workinprocessworkinprocess a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and ((g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+" or (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("N")+" and a.document_categoryid=h.document_categoryid)) or g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" group by h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by accountside desc, i.code ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateGltx_WIP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx_WIP"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_25_Update_Gltx_GLaccountitem_Sum0","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx_WIP"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getString("POST_GLTX_GLACCOUNTITEM_SUM0").equals("Y") && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getProperty("GLAccountItem").size()==0 && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.id having s"+"um(b.dramount)=s"+"um(b.cramount) and s"+"um(b.dramount)+s"+"um(b.cramount)<>0 ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate_Sum0
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate_default","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx_WIP"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getProperty("ProfitCenterGLItem").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=AfterCreate_default
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx_WIP"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_WIP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=change_toFlow
```

## action ft_48_06_19_creategltx_mtr

```
action-handler-ejbs name=FT_48_06_19_CreateGltx_MTR
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_19_CreateGltx_MTR","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && red.util.script.REDScriptCalculate.getQueryData($F, "select detailorderno, movementtype, document_category, itemcategory, materialgroupcode, materialgroupname, materialcode, materialname, if(sum(gl.dr)>sum(gl.cr),"+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, gl.glaccountcode, gl.glaccountname, gl.auto_confirm , round(if(sum(gl.dr)>sum(gl.cr),sum(gl.dr)-sum(cr),0),5) as dr , round(if(sum(gl.cr)>sum(gl.dr),sum(gl.cr)-sum(dr),0),5) as cr, branchcode, outletcode, departmentcode, vat_businesspartnercode, internalorder, projectno, internal_refdoctype, internal_refdocno from (( select 0 as detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, "+red.kernel.dao.SQLTools.SQLString("")+" as itemcategory, if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm , "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupname, "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname, if(a.init_type="+red.kernel.dao.SQLTools.SQLString("Y")+","+red.kernel.dao.SQLTools.SQLString("")+",a.branchcode) as branchcode, "+red.kernel.dao.SQLTools.SQLString("")+" as outletcode, if(a.init_type="+red.kernel.dao.SQLTools.SQLString("Y")+","+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("")+") as departmentcode, a.payee_businesspartnercode as vat_businesspartnercode, if(a.init_type="+red.kernel.dao.SQLTools.SQLString("Y")+","+red.kernel.dao.SQLTools.SQLString("")+",a.internalorder) as internalorder, if(a.init_type="+red.kernel.dao.SQLTools.SQLString("Y")+","+red.kernel.dao.SQLTools.SQLString("")+",a.projectno) as projectno , if(h.dr="+red.kernel.dao.SQLTools.SQLString("transfer_payment_amount")+",a.transfer_payment_amount,0) as dr, if(h.cr="+red.kernel.dao.SQLTools.SQLString("transfer_receive_amount")+",a.transfer_receive_amount,0) as cr, "+red.kernel.dao.SQLTools.SQLString("")+" as internal_refdoctype, "+red.kernel.dao.SQLTools.SQLString("")+" as internal_refdocno from transferpaymenttransferpayment a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getProperty("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" and ((x.all_document_category<>"+red.kernel.dao.SQLTools.SQLString("Y")+" and x.documentcategoryid=a.document_categoryid ) or x.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+") order by x.documentcategoryid desc, x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+" or (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("N")+" and a.document_categoryid=h.document_categoryid)) left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" group by h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by accountside desc, i.code) union ( select b.detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, ifnull(b.itemcategorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as itemcategory , "+red.kernel.dao.SQLTools.SQLString("cr")+" as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm , "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupname, "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname , a.branchcode, "+red.kernel.dao.SQLTools.SQLString("")+" as outletcode, "+red.kernel.dao.SQLTools.SQLString("")+" as departmentcode, a.payee_businesspartnercode as vat_businesspartnercode, a.internalorder, a.projectno, 0 as dr, b.medium_amount as cr, "+red.kernel.dao.SQLTools.SQLString("")+" as internal_refdoctype, "+red.kernel.dao.SQLTools.SQLString("")+" as internal_refdocno from transferpaymenttransferpayment a left join transferpaymenttransferpaymentpaymentitem b on a.id=b.transferpaymentid left join paymentmethodpaymentmethod c on b.paymentmethodid=c.id left join glaccountglaccount i on c.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,i")+" ) union ( select b.detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, ifnull(b.itemcategorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as itemcategory , "+red.kernel.dao.SQLTools.SQLString("dr")+" as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm , "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialgroupname, "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname , a.branchcode, "+red.kernel.dao.SQLTools.SQLString("")+" as outletcode, "+red.kernel.dao.SQLTools.SQLString("")+" as departmentcode, a.payer_businesspartnercode as vat_businesspartnercode, a.internalorder, a.projectno, b.medium_amount as dr, 0 as cr, "+red.kernel.dao.SQLTools.SQLString("")+" as internal_refdoctype, "+red.kernel.dao.SQLTools.SQLString("")+" as internal_refdocno from transferpaymenttransferpayment a left join transferpaymenttransferpaymentreceiveitem b on a.id=b.transferpaymentid left join receivemethodreceivemethod c on b.receivemethodid=c.id left join glaccountglaccount i on c.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,i")+" )) as gl group by gl.materialcode, gl.itemcategory, gl.glaccountcode, gl.branchcode, gl.outletcode, gl.departmentcode, gl.vat_businesspartnercode, gl.internal_refdoctype, gl.internal_refdocno having gl.glaccountcode <>"+red.kernel.dao.SQLTools.SQLString("")+" and abs(dr)>0 or abs(cr)>0 order by gl.accountside desc, gl.glaccountcode, gl.detailorderno ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_25_Update_Gltx_GLaccountitem_Sum0","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getString("POST_GLTX_GLACCOUNTITEM_SUM0").equals("Y") && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("GLAccountItem").size()==0 && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.id having s"+"um(b.dramount)=s"+"um(b.cramount) and s"+"um(b.dramount)+s"+"um(b.cramount)<>0 ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate_Sum0
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_GL
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_01_CreateARU_GL","ArsubledgerupdateFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ false && $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txtype, a.txno, a.flow_refdoctype, a.flow_refdocno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, b.vat_businesspartnercode from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid left join arsubledgerarsubledger e on e.code= (select x.code from arsubledgerarsubledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and (y.yearvalue<a.fiscalyears or (y.yearvalue=a.fiscalyears and x.valid_from_period<=a.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join arsubledgerarsubledgerglaccountitem f on e.id=f.arsubledgerid and b.glaccountid=f.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("e")+" and f.glaccountid is not null order by b.detailorderno ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_5 orderno=6 returnkey=Create_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_ARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"Create_ARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=ChangeStateNewPI_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("F_41_04_02_CreateAPU_GL","ApsubledgerupdateFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ false && $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txtype, a.txno, a.flow_refdoctype, a.flow_refdocno, b.glaccountcode, b.glaccountname, b.dramount, b.cramount, b.vat_businesspartnercode from gltxgltx a left join gltxgltxmaterialitem b on a.id=b.gltxid left join apsubledgerapsubledger e on e.code= (select x.code from apsubledgerapsubledger x, fiscalyearsfiscalyears y where x.valid_from_fiscalyearsid=y.id and (y.yearvalue<a.fiscalyears or (y.yearvalue=a.fiscalyears and x.valid_from_period<=a.period)) "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x,y")+" order by y.yearvalue desc, x.valid_from_period desc limit 1) left join apsubledgerapsubledgerglaccountitem f on e.id=f.apsubledgerid and b.glaccountid=f.glaccountid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("e")+" and f.glaccountid is not null order by b.detailorderno ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_7 orderno=8 returnkey=Create_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_8",$CURRENTUSERID}
      process ⇒ $P..{"txType_8",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_8",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_8",new String("new")}
      process ⇒ $P..{"bpName_8",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_APU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"Create_APU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_8|txType_8|txNo_8|state_8|bpName_8 orderno=9 returnkey=ChangeStateNewPI_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_9",new String("success1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && ::RED:DATAFROM::.getString("internal_refdoctype").equals("upload")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=success1_GLTX
```

## action ft_48_06_20_creategltx_gs

```
action-handler-ejbs name=FT_48_06_20_CreateGltx_GS
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_20_CreateGltx_GS","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gltx") && red.util.script.REDScriptCalculate.getQueryData($F, "select e.value, g.code, 0 as detailorderno, ifnull(a.movementtypecode,"+red.kernel.dao.SQLTools.SQLString("")+") as movementtype, ifnull(a.document_categorycode,"+red.kernel.dao.SQLTools.SQLString("")+") as document_category, "+red.kernel.dao.SQLTools.SQLString("")+" as itemcategory , "+red.kernel.dao.SQLTools.SQLString("")+" as materialcode, "+red.kernel.dao.SQLTools.SQLString("")+" as materialname , if(h.dr<>"+red.kernel.dao.SQLTools.SQLString("")+","+red.kernel.dao.SQLTools.SQLString("dr")+","+red.kernel.dao.SQLTools.SQLString("cr")+") as accountside, ifnull(i.code,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountcode, ifnull(i.name,"+red.kernel.dao.SQLTools.SQLString("")+") as glaccountname, 0 as auto_confirm, if(h.dr="+red.kernel.dao.SQLTools.SQLString("amount")+",a.amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("cost_amount")+",a.cost_amount,if(h.dr="+red.kernel.dao.SQLTools.SQLString("cost_company")+",a.cost_company,if(h.dr="+red.kernel.dao.SQLTools.SQLString("diff_cost")+",a.diff_cost,if(h.dr="+red.kernel.dao.SQLTools.SQLString("policy_price_customer")+",a.policy_price_customer,if(h.dr="+red.kernel.dao.SQLTools.SQLString("policy_price_company")+",a.policy_price_company,if(h.dr="+red.kernel.dao.SQLTools.SQLString("policy_price")+",a.policy_price,0))))))) as dr ,if(h.cr="+red.kernel.dao.SQLTools.SQLString("amount")+",a.amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("cost_amount")+",a.cost_amount,if(h.cr="+red.kernel.dao.SQLTools.SQLString("cost_company")+",a.cost_company,if(h.cr="+red.kernel.dao.SQLTools.SQLString("diff_cost")+",a.diff_cost,if(h.cr="+red.kernel.dao.SQLTools.SQLString("policy_price_customer")+",a.policy_price_customer,if(h.cr="+red.kernel.dao.SQLTools.SQLString("policy_price_company")+",a.policy_price_company,if(h.cr="+red.kernel.dao.SQLTools.SQLString("policy_price")+",a.policy_price,0))))))) as cr from goldsavinggoldsaving a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode="+red.kernel.dao.SQLTools.SQLString("gl_formattype")+" left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and ((g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+" or (g.all_document_category="+red.kernel.dao.SQLTools.SQLString("N")+" and a.document_categoryid=h.document_categoryid)) or g.all_document_category="+red.kernel.dao.SQLTools.SQLString("Y")+") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" group by h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by accountside desc, i.code ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateGltx_GS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx_GS"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=RED_167386721727511
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_25_Update_Gltx_GLaccountitem_Sum0","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx_GS"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getString("POST_GLTX_GLACCOUNTITEM_SUM0").equals("Y") && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getProperty("GLAccountItem").size()==0 && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.id having s"+"um(b.dramount)=s"+"um(b.cramount) and s"+"um(b.dramount)+s"+"um(b.cramount)<>0 ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate_Sum0
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate_default","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx_GS"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getProperty("ProfitCenterGLItem").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=RED_167386726787512
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx_GS"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx_GS"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=RED_171689338256461
```

## action ft_48_06_21_creategltx_asd

```
action-handler-ejbs name=FT_48_06_21_CreateGltx_ASD
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_21_CreateGltx_ASD","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && ::RED:DATAFROM::.getProperty("DepreciationAssetItem").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, " select detailorderno, movementtype, document_category, itemcategory, materialcode, materialname , if(sum(gl.dr)>sum(gl.cr)," + red.kernel.dao.SQLTools.SQLString("dr") + "," + red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, gl.glaccountcode, gl.glaccountname, gl.auto_confirm , round(if(sum(gl.dr)>sum(gl.cr),sum(gl.dr)-sum(cr),0),5) as dr , round(if(sum(gl.cr)>sum(gl.dr),sum(gl.cr)-sum(dr),0),5) as cr, gl.branchcode, gl.outletcode from ( ( select 0 as detailorderno, ifnull(a.movementtypecode," + red.kernel.dao.SQLTools.SQLString("") + ") as movementtype, ifnull(a.document_categorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as document_category, " + red.kernel.dao.SQLTools.SQLString("") + " as itemcategory, " + red.kernel.dao.SQLTools.SQLString("") + " as materialcode, " + red.kernel.dao.SQLTools.SQLString("") + " as materialname, if(h.dr<>" + red.kernel.dao.SQLTools.SQLString("") + "," + red.kernel.dao.SQLTools.SQLString("dr") + "," + red.kernel.dao.SQLTools.SQLString("cr") + ") as accountside, ifnull(i.code," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountcode, ifnull(i.name," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountname, 0 as auto_confirm, if(h.dr=" + red.kernel.dao.SQLTools.SQLString("amount") + ",0,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("book_value") + ",a.book_value,if(h.dr=" + red.kernel.dao.SQLTools.SQLString("depreciation_amount") + ",a.depreciation_amount,0))) as dr , if(h.cr=" + red.kernel.dao.SQLTools.SQLString("amount") + ",0,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("book_value") + ",a.book_value,if(h.cr=" + red.kernel.dao.SQLTools.SQLString("depreciation_amount") + ",a.depreciation_amount,0))) as cr, ifnull(a.branchcode," + red.kernel.dao.SQLTools.SQLString("") + ") as branchcode, " + red.kernel.dao.SQLTools.SQLString("") + " as outletcode from depreciationrundepreciationrun a left join businessdocumentattributebusinessdocumentattribute d on a.txtype=d.code left join businessdocumentattributebusinessdocumentattributeattributeitem e on d.id=e.businessdocumentattributeid and e.attributenamecode=" + red.kernel.dao.SQLTools.SQLString("gl_formattype") + " left join glprocessformatglprocessformat g on e.value=g.name and a.movementtypeid=g.movementtypeid and g.code=(select code from glprocessformatglprocessformat x where e.value=x.name and x.movementtypeid=a.movementtypeid and x.effectivedate<="+red.kernel.dao.SQLTools.SQLDate(::RED:DATAFROM::.getDate("txDate"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("x")+" order by x.effectivedate desc limit 1) left join glprocessformatglprocessformatmovementtypeitem h on g.id=h.glprocessformatid and ((g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("Y") + " or (g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("N") + " and a.document_categoryid=h.document_categoryid)) or g.all_document_category=" + red.kernel.dao.SQLTools.SQLString("Y") + ") left join glaccounttypeglaccounttype l on h.glaccounttypeid=l.id left join glaccountglaccount i on l.glaccountid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("d,g,l,i")+" group by h.detailorderno having glaccountcode is not null and (dr>0 or cr>0) order by accountside desc, i.code) union ( select b.detailorderno, ifnull(a.movementtypecode," + red.kernel.dao.SQLTools.SQLString("") + ") as movementtype, ifnull(a.document_categorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as document_category, ifnull(b.itemcategorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as itemcategory , " + red.kernel.dao.SQLTools.SQLString("") + " as materialcode, " + red.kernel.dao.SQLTools.SQLString("") + " as materialname, " + red.kernel.dao.SQLTools.SQLString("dr") + " as accountside, ifnull(i.code," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountcode, ifnull(i.name," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountname, 0 as auto_confirm , b.depreciation_amount as dr, 0 as cr, ifnull(a.branchcode," + red.kernel.dao.SQLTools.SQLString("") + ") as branchcode, " + red.kernel.dao.SQLTools.SQLString("") + " as outletcode from depreciationrundepreciationrun a left join depreciationrundepreciationrundepreciationassetitem b on a.id=b.depreciationrunid left join assetsclassassetsclass c on b.ASSETSCLASSID=c.id left join glaccountglaccount i on c.GLACCOUNTID=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,i")+") union ( select b.detailorderno, ifnull(a.movementtypecode," + red.kernel.dao.SQLTools.SQLString("") + ") as movementtype, ifnull(a.document_categorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as document_category, ifnull(b.itemcategorycode," + red.kernel.dao.SQLTools.SQLString("") + ") as itemcategory , " + red.kernel.dao.SQLTools.SQLString("") + " as materialcode, " + red.kernel.dao.SQLTools.SQLString("") + " as materialname, " + red.kernel.dao.SQLTools.SQLString("cr") + " as accountside, ifnull(i.code," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountcode, ifnull(i.name," + red.kernel.dao.SQLTools.SQLString("") + ") as glaccountname, 0 as auto_confirm , 0 as dr, b.depreciation_amount as cr, ifnull(a.branchcode," + red.kernel.dao.SQLTools.SQLString("") + ") as branchcode, " + red.kernel.dao.SQLTools.SQLString("") + " as outletcode from depreciationrundepreciationrun a left join depreciationrundepreciationrundepreciationassetitem b on a.id=b.depreciationrunid left join assetsclassassetsclass c on b.ASSETSCLASSID=c.id left join glaccountglaccount i on c.glaccount_accumulateid=i.id where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" "+red.util.script.REDScriptCalculate.toSQLMasterFilter("c,i")+") ) as gl group by gl.glaccountcode having gl.glaccountcode <>" + red.kernel.dao.SQLTools.SQLString("") + " and abs(dr)>0 or abs(cr)>0 order by gl.accountside desc, gl.glaccountcode ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_25_Update_Gltx_GLaccountitem_Sum0","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getString("POST_GLTX_GLACCOUNTITEM_SUM0").equals("Y") && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("GLAccountItem").size()==0 && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from gltxgltx a inner join gltxgltxmaterialitem b on a.id=b.gltxid where a.txno="+red.kernel.dao.SQLTools.SQLString($F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo"))+" group by a.id having s"+"um(b.dramount)=s"+"um(b.cramount) and s"+"um(b.dramount)+s"+"um(b.cramount)<>0 ", "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate_Sum0
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_GL
```

## action ft_50_01_01_createslc

```
action-handler-ejbs name=FT_50_01_01_CreateSLC
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_50_01_01_CreateSLC_From_GLC","SpecialledgercostcenterupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("SpecialLedgerItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SpecialledgercostcenterupdateFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_SLC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"SpecialledgercostcenterupdateFacade", $RETURN_EXEC.{"Create_SLC"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"SpecialledgercostcenterupdateFacade", $RETURN_EXEC.{"Create_SLC"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_CO_009_SpecialLedger_CostCenter")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_SLC"} != null && $F.{"SpecialledgercostcenterupdateFacade", $RETURN_EXEC.{"Create_SLC"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=ChangeState_SLC
```

## action ft_51_01_01_createslp

```
action-handler-ejbs name=FT_51_01_01_CreateSLP
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_51_01_01_CreateSLP_From_GLP","SpecialledgerprofitcenterupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("SpecialLedgerItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SpecialledgerprofitcenterupdateFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_SLP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"SpecialledgerprofitcenterupdateFacade", $RETURN_EXEC.{"Create_SLP"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"SpecialledgerprofitcenterupdateFacade", $RETURN_EXEC.{"Create_SLP"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_CO_010_SpecialLedger_ProfitCenter")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_SLP"} != null && $F.{"SpecialledgerprofitcenterupdateFacade", $RETURN_EXEC.{"Create_SLP"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=ChangeState_SLP
```

## action ft_53_06_01_confirm_periodend

```
action-handler-ejbs name=FT_53_06_01_Confirm_PeriodEnd
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_53_06_PeriodEnd_update_ConfirmLog","PeriodendFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PeriodendFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_ConfirmLog
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_53_07_PeriodEnd_update_ReconcilationConfirmLog","PeriodendFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PeriodendFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_ReconcilationConfirmLog
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST( ::RED:DATAFROM:: , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("unsuccess")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ValidateConfirmItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeState_Unsuccess
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_20_CreateGltx_PED","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ValidateConfirmItem").size()==0 && ::RED:DATAFROM::.getInt("periodend_type")==2 && red.util.script.REDScriptCalculate.getQueryData($F, " (select gl.code as glaccountcode, if(sum(gl_sum.dr)-sum(gl_sum.cr)<0,sum(gl_sum.cr)-sum(gl_sum.dr),0) as dr, if(sum(gl_sum.dr)-sum(gl_sum.cr)>=0,sum(gl_sum.dr)-sum(gl_sum.cr),0) as cr from postgltxpostgltxsummary gl_sum left join glaccountglaccount gl on gl_sum.glaccount=gl.id where gl_sum.fiscalyears=" + $M.getString("fiscalyearsCode") + " and gl_sum.period=" + $M.getInt("period") + " and gl.charttype >="+red.kernel.dao.SQLTools.SQLString("4")+" group by gl.code having dr>0 or cr>0 order by gl.code) union (select pec.glaccountcode as glaccountcode, if(sum(gl_sum.dr)-sum(gl_sum.cr)>=0,sum(gl_sum.dr)-sum(gl_sum.cr),0) as dr, if(sum(gl_sum.dr)-sum(gl_sum.cr)<0,sum(gl_sum.cr)-sum(gl_sum.dr),0) as cr from postgltxpostgltxsummary gl_sum inner join glaccountglaccount gl on gl_sum.glaccount=gl.id left join (select a.profit_loss_fiscalyears_glaccountcode as glaccountcode from periodendconfigperiodendconfig a inner join fiscalyearsfiscalyears b on a.valid_from_fiscalyearsid=b.id inner join fiscalyearsfiscalyearsperioditem c on b.id=c.fiscalyearsid and a.valid_from_period=c.periodno where b.yearvalue<" + $M.getString("fiscalyearsCode") + " or (b.yearvalue=" + $M.getString("fiscalyearsCode") + " and c.periodno<=" + $M.getInt("period") + ") order by b.yearvalue desc, c.periodno desc limit 1) as pec on true where fiscalyears=" + $M.getString("fiscalyearsCode") + " and period=" + $M.getInt("period") + " and gl.charttype >= "+red.kernel.dao.SQLTools.SQLString("4")+" group by glaccountcode) union (select pec.glaccountcode as glaccountcode, if(sum(gl_sum.dr)-sum(gl_sum.cr)<0,sum(gl_sum.cr)-sum(gl_sum.dr),0) as dr, if(sum(gl_sum.dr)-sum(gl_sum.cr)>=0,sum(gl_sum.dr)-sum(gl_sum.cr),0) as cr from postgltxpostgltxsummary gl_sum inner join glaccountglaccount gl on gl_sum.glaccount=gl.id left join (select a.profit_loss_fiscalyears_glaccountcode as glaccountcode from periodendconfigperiodendconfig a inner join fiscalyearsfiscalyears b on a.valid_from_fiscalyearsid=b.id inner join fiscalyearsfiscalyearsperioditem c on b.id=c.fiscalyearsid and a.valid_from_period=c.periodno where b.yearvalue<" + $M.getString("fiscalyearsCode") + " or (b.yearvalue=" + $M.getString("fiscalyearsCode") + " and c.periodno<=" + $M.getInt("period") + ") order by b.yearvalue desc, c.periodno desc limit 1) as pec on true where fiscalyears=" + $M.getString("fiscalyearsCode") + " and period=" + $M.getInt("period") + " and gl.charttype >= "+red.kernel.dao.SQLTools.SQLString("4")+" group by glaccountcode) union (select pec.glaccountcode as glaccountcode, if(sum(gl_sum.dr)-sum(gl_sum.cr)>=0,sum(gl_sum.dr)-sum(gl_sum.cr),0) as dr, if(sum(gl_sum.dr)-sum(gl_sum.cr)<0,sum(gl_sum.cr)-sum(gl_sum.dr),0) as cr from postgltxpostgltxsummary gl_sum inner join glaccountglaccount gl on gl_sum.glaccount=gl.id left join (select a.retain_earning_glaccountcode as glaccountcode from periodendconfigperiodendconfig a inner join fiscalyearsfiscalyears b on a.valid_from_fiscalyearsid=b.id inner join fiscalyearsfiscalyearsperioditem c on b.id=c.fiscalyearsid and a.valid_from_period=c.periodno where b.yearvalue<" + $M.getString("fiscalyearsCode") + " or (b.yearvalue=" + $M.getString("fiscalyearsCode") + " and c.periodno<=" + $M.getInt("period") + ") order by b.yearvalue desc, c.periodno desc limit 1) as pec on true where fiscalyears=" + $M.getString("fiscalyearsCode") + " and period=" + $M.getInt("period") + " and gl.charttype >= "+red.kernel.dao.SQLTools.SQLString("4")+" group by glaccountcode) ", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_4 orderno=5 returnkey=Create_Gltx_RetainEarning
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx_RetainEarning"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx_RetainEarning"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx_RetainEarning"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ValidateConfirmItem").size()==0 && $RETURN_EXEC.{"Create_Gltx_RetainEarning"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx_RetainEarning"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=Update_Gltx_RetainEarning
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx_RetainEarning"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx_RetainEarning"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_AC_005")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ValidateConfirmItem").size()==0 && $RETURN_EXEC.{"Create_Gltx_RetainEarning"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx_RetainEarning"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=ChangeStateFlow_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("F_53_02_PeriodEnd_RunMonthEnd","PeriodendFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ValidateConfirmItem").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PeriodendFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=run_monthend
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",::RED:DATAFROM::.getString("fiscalyearsCode")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("F_53_03_PeriodEnd_LockPeriod","FiscalyearsFacade",::RED:DATAFROM::.getString("fiscalyearsCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ValidateConfirmItem").size()==0 && ::RED:DATAFROM::.getString("period_lock").equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=FiscalyearsFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=lock_period
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST( ::RED:DATAFROM:: , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_9",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ValidateConfirmItem").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=ChangeState_Success
```

## action ft_58_05_glcenterprocedurepost_undo

```
action-handler-ejbs name=FT_58_05_GlcenterProcedurePost_Undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GltxcenterFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_58_05_01_LoadGltxcenter","GltxcenterFacade",$F.getModel("GltxcenterFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxcenterFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadGltxcenter
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_58_05_02_Create_Gltxcenter_Reverse","GltxcenterFacade",$F.{"GltxcenterFacade", $RETURN_EXEC.{"LoadGltxcenter"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GLC_REVERSE_MODE")==null || $VG.getString("GLC_REVERSE_MODE").equals("REVERSE")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxcenterFacade action=create parameter-list=model_2 orderno=3 returnkey=CreateReverseGltxcenter
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"GltxcenterFacade", $RETURN_EXEC.{"CreateReverseGltxcenter"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltxcenter"} != null && $F.{"GltxcenterFacade", $RETURN_EXEC.{"CreateReverseGltxcenter"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateUnpostReverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_4",red.mapping.Model2ModelUtil.convert("GltxcenterModel","PostglcenterMovementModels",$F.{"GltxcenterFacade", $RETURN_EXEC.{"CreateReverseGltxcenter"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltxcenter"} != null && $F.{"GltxcenterFacade", $RETURN_EXEC.{"CreateReverseGltxcenter"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxcenterFacade", $RETURN_EXEC.{"LoadGltxcenter"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxcenterFacade action=repost_None2Begin parameter-list=pendmodels_4 orderno=5 returnkey=PostReverseGltxcenter
```

## action ft_60_04_01_glinterorderprocedurepost_po

```
action-handler-ejbs name=FT_60_04_01_GlInterOrderProcedurePost_PO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_01_CreateGLI_Revert_PO")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_60_04_01_CreateGLI_PO")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_04_01_glinterorderprocedurepost_rv

```
action-handler-ejbs name=FT_60_04_01_GlInterOrderProcedurePost_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_08_CreateGLI_Revert_RV")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_60_04_08_CreateGLI_RV")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_04_02_glinterorderprocedurepost_ib

```
action-handler-ejbs name=FT_60_04_02_GlInterOrderProcedurePost_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_02_CreateGLI_Revert_IB")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_60_04_02_CreateGLI_IB")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_04_03_glinterorderprocedurepost_gr

```
action-handler-ejbs name=FT_60_04_03_GlInterOrderProcedurePost_GR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_03_CreateGLI_Revert_GR")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_60_04_03_CreateGLI_GR")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_04_04_glinterorderprocedurepost_gi

```
action-handler-ejbs name=FT_60_04_04_GlInterOrderProcedurePost_GI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_04_CreateGLI_Revert_GI")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_60_04_04_CreateGLI_GI")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_04_05_glinterorderprocedurepost_ap

```
action-handler-ejbs name=FT_60_04_05_GlInterOrderProcedurePost_AP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_05_CreateGLI_Revert_AP")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_60_04_05_CreateGLI_AP")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_04_06_glinterorderprocedurepost_pv

```
action-handler-ejbs name=FT_60_04_06_GlInterOrderProcedurePost_PV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_06_CreateGLI_Revert_PV")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_60_04_06_CreateGLI_PV")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_04_07_glinterorderprocedurepost_ar

```
action-handler-ejbs name=FT_60_04_07_GlInterOrderProcedurePost_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_07_CreateGLI_Revert_AR")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_60_04_07_CreateGLI_AR")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1|aPredefineNamePost_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_05_01_glinterorderprocedurepost_undo_po

```
action-handler-ejbs name=FT_60_05_01_GlInterOrderProcedurePost_Undo_PO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_01_CreateGLI_Revert_PO")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_05_02_glinterorderprocedurepost_undo_ib

```
action-handler-ejbs name=FT_60_05_02_GlInterOrderProcedurePost_Undo_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_02_CreateGLI_Revert_IB")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_05_03_glinterorderprocedurepost_undo_gr

```
action-handler-ejbs name=FT_60_05_03_GlInterOrderProcedurePost_Undo_GR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_03_CreateGLI_Revert_GR")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_05_04_glinterorderprocedurepost_undo_gi

```
action-handler-ejbs name=FT_60_05_04_GlInterOrderProcedurePost_Undo_GI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_04_CreateGLI_Revert_GI")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_05_05_glinterorderprocedurepost_undo_ap

```
action-handler-ejbs name=FT_60_05_05_GlInterOrderProcedurePost_Undo_AP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_05_CreateGLI_Revert_AP")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_05_06_glinterorderprocedurepost_undo_pv

```
action-handler-ejbs name=FT_60_05_06_GlInterOrderProcedurePost_Undo_PV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_06_CreateGLI_Revert_PV")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_05_07_glinterorderprocedurepost_undo_ar

```
action-handler-ejbs name=FT_60_05_07_GlInterOrderProcedurePost_Undo_AR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_07_CreateGLI_Revert_AR")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_60_05_08_glinterorderprocedurepost_undo_rv

```
action-handler-ejbs name=FT_60_05_08_GlInterOrderProcedurePost_Undo_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("GltxinternalorderFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PostglinternalorderFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("GltxinternalorderModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PostglinternalorderMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_60_05_08_CreateGLI_Revert_RV")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNameRevert_1 orderno=2 returnkey=Postglinternalorder
```

## action ft_62_03_update_cheque_receive_status

```
action-handler-ejbs name=FT_62_03_Update_Cheque_Receive_Status
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"ARM\")")}
      process ⇒ $P..{"state_1",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("init_type").equals("N")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeState_ARM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"QR\")")}
      process ⇒ $P..{"state_2",new String("successBy_QR02")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeState_QR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("DepositItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && $ITEM.{\"parent_refdoctype\"}.equals(\"RV\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_62_03_01_Update_Rv_PaymentItem_Status","RvFacade",LIST(::RED:DATAFROM::.getProperty("DepositItem"),"parent_refdocno:txNo:key","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && $ITEM.{\"parent_refdoctype\"}.equals(\"RV\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=UpdateRV_PaymentStatus
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","!$ITEM.{\"parent_refdocno\"}.equals(\"\") && $ITEM.{\"parent_refdoctype\"}.equals(\"RV\") && GETSUMVALUE($F.getModel(\"RvFacade\",$ITEM.getProperty(\"parent_refdocno\")).getProperty(\"PaymentItem\"),\"status\")==0")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeStateRv
```

## action ft_62_03_update_cheque_receive_status_undo

```
action-handler-ejbs name=FT_62_03_Update_Cheque_Receive_Status_Undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade= WFControllerFacade action=changeStateWFDIList parameter-list=refList_1|state_1 orderno=2 returnkey=Cancel_QR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"ARM\")")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("init_type").equals("N")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeState_ARM_undo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"QR\")")}
      process ⇒ $P..{"state_3",new String("active")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeState_QR_undo
```

## action gen_ac_m_ap_001_sinv

```
action-handler-ejbs name=GEN_AC_M_AP_001_Sinv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AP_001_Update_Sinv_Apopenitem","SinvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SinvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreAP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AP_002_Create_Apopenitem_From_Sinv","ApopenitemFacade",$F.{"SinvFacade", $RETURN_EXEC.{"PreAP"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $F.{"SinvFacade", $RETURN_EXEC.{"PreAP"}.getProperty("refTxNo")}.getProperty("ApopenItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApopenitemFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_Apopenitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"ApopenitemFacade", $RETURN_EXEC.{"Create_Apopenitem"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("active")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Apopenitem"} != null && $F.{"ApopenitemFacade", $RETURN_EXEC.{"Create_Apopenitem"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeState_Apopenitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_4",red.mapping.Model2ModelUtil.convert("ApopenitemModel","ArapsummaryMovementModels",$F.{"ApopenitemFacade", $RETURN_EXEC.{"Create_Apopenitem"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Apopenitem"} != null && $F.{"ApopenitemFacade", $RETURN_EXEC.{"Create_Apopenitem"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArapsummaryFacade action=repost_None2Begin parameter-list=pendmodels_4 orderno=5 returnkey=PostAP
```

## action gen_ac_m_ap_002_sinv_undo

```
action-handler-ejbs name=GEN_AC_M_AP_002_Sinv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.{"ApopenitemFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AP_005_Update_Apopenitem_By_Pv_Undo","ApopenitemFacade",$F.{"ApopenitemFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")}.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ LIST($F.{"ApopenitemFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApopenitemFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateApopenitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_2",red.mapping.Model2ModelUtil.convert("ApopenitemModel","ArapsummaryMovementModels",$F.{"ApopenitemFacade", $RETURN_EXEC.{"UpdateApopenitem"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ LIST($F.{"ApopenitemFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArapsummaryFacade action=unpost_None2Begin parameter-list=pendmodels_2 orderno=3 returnkey=UnPostAP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"ApopenitemFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ LIST($F.{"ApopenitemFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateApopenitem
```

## action gen_ac_m_ap_003_pv

```
action-handler-ejbs name=GEN_AC_M_AP_003_Pv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AP_003_Update_Pv_ApopenItem","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreAP_Pv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_2",red.mapping.Model2ModelUtil.convert("PvModel","ArapsummaryMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APOpenItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArapsummaryFacade action=repost_None2Begin parameter-list=pendmodels_2 orderno=3 returnkey=PostAP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("APOpenItem").groupBy("flowrefdocno"),"flowrefdocno:flowrefdocno:key","!$ITEM.{\"flowrefdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AP_004_Update_Apopenitem_By_Pv","ApopenitemFacade",LIST(::RED:DATAFROM::.getProperty("APOpenItem").groupBy("flowrefdocno"),"flowrefdocno:flowrefdocno:key","!$ITEM.{\"flowrefdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APOpenItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApopenitemFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=UpdateApopenitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("APOpenItem"), "internal_refdocno:refTxNo|internal_refdoctype:refTxType","GETSUMVALUE($F.{\"ApopenitemFacade\",$ITEM.{\"internal_refdocno\"}}.getProperty(\"GLAccountItem\"),\"status\")==0")}
      process ⇒ $P..{"state_4",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APOpenItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeStateApopenitem
```

## action gen_ac_m_ap_004_pv_undo

```
action-handler-ejbs name=GEN_AC_M_AP_004_Pv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("APOpenItem"),"flowrefdocno:flowrefdocno:key","!$ITEM.{\"flowrefdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AP_005_Update_Apopenitem_By_Pv_Undo","ApopenitemFacade",LIST(::RED:DATAFROM::.getProperty("APOpenItem"),"flowrefdocno:flowrefdocno:key","!$ITEM.{\"flowrefdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APOpenItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApopenitemFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateApopenitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_2",red.mapping.Model2ModelUtil.convert("PvModel","ArapsummaryMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APOpenItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArapsummaryFacade action=unpost_None2Begin parameter-list=pendmodels_2 orderno=3 returnkey=UnpostAP
```

## action gen_ac_m_ap_005_rv

```
action-handler-ejbs name=GEN_AC_M_AP_005_Rv
  industry-sector ⇒ Hotel
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AP_009_Update_Rv_Apopenitem","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ [CON][CON]
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateRv_ApopenItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AP_010_Create_Apopenitem_From_Rv","ApopenitemFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("APOpenItem").size()>0[CON]::RED:DATAFROM::.getProperty("APOpenItem").size()>0[CON]::RED:DATAFROM::.getProperty("APOpenItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApopenitemFacade action=create parameter-list=model_2 orderno=3 returnkey=CreateApopenItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"ApopenitemFacade", $RETURN_EXEC.{"CreateApopenItem"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("active")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateApopenItem"} != null && $F.{"ApopenitemFacade", $RETURN_EXEC.{"CreateApopenItem"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeState_ApopenItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_4",red.mapping.Model2ModelUtil.convert("ApopenitemModel","ArapsummaryMovementModels",$F.{"ApopenitemFacade", $RETURN_EXEC.{"CreateApopenItem"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateApopenItem"} != null && $F.{"ApopenitemFacade", $RETURN_EXEC.{"CreateApopenItem"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArapsummaryFacade action=repost_None2Begin parameter-list=pendmodels_4 orderno=5 returnkey=PostAP
```

## action gen_ac_m_ap_006_rv_undo

```
action-handler-ejbs name=GEN_AC_M_AP_006_Rv_Undo
  industry-sector ⇒ Hotel
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.{"ApopenitemFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AP_006_Load_Apopenitem","ApopenitemFacade",$F.{"ApopenitemFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")}.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApopenitemFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_Apopenitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_2",red.mapping.Model2ModelUtil.convert("ApopenitemModel","ArapsummaryMovementModels",$F.{"ApopenitemFacade", $RETURN_EXEC.{"Load_Apopenitem"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadApopenitem"} != null && $F.{"null", $RETURN_EXEC.{"LoadApopenitem"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArapsummaryFacade action=unpost_None2Begin parameter-list=pendmodels_2 orderno=3 returnkey=Unpost_AP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"ApopenitemFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadApopenitem"} != null && $F.{"null", $RETURN_EXEC.{"LoadApopenitem"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeState_ApopenItem
```

## action gen_ac_m_ap_sinv

```
action-handler-ejbs name=GEN_AC_M_AP_Sinv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AP_Create_Apopenitem_From_Sinv","ApopenitemFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VF.getString("F_AC_do_arap") != null && QUERRYDATA("select b.detailorderno, e.code as glaccountcode, e.name as glaccountname, b.dramount, b.cramount from gltxgltx a left join gltxgltxglaccountitem b on a.id=b.gltxid left join glsubledgerglsubledger c on c.code=(select code from glsubledgerglsubledger z where z.effectivedate <= \'" + ::RED:DATAFROM::.getDate("txDate") + "\' order by effectivedate desc, id desc limit 1) left join glsubledgerglsubledgerglaccountitem d on c.id=d.glsubledgerid left join glaccountglaccount e on b.glaccountid=e.id where a.flow_refdocno=\'" + ::RED:DATAFROM::.getString("txNo") + "\' and a.status <> \'cancel\' and b.glaccountid=d.glaccountid and d.do_ap=\'Y\' order by b.detailorderno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApopenitemFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Apopenitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"ApopenitemFacade", $RETURN_EXEC.{"Create_Apopenitem"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Apopenitem"} != null && $F.{"ApopenitemFacade", $RETURN_EXEC.{"Create_Apopenitem"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeState_Apopenitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_3",red.mapping.Model2ModelUtil.convert("ApopenitemModel","ArapsummaryMovementModels",$F.{"ApopenitemFacade", $RETURN_EXEC.{"Create_Apopenitem"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Apopenitem"} != null && $F.{"ApopenitemFacade", $RETURN_EXEC.{"Create_Apopenitem"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArapsummaryFacade action=repost_None2Begin parameter-list=pendmodels_3 orderno=4 returnkey=Post_AP
```

## action gen_ac_m_ar_001_inv

```
action-handler-ejbs name=GEN_AC_M_AR_001_Inv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"predefinemodel_1",red.mapping.Model2ModelUtil.setpredefine("GEN_AC_P_AR_001_Update_Inv_Aropenitem",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=::RED:USEFACADE:: action=update parameter-list=oldTxNo_1|predefinemodel_1 orderno=2 returnkey=PreAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AR_002_Create_Aropenitem_From_Inv","AropenitemFacade",$F.{"::RED:USEFACADE::", $RETURN_EXEC.{"PreAR"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $F.{"::RED:USEFACADE::", $RETURN_EXEC.{"PreAR"}.getProperty("refTxNo")}.getProperty("AROpenItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=AropenitemFacade action=create parameter-list=model_2 orderno=3 returnkey=CreateAropenitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_3",red.mapping.Model2ModelUtil.convert("AropenitemModel","ArapsummaryMovementModels",$F.{"AropenitemFacade", $RETURN_EXEC.{"CreateAropenitem"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAropenitem"} != null && $F.{"AropenitemFacade", $RETURN_EXEC.{"CreateAropenitem"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArapsummaryFacade action=repost_None2Begin parameter-list=pendmodels_3 orderno=4 returnkey=PostAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"AropenitemFacade", $RETURN_EXEC.{"CreateAropenitem"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("active")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAropenitem"} != null && $F.{"AropenitemFacade", $RETURN_EXEC.{"CreateAropenitem"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeStateAropenitem
```

## action gen_ac_m_ar_002_inv_undo

```
action-handler-ejbs name=GEN_AC_M_AR_002_Inv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.{"AropenitemFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AR_006_Load_Aropenitem","AropenitemFacade",$F.{"AropenitemFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")}.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=AropenitemFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadAropenitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_2",red.mapping.Model2ModelUtil.convert("AropenitemModel","ArapsummaryMovementModels",$F.{"AropenitemFacade", $RETURN_EXEC.{"LoadAropenitem"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAropenitem"} != null && $F.{"AropenitemFacade", $RETURN_EXEC.{"LoadAropenitem"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArapsummaryFacade action=unpost_None2Begin parameter-list=pendmodels_2 orderno=3 returnkey=UnPostAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"AropenitemFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAropenitem"} != null && $F.{"AropenitemFacade", $RETURN_EXEC.{"LoadAropenitem"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateAropenitem
```

## action gen_ac_m_ar_003_rv

```
action-handler-ejbs name=GEN_AC_M_AR_003_Rv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AR_003_Update_Rv_Aropenitem","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreAR_Rv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_2",red.mapping.Model2ModelUtil.convert("RvModel","ArapsummaryMovementModels",$F.{"RvFacade", $RETURN_EXEC.{"PreAR_Rv"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("AROpenItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArapsummaryFacade action=repost_None2Begin parameter-list=pendmodels_2 orderno=3 returnkey=PostAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","true")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AR_007_Update_Inv_Payamout_From_Rv","InvoiceFacade",LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","true"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InvoiceFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=UpdateInvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(::RED:DATAFROM::.getProperty("AROpenItem").groupBy("flowrefdocno"),"flowrefdocno:flowrefdocno:key","!$ITEM.{\"flowrefdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AR_004_Update_Aropenitem_From_Rv","AropenitemFacade",LIST(::RED:DATAFROM::.getProperty("AROpenItem").groupBy("flowrefdocno"),"flowrefdocno:flowrefdocno:key","!$ITEM.{\"flowrefdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("AROpenItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=AropenitemFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=UpdateAropenitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"InvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_5",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=ChangeStateInvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_6",LIST(::RED:DATAFROM::.getProperty("AROpenItem").groupBy("internal_refdocno"), "internal_refdocno:refTxNo|internal_refdoctype:refTxType","GETSUMVALUE($F.{\"AropenitemFacade\",$ITEM.{\"internal_refdocno\"}}.getProperty(\"GLAccountItem\"),\"status\")==0")}
      process ⇒ $P..{"state_6",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("AROpenItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=changeStateAropenitem
```

## action gen_ac_m_ar_004_rv_undo

```
action-handler-ejbs name=GEN_AC_M_AR_004_Rv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("AROpenItem"),"flowrefdocno:flowrefdocno:key","true")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AR_005_Update_Aropenitem_From_Rv_Undo","AropenitemFacade",LIST(::RED:DATAFROM::.getProperty("AROpenItem"),"flowrefdocno:flowrefdocno:key","true"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("AROpenItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=AropenitemFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateAropenitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_2",red.mapping.Model2ModelUtil.convert("RvModel","ArapsummaryMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("AROpenItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArapsummaryFacade action=unpost_None2Begin parameter-list=pendmodels_2 orderno=3 returnkey=UnpostAR
```

## action gen_ac_m_ar_invoice

```
action-handler-ejbs name=GEN_AC_M_AR_Invoice
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AR_Create_Aropenitem_From_Invoice","AropenitemFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ QUERYDATA("select a.txno, a.txdate, a.flow_refdocno, a.businesspartnercode, a.businesspartnername, b.glaccountcode, b.glaccountname from gltxgltx a left join gltxgltxglaccountitem b on a.id=b.gltxid left join glsubledgerglsubledger c on c.code=(select x.code from glsubledgerglsubledger x where x.effectivedate<=a.txdate order by x.effectivedate desc, x.id desc limit 1) left join glsubledgerglsubledgerglaccountitem d on c.id=d.glsubledgerid and b.glaccountid=d.glaccountid where d.do_ar is not null and d.do_ar='Y' and a.flow_refdocno='"+$M.getString("flow_refdocno")+"'","").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=AropenitemFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateAropenitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"AropenitemFacade", $RETURN_EXEC.{"CreateAropenitem"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAropenitem"} != null && $F.{"AropenitemFacade", $RETURN_EXEC.{"CreateAropenitem"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateAropenItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_3",red.mapping.Model2ModelUtil.convert("AropenitemModel","ArapsummaryMovementModels",$F.{"AropenitemFacade", $RETURN_EXEC.{"CreateAropenitem"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateAropenitem"} != null && $F.{"AropenitemFacade", $RETURN_EXEC.{"CreateAropenitem"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArapsummaryFacade action=repost_None2Begin parameter-list=pendmodels_3 orderno=4 returnkey=PostAR
```

## action gen_ac_m_gl_001_inv_gl

```
action-handler-ejbs name=GEN_AC_M_GL_001_Inv_GL
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"predefinemodel_1",red.mapping.Model2ModelUtil.setpredefine("GEN_AC_P_GL_007_Update_Inv_Material",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=::RED:USEFACADE:: action=update parameter-list=oldTxNo_1|predefinemodel_1 orderno=2 returnkey=PreGL_Inv1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"predefinemodel_2",red.mapping.Model2ModelUtil.setpredefine("GEN_AC_P_GL_008_Update_Inv_Difference",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=::RED:USEFACADE:: action=update parameter-list=oldTxNo_2|predefinemodel_2 orderno=3 returnkey=PreGL_Inv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_001_Create_Gltx","GltxFacade",$F.{"::RED:USEFACADE::", $RETURN_EXEC.{"PreGL_Inv"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("wait")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeStateGltx
```

## action gen_ac_m_gl_002_inv_gl_undo

```
action-handler-ejbs name=GEN_AC_M_GL_002_Inv_GL_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_002_Create_Gltx_Undo","GltxFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateContraGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateContraGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateContraGltx
```

## action gen_ac_m_gl_003_rv_gl

```
action-handler-ejbs name=GEN_AC_M_GL_003_Rv_GL
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_009_Update_Rv_Payment","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreGL_Rv1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_010_Update_Rv_GLAccount","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=PreGL_Rv2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_011_Update_Rv_Material","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=PreGL_Rv3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_013_Update_Rv_Difference","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=PreGL_Rv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_001_Create_Gltx","GltxFacade",$F.{"RvFacade", $RETURN_EXEC.{"PreGL_Rv"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_5 orderno=6 returnkey=CreateGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_6",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_6",new String("wait1")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=ChangeStateGltx
```

## action gen_ac_m_gl_004_rv_gl_undo

```
action-handler-ejbs name=GEN_AC_M_GL_004_Rv_GL_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_002_Create_Gltx_Undo","GltxFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateContraGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateContraGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait1")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateContraGltx
```

## action gen_ac_m_gl_005_rvn_gl

```
action-handler-ejbs name=GEN_AC_M_GL_005_RvN_GL
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_009_Update_Rv_Payment","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreGL_Rv1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_010_Update_Rv_GLAccount","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=PreGL_Rv2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_011_Update_Rv_Material","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=PreGL_Rv3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_013_Update_Rv_Difference","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=PreGL_Rv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_003_Create_GltxN","GltxFacade",$F.{"RvFacade", $RETURN_EXEC.{"PreGL_Rv"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_5 orderno=6 returnkey=CreateGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_6",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_6",new String("wait1")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=ChangeStateGltx
```

## action gen_ac_m_gl_006_rvn_gl_undo

```
action-handler-ejbs name=GEN_AC_M_GL_006_RvN_GL_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_004_Create_GltxN_Undo","GltxFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateContraGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateContraGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait1")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateContraGltx
```

## action gen_ac_m_gl_007_sinv_gl

```
action-handler-ejbs name=GEN_AC_M_GL_007_Sinv_GL
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_014_Update_Sinv_Material","SinvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SinvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreGL_Sinv1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_015_Update_Sinv_Difference","SinvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SinvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=PreGL_Sinv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_001_Create_Gltx","GltxFacade",$F.{"SinvFacade", $RETURN_EXEC.{"PreGL_Sinv"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("wait")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeState_Gltx
```

## action gen_ac_m_gl_008_sinv_gl_undo

```
action-handler-ejbs name=GEN_AC_M_GL_008_Sinv_GL_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_002_Create_Gltx_Undo","GltxFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateContraGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateContraGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeState_Gltx
```

## action gen_ac_m_gl_009_pv_gl

```
action-handler-ejbs name=GEN_AC_M_GL_009_Pv_GL
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_016_Update_Pv_Material","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreGL_Pv1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_017_Update_Pv_Payment","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=PreGL_Pv2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_018_Update_Pv_Witholdingtax","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=PreGL_Pv3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_019_Update_Pv_GLAccount","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=PvGL_Pv4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_020_Update_Pv_Difference","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=PreGL_Pv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_001_Create_Gltx","GltxFacade",$F.{"PvFacade", $RETURN_EXEC.{"PreGL_Pv"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_6 orderno=7 returnkey=CreateGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_7",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("wait1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=ChangeState_Gltx
```

## action gen_ac_m_gl_010_pv_gl_undo

```
action-handler-ejbs name=GEN_AC_M_GL_010_Pv_GL_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_002_Create_Gltx_Undo","GltxFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateContraGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateContraGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateContraGltx
```

## action gen_ac_m_gl_011_gl_post

```
action-handler-ejbs name=GEN_AC_M_GL_011_GL_Post
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=PostGL
```

## action gen_ac_m_gl_012_gl_unpost

```
action-handler-ejbs name=GEN_AC_M_GL_012_GL_UnPost
  industry-sector ⇒ General
```

## action gen_ac_m_gl_013_pvn_gl

```
action-handler-ejbs name=GEN_AC_M_GL_013_PvN_GL
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_016_Update_Pv_Material","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreGL_Pv1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_017_Update_Pv_Payment","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=PreGL_Pv2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_018_Update_Pv_Witholdingtax","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=PreGL_Pv3
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_019_Update_Pv_GLAccount","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=PreGL_Pv4
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_020_Update_Pv_Difference","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=PreGL_Pv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_003_Create_GltxN","GltxFacade",$F.{"PvFacade", $RETURN_EXEC.{"PreGL_Pv"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_6 orderno=7 returnkey=CreateGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_7",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("wait1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=ChangeState_Gltx
```

## action gen_ac_m_gl_014_pvn_gl_undo

```
action-handler-ejbs name=GEN_AC_M_GL_014_PvN_GL_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_004_Create_GltxN_Undo","GltxFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateContraGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateContraGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateContraGltx
```

## action gen_ac_m_gl_015_gltxmanual

```
action-handler-ejbs name=GEN_AC_M_GL_015_GltxManual
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_005_Update_Gltx_Manual","GltxFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateGltxManual
```

## action gen_ac_m_gl_017_dpo_gl

```
action-handler-ejbs name=GEN_AC_M_GL_017_Dpo_GL
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("AC_Update_Dpo_GLItem","DpoFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DpoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreGL1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("AC_Update_Dpo_Difference_GLItem","DpoFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DpoFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=PreGL
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("AC_Create_Gltx","GltxFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeStateGltx
```

## action gen_ac_m_gl_018_dpo_gl_undo

```
action-handler-ejbs name=GEN_AC_M_GL_018_Dpo_GL_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_002_Create_Gltx_Undo","GltxFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateGltxContra
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateGltxContra"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltxContra"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltxContra"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateGltxContra
```

## action gen_ac_m_gl_019_sinvn_gl

```
action-handler-ejbs name=GEN_AC_M_GL_019_SinvN_GL
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_014_Update_Sinv_Material","SinvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SinvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreGL_Sinv1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_015_Update_Sinv_Difference","SinvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SinvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=PreGL_Sinv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_003_Create_GltxN","GltxFacade",$F.{"SinvFacade", $RETURN_EXEC.{"PreGL_Sinv"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("wait")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeState_Gltx
```

## action gen_ac_m_gl_020_sinvn_gl_undo

```
action-handler-ejbs name=GEN_AC_M_GL_020_SinvN_GL_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_004_Create_GltxN_Undo","GltxFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateContraGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateContraGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateContraGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateContraGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeState_Gltx
```

## action gen_ac_m_gl_021_gl_monthend

```
action-handler-ejbs name=GEN_AC_M_GL_021_GL_MonthEnd
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_023_Create_Lockdata","LockdataFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ $F.getModel("LockdataFacade","processyear="+::RED:DATAFROM::.getProperty("fiscalyear"))==null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=LockdataFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateLockData
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("fiscalyear")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_023_Create_Lockdata","LockdataFacade",::RED:DATAFROM::.getString("fiscalyear"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ $F.getModel("LockdataFacade","processyear="+::RED:DATAFROM::.getProperty("fiscalyear")).getProperty("PeriodItem[processmonth="+::RED:DATAFROM::.getProperty("period")+"]")==null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=LockdataFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=UpdateLockData
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.getModels("GltxFacade","fiscalyear="+::RED:DATAFROM::.getProperty("fiscalyear")+",period="+::RED:DATAFROM::.getProperty("period")+",status=wait"),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("lock_wait")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeState_Gltx_wait
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.getModels("GltxFacade","fiscalyear="+::RED:DATAFROM::.getProperty("fiscalyear")+",period="+::RED:DATAFROM::.getProperty("period")+",status=wait1"),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_4",new String("lock_wait1")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeState_Gltx_wait1
```

## action gen_ac_m_gl_022_gl_monthend_undo

```
action-handler-ejbs name=GEN_AC_M_GL_022_GL_MonthEnd_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("fiscalyear")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_024_UndoCreate_Lockdata","LockdataFacade",::RED:DATAFROM::.getString("fiscalyear"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=LockdataFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Remove_LockData
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("GltxFacade","fiscalyear="+::RED:DATAFROM::.getProperty("fiscalyear")+",period="+::RED:DATAFROM::.getProperty("period")+",status=lock_wait"),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=Unlock_Gltx_state_wait
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.getModels("GltxFacade","fiscalyear="+::RED:DATAFROM::.getProperty("fiscalyear")+",period="+::RED:DATAFROM::.getProperty("period")+",status=lock_wait1"),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("wait1")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=Unlock_Gltx_state_wait1
```

## action gen_ac_m_gl_025_dpon_gl

```
action-handler-ejbs name=GEN_AC_M_GL_025_DpoN_GL
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("AC_Update_Dpo_GLItem","DpoFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DpoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreGL1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("AC_Update_Dpo_Difference_GLItem","DpoFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DpoFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=PreGL_Dpo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_003_Create_GltxN","GltxFacade",$F.{"DpoFacade", $RETURN_EXEC.{"PreGL_Dpo"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $RETURN_EXEC.{"CreateGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeStateGltx
```

## action gen_ac_m_gl_026_dpon_gl_undo

```
action-handler-ejbs name=GEN_AC_M_GL_026_DpoN_GL_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_004_Create_GltxN_Undo","GltxFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateContraGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateContraGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("GLItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateContraGltx
```

## action gen_ac_m_gl_invoice_gl

```
action-handler-ejbs name=GEN_AC_M_GL_Invoice_GL
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Invoice_Update_MovementType","InvoiceFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreGL_Invoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_From_Invoice","GltxFacade",$F.{"InvoiceFacade", $RETURN_EXEC.{"PreGL_Invoice"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"GltxFacade", $RETURN_EXEC.{"Update_Gltx_AfterCreate"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("wait")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeState_Gltx_Wait
```

## action gen_ac_m_gl_invoice_gl_undo

```
action-handler-ejbs name=GEN_AC_M_GL_Invoice_GL_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_LoadGltx","GltxFacade",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Reverse","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GL_REVERSE_MODE")==null || $VG.getString("GL_REVERSE_MODE").equals("REVERSE")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_2 orderno=3 returnkey=CreateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("wait")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateUnpostReverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_4",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_4 orderno=5 returnkey=PostReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_5",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=ChangeStatePostReverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Negative","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GL_REVERSE_MODE").equals("NEGATIVE")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_6 orderno=7 returnkey=CreateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_7",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("wait")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=ChangeStateUnpostNegative
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_8",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_8 orderno=9 returnkey=PostNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_9",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_9",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=ChangeStatePostGltxNegative
```

## action gen_ac_m_gl_postgl

```
action-handler-ejbs name=GEN_AC_M_GL_PostGL
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=PostGLTx
```

## action gen_ac_m_gl_pv_gl

```
action-handler-ejbs name=GEN_AC_M_GL_Pv_GL
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Pv_Update_MovementType","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreGL_Pv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_From_Pv","GltxFacade",$F.{"PvFacade", $RETURN_EXEC.{"PreGL_Pv"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"GltxFacade", $RETURN_EXEC.{"Update_Gltx_AfterCreate"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeState_Gltx
```

## action gen_ac_m_gl_pv_gl_undo

```
action-handler-ejbs name=GEN_AC_M_GL_Pv_GL_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_LoadGltx","GltxFacade",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Reverse","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GL_REVERSE_MODE")==null || $VG.getString("GL_REVERSE_MODE").equals("REVERSE")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_2 orderno=3 returnkey=CreateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateUnpostReverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_4",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_4 orderno=5 returnkey=PostReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_5",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=ChangeStatePostReverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Negative","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GL_REVERSE_MODE").equals("NEGATIVE")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_6 orderno=7 returnkey=CreateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_7",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=ChangeStateUnpostNegative
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_8",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_8 orderno=9 returnkey=PostNegativeGltx
```

## action gen_ac_m_gl_reverse_ap3

```
action-handler-ejbs name=GEN_AC_M_GL_Reverse_AP3
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",((Model)LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","!$ITEM.getProperty(\"parent_refdoctype\").equals(\"IB\")").get(0)).getProperty("refTxNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_LoadGltx","GltxFacade",((Model)LIST($F.getModels("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","!$ITEM.getProperty(\"parent_refdoctype\").equals(\"IB\")").get(0)).getProperty("refTxNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where flow_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=cancel_GLTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Reverse","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GL_REVERSE_MODE")==null || $VG.getString("GL_REVERSE_MODE").equals("REVERSE")) && $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Negative","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GL_REVERSE_MODE").equals("NEGATIVE") && $RETURN_EXEC.{"LoadGltx"} != null) && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_5 orderno=6 returnkey=CreateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=ChangeStateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" and (a.parent_refdoctype<>"+red.kernel.dao.SQLTools.SQLString("IB")+" and a.flow_refdoctype="+red.kernel.dao.SQLTools.SQLString("AP3")+") group by a.txno having gltxno is not null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=success_revert_GLTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARU_LoadARU","ArsubledgerupdateFacade",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM arsubledgerupdatearsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and parent_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=LoadARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_9",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=cancel_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_10",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=success_revert_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_11",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_ARU_Reverse","ArsubledgerupdateFacade",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_11 orderno=12 returnkey=CreateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_12",$CURRENTUSERID}
      process ⇒ $P..{"txType_12",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_12",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_12",new String("new")}
      process ⇒ $P..{"bpName_12",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_12|txType_12|txNo_12|state_12|bpName_12 orderno=13 returnkey=ChangeStateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_13",(new Integer(0))}
      process ⇒ $P..{"refList_13",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_13",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_13|refList_13|state_13 orderno=14 returnkey=success_revert_h_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_14",red.mapping.Model2ModelUtil.convert("ArsubledgerupdateModel","PostarsubledgerMovementModels",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_14 orderno=15 returnkey=Unpost_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_15",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_15",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APU_LoadAPU","ApsubledgerupdateFacade",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM apsubledgerupdateapsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and parent_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=update parameter-list=oldTxNo_15|model_15 orderno=16 returnkey=LoadAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_16",(new Integer(0))}
      process ⇒ $P..{"refList_16",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_16",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_16|refList_16|state_16 orderno=17 returnkey=cancel_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_17",(new Integer(0))}
      process ⇒ $P..{"refList_17",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_17",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_17|refList_17|state_17 orderno=18 returnkey=success_revert_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_18",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_APU_Reverse","ApsubledgerupdateFacade",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_18 orderno=19 returnkey=CreateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_19",$CURRENTUSERID}
      process ⇒ $P..{"txType_19",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_19",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_19",new String("new")}
      process ⇒ $P..{"bpName_19",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_19|txType_19|txNo_19|state_19|bpName_19 orderno=20 returnkey=ChangeStateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_20",(new Integer(0))}
      process ⇒ $P..{"refList_20",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_20",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_20|refList_20|state_20 orderno=21 returnkey=success_revert_h_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_21",red.mapping.Model2ModelUtil.convert("ApsubledgerupdateModel","PostapsubledgerMovementModels",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_21 orderno=22 returnkey=UnPostAPU
```

## action gen_ac_m_gl_reverse_prc_aj

```
action-handler-ejbs name=GEN_AC_M_GL_Reverse_PRC_AJ
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("PricechangeFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_P_LoadPRC","PricechangeFacade",$F.getModel("PricechangeFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select txno from pricechangepricechange a where a.status="+red.kernel.dao.SQLTools.SQLString("success")+" and a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PricechangeFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadPRC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.getModel("GltxFacade","flow_refdocno="+$F.{"PricechangeFacade", $RETURN_EXEC.{"LoadPRC"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_LoadGltx","GltxFacade",$F.getModel("GltxFacade","flow_refdocno="+$F.{"PricechangeFacade", $RETURN_EXEC.{"LoadPRC"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo"),$F.{"PricechangeFacade", $RETURN_EXEC.{"LoadPRC"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadPRC"} != null && $F.{"PricechangeFacade", $RETURN_EXEC.{"LoadPRC"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where flow_refdocno= "+red.kernel.dao.SQLTools.SQLString($F.{"PricechangeFacade", $RETURN_EXEC.{"LoadPRC"}.getProperty("refTxNo")}.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=LoadGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=cancel_GLTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Reverse","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GL_REVERSE_MODE")==null || $VG.getString("GL_REVERSE_MODE").equals("REVERSE")) && $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_4 orderno=5 returnkey=CreateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"txType_5",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_5",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_5|txType_5|txNo_5|state_5|bpName_5 orderno=6 returnkey=ChangeStateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Negative","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("GL_REVERSE_MODE").equals("NEGATIVE") && $RETURN_EXEC.{"LoadGltx"} != null) && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_6 orderno=7 returnkey=CreateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_7",$CURRENTUSERID}
      process ⇒ $P..{"txType_7",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_7",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_7",new String("new")}
      process ⇒ $P..{"bpName_7",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_7|txType_7|txNo_7|state_7|bpName_7 orderno=8 returnkey=ChangeStateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_8",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=success_revert_GLTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_9",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARU_LoadARU","ArsubledgerupdateFacade",$F.getModel("ArsubledgerupdateFacade","flow_refdocno="+$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM arsubledgerupdatearsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and parent_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=update parameter-list=oldTxNo_9|model_9 orderno=10 returnkey=LoadARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_10",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=cancel_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_11",(new Integer(0))}
      process ⇒ $P..{"refList_11",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_11",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_11|refList_11|state_11 orderno=12 returnkey=success_revert_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_12",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_ARU_Reverse","ArsubledgerupdateFacade",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_12 orderno=13 returnkey=CreateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_13",$CURRENTUSERID}
      process ⇒ $P..{"txType_13",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_13",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_13",new String("new")}
      process ⇒ $P..{"bpName_13",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_13|txType_13|txNo_13|state_13|bpName_13 orderno=14 returnkey=ChangeStateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_14",(new Integer(0))}
      process ⇒ $P..{"refList_14",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_14",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_14|refList_14|state_14 orderno=15 returnkey=success_revert_h_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_15",red.mapping.Model2ModelUtil.convert("ArsubledgerupdateModel","PostarsubledgerMovementModels",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_15 orderno=16 returnkey=Unpost_ARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_16",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_16",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_APU_LoadAPU","ApsubledgerupdateFacade",$F.getModel("ApsubledgerupdateFacade","flow_refdocno="+$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM apsubledgerupdateapsubledgerupdate where status not in ("+red.kernel.dao.SQLTools.SQLString("cancel")+","+red.kernel.dao.SQLTools.SQLString("success_revert")+") and parent_refdocno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" order by flow_refdocno", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=update parameter-list=oldTxNo_16|model_16 orderno=17 returnkey=LoadAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_17",(new Integer(0))}
      process ⇒ $P..{"refList_17",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_17",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_17|refList_17|state_17 orderno=18 returnkey=cancel_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_18",(new Integer(0))}
      process ⇒ $P..{"refList_18",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_18",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_18|refList_18|state_18 orderno=19 returnkey=success_revert_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_19",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_APU_Reverse","ApsubledgerupdateFacade",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=create parameter-list=model_19 orderno=20 returnkey=CreateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_20",$CURRENTUSERID}
      process ⇒ $P..{"txType_20",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_20",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_20",new String("new")}
      process ⇒ $P..{"bpName_20",new String("GEN_FI_012_APUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_20|txType_20|txNo_20|state_20|bpName_20 orderno=21 returnkey=ChangeStateReverseAPU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_21",(new Integer(0))}
      process ⇒ $P..{"refList_21",LIST($F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_21",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_21|refList_21|state_21 orderno=22 returnkey=success_revert_h_APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_22",red.mapping.Model2ModelUtil.convert("ApsubledgerupdateModel","PostapsubledgerMovementModels",$F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadAPU"} != null && $F.{"ApsubledgerupdateFacade", $RETURN_EXEC.{"LoadAPU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostapsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_22 orderno=23 returnkey=UnPostAPU
```

## action gen_ac_m_gl_rv_gl

```
action-handler-ejbs name=GEN_AC_M_GL_Rv_GL
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Rv_Update_MovementType","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreGL_Rv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_From_Rv","GltxFacade",$F.{"RvFacade", $RETURN_EXEC.{"PreGL_Rv"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"GltxFacade", $RETURN_EXEC.{"Update_Gltx_AfterCreate"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeState_Gltx
```

## action gen_ac_m_gl_rv_gl_undo

```
action-handler-ejbs name=GEN_AC_M_GL_Rv_GL_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_LoadGltx","GltxFacade",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Reverse","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GL_REVERSE_MODE")==null || $VG.getString("GL_REVERSE_MODE").equals("REVERSE")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_2 orderno=3 returnkey=CreateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateUnpostReverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_4",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_4 orderno=5 returnkey=PostReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_5",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=ChangeStatePostReverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Negative","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GL_REVERSE_MODE").equals("NEGATIVE")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_6 orderno=7 returnkey=CreateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_7",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("wait1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=ChangeStateUnpostNegative
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_8",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_8 orderno=9 returnkey=PostNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_9",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_9",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=ChangeStatePostGltxNegative
```

## action gen_ac_m_gl_sinv_gl

```
action-handler-ejbs name=GEN_AC_M_GL_Sinv_GL
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Sinv_Update_MovementType","SinvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SinvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PreGL_Sinv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_From_Sinv","GltxFacade",$F.{"SinvFacade", $RETURN_EXEC.{"PreGL_Sinv"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $VF.getString("F_AC_do_gl")==null && $VF.getString("F_AC_do_gl").toUpperCase().equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null[CON]$RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"GltxFacade", $RETURN_EXEC.{"Update_Gltx_AfterCreate"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("wait")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null[CON]$RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeState_Gltx_Wait
```

## action gen_ac_m_gl_sinv_gl_undo

```
action-handler-ejbs name=GEN_AC_M_GL_Sinv_GL_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_LoadGltx","GltxFacade",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Reverse","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GL_REVERSE_MODE")==null || $VG.getString("GL_REVERSE_MODE").equals("REVERSE")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_2 orderno=3 returnkey=CreateReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("wait")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateUnpostReverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_4",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",$F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_4 orderno=5 returnkey=PostReverseGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_5",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateReverseGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=ChangeStatePostReverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_Gltx_Negative","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GL_REVERSE_MODE").equals("NEGATIVE")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_6 orderno=7 returnkey=CreateNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_7",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("wait")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=ChangeStateUnpostNegative
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_8",red.mapping.Model2ModelUtil.convert("GltxModel","PostgltxMovementModels",$F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostgltxFacade action=repost_None2Begin parameter-list=pendmodels_8 orderno=9 returnkey=PostNegativeGltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_9",LIST($F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_9",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateNegativeGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"CreateNegativeGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getString("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=ChangeStatePostGltxNegative
```

## action gen_ac_m_vat_create_taxinvoice_purchase

```
action-handler-ejbs name=GEN_AC_M_Vat_Create_TaxInvoice_Purchase
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_Vat_Create_TaxInvoice_Purchase","TaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VF.getString("F_AC_do_taxinvoice") != null && $VF.getString("F_AC_do_taxinvoice").toUpperCase().equals("Y") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=CreatePurchaseInvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("TaxinvoiceFacade","status=new,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","!$ITEM.getProperty(\"txNo\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStatePurchaseInvoice
```

## action gen_ac_m_vat_create_taxinvoice_purchase_undo

```
action-handler-ejbs name=GEN_AC_M_Vat_Create_TaxInvoice_Purchase_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStatePurchaseInvoice
```

## action gen_ac_m_vat_create_taxinvoice_sales

```
action-handler-ejbs name=GEN_AC_M_Vat_Create_TaxInvoice_Sales
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_Vat_Create_TaxInvoice_Sales","TaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateSalesInvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("TaxinvoiceFacade","status=new,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","!$ITEM.getProperty(\"txNo\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateSalesInvoice"} != null && $F.{"TaxinvoiceFacade", $RETURN_EXEC.{"CreateSalesInvoice"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateSalesInvoice
```

## action gen_ac_m_vat_create_taxinvoice_sales_undo

```
action-handler-ejbs name=GEN_AC_M_Vat_Create_TaxInvoice_Sales_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.getModels("TaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","!$ITEM.getProperty(\"txNo\").equals(\"\")")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateSalesInvoice
```

## action gen_ac_m_vat_inputtax

```
action-handler-ejbs name=GEN_AC_M_Vat_InputTax
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("InputtaxItem"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_Vat_Update_TaxInvoice_From_InputTax","TaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("InputtaxItem"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdatePurchaseInvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("InputtaxItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStatePurchaseInvoice
```

## action gen_ac_m_vat_inputtax_undo

```
action-handler-ejbs name=GEN_AC_M_Vat_InputTax_Undo
  industry-sector ⇒ GEN_AC_M_Vat_InputTax_Undo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("InputtaxItem"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_Vat_Update_TaxInvoice_From_InputTax_Undo","TaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("InputtaxItem"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UndoUpdatePurchaseInvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("InputtaxItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStatePurchaseInvoice
```

## action gen_ac_m_vat_outputtax

```
action-handler-ejbs name=GEN_AC_M_Vat_OutputTax
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("OutputtaxItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"state_1",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateSalesInvoice
```

## action gen_ac_m_vat_outputtax_undo

```
action-handler-ejbs name=GEN_AC_M_Vat_OutputTax_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("OutputtaxItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"state_1",new String("new")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateSalesInvoice
```

## action gen_ac_m_vat_vatform

```
action-handler-ejbs name=GEN_AC_M_Vat_VatForm
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"inputtax_refdocno:refTxNo|inputtax_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"state_1",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateInputTax
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::,"outputtax_refdocno:refTxNo|outputtax_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateOutputTax
```

## action gen_ac_m_vat_vatform_undo

```
action-handler-ejbs name=GEN_AC_M_Vat_VatForm_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"inputtax_refdocno:refTxNo|inputtax_refdoctype:refTxType",""!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")"")}
      process ⇒ $P..{"state_1",new String("new")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateInputTax
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::,"outputtax_refdocno:refTxNo|outputtax_refdoctype:refTxType",""!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")"")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateOutputTax
```

## action gen_co_ftm_002

```
action-handler-ejbs name=GEN_CO_FTM_002
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_CO_FTP_002","BudgetupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=BudgetupdateFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateBGUpdate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"BudgetupdateFacade", $RETURN_EXEC.{"CreateBGUpdate"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateBGUpdate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_3",red.mapping.Model2ModelUtil.convert("BudgetupdateModel","PostbudgetMovementModels",$F.{"BudgetupdateFacade", $RETURN_EXEC.{"CreateBGUpdate"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostbudgetFacade action=repost_None2Begin parameter-list=pendmodels_3 orderno=4 returnkey=PostBudget
```

## action gen_create_reminder

```
action-handler-ejbs name=GEN_CREATE_Reminder
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_CREATE_Reminder_From_ReminderItem","ReminderFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReminderItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ReminderFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateReminder 
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("ReminderFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReminderItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateReminder
```

## action gen_fi_create_ar_by_stx

```
action-handler-ejbs name=GEN_FI_CREATE_AR_BY_STX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_CREATE_AR_BY_STX","ArFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (! ::RED:DATAFROM::.getString("flow_refdoctype").equals("RV")) && (red.plugin.core.CoreFunction.getWFBPFlowAttribute(::RED:DATAFROM::, "GEN_FI_008_Sales_TaxInvoice", "confirmSTX" , ::RED:DATAFROM::.getString("txType"), "new", "GET_IS_AUTOCREATE_AR").equals("Y"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_1 orderno=2 returnkey=createAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("ArFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2","GEN_FI_005_"+$F.{"ArFacade", $RETURN_EXEC.{"createAR"}.getProperty("refTxNo")}.getString("txType")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createAR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"createAR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createflowAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"ArFacade", $RETURN_EXEC.{"createAR"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_AR_01_Reference_to_Material","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"createAR"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"createAR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createAR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"createAR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=updateAR_MaterialItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"ArFacade", $RETURN_EXEC.{"createAR"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AR_Update_AfterCreate","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"createAR"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"createAR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createAR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"createAR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=updateAR_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"ArFacade", $RETURN_EXEC.{"createAR"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_INIT_AR_BillingItem_BY_MaterialItem","ArFacade",$F.{"ArFacade", $RETURN_EXEC.{"createAR"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ArFacade", $RETURN_EXEC.{"createAR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createAR"} != null && $F.{"ArFacade", $RETURN_EXEC.{"createAR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=updateAR_BillingItem
```

## action gen_fi_ftm_002_pv_create_ptx_undo

```
action-handler-ejbs name=GEN_FI_FTM_002_PV_CREATE_PTX_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM pvpv a, purchasetaxinvoicepurchasetaxinvoice b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by b.txno","true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_002_PV_AUTO_CREATE_PTX").equals("Y") && ::RED:DATAFROM::.getDouble("vat_amount")!=0 && ( ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP1") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP2") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP7"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=cancel_PTX_createFromPV
```

## action gen_fi_ftm_004_rv_create_stx_undo

```
action-handler-ejbs name=GEN_FI_FTM_004_RV_CREATE_STX_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM rvrv a, salestaxinvoicesalestaxinvoice b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo"))+" group by b.txno","true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_006_RV_AUTO_CREATE_STX").equals("Y") && ( (::RED:DATAFROM::.getString("flow_refdoctype").equals("AR1") && ::RED:DATAFROM::.getDouble("vat_amount")!=0) || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR2") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR7") ) && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=cancel_STX_createFromRV
```

## action gen_fi_ftm_005_ib_create_ptx

```
action-handler-ejbs name=GEN_FI_FTM_005_IB_CREATE_PTX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_PTX_BY_IB","PurchasetaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_PC_005_AUTO_CREATE_PTX").equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=createPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_004_Purchase_TaxInvoice")}
    and-condition
      condition ⇒ $VG.getString("GEN_PC_005_AUTO_CREATE_PTX").equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createflowPTX
```

## action gen_fi_ftm_009_pr_create_pra

```
action-handler-ejbs name=GEN_FI_FTM_009_PR_CREATE_PRA
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_PRA_BY_PR","PraFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT B.* FROM prpr A, prprpistatusitem B WHERE A.TXNO="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+ " AND APPROVE_STATUS=1 AND A.ID=B.PRID", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PraFacade action=create parameter-list=model_1 orderno=2 returnkey=CreatePra
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"PraFacade", $RETURN_EXEC.{"CreatePra"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreatePra"} != null && $F.{"PraFacade", $RETURN_EXEC.{"CreatePra"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=change_state
```

## action gen_fi_initial_pv_from_ap

```
action-handler-ejbs name=GEN_FI_Initial_PV_from_AP
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PV\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Initial_Invoice_APtoPV","PvFacade",LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PV\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0 && ( ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP1") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP2") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP7") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=invoiceAP1_2_7 to PV
```

## action gen_fi_m_01_changestate_ptx

```
action-handler-ejbs name=GEN_FI_M_01_ChangeState_PTX
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.getModels("PurchasetaxinvoiceFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("tax_netamount_after_vat")>::RED:DATAFROM::.getProperty("pay_amount") && (::RED:DATAFROM::.getString("flow_refdoctype").equals("AP3") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP4") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB5") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP6") || ::RED:DATAFROM::.getString("parent_refdoctype").equals("AP2") || ::RED:DATAFROM::.getString("parent_refdoctype").equals("AP7") || ::RED:DATAFROM::.getString("flow_refdoctype").equals(""))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("PurchasetaxinvoiceFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("tax_netamount_after_vat")<=::RED:DATAFROM::.getProperty("pay_amount") && (::RED:DATAFROM::.getString("flow_refdoctype").equals("AP3") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP4") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB5") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP6") || ::RED:DATAFROM::.getString("parent_refdoctype").equals("AP2") || ::RED:DATAFROM::.getString("parent_refdoctype").equals("AP7") || ::RED:DATAFROM::.getString("flow_refdoctype").equals(""))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.getModels("PurchasetaxinvoiceFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"txNo\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_3",new String("activeS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("tax_netamount_after_vat")>::RED:DATAFROM::.getProperty("pay_amount") && (::RED:DATAFROM::.getString("parent_refdoctype").equals("AP1") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.getModels("PurchasetaxinvoiceFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"txNo\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_4",new String("successS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("tax_netamount_after_vat")<=::RED:DATAFROM::.getProperty("pay_amount") && ::RED:DATAFROM::.getString("parent_refdoctype").equals("AP1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=successTS
```

## action gen_fi_m_01_changestate_stx

```
action-handler-ejbs name=GEN_FI_M_01_ChangeState_STX
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.getModels("SalestaxinvoiceFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("tax_netamount_after_vat")>::RED:DATAFROM::.getProperty("pay_amount") && (::RED:DATAFROM::.getString("flow_refdoctype").equals("AR3") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR4") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR6") || ::RED:DATAFROM::.getString("parent_refdoctype").equals("AR2") || ::RED:DATAFROM::.getString("parent_refdoctype").equals("AR7"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("SalestaxinvoiceFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("tax_netamount_after_vat")<=::RED:DATAFROM::.getProperty("pay_amount") && (::RED:DATAFROM::.getString("flow_refdoctype").equals("AR3") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR4") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR6") || ::RED:DATAFROM::.getString("parent_refdoctype").equals("AR2") || ::RED:DATAFROM::.getString("parent_refdoctype").equals("AR7") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("") || (::RED:DATAFROM::.getString("parent_refdoctype").equals("AR1") && ::RED:DATAFROM::.getString("movementtypeCode").equals("STX-01") ))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.getModels("SalestaxinvoiceFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"txNo\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_3",new String("activeS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("tax_netamount_after_vat")>::RED:DATAFROM::.getProperty("pay_amount") && (::RED:DATAFROM::.getString("parent_refdoctype").equals("AR1") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AR5"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.getModels("SalestaxinvoiceFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"txNo\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_4",new String("successS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("tax_netamount_after_vat")<=::RED:DATAFROM::.getProperty("pay_amount") && ::RED:DATAFROM::.getString("parent_refdoctype").equals("AR1") && ::RED:DATAFROM::.getString("movementtypeCode").equals("STX-03")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=successTS
```

## action gen_fi_m_03_changestate_stx

```
action-handler-ejbs name=GEN_FI_M_03_ChangeState_STX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.getModels("SalestaxinvoiceFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("tax_netamount_after_vat")>::RED:DATAFROM::.getProperty("pay_amount") && (::RED:DATAFROM::.getString("flow_refdoctype").equals("AP3") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP4") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP6") || ::RED:DATAFROM::.getString("parent_refdoctype").equals("AP2") || ::RED:DATAFROM::.getString("parent_refdoctype").equals("AP7"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("SalestaxinvoiceFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("tax_netamount_after_vat")<=::RED:DATAFROM::.getProperty("pay_amount") && (::RED:DATAFROM::.getString("flow_refdoctype").equals("AP3") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP4") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP6") || ::RED:DATAFROM::.getString("parent_refdoctype").equals("AP2") || ::RED:DATAFROM::.getString("parent_refdoctype").equals("AP7"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.getModels("SalestaxinvoiceFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"txNo\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_3",new String("activeTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("tax_netamount_after_vat")>::RED:DATAFROM::.getProperty("pay_amount") && (::RED:DATAFROM::.getString("parent_refdoctype").equals("AP1") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("AP5"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.getModels("SalestaxinvoiceFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"txNo\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_4",new String("successTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("tax_netamount_after_vat")<=::RED:DATAFROM::.getProperty("pay_amount") && ::RED:DATAFROM::.getString("parent_refdoctype").equals("AP1")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=successTS
```

## action gen_fi_m_04_01_changestate_stx

```
action-handler-ejbs name=GEN_FI_M_04_01_ChangeState_STX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("DepositItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_1",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("DepositItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("DepositItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\") && GETSUMVALUE($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_3",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successT
```

## action gen_fi_m_05_changestate_stx_from_ar5

```
action-handler-ejbs name=GEN_FI_M_05_ChangeState_STX_from_AR5
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"wait2\") && ($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdoctype\").equals(\"\") || $F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdoctype\").equals(\"OB5\"))")}
      process ⇒ $P..{"state_1",new String("activeTS")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeTS
```

## action gen_fi_m_05_changestate_stx_from_ar6

```
action-handler-ejbs name=GEN_FI_M_05_ChangeState_STX_from_AR6
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"wait2\") && ($F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdoctype\").equals(\"\"))")}
      process ⇒ $P..{"state_1",new String("activeT")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=activeT
```

## action gen_fi_m_ap_update_prepaiditem_undo

```
action-handler-ejbs name=GEN_FI_M_AP_Update_PrepaidItem_UNDO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"PTX\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_31_02_02_Update_Payamount_UNDO","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.startsWith(\"PTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_headerPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"PTX\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")}
      process ⇒ $P..{"state_2",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getDouble("netamount_after_vat")==(::RED:DATAFROM::.getDouble("prepaid_amount"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=update_statePTX
```

## action gen_fi_m_ar3_update_ar1

```
action-handler-ejbs name=GEN_FI_M_AR3_UPDATE_AR1
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AR3_UPDATE_AR1","ArFacade",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "salestaxinvoice,gltx") && ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_settlement
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno").findAll("flow_refdoctype", "AR1"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "salestaxinvoice,gltx") && ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=change state to success
```

## action gen_fi_m_ar3_update_ar1_undo

```
action-handler-ejbs name=GEN_FI_M_AR3_UPDATE_AR1_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_AR3_UPDATE_AR1_UNDO","ArFacade",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"AR1\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_settle_AR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("PrepaidItem").groupBy("flow_refdocno").findAll("flow_refdoctype", "AR1"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"ArFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"settlement_status\")!=0")}
      process ⇒ $P..{"state_2",new String("success1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PrepaidItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=AR1_success1
```

## action gen_fi_m_changestatepo_ib5_undo_notp

```
action-handler-ejbs name=GEN_FI_M_changeStatePO_IB5_UNDO_notP
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_1",new String("successAP1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("status").equals("successAP1P") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=successAP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_2",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("status").equals("active1P") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_3",new String("successAP2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("status").equals("successAP2P") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=successAP2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_4",new String("active2")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("status").equals("active2P") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active2
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_5",new String("active4")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("status").equals("active4P") && ::RED:DATAFROM::.getString("flow_refdoctype").equals("PO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=active4
```

## action gen_fi_m_chq_001_update_bankbook_chequeno_from_pv

```
action-handler-ejbs name=GEN_FI_M_CHQ_001_Update_Bankbook_Chequeno_From_Pv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PaymentItem"),"payer_bankbookcode:code:key","true")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CHQ_001_Update_Bankbook_Chequeno","BankbookFacade",LIST(::RED:DATAFROM::.getProperty("PaymentItem"),"payer_bankbookcode:code:key","true"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=BankbookFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=returnaction1
```

## action gen_fi_m_chq_update_chequebook_form_pv

```
action-handler-ejbs name=GEN_FI_M_CHQ_Update_ChequeBook_Form_Pv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("cheque_booknoCode"), "cheque_booknoCode:code:key","!$ITEM.getProperty(\"cheque_booknoCode\").equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv","ChequebookFacade",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("cheque_booknoCode"), "cheque_booknoCode:code:key","!$ITEM.getProperty(\"cheque_booknoCode\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("cheque_booknoCode"), "cheque_booknoCode:code:key","!$ITEM.getProperty(\"cheque_booknoCode\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ChequebookFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateChequeBook
```

## action gen_fi_m_chq_update_chequebook_form_pv_undo

```
action-handler-ejbs name=GEN_FI_M_CHQ_Update_ChequeBook_Form_Pv_Undo
  industry-sector ⇒ Update_ChequeBook_Form_Pv_Undo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("cheque_booknoCode"), "cheque_booknoCode:code:key","!$ITEM.getProperty(\"cheque_booknoCode\").equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Undo","ChequebookFacade",LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("cheque_booknoCode"), "cheque_booknoCode:code:key","!$ITEM.getProperty(\"cheque_booknoCode\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("PaymentItem").groupBy("cheque_booknoCode"), "cheque_booknoCode:code:key","!$ITEM.getProperty(\"cheque_booknoCode\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ChequebookFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateChequeBook
```

## action gen_fi_m_invoice_001_updateaftercreate

```
action-handler-ejbs name=GEN_FI_M_Invoice_001_UpdateAfterCreate
  industry-sector ⇒ Invoice_UpdateAfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Invoice_001_UpdateAfterCreate","InvoiceFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_Invoice
```

## action gen_fi_m_invoice_002_changestate_invoice_from_rv

```
action-handler-ejbs name=GEN_FI_M_Invoice_002_ChangeState_Invoice_From_Rv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Invoice_002_Update_Inv_Payamount_From_Rv","InvoiceFacade",LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateInvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\") && GETSUMVALUE($F.getModel(\"SinvFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateInvoice
```

## action gen_fi_m_invoice_003_changestate_invoice_from_rv_undo

```
action-handler-ejbs name=GEN_FI_M_Invoice_003_ChangeState_Invoice_From_Rv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Invoice_003_Update_Inv_Payamount_From_Rv_Undo","InvoiceFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateInvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"SinvFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")>0")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateInvoice
```

## action gen_fi_m_invoice_changestate_invoice_from_rv

```
action-handler-ejbs name=GEN_FI_M_Invoice_ChangeState_Invoice_From_Rv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Invoice_Update_Inv_Payamount_From_Rv","InvoiceFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateInvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\") && GETSUMVALUE($F.getModel(\"InvoiceFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateInvoice
```

## action gen_fi_m_invoice_changestate_invoice_from_rv_undo

```
action-handler-ejbs name=GEN_FI_M_Invoice_ChangeState_Invoice_From_Rv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Invoice_Update_Inv_Payamount_From_Rv_Undo","InvoiceFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty("flow_refdocno").equals("")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateInvoice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"InvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")>0")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty("flow_refdocno").equals("")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateInvoice
```

## action gen_fi_m_medium_001_create_armedium_from_rv

```
action-handler-ejbs name=GEN_FI_M_Medium_001_Create_Armedium_From_Rv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Medium_001_Create_Armedium_By_Rv","ArmediumFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArmediumFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Armedium
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("ArmediumFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateArmedium
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST($F.getModels("ArmediumFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Medium_002_Update_Armedium_macthno","ArmediumFacade",LIST($F.getModels("ArmediumFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArmediumFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Armedium_Macthno
```

## action gen_fi_m_medium_002_create_armedium_from_rv_undo

```
action-handler-ejbs name=GEN_FI_M_Medium_002_Create_Armedium_From_Rv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.{"ArmediumFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateArmedium
```

## action gen_fi_m_medium_003_create_apmedium_from_pv

```
action-handler-ejbs name=GEN_FI_M_Medium_003_Create_Apmedium_From_Pv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Medium_003_Create_Apmedium_From_Pv","ApmediumFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApmediumFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Apmedium
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("ApmediumFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateApmedium
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST($F.getModels("ApmediumFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Medium_004_Update_Apmedium_macthno","ApmediumFacade",LIST($F.getModels("ApmediumFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApmediumFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Apmedium_Macthno
```

## action gen_fi_m_medium_004_create_apmedium_from_pv_undo

```
action-handler-ejbs name=GEN_FI_M_Medium_004_Create_Apmedium_From_Pv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.{"ApmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateApmedium
```

## action gen_fi_m_medium_005_changestate_armedium_from_dpo

```
action-handler-ejbs name=GEN_FI_M_Medium_005_ChangeState_Armedium_From_Dpo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1", LIST(::RED:DATAFROM::.getProperty("ArmediumItem"),"flow_refdocno:txNo:key","true")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Medium_005_Update_Armedium_From_Dpo","ArmediumFacade", LIST(::RED:DATAFROM::.getProperty("ArmediumItem"),"flow_refdocno:txNo:key","true"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArmediumFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateArmedium
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ArmediumItem"),"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateArmedium
```

## action gen_fi_m_medium_change_apmedium

```
action-handler-ejbs name=GEN_FI_M_Medium_Change_APMedium
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("OldmediumItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("OldmediumItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangestateOldApmedium
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Medium_Update_Pv_Insert_NewMedium","PvFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("NewmediumItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=UpdatePvInsertNewMedium
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Medium_Update_Pv_Remove_OldMedium","PvFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("OldmediumItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=UpdatePvRemoveOldMedium
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Medium_Create_Apmedium_By_ChangeMedium","ApmediumFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("NewmediumItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApmediumFacade action=create parameter-list=model_4 orderno=5 returnkey=CreateNewApmedium
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_5",LIST($F.getModels("ApmediumFacade","refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_5",new String("new")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("NewmediumItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=ChangeStateNewApmedium
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST($F.getModels("ApmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Medium_Update_Apmedium_matchno","ApmediumFacade",LIST($F.getModels("ApmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("NewmediumItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApmediumFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=Update_NewApmedium_Macthno
```

## action gen_fi_m_medium_create_apmedium_from_pv

```
action-handler-ejbs name=GEN_FI_M_Medium_Create_Apmedium_From_Pv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Medium_Create_Apmedium_By_Pv","ApmediumFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApmediumFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Apmedium
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("ApmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateApmedium
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST($F.getModels("ApmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Medium_Update_Apmedium_matchno","ApmediumFacade",LIST($F.getModels("ApmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApmediumFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Apmedium_Macthno
```

## action gen_fi_m_medium_create_apmedium_from_pv_undo

```
action-handler-ejbs name=GEN_FI_M_Medium_Create_Apmedium_From_Pv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.{"ApmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateApmedium
```

## action gen_fi_m_medium_create_armedium_from_rv

```
action-handler-ejbs name=GEN_FI_M_Medium_Create_Armedium_From_Rv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Medium_Create_Armedium_By_Rv","ArmediumFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArmediumFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Armedium
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("ArmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateArmedium
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST($F.getModels("ArmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Medium_Update_Armedium_macthno","ArmediumFacade",LIST($F.getModels("ArmediumFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArmediumFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=Update_Armedium_Macthno
```

## action gen_fi_m_medium_create_armedium_from_rv_undo

```
action-handler-ejbs name=GEN_FI_M_Medium_Create_Armedium_From_Rv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.{"ArmediumFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("PaymentItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateArmedium
```

## action gen_fi_m_pv_001_updateaftercreate

```
action-handler-ejbs name=GEN_FI_M_Pv_001_UpdateAfterCreate
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Pv_001_UpdateAfterExchange","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateAfterExchange
```

## action gen_fi_m_pv_autocreatepv_from_sinv

```
action-handler-ejbs name=GEN_FI_M_Pv_AutoCreatePv_From_Sinv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Pv_AutoCreate_From_Sinv","PvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=create parameter-list=model_1 orderno=2 returnkey=CreatePv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"PvFacade", $RETURN_EXEC.{"CreatePv"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreatePv"} != null && $F.{"PvFacade", $RETURN_EXEC.{"CreatePv"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStatePv
```

## action gen_fi_m_pv_update_aftercreate

```
action-handler-ejbs name=GEN_FI_M_Pv_Update_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Pv_Update_AfterCreate","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PvUpdateAfterCreate
```

## action gen_fi_m_rv_001_updateaftercreate

```
action-handler-ejbs name=GEN_FI_M_Rv_001_UpdateAfterCreate
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Pv_001_UpdateAfterExchange","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateAfterExchange
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Rv_002_Update_CustomerName","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=updateCustomerName
```

## action gen_fi_m_rv_autocreate_from_invoice

```
action-handler-ejbs name=GEN_FI_M_Rv_AutoCreate_From_Invoice
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Rv_AutoCreate_From_Invoice","RvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateRv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"RvFacade", $RETURN_EXEC.{"CreateRv"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateRv"} != null && $F.{"RvFacade", $RETURN_EXEC.{"CreateRv"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateRv
```

## action gen_fi_m_rv_update_stx_01

```
action-handler-ejbs name=GEN_FI_M_RV_UPDATE_STX_01
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("DepositItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_RV_UPDATE_STX_01","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("DepositItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updatesettlementSTX
```

## action gen_fi_m_sinv_001_updateaftercreate

```
action-handler-ejbs name=GEN_FI_M_Sinv_001_UpdateAfterCreate
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Sinv_004_MovementType","SinvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SinvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_MovementType
```

## action gen_fi_m_sinv_002_changestate_sinv_from_pv

```
action-handler-ejbs name=GEN_FI_M_Sinv_002_ChangeState_Sinv_From_Pv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Sinv_002_Update_Sinv_Payamount_From_Pv","SinvFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SinvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateSinv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\") && GETSUMVALUE($F.getModel(\"SinvFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateSinv
```

## action gen_fi_m_sinv_003_changestate_sinv_from_pv_undo

```
action-handler-ejbs name=GEN_FI_M_Sinv_003_ChangeState_Sinv_From_Pv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"), "flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Sinv_003_Update_Sinv_Payamount_From_Pv_Undo","SinvFacade",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"), "flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty("flow_refdocno").equals("")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SinvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateSinv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("InvoiceItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"SinvFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")>0")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("InvoiceItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty("flow_refdocno").equals("")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateSinv
```

## action gen_fi_m_sinv_changestate_sinv_from_pv

```
action-handler-ejbs name=GEN_FI_M_Sinv_ChangeState_Sinv_From_Pv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Sinv_Update_Sinv_Payamount_From_Pv","SinvFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SinvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateSinv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\") && GETSUMVALUE($F.getModel(\"SinvFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateSinv
```

## action gen_fi_m_sinv_changestate_sinv_from_pv_undo

```
action-handler-ejbs name=GEN_FI_M_Sinv_ChangeState_Sinv_From_Pv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Sinv_Update_Sinv_Payamount_From_Pv_Undo","SinvFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty("flow_refdocno").equals("")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SinvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateSinv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"SinvFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")>0")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty("flow_refdocno").equals("")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateSinv
```

## action gen_fi_m_tl_001_rv

```
action-handler-ejbs name=GEN_FI_M_TL_001_Rv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_TL_001_Update_Rv_ItemTolerance","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=CloseAP_By_Tolerance
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_TL_002_Update_Rv_TotalTolerance","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=CloseRv_By_Tolerance
```

## action gen_fi_m_tl_002_pv

```
action-handler-ejbs name=GEN_FI_M_TL_002_Pv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_TL_003_Update_Pv_ItemTolerance","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=CloseAP_By_Tolerance
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_TL_004_Update_Pv_TotalTolerance","PvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=ClosePv_By_Tolerance
```

## action gen_fi_m_undo_p_state_so

```
action-handler-ejbs name=GEN_FI_M_UNDO_P_STATE_SO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && (GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")!=0 || GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_amount\")!=0) && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_1",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=active1P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"delivery_unit\")==0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_amount\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active1\"))")}
      process ⇒ $P..{"state_2",new String("active1")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=active1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_amount\")!=0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")}
      process ⇒ $P..{"state_3",new String("active3P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active3P
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_status\")!=0 && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PaymentItem\"),\"arap_amount\")==0 && (red.plugin.core.CoreFunction.getWFBPFlowValue(\"GEN_SD_001\", \"confirmSO\" , $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"txType\"), \"active\" ,$F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"movementtypeCode\"), $F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"collection_type\")).equals(\"active3\"))")}
      process ⇒ $P..{"state_4",new String("active3")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("SO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=active3
```

## action gen_fi_m_update_ar7_forsuccess

```
action-handler-ejbs name=GEN_FI_M_Update_AR7_forSUCCESS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AR7_forSUCCESS","ArFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=ar7_pay_amount
```

## action gen_fi_m_wht_pv

```
action-handler-ejbs name=GEN_FI_M_WHT_Pv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_WHT_Create_TaxTx_By_Pv","TaxtxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TaxtxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_TaxTx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("TaxtxFacade","status=new,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeState_TaxTx
```

## action gen_fi_m_wht_pv_undo

```
action-handler-ejbs name=GEN_FI_M_WHT_Pv_Undo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.getModels("TaxtxFacade","status=new,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeState_TaxTx
```

## action gen_fi_m_wt_001_pv

```
action-handler-ejbs name=GEN_FI_M_WT_001_Pv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_WT_002_Create_Taxtx_By_Pv","TaxtxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("WitholdingtaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TaxtxFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateWitholdingTax
```

## action gen_fi_m_wt_002_pv_undo

```
action-handler-ejbs name=GEN_FI_M_WT_002_Pv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.{"TaxtxFacade","flowrefdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("WitholdingtaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeStateTaxTx
```

## action gen_ggw_m_gi_updatecustomertrader_undo

```
action-handler-ejbs name=GEN_GGW_M_GI_UpdateCustomerTrader_undo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("businesspartnerCode")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_GI_UpdateCustomerTrader_undo","TraderpartnerFacade",::RED:DATAFROM::.getProperty("businesspartnerCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.KYCCorporation.GIAvailibleUpdateGoldTraderPartnerRevert( $P.getProperty("GoldAvairableItem"), $M )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TraderpartnerFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateTraderPartner
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_GI_Webhook_UpdatePortGoldAvailible","GiFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("movementtypeCode").equals("GI-48")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Webhook_AVA
```

## action gen_ggw_m_gr_updatecustomertrader_undo

```
action-handler-ejbs name=GEN_GGW_M_GR_UpdateCustomerTrader_undo
  industry-sector ⇒ TradeX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("businesspartnerCode")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_GR_UpdateCustomerTrader_undo","TraderpartnerFacade",::RED:DATAFROM::.getProperty("businesspartnerCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("movementtypeCode").equals("GR-46")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TraderpartnerFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_TraderPartner
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_GR_Webhook_UpdatePortGoldAvailible","GrFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("movementtypeCode").equals("GR-46")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=UpdatePortGoldAvailible
```

## action gen_hr_m_wel_001_update_employee_welfareitem

```
action-handler-ejbs name=GEN_HR_M_WEL_001_UPDATE_EMPLOYEE_WELFAREITEM
  industry-sector ⇒ GEN_HR_M_WEL_001_UPDATE_EMPLOYEE_WELFAREITEM
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("employeecode")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_HR_P_WEL_001_UPDATE_EMPLOYEE_WELFAREITEM","EmployeeFacade",::RED:DATAFROM::.getProperty("employeecode"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=EmployeeFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UPDATE_EMPLOYEE_WELFAREITEM
```

## action gen_mm_create_gi

```
action-handler-ejbs name=GEN_MM_CREATE_GI
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_Create_GI_BY_TSO","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(red.plugin.core.CoreFunction.getMovementTypeTo( $P.getProperty("model").getString("txType"), "GI" , $P.getProperty("model").getString("movementtypeCode")),((Models)$P.getProperty("model").getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_1 orderno=2 returnkey=createGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_MM_002_GI")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(red.plugin.core.CoreFunction.getMovementTypeTo( $P.getProperty("model").getString("txType"), "GI" , $P.getProperty("model").getString("movementtypeCode")),((Models)$P.getProperty("model").getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=createFlowGI
```

## action gen_mm_create_gr

```
action-handler-ejbs name=GEN_MM_CREATE_GR
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_Create_GR_BY_TSO","GrFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(red.plugin.core.CoreFunction.getMovementTypeTo($P.getProperty("model").getString("txType"), "GR" , $P.getProperty("model").getString("movementtypeCode")),((Models)$P.getProperty("model").getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_1 orderno=2 returnkey=createGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_MM_001_GR")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(red.plugin.core.CoreFunction.getMovementTypeTo($P.getProperty("model").getString("txType"), "GR" , $P.getProperty("model").getString("movementtypeCode")),((Models)$P.getProperty("model").getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=createflowGR
```

## action gen_mm_ftm_001_post_stock

```
action-handler-ejbs name=GEN_MM_FTM_001_POST_STOCK
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.clone()}
      process ⇒ $P..{"actionmainMD_1",::RED:DATAFROM::}
      process ⇒ $P..{"aPostTxFacade_1",new String("StockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_1",new String("PoststockFacade")}
      process ⇒ $P..{"aPostingMapFrom_1",new String("StockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_1",new String("PoststockMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_1",new String("F_17_03_REVERT_Stockupdate")}
      process ⇒ $P..{"aPredefineNameRevert_1",new String("F_17_04_POST_Stockupdate")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doPostingProcess parameter-list=paramP_1|actionmainMD_1|aPostTxFacade_1|aPostingFacade_1|aPostingMapFrom_1|aPostingMapTo_1|aPredefineNamePost_1|aPredefineNameRevert_1 orderno=2 returnkey=poststock
```

## action gen_mm_ftm_002_update_handling_quantity_transferstock

```
action-handler-ejbs name=GEN_MM_FTM_002_Update_Handling_Quantity_TransferStock
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_17_07_Update_Handling_Quantity_TransferStock","TransferstockFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TransferstockFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_handling_quantity_TransferStock
```

## action gen_mm_gi_changestategi_from_tsr4

```
action-handler-ejbs name=GEN_MM_GI_ChangestateGI_From_TSR4
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST( $F.getModels( "TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("flow_refdoctype").equals("TSO") && $F.getModel("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno"))!=null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=changeStateTSO_cancel
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST( $F.getModels("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno")) , "flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("flow_refdoctype").equals("TSO") && $F.getModel("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno"))!=null && ($F.getModel("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno")).getString("flow_refdoctype").equals("OB") || $F.getModel("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno")).getString("flow_refdoctype").equals("OB5"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changeState_OB(Consign)_cancel
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST( $F.getModels("OutbounddeliveryFacade",$F.getModel("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno")).getString("flow_refdocno")) , "flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("wait")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("flow_refdoctype").equals("TSO") && $F.getModel("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno"))!=null && (($F.getModel("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno")).getString("flow_refdoctype").equals("OB") || $F.getModel("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno")).getString("flow_refdoctype").equals("OB5")) && $F.getModel("OutbounddeliveryFacade",$F.getModel("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno")).getString("flow_refdocno")).getString("flow_refdoctype").equals("TSR2"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=changeState_TSR(Consign)_wait
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST( $F.getModels("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno")) , "flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("wait")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("flow_refdoctype").equals("TSO") && $F.getModel("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno"))!=null && $F.getModel("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno")).getString("flow_refdoctype").equals("TSR2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=changeStateTSR_wait
```

## action gen_mm_gi_changestategi_from_tsr5

```
action-handler-ejbs name= GEN_MM_GI_ChangestateGI_From_TSR5
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.getModels("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno")) , "parent_refdocno:refTxNo|parent_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangeGIToTSR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno")) , "flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeGIToOB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST( $F.getModels( "TransferstockFacade",::RED:DATAFROM::.getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeGIToTSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST( $F.getModels( "GiFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=RED_ChangeGIToCancel
```

## action gen_mm_m_gr_001_update_after_create

```
action-handler-ejbs name=GEN_MM_M_GR_001_UPDATE_AFTER_CREATE
  industry-sector ⇒ GEN_MM_M_GR_001_UPDATE_AFTER_CREATE
```

## action gen_mm_m_gr_002_cancel

```
action-handler-ejbs name=GEN_MM_M_GR_002_CANCEL
  industry-sector ⇒ GEN_MM_M_GR_002_CANCEL
```

## action gen_mm_m_gr_003_autocreate

```
action-handler-ejbs name=GEN_MM_M_GR_003_AUTOCREATE
  industry-sector ⇒ GEN_MM_M_GR_003_AUTOCREATE
```

## action gen_mm_m_inb_002_changestate_inb_from_sinv

```
action-handler-ejbs name=GEN_MM_M_Inb_002_ChangeState_Inb_From_Sinv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_P_Inb_002_Update_Inb_BillAmount_by_Sinv","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateInbounddelivery
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_P_Inb_001_Update_Inb_Status_by_Sinv","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=UpdateStatusInbounddelivery
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\") && GETSUMVALUE($F.getModel(\"InbounddeliveryFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_3",new String("success")}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateIntbounddelivery
```

## action gen_mm_m_inb_003_changestate_inb_from_sinv_undo

```
action-handler-ejbs name=GEN_MM_M_Inb_003_ChangeState_Inb_From_Sinv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_P_Inb_002_Update_Inb_BillAmount_by_Sinv_Undo","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Undo_UpdateInbounddelivery
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_P_Inb_002_Update_Inb_Status_By_Sinv_Undo","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Undo_UpdateStatusInbounddelivery
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\") && GETSUMVALUE($F.getModel(\"InbounddeliveryFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_3",new String("active")}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.getProperty(\"flow_refdocno\").equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateInbounddelivery
```

## action gen_mm_m_outb_001_changestate_outb_from_invoice

```
action-handler-ejbs name= GEN_MM_M_Outb_001_ChangeState_Outb_From_Invoice
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_P_Outb_001_Update_Outb_Status_From_Invoice","OutbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateOnbounddelivery
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"OutbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ LIST(::RED:DATAFROM::.getProperty("MaterialItem"), "flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\")").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateOntbounddelivery
```

## action gen_mm_m_stock_001_poststock_gr

```
action-handler-ejbs name=GEN_MM_M_STOCK_001_POSTSTOCK_GR
  industry-sector ⇒ GEN_MM_M_STOCK_001_POSTSTOCK_GR
```

## action gen_mm_m_stock_001_poststock_gr_undo

```
action-handler-ejbs name=GEN_MM_M_STOCK_001_POSTSTOCK_GR_UNDO
  industry-sector ⇒ GEN_MM_M_STOCK_001_POSTSTOCK_GR_UNDO
```

## action gen_mm_m_stock_002_unitconvert_inbound

```
action-handler-ejbs name=GEN_MM_M_STOCK_002_UNITCONVERT_INBOUND
  industry-sector ⇒ GEN_MM_M_STOCK_002_UNITCONVERT_INBOUND
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"predefinemodel_1",red.mapping.Model2ModelUtil.setpredefine("GEN_PC_P_INB_015_CONVERT_ORDER_UNIT_TO_BASEUNIT",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=::RED:USEFACADE:: action=update parameter-list=oldTxNo_1|predefinemodel_1 orderno=2 returnkey=ORDER_UNIT_TO_BASEUNIT
```

## action gen_mm_m_stock_002_unitconvert_po

```
action-handler-ejbs name=GEN_MM_M_STOCK_002_UNITCONVERT_PO
  industry-sector ⇒ GEN_MM_M_STOCK_002_UNITCONVERT_PO
```

## action gen_mw_m_jobdelivery_reminder

```
action-handler-ejbs name=GEN_MW_M_JobDelivery_Reminder
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_Reminder_Create_From_JobDelivery_ReminderItem","ReminderFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReminderItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ReminderFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateManualReminder
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("ReminderFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateReminder
```

## action gen_mw_m_jobsubmit_reminder

```
action-handler-ejbs name=GEN_MW_M_JobSubmit_Reminder
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MW_P_Reminder_Create_From_JobDelivery_ReminderItem","ReminderFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReminderItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ReminderFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateManualReminder
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("ReminderFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateReminder
```

## action gen_pc_create_gi_nonstock

```
action-handler-ejbs name=GEN_PC_CREATE_GI_Nonstock
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_GI_BY_IB_(Nonstock)","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gi","GI-25") && red.plugin.core.CoreFunction.F19_02_CheckConfigCreateGIGRNonStockByModels(::RED:DATAFROM::.getString("movementtypeCode"),((Models)::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_1 orderno=2 returnkey=create_GI_Non
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GiFacade", $RETURN_EXEC.{"create_GI_Non"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_Update_GI_AfterCreate","GiFacade",$F.{"GiFacade", $RETURN_EXEC.{"create_GI_Non"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GiFacade", $RETURN_EXEC.{"create_GI_Non"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"create_GI_Non"} != null && $F.{"GiFacade", $RETURN_EXEC.{"create_GI_Non"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=updateGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GiFacade", $RETURN_EXEC.{"create_GI_Non"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GiFacade", $RETURN_EXEC.{"create_GI_Non"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_MM_002_GI")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"create_GI_Non"} != null && $F.{"GiFacade", $RETURN_EXEC.{"create_GI_Non"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=createFlowGI
```

## action gen_pc_create_gr_nonstock

```
action-handler-ejbs name=GEN_PC_CREATE_GR_NonStock
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_GR_BY_IB_(NonStock)","GrFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "gr","GR-25") && red.plugin.core.CoreFunction.F19_02_CheckConfigCreateGIGRNonStockByModels(::RED:DATAFROM::.getString("movementtypeCode"),((Models)::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_1 orderno=2 returnkey=createGR_NoN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GrFacade", $RETURN_EXEC.{"createGR_NoN"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_19_13_Update_GR_AfterCreate","GrFacade",$F.{"GrFacade", $RETURN_EXEC.{"createGR_NoN"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GrFacade", $RETURN_EXEC.{"createGR_NoN"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR_NoN"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR_NoN"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=updateGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GrFacade", $RETURN_EXEC.{"createGR_NoN"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GrFacade", $RETURN_EXEC.{"createGR_NoN"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_MM_001_GR")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR_NoN"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR_NoN"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=createflowGR
```

## action gen_pc_m_create_gi_undo

```
action-handler-ejbs name=GEN_PC_M_Create_GI_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM inbounddeliveryinbounddelivery a, gigi b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select * from gigi where flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=GI_UNDO
```

## action gen_pc_m_inb_001_update_after_create

```
action-handler-ejbs name=GEN_PC_M_INB_001_UPDATE_AFTER_CREATE
  industry-sector ⇒ GEN_PC_M_INB_001_UPDATE_AFTER_CREATE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_PO_013_SET_STATUS_ITEM_PO","PoFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"), "flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PC_SET_STATUS_ITEM_PO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=CHANGE_STATE_PO
```

## action gen_pc_m_inb_002_cancel

```
action-handler-ejbs name=GEN_PC_M_INB_002_CANCEL
  industry-sector ⇒ GEN_PC_M_INB_002_CANCEL
```

## action gen_pc_m_inb_003_autocreate

```
action-handler-ejbs name=GEN_PC_M_INB_003_AUTOCREATE
  industry-sector ⇒ GEN_PC_M_INB_003_AUTOCREATE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("MM_Create_Gr_By_Inbounddelivery","GrFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_1 orderno=2 returnkey=autocreate_gr
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"GrFacade", $RETURN_EXEC.{"autocreate_gr"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changestatus
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GrFacade", $RETURN_EXEC.{"autocreate_gr"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("MM_Update_Gr_UnitConvert","GrFacade",$F.{"GrFacade", $RETURN_EXEC.{"autocreate_gr"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GrFacade", $RETURN_EXEC.{"autocreate_gr"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=convert_ratio_gr
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_4",red.mapping.Model2ModelUtil.convert("GrModel","PoststockMovementModels",$F.{"GrFacade", $RETURN_EXEC.{"autocreate_gr"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=repost_None2Begin parameter-list=pendmodels_4 orderno=5 returnkey=poststockInventoryGr
```

## action gen_pc_m_inforecord_001_inforecord

```
action-handler-ejbs name=GEN_PC_M_INFORECORD_001_INFORECORD
  industry-sector ⇒ GEN_PC_M_INFORECORD_001_INFORECORD
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("InbounddeliveryModel","InforecordMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InforecordFacade action=repost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=POSTINFO
```

## action gen_pc_m_inforecord_001_inforecord_undo

```
action-handler-ejbs name=GEN_PC_M_INFORECORD_001_INFORECORD_UNDO
  industry-sector ⇒ GEN_PC_M_INFORECORD_001_INFORECORD_UNDO
```

## action gen_pc_m_po_001_set_approve

```
action-handler-ejbs name=GEN_PC_M_PO_001_SET_APPROVE
  industry-sector ⇒ GEN_PC_M_PO_001_SET_APPROVE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_PO_008_APPROVE_TIME_PO","PoFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PC_APPROVE_TIME_PO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=CHANGE_STATE_PR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocnocontract"),"flow_refdocnocontract:txNo:key","!$ITEM.getProperty(\"flow_refdocnocontract\").equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_CT_009_UPDATE_BUY_UNIT_CONTRACT","ContractFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocnocontract"),"flow_refdocnocontract:txNo:key","!$ITEM.getProperty(\"flow_refdocnocontract\").equals(\"\")"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ (1 == 0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ContractFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=PC_UPDATE_BUY_UNIT_CONTRACT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocnocontract"),"flow_refdocnocontract:txNo:key","!$ITEM.getProperty(\"flow_refdocnocontract\").equals(\"\")")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_CT_010_UPDATE_STATUS_ITEM_CONTRACT","ContractFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocnocontract"),"flow_refdocnocontract:txNo:key","!$ITEM.getProperty(\"flow_refdocnocontract\").equals(\"\")"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ (1 == 0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ContractFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=PC_UPDATE_STATUS_ITEM_CONTRACT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocnocontract"),"flow_refdoctypecontract:refTxType|flow_refdocnocontract:refTxNo","!$ITEM.{\"flow_refdocnocontract\"}.equals(\"\") && GETSUMVALUE($F.{\"ContractFacade\",$ITEM.{\"flow_refdocnocontract\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_5",new String("success")}
    and-condition
      condition ⇒ (1 == 0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=CHANGE_STATE_CONTRACT
```

## action gen_pc_m_po_002_cancel

```
action-handler-ejbs name=GEN_PC_M_PO_002_CANCEL
  industry-sector ⇒ GEN_PC_M_PO_002_CANCEL
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","true")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_PR_011_SET_STATUS_1_ITEM_PR","PrFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","true"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PC_SET_STATUS_1_ITEM_PR
```

## action gen_pc_m_po_003_approve

```
action-handler-ejbs name=GEN_PC_M_PO_003_APPROVE
  industry-sector ⇒ GEN_PC_M_PO_003_APPROVE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_PO_008_APPROVE_TIME_PO","PoFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PC_APPROVE_TIME_PO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=CHANGE_STATE_PR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocnocontract"),"flow_refdocnocontract:txNo:key","!$ITEM.getProperty(\"flow_refdocnocontract\").equals(\"\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_CT_009_UPDATE_BUY_UNIT_CONTRACT","ContractFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocnocontract"),"flow_refdocnocontract:txNo:key","!$ITEM.getProperty(\"flow_refdocnocontract\").equals(\"\")"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ (1 == 0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ContractFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=PC_UPDATE_BUY_UNIT_CONTRACT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocnocontract"),"flow_refdocnocontract:txNo:key","!$ITEM.getProperty(\"flow_refdocnocontract\").equals(\"\")")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_CT_010_UPDATE_STATUS_ITEM_CONTRACT","ContractFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocnocontract"),"flow_refdocnocontract:txNo:key","!$ITEM.getProperty(\"flow_refdocnocontract\").equals(\"\")"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ (1 == 0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ContractFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=PC_UPDATE_STATUS_ITEM_CONTRACT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocnocontract"),"flow_refdoctypecontract:refTxType|flow_refdocnocontract:refTxNo","!$ITEM.{\"flow_refdocnocontract\"}.equals(\"\") && GETSUMVALUE($F.{\"ContractFacade\",$ITEM.{\"flow_refdocnocontract\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_5",new String("success")}
    and-condition
      condition ⇒ (1 == 0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=CHANGE_STATE_CONTRACT
```

## action gen_pc_m_po_003_approve_undo

```
action-handler-ejbs name=GEN_PC_M_PO_003_APPROVE_UNDO
  industry-sector ⇒ GEN_PC_M_PO_003_APPROVE_UNDO
```

## action gen_pc_m_po_004_close

```
action-handler-ejbs name=GEN_PC_M_PO_004_CLOSE
  industry-sector ⇒ GEN_PC_M_PO_004_CLOSE
```

## action gen_pc_m_po_004_close_undo

```
action-handler-ejbs name=GEN_PC_M_PO_004_CLOSE_UNDO
  industry-sector ⇒ GEN_PC_M_PO_004_CLOSE_UNDO
```

## action gen_pc_m_po_005_unitconvert

```
action-handler-ejbs name=GEN_PC_M_PO_005_UNITCONVERT
  industry-sector ⇒ GEN_PC_M_PO_005_UNITCONVERT
```

## action gen_pc_m_pr_001_update_after_create

```
action-handler-ejbs name=GEN_PC_M_PR_001_UPDATE_AFTER_CREATE
  industry-sector ⇒ GEN_PC_M_PR_001_UPDATE_AFTER_CREATE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_PR_001_SET_INITIAL_STATUS_ITEM_PR","PrFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PC_SET_INITIAL_STATUS_ITEM_PR
```

## action gen_pc_m_pr_002_cancel

```
action-handler-ejbs name=GEN_PC_M_PR_002_CANCEL
  industry-sector ⇒ GEN_PC_M_PR_002_CANCEL
```

## action gen_pc_m_pr_003_approve

```
action-handler-ejbs name=GEN_PC_M_PR_003_APPROVE
  industry-sector ⇒ GEN_PC_M_PR_003_APPROVE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_PR_003_APPROVE_TIME_PR","PrFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=PC_APPROVE_TIME_PR
```

## action gen_pc_m_pr_003_approve_undo

```
action-handler-ejbs name=GEN_PC_M_PR_003_APPROVE_UNDO
  industry-sector ⇒ GEN_PC_M_PR_003_APPROVE_UNDO
```

## action gen_pc_m_pri_002_delete_unapprove

```
action-handler-ejbs name=GEN_PC_M_PRI_002_DELETE_UNAPPROVE
  industry-sector ⇒ GEN_PC_M_PRI_002_DELETE_UNAPPROVE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_Delete_Pri_UnApproveStatus","PriFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PriFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=deletePriItem
```

## action gen_pc_m_tolerance_001_po

```
action-handler-ejbs name=GEN_PC_M_TOLERANCE_001_PO
  industry-sector ⇒ GEN_PC_M_TOLERANCE_001_PO
```

## action gen_pc_m_tolerance_001_po_undo

```
action-handler-ejbs name=GEN_PC_M_TOLERANCE_001_PO_UNDO
  industry-sector ⇒ GEN_PC_M_TOLERANCE_001_PO_UNDO
```

## action gen_pc_m_update_ib_from_ptx

```
action-handler-ejbs name=GEN_PC_M_Update_IB_From_PTX
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_Update_IB_status_from_PTX","InbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"IB\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateIBstatus
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"InbounddeliveryFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("IB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changeStateIB
```

## action gen_pms_m_003_updateactualtask 

```
action-handler-ejbs name=GEN_PMS_M_003_updateActualTask 
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("taskCode")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PMS_006_Update_Actual_Task","ProjecttaskFacade",::RED:DATAFROM::.getProperty("taskCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ProjecttaskFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_Actual_task
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("SELECT code FROM projecttaskprojecttask where PREREQUISITE_TASKCODE= "+(red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taskCode")))+" and TASK_TYPECODE= "+red.kernel.dao.SQLTools.SQLString("test")+" order by code",""),"code:code:key","!$ITEM.{\"code\"}.equals(\"\")")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PMS_007_chaneTaskTest_forTest","ProjecttaskFacade",LIST(QUERYDATA("SELECT code FROM projecttaskprojecttask where PREREQUISITE_TASKCODE= "+(red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taskCode")))+" and TASK_TYPECODE= "+red.kernel.dao.SQLTools.SQLString("test")+" order by code",""),"code:code:key","!$ITEM.{\"code\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("task_status_update").equals("finish development") && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM projecttaskprojecttask where PREREQUISITE_TASKCODE= "+(red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taskCode")))+" and TASK_TYPECODE= "+red.kernel.dao.SQLTools.SQLString("test")+" order by code", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ProjecttaskFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=changeStatus_tasktest
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PMS_008_adjustTestTask_afterFinish","PlantaskupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("task_status_update").equals("finish development") && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM projecttaskprojecttask where PREREQUISITE_TASKCODE= "+(red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taskCode")))+" order by code", "").size()>0 && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM projecttaskprojecttask where CODE= "+(red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("taskCode")))+" and CURDATE() > PLAN_FINISH_DATE order by code", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PlantaskupdateFacade action=create parameter-list=model_3 orderno=4 returnkey=CreatePTU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"PlantaskupdateFacade", $RETURN_EXEC.{"CreatePTU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"PlantaskupdateFacade", $RETURN_EXEC.{"CreatePTU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_PMS_001_Plan_Task_Update")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreatePTU"} != null && $F.{"PlantaskupdateFacade", $RETURN_EXEC.{"CreatePTU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=change_toFlow
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getProperty("taskCode")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PMS_010_Update_PercentProgress","ProjecttaskFacade",::RED:DATAFROM::.getProperty("taskCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ProjecttaskFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=update_percentProgress
```

## action gen_sd_m_change_check_reserve

```
action-handler-ejbs name=GEN_SD_M_Change_check_reserve
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_Change_check_reserve","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("TSR2")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Change_check_reserve
```

## action gen_sd_m_create_gr_undo

```
action-handler-ejbs name=GEN_SD_M_Create_GR_UNDO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM outbounddeliveryoutbounddelivery a, grgr b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F,"select * from grgr where flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=cancel_GR
```

## action gen_sd_m_limit_invoice

```
action-handler-ejbs name=GEN_SD_M_LIMIT_Invoice
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_LIMIT_Create_LimitUpdate_From_Invoice","LimitupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VF.getProperty("F_SD_check_limit") != null && $VF.getProperty("F_SD_check_limit").toUpperCase().equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=LimitupdateFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateLimitUpdate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateLimitUpdate"} != null && $F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateLimitUpdate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("customerCode")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate","BusinesspartnerFacade",::RED:DATAFROM::.getString("customerCode"),$F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateLimitUpdate"} != null && $F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=BusinesspartnerFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=UpdateCustomerLimit
```

## action gen_sd_m_limit_invoice_undo

```
action-handler-ejbs name=GEN_SD_M_LIMIT_Invoice_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AP_005_Update_Limitupdate_By_Pv_Undo","LimitupdateFacade",$F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=LimitupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadLimitUpdate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("customerCode")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate_Undo","BusinesspartnerFacade",::RED:DATAFROM::.getString("customerCode"),$F.{"LimitupdateFacade", $RETURN_EXEC.{"LoadLimitUpdate"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=BusinesspartnerFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=RollBackLimit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ LIST($F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateLimit
```

## action gen_sd_m_limit_outbounddelivery

```
action-handler-ejbs name=GEN_SD_M_LIMIT_OutboundDelivery
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_LIMIT_Create_LimitUpdate_From_OutboundDelivery","LimitupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VF.getProperty("F_SD_check_limit").equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=LimitupdateFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateLimitUpdate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateLimitUpdate"} != null && $F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateLimitUpdate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("customerCode")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate","BusinesspartnerFacade",::RED:DATAFROM::.getString("customerCode"),$F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateLimitUpdate"} != null && $F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=BusinesspartnerFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=UpdateCustomerLimit
```

## action gen_sd_m_limit_outbounddelivery_undo

```
action-handler-ejbs name=GEN_SD_M_LIMIT_OutboundDelivery_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AP_005_Update_Limitupdate_By_Pv_Undo","LimitupdateFacade",$F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=LimitupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadLimitUpdate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("customerCode")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate_Undo","BusinesspartnerFacade",::RED:DATAFROM::.getString("customerCode"),$F.{"LimitupdateFacade", $RETURN_EXEC.{"LoadLimitUpdate"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=BusinesspartnerFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=RollBackLimit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ LIST($F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateLimit
```

## action gen_sd_m_limit_rv

```
action-handler-ejbs name=GEN_SD_M_LIMIT_Rv
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_LIMIT_Create_LimitUpdate_From_Rv","LimitupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VF.getProperty("F_SD_check_limit").equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=LimitupdateFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateLimitUpdate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateLimitUpdate"} != null && $F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateLimitUpdate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("customerCode")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate","BusinesspartnerFacade",::RED:DATAFROM::.getString("customerCode"),$F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateLimitUpdate"} != null && $F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=BusinesspartnerFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=UpdateCustomerLimit
```

## action gen_sd_m_limit_rv_undo

```
action-handler-ejbs name=GEN_SD_M_LIMIT_Rv_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AP_005_Update_Limitupdate_By_Pv_Undo","LimitupdateFacade",$F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=LimitupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadLimitUpdate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("customerCode")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate_Undo","BusinesspartnerFacade",::RED:DATAFROM::.getString("customerCode"),$F.{"LimitupdateFacade", $RETURN_EXEC.{"LoadLimitUpdate"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=BusinesspartnerFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=RollBackLimit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ LIST($F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateLimit
```

## action gen_sd_m_limit_saleorder

```
action-handler-ejbs name=GEN_SD_M_LIMIT_SaleOrder
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_LIMIT_Create_LimitUpdate_From_SaleOrder","LimitupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VF.getProperty("F_SD_check_limit").equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=LimitupdateFacade action=create parameter-list=model_1 orderno=2 returnkey=CreateLimitUpdate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateLimitUpdate"} != null && $F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeStateLimitUpdate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("customerCode")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate","BusinesspartnerFacade",::RED:DATAFROM::.getString("customerCode"),$F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateLimitUpdate"} != null && $F.{"LimitupdateFacade", $RETURN_EXEC.{"CreateLimitUpdate"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=BusinesspartnerFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=UpdateCustomerLimit
```

## action gen_sd_m_limit_saleorder_undo

```
action-handler-ejbs name=GEN_SD_M_LIMIT_SaleOrder_Undo
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_AP_005_Update_Limitupdate_By_Pv_Undo","LimitupdateFacade",$F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=LimitupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadLimitUpdate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("customerCode")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate_Undo","BusinesspartnerFacade",::RED:DATAFROM::.getString("customerCode"),$F.{"LimitupdateFacade", $RETURN_EXEC.{"LoadLimitUpdate"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ LIST($F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=BusinesspartnerFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=RollBackLimit
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ LIST($F.getModel("LimitupdateFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateLimit
```

## action gen_sd_m_ob_update_stx_cn

```
action-handler-ejbs name=GEN_SD_M_OB_Update_STX_CN
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_OB_Update_STX_CN","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("STX")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateCN_STX
```

## action gen_sd_m_update_ar_update_stx

```
action-handler-ejbs name=GEN_SD_M_UPDATE_AR_UPDATE_STX
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.getModels("SaletaxinvoiceFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","$F.{\"SaletaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")}
      process ⇒ $P..{"state_1",new String("successT")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("SaletaxinvoiceFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","$F.{\"SaletaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\")")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=success
```

## action gen_sd_m_update_ob_from_stx

```
action-handler-ejbs name=GEN_SD_M_Update_OB_From_STX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"OB\") || $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_Update_OB_status","OutbounddeliveryFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"OB\") || $ITEM.{\"flow_refdoctype\"}.equals(\"OB5\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=OB_Status
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("ReferenceItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"OutbounddeliveryFacade\",$ITEM.getProperty(\"flow_refdocno\")).getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB") || ::RED:DATAFROM::.getString("flow_refdoctype").equals("OB5")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=OB_success
```

## action gen_sd_m_update_stx_from_ar5

```
action-handler-ejbs name=GEN_SD_M_Update_STX_from_AR5
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_P_Update_STX_from_AR5","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("STX")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update cn_amount STX
```

## action gen_sd_updatestx_reserve_fromob5

```
action-handler-ejbs name=GEN_SD_UpdateSTX_Reserve_fromOB5
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_UpdateSTX_Reserve_fromOB5","SalestaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"STX\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("ReferenceTaxinvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=reserve_stx_fromOB5
```

## action goldtrade_api_create_ib_from_po_deposit 

```
action-handler-ejbs name=GoldTrade_API_Create_IB_From_PO_Deposit 
  industry-sector ⇒ GoldTrade
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GoldTrade_API_Create_IB_From_PO_Deposit","InbounddeliveryFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("InbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("parent_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_PC_005")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, a.status from inbounddeliveryinbounddelivery a where a.flow_refdocno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("parent_refdocno")) + " and a.status <> " + red.kernel.dao.SQLTools.SQLString("cancel"), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=ChangeStateNewPI_IB
```

## action goldtrade_api_create_new_pv_by_ap7_api

```
action-handler-ejbs name=GoldTrade_API_Create_new_PV_By_AP7_API
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_API_IB_LOAD_AP3","ApFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_AP7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_autoCreate_PV_by_AP","PvFacade",$F.{"ApFacade", $RETURN_EXEC.{"Load_AP7"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AP7"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Load_AP7"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApFacade", $RETURN_EXEC.{"Load_AP7"}.getProperty("refTxNo")}.getProperty("status").equals("success")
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

## action load_gi_unposstock_inb5

```
action-handler-ejbs name=LOAD_GI_UNPOSSTOCK_INB5
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GiFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_SD_LOAD_GI","GiFacade",$F.getModel("GiFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=loadGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_2",new String("MacostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("MacostFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("MacostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("MacostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_17_05_01_CreateMCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2 orderno=3 returnkey=MAcost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",$P.clone()}
      process ⇒ $P..{"actionmainMD_3",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_3",new String("StcostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_3",new String("StcostFacade")}
      process ⇒ $P..{"aPostingMapFrom_3",new String("StcostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_3",new String("StcostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_3",new String("F_18_05_01_CreateSCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_3|actionmainMD_3|aPostTxFacade_3|aPostingFacade_3|aPostingMapFrom_3|aPostingMapTo_3|aPredefineNameRevert_3 orderno=4 returnkey=STcost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_4",$P.clone()}
      process ⇒ $P..{"actionmainMD_4",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_4",new String("StockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_4",new String("PoststockFacade")}
      process ⇒ $P..{"aPostingMapFrom_4",new String("StockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_4",new String("PoststockMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_4",new String("F_19_05_01_CreateSTU_Revert_GR_GI")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_4|actionmainMD_4|aPostTxFacade_4|aPostingFacade_4|aPostingMapFrom_4|aPostingMapTo_4|aPredefineNamePost_4 orderno=5 returnkey=Stock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_5",$P.clone()}
      process ⇒ $P..{"actionmainMD_5",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_5",new String("MacostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_5",new String("MacostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_5",new String("MacostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_5",new String("MacostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_5",new String("F_17_05_01_CreateMCCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_5|actionmainMD_5|aPostTxFacade_5|aPostingFacade_5|aPostingMapFrom_5|aPostingMapTo_5|aPredefineNameRevert_5 orderno=6 returnkey=MacostCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_6",$P.clone()}
      process ⇒ $P..{"actionmainMD_6",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_6",new String("StcostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_6",new String("StcostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_6",new String("StcostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_6",new String("StcostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_6",new String("F_18_05_01_CreateSCCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_6|actionmainMD_6|aPostTxFacade_6|aPostingFacade_6|aPostingMapFrom_6|aPostingMapTo_6|aPredefineNameRevert_6 orderno=7 returnkey=StcostCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_7",$P.clone()}
      process ⇒ $P..{"actionmainMD_7",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_7",new String("StockcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_7",new String("PoststockcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_7",new String("StockcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_7",new String("PoststockcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_7",new String("F_19_05_01_CreateSTCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GiFacade", $RETURN_EXEC.{"loadGI"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_7|actionmainMD_7|aPostTxFacade_7|aPostingFacade_7|aPostingMapFrom_7|aPostingMapTo_7|aPredefineNamePost_7 orderno=8 returnkey=PoststockCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM inbounddeliveryinbounddelivery a, gigi b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_8",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=undo_GI
```

## action load_gr_unposstock_inb

```
action-handler-ejbs name=LOAD_GR_UNPOSSTOCK_INB
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GrFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_SD_LOAD_GR","GrFacade",$F.getModel("GrFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=loadGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_2",new String("MacostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("MacostFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("MacostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("MacostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_17_05_01_CreateMCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2 orderno=3 returnkey=MACost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",$P.clone()}
      process ⇒ $P..{"actionmainMD_3",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_3",new String("StcostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_3",new String("StcostFacade")}
      process ⇒ $P..{"aPostingMapFrom_3",new String("StcostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_3",new String("StcostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_3",new String("F_18_05_01_CreateSCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_3|actionmainMD_3|aPostTxFacade_3|aPostingFacade_3|aPostingMapFrom_3|aPostingMapTo_3|aPredefineNameRevert_3 orderno=4 returnkey=Stcost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_4",$P.clone()}
      process ⇒ $P..{"actionmainMD_4",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_4",new String("StockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_4",new String("PoststockFacade")}
      process ⇒ $P..{"aPostingMapFrom_4",new String("StockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_4",new String("PoststockMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_4",new String("F_19_05_01_CreateSTU_Revert_GR_GI")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_4|actionmainMD_4|aPostTxFacade_4|aPostingFacade_4|aPostingMapFrom_4|aPostingMapTo_4|aPredefineNamePost_4 orderno=5 returnkey=Stock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_5",$P.clone()}
      process ⇒ $P..{"actionmainMD_5",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_5",new String("MacostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_5",new String("MacostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_5",new String("MacostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_5",new String("MacostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_5",new String("F_17_05_01_CreateMCCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_5|actionmainMD_5|aPostTxFacade_5|aPostingFacade_5|aPostingMapFrom_5|aPostingMapTo_5|aPredefineNameRevert_5 orderno=6 returnkey=MacostCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_6",$P.clone()}
      process ⇒ $P..{"actionmainMD_6",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_6",new String("StcostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_6",new String("StcostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_6",new String("StcostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_6",new String("StcostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_6",new String("F_18_05_01_CreateSCCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_6|actionmainMD_6|aPostTxFacade_6|aPostingFacade_6|aPostingMapFrom_6|aPostingMapTo_6|aPredefineNameRevert_6 orderno=7 returnkey=StcostCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_7",$P.clone()}
      process ⇒ $P..{"actionmainMD_7",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_7",new String("StockcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_7",new String("PoststockcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_7",new String("StockcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_7",new String("PoststockcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_7",new String("F_19_05_01_CreateSTCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_7|actionmainMD_7|aPostTxFacade_7|aPostingFacade_7|aPostingMapFrom_7|aPostingMapTo_7|aPredefineNamePost_7 orderno=8 returnkey=PoststockCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM inbounddeliveryinbounddelivery a, grgr b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_8",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=UndoGR
```

## action load_gr_unposstock_oub5

```
action-handler-ejbs name=LOAD_GR_UNPOSSTOCK_OUB5
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GrFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_SD_LOAD_GR","GrFacade",$F.getModel("GrFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=loadGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_2",new String("MacostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("MacostFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("MacostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("MacostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_17_05_01_CreateMCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2 orderno=3 returnkey=MACost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",$P.clone()}
      process ⇒ $P..{"actionmainMD_3",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_3",new String("StcostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_3",new String("StcostFacade")}
      process ⇒ $P..{"aPostingMapFrom_3",new String("StcostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_3",new String("StcostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_3",new String("F_18_05_01_CreateSCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_3|actionmainMD_3|aPostTxFacade_3|aPostingFacade_3|aPostingMapFrom_3|aPostingMapTo_3|aPredefineNameRevert_3 orderno=4 returnkey=Stcost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_4",$P.clone()}
      process ⇒ $P..{"actionmainMD_4",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_4",new String("StockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_4",new String("PoststockFacade")}
      process ⇒ $P..{"aPostingMapFrom_4",new String("StockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_4",new String("PoststockMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_4",new String("F_19_05_01_CreateSTU_Revert_GR_GI")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_4|actionmainMD_4|aPostTxFacade_4|aPostingFacade_4|aPostingMapFrom_4|aPostingMapTo_4|aPredefineNamePost_4 orderno=5 returnkey=Stock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_5",$P.clone()}
      process ⇒ $P..{"actionmainMD_5",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_5",new String("MacostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_5",new String("MacostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_5",new String("MacostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_5",new String("MacostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_5",new String("F_17_05_01_CreateMCCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_5|actionmainMD_5|aPostTxFacade_5|aPostingFacade_5|aPostingMapFrom_5|aPostingMapTo_5|aPredefineNameRevert_5 orderno=6 returnkey=MacostCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_6",$P.clone()}
      process ⇒ $P..{"actionmainMD_6",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_6",new String("StcostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_6",new String("StcostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_6",new String("StcostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_6",new String("StcostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_6",new String("F_18_05_01_CreateSCCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_6|actionmainMD_6|aPostTxFacade_6|aPostingFacade_6|aPostingMapFrom_6|aPostingMapTo_6|aPredefineNameRevert_6 orderno=7 returnkey=StcostCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_7",$P.clone()}
      process ⇒ $P..{"actionmainMD_7",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_7",new String("StockcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_7",new String("PoststockcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_7",new String("StockcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_7",new String("PoststockcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_7",new String("F_19_05_01_CreateSTCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_7|actionmainMD_7|aPostTxFacade_7|aPostingFacade_7|aPostingMapFrom_7|aPostingMapTo_7|aPredefineNamePost_7 orderno=8 returnkey=PoststockCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM outbounddeliveryoutbounddelivery a, grgr b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_8",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=Undo_GR
```

## action load_gr_unposstock_tso

```
action-handler-ejbs name=LOAD_GR_UNPOSSTOCK_TSO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GrFacade","@SW@ (flow_refdocno='"+::RED:DATAFROM::.getProperty("txNo")+"' and status<>'cancel') @EW@").getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_SD_LOAD_GR","GrFacade",$F.getModel("GrFacade","@SW@ (flow_refdocno='"+::RED:DATAFROM::.getProperty("txNo")+"' and status<>'cancel') @EW@").getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=loadGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_2",$P.clone()}
      process ⇒ $P..{"actionmainMD_2",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_2",new String("MacostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_2",new String("MacostFacade")}
      process ⇒ $P..{"aPostingMapFrom_2",new String("MacostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_2",new String("MacostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_2",new String("F_17_05_01_CreateMCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_2|actionmainMD_2|aPostTxFacade_2|aPostingFacade_2|aPostingMapFrom_2|aPostingMapTo_2|aPredefineNameRevert_2 orderno=3 returnkey=MACost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_3",$P.clone()}
      process ⇒ $P..{"actionmainMD_3",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_3",new String("StcostupdateFacade")}
      process ⇒ $P..{"aPostingFacade_3",new String("StcostFacade")}
      process ⇒ $P..{"aPostingMapFrom_3",new String("StcostupdateModel")}
      process ⇒ $P..{"aPostingMapTo_3",new String("StcostMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_3",new String("F_18_05_01_CreateSCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_3|actionmainMD_3|aPostTxFacade_3|aPostingFacade_3|aPostingMapFrom_3|aPostingMapTo_3|aPredefineNameRevert_3 orderno=4 returnkey=Stcost
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_4",$P.clone()}
      process ⇒ $P..{"actionmainMD_4",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_4",new String("StockupdateFacade")}
      process ⇒ $P..{"aPostingFacade_4",new String("PoststockFacade")}
      process ⇒ $P..{"aPostingMapFrom_4",new String("StockupdateModel")}
      process ⇒ $P..{"aPostingMapTo_4",new String("PoststockMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_4",new String("F_19_05_01_CreateSTU_Revert_GR_GI")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_4|actionmainMD_4|aPostTxFacade_4|aPostingFacade_4|aPostingMapFrom_4|aPostingMapTo_4|aPredefineNamePost_4 orderno=5 returnkey=Stock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_5",$P.clone()}
      process ⇒ $P..{"actionmainMD_5",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_5",new String("MacostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_5",new String("MacostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_5",new String("MacostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_5",new String("MacostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_5",new String("F_17_05_01_CreateMCCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_5|actionmainMD_5|aPostTxFacade_5|aPostingFacade_5|aPostingMapFrom_5|aPostingMapTo_5|aPredefineNameRevert_5 orderno=6 returnkey=MacostCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_6",$P.clone()}
      process ⇒ $P..{"actionmainMD_6",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_6",new String("StcostcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_6",new String("StcostcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_6",new String("StcostcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_6",new String("StcostcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNameRevert_6",new String("F_18_05_01_CreateSCCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02")) && ($VG.getProperty("CALCULATE_COST")==null || $VG.getProperty("CALCULATE_COST").equals("COMPANY"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_6|actionmainMD_6|aPostTxFacade_6|aPostingFacade_6|aPostingMapFrom_6|aPostingMapTo_6|aPredefineNameRevert_6 orderno=7 returnkey=StcostCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_7",$P.clone()}
      process ⇒ $P..{"actionmainMD_7",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}}
      process ⇒ $P..{"aPostTxFacade_7",new String("StockcompanyupdateFacade")}
      process ⇒ $P..{"aPostingFacade_7",new String("PoststockcompanyFacade")}
      process ⇒ $P..{"aPostingMapFrom_7",new String("StockcompanyupdateModel")}
      process ⇒ $P..{"aPostingMapTo_7",new String("PoststockcompanyMovementModels")}
      process ⇒ $P..{"aPredefineNamePost_7",new String("F_19_05_01_CreateSTCU_Revert_GR_GI")}
    and-condition
      condition ⇒ !($F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdoctype").equals("TSO") && $F.{"TransferstockFacade",$F.{"GrFacade", $RETURN_EXEC.{"loadGR"}.getProperty("refTxNo")}.getProperty("flow_refdocno")}.getProperty("movementtypeCode").equals("TSO-02"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=doCancelPostingProcess parameter-list=paramP_7|actionmainMD_7|aPostTxFacade_7|aPostingFacade_7|aPostingMapFrom_7|aPostingMapTo_7|aPredefineNamePost_7 orderno=8 returnkey=PoststockCompany
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(QUERYDATA("SELECT b.txno as FLOW_REFDOCNO, b.txtype as FLOW_REFDOCTYPE FROM inbounddeliveryinbounddelivery a, grgr b where a.txno=b.flow_refdocno and a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("txNo")),"true"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","true")}
      process ⇒ $P..{"state_8",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=UndoGR
```

## action mm_postinventory_adjuststock

```
action-handler-ejbs name=MM_PostInventory_AdjustStock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("MM_Update_AdjustStock_UnitConvert","AdjuststockFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=AdjuststockFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=convert_ratio_adjuststock
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_2",red.mapping.Model2ModelUtil.convert("AdjuststockModel","PoststockMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=repost_None2Begin parameter-list=pendmodels_2 orderno=3 returnkey=poststockInventoryAdjustStock
```

## action mm_postinventory_gi_from_outbounddelivery

```
action-handler-ejbs name=MM_PostInventory_Gi_from_Outbounddelivery
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("MM_Create_Gi_By_Outbounddelivery","GiFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ (1==1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_1 orderno=2 returnkey=autocreate_gi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GiFacade", $RETURN_EXEC.{"autocreate_gi"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("MM_Update_Gi_UnitConvert","GiFacade",$F.{"GiFacade", $RETURN_EXEC.{"autocreate_gi"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GiFacade", $RETURN_EXEC.{"autocreate_gi"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ (1==1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=convert_ratio_gi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_3",red.mapping.Model2ModelUtil.convert("GiModel","PoststockMovementModels",$F.{"GiFacade", $RETURN_EXEC.{"autocreate_gi"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ (1==1)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=repost_None2Begin parameter-list=pendmodels_3 orderno=4 returnkey=poststockInventoryGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_4",red.mapping.Model2ModelUtil.convert("GiModel","PostissuecostingMovementModels",$F.{"GiFacade", $RETURN_EXEC.{"autocreate_gi"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ (1==0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostissuecostingFacade action=post_None2Begin parameter-list=pendmodels_4 orderno=5 returnkey=postissuecosting
```

## action mm_postinventory_gi_gr_from_stocktransfer

```
action-handler-ejbs name=MM_PostInventory_Gi_Gr_from_StockTransfer
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("MM_Create_Gi_By_StockTransfer","GiFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_1 orderno=2 returnkey=autocreate_gi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GiFacade", $RETURN_EXEC.{"autocreate_gi"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("MM_Update_Gi_UnitConvert","GiFacade",$F.{"GiFacade", $RETURN_EXEC.{"autocreate_gi"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GiFacade", $RETURN_EXEC.{"autocreate_gi"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=convert_ratio_gi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_3",red.mapping.Model2ModelUtil.convert("GiModel","PoststockMovementModels",$F.{"GiFacade", $RETURN_EXEC.{"autocreate_gi"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=repost_None2Begin parameter-list=pendmodels_3 orderno=4 returnkey=poststockInventoryGi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("MM_Create_Gr_By_StockTransfer","GrFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_4 orderno=5 returnkey=autocreate_gr
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"GrFacade", $RETURN_EXEC.{"autocreate_gr"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("MM_Update_Gr_UnitConvert","GrFacade",$F.{"GrFacade", $RETURN_EXEC.{"autocreate_gr"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GrFacade", $RETURN_EXEC.{"autocreate_gr"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=convert_ratio_gr
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("GrModel","PoststockMovementModels",$F.{"GrFacade", $RETURN_EXEC.{"autocreate_gr"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=repost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=poststockInventoryGr
```

## action mm_postinventory_gr_from_inbounddelivery

```
action-handler-ejbs name=MM_PostInventory_Gr_from_Inbounddelivery
  industry-sector ⇒ MM_PostInventory_Gr_from_Inbounddelivery
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("MM_Create_Gr_By_Inbounddelivery","GrFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ (::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("is_asset=N").size()>0&&::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("keep_in_warehouse=Y").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_1 orderno=2 returnkey=autocreate_gr
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.{"GrFacade", $RETURN_EXEC.{"autocreate_gr"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ (::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("is_asset=N").size()>0&&::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("keep_in_warehouse=Y").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changestatus
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GrFacade", $RETURN_EXEC.{"autocreate_gr"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("MM_Update_Gr_UnitConvert","GrFacade",$F.{"GrFacade", $RETURN_EXEC.{"autocreate_gr"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GrFacade", $RETURN_EXEC.{"autocreate_gr"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ (::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("is_asset=N").size()>0&&::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("keep_in_warehouse=Y").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=convert_ratio_gr
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_4",red.mapping.Model2ModelUtil.convert("GrModel","PoststockMovementModels",$F.{"GrFacade", $RETURN_EXEC.{"autocreate_gr"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ (::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("is_asset=N").size()>0&&::RED:DATAFROM::.getProperty("MaterialItem").getModelsByCondition("keep_in_warehouse=Y").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=repost_None2Begin parameter-list=pendmodels_4 orderno=5 returnkey=poststockInventoryGr
```

## action mm_undopostinventory_gi

```
action-handler-ejbs name=MM_UndoPostInventory_GI
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.{"GiFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("MM_Load_Gi","GiFacade",$F.{"GiFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")}.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_Gi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_2",red.mapping.Model2ModelUtil.convert("GrModel","PoststockMovementModels",$F.{"GiFacade", $RETURN_EXEC.{"Load_Gi"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=unpost_None2Begin parameter-list=pendmodels_2 orderno=3 returnkey=Unpoststock_Gi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"GiFacade", $RETURN_EXEC.{"Load_Gi"}.getProperty("refTxNo")}, "txType:refTxType|txNo:refTxno","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateGi
```

## action mm_undopostinventory_gr

```
action-handler-ejbs name=MM_UndoPostInventory_GR
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.{"GrFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("MM_Load_Gr","GrFacade",$F.{"GrFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")}.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_Gr
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_2",red.mapping.Model2ModelUtil.convert("GrModel","PoststockMovementModels",$F.{"GrFacade", $RETURN_EXEC.{"Load_Gr"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=unpost_None2Begin parameter-list=pendmodels_2 orderno=3 returnkey=Unpoststock_Gr
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"GrFacade", $RETURN_EXEC.{"Load_Gr"}.getProperty("refTxNo")}, "txType:refTxType|txNo:refTxno","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateGr
```

## action post_stock_new

```
action-handler-ejbs name=POST_Stock_New
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel( "StockupdateFacade", "flow_refdoctype="+::RED:DATAFROM::.getString("txType")+",flow_refdocno="+::RED:DATAFROM::.getString("txNo")+",status=success" ).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_LOAD_STU","StockupdateFacade",$F.getModel( "StockupdateFacade", "flow_refdoctype="+::RED:DATAFROM::.getString("txType")+",flow_refdocno="+::RED:DATAFROM::.getString("txNo")+",status=success" ).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $F.getModel( "StockupdateFacade", "flow_refdoctype="+::RED:DATAFROM::.getString("txType")+",flow_refdocno="+::RED:DATAFROM::.getString("txNo")+",status=success" ) != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=StockupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadSTU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_17_03_POST_CR","StockupdateFacade",$F.{"StockupdateFacade", $RETURN_EXEC.{"LoadSTU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadSTU"} != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=StockupdateFacade action=create parameter-list=model_2 orderno=3 returnkey=CreateSTU_CR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"StockupdateFacade", $RETURN_EXEC.{"CreateSTU_CR"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadSTU"} != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStateSTU_CR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST( $F.getModels( "StockupdateFacade", "flow_refdoctype="+$F.{"StockupdateFacade", $RETURN_EXEC.{"LoadSTU"}.getProperty("refTxNo")}.getString("flow_refdoctype")+",flow_refdocno="+$F.{"StockupdateFacade", $RETURN_EXEC.{"LoadSTU"}.getProperty("refTxNo")}.getString("flow_refdocno")+",status=success" ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_4",new String("success1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadSTU"} != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=ChangeStateSTUToSuccess1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_5",red.mapping.Model2ModelUtil.convert("BudgetupdateModel","PostbudgetMovementModels",$F.{"StockupdateFacade", $RETURN_EXEC.{"CreateSTU_CR"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadSTU"} != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=repost_None2Begin parameter-list=pendmodels_5 orderno=6 returnkey=PostSTU_CR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_CO_FTP_002_POST_DR","StockupdateFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=StockupdateFacade action=create parameter-list=model_6 orderno=7 returnkey=CreateSTU_DR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_7",LIST($F.{"StockupdateFacade", $RETURN_EXEC.{"CreateSTU_DR"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=ChangeStateBGUpdateDR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_8",red.mapping.Model2ModelUtil.convert("BudgetupdateModel","PostbudgetMovementModels",$F.{"StockupdateFacade", $RETURN_EXEC.{"CreateSTU_DR"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=repost_None2Begin parameter-list=pendmodels_8 orderno=9 returnkey=PostBudgetDR
```

## action qar_m_002_averagear

```
action-handler-ejbs name=QAR_M_002_AverageAR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_01_04_Average_AR7","ArFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("DepositItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Aver_AR7
```

## action qgr_m_001_costbackoffice

```
action-handler-ejbs name=QGR_M_001_CostBackoffice
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"txNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"txType_1",::RED:DATAFROM::.getString("txType")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=confirmGR parameter-list=txNo_1|txType_1 orderno=2 returnkey=Cost_Backoffice
```

## action qpo_m_007_changepotocancel

```
action-handler-ejbs name=QPO_M_007_ChangePOToCancel
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST( $F.getModels( "PoFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=ChangePOToCancel
```

## action qptx_m_004_changeptxtosuccess

```
action-handler-ejbs name=QPTX_M_004_changePTXToSuccess
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST( $F.getModels( "PurchasetaxinvoiceFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=changePTXToSuccess
```

## action qso_m_001_upadatetoapprovestate

```
action-handler-ejbs name=QSO_M_001_UpadateToApproveState
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("wait")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("user_define_status").equals("y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_1|state_1 orderno=2 returnkey=toApproveState
```

## action qstx_m_001_changestatestx

```
action-handler-ejbs name=QSTX_M_001_changeStateSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_32_02_02_AfterCreate_STX","SalestaxinvoiceFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=changeStateSTX
```

## action restaurant_m_sd_saleorder_cancelrunbom

```
action-handler-ejbs name=Restaurant_M_SD_Saleorder_CancelRunBOM
  industry-sector ⇒ Restaurant
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.{"GiFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("MM_Load_Gi","GiFacade",$F.{"GiFacade","status=success,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")}.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_Gi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_2",red.mapping.Model2ModelUtil.convert("GiModel","PoststockMovementModels",$F.{"GiFacade", $RETURN_EXEC.{"Load_Gi"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=unpost_None2Begin parameter-list=pendmodels_2 orderno=3 returnkey=UnpostStock_Gi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.{"GiFacade", $RETURN_EXEC.{"Load_Gi"}.getProperty("refTxNo")}, "txType:refTxType|txNo:refTxno","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=Cancel_Gi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_4",LIST($F.{"IngredientissueFacade","status=active,flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")},"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_4",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=Cancel_Ingredientissue
```

## action ss_create_gi_from_saleorder

```
action-handler-ejbs name=SS_Create_Gi_From_Saleorder
  industry-sector ⇒ Restaurant
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("SS_AutoCreate_Gi_From_Saleorder","GiFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_1 orderno=2 returnkey=AutoCreate_Gi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("GiFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeState_Gi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_3",red.mapping.Model2ModelUtil.convert("GiModel","PoststockMovementModels",$F.{"GiFacade", $RETURN_EXEC.{"AutoCreate_Gi"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=repost_None2Begin parameter-list=pendmodels_3 orderno=4 returnkey=PostStockInventory
```

## action ss_create_ingredientissue_from_saleorder

```
action-handler-ejbs name=SS_Create_Ingredientissue_From_Saleorder
  industry-sector ⇒ Restaurant
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("SS_AutoCreate_Ingredientissue_By_Saleorder","IngredientissueFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=IngredientissueFacade action=create parameter-list=model_1 orderno=2 returnkey=AutoCreate_Ingredientissue
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("IngredientissueFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("active")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeState_Ingredientissue
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_3",red.mapping.Model2ModelUtil.convert("IngredientissueModel","PoststockingredientMovementModels",$F.{"IngredientissueFacade", $RETURN_EXEC.{"AutoCreate_Ingredientissue"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockingredientFacade action=repost_None2Begin parameter-list=pendmodels_3 orderno=4 returnkey=PostStockIngredient
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("SS_AutoCreate_Gi_From_Ingredientissue","GiFacade",$F.{"IngredientissueFacade", $RETURN_EXEC.{"AutoCreate_Ingredientissue"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_4 orderno=5 returnkey=AutoCreate_Gi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_5",LIST($F.{"GiFacade", $RETURN_EXEC.{"AutoCreate_Gi"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=ChangeState_Gi
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("GiModel","PoststockMovementModels",$F.{"GiFacade", $RETURN_EXEC.{"AutoCreate_Gi"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockFacade action=repost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostStockGi
```

## action ss_create_pdo_from_saleorderupdate

```
action-handler-ejbs name=SS_Create_Pdo_From_Saleorderupdate
  industry-sector ⇒ Restaurant
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("SS_Create_Pdo_By_Saleorderupdate","PdoFacade",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PdoFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Pdo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("PdoFacade","parent_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ChangeState_Pdo
```

## action ss_poststockingredientissue

```
action-handler-ejbs name=SS_Poststockingredientissue
  industry-sector ⇒ Restaurant
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("IngredientissueModel","PoststockingredientMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoststockingredientFacade action=repost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=PostStock
```

## action ss_undo_update_saleorder_by_posrv

```
action-handler-ejbs name=SS_Undo_Update_Saleorder_By_Posrv
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("SS_Undo_Update_Saleorder_By_Posrv","SaleorderFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=returnaction1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::,"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ !$P.{"model"}.getProperty("flow_refdocno"}.equals("") && GETSUMVALUE($F.{"SaleorderFacade",$P.{"model"}.getProperty("flow_refdocno"}}.getProperty("MaterialItem"),"payment_status")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=returnaction2
```

## action ss_update_aftercreate_saleorder

```
action-handler-ejbs name=SS_Update_AfterCreate_Saleorder
  industry-sector ⇒ Restaurant
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("SS_Update_AfterCreate_Saleorder","SaleorderFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_Saleorder
```

## action ss_update_aftercreate_saleorderupdate

```
action-handler-ejbs name=SS_Update_AfterCreate_Saleorderupdate
  industry-sector ⇒ Restaurant
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("SS_Update_AfterCreate_Saleorderupdate","SaleorderupdateFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateSaleorderUpdate
```

## action ss_update_aftercreate_saleorderupdate 

```
action-handler-ejbs name=SS_Update_AfterCreate_Saleorderupdate 
  industry-sector ⇒ Restaurant
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("SS_Update_AfterCreate_Saleorderupdate","SaleorderupdateFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=UpdateSaleorderUpdate
```

## action ss_update_posrv_amount

```
action-handler-ejbs name=SS_Update_Posrv_Amount
  industry-sector ⇒ Restaurant
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("SS_Update_Posrv_Amount","PosrvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PosrvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_Posrv_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("SS_Update_Saleorder_By_Posrv","SaleorderFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Saleorder
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::,"flow_refdocno:refTxNo|flow_refdoctype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("success")}
    and-condition
      condition ⇒ !$P.{"model"}.getProperty("flow_refdocno"}.equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeState_Saleorder
```

## action ss_update_saleorder_from_saleorderupdate

```
action-handler-ejbs name=SS_Update_Saleorder_From_Saleorderupdate
  industry-sector ⇒ Restaurant
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("SS_Update_Cancel_Saleorder_From_Saleorderupdate","SaleorderFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("MaterialappendItem[status=cancel]")!=null?true:false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_Cancel_Order
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("SS_Update_Append_Saleorder_From_Saleorderupdate","SaleorderFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Append_Order
```

## action ss_updateaftercreate_posrv

```
action-handler-ejbs name=SS_UpdateAfterCreate_Posrv
  industry-sector ⇒ Restaurant
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("FI_Update_Posrv_AfterExchange","PosrvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PosrvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_Posrv_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("SS_Update_Saleorder_By_RV","SaleorderFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Saleorder_By_Posrv
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::,"flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"payment_status\")==0")}
      process ⇒ $P..{"state_3",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeState_Saleorder
```

## action ss_updateaftercreate_rv

```
action-handler-ejbs name=SS_UpdateAfterCreate_Rv
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("FI_Update_Rv_AfterExchange","RvFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_Rv_AfterExchange
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("SS_Update_Saleorder_By_RV","SaleorderFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Saleorder_By_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::,"flow_refdocno:refTxNo|flow_refdoctype:refTxType","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"SaleorderFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"payment_status\")==0")}
      process ⇒ $P..{"state_3",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeState_SaleOrder
```

## action t_19_07_createdc_from_outbound

```
action-handler-ejbs name=T_19_07_CreateDC_From_Outbound
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_17_09_Update_Outbound_Stocktype_Stockstatus","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateOB1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_17_08_Update_Outbound_Cost","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=updateOB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_04_01_Create_OB_From_webservice","DoccontrolFacade",$F.{"OutbounddeliveryFacade", $RETURN_EXEC.{"updateOB1"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DoccontrolFacade action=create parameter-list=model_3 orderno=4 returnkey=Create_DC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_19_06_CreateGI_From_Outbound","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_4 orderno=5 returnkey=createGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_Update_GI_AfterCreate","GiFacade",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=updateGI_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"GiFacade", $RETURN_EXEC.{"createGI"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_MM_002_GI")}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.F19_02_CheckConfigStockUnitUpdateByModels(::RED:DATAFROM::.getString("movementtypeCode"),(::RED:DATAFROM::.getProperty("MaterialItem")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=createFlowGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_7",LIST($F.getModels( "OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("active1")}
    and-condition
      condition ⇒ QUERYDATA("select id as count from gigi where flow_refdocno =" +red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txno")),"").size()<0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=ChangeState_OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_8",LIST($F.getModels( "DoccontrolFacade",$F.{"DoccontrolFacade", $RETURN_EXEC.{"Create_DC"}.getProperty("refTxNo")}.getString("txno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_8",new String("new")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=ChangeState_DC
```

## action undo_posib_01

```
action-handler-ejbs name=Undo_POSIB_01
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("Undo_POSIB_importstatus","PosinbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PosinbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_importstatus_POSIB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST( $F.getModels( "PosinbounddeliveryFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changeStatePOSIB_cancel
```

## action undo_state_tso2

```
action-handler-ejbs name=undo_state_TSO2
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.getModels("TransferstockFacade",::RED:DATAFROM::.getString("txno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=TSO_CANCEL
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("TransferstockrequestFacade",::RED:DATAFROM::.getString("flow_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("cancel")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("TSO-02")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=TSR_CANCEL_TSO_02
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_3",LIST($F.getModels("TransferstockrequestFacade",::RED:DATAFROM::.getString("parent_refdocno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("cancel")}
    and-condition
      condition ⇒ QUERYDATA("select count(*) as count from outbounddeliveryoutbounddelivery where status <> "+red.kernel.dao.SQLTools.SQLString("cancel")+" and txno = "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("flow_refdocno")),"").get(0).getInt("count")==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=TSR_CANCEL_TSO_04_05
```

## action undo_tso_gi

```
action-handler-ejbs name=UNDO_TSO_GI
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GiFacade","flow_refdocno="+::RED:DATAFROM::.getString("txNo")+",status=!cancel").getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_SD_LOAD_GI","GiFacade",$F.getModel("GiFacade","flow_refdocno="+::RED:DATAFROM::.getString("txNo")+",status=!cancel").getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $F.getModel("GiFacade","flow_refdocno="+::RED:DATAFROM::.getString("txNo")+",status=!cancel") != null && $F.getModel("GiFacade","flow_refdocno="+::RED:DATAFROM::.getString("txNo")+",status=!cancel").getProperty("txNo") !=null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_GI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_7",LIST( $F.getModels( "GiFacade",$F.{"GiFacade", $RETURN_EXEC.{"Load_GI"}.getProperty("refTxNo")}.getString("txno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_GI"} != null && $F.{"GiFacade", $RETURN_EXEC.{"Load_GI"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=CancelGI
```

## action undo_tso_gr

```
action-handler-ejbs name=Undo_TSO_GR
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GrFacade","flow_refdocno="+::RED:DATAFROM::.getString("txNo")+",status=!cancel").getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_SD_LOAD_GR","GrFacade",$F.getModel("GrFacade","flow_refdocno="+::RED:DATAFROM::.getString("txNo")+",status=!cancel").getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $F.getModel("GrFacade","flow_refdocno="+::RED:DATAFROM::.getString("txNo")+",status=!cancel") != null && $F.getModel("GrFacade","flow_refdocno="+::RED:DATAFROM::.getString("txNo")+",status=!cancel").getProperty("txNo) != null"
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_GR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST( $F.getModels( "GrFacade",$F.{"GrFacade", $RETURN_EXEC.{"Load_GR"}.getProperty("refTxNo")}.getString("txNo") ) , "txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_2",new String("wait_cancel")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_GR"} != null && $F.{"GrFacade", $RETURN_EXEC.{"Load_GR"}.getProperty("refTxNo")}.getProperty("txNo") != null[CON]$RETURN_EXEC.{"Load_GR"} != null && $F.{"GrFacade", $RETURN_EXEC.{"Load_GR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=RED_ChangeGRToWatiCancel
```

## action xx

```
action-handler-ejbs name=xx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(QUERYDATA("select E.TXNO as FLOW_REFDOCNO from pvpv A, pvpvmaterialitem B, apap C, apapinvoiceitem D, purchasetaxinvoicepurchasetaxinvoice E where A.ID=B.PVID AND B.FLOW_REFDOCNO=C.TXNO AND C.ID=D.APID AND C.TXNO=E.FLOW_REFDOCNO AND A.txno="+SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" GROUP BY E.TXNO",""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"netamount_after_vat\")<=$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getDouble(\"pay_amount\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")}
      process ⇒ $P..{"state_1",new String("successTS")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=RED_145645914323942
```

## mapping ที่ไม่ถูกอ้าง

- [AA_P_001_Create_Assets_By_GrAssets](../mappings/AA_P_001_Create_Assets_By_GrAssets.md) - จาก `Assets` → `Assets`
- [AA_P_001_Create_GrAssets_By_Inbounddelivery](../mappings/AA_P_001_Create_GrAssets_By_Inbounddelivery.md) - จาก `-` → `Grassets`
- [AA_P_001_Undo_Update_Assets_By_Transfer](../mappings/AA_P_001_Undo_Update_Assets_By_Transfer.md) - จาก `-` → `Assets`
- [AA_P_001_Update_Assets_By_Retirement](../mappings/AA_P_001_Update_Assets_By_Retirement.md) - จาก `-` → `Assets`
- [AA_P_001_Update_Assets_By_Transfer](../mappings/AA_P_001_Update_Assets_By_Transfer.md) - จาก `-` → `Assets`
- [AA_P_001_Update_Assets_ComponentsItem](../mappings/AA_P_001_Update_Assets_ComponentsItem.md) - จาก `-` → `Assets`
- [AA_P_001_Update_Assets_DepreciationItem](../mappings/AA_P_001_Update_Assets_DepreciationItem.md) - จาก `-` → `Assets`
- [AA_P_001_Update_Assets_Lifttime](../mappings/AA_P_001_Update_Assets_Lifttime.md) - จาก `-` → `Assets`
- [AA_P_001_Update_Assets_locationItem](../mappings/AA_P_001_Update_Assets_locationItem.md) - จาก `Assets` → `Assets`
- [AA_P_001_Update_Assets_RepairItem](../mappings/AA_P_001_Update_Assets_RepairItem.md) - จาก `-` → `Assets`
- [AA_P_001_Update_Assets_Sale](../mappings/AA_P_001_Update_Assets_Sale.md) - จาก `-` → `Giassets`
- [AA_P_001_Update_Assets_Sale_type2](../mappings/AA_P_001_Update_Assets_Sale_type2.md) - จาก `-` → `Giassets`
- [AA_P_001_Update_Calculatedepreciation](../mappings/AA_P_001_Update_Calculatedepreciation.md) - จาก `-` → `Calculatedepreciation`
- [AA_P_002_Undo_Update_Assets_By_Transfer](../mappings/AA_P_002_Undo_Update_Assets_By_Transfer.md) - จาก `-` → `Assets`
- [AA_P_002_Update_Assets_By_Transfer](../mappings/AA_P_002_Update_Assets_By_Transfer.md) - จาก `-` → `Assets`
- [AA_P_002_Update_Assets_DepreciationItem](../mappings/AA_P_002_Update_Assets_DepreciationItem.md) - จาก `-` → `Assets`
- [AA_P_002_Update_Assets_Sale](../mappings/AA_P_002_Update_Assets_Sale.md) - จาก `-` → `Assets`
- [AA_P_004_Update_Default_Location_In_GrAssets](../mappings/AA_P_004_Update_Default_Location_In_GrAssets.md) - จาก `-` → `Grassets`
- [AA_P_005_Update_Default_Employee_In_GrAssets](../mappings/AA_P_005_Update_Default_Employee_In_GrAssets.md) - จาก `-` → `Grassets`
- [AA_P_007_Update_Boardcomment_Item_Assets_Sale](../mappings/AA_P_007_Update_Boardcomment_Item_Assets_Sale.md) - จาก `-` → `Giassets`
- [AA_P_008_Update_Default_Location_In_TransferAssets](../mappings/AA_P_008_Update_Default_Location_In_TransferAssets.md) - จาก `-` → `Transferassets`
- [AA_P_009_Update_Default_Employee_In_TransferAssets](../mappings/AA_P_009_Update_Default_Employee_In_TransferAssets.md) - จาก `-` → `Transferassets`
- [AA_P_010_Update_User_Boardcomment_AssetsSale](../mappings/AA_P_010_Update_User_Boardcomment_AssetsSale.md) - จาก `-` → `Giassets`
- [AA_P_011_Update_Assets_By_RequestOutAreaAssets](../mappings/AA_P_011_Update_Assets_By_RequestOutAreaAssets.md) - จาก `-` → `Assets`
- [AA_P_012_Update_StatusAssets_loan](../mappings/AA_P_012_Update_StatusAssets_loan.md) - จาก `-` → `Assets`
- [AA_P_013_Update_From_EmployeeLocation_In_TransferAssets](../mappings/AA_P_013_Update_From_EmployeeLocation_In_TransferAssets.md) - จาก `-` → `Transferassets`
- [AA_P_014_Update_From_User_Approve_In_TransferAssets](../mappings/AA_P_014_Update_From_User_Approve_In_TransferAssets.md) - จาก `-` → `Transferassets`
- [AA_P_015_Update_Date_RequestoutareaAssets](../mappings/AA_P_015_Update_Date_RequestoutareaAssets.md) - จาก `-` → `Requestoutareaassets`
- [AA_P_016_Update_Assets_In_CountingAssets](../mappings/AA_P_016_Update_Assets_In_CountingAssets.md) - จาก `-` → `Countingassets`
- [AA_P_017_Update_Material_In_CountingStock](../mappings/AA_P_017_Update_Material_In_CountingStock.md) - จาก `-` → `Countingstock`
- [AA_P_018_Update_Material_In_CountingStock](../mappings/AA_P_018_Update_Material_In_CountingStock.md) - จาก `-` → `Countingstock`
- [AA_P_019_Initial_GrAssets_Form_Inbounddelivery](../mappings/AA_P_019_Initial_GrAssets_Form_Inbounddelivery.md) - จาก `-` → `Grassets`
- [AA_Update_Grassets_ReminderItem_Status](../mappings/AA_Update_Grassets_ReminderItem_Status.md) - จาก `-` → `Grassets`
- [AC_Update_Clearing_GLITEM](../mappings/AC_Update_Clearing_GLITEM.md) - จาก `-` → `Clearing`
- [AS_P_002_Create_GrAssets_By_Inbounddelivery](../mappings/AS_P_002_Create_GrAssets_By_Inbounddelivery.md) - จาก `-` → `Grassets`
- [AS_P_002_Update_Transferasset_storagelocation](../mappings/AS_P_002_Update_Transferasset_storagelocation.md) - จาก `-` → `Transferassets`
- [AS_P_003_Update_Assets_Sale](../mappings/AS_P_003_Update_Assets_Sale.md) - จาก `-` → `Assets`
- [AS_P_003_Update_Assets_Transfer](../mappings/AS_P_003_Update_Assets_Transfer.md) - จาก `-` → `Assets`
- [AS_P_003_Update_Giassets](../mappings/AS_P_003_Update_Giassets.md) - จาก `-` → `Giassets`
- [AS_P_004_Update_Assets_By_Retirement](../mappings/AS_P_004_Update_Assets_By_Retirement.md) - จาก `-` → `Assets`
- [AS_P_007_Update_Date_RequestoutareaAssets](../mappings/AS_P_007_Update_Date_RequestoutareaAssets.md) - จาก `-` → `Requestoutareaassets`
- [AS_P_007_Update_StatusAssets_loan](../mappings/AS_P_007_Update_StatusAssets_loan.md) - จาก `-` → `Assets`
- [AS_P_007_Update_StatusAssets_loan2](../mappings/AS_P_007_Update_StatusAssets_loan2.md) - จาก `-` → `Assets`
- [AUTO_CREATE_CUSTOMER_INTER](../mappings/AUTO_CREATE_CUSTOMER_INTER.md) - จาก `-` → `Customerinter`
- [AUTO_CREATE_FORMCONTACT_INTER](../mappings/AUTO_CREATE_FORMCONTACT_INTER.md) - จาก `-` → `Formcontactinter`
- [AUTO_CREATE_FORMCONTACT_INTER_PROS](../mappings/AUTO_CREATE_FORMCONTACT_INTER_PROS.md) - จาก `-` → `Formcontactinter`
- [AUTO_CREATE_FORMCONTACT_INTER_PROS_RE](../mappings/AUTO_CREATE_FORMCONTACT_INTER_PROS_RE.md) - จาก `-` → `Formcontactinter`
- [AUTO_CREATE_PROPECTCUSTOMER_INTER](../mappings/AUTO_CREATE_PROPECTCUSTOMER_INTER.md) - จาก `-` → `Prospectcustomerinter`
- [AUTO_UPDATE_CUSTOMER_INTER](../mappings/AUTO_UPDATE_CUSTOMER_INTER.md) - จาก `-` → `Customerinter`
- [AUTO_UPDATE_CUSTOMER_INTER_CODE_FI](../mappings/AUTO_UPDATE_CUSTOMER_INTER_CODE_FI.md) - จาก `-` → `Customerinter`
- [autocreate_businesspartner](../mappings/autocreate_businesspartner.md) - จาก `-` → `Businesspartner`
- [AutoCreateEvaluateformByEvaluateprofile](../mappings/AutoCreateEvaluateformByEvaluateprofile.md) - จาก `-` → `Evaluateform`
- [BTNC_01_01_02_Create_AR4_From_OB](../mappings/BTNC_01_01_02_Create_AR4_From_OB.md) - จาก `-` → `Ar`
- [BTNC_01_02_01_Create_AR_Sell_Out_From_OB](../mappings/BTNC_01_02_01_Create_AR_Sell_Out_From_OB.md) - จาก `-` → `Ar`
- [BTNC_01_02_04_Create_DC_from_OB_POS_Sale](../mappings/BTNC_01_02_04_Create_DC_from_OB_POS_Sale.md) - จาก `-` → `Doccontrol`
- [BTNC_01_02_05_Update_DC_OB_Confirm](../mappings/BTNC_01_02_05_Update_DC_OB_Confirm.md) - จาก `-` → `Doccontrol`
- [BTNC_01_04_01_Create_OB_From_webservice](../mappings/BTNC_01_04_01_Create_OB_From_webservice.md) - จาก `-` → `Doccontrol`
- [BTNC_01_04_02_Create_AR_From_webservice](../mappings/BTNC_01_04_02_Create_AR_From_webservice.md) - จาก `-` → `Doccontrol`
- [BTNC_01_04_02_Create_RV_From_webservice](../mappings/BTNC_01_04_02_Create_RV_From_webservice.md) - จาก `-` → `Doccontrol`
- [BTNC_01_04_02_Update_DC_All](../mappings/BTNC_01_04_02_Update_DC_All.md) - จาก `-` → `Doccontrol`
- [BTNC_01_04_02_Update_DC_From_AP](../mappings/BTNC_01_04_02_Update_DC_From_AP.md) - จาก `-` → `Doccontrol`
- [BTNC_01_04_02_Update_DC_From_AR](../mappings/BTNC_01_04_02_Update_DC_From_AR.md) - จาก `-` → `Doccontrol`
- [BTNC_01_04_02_Update_DC_From_AR5](../mappings/BTNC_01_04_02_Update_DC_From_AR5.md) - จาก `-` → `Doccontrol`
- [BTNC_01_04_02_Update_DC_From_OB](../mappings/BTNC_01_04_02_Update_DC_From_OB.md) - จาก `-` → `Doccontrol`
- [BTNC_01_04_02_Update_DC_From_RV](../mappings/BTNC_01_04_02_Update_DC_From_RV.md) - จาก `-` → `Doccontrol`
- [BTNC_01_04_03_Create_IB_From_webservice](../mappings/BTNC_01_04_03_Create_IB_From_webservice.md) - จาก `-` → `Doccontrol`
- [BTNC_01_04_04_Create_GI_From_webservice](../mappings/BTNC_01_04_04_Create_GI_From_webservice.md) - จาก `-` → `Doccontrol`
- [CENTER_INTER_1_SET_CURRENUSER](../mappings/CENTER_INTER_1_SET_CURRENUSER.md) - จาก `-` → `Centercontactinter1`
- [CENTER_INTER_2_SET_CURRENUSER](../mappings/CENTER_INTER_2_SET_CURRENUSER.md) - จาก `-` → `Centercontactinter2`
- [CENTER_INTER_3_SET_CURRENUSER](../mappings/CENTER_INTER_3_SET_CURRENUSER.md) - จาก `-` → `Centercontactinter3`
- [CENTER_INTER_4_SET_CURRENUSER](../mappings/CENTER_INTER_4_SET_CURRENUSER.md) - จาก `-` → `Centercontactinter4`
- [CENTER_INTER_5_SET_CURRENUSER](../mappings/CENTER_INTER_5_SET_CURRENUSER.md) - จาก `-` → `Centercontactinter5`
- [CENTERCONTACT2_FILLTER_DOCUMENTITEM](../mappings/CENTERCONTACT2_FILLTER_DOCUMENTITEM.md) - จาก `-` → `Centercontactinter2`
- [CopyPOSOB_To_OutletVat](../mappings/CopyPOSOB_To_OutletVat.md) - จาก `-` → `Posoutbounddelivery`
- [Create_DC_From_OB_API](../mappings/Create_DC_From_OB_API.md) - จาก `-` → `Doccontrol`
- [Create_DC_From_PO_webservice](../mappings/Create_DC_From_PO_webservice.md) - จาก `-` → `Doccontrol`
- [Create_DC_From_RV_webservice](../mappings/Create_DC_From_RV_webservice.md) - จาก `-` → `Doccontrol`
- [Create_DC_From_SO_webservice](../mappings/Create_DC_From_SO_webservice.md) - จาก `-` → `Doccontrol`
- [CreateRvByAP5_Consign](../mappings/CreateRvByAP5_Consign.md) - จาก `-` → `Rv`
- [CRM_Initial_Formintent_exists_txno](../mappings/CRM_Initial_Formintent_exists_txno.md) - จาก `-` → `Formintent`
- [CRM_Initial_Formloan_exists_txno](../mappings/CRM_Initial_Formloan_exists_txno.md) - จาก `-` → `Formloan`
- [CRM_Initial_Loanagreement_exists_txno  ](../mappings/CRM_Initial_Loanagreement_exists_txno  .md) - จาก `-` → `Loanagreement`
- [CRM_Initial_PreloanApprove_exists_txno](../mappings/CRM_Initial_PreloanApprove_exists_txno.md) - จาก `-` → `Preloanapprove`
- [CRM_Initial_PropertyContract_exists_txno](../mappings/CRM_Initial_PropertyContract_exists_txno.md) - จาก `-` → `Propertycontract`
- [CRM_Initial_Servicecontract_exists_txno](../mappings/CRM_Initial_Servicecontract_exists_txno.md) - จาก `-` → `Servicecontract`
- [CRM_LOAN_10_SET_CURRENUSER](../mappings/CRM_LOAN_10_SET_CURRENUSER.md) - จาก `-` → `Suninterloan10`
- [CRM_LOAN_11_SET_CURRENUSER](../mappings/CRM_LOAN_11_SET_CURRENUSER.md) - จาก `-` → `Suninterloan11`
- [CRM_LOAN_1_SET_CURRENUSER](../mappings/CRM_LOAN_1_SET_CURRENUSER.md) - จาก `-` → `Suninterloan1`
- [CRM_LOAN_2_SET_CURRENUSER](../mappings/CRM_LOAN_2_SET_CURRENUSER.md) - จาก `-` → `Suninterloan2`
- [CRM_LOAN_3_SET_CURRENUSER](../mappings/CRM_LOAN_3_SET_CURRENUSER.md) - จาก `-` → `Suninterloan3`
- [CRM_LOAN_4_SET_CURRENUSER](../mappings/CRM_LOAN_4_SET_CURRENUSER.md) - จาก `-` → `Suninterloan4`
- [CRM_LOAN_5_SET_CURRENUSER](../mappings/CRM_LOAN_5_SET_CURRENUSER.md) - จาก `-` → `Suninterloan5`
- [CRM_LOAN_6_SET_CURRENUSER](../mappings/CRM_LOAN_6_SET_CURRENUSER.md) - จาก `-` → `Suninterloan6`
- [CRM_LOAN_7_SET_CURRENUSER](../mappings/CRM_LOAN_7_SET_CURRENUSER.md) - จาก `-` → `Suninterloan7`
- [CRM_LOAN_8_SET_CURRENUSER](../mappings/CRM_LOAN_8_SET_CURRENUSER.md) - จาก `-` → `Suninterloan8`
- [CRM_LOAN_9_SET_CURRENUSER](../mappings/CRM_LOAN_9_SET_CURRENUSER.md) - จาก `-` → `Suninterloan9`
- [CRM_SET_FORMCONTACTINTER_FORM_CUSTOMER](../mappings/CRM_SET_FORMCONTACTINTER_FORM_CUSTOMER.md) - จาก `-` → `Formcontactinter`
- [CRM_TRACK_P_CUSCONTACT_AutoCreate_From_CUSUPDATE](../mappings/CRM_TRACK_P_CUSCONTACT_AutoCreate_From_CUSUPDATE.md) - จาก `-` → `Formcontactinter`
- [CRM_TRACK_P_CUSCONTACT_Initial_From_CUSFORM](../mappings/CRM_TRACK_P_CUSCONTACT_Initial_From_CUSFORM.md) - จาก `-` → `Formcontactinter`
- [CRM_TRACK_P_CUSFORM_Initial](../mappings/CRM_TRACK_P_CUSFORM_Initial.md) - จาก `-` → `Formcustomer`
- [CRM_TRACK_P_CUSFORM_Update_AfterCreate](../mappings/CRM_TRACK_P_CUSFORM_Update_AfterCreate.md) - จาก `-` → `Formcustomer`
- [CRM_TRACK_P_CUSFORM_Update_From_CUSCONTACT](../mappings/CRM_TRACK_P_CUSFORM_Update_From_CUSCONTACT.md) - จาก `-` → `Formcustomer`
- [CRM_TRACK_P_CUSFORM_Update_From_CUSSUBMIT](../mappings/CRM_TRACK_P_CUSFORM_Update_From_CUSSUBMIT.md) - จาก `-` → `Formcustomer`
- [CRM_TRACK_P_CUSFORM_Update_From_CUSTRANS](../mappings/CRM_TRACK_P_CUSFORM_Update_From_CUSTRANS.md) - จาก `-` → `Formcustomer`
- [CRM_TRACK_P_CUSFORM_Update_From_CUSUPDATE](../mappings/CRM_TRACK_P_CUSFORM_Update_From_CUSUPDATE.md) - จาก `-` → `Formcustomer`
- [CRM_TRACK_P_CUSFORM_Update_From_CUSUPDATE_Backup](../mappings/CRM_TRACK_P_CUSFORM_Update_From_CUSUPDATE_Backup.md) - จาก `-` → `Formcustomer`
- [CRM_TRACK_P_CUSFORM_Update_From_CUSUPLOAD](../mappings/CRM_TRACK_P_CUSFORM_Update_From_CUSUPLOAD.md) - จาก `-` → `Formcustomer`
- [CRM_TRACK_P_CUSSUBMIT_Initial_From_CUSFORM](../mappings/CRM_TRACK_P_CUSSUBMIT_Initial_From_CUSFORM.md) - จาก `-` → `Formsubmit`
- [CRM_TRACK_P_CUSSUBMIT_Update_Destination_Owner](../mappings/CRM_TRACK_P_CUSSUBMIT_Update_Destination_Owner.md) - จาก `-` → `Formsubmit`
- [CRM_TRACK_P_Customerinter_AutoCreate_From_CUSFORM](../mappings/CRM_TRACK_P_Customerinter_AutoCreate_From_CUSFORM.md) - จาก `-` → `Customerinter`
- [CRM_TRACK_P_Customerinter_Update_From_CUSCONTACT](../mappings/CRM_TRACK_P_Customerinter_Update_From_CUSCONTACT.md) - จาก `-` → `Customerinter`
- [CRM_TRACK_P_Customerinter_Update_From_CUSSUBMIT](../mappings/CRM_TRACK_P_Customerinter_Update_From_CUSSUBMIT.md) - จาก `-` → `Customerinter`
- [CRM_TRACK_P_Customerinter_Update_From_CUSTRANS](../mappings/CRM_TRACK_P_Customerinter_Update_From_CUSTRANS.md) - จาก `-` → `Customerinter`
- [CRM_TRACK_P_Customerinter_Update_From_CUSUPDATE](../mappings/CRM_TRACK_P_Customerinter_Update_From_CUSUPDATE.md) - จาก `-` → `Customerinter`
- [CRM_TRACK_P_CUSTRANS_Initial_From_CUSFORM](../mappings/CRM_TRACK_P_CUSTRANS_Initial_From_CUSFORM.md) - จาก `-` → `Formtransfer`
- [CRM_TRACK_P_CUSUPDATE_Initial_From_CUSFORM](../mappings/CRM_TRACK_P_CUSUPDATE_Initial_From_CUSFORM.md) - จาก `-` → `Formupdate`
- [CRM_TRACK_P_CUSUPLOAD_Initial_From_CUSFORM](../mappings/CRM_TRACK_P_CUSUPLOAD_Initial_From_CUSFORM.md) - จาก `-` → `Formupload`
- [CRM_TRACK_P_CUSUPLOAD_Update_Verify](../mappings/CRM_TRACK_P_CUSUPLOAD_Update_Verify.md) - จาก `-` → `Formupload`
- [CRM_TRACK_P_Formcontactinter_Update_Reminder_Status](../mappings/CRM_TRACK_P_Formcontactinter_Update_Reminder_Status.md) - จาก `-` → `Formcontactinter`
- [CRM_TRACK_P_Formsubmit_Update_Reminder_Status](../mappings/CRM_TRACK_P_Formsubmit_Update_Reminder_Status.md) - จาก `-` → `Formsubmit`
- [CRM_TRACK_P_Formupdate_Update_Reminder_Status](../mappings/CRM_TRACK_P_Formupdate_Update_Reminder_Status.md) - จาก `-` → `Formupdate`
- [CRM_TRACK_P_JobAssign_Initial_From_CUSFORM](../mappings/CRM_TRACK_P_JobAssign_Initial_From_CUSFORM.md) - จาก `-` → `Jobassign`
- [CRM_TRACK_P_JobAssign_Update_Destination_Owner](../mappings/CRM_TRACK_P_JobAssign_Update_Destination_Owner.md) - จาก `-` → `Jobassign`
- [CRM_TRACK_P_JobAssign_Update_Reminder_Status](../mappings/CRM_TRACK_P_JobAssign_Update_Reminder_Status.md) - จาก `-` → `Jobassign`
- [CRM_TRACK_P_JobSend_Initial_From_JobAssign](../mappings/CRM_TRACK_P_JobSend_Initial_From_JobAssign.md) - จาก `-` → `Jobsend`
- [CRM_TRACK_P_Reminder_Create](../mappings/CRM_TRACK_P_Reminder_Create.md) - จาก `-` → `Reminder`
- [CRM_TRACK_P_Reminder_Create_From_Formcontactinter_1](../mappings/CRM_TRACK_P_Reminder_Create_From_Formcontactinter_1.md) - จาก `-` → `Reminder`
- [CRM_TRACK_P_Reminder_Create_From_Formcontactinter_2](../mappings/CRM_TRACK_P_Reminder_Create_From_Formcontactinter_2.md) - จาก `-` → `Reminder`
- [CRM_TRACK_P_Reminder_Create_From_Formsubmit](../mappings/CRM_TRACK_P_Reminder_Create_From_Formsubmit.md) - จาก `-` → `Reminder`
- [CRM_TRACK_P_Reminder_Create_From_Formupdate](../mappings/CRM_TRACK_P_Reminder_Create_From_Formupdate.md) - จาก `-` → `Reminder`
- [CRM_TRACK_P_Reminder_Create_From_Formupdate_2](../mappings/CRM_TRACK_P_Reminder_Create_From_Formupdate_2.md) - จาก `-` → `Reminder`
- [CRM_TRACK_P_Reminder_Create_From_JobAssign](../mappings/CRM_TRACK_P_Reminder_Create_From_JobAssign.md) - จาก `-` → `Reminder`
- [F_09_01_Po_Update_shipment](../mappings/F_09_01_Po_Update_shipment.md) - จาก `-` → `Po`
- [F_10_02_Contract_Update_RevertOpen_unit ](../mappings/F_10_02_Contract_Update_RevertOpen_unit .md) - จาก `-` → `Contract`
- [F_17_04_01_CreateMCCU_GR_GI](../mappings/F_17_04_01_CreateMCCU_GR_GI.md) - จาก `-` → `Macostcompanyupdate`
- [F_17_04_01_CreateMCTU_GR_GI](../mappings/F_17_04_01_CreateMCTU_GR_GI.md) - จาก `-` → `Macosttransitupdate`
- [F_17_04_01_CreateMCU_GR_GI](../mappings/F_17_04_01_CreateMCU_GR_GI.md) - จาก `-` → `Macostupdate`
- [F_17_04_02_CreateMCCU_Pricechange](../mappings/F_17_04_02_CreateMCCU_Pricechange.md) - จาก `-` → `Macostcompanyupdate`
- [F_17_04_02_CreateMCU_Pricechange](../mappings/F_17_04_02_CreateMCU_Pricechange.md) - จาก `-` → `Macostupdate`
- [F_17_05_01_CreateMCCU_Revert_GR_GI](../mappings/F_17_05_01_CreateMCCU_Revert_GR_GI.md) - จาก `-` → `Macostcompanyupdate`
- [F_17_05_01_CreateMCTU_Revert_GR_GI](../mappings/F_17_05_01_CreateMCTU_Revert_GR_GI.md) - จาก `-` → `Macosttransitupdate`
- [F_17_05_01_CreateMCU_Revert_GR_GI](../mappings/F_17_05_01_CreateMCU_Revert_GR_GI.md) - จาก `-` → `Macostupdate`
- [F_17_05_02_CreateMCCU_Revert_Pricechange](../mappings/F_17_05_02_CreateMCCU_Revert_Pricechange.md) - จาก `-` → `Macostcompanyupdate`
- [F_17_05_02_CreateMCU_Revert_Pricechange](../mappings/F_17_05_02_CreateMCU_Revert_Pricechange.md) - จาก `-` → `Macostupdate`
- [F_17_07_Update_Handling_Quantity](../mappings/F_17_07_Update_Handling_Quantity.md) - จาก `-` → `Gr`
- [F_17_07_Update_Handling_Quantity_AdjustStock](../mappings/F_17_07_Update_Handling_Quantity_AdjustStock.md) - จาก `-` → `Adjuststock`
- [F_17_07_Update_Handling_Quantity_GI](../mappings/F_17_07_Update_Handling_Quantity_GI.md) - จาก `-` → `Gi`
- [F_17_07_Update_Handling_Quantity_PriceChange](../mappings/F_17_07_Update_Handling_Quantity_PriceChange.md) - จาก `-` → `Pricechange`
- [F_17_07_Update_Handling_Quantity_TransferStock](../mappings/F_17_07_Update_Handling_Quantity_TransferStock.md) - จาก `-` → `Transferstock`
- [F_17_10_Update_Transfer_Cost](../mappings/F_17_10_Update_Transfer_Cost.md) - จาก `-` → `Transferstock`
- [F_17_12_01_Pricechange_sumheader](../mappings/F_17_12_01_Pricechange_sumheader.md) - จาก `-` → `Pricechange`
- [F_18_04_01_CreateSCCU_GR_GI](../mappings/F_18_04_01_CreateSCCU_GR_GI.md) - จาก `-` → `Stcostcompanyupdate`
- [F_18_04_01_CreateSCTU_GR_GI](../mappings/F_18_04_01_CreateSCTU_GR_GI.md) - จาก `-` → `Stcosttransitupdate`
- [F_18_04_01_CreateSCU_GR_GI](../mappings/F_18_04_01_CreateSCU_GR_GI.md) - จาก `-` → `Stcostupdate`
- [F_18_04_02_CreateSCCU_Pricechange](../mappings/F_18_04_02_CreateSCCU_Pricechange.md) - จาก `-` → `Stcostcompanyupdate`
- [F_18_04_02_CreateSCU_Pricechange](../mappings/F_18_04_02_CreateSCU_Pricechange.md) - จาก `-` → `Stcostupdate`
- [F_18_05_01_CreateSCCU_Revert_GR_GI](../mappings/F_18_05_01_CreateSCCU_Revert_GR_GI.md) - จาก `-` → `Stcostcompanyupdate`
- [F_18_05_01_CreateSCTU_Revert_GR_GI](../mappings/F_18_05_01_CreateSCTU_Revert_GR_GI.md) - จาก `-` → `Stcosttransitupdate`
- [F_18_05_01_CreateSCU_Revert_GR_GI](../mappings/F_18_05_01_CreateSCU_Revert_GR_GI.md) - จาก `-` → `Stcostupdate`
- [F_18_05_02_CreateSCCU_Revert_Pricechange](../mappings/F_18_05_02_CreateSCCU_Revert_Pricechange.md) - จาก `-` → `Stcostcompanyupdate`
- [F_18_05_02_CreateSCU_Revert_Pricechange](../mappings/F_18_05_02_CreateSCU_Revert_Pricechange.md) - จาก `-` → `Stcostupdate`
- [F_19_04_01_CreateSTCU_GR_GI](../mappings/F_19_04_01_CreateSTCU_GR_GI.md) - จาก `-` → `Stockcompanyupdate`
- [F_19_04_01_CreateSTTU_GR_GI](../mappings/F_19_04_01_CreateSTTU_GR_GI.md) - จาก `-` → `Stocktransitupdate`
- [F_19_04_01_CreateSTU_GR_GI](../mappings/F_19_04_01_CreateSTU_GR_GI.md) - จาก `-` → `Stockupdate`
- [F_19_04_02_CreateSTCU_Adjuststock](../mappings/F_19_04_02_CreateSTCU_Adjuststock.md) - จาก `-` → `Stockcompanyupdate`
- [F_19_04_02_CreateSTU_Adjuststock](../mappings/F_19_04_02_CreateSTU_Adjuststock.md) - จาก `-` → `Stockupdate`
- [F_19_04_03_CreateSTU_Transferstock](../mappings/F_19_04_03_CreateSTU_Transferstock.md) - จาก `-` → `Stockupdate`
- [F_19_05_01_CreateSTCU_Revert_GR_GI](../mappings/F_19_05_01_CreateSTCU_Revert_GR_GI.md) - จาก `-` → `Stockcompanyupdate`
- [F_19_05_01_CreateSTTU_Revert_GR_GI](../mappings/F_19_05_01_CreateSTTU_Revert_GR_GI.md) - จาก `-` → `Stocktransitupdate`
- [F_19_05_01_CreateSTU_Revert_GR_GI](../mappings/F_19_05_01_CreateSTU_Revert_GR_GI.md) - จาก `-` → `Stockupdate`
- [F_19_05_02_CreateSTCU_Revert_Adjuststock](../mappings/F_19_05_02_CreateSTCU_Revert_Adjuststock.md) - จาก `-` → `Stockcompanyupdate`
- [F_19_05_02_CreateSTU_Revert_Adjuststock](../mappings/F_19_05_02_CreateSTU_Revert_Adjuststock.md) - จาก `-` → `Stockupdate`
- [F_19_05_03_CreateSTU_Revert_Transferstock](../mappings/F_19_05_03_CreateSTU_Revert_Transferstock.md) - จาก `-` → `Stockupdate`
- [F_19_06_CreateGI_From_Outbound_(Nonstock)](../mappings/F_19_06_CreateGI_From_Outbound_(Nonstock).md) - จาก `-` → `Gi`
- [F_19_07_CreateGR_From_Outbound_(Nonstock)](../mappings/F_19_07_CreateGR_From_Outbound_(Nonstock).md) - จาก `-` → `Gr`
- [F_19_08_01_CreateMPU_Memberpoint](../mappings/F_19_08_01_CreateMPU_Memberpoint.md) - จาก `-` → `Memberpointupdate`
- [F_19_08_01_CreateMPU_Revert_Memberpoint](../mappings/F_19_08_01_CreateMPU_Revert_Memberpoint.md) - จาก `-` → `Memberpointupdate`
- [F_19_09_01_CreateGSU_Goldsaving](../mappings/F_19_09_01_CreateGSU_Goldsaving.md) - จาก `-` → `Goldsavingupdate`
- [F_19_09_01_CreateGSU_Goldsavingcompany](../mappings/F_19_09_01_CreateGSU_Goldsavingcompany.md) - จาก `-` → `Goldsavingcompanyupdate`
- [F_19_09_01_CreateGSU_Revert_Goldsaving](../mappings/F_19_09_01_CreateGSU_Revert_Goldsaving.md) - จาก `-` → `Goldsavingupdate`
- [F_19_09_01_CreateGSU_Revert_Goldsavingcompany](../mappings/F_19_09_01_CreateGSU_Revert_Goldsavingcompany.md) - จาก `-` → `Goldsavingcompanyupdate`
- [F_19_12_01_CreateGASU_Goldavastock](../mappings/F_19_12_01_CreateGASU_Goldavastock.md) - จาก `-` → `Goldavastockupdate`
- [F_19_12_01_CreateGASU_Revert_Goldavastock](../mappings/F_19_12_01_CreateGASU_Revert_Goldavastock.md) - จาก `-` → `Goldavastockupdate`
- [F_19_12_01_CreateGDSU_Golddepstock](../mappings/F_19_12_01_CreateGDSU_Golddepstock.md) - จาก `-` → `Golddepstockupdate`
- [F_19_12_01_CreateGDSU_Revert_Golddepstock](../mappings/F_19_12_01_CreateGDSU_Revert_Golddepstock.md) - จาก `-` → `Golddepstockupdate`
- [F_19_12_01_CreateGPSU_Goldpaidstock](../mappings/F_19_12_01_CreateGPSU_Goldpaidstock.md) - จาก `-` → `Goldpaidstockupdate`
- [F_19_12_01_CreateGPSU_Revert_Goldpaidstock](../mappings/F_19_12_01_CreateGPSU_Revert_Goldpaidstock.md) - จาก `-` → `Goldpaidstockupdate`
- [F_19_12_01_GX_CREATE_GAS_GI_Revert](../mappings/F_19_12_01_GX_CREATE_GAS_GI_Revert.md) - จาก `Gr` → `Goldavastock`
- [F_19_12_01_GX_CREATE_GAS_Revert](../mappings/F_19_12_01_GX_CREATE_GAS_Revert.md) - จาก `Gr` → `Goldavastock`
- [F_19_12_01_GX_CREATE_GPS](../mappings/F_19_12_01_GX_CREATE_GPS.md) - จาก `Saleorder` → `Goldpaidstock`
- [F_19_12_01_GX_Update_GPS_AfterCreate](../mappings/F_19_12_01_GX_Update_GPS_AfterCreate.md) - จาก `-` → `Goldpaidstock`
- [F_19_12_Update_GI_AfterCreate_TSO](../mappings/F_19_12_Update_GI_AfterCreate_TSO.md) - จาก `-` → `Gi`
- [F_30_01_Update_OB_AfterCreate](../mappings/F_30_01_Update_OB_AfterCreate.md) - จาก `-` → `Outbounddelivery`
- [F_30_02_Update_IB_AfterCreate](../mappings/F_30_02_Update_IB_AfterCreate.md) - จาก `-` → `Inbounddelivery`
- [F_31_01_01_Update_FIFO_AP5](../mappings/F_31_01_01_Update_FIFO_AP5.md) - จาก `-` → `Ap`
- [F_31_01_05_Update_AP1_from_STM](../mappings/F_31_01_05_Update_AP1_from_STM.md) - จาก `-` → `Ap`
- [F_31_01_05_Update_AP1_from_STM_Undo](../mappings/F_31_01_05_Update_AP1_from_STM_Undo.md) - จาก `-` → `Ap`
- [F_31_01_06_Update_AP_payamount_from_STM](../mappings/F_31_01_06_Update_AP_payamount_from_STM.md) - จาก `-` → `Ap`
- [F_31_01_06_Update_AP_payamount_from_STM_Undo](../mappings/F_31_01_06_Update_AP_payamount_from_STM_Undo.md) - จาก `-` → `Ap`
- [F_31_01_07_Update_AP_InvoiceItem_from_STM](../mappings/F_31_01_07_Update_AP_InvoiceItem_from_STM.md) - จาก `-` → `Ap`
- [F_31_01_07_Update_AP_InvoiceItem_from_STM_Undo](../mappings/F_31_01_07_Update_AP_InvoiceItem_from_STM_Undo.md) - จาก `-` → `Ap`
- [F_31_02_02_Update_Payamount_UNDO](../mappings/F_31_02_02_Update_Payamount_UNDO.md) - จาก `-` → `Purchasetaxinvoice`
- [F_31_02_04_Update_NotRefundItem](../mappings/F_31_02_04_Update_NotRefundItem.md) - จาก `-` → `Purchasetaxinvoice`
- [F_31_02_06_Update_PTX_payamount_from_STM](../mappings/F_31_02_06_Update_PTX_payamount_from_STM.md) - จาก `-` → `Purchasetaxinvoice`
- [F_31_02_06_Update_PTX_payamount_from_STM_Undo](../mappings/F_31_02_06_Update_PTX_payamount_from_STM_Undo.md) - จาก `-` → `Purchasetaxinvoice`
- [F_31_02_07_Update_PTX_MaterialItem_payamount_from_STM](../mappings/F_31_02_07_Update_PTX_MaterialItem_payamount_from_STM.md) - จาก `-` → `Purchasetaxinvoice`
- [F_31_02_07_Update_PTX_MaterialItem_payamount_from_STM_Undo](../mappings/F_31_02_07_Update_PTX_MaterialItem_payamount_from_STM_Undo.md) - จาก `-` → `Purchasetaxinvoice`
- [F_31_03_02_Initial_PV_Transfer](../mappings/F_31_03_02_Initial_PV_Transfer.md) - จาก `-` → `Pv`
- [F_32_01_05_Update_AR1_from_STM](../mappings/F_32_01_05_Update_AR1_from_STM.md) - จาก `-` → `Ar`
- [F_32_01_05_Update_AR1_from_STM_Undo](../mappings/F_32_01_05_Update_AR1_from_STM_Undo.md) - จาก `-` → `Ar`
- [F_32_01_06_Update_AR_payamount_from_STM](../mappings/F_32_01_06_Update_AR_payamount_from_STM.md) - จาก `-` → `Ar`
- [F_32_01_06_Update_AR_payamount_from_STM_Undo](../mappings/F_32_01_06_Update_AR_payamount_from_STM_Undo.md) - จาก `-` → `Ar`
- [F_32_01_07_Update_AR_InvoiceItem_from_STM](../mappings/F_32_01_07_Update_AR_InvoiceItem_from_STM.md) - จาก `-` → `Ar`
- [F_32_01_07_Update_AR_InvoiceItem_from_STM_Undo](../mappings/F_32_01_07_Update_AR_InvoiceItem_from_STM_Undo.md) - จาก `-` → `Ar`
- [F_32_02_01_Update_Payamount_UNDO](../mappings/F_32_02_01_Update_Payamount_UNDO.md) - จาก `-` → `Salestaxinvoice`
- [F_32_02_02_AfterCreate1_STX](../mappings/F_32_02_02_AfterCreate1_STX.md) - จาก `-` → `Salestaxinvoice`
- [F_32_02_02_AfterCreate_STX](../mappings/F_32_02_02_AfterCreate_STX.md) - จาก `-` → `Salestaxinvoice`
- [F_32_02_03_setTaxno_STX](../mappings/F_32_02_03_setTaxno_STX.md) - จาก `-` → `Salestaxinvoice`
- [F_32_02_03_Update_CN_DN_amount](../mappings/F_32_02_03_Update_CN_DN_amount.md) - จาก `-` → `Salestaxinvoice`
- [F_32_02_03_Update_CN_DN_amount_temp](../mappings/F_32_02_03_Update_CN_DN_amount_temp.md) - จาก `-` → `Salestaxinvoice`
- [F_32_02_03_Update_CN_DN_amount_UNDO](../mappings/F_32_02_03_Update_CN_DN_amount_UNDO.md) - จาก `-` → `Salestaxinvoice`
- [F_32_02_05_Create_STX_BY_AR_notRef](../mappings/F_32_02_05_Create_STX_BY_AR_notRef.md) - จาก `-` → `Salestaxinvoice`
- [F_32_02_06_set_AR_InvoiceItem](../mappings/F_32_02_06_set_AR_InvoiceItem.md) - จาก `-` → `Ar`
- [F_32_02_09_01_after_create_CLR](../mappings/F_32_02_09_01_after_create_CLR.md) - จาก `-` → `Clr`
- [F_32_02_10_Update_STX_payamount_from_STM](../mappings/F_32_02_10_Update_STX_payamount_from_STM.md) - จาก `-` → `Salestaxinvoice`
- [F_32_02_10_Update_STX_payamount_from_STM_Undo](../mappings/F_32_02_10_Update_STX_payamount_from_STM_Undo.md) - จาก `-` → `Salestaxinvoice`
- [F_32_02_11_Update_STX_MaterialItem_payamount_from_STM](../mappings/F_32_02_11_Update_STX_MaterialItem_payamount_from_STM.md) - จาก `-` → `Salestaxinvoice`
- [F_32_02_11_Update_STX_MaterialItem_payamount_from_STM_Undo](../mappings/F_32_02_11_Update_STX_MaterialItem_payamount_from_STM_Undo.md) - จาก `-` → `Salestaxinvoice`
- [F_32_02_13_Create_STX_By_AR_List](../mappings/F_32_02_13_Create_STX_By_AR_List.md) - จาก `-` → `Salestaxinvoice`
- [F_32_02_14_Create_PRC_By_IB_List](../mappings/F_32_02_14_Create_PRC_By_IB_List.md) - จาก `-` → `Pricechange`
- [F_32_02_15_Create_AR4_By_OB_List](../mappings/F_32_02_15_Create_AR4_By_OB_List.md) - จาก `-` → `Ar`
- [F_32_02_16_Create_AR5_By_OB5_List](../mappings/F_32_02_16_Create_AR5_By_OB5_List.md) - จาก `-` → `Ar`
- [F_32_02_16_Create_Serial_By_Mat_List](../mappings/F_32_02_16_Create_Serial_By_Mat_List.md) - จาก `-` → `Serialmaster`
- [F_32_03_01_Initial_InvoiceItem](../mappings/F_32_03_01_Initial_InvoiceItem.md) - จาก `-` → `Rv`
- [F_32_03_02_Update_MaterialItem_From_CLR](../mappings/F_32_03_02_Update_MaterialItem_From_CLR.md) - จาก `-` → `Rv`
- [F_32_04_01_Update_CLR_From_RV](../mappings/F_32_04_01_Update_CLR_From_RV.md) - จาก `-` → `Clr`
- [F_36-06-01-Update_CAP](../mappings/F_36-06-01-Update_CAP.md) - จาก `-` → `Pv`
- [F_36_01_02_Update_STM_RefPTX](../mappings/F_36_01_02_Update_STM_RefPTX.md) - จาก `-` → `Settlement`
- [F_36_01_03_Update_FIFO_Payment_to_RefPTX_STM](../mappings/F_36_01_03_Update_FIFO_Payment_to_RefPTX_STM.md) - จาก `-` → `Settlement`
- [F_36_01_04_Update_STM_RefSTX](../mappings/F_36_01_04_Update_STM_RefSTX.md) - จาก `-` → `Settlement`
- [F_36_01_05_Update_FIFO_Payment_to_RefSTX_STM](../mappings/F_36_01_05_Update_FIFO_Payment_to_RefSTX_STM.md) - จาก `-` → `Settlement`
- [F_36_01_06_Update_FIFO_PaymentAmount_to_APPrepaid_STM](../mappings/F_36_01_06_Update_FIFO_PaymentAmount_to_APPrepaid_STM.md) - จาก `-` → `Settlement`
- [F_36_01_07_Update_FIFO_PaymentAmount_to_ARPrepaid_STM](../mappings/F_36_01_07_Update_FIFO_PaymentAmount_to_ARPrepaid_STM.md) - จาก `-` → `Settlement`
- [F_36_04_03_Create_ClearingAP5_STM](../mappings/F_36_04_03_Create_ClearingAP5_STM.md) - จาก `-` → `Clearing`
- [F_36_08_02_Create_NewAR5_Trade_From_STM](../mappings/F_36_08_02_Create_NewAR5_Trade_From_STM.md) - จาก `-` → `Ar`
- [F_36_08_04_Update_STM_Tradediscount_TxNo](../mappings/F_36_08_04_Update_STM_Tradediscount_TxNo.md) - จาก `-` → `Settlement`
- [F_41_04_02_CreateAPU_GL_SpecialAPU](../mappings/F_41_04_02_CreateAPU_GL_SpecialAPU.md) - จาก `-` → `Apspecialsubledgerupdate`
- [F_41_04_02_CreateARU_GL_SpecialARU](../mappings/F_41_04_02_CreateARU_GL_SpecialARU.md) - จาก `-` → `Arspecialsubledgerupdate`
- [F_41_05_01_CreateARU_Revert_GL](../mappings/F_41_05_01_CreateARU_Revert_GL.md) - จาก `-` → `Arsubledgerupdate`
- [F_41_05_02_CreateAPU_Revert_GL](../mappings/F_41_05_02_CreateAPU_Revert_GL.md) - จาก `-` → `Apsubledgerupdate`
- [F_48_06_01_CreateGltx_GR_wildfly](../mappings/F_48_06_01_CreateGltx_GR_wildfly.md) - จาก `-` → `Gltx`
- [F_48_06_03_CreateGltx_AP_new](../mappings/F_48_06_03_CreateGltx_AP_new.md) - จาก `-` → `Gltx`
- [F_48_06_03_CreateGltx_AP_ReferenceItem](../mappings/F_48_06_03_CreateGltx_AP_ReferenceItem.md) - จาก `-` → `Gltx`
- [F_48_06_07_CreateGltx_CE](../mappings/F_48_06_07_CreateGltx_CE.md) - จาก `-` → `Gltx`
- [F_48_06_08_CreateGltx_STM](../mappings/F_48_06_08_CreateGltx_STM.md) - จาก `-` → `Gltx`
- [F_48_06_11_CreateGltx_ITX](../mappings/F_48_06_11_CreateGltx_ITX.md) - จาก `-` → `Gltx`
- [F_48_06_12_CreateGltx_OTX](../mappings/F_48_06_12_CreateGltx_OTX.md) - จาก `-` → `Gltx`
- [F_48_06_13_CreateGltx_PTX](../mappings/F_48_06_13_CreateGltx_PTX.md) - จาก `-` → `Gltx`
- [F_48_06_14_CreateGltx_STX](../mappings/F_48_06_14_CreateGltx_STX.md) - จาก `-` → `Gltx`
- [F_48_06_16_CreateGltx_CLR](../mappings/F_48_06_16_CreateGltx_CLR.md) - จาก `-` → `Gltx`
- [F_48_06_17_CreateGltx_GD](../mappings/F_48_06_17_CreateGltx_GD.md) - จาก `-` → `Gltx`
- [F_48_06_18_CreateGltx_WIP](../mappings/F_48_06_18_CreateGltx_WIP.md) - จาก `-` → `Gltx`
- [F_48_06_19_CreateGltx_MTR](../mappings/F_48_06_19_CreateGltx_MTR.md) - จาก `-` → `Gltx`
- [F_48_06_20_CreateGltx_GS](../mappings/F_48_06_20_CreateGltx_GS.md) - จาก `-` → `Gltx`
- [F_48_06_21_CreateGltx_ASD](../mappings/F_48_06_21_CreateGltx_ASD.md) - จาก `-` → `Gltx`
- [F_48_06_Update_Gltx_AfterCreate_Manual](../mappings/F_48_06_Update_Gltx_AfterCreate_Manual.md) - จาก `-` → `Gltx`
- [F_48_06_Update_Gltx_AfterCreate_ProfitCenter_By_MaterialGroup](../mappings/F_48_06_Update_Gltx_AfterCreate_ProfitCenter_By_MaterialGroup.md) - จาก `-` → `Gltx`
- [F_48_08_01_Update_Gltx_StatusItem](../mappings/F_48_08_01_Update_Gltx_StatusItem.md) - จาก `-` → `Gltx`
- [F_48_08_02_Update_Gltx_Status_SLU](../mappings/F_48_08_02_Update_Gltx_Status_SLU.md) - จาก `-` → `Gltx`
- [F_48_08_03_Update_Gltx_Status_GLC](../mappings/F_48_08_03_Update_Gltx_Status_GLC.md) - จาก `-` → `Gltx`
- [F_48_08_04_Update_Gltx_Status_GLP](../mappings/F_48_08_04_Update_Gltx_Status_GLP.md) - จาก `-` → `Gltx`
- [F_48_08_05_Update_Gltx_Status_ARU](../mappings/F_48_08_05_Update_Gltx_Status_ARU.md) - จาก `-` → `Gltx`
- [F_48_08_06_Update_Gltx_Status_APU](../mappings/F_48_08_06_Update_Gltx_Status_APU.md) - จาก `-` → `Gltx`
- [F_48_08_Update_Gltx_StatusItem](../mappings/F_48_08_Update_Gltx_StatusItem.md) - จาก `-` → `Gltx`
- [F_49_05_01_CreateSLU_Revert_GL](../mappings/F_49_05_01_CreateSLU_Revert_GL.md) - จาก `-` → `Specialledgerupdate`
- [F_49_06_Update_Gltx_SpecialLedgerItem](../mappings/F_49_06_Update_Gltx_SpecialLedgerItem.md) - จาก `-` → `Gltx`
- [F_50_01_01_CreateSLC_From_GLC](../mappings/F_50_01_01_CreateSLC_From_GLC.md) - จาก `-` → `Specialledgercostcenterupdate`
- [F_51_01_01_CreateSLP_From_GLP](../mappings/F_51_01_01_CreateSLP_From_GLP.md) - จาก `-` → `Specialledgerprofitcenterupdate`
- [F_52_02_Update_Assets_Lifetime](../mappings/F_52_02_Update_Assets_Lifetime.md) - จาก `-` → `Assets`
- [F_52_03_Update_Assets_LocationItem](../mappings/F_52_03_Update_Assets_LocationItem.md) - จาก `Assets` → `Assets`
- [F_53_01_Create_Gltx_From_PeriodEnd](../mappings/F_53_01_Create_Gltx_From_PeriodEnd.md) - จาก `-` → `Gltx`
- [F_53_02_PeriodEnd_RunMonthEnd](../mappings/F_53_02_PeriodEnd_RunMonthEnd.md) - จาก `-` → `Periodend`
- [F_53_03_PeriodEnd_LockPeriod](../mappings/F_53_03_PeriodEnd_LockPeriod.md) - จาก `-` → `Fiscalyears`
- [F_53_04_Initial_PeriodEnd](../mappings/F_53_04_Initial_PeriodEnd.md) - จาก `-` → `Periodend`
- [F_58_05_01_LoadGltxcenter](../mappings/F_58_05_01_LoadGltxcenter.md) - จาก `-` → `Gltxcenter`
- [F_58_05_02_Create_Gltxcenter_Reverse](../mappings/F_58_05_02_Create_Gltxcenter_Reverse.md) - จาก `-` → `Gltxcenter`
- [F_58_06_CreateGltxcenter](../mappings/F_58_06_CreateGltxcenter.md) - จาก `-` → `Gltxcenter`
- [F_59_05_01_LoadGltxprofit](../mappings/F_59_05_01_LoadGltxprofit.md) - จาก `-` → `Gltxprofit`
- [F_59_05_02_Create_Gltxprofit_Reverse](../mappings/F_59_05_02_Create_Gltxprofit_Reverse.md) - จาก `-` → `Gltxprofit`
- [F_59_06_CreateGltxprofit](../mappings/F_59_06_CreateGltxprofit.md) - จาก `-` → `Gltxprofit`
- [F_60_04_01_CreateGLI_PO](../mappings/F_60_04_01_CreateGLI_PO.md) - จาก `-` → `Gltxinternalorder`
- [F_60_04_02_CreateGLI_IB](../mappings/F_60_04_02_CreateGLI_IB.md) - จาก `-` → `Gltxinternalorder`
- [F_60_04_03_CreateGLI_GR](../mappings/F_60_04_03_CreateGLI_GR.md) - จาก `-` → `Gltxinternalorder`
- [F_60_04_04_CreateGLI_GI](../mappings/F_60_04_04_CreateGLI_GI.md) - จาก `-` → `Gltxinternalorder`
- [F_60_04_05_CreateGLI_AP](../mappings/F_60_04_05_CreateGLI_AP.md) - จาก `-` → `Gltxinternalorder`
- [F_60_04_06_CreateGLI_PV](../mappings/F_60_04_06_CreateGLI_PV.md) - จาก `-` → `Gltxinternalorder`
- [F_60_04_07_CreateGLI_AR](../mappings/F_60_04_07_CreateGLI_AR.md) - จาก `-` → `Gltxinternalorder`
- [F_60_04_08_CreateGLI_RV](../mappings/F_60_04_08_CreateGLI_RV.md) - จาก `-` → `Gltxinternalorder`
- [F_60_05_01_CreateGLI_Revert_PO](../mappings/F_60_05_01_CreateGLI_Revert_PO.md) - จาก `-` → `Gltxinternalorder`
- [F_60_05_02_CreateGLI_Revert_IB](../mappings/F_60_05_02_CreateGLI_Revert_IB.md) - จาก `-` → `Gltxinternalorder`
- [F_60_05_03_CreateGLI_Revert_GR](../mappings/F_60_05_03_CreateGLI_Revert_GR.md) - จาก `-` → `Gltxinternalorder`
- [F_60_05_04_CreateGLI_Revert_GI](../mappings/F_60_05_04_CreateGLI_Revert_GI.md) - จาก `-` → `Gltxinternalorder`
- [F_60_05_05_CreateGLI_Revert_AP](../mappings/F_60_05_05_CreateGLI_Revert_AP.md) - จาก `-` → `Gltxinternalorder`
- [F_60_05_06_CreateGLI_Revert_PV](../mappings/F_60_05_06_CreateGLI_Revert_PV.md) - จาก `-` → `Gltxinternalorder`
- [F_60_05_07_CreateGLI_Revert_AR](../mappings/F_60_05_07_CreateGLI_Revert_AR.md) - จาก `-` → `Gltxinternalorder`
- [F_60_05_08_CreateGLI_Revert_RV](../mappings/F_60_05_08_CreateGLI_Revert_RV.md) - จาก `-` → `Gltxinternalorder`
- [F_62_02_01_Update_Pv_PaymentItem_Status](../mappings/F_62_02_01_Update_Pv_PaymentItem_Status.md) - จาก `-` → `Pv`
- [F_62_02_01_Update_Pv_PaymentItem_Status_Undo](../mappings/F_62_02_01_Update_Pv_PaymentItem_Status_Undo.md) - จาก `-` → `Pv`
- [F_62_03_01_Update_Rv_PaymentItem_Status](../mappings/F_62_03_01_Update_Rv_PaymentItem_Status.md) - จาก `-` → `Rv`
- [F_66_01_01_Create_GrAssets_From_IB](../mappings/F_66_01_01_Create_GrAssets_From_IB.md) - จาก `-` → `Grassets`
- [F_66_01_02_Update_Inbounddelivery_Is_Asset](../mappings/F_66_01_02_Update_Inbounddelivery_Is_Asset.md) - จาก `-` → `Inbounddelivery`
- [F_69_01_INITIAL_GR_From_WIP](../mappings/F_69_01_INITIAL_GR_From_WIP.md) - จาก `-` → `Gr`
- [F_69_04_Initial_GI_From_WIP](../mappings/F_69_04_Initial_GI_From_WIP.md) - จาก `-` → `Gi`
- [FI_Initial_Notice_By_Previous_Notice](../mappings/FI_Initial_Notice_By_Previous_Notice.md) - จาก `-` → `Notice`
- [FI_Initial_Notice_By_Salecontract](../mappings/FI_Initial_Notice_By_Salecontract.md) - จาก `-` → `Notice`
- [FI_Initial_Notice_By_Salecontract_Law](../mappings/FI_Initial_Notice_By_Salecontract_Law.md) - จาก `-` → `Notice`
- [FI_Initial_Pv_By_Reservation](../mappings/FI_Initial_Pv_By_Reservation.md) - จาก `-` → `Pv`
- [FI_Initial_Pv_By_ReservationCancel](../mappings/FI_Initial_Pv_By_ReservationCancel.md) - จาก `-` → `Pv`
- [FI_Initial_Pv_By_ReservationCancel_Bail](../mappings/FI_Initial_Pv_By_ReservationCancel_Bail.md) - จาก `-` → `Pv`
- [FI_Initial_PvRFD_By_RvCONT](../mappings/FI_Initial_PvRFD_By_RvCONT.md) - จาก `-` → `Pv`
- [FI_Initial_Reservation_ContractItem_By_Businesssection](../mappings/FI_Initial_Reservation_ContractItem_By_Businesssection.md) - จาก `-` → `Reservation`
- [FI_Initial_Reservation_ContractItem_By_Roomtype](../mappings/FI_Initial_Reservation_ContractItem_By_Roomtype.md) - จาก `-` → `Reservation`
- [FI_Initial_Reservation_From_Reservationinit](../mappings/FI_Initial_Reservation_From_Reservationinit.md) - จาก `-` → `Reservation`
- [FI_Initial_Reservation_ReserveItem](../mappings/FI_Initial_Reservation_ReserveItem.md) - จาก `-` → `Reservation`
- [FI_Initial_Reservation_RoomItem](../mappings/FI_Initial_Reservation_RoomItem.md) - จาก `-` → `Reservation`
- [FI_Initial_Reservation_RoomItem_area](../mappings/FI_Initial_Reservation_RoomItem_area.md) - จาก `-` → `Reservation`
- [FI_Initial_Reservation_RoomItem_Price](../mappings/FI_Initial_Reservation_RoomItem_Price.md) - จาก `-` → `Reservation`
- [FI_Initial_Reservationinit_RoomItem](../mappings/FI_Initial_Reservationinit_RoomItem.md) - จาก `-` → `Reservationinit`
- [FI_Initial_Rv_Bail_By_Reservation](../mappings/FI_Initial_Rv_Bail_By_Reservation.md) - จาก `-` → `Rv`
- [FI_Initial_Rv_By_Contract](../mappings/FI_Initial_Rv_By_Contract.md) - จาก `-` → `Rv`
- [FI_Initial_Rv_By_Reservation](../mappings/FI_Initial_Rv_By_Reservation.md) - จาก `-` → `Rv`
- [FI_Initial_Rv_PayAmount_By_Reservation](../mappings/FI_Initial_Rv_PayAmount_By_Reservation.md) - จาก `-` → `Rv`
- [FI_Initial_Salecontract_By_Businesspartner](../mappings/FI_Initial_Salecontract_By_Businesspartner.md) - จาก `-` → `Salecontract`
- [FI_Initial_Salecontract_By_Receivelist](../mappings/FI_Initial_Salecontract_By_Receivelist.md) - จาก `-` → `Salecontract`
- [FI_Initial_Salecontract_ContractItem_By_Businesssection](../mappings/FI_Initial_Salecontract_ContractItem_By_Businesssection.md) - จาก `-` → `Salecontract`
- [FI_Initial_Salecontract_ContractItem_By_Salecontractinit](../mappings/FI_Initial_Salecontract_ContractItem_By_Salecontractinit.md) - จาก `-` → `Salecontract`
- [FI_Initial_Salecontract_ContractItem_By_Salecontractinit2](../mappings/FI_Initial_Salecontract_ContractItem_By_Salecontractinit2.md) - จาก `-` → `Salecontract`
- [FI_Initial_Salecontract_RoomItem_By_Receivelist](../mappings/FI_Initial_Salecontract_RoomItem_By_Receivelist.md) - จาก `-` → `Salecontract`
- [FI_Initial_Salecontractinit_RoomItem](../mappings/FI_Initial_Salecontractinit_RoomItem.md) - จาก `-` → `Salecontractinit`
- [FI_Initial_SalecontractInit_RoomItem_By_Receivelist](../mappings/FI_Initial_SalecontractInit_RoomItem_By_Receivelist.md) - จาก `-` → `Salecontractinit`
- [FI_Update_Rv_CustomerName](../mappings/FI_Update_Rv_CustomerName.md) - จาก `-` → `Rv`
- [FORM_INTER_1_SET_CURRENUSER](../mappings/FORM_INTER_1_SET_CURRENUSER.md) - จาก `-` → `Formcontactinter1`
- [FORM_INTER_2_SET_CURRENUSER](../mappings/FORM_INTER_2_SET_CURRENUSER.md) - จาก `-` → `Formcontactinter2`
- [FORM_INTER_3_SET_CURRENUSER](../mappings/FORM_INTER_3_SET_CURRENUSER.md) - จาก `-` → `Formcontactinter3`
- [FORM_INTER_SET_CURRENUSER](../mappings/FORM_INTER_SET_CURRENUSER.md) - จาก `-` → `Formcontactinter`
- [FT_52_01_Create_Assets_From_Grassets](../mappings/FT_52_01_Create_Assets_From_Grassets.md) - จาก `-` → `-`
- [FT_66_01_01_Create_Grassets_From_IB](../mappings/FT_66_01_01_Create_Grassets_From_IB.md) - จาก `-` → `-`
- [FT_66_01_01_Create_Grassets_From_IB_Undo](../mappings/FT_66_01_01_Create_Grassets_From_IB_Undo.md) - จาก `-` → `-`
- [FT_MM_006_updateTSO_01_GI](../mappings/FT_MM_006_updateTSO_01_GI.md) - จาก `-` → `Transferstock`
- [FT_MM_006_updateTSO_01_GR](../mappings/FT_MM_006_updateTSO_01_GR.md) - จาก `-` → `Transferstock`
- [GE N_SD_AfterCreate_OB5](../mappings/GE N_SD_AfterCreate_OB5.md) - จาก `-` → `Outbounddelivery`
- [GEN_AC_INITIAL_ADJUSTTAX](../mappings/GEN_AC_INITIAL_ADJUSTTAX.md) - จาก `-` → `Adjusttax`
- [GEN_AC_INITIAL_ADJUSTTAXTX](../mappings/GEN_AC_INITIAL_ADJUSTTAXTX.md) - จาก `-` → `Adjusttaxtx`
- [GEN_AC_INITIAL_CHANGESALETAXINVOICE](../mappings/GEN_AC_INITIAL_CHANGESALETAXINVOICE.md) - จาก `-` → `Changesalestaxinvoice`
- [GEN_AC_INITIAL_GLSPECIALLEDGER](../mappings/GEN_AC_INITIAL_GLSPECIALLEDGER.md) - จาก `-` → `Glspecialledger`
- [GEN_AC_INITIAL_GLTYPE](../mappings/GEN_AC_INITIAL_GLTYPE.md) - จาก `-` → `Gltype`
- [GEN_AC_INITIAL_INPUTTAX](../mappings/GEN_AC_INITIAL_INPUTTAX.md) - จาก `-` → `Inputtax`
- [GEN_AC_INITIAL_JOURNAL](../mappings/GEN_AC_INITIAL_JOURNAL.md) - จาก `-` → `Journal`
- [GEN_AC_INITIAL_OUTPUTTAX](../mappings/GEN_AC_INITIAL_OUTPUTTAX.md) - จาก `-` → `Outputtax`
- [GEN_AC_INITIAL_SPEICALLEDGER](../mappings/GEN_AC_INITIAL_SPEICALLEDGER.md) - จาก `-` → `Specialledger`
- [GEN_AC_INITIAL_SPEICALLEDGERUPDATE](../mappings/GEN_AC_INITIAL_SPEICALLEDGERUPDATE.md) - จาก `-` → `Specialledgerupdate`
- [GEN_AC_P_023_Create_Lockdata](../mappings/GEN_AC_P_023_Create_Lockdata.md) - จาก `-` → `Lockdata`
- [GEN_AC_P_024_UndoCreate_Lockdata](../mappings/GEN_AC_P_024_UndoCreate_Lockdata.md) - จาก `-` → `Lockdata`
- [GEN_AC_P_AP_001_Update_Sinv_Apopenitem](../mappings/GEN_AC_P_AP_001_Update_Sinv_Apopenitem.md) - จาก `-` → `Sinv`
- [GEN_AC_P_AP_002_Create_Apopenitem_From_Sinv](../mappings/GEN_AC_P_AP_002_Create_Apopenitem_From_Sinv.md) - จาก `-` → `Apopenitem`
- [GEN_AC_P_AP_003_Update_Pv_ApopenItem](../mappings/GEN_AC_P_AP_003_Update_Pv_ApopenItem.md) - จาก `-` → `Pv`
- [GEN_AC_P_AP_004_Update_Apopenitem_By_Pv](../mappings/GEN_AC_P_AP_004_Update_Apopenitem_By_Pv.md) - จาก `-` → `Apopenitem`
- [GEN_AC_P_AP_005_Update_Apopenitem_By_Pv_Undo](../mappings/GEN_AC_P_AP_005_Update_Apopenitem_By_Pv_Undo.md) - จาก `-` → `Apopenitem`
- [GEN_AC_P_AP_006_Load_Apopenitem](../mappings/GEN_AC_P_AP_006_Load_Apopenitem.md) - จาก `-` → `Apopenitem`
- [GEN_AC_P_AP_007_Update_Sinv_Payamount](../mappings/GEN_AC_P_AP_007_Update_Sinv_Payamount.md) - จาก `-` → `Sinv`
- [GEN_AC_P_AP_008_Update_Sinv_Payamount_Undo](../mappings/GEN_AC_P_AP_008_Update_Sinv_Payamount_Undo.md) - จาก `-` → `Sinv`
- [GEN_AC_P_AP_009_Update_Rv_Apopenitem](../mappings/GEN_AC_P_AP_009_Update_Rv_Apopenitem.md) - จาก `-` → `Rv`
- [GEN_AC_P_AP_010_Create_Apopenitem_From_Rv](../mappings/GEN_AC_P_AP_010_Create_Apopenitem_From_Rv.md) - จาก `-` → `Apopenitem`
- [GEN_AC_P_AP_Create_Apopenitem_From_Sinv](../mappings/GEN_AC_P_AP_Create_Apopenitem_From_Sinv.md) - จาก `-` → `Apopenitem`
- [GEN_AC_P_AR_001_Update_Inv_Aropenitem](../mappings/GEN_AC_P_AR_001_Update_Inv_Aropenitem.md) - จาก `Invoice` → `Invoice`
- [GEN_AC_P_AR_002_Create_Aropenitem_From_Inv](../mappings/GEN_AC_P_AR_002_Create_Aropenitem_From_Inv.md) - จาก `-` → `Aropenitem`
- [GEN_AC_P_AR_003_Update_Rv_Aropenitem](../mappings/GEN_AC_P_AR_003_Update_Rv_Aropenitem.md) - จาก `-` → `Rv`
- [GEN_AC_P_AR_004_Update_Aropenitem_From_Rv](../mappings/GEN_AC_P_AR_004_Update_Aropenitem_From_Rv.md) - จาก `-` → `Aropenitem`
- [GEN_AC_P_AR_005_Update_Aropenitem_From_Rv_Undo](../mappings/GEN_AC_P_AR_005_Update_Aropenitem_From_Rv_Undo.md) - จาก `-` → `Aropenitem`
- [GEN_AC_P_AR_006_Load_Aropenitem](../mappings/GEN_AC_P_AR_006_Load_Aropenitem.md) - จาก `-` → `Aropenitem`
- [GEN_AC_P_AR_007_Update_Inv_Payamout_From_Rv](../mappings/GEN_AC_P_AR_007_Update_Inv_Payamout_From_Rv.md) - จาก `-` → `Invoice`
- [GEN_AC_P_AR_008_Update_Inv_Payamout_From_Rv_Undo](../mappings/GEN_AC_P_AR_008_Update_Inv_Payamout_From_Rv_Undo.md) - จาก `-` → `Invoice`
- [GEN_AC_P_AR_Create_Aropenitem_From_Invoice](../mappings/GEN_AC_P_AR_Create_Aropenitem_From_Invoice.md) - จาก `-` → `Aropenitem`
- [GEN_AC_P_GL_001_Create_Gltx](../mappings/GEN_AC_P_GL_001_Create_Gltx.md) - จาก `-` → `Gltx`
- [GEN_AC_P_GL_002_Create_Gltx_Undo](../mappings/GEN_AC_P_GL_002_Create_Gltx_Undo.md) - จาก `-` → `Gltx`
- [GEN_AC_P_GL_003_Create_GltxN](../mappings/GEN_AC_P_GL_003_Create_GltxN.md) - จาก `-` → `Gltx`
- [GEN_AC_P_GL_004_Create_GltxN_Undo](../mappings/GEN_AC_P_GL_004_Create_GltxN_Undo.md) - จาก `-` → `Gltx`
- [GEN_AC_P_GL_005_Update_Gltx_Manual](../mappings/GEN_AC_P_GL_005_Update_Gltx_Manual.md) - จาก `-` → `Gltx`
- [GEN_AC_P_GL_006_Update_Gltx_Manual_N](../mappings/GEN_AC_P_GL_006_Update_Gltx_Manual_N.md) - จาก `-` → `Gltx`
- [GEN_AC_P_GL_007_Update_Inv_Material](../mappings/GEN_AC_P_GL_007_Update_Inv_Material.md) - จาก `-` → `Invoice`
- [GEN_AC_P_GL_008_Update_Inv_Difference](../mappings/GEN_AC_P_GL_008_Update_Inv_Difference.md) - จาก `-` → `Invoice`
- [GEN_AC_P_GL_009_Update_Rv_Payment](../mappings/GEN_AC_P_GL_009_Update_Rv_Payment.md) - จาก `-` → `Rv`
- [GEN_AC_P_GL_010_Update_Rv_GLAccount](../mappings/GEN_AC_P_GL_010_Update_Rv_GLAccount.md) - จาก `-` → `Rv`
- [GEN_AC_P_GL_011_Update_Rv_Material](../mappings/GEN_AC_P_GL_011_Update_Rv_Material.md) - จาก `-` → `Rv`
- [GEN_AC_P_GL_012_Update_Rv_Witholdingtax](../mappings/GEN_AC_P_GL_012_Update_Rv_Witholdingtax.md) - จาก `-` → `Rv`
- [GEN_AC_P_GL_013_Update_Rv_Difference](../mappings/GEN_AC_P_GL_013_Update_Rv_Difference.md) - จาก `-` → `Rv`
- [GEN_AC_P_GL_014_Update_Sinv_Material](../mappings/GEN_AC_P_GL_014_Update_Sinv_Material.md) - จาก `-` → `Sinv`
- [GEN_AC_P_GL_015_Update_Sinv_Difference](../mappings/GEN_AC_P_GL_015_Update_Sinv_Difference.md) - จาก `-` → `Sinv`
- [GEN_AC_P_GL_016_Update_Pv_Material](../mappings/GEN_AC_P_GL_016_Update_Pv_Material.md) - จาก `-` → `Pv`
- [GEN_AC_P_GL_017_Update_Pv_Payment](../mappings/GEN_AC_P_GL_017_Update_Pv_Payment.md) - จาก `-` → `Pv`
- [GEN_AC_P_GL_018_Update_Pv_Witholdingtax](../mappings/GEN_AC_P_GL_018_Update_Pv_Witholdingtax.md) - จาก `-` → `Pv`
- [GEN_AC_P_GL_019_Update_Pv_GLAccount](../mappings/GEN_AC_P_GL_019_Update_Pv_GLAccount.md) - จาก `-` → `Pv`
- [GEN_AC_P_GL_020_Update_Pv_Difference](../mappings/GEN_AC_P_GL_020_Update_Pv_Difference.md) - จาก `-` → `Pv`
- [GEN_AC_P_GL_023_Create_Lockdata](../mappings/GEN_AC_P_GL_023_Create_Lockdata.md) - จาก `-` → `Lockdata`
- [GEN_AC_P_GL_024_UndoCreate_Lockdata](../mappings/GEN_AC_P_GL_024_UndoCreate_Lockdata.md) - จาก `-` → `Lockdata`
- [GEN_AC_P_GL_Create_Gltx](../mappings/GEN_AC_P_GL_Create_Gltx.md) - จาก `-` → `Gltx`
- [GEN_AC_P_GL_Create_Gltx_From_Invoice](../mappings/GEN_AC_P_GL_Create_Gltx_From_Invoice.md) - จาก `-` → `Gltx`
- [GEN_AC_P_GL_Create_Gltx_From_Pv](../mappings/GEN_AC_P_GL_Create_Gltx_From_Pv.md) - จาก `-` → `Gltx`
- [GEN_AC_P_GL_Create_Gltx_From_Rv](../mappings/GEN_AC_P_GL_Create_Gltx_From_Rv.md) - จาก `-` → `Gltx`
- [GEN_AC_P_GL_Create_Gltx_From_Sinv](../mappings/GEN_AC_P_GL_Create_Gltx_From_Sinv.md) - จาก `-` → `Gltx`
- [GEN_AC_P_GL_Create_Gltx_Undo](../mappings/GEN_AC_P_GL_Create_Gltx_Undo.md) - จาก `-` → `Gltx`
- [GEN_AC_P_GL_Update_Gltx_AfterCreate](../mappings/GEN_AC_P_GL_Update_Gltx_AfterCreate.md) - จาก `-` → `Gltx`
- [GEN_AC_P_ITX_01_SUMVALUE](../mappings/GEN_AC_P_ITX_01_SUMVALUE.md) - จาก `-` → `Inputtax`
- [GEN_AC_P_OTX_01_SUMVALUE](../mappings/GEN_AC_P_OTX_01_SUMVALUE.md) - จาก `-` → `Outputtax`
- [GEN_AC_P_OTX_02_SUMVALUE  ](../mappings/GEN_AC_P_OTX_02_SUMVALUE  .md) - จาก `-` → `Outputtax`
- [GEN_AC_P_Vat_Create_TaxInvoice_Purchase](../mappings/GEN_AC_P_Vat_Create_TaxInvoice_Purchase.md) - จาก `-` → `Taxinvoice`
- [GEN_AC_P_Vat_Create_TaxInvoice_Sales](../mappings/GEN_AC_P_Vat_Create_TaxInvoice_Sales.md) - จาก `-` → `Taxinvoice`
- [GEN_AC_P_Vat_Initial_InputTax_From_PurchaseInvoice](../mappings/GEN_AC_P_Vat_Initial_InputTax_From_PurchaseInvoice.md) - จาก `-` → `Inputtax`
- [GEN_AC_P_Vat_Initial_OutputTax_From_SalesInvoice](../mappings/GEN_AC_P_Vat_Initial_OutputTax_From_SalesInvoice.md) - จาก `-` → `Outputtax`
- [GEN_AC_P_Vat_Update_TaxInvoice_From_InputTax](../mappings/GEN_AC_P_Vat_Update_TaxInvoice_From_InputTax.md) - จาก `-` → `Taxinvoice`
- [GEN_AC_P_Vat_Update_TaxInvoice_From_InputTax_Undo](../mappings/GEN_AC_P_Vat_Update_TaxInvoice_From_InputTax_Undo.md) - จาก `-` → `Taxinvoice`
- [GEN_AC_P_WF_01_SUMVALUE](../mappings/GEN_AC_P_WF_01_SUMVALUE.md) - จาก `-` → `Witholdingtaxform`
- [GEN_AD_INITIAL_ACTIVITYCONFIG](../mappings/GEN_AD_INITIAL_ACTIVITYCONFIG.md) - จาก `-` → `Activityconfig`
- [GEN_AD_INITIAL_ACTIVITYGROUP](../mappings/GEN_AD_INITIAL_ACTIVITYGROUP.md) - จาก `-` → `Activitygroup`
- [GEN_AD_INITIAL_ACTIVITYSTATUS](../mappings/GEN_AD_INITIAL_ACTIVITYSTATUS.md) - จาก `-` → `Activitystatus`
- [GEN_AD_INITIAL_APSUBLEDGER](../mappings/GEN_AD_INITIAL_APSUBLEDGER.md) - จาก `-` → `Apsubledger`
- [GEN_AD_INITIAL_ARSUBLEDGER](../mappings/GEN_AD_INITIAL_ARSUBLEDGER.md) - จาก `-` → `Arsubledger`
- [GEN_AD_INITIAL_AUTODEALERCONFIG](../mappings/GEN_AD_INITIAL_AUTODEALERCONFIG.md) - จาก `-` → `Autodealerconfig`
- [GEN_AD_INITIAL_BUSINESSTYPE](../mappings/GEN_AD_INITIAL_BUSINESSTYPE.md) - จาก `-` → `Businesstype`
- [GEN_AD_INITIAL_CAMPAIGNSOCIAL](../mappings/GEN_AD_INITIAL_CAMPAIGNSOCIAL.md) - จาก `-` → `Campaignsocial`
- [GEN_AD_INITIAL_COMMUNICATIONTYPE](../mappings/GEN_AD_INITIAL_COMMUNICATIONTYPE.md) - จาก `-` → `Communicationtype`
- [GEN_AD_INITIAL_CONTACTACTIVITY](../mappings/GEN_AD_INITIAL_CONTACTACTIVITY.md) - จาก `-` → `Contactactivity`
- [GEN_AD_INITIAL_FISCALYEARS](../mappings/GEN_AD_INITIAL_FISCALYEARS.md) - จาก `-` → `Fiscalyears`
- [GEN_AD_INITIAL_GLACCOUNT](../mappings/GEN_AD_INITIAL_GLACCOUNT.md) - จาก `-` → `Glaccount`
- [GEN_AD_INITIAL_GLACCOUNTGROUP](../mappings/GEN_AD_INITIAL_GLACCOUNTGROUP.md) - จาก `-` → `Glaccountgroup`
- [GEN_AD_INITIAL_GLACCOUNTTYPE](../mappings/GEN_AD_INITIAL_GLACCOUNTTYPE.md) - จาก `-` → `Glaccounttype`
- [GEN_AD_INITIAL_GLPROFITCENTER](../mappings/GEN_AD_INITIAL_GLPROFITCENTER.md) - จาก `-` → `Glprofitcenter`
- [GEN_AD_INITIAL_GLTXTEMPLATE](../mappings/GEN_AD_INITIAL_GLTXTEMPLATE.md) - จาก `-` → `Gltxtemplate`
- [GEN_AD_INITIAL_INSURANCENOTIFICATIONTYPE](../mappings/GEN_AD_INITIAL_INSURANCENOTIFICATIONTYPE.md) - จาก `-` → `Insurancenotificationtype`
- [GEN_AD_INITIAL_INSURANCETYPE](../mappings/GEN_AD_INITIAL_INSURANCETYPE.md) - จาก `-` → `Insurancetype`
- [GEN_AD_INITIAL_LEAD](../mappings/GEN_AD_INITIAL_LEAD.md) - จาก `-` → `Lead`
- [GEN_AD_INITIAL_LOANTYPE](../mappings/GEN_AD_INITIAL_LOANTYPE.md) - จาก `-` → `Loantype`
- [GEN_AD_INITIAL_MARKETINGCHANEL](../mappings/GEN_AD_INITIAL_MARKETINGCHANEL.md) - จาก `-` → `Marketingchanel`
- [GEN_AD_INITIAL_MARKETINGGROUP](../mappings/GEN_AD_INITIAL_MARKETINGGROUP.md) - จาก `-` → `Marketinggroup`
- [GEN_AD_INITIAL_OCCUPATION](../mappings/GEN_AD_INITIAL_OCCUPATION.md) - จาก `-` → `Occupation`
- [GEN_AD_INITIAL_PROVICE](../mappings/GEN_AD_INITIAL_PROVICE.md) - จาก `-` → `Province`
- [GEN_AD_INITIAL_SCHEDULE](../mappings/GEN_AD_INITIAL_SCHEDULE.md) - จาก `-` → `Schedule`
- [GEN_AS_INITIAL_ASSETS](../mappings/GEN_AS_INITIAL_ASSETS.md) - จาก `-` → `Assets`
- [GEN_AS_INITIAL_ASSETSCLASS](../mappings/GEN_AS_INITIAL_ASSETSCLASS.md) - จาก `-` → `Assetsgroup`
- [GEN_AS_INITIAL_ASSETSGROUP](../mappings/GEN_AS_INITIAL_ASSETSGROUP.md) - จาก `-` → `Assetsgroup`
- [GEN_AS_INITIAL_DEPRECIATIONKEY](../mappings/GEN_AS_INITIAL_DEPRECIATIONKEY.md) - จาก `-` → `Depreciationkey`
- [GEN_AS_INITIAL_DEPRECIATIONMETHOD](../mappings/GEN_AS_INITIAL_DEPRECIATIONMETHOD.md) - จาก `-` → `Depreciationmethod`
- [GEN_AS_INITIAL_DEPRECIATIONRUN](../mappings/GEN_AS_INITIAL_DEPRECIATIONRUN.md) - จาก `-` → `Depreciationrun`
- [GEN_AS_INITIAL_GRASSETS](../mappings/GEN_AS_INITIAL_GRASSETS.md) - จาก `-` → `Grassets`
- [GEN_AS_INITIAL_MATGROUPASASSETS](../mappings/GEN_AS_INITIAL_MATGROUPASASSETS.md) - จาก `-` → `Matgroupasasset`
- [GEN_CO_FTP_002_POST_DR](../mappings/GEN_CO_FTP_002_POST_DR.md) - จาก `-` → `Budgetupdate`
- [GEN_CO_FTP_002_POST_DR_AP](../mappings/GEN_CO_FTP_002_POST_DR_AP.md) - จาก `-` → `Budgetupdate`
- [GEN_CO_FTP_002_POST_DR_AP_notRef](../mappings/GEN_CO_FTP_002_POST_DR_AP_notRef.md) - จาก `-` → `Budgetupdate`
- [GEN_CO_FTP_002_POST_DR_PR](../mappings/GEN_CO_FTP_002_POST_DR_PR.md) - จาก `-` → `Budgetupdate`
- [GEN_CO_FTP_003_POST_CR](../mappings/GEN_CO_FTP_003_POST_CR.md) - จาก `-` → `Budgetupdate`
- [GEN_CO_FTP_004_LOAD_BGU](../mappings/GEN_CO_FTP_004_LOAD_BGU.md) - จาก `-` → `Budgetupdate`
- [GEN_CO_FTP_004_REVERT_REF](../mappings/GEN_CO_FTP_004_REVERT_REF.md) - จาก `-` → `Budgetupdate`
- [GEN_CO_FTP_004_UNREVERT_REF](../mappings/GEN_CO_FTP_004_UNREVERT_REF.md) - จาก `-` → `Budgetupdate`
- [GEN_CO_FTP_005_POST_CN](../mappings/GEN_CO_FTP_005_POST_CN.md) - จาก `-` → `Budgetupdate`
- [GEN_CO_FTP_005_POST_DN](../mappings/GEN_CO_FTP_005_POST_DN.md) - จาก `-` → `Budgetupdate`
- [GEN_CO_INITIAL_BANKSTATEMENT](../mappings/GEN_CO_INITIAL_BANKSTATEMENT.md) - จาก `-` → `Bankstatement`
- [GEN_CO_INITIAL_BUDGETMASTER](../mappings/GEN_CO_INITIAL_BUDGETMASTER.md) - จาก `-` → `Budgetmaster`
- [GEN_CO_INITIAL_BUSINESSUNIT](../mappings/GEN_CO_INITIAL_BUSINESSUNIT.md) - จาก `-` → `Businessunit`
- [GEN_CO_INITIAL_BUSINESSUNITGROUP](../mappings/GEN_CO_INITIAL_BUSINESSUNITGROUP.md) - จาก `-` → `Businessunitgroup`
- [GEN_CO_INITIAL_CENTERPLAN](../mappings/GEN_CO_INITIAL_CENTERPLAN.md) - จาก `-` → `Centerplan`
- [GEN_CO_INITIAL_COSTALLOCATION](../mappings/GEN_CO_INITIAL_COSTALLOCATION.md) - จาก `-` → `Costallocation`
- [GEN_CO_INITIAL_COSTCENTER](../mappings/GEN_CO_INITIAL_COSTCENTER.md) - จาก `-` → `Costcenter`
- [GEN_CO_INITIAL_COSTCENTERALLOCATION](../mappings/GEN_CO_INITIAL_COSTCENTERALLOCATION.md) - จาก `-` → `Costcenterallocation`
- [GEN_CO_INITIAL_COSTCENTERHIERARCHY](../mappings/GEN_CO_INITIAL_COSTCENTERHIERARCHY.md) - จาก `-` → `Costcenterhierarchy`
- [GEN_CO_INITIAL_COSTCENTERKEY](../mappings/GEN_CO_INITIAL_COSTCENTERKEY.md) - จาก `-` → `Costcenterkey`
- [GEN_CO_INITIAL_COSTCENTERVIEW](../mappings/GEN_CO_INITIAL_COSTCENTERVIEW.md) - จาก `-` → `Costcenterview`
- [GEN_CO_INITIAL_GLCOSTCENTER](../mappings/GEN_CO_INITIAL_GLCOSTCENTER.md) - จาก `-` → `Glcostcenter`
- [GEN_CO_INITIAL_GLPROCESSFORMAT](../mappings/GEN_CO_INITIAL_GLPROCESSFORMAT.md) - จาก `-` → `Glprocessformat`
- [GEN_CO_INITIAL_GLTXCOSTCENTER](../mappings/GEN_CO_INITIAL_GLTXCOSTCENTER.md) - จาก `-` → `Gltxcostcenter`
- [GEN_CO_INITIAL_GLTXPROFITCENTER](../mappings/GEN_CO_INITIAL_GLTXPROFITCENTER.md) - จาก `-` → `Gltxprofitcenter`
- [GEN_CO_INITIAL_INTERNALORDER](../mappings/GEN_CO_INITIAL_INTERNALORDER.md) - จาก `-` → `Internalorder`
- [GEN_CO_INITIAL_KPITARGET](../mappings/GEN_CO_INITIAL_KPITARGET.md) - จาก `-` → `Kpitarget`
- [GEN_CO_INITIAL_PROFITCENTER](../mappings/GEN_CO_INITIAL_PROFITCENTER.md) - จาก `-` → `Profitcenter`
- [GEN_CO_INITIAL_PROFITCENTERHIERARCHY](../mappings/GEN_CO_INITIAL_PROFITCENTERHIERARCHY.md) - จาก `-` → `Profitcenterhierarchy`
- [GEN_CO_INITIAL_PROFITCENTERKEY](../mappings/GEN_CO_INITIAL_PROFITCENTERKEY.md) - จาก `-` → `Profitcenterkey`
- [GEN_CO_INITIAL_PROSPECTINFO](../mappings/GEN_CO_INITIAL_PROSPECTINFO.md) - จาก `-` → `Prospectinfo`
- [GEN_CO_INITIAL_QP](../mappings/GEN_CO_INITIAL_QP.md) - จาก `-` → `Qp`
- [GEN_CO_INITIAL_QR](../mappings/GEN_CO_INITIAL_QR.md) - จาก `-` → `Qr`
- [GEN_CR_INITIAL_ABOUTUS](../mappings/GEN_CR_INITIAL_ABOUTUS.md) - จาก `-` → `Aboutus`
- [GEN_CR_INITIAL_ACTIVITYINAPP](../mappings/GEN_CR_INITIAL_ACTIVITYINAPP.md) - จาก `-` → `Activityinapp`
- [GEN_CR_INITIAL_ACTIVITYSTEP](../mappings/GEN_CR_INITIAL_ACTIVITYSTEP.md) - จาก `-` → `Activitystep`
- [GEN_CR_INITIAL_ASSOCIATEFEEDPRICE](../mappings/GEN_CR_INITIAL_ASSOCIATEFEEDPRICE.md) - จาก `-` → `Associatefeedprice`
- [GEN_CR_INITIAL_ATTACHFILETYPE](../mappings/GEN_CR_INITIAL_ATTACHFILETYPE.md) - จาก `-` → `Attachfiletype`
- [GEN_CR_INITIAL_BANNER](../mappings/GEN_CR_INITIAL_BANNER.md) - จาก `-` → `Banner`
- [GEN_CR_INITIAL_BANNERCONFIG](../mappings/GEN_CR_INITIAL_BANNERCONFIG.md) - จาก `-` → `Bannerconfig`
- [GEN_CR_INITIAL_BRANCH](../mappings/GEN_CR_INITIAL_BRANCH.md) - จาก `-` → `Branch`
- [GEN_CR_INITIAL_BUSINESSDOCUMENTATTRIBUTE](../mappings/GEN_CR_INITIAL_BUSINESSDOCUMENTATTRIBUTE.md) - จาก `-` → `Businessdocumentattribute`
- [GEN_CR_INITIAL_BUSINESSPARTERTYPE](../mappings/GEN_CR_INITIAL_BUSINESSPARTERTYPE.md) - จาก `-` → `Businesspartnertype`
- [GEN_CR_INITIAL_BUSINESSPARTNER](../mappings/GEN_CR_INITIAL_BUSINESSPARTNER.md) - จาก `-` → `Businesspartner`
- [GEN_CR_INITIAL_BUSINESSPARTVIEW](../mappings/GEN_CR_INITIAL_BUSINESSPARTVIEW.md) - จาก `-` → `Businesspartnerview`
- [GEN_CR_INITIAL_BUSINESSPLACE](../mappings/GEN_CR_INITIAL_BUSINESSPLACE.md) - จาก `-` → `Businessplace`
- [GEN_CR_INITIAL_CHARACTERISTICCLASS](../mappings/GEN_CR_INITIAL_CHARACTERISTICCLASS.md) - จาก `-` → `Characteristicclass`
- [GEN_CR_INITIAL_CHARATERISTIC](../mappings/GEN_CR_INITIAL_CHARATERISTIC.md) - จาก `-` → `Characteristic`
- [GEN_CR_INITIAL_COLLETIONCATEGORY](../mappings/GEN_CR_INITIAL_COLLETIONCATEGORY.md) - จาก `-` → `Colletioncategory`
- [GEN_CR_INITIAL_CONDITIONDATA](../mappings/GEN_CR_INITIAL_CONDITIONDATA.md) - จาก `-` → `Conditiondata`
- [GEN_CR_INITIAL_CONDITIONGROUP](../mappings/GEN_CR_INITIAL_CONDITIONGROUP.md) - จาก `-` → `Conditiongroup`
- [GEN_CR_INITIAL_CONDITIONTYPE](../mappings/GEN_CR_INITIAL_CONDITIONTYPE.md) - จาก `-` → `Conditiontype`
- [GEN_CR_INITIAL_CONFIGFEEDPRICE](../mappings/GEN_CR_INITIAL_CONFIGFEEDPRICE.md) - จาก `-` → `Configfeedprice`
- [GEN_CR_INITIAL_CONTACTADDRESSBOOK](../mappings/GEN_CR_INITIAL_CONTACTADDRESSBOOK.md) - จาก `-` → `Contactaddressbook`
- [GEN_CR_INITIAL_CONTACTADDRESSBOOKTYPE](../mappings/GEN_CR_INITIAL_CONTACTADDRESSBOOKTYPE.md) - จาก `-` → `Contactaddressbooktype`
- [GEN_CR_INITIAL_CONTACTUS](../mappings/GEN_CR_INITIAL_CONTACTUS.md) - จาก `-` → `Contactus`
- [GEN_CR_INITIAL_COUNTRY](../mappings/GEN_CR_INITIAL_COUNTRY.md) - จาก `-` → `Country`
- [GEN_CR_INITIAL_COUPONTYPE](../mappings/GEN_CR_INITIAL_COUPONTYPE.md) - จาก `-` → `Coupontype`
- [GEN_CR_INITIAL_CURRENCY](../mappings/GEN_CR_INITIAL_CURRENCY.md) - จาก `-` → `Currency`
- [GEN_CR_INITIAL_DATAMIGRATION](../mappings/GEN_CR_INITIAL_DATAMIGRATION.md) - จาก `-` → `Datamigration`
- [GEN_CR_INITIAL_DATAVIEWTYPE](../mappings/GEN_CR_INITIAL_DATAVIEWTYPE.md) - จาก `-` → `Dataviewtype`
- [GEN_CR_INITIAL_DELIVERYPLACE](../mappings/GEN_CR_INITIAL_DELIVERYPLACE.md) - จาก `-` → `Deliveryplace`
- [GEN_CR_INITIAL_DEPARTMENT](../mappings/GEN_CR_INITIAL_DEPARTMENT.md) - จาก `-` → `Department`
- [GEN_CR_INITIAL_DISTRICT](../mappings/GEN_CR_INITIAL_DISTRICT.md) - จาก `-` → `District`
- [GEN_CR_INITIAL_DOCUMENTCATEGORY](../mappings/GEN_CR_INITIAL_DOCUMENTCATEGORY.md) - จาก `-` → `Documentcategory`
- [GEN_CR_INITIAL_EMPLOYEE](../mappings/GEN_CR_INITIAL_EMPLOYEE.md) - จาก `-` → `Employee`
- [GEN_CR_INITIAL_EXCHANGERATE](../mappings/GEN_CR_INITIAL_EXCHANGERATE.md) - จาก `-` → `Exchangerate`
- [GEN_CR_INITIAL_FAQ](../mappings/GEN_CR_INITIAL_FAQ.md) - จาก `-` → `Faq`
- [GEN_CR_INITIAL_GEOGRAPHY](../mappings/GEN_CR_INITIAL_GEOGRAPHY.md) - จาก `-` → `Geography`
- [GEN_CR_INITIAL_GGWPRODUCT](../mappings/GEN_CR_INITIAL_GGWPRODUCT.md) - จาก `-` → `Ggwproduct`
- [GEN_CR_INITIAL_ITEMCATEGORY](../mappings/GEN_CR_INITIAL_ITEMCATEGORY.md) - จาก `-` → `Itemcategory`
- [GEN_CR_INITIAL_ITEMCATEGORYCONFIG](../mappings/GEN_CR_INITIAL_ITEMCATEGORYCONFIG.md) - จาก `-` → `Itemcategoryconfig`
- [GEN_CR_INITIAL_LOCKDATA](../mappings/GEN_CR_INITIAL_LOCKDATA.md) - จาก `-` → `Lockdata`
- [GEN_CR_INITIAL_MAINCUSTOMERKEY](../mappings/GEN_CR_INITIAL_MAINCUSTOMERKEY.md) - จาก `-` → `Maincustomerkey`
- [GEN_CR_INITIAL_MARKUPFEEDPRICE](../mappings/GEN_CR_INITIAL_MARKUPFEEDPRICE.md) - จาก `-` → `Markupfeedprice`
- [GEN_CR_INITIAL_MASTER](../mappings/GEN_CR_INITIAL_MASTER.md) - จาก `-` → `Conditiongroup`
- [GEN_CR_INITIAL_MASTERCONFIGLIMITADJUST](../mappings/GEN_CR_INITIAL_MASTERCONFIGLIMITADJUST.md) - จาก `-` → `Masterconfiglimitadjust`
- [GEN_CR_INITIAL_MATERIAL](../mappings/GEN_CR_INITIAL_MATERIAL.md) - จาก `-` → `Material`
- [GEN_CR_INITIAL_MATERIALCATEGORY](../mappings/GEN_CR_INITIAL_MATERIALCATEGORY.md) - จาก `-` → `Materialcategory`
- [GEN_CR_INITIAL_MATERIALGROUP](../mappings/GEN_CR_INITIAL_MATERIALGROUP.md) - จาก `-` → `Materialgroup`
- [GEN_CR_INITIAL_MATERIALMOVINGTYPE](../mappings/GEN_CR_INITIAL_MATERIALMOVINGTYPE.md) - จาก `-` → `Materialmovingtype`
- [GEN_CR_INITIAL_MATERIALSUBGROUPCONDITION](../mappings/GEN_CR_INITIAL_MATERIALSUBGROUPCONDITION.md) - จาก `-` → `Materialsubgroupcondition`
- [GEN_CR_INITIAL_MATERIALTYPE](../mappings/GEN_CR_INITIAL_MATERIALTYPE.md) - จาก `-` → `Materialtype`
- [GEN_CR_INITIAL_MATERIALVIEW](../mappings/GEN_CR_INITIAL_MATERIALVIEW.md) - จาก `-` → `Materialview`
- [GEN_CR_INITIAL_MOVEMENTTYPE](../mappings/GEN_CR_INITIAL_MOVEMENTTYPE.md) - จาก `-` → `Movementtype`
- [GEN_CR_INITIAL_MOVEMENTTYPEEMPLOYEE](../mappings/GEN_CR_INITIAL_MOVEMENTTYPEEMPLOYEE.md) - จาก `-` → `Movementtypeemployee`
- [GEN_CR_INITIAL_MOVEMENTTYPERULE](../mappings/GEN_CR_INITIAL_MOVEMENTTYPERULE.md) - จาก `-` → `Movementtyperule`
- [GEN_CR_INITIAL_OUTLET](../mappings/GEN_CR_INITIAL_OUTLET.md) - จาก `-` → `Outlet`
- [GEN_CR_INITIAL_PAYMENTMETHOD](../mappings/GEN_CR_INITIAL_PAYMENTMETHOD.md) - จาก `-` → `Paymentmethod`
- [GEN_CR_INITIAL_PDPAAGREEMENT](../mappings/GEN_CR_INITIAL_PDPAAGREEMENT.md) - จาก `-` → `Pdpaagreement`
- [GEN_CR_INITIAL_POSTERMINAL](../mappings/GEN_CR_INITIAL_POSTERMINAL.md) - จาก `-` → `Posterminal`
- [GEN_CR_INITIAL_PRICINGPROCEDURE](../mappings/GEN_CR_INITIAL_PRICINGPROCEDURE.md) - จาก `-` → `Pricingprocedure`
- [GEN_CR_INITIAL_PRODUCTCATEGORY](../mappings/GEN_CR_INITIAL_PRODUCTCATEGORY.md) - จาก `-` → `Productcategory`
- [GEN_CR_INITIAL_PROFITCENTERVIEW](../mappings/GEN_CR_INITIAL_PROFITCENTERVIEW.md) - จาก `-` → `Profitcenterview`
- [GEN_CR_INITIAL_PROPERTY](../mappings/GEN_CR_INITIAL_PROPERTY.md) - จาก `-` → `Property`
- [GEN_CR_INITIAL_PROPERTYGROUP](../mappings/GEN_CR_INITIAL_PROPERTYGROUP.md) - จาก `-` → `Propertygroup`
- [GEN_CR_INITIAL_PROSPECT](../mappings/GEN_CR_INITIAL_PROSPECT.md) - จาก `-` → `Prospect`
- [GEN_CR_INITIAL_REGISTERAGREEMENT](../mappings/GEN_CR_INITIAL_REGISTERAGREEMENT.md) - จาก `-` → `Registeragreement`
- [GEN_CR_INITIAL_REGISTERCUSTOMER](../mappings/GEN_CR_INITIAL_REGISTERCUSTOMER.md) - จาก `-` → `Registercustomer`
- [GEN_CR_INITIAL_SERIALMASTER](../mappings/GEN_CR_INITIAL_SERIALMASTER.md) - จาก `-` → `Serialmaster`
- [GEN_CR_INITIAL_SERIALPROFILE](../mappings/GEN_CR_INITIAL_SERIALPROFILE.md) - จาก `-` → `Serialprofile`
- [GEN_CR_INITIAL_SPAREPARTGROUP](../mappings/GEN_CR_INITIAL_SPAREPARTGROUP.md) - จาก `-` → `Sparepartgroup`
- [GEN_CR_INITIAL_SPECIALCONDITION](../mappings/GEN_CR_INITIAL_SPECIALCONDITION.md) - จาก `-` → `Specialcondition`
- [GEN_CR_INITIAL_STORAGELOCATION](../mappings/GEN_CR_INITIAL_STORAGELOCATION.md) - จาก `-` → `Storagelocation`
- [GEN_CR_INITIAL_SUBDISTRICT](../mappings/GEN_CR_INITIAL_SUBDISTRICT.md) - จาก `-` → `Subdistrict`
- [GEN_CR_INITIAL_SUPPORTINGINFO](../mappings/GEN_CR_INITIAL_SUPPORTINGINFO.md) - จาก `-` → `Supportinginfo`
- [GEN_CR_INITIAL_SUPPORTINGINFOTYPE](../mappings/GEN_CR_INITIAL_SUPPORTINGINFOTYPE.md) - จาก `-` → `Supportinginfotype`
- [GEN_CR_INITIAL_SYSTEMPARAMETER](../mappings/GEN_CR_INITIAL_SYSTEMPARAMETER.md) - จาก `-` → `Systemparameter`
- [GEN_CR_INITIAL_TOLERANCE](../mappings/GEN_CR_INITIAL_TOLERANCE.md) - จาก `-` → `Tolerance`
- [GEN_CR_INITIAL_TOLERANCEASSIGN](../mappings/GEN_CR_INITIAL_TOLERANCEASSIGN.md) - จาก `-` → `Toleranceassign`
- [GEN_CR_INITIAL_TOLERANCEGROUP](../mappings/GEN_CR_INITIAL_TOLERANCEGROUP.md) - จาก `-` → `Tolerancegroup`
- [GEN_CR_INITIAL_WAGE](../mappings/GEN_CR_INITIAL_WAGE.md) - จาก `-` → `Wage`
- [GEN_CR_INITIAL_WARRANTYTYPE](../mappings/GEN_CR_INITIAL_WARRANTYTYPE.md) - จาก `-` → `Warrantytype`
- [GEN_CR_INITIAL_WORKTYPE](../mappings/GEN_CR_INITIAL_WORKTYPE.md) - จาก `-` → `Worktype`
- [GEN_CREATE_Reminder_From_ReminderItem](../mappings/GEN_CREATE_Reminder_From_ReminderItem.md) - จาก `-` → `Reminder`
- [GEN_FI_AP_AfterCreate_AP2](../mappings/GEN_FI_AP_AfterCreate_AP2.md) - จาก `-` → `Ap`
- [GEN_FI_AP_AfterEdit](../mappings/GEN_FI_AP_AfterEdit.md) - จาก `-` → `Ap`
- [GEN_FI_AP_AfterEdit_AP2](../mappings/GEN_FI_AP_AfterEdit_AP2.md) - จาก `-` → `Ap`
- [GEN_FI_AP_Initial_ReferenceItem](../mappings/GEN_FI_AP_Initial_ReferenceItem.md) - จาก `-` → `Ap`
- [GEN_FI_AR3_UPDATE_AR1](../mappings/GEN_FI_AR3_UPDATE_AR1.md) - จาก `-` → `Ar`
- [GEN_FI_AR3_UPDATE_AR1_UNDO](../mappings/GEN_FI_AR3_UPDATE_AR1_UNDO.md) - จาก `-` → `Ar`
- [GEN_FI_AR_AfterEdit_notGroup](../mappings/GEN_FI_AR_AfterEdit_notGroup.md) - จาก `-` → `Ar`
- [GEN_FI_AR_Initial_ReferenceItem](../mappings/GEN_FI_AR_Initial_ReferenceItem.md) - จาก `-` → `Ar`
- [GEN_FI_AR_Update_AfterCreate](../mappings/GEN_FI_AR_Update_AfterCreate.md) - จาก `-` → `Ar`
- [GEN_FI_CREATE_AR_BY_STX](../mappings/GEN_FI_CREATE_AR_BY_STX.md) - จาก `-` → `Ar`
- [GEN_FI_Create_ITX_BY_PTX_add](../mappings/GEN_FI_Create_ITX_BY_PTX_add.md) - จาก `-` → `Inputtax`
- [GEN_FI_Create_ITX_BY_PTX_add_SUMheader](../mappings/GEN_FI_Create_ITX_BY_PTX_add_SUMheader.md) - จาก `-` → `Inputtax`
- [GEN_FI_Create_ITX_BY_PTX_delete](../mappings/GEN_FI_Create_ITX_BY_PTX_delete.md) - จาก `-` → `Inputtax`
- [GEN_FI_Create_OTX_BY_STX_add](../mappings/GEN_FI_Create_OTX_BY_STX_add.md) - จาก `-` → `Outputtax`
- [GEN_FI_Create_OTX_BY_STX_add_SUMheader](../mappings/GEN_FI_Create_OTX_BY_STX_add_SUMheader.md) - จาก `-` → `Outputtax`
- [GEN_FI_Create_OTX_BY_STX_delete](../mappings/GEN_FI_Create_OTX_BY_STX_delete.md) - จาก `-` → `Outputtax`
- [GEN_FI_delete_RefTaxItem_IB5toAP5](../mappings/GEN_FI_delete_RefTaxItem_IB5toAP5.md) - จาก `-` → `Ap`
- [GEN_FI_delete_RefTaxItem_OB5toAR5](../mappings/GEN_FI_delete_RefTaxItem_OB5toAR5.md) - จาก `-` → `Ar`
- [GEN_FI_INITIAL_AP_InvoiceItem](../mappings/GEN_FI_INITIAL_AP_InvoiceItem.md) - จาก `-` → `Ap`
- [GEN_FI_INITIAL_APMEDIUM](../mappings/GEN_FI_INITIAL_APMEDIUM.md) - จาก `-` → `Apmedium`
- [GEN_FI_INITIAL_APSUBLEDGERUPDATE](../mappings/GEN_FI_INITIAL_APSUBLEDGERUPDATE.md) - จาก `-` → `Apsubledgerupdate`
- [GEN_FI_INITIAL_ARMEDIUM](../mappings/GEN_FI_INITIAL_ARMEDIUM.md) - จาก `-` → `Armedium`
- [GEN_FI_INITIAL_ARSUBLEDGERUPDATE](../mappings/GEN_FI_INITIAL_ARSUBLEDGERUPDATE.md) - จาก `-` → `Apsubledgerupdate`
- [GEN_FI_INITIAL_BANK](../mappings/GEN_FI_INITIAL_BANK.md) - จาก `-` → `Bank`
- [GEN_FI_INITIAL_BANKBOOK](../mappings/GEN_FI_INITIAL_BANKBOOK.md) - จาก `-` → `Bankbook`
- [GEN_FI_INITIAL_CHEQUEBOOK](../mappings/GEN_FI_INITIAL_CHEQUEBOOK.md) - จาก `-` → `Chequebook`
- [GEN_FI_INITIAL_CLEARING](../mappings/GEN_FI_INITIAL_CLEARING.md) - จาก `-` → `Clearing`
- [GEN_FI_INITIAL_CLR](../mappings/GEN_FI_INITIAL_CLR.md) - จาก `-` → `Clr`
- [GEN_FI_INITIAL_CREDITCARD](../mappings/GEN_FI_INITIAL_CREDITCARD.md) - จาก `-` → `Creditcard`
- [GEN_FI_INITIAL_CREDITCARDTYPE](../mappings/GEN_FI_INITIAL_CREDITCARDTYPE.md) - จาก `-` → `Creditcardtype`
- [GEN_FI_INITIAL_ENTITYGROUP](../mappings/GEN_FI_INITIAL_ENTITYGROUP.md) - จาก `-` → `Entitygroup`
- [GEN_FI_INITIAL_LOANCONTRACT](../mappings/GEN_FI_INITIAL_LOANCONTRACT.md) - จาก `-` → `Loancontract`
- [GEN_FI_INITIAL_PMR](../mappings/GEN_FI_INITIAL_PMR.md) - จาก `-` → `Pmr`
- [GEN_FI_INITIAL_PTX](../mappings/GEN_FI_INITIAL_PTX.md) - จาก `-` → `Purchasetaxinvoice`
- [GEN_FI_INITIAL_PV_InvoiceItem](../mappings/GEN_FI_INITIAL_PV_InvoiceItem.md) - จาก `-` → `Pv`
- [GEN_FI_INITIAL_PV_PaymentItem](../mappings/GEN_FI_INITIAL_PV_PaymentItem.md) - จาก `-` → `Pv`
- [GEN_FI_INITIAL_QT](../mappings/GEN_FI_INITIAL_QT.md) - จาก `Quotation` → `Purchasetaxinvoice`
- [GEN_FI_INITIAL_RECEIVEMETHOD](../mappings/GEN_FI_INITIAL_RECEIVEMETHOD.md) - จาก `-` → `Receivemethod`
- [GEN_FI_Initial_ReftaxinvoiceItem](../mappings/GEN_FI_Initial_ReftaxinvoiceItem.md) - จาก `-` → `Rv`
- [GEN_FI_INITIAL_RV](../mappings/GEN_FI_INITIAL_RV.md) - จาก `-` → `Rv`
- [GEN_FI_INITIAL_RV_PaymentItem](../mappings/GEN_FI_INITIAL_RV_PaymentItem.md) - จาก `-` → `Rv`
- [GEN_FI_INITIAL_SETTLEMENT](../mappings/GEN_FI_INITIAL_SETTLEMENT.md) - จาก `-` → `Settlement`
- [GEN_FI_INITIAL_STX](../mappings/GEN_FI_INITIAL_STX.md) - จาก `Salestaxinvoice` → `Salestaxinvoice`
- [GEN_FI_INITIAL_TAXFORM](../mappings/GEN_FI_INITIAL_TAXFORM.md) - จาก `-` → `Taxform`
- [GEN_FI_INITIAL_TAXTYPE](../mappings/GEN_FI_INITIAL_TAXTYPE.md) - จาก `-` → `Taxtype`
- [GEN_FI_INITIAL_UNITCONVERT](../mappings/GEN_FI_INITIAL_UNITCONVERT.md) - จาก `-` → `Unitconvert`
- [GEN_FI_INITIAL_UNITOFMEASURE](../mappings/GEN_FI_INITIAL_UNITOFMEASURE.md) - จาก `-` → `Unitofmeasure`
- [GEN_FI_Initial_VatBusinesspartner_STX](../mappings/GEN_FI_Initial_VatBusinesspartner_STX.md) - จาก `-` → `Salestaxinvoice`
- [GEN_FI_INITIAL_WITHOLDINGTAX](../mappings/GEN_FI_INITIAL_WITHOLDINGTAX.md) - จาก `-` → `Witholdingtax`
- [GEN_FI_INITIAL_WITHOLDINGTAXFORM](../mappings/GEN_FI_INITIAL_WITHOLDINGTAXFORM.md) - จาก `-` → `Witholdingtaxformat`
- [GEN_FI_M_MTR_UPDATE_RECEIVEITEM](../mappings/GEN_FI_M_MTR_UPDATE_RECEIVEITEM.md) - จาก `-` → `Transferpayment`
- [GEN_FI_M_QP_Update_MTR_PaymentItem_Status_undo](../mappings/GEN_FI_M_QP_Update_MTR_PaymentItem_Status_undo.md) - จาก `-` → `Transferpayment`
- [GEN_FI_P_Ar_Update_AfterCreate](../mappings/GEN_FI_P_Ar_Update_AfterCreate.md) - จาก `-` → `Ar`
- [GEN_FI_P_CHQ_001_Update_Bankbook_Chequeno](../mappings/GEN_FI_P_CHQ_001_Update_Bankbook_Chequeno.md) - จาก `-` → `Bankbook`
- [GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv](../mappings/GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv.md) - จาก `-` → `Chequebook`
- [GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Undo](../mappings/GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Undo.md) - จาก `-` → `Chequebook`
- [GEN_FI_P_Invoice_001_UpdateAfterCreate](../mappings/GEN_FI_P_Invoice_001_UpdateAfterCreate.md) - จาก `-` → `Invoice`
- [GEN_FI_P_Invoice_001_UpdateAfterExchange](../mappings/GEN_FI_P_Invoice_001_UpdateAfterExchange.md) - จาก `-` → `Invoice`
- [GEN_FI_P_Invoice_002_Update_Inv_Payamount_From_Rv](../mappings/GEN_FI_P_Invoice_002_Update_Inv_Payamount_From_Rv.md) - จาก `-` → `Invoice`
- [GEN_FI_P_Invoice_003_Update_Inv_Payamount_From_Rv_Undo](../mappings/GEN_FI_P_Invoice_003_Update_Inv_Payamount_From_Rv_Undo.md) - จาก `-` → `Invoice`
- [GEN_FI_P_Invoice_Initial_From_SystemParameter](../mappings/GEN_FI_P_Invoice_Initial_From_SystemParameter.md) - จาก `-` → `Invoice`
- [GEN_FI_P_Invoice_Update_Inv_Payamount_From_Rv](../mappings/GEN_FI_P_Invoice_Update_Inv_Payamount_From_Rv.md) - จาก `-` → `Invoice`
- [GEN_FI_P_Invoice_Update_Inv_Payamount_From_Rv_Undo](../mappings/GEN_FI_P_Invoice_Update_Inv_Payamount_From_Rv_Undo.md) - จาก `-` → `Invoice`
- [GEN_FI_P_Invoice_Update_MovementType](../mappings/GEN_FI_P_Invoice_Update_MovementType.md) - จาก `-` → `Invoice`
- [GEN_FI_P_Medium_001_Create_Armedium_By_Rv](../mappings/GEN_FI_P_Medium_001_Create_Armedium_By_Rv.md) - จาก `-` → `Armedium`
- [GEN_FI_P_Medium_002_Update_Armedium_macthno](../mappings/GEN_FI_P_Medium_002_Update_Armedium_macthno.md) - จาก `-` → `Armedium`
- [GEN_FI_P_Medium_003_Create_Apmedium_From_Pv](../mappings/GEN_FI_P_Medium_003_Create_Apmedium_From_Pv.md) - จาก `-` → `Apmedium`
- [GEN_FI_P_Medium_004_Update_Apmedium_macthno](../mappings/GEN_FI_P_Medium_004_Update_Apmedium_macthno.md) - จาก `-` → `Apmedium`
- [GEN_FI_P_Medium_Create_Apmedium_By_ChangeMedium](../mappings/GEN_FI_P_Medium_Create_Apmedium_By_ChangeMedium.md) - จาก `-` → `Apmedium`
- [GEN_FI_P_Medium_Create_Apmedium_By_Pv](../mappings/GEN_FI_P_Medium_Create_Apmedium_By_Pv.md) - จาก `-` → `Apmedium`
- [GEN_FI_P_Medium_Create_Armedium_By_Rv](../mappings/GEN_FI_P_Medium_Create_Armedium_By_Rv.md) - จาก `-` → `Armedium`
- [GEN_FI_P_Medium_Initial_ChangeMedium_From_Apmedium](../mappings/GEN_FI_P_Medium_Initial_ChangeMedium_From_Apmedium.md) - จาก `-` → `Changemedium`
- [GEN_FI_P_Medium_Update_Apmedium_macthno](../mappings/GEN_FI_P_Medium_Update_Apmedium_macthno.md) - จาก `-` → `Apmedium`
- [GEN_FI_P_Medium_Update_Apmedium_matchno](../mappings/GEN_FI_P_Medium_Update_Apmedium_matchno.md) - จาก `-` → `Apmedium`
- [GEN_FI_P_Medium_Update_Pv_Insert_NewMedium](../mappings/GEN_FI_P_Medium_Update_Pv_Insert_NewMedium.md) - จาก `-` → `Pv`
- [GEN_FI_P_Medium_Update_Pv_Remove_OldMedium](../mappings/GEN_FI_P_Medium_Update_Pv_Remove_OldMedium.md) - จาก `-` → `Pv`
- [GEN_FI_P_orderMaterialItem](../mappings/GEN_FI_P_orderMaterialItem.md) - จาก `-` → `Pv`
- [GEN_FI_P_Pv_001_UpdateAfterExchange](../mappings/GEN_FI_P_Pv_001_UpdateAfterExchange.md) - จาก `-` → `Pv`
- [GEN_FI_P_PV_01_INIT_REFTAX_INV](../mappings/GEN_FI_P_PV_01_INIT_REFTAX_INV.md) - จาก `-` → `Pv`
- [GEN_FI_P_Pv_AutoCreate_From_Sinv](../mappings/GEN_FI_P_Pv_AutoCreate_From_Sinv.md) - จาก `-` → `Pv`
- [GEN_FI_P_Pv_Initial_From_Sinv](../mappings/GEN_FI_P_Pv_Initial_From_Sinv.md) - จาก `-` → `Pv`
- [GEN_FI_P_PV_initial_fromAP](../mappings/GEN_FI_P_PV_initial_fromAP.md) - จาก `-` → `Pv`
- [GEN_FI_P_Pv_Update_AfterCreate](../mappings/GEN_FI_P_Pv_Update_AfterCreate.md) - จาก `-` → `Pv`
- [GEN_FI_P_Pv_Update_MovementType](../mappings/GEN_FI_P_Pv_Update_MovementType.md) - จาก `-` → `Pv`
- [GEN_FI_P_Rv_001_UpdateAfterExchange](../mappings/GEN_FI_P_Rv_001_UpdateAfterExchange.md) - จาก `-` → `Rv`
- [GEN_FI_P_Rv_002_Update_CustomerName](../mappings/GEN_FI_P_Rv_002_Update_CustomerName.md) - จาก `-` → `Rv`
- [GEN_FI_P_RV_02_INIT_REFTAX_INV](../mappings/GEN_FI_P_RV_02_INIT_REFTAX_INV.md) - จาก `-` → `Rv`
- [GEN_FI_P_Rv_AutoCreate_From_Invoice](../mappings/GEN_FI_P_Rv_AutoCreate_From_Invoice.md) - จาก `-` → `Rv`
- [GEN_FI_P_Rv_Initial_From_Invoice](../mappings/GEN_FI_P_Rv_Initial_From_Invoice.md) - จาก `-` → `Rv`
- [GEN_FI_P_Rv_Initial_Witholdingtax](../mappings/GEN_FI_P_Rv_Initial_Witholdingtax.md) - จาก `-` → `Rv`
- [GEN_FI_P_Rv_Update_MovementType](../mappings/GEN_FI_P_Rv_Update_MovementType.md) - จาก `-` → `Rv`
- [GEN_FI_P_Set_PTX_from_PV](../mappings/GEN_FI_P_Set_PTX_from_PV.md) - จาก `-` → `Purchasetaxinvoice`
- [GEN_FI_P_Sinv_001_UpdateAfterExchange](../mappings/GEN_FI_P_Sinv_001_UpdateAfterExchange.md) - จาก `-` → `Sinv`
- [GEN_FI_P_Sinv_002_Update_Sinv_Payamount_From_Pv](../mappings/GEN_FI_P_Sinv_002_Update_Sinv_Payamount_From_Pv.md) - จาก `-` → `Sinv`
- [GEN_FI_P_Sinv_003_Update_Sinv_Payamount_From_Pv_Undo](../mappings/GEN_FI_P_Sinv_003_Update_Sinv_Payamount_From_Pv_Undo.md) - จาก `-` → `Sinv`
- [GEN_FI_P_Sinv_Initial_From_SystemParameter](../mappings/GEN_FI_P_Sinv_Initial_From_SystemParameter.md) - จาก `-` → `Sinv`
- [GEN_FI_P_Sinv_Update_MovementType](../mappings/GEN_FI_P_Sinv_Update_MovementType.md) - จาก `-` → `Sinv`
- [GEN_FI_P_Sinv_Update_Sinv_Payamount_From_Pv](../mappings/GEN_FI_P_Sinv_Update_Sinv_Payamount_From_Pv.md) - จาก `-` → `Sinv`
- [GEN_FI_P_Sinv_Update_Sinv_Payamount_From_Pv_Undo](../mappings/GEN_FI_P_Sinv_Update_Sinv_Payamount_From_Pv_Undo.md) - จาก `-` → `Sinv`
- [GEN_FI_P_TL_001_Update_Rv_ItemTolerance](../mappings/GEN_FI_P_TL_001_Update_Rv_ItemTolerance.md) - จาก `-` → `Rv`
- [GEN_FI_P_TL_002_Update_Rv_TotalTolerance](../mappings/GEN_FI_P_TL_002_Update_Rv_TotalTolerance.md) - จาก `-` → `Rv`
- [GEN_FI_P_TL_003_Update_Pv_ItemTolerance](../mappings/GEN_FI_P_TL_003_Update_Pv_ItemTolerance.md) - จาก `-` → `Pv`
- [GEN_FI_P_TL_004_Update_Pv_TotalTolerance](../mappings/GEN_FI_P_TL_004_Update_Pv_TotalTolerance.md) - จาก `-` → `Pv`
- [GEN_FI_P_Update_AdjustVat_old](../mappings/GEN_FI_P_Update_AdjustVat_old.md) - จาก `-` → `Ap`
- [GEN_FI_P_Update_AdjustVat_oldversion](../mappings/GEN_FI_P_Update_AdjustVat_oldversion.md) - จาก `-` → `Ap`
- [GEN_FI_P_Update_AR7_forSUCCESS](../mappings/GEN_FI_P_Update_AR7_forSUCCESS.md) - จาก `-` → `Ar`
- [GEN_FI_P_WHT_Create_TaxTx_By_Pv](../mappings/GEN_FI_P_WHT_Create_TaxTx_By_Pv.md) - จาก `-` → `Taxtx`
- [GEN_FI_P_WT_001_Update_Pv_Witholdingtaxitem](../mappings/GEN_FI_P_WT_001_Update_Pv_Witholdingtaxitem.md) - จาก `-` → `Pv`
- [GEN_FI_P_WT_002_Create_Taxtx_By_Pv](../mappings/GEN_FI_P_WT_002_Create_Taxtx_By_Pv.md) - จาก `-` → `Taxtx`
- [GEN_FI_PMR_Sumvalue_toHeader](../mappings/GEN_FI_PMR_Sumvalue_toHeader.md) - จาก `-` → `Pmr`
- [GEN_FI_PV_AfterCreate](../mappings/GEN_FI_PV_AfterCreate.md) - จาก `-` → `Pv`
- [GEN_FI_RV_UPDATE_STX_01](../mappings/GEN_FI_RV_UPDATE_STX_01.md) - จาก `-` → `Salestaxinvoice`
- [GEN_FI_SetInvoice_RV_to_STX](../mappings/GEN_FI_SetInvoice_RV_to_STX.md) - จาก `-` → `Salestaxinvoice`
- [GEN_FI_STX_AfterCreate](../mappings/GEN_FI_STX_AfterCreate.md) - จาก `-` → `Salestaxinvoice`
- [GEN_FI_STX_setVatbusiness](../mappings/GEN_FI_STX_setVatbusiness.md) - จาก `-` → `Salestaxinvoice`
- [GEN_FI_Update_Init_RV](../mappings/GEN_FI_Update_Init_RV.md) - จาก `-` → `Rv`
- [GEN_FI_UPDATE_OB5_from_POSDayend_undo](../mappings/GEN_FI_UPDATE_OB5_from_POSDayend_undo.md) - จาก `-` → `Outbounddelivery`
- [GEN_FI_UPDATE_POSOB_from_POSDayend_undo](../mappings/GEN_FI_UPDATE_POSOB_from_POSDayend_undo.md) - จาก `-` → `Posoutbounddelivery`
- [GEN_GGW_INITIAL_TRADERPARTNER](../mappings/GEN_GGW_INITIAL_TRADERPARTNER.md) - จาก `-` → `Traderpartner`
- [GEN_GGW_NETTING_006_UPDATEAPAR_STATUS5](../mappings/GEN_GGW_NETTING_006_UPDATEAPAR_STATUS5.md) - จาก `-` → `Ggwnettingtrade`
- [GEN_GGW_NETTING_007_INITIAL_RV](../mappings/GEN_GGW_NETTING_007_INITIAL_RV.md) - จาก `-` → `Rv`
- [GEN_GGW_NETTING_008_INITIAL_PV](../mappings/GEN_GGW_NETTING_008_INITIAL_PV.md) - จาก `-` → `Pv`
- [GEN_GGW_NETTING_011_RV_ReturnMarginSell](../mappings/GEN_GGW_NETTING_011_RV_ReturnMarginSell.md) - จาก `-` → `Ggwnettingtrade`
- [GEN_GGW_P_GI_UpdateCustomerTrader_undo](../mappings/GEN_GGW_P_GI_UpdateCustomerTrader_undo.md) - จาก `-` → `Traderpartner`
- [GEN_GGW_P_GR_UpdateCustomerTrader_undo](../mappings/GEN_GGW_P_GR_UpdateCustomerTrader_undo.md) - จาก `-` → `Traderpartner`
- [GEN_GOLD_INITIAL_COMPANYPRICE](../mappings/GEN_GOLD_INITIAL_COMPANYPRICE.md) - จาก `-` → `Companyprice`
- [GEN_GOLD_INITIAL_GOLDASSOCIATIONPRICE](../mappings/GEN_GOLD_INITIAL_GOLDASSOCIATIONPRICE.md) - จาก `-` → `Goldassociationprice`
- [GEN_GOLD_INITIAL_GOLDTRADERPRICE](../mappings/GEN_GOLD_INITIAL_GOLDTRADERPRICE.md) - จาก `-` → `Goldtraderprice`
- [GEN_Gold_INITIAL_GS](../mappings/GEN_Gold_INITIAL_GS.md) - จาก `-` → `Goldsaving`
- [GEN_HR_INITIAL_COMPETENCY](../mappings/GEN_HR_INITIAL_COMPETENCY.md) - จาก `-` → `Competency`
- [GEN_HR_INITIAL_COUREEVALUATE](../mappings/GEN_HR_INITIAL_COUREEVALUATE.md) - จาก `-` → `Courseevaluate`
- [GEN_HR_INITIAL_DELINQUENT](../mappings/GEN_HR_INITIAL_DELINQUENT.md) - จาก `-` → `Delinquent`
- [GEN_HR_INITIAL_EMPLOYEEATTENDANCE](../mappings/GEN_HR_INITIAL_EMPLOYEEATTENDANCE.md) - จาก `-` → `Employeeattendance`
- [GEN_HR_INITIAL_EMPLOYEEDEV](../mappings/GEN_HR_INITIAL_EMPLOYEEDEV.md) - จาก `-` → `Employeedev`
- [GEN_HR_INITIAL_EMPLOYEEGROUP](../mappings/GEN_HR_INITIAL_EMPLOYEEGROUP.md) - จาก `-` → `Employeegroup`
- [GEN_HR_INITIAL_EMPLOYEEPAYROLL](../mappings/GEN_HR_INITIAL_EMPLOYEEPAYROLL.md) - จาก `-` → `Employeepayroll`
- [GEN_HR_INITIAL_EMPLOYEETYPE](../mappings/GEN_HR_INITIAL_EMPLOYEETYPE.md) - จาก `-` → `Employeetype`
- [GEN_HR_INITIAL_EMPPAYROLL](../mappings/GEN_HR_INITIAL_EMPPAYROLL.md) - จาก `-` → `Emppayroll`
- [GEN_HR_INITIAL_HOLIDAYCALENDAR](../mappings/GEN_HR_INITIAL_HOLIDAYCALENDAR.md) - จาก `-` → `Holidaycalendar`
- [GEN_HR_INITIAL_HOLIDAYGROUP](../mappings/GEN_HR_INITIAL_HOLIDAYGROUP.md) - จาก `-` → `Holidaygroup`
- [GEN_HR_INITIAL_HOLIDAYTYPE](../mappings/GEN_HR_INITIAL_HOLIDAYTYPE.md) - จาก `-` → `Holidaytype`
- [GEN_HR_INITIAL_HOLIDAYYEAR](../mappings/GEN_HR_INITIAL_HOLIDAYYEAR.md) - จาก `-` → `Holidayyear`
- [GEN_HR_INITIAL_IMPORTTIME](../mappings/GEN_HR_INITIAL_IMPORTTIME.md) - จาก `-` → `Importtime`
- [GEN_HR_INITIAL_INCOME](../mappings/GEN_HR_INITIAL_INCOME.md) - จาก `-` → `Income`
- [GEN_HR_INITIAL_INCOMETAX](../mappings/GEN_HR_INITIAL_INCOMETAX.md) - จาก `-` → `Incometax`
- [GEN_HR_INITIAL_INCOMETYPE](../mappings/GEN_HR_INITIAL_INCOMETYPE.md) - จาก `-` → `Incometype`
- [GEN_HR_INITIAL_INTERVIEWVALUATE](../mappings/GEN_HR_INITIAL_INTERVIEWVALUATE.md) - จาก `-` → `Interviewevaluate`
- [GEN_HR_INITIAL_KPI](../mappings/GEN_HR_INITIAL_KPI.md) - จาก `-` → `Kpi`
- [GEN_HR_INITIAL_KPILEVEL](../mappings/GEN_HR_INITIAL_KPILEVEL.md) - จาก `-` → `Kpilevel`
- [GEN_HR_INITIAL_LEAVEPROFILE](../mappings/GEN_HR_INITIAL_LEAVEPROFILE.md) - จาก `-` → `Leaveprofile`
- [GEN_HR_INITIAL_LEAVETYPE](../mappings/GEN_HR_INITIAL_LEAVETYPE.md) - จาก `-` → `Leavetype`
- [GEN_HR_INITIAL_LECTURER](../mappings/GEN_HR_INITIAL_LECTURER.md) - จาก `-` → `Lecturer`
- [GEN_HR_INITIAL_PATTERNWORKDAY](../mappings/GEN_HR_INITIAL_PATTERNWORKDAY.md) - จาก `-` → `Patternworkday`
- [GEN_HR_INITIAL_PAYROLLAREA](../mappings/GEN_HR_INITIAL_PAYROLLAREA.md) - จาก `-` → `Payrollarea`
- [GEN_HR_INITIAL_PAYROLLPERIOD](../mappings/GEN_HR_INITIAL_PAYROLLPERIOD.md) - จาก `-` → `Payrollperiod`
- [GEN_HR_INITIAL_PENALTY](../mappings/GEN_HR_INITIAL_PENALTY.md) - จาก `-` → `Penalty`
- [GEN_HR_INITIAL_POSITION](../mappings/GEN_HR_INITIAL_POSITION.md) - จาก `-` → `Position`
- [GEN_HR_INITIAL_REWARD](../mappings/GEN_HR_INITIAL_REWARD.md) - จาก `-` → `Reward`
- [GEN_HR_INITIAL_SHIFTTIME](../mappings/GEN_HR_INITIAL_SHIFTTIME.md) - จาก `-` → `Shifttime`
- [GEN_HR_INITIAL_SOCIALSECURITY](../mappings/GEN_HR_INITIAL_SOCIALSECURITY.md) - จาก `-` → `Socialsecurity`
- [GEN_HR_INITIAL_TIMEATTENDANCECONFIG](../mappings/GEN_HR_INITIAL_TIMEATTENDANCECONFIG.md) - จาก `-` → `Timeattendanceconfig`
- [GEN_HR_INITIAL_TITTLETYPE](../mappings/GEN_HR_INITIAL_TITTLETYPE.md) - จาก `-` → `Titletype`
- [GEN_HR_INITIAL_TRAININGPLACE](../mappings/GEN_HR_INITIAL_TRAININGPLACE.md) - จาก `-` → `Trainingplace`
- [GEN_HR_INITIAL_WELFARE](../mappings/GEN_HR_INITIAL_WELFARE.md) - จาก `-` → `Welfare`
- [GEN_HR_P_WEL_001_UPDATE_EMPLOYEE_WELFAREITEM](../mappings/GEN_HR_P_WEL_001_UPDATE_EMPLOYEE_WELFAREITEM.md) - จาก `-` → `Employee`
- [GEN_HR_RUNSCHEDULEWORK_001](../mappings/GEN_HR_RUNSCHEDULEWORK_001.md) - จาก `-` → `Runschedulework`
- [GEN_HR_UPDATESWAPHOLIDAY_002](../mappings/GEN_HR_UPDATESWAPHOLIDAY_002.md) - จาก `-` → `Swapholidayrequest`
- [GEN_HR_UPDATETIMERECORD_003](../mappings/GEN_HR_UPDATETIMERECORD_003.md) - จาก `-` → `Timescanupdate`
- [GEN_INITIAL_FORMINTENT](../mappings/GEN_INITIAL_FORMINTENT.md) - จาก `-` → `Formintent`
- [GEN_INITIAL_FORMLOAN](../mappings/GEN_INITIAL_FORMLOAN.md) - จาก `-` → `Formloan`
- [GEN_INITIAL_LOANAGREEMENT](../mappings/GEN_INITIAL_LOANAGREEMENT.md) - จาก `-` → `Loanagreement`
- [GEN_INITIAL_PRELOANAPPROVE](../mappings/GEN_INITIAL_PRELOANAPPROVE.md) - จาก `-` → `Preloanapprove`
- [GEN_INITIAL_PROPERTYCONTRACT](../mappings/GEN_INITIAL_PROPERTYCONTRACT.md) - จาก `-` → `Propertycontract`
- [GEN_INITIAL_SUNINQUIRY](../mappings/GEN_INITIAL_SUNINQUIRY.md) - จาก `-` → `Suninquiry`
- [GEN_MASTER_INITIAL_BANKRECONCLIECONFIG](../mappings/GEN_MASTER_INITIAL_BANKRECONCLIECONFIG.md) - จาก `-` → `Bankreconcileconfig`
- [GEN_MM_016_WIP_afterCreate](../mappings/GEN_MM_016_WIP_afterCreate.md) - จาก `-` → `Workinprocess`
- [GEN_MM_016_WIP_afterEditPlan](../mappings/GEN_MM_016_WIP_afterEditPlan.md) - จาก `-` → `Workinprocess`
- [GEN_MM_016_WIP_setPlanRM](../mappings/GEN_MM_016_WIP_setPlanRM.md) - จาก `-` → `Workinprocess`
- [GEN_MM_016_Work_In_Process_Update_ActualReceiveItem_manualCloseWIP](../mappings/GEN_MM_016_Work_In_Process_Update_ActualReceiveItem_manualCloseWIP.md) - จาก `-` → `Workinprocess`
- [GEN_MM_CREATE_GI_By_GR_WIP](../mappings/GEN_MM_CREATE_GI_By_GR_WIP.md) - จาก `-` → `Gi`
- [GEN_MM_Create_GI_BY_TSO](../mappings/GEN_MM_Create_GI_BY_TSO.md) - จาก `-` → `Gi`
- [GEN_MM_Create_GR_BY_TSO](../mappings/GEN_MM_Create_GR_BY_TSO.md) - จาก `-` → `Gr`
- [GEN_MM_INITIAL_ACTUALSTOCKDATA](../mappings/GEN_MM_INITIAL_ACTUALSTOCKDATA.md) - จาก `-` → `Actualstockdata`
- [GEN_MM_INITIAL_ADJUSTSTOCK](../mappings/GEN_MM_INITIAL_ADJUSTSTOCK.md) - จาก `-` → `Adjuststock`
- [GEN_MM_INITIAL_BATCHNUMBER](../mappings/GEN_MM_INITIAL_BATCHNUMBER.md) - จาก `-` → `Batchnumber`
- [GEN_MM_INITIAL_COUNTSTOCKDATA](../mappings/GEN_MM_INITIAL_COUNTSTOCKDATA.md) - จาก `-` → `Countstockdata`
- [GEN_MM_INITIAL_GD](../mappings/GEN_MM_INITIAL_GD.md) - จาก `-` → `Gd`
- [GEN_MM_INITIAL_GI](../mappings/GEN_MM_INITIAL_GI.md) - จาก `-` → `Gi`
- [GEN_MM_INITIAL_GR](../mappings/GEN_MM_INITIAL_GR.md) - จาก `-` → `Gr`
- [GEN_MM_INITIAL_INVENTORYCALCULATE](../mappings/GEN_MM_INITIAL_INVENTORYCALCULATE.md) - จาก `-` → `Inventorycalculate`
- [GEN_MM_INITIAL_MACOSTUPDATE](../mappings/GEN_MM_INITIAL_MACOSTUPDATE.md) - จาก `-` → `Macostupdate`
- [GEN_MM_INITIAL_MATERIALSET](../mappings/GEN_MM_INITIAL_MATERIALSET.md) - จาก `-` → `Materialset`
- [GEN_MM_INITIAL_MATERIALSUBGROUP](../mappings/GEN_MM_INITIAL_MATERIALSUBGROUP.md) - จาก `-` → `Materialsubgroup`
- [GEN_MM_INITIAL_Memberpoint](../mappings/GEN_MM_INITIAL_Memberpoint.md) - จาก `-` → `Memberpoint`
- [GEN_MM_INITIAL_PERIODEND](../mappings/GEN_MM_INITIAL_PERIODEND.md) - จาก `-` → `Periodend`
- [GEN_MM_INITIAL_PERPETUALCALCULATE](../mappings/GEN_MM_INITIAL_PERPETUALCALCULATE.md) - จาก `-` → `Perpetualcalculate`
- [GEN_MM_INITIAL_PRICECHANGE](../mappings/GEN_MM_INITIAL_PRICECHANGE.md) - จาก `-` → `Pricechange`
- [GEN_MM_INITIAL_RESERVESTOCK](../mappings/GEN_MM_INITIAL_RESERVESTOCK.md) - จาก `-` → `Reservestock`
- [GEN_MM_INITIAL_SERIALNUMBER](../mappings/GEN_MM_INITIAL_SERIALNUMBER.md) - จาก `-` → `Serialnumber`
- [GEN_MM_INITIAL_SERIALNUMBERUPDATE](../mappings/GEN_MM_INITIAL_SERIALNUMBERUPDATE.md) - จาก `-` → `Serialnumberupdate`
- [GEN_MM_INITIAL_STANDARDCOST](../mappings/GEN_MM_INITIAL_STANDARDCOST.md) - จาก `-` → `Standardcost`
- [GEN_MM_INITIAL_TAXINVOICEINFO](../mappings/GEN_MM_INITIAL_TAXINVOICEINFO.md) - จาก `-` → `Taxinvoiceinfo`
- [GEN_MM_INITIAL_TAXTX](../mappings/GEN_MM_INITIAL_TAXTX.md) - จาก `-` → `Taxtx`
- [GEN_MM_INITIAL_TRANSFERSTOCK](../mappings/GEN_MM_INITIAL_TRANSFERSTOCK.md) - จาก `-` → `Transferstock`
- [GEN_MM_INITIAL_TRANSFERSTOCKREQUEST](../mappings/GEN_MM_INITIAL_TRANSFERSTOCKREQUEST.md) - จาก `-` → `Transferstockrequest`
- [GEN_MM_INITIAL_WORKINPROCESSLIST](../mappings/GEN_MM_INITIAL_WORKINPROCESSLIST.md) - จาก `-` → `Workinprocesslist`
- [GEN_MM_Load_GR1_By_WIP](../mappings/GEN_MM_Load_GR1_By_WIP.md) - จาก `-` → `Gr`
- [GEN_MM_LOAD_STU](../mappings/GEN_MM_LOAD_STU.md) - จาก `-` → `Stockupdate`
- [GEN_MM_P_Inb_001_Update_Inb_Status_By_Sinv](../mappings/GEN_MM_P_Inb_001_Update_Inb_Status_By_Sinv.md) - จาก `-` → `Inbounddelivery`
- [GEN_MM_P_Inb_002_Update_Inb_BillAmount_by_Sinv](../mappings/GEN_MM_P_Inb_002_Update_Inb_BillAmount_by_Sinv.md) - จาก `-` → `Inbounddelivery`
- [GEN_MM_P_Inb_002_Update_Inb_BillAmount_by_Sinv_Undo](../mappings/GEN_MM_P_Inb_002_Update_Inb_BillAmount_by_Sinv_Undo.md) - จาก `-` → `Inbounddelivery`
- [GEN_MM_P_Inb_002_Update_Inb_Status_By_Sinv_Undo](../mappings/GEN_MM_P_Inb_002_Update_Inb_Status_By_Sinv_Undo.md) - จาก `-` → `Outbounddelivery`
- [GEN_MM_P_LoadPRC](../mappings/GEN_MM_P_LoadPRC.md) - จาก `-` → `Pricechange`
- [GEN_MM_P_Outb_001_Update_Outb_Status_By_Invoice](../mappings/GEN_MM_P_Outb_001_Update_Outb_Status_By_Invoice.md) - จาก `-` → `Outbounddelivery`
- [Gen_MM_P_Update_status_forCheck_createAPI](../mappings/Gen_MM_P_Update_status_forCheck_createAPI.md) - จาก `-` → `Gi`
- [GEN_MM_TSR_AfterCreate_01_Price_per_unit](../mappings/GEN_MM_TSR_AfterCreate_01_Price_per_unit.md) - จาก `-` → `Transferstockrequest`
- [GEN_MM_TSR_AfterCreate_02_discountvalue](../mappings/GEN_MM_TSR_AfterCreate_02_discountvalue.md) - จาก `-` → `Transferstockrequest`
- [GEN_MM_UPDATE_GI_MATERIALITEM_PRICE](../mappings/GEN_MM_UPDATE_GI_MATERIALITEM_PRICE.md) - จาก `-` → `Gi`
- [GEN_MW_P_InternalJobDelivery_Initial_From_InternalJobRequest](../mappings/GEN_MW_P_InternalJobDelivery_Initial_From_InternalJobRequest.md) - จาก `-` → `Internaljobdelivery`
- [GEN_MW_P_InternalJobDelivery_Update_AfterCreate](../mappings/GEN_MW_P_InternalJobDelivery_Update_AfterCreate.md) - จาก `-` → `Internaljobdelivery`
- [GEN_MW_P_InternalJobRequest_Initial](../mappings/GEN_MW_P_InternalJobRequest_Initial.md) - จาก `-` → `Internaljobrequest`
- [GEN_MW_P_InternalJobRequest_Update_From_InternalJobDelivery](../mappings/GEN_MW_P_InternalJobRequest_Update_From_InternalJobDelivery.md) - จาก `-` → `Internaljobrequest`
- [GEN_MW_P_InternalJobRequest_Update_NotifyCount](../mappings/GEN_MW_P_InternalJobRequest_Update_NotifyCount.md) - จาก `-` → `Internaljobrequest`
- [GEN_MW_P_JobDelivery_Initial_From_JobRequest](../mappings/GEN_MW_P_JobDelivery_Initial_From_JobRequest.md) - จาก `-` → `Jobdelivery`
- [GEN_MW_P_JobDelivery_Update_AfterCreate](../mappings/GEN_MW_P_JobDelivery_Update_AfterCreate.md) - จาก `-` → `Jobdelivery`
- [GEN_MW_P_JobForm_Initial](../mappings/GEN_MW_P_JobForm_Initial.md) - จาก `-` → `Jobform`
- [GEN_MW_P_JobForm_Update_NotifyCount](../mappings/GEN_MW_P_JobForm_Update_NotifyCount.md) - จาก `-` → `Jobform`
- [GEN_MW_P_JobForm_Update_RoleOwner](../mappings/GEN_MW_P_JobForm_Update_RoleOwner.md) - จาก `-` → `Jobform`
- [GEN_MW_P_JobRequest_Initial](../mappings/GEN_MW_P_JobRequest_Initial.md) - จาก `-` → `Jobrequest`
- [GEN_MW_P_JobRequest_Initial_From_JobForm](../mappings/GEN_MW_P_JobRequest_Initial_From_JobForm.md) - จาก `-` → `Jobrequest`
- [GEN_MW_P_JobRequest_Update_NotifyCount](../mappings/GEN_MW_P_JobRequest_Update_NotifyCount.md) - จาก `-` → `Jobrequest`
- [GEN_MW_P_JobSubmit_Initial_From_JobForm](../mappings/GEN_MW_P_JobSubmit_Initial_From_JobForm.md) - จาก `-` → `Jobsubmit`
- [GEN_MW_P_JobSubmit_Update_AfterCreate](../mappings/GEN_MW_P_JobSubmit_Update_AfterCreate.md) - จาก `-` → `Jobsubmit`
- [GEN_MW_P_Notification_Create_From_JobDelivery](../mappings/GEN_MW_P_Notification_Create_From_JobDelivery.md) - จาก `-` → `Notification`
- [GEN_MW_P_Notify_InternalJobrequest](../mappings/GEN_MW_P_Notify_InternalJobrequest.md) - จาก `-` → `Notification`
- [GEN_MW_P_Notify_Jobform](../mappings/GEN_MW_P_Notify_Jobform.md) - จาก `-` → `Notification`
- [GEN_MW_P_Notify_JobRequest](../mappings/GEN_MW_P_Notify_JobRequest.md) - จาก `-` → `Notification`
- [GEN_MW_P_Reminder_Create_From_InternalJobDelivery_ReminderItem](../mappings/GEN_MW_P_Reminder_Create_From_InternalJobDelivery_ReminderItem.md) - จาก `-` → `Reminder`
- [GEN_MW_P_Reminder_Create_From_JobDelivery_ReminderItem](../mappings/GEN_MW_P_Reminder_Create_From_JobDelivery_ReminderItem.md) - จาก `-` → `Reminder`
- [GEN_MW_P_Reminder_Create_From_JobSubmit_ReminderItem](../mappings/GEN_MW_P_Reminder_Create_From_JobSubmit_ReminderItem.md) - จาก `-` → `Reminder`
- [GEN_PC_Create_GI_BY_IB_(Nonstock)](../mappings/GEN_PC_Create_GI_BY_IB_(Nonstock).md) - จาก `-` → `Gi`
- [GEN_PC_Create_GR_BY_IB_(NonStock)](../mappings/GEN_PC_Create_GR_BY_IB_(NonStock).md) - จาก `-` → `Gr`
- [GEN_PC_Create_PID_BY_PR_copy_j](../mappings/GEN_PC_Create_PID_BY_PR_copy_j.md) - จาก `-` → `Pri`
- [GEN_PC_Create_PIE_BY_PR_copy_j](../mappings/GEN_PC_Create_PIE_BY_PR_copy_j.md) - จาก `-` → `Pri`
- [GEN_PC_Create_PTX_BY_IB](../mappings/GEN_PC_Create_PTX_BY_IB.md) - จาก `-` → `Purchasetaxinvoice`
- [GEN_PC_IB5_AfterCreate](../mappings/GEN_PC_IB5_AfterCreate.md) - จาก `-` → `Inbounddelivery`
- [GEN_PC_IB_AfterCreate](../mappings/GEN_PC_IB_AfterCreate.md) - จาก `-` → `Inbounddelivery`
- [GEN_PC_INIT_PO_BY_PR](../mappings/GEN_PC_INIT_PO_BY_PR.md) - จาก `-` → `Po`
- [GEN_PC_INITIAL_AP](../mappings/GEN_PC_INITIAL_AP.md) - จาก `-` → `Ap`
- [GEN_PC_INITIAL_GI](../mappings/GEN_PC_INITIAL_GI.md) - จาก `-` → `Gi`
- [GEN_PC_INITIAL_GLTX](../mappings/GEN_PC_INITIAL_GLTX.md) - จาก `Gltx` → `Gltx`
- [GEN_PC_INITIAL_IB5_deleteRow](../mappings/GEN_PC_INITIAL_IB5_deleteRow.md) - จาก `-` → `Inbounddelivery`
- [GEN_PC_INITIAL_INBOUNDDELIVERY](../mappings/GEN_PC_INITIAL_INBOUNDDELIVERY.md) - จาก `-` → `Inbounddelivery`
- [GEN_PC_INITIAL_MARKETLIST](../mappings/GEN_PC_INITIAL_MARKETLIST.md) - จาก `-` → `Marketlist`
- [GEN_PC_INITIAL_MARKETPRICE](../mappings/GEN_PC_INITIAL_MARKETPRICE.md) - จาก `-` → `Marketprice`
- [GEN_PC_INITIAL_MTR](../mappings/GEN_PC_INITIAL_MTR.md) - จาก `-` → `Transferpayment`
- [GEN_PC_INITIAL_OB5_deleteRow](../mappings/GEN_PC_INITIAL_OB5_deleteRow.md) - จาก `-` → `Outbounddelivery`
- [GEN_PC_INITIAL_PO](../mappings/GEN_PC_INITIAL_PO.md) - จาก `-` → `Po`
- [GEN_PC_INITIAL_PO_FROMPR](../mappings/GEN_PC_INITIAL_PO_FROMPR.md) - จาก `-` → `Po`
- [GEN_PC_INITIAL_PR](../mappings/GEN_PC_INITIAL_PR.md) - จาก `-` → `Pr`
- [GEN_PC_INITIAL_PURCHASEGROUP](../mappings/GEN_PC_INITIAL_PURCHASEGROUP.md) - จาก `-` → `Purchasegroup`
- [GEN_PC_INITIAL_PURCHASEPERSON](../mappings/GEN_PC_INITIAL_PURCHASEPERSON.md) - จาก `-` → `Purchaseperson`
- [GEN_PC_INITIAL_PURCHASETAXINVOICE](../mappings/GEN_PC_INITIAL_PURCHASETAXINVOICE.md) - จาก `-` → `Purchasetaxinvoice`
- [GEN_PC_INITIAL_SOURCELIST](../mappings/GEN_PC_INITIAL_SOURCELIST.md) - จาก `-` → `Sourcelist`
- [GEN_PC_INITIAL_VENDORGROUP](../mappings/GEN_PC_INITIAL_VENDORGROUP.md) - จาก `-` → `Vendorgroup`
- [GEN_PC_INITIAL_VENDORTYPE](../mappings/GEN_PC_INITIAL_VENDORTYPE.md) - จาก `-` → `Vendortype`
- [GEN_PC_INITIAL_WIP](../mappings/GEN_PC_INITIAL_WIP.md) - จาก `-` → `Workinprocess`
- [GEN_PC_P_AP_01_Reference_to_Material_groupBarcode](../mappings/GEN_PC_P_AP_01_Reference_to_Material_groupBarcode.md) - จาก `-` → `Ap`
- [GEN_PC_P_AR_01_Reference_to_Material_groupBarcode](../mappings/GEN_PC_P_AR_01_Reference_to_Material_groupBarcode.md) - จาก `-` → `Ar`
- [GEN_PC_P_CT_009_UPDATE_BUY_UNIT_CONTRACT](../mappings/GEN_PC_P_CT_009_UPDATE_BUY_UNIT_CONTRACT.md) - จาก `-` → `Contract`
- [GEN_PC_P_CT_010_UPDATE_STATUS_ITEM_CONTRACT](../mappings/GEN_PC_P_CT_010_UPDATE_STATUS_ITEM_CONTRACT.md) - จาก `-` → `Contract`
- [GEN_PC_P_Delete_Pri_UnApproveStatus](../mappings/GEN_PC_P_Delete_Pri_UnApproveStatus.md) - จาก `-` → `Pri`
- [GEN_PC_P_INB_015_CONVERT_ORDER_UNIT_TO_BASEUNIT](../mappings/GEN_PC_P_INB_015_CONVERT_ORDER_UNIT_TO_BASEUNIT.md) - จาก `-` → `Inbounddelivery`
- [GEN_PC_P_PO_008_APPROVE_TIME_PO](../mappings/GEN_PC_P_PO_008_APPROVE_TIME_PO.md) - จาก `Po` → `Po`
- [GEN_PC_P_PO_013_SET_STATUS_ITEM_PO](../mappings/GEN_PC_P_PO_013_SET_STATUS_ITEM_PO.md) - จาก `-` → `Po`
- [GEN_PC_P_PO_014_UNDO_SET_STATUS_1_ITEM_PO](../mappings/GEN_PC_P_PO_014_UNDO_SET_STATUS_1_ITEM_PO.md) - จาก `-` → `Po`
- [GEN_PC_P_PO_777_SET_FORMULA_ITEM_PO](../mappings/GEN_PC_P_PO_777_SET_FORMULA_ITEM_PO.md) - จาก `-` → `Po`
- [GEN_PC_P_PR_001_SET_INITIAL_STATUS_ITEM_PR](../mappings/GEN_PC_P_PR_001_SET_INITIAL_STATUS_ITEM_PR.md) - จาก `-` → `Pr`
- [GEN_PC_P_PR_003_APPROVE_TIME_PR](../mappings/GEN_PC_P_PR_003_APPROVE_TIME_PR.md) - จาก `Pr` → `Pr`
- [GEN_PC_P_PR_011_SET_STATUS_1_ITEM_PR](../mappings/GEN_PC_P_PR_011_SET_STATUS_1_ITEM_PR.md) - จาก `-` → `Pr`
- [GEN_PC_P_Update_IB_status_from_PTX](../mappings/GEN_PC_P_Update_IB_status_from_PTX.md) - จาก `-` → `Inbounddelivery`
- [GEN_PC_P_Update_PO_deposit_for_UNDO](../mappings/GEN_PC_P_Update_PO_deposit_for_UNDO.md) - จาก `-` → `Po`
- [GEN_PC_P_UpdateCost_IB5](../mappings/GEN_PC_P_UpdateCost_IB5.md) - จาก `-` → `Inbounddelivery`
- [GEN_PC_P_VS_006_INITAL_BASE_COST_PRICE_FROM_TEMPPREPO](../mappings/GEN_PC_P_VS_006_INITAL_BASE_COST_PRICE_FROM_TEMPPREPO.md) - จาก `-` → `Po`
- [GEN_PC_PO_AfterCreate](../mappings/GEN_PC_PO_AfterCreate.md) - จาก `-` → `Po`
- [GEN_PC_Pr_Update_approveAmount](../mappings/GEN_PC_Pr_Update_approveAmount.md) - จาก `-` → `Pr`
- [GEN_PC_Pr_Update_MaterialItem_reference](../mappings/GEN_PC_Pr_Update_MaterialItem_reference.md) - จาก `-` → `Pr`
- [GEN_PC_PRI_AfterCreate](../mappings/GEN_PC_PRI_AfterCreate.md) - จาก `-` → `Pri`
- [GEN_PC_SD_LOAD_GR](../mappings/GEN_PC_SD_LOAD_GR.md) - จาก `-` → `Gr`
- [GEN_PC_Set_arapstatus](../mappings/GEN_PC_Set_arapstatus.md) - จาก `-` → `Po`
- [GEN_PC_Update_GR_Sumvalue](../mappings/GEN_PC_Update_GR_Sumvalue.md) - จาก `-` → `Gr`
- [GEN_PC_Update_PR_materialItem_approve_status](../mappings/GEN_PC_Update_PR_materialItem_approve_status.md) - จาก `-` → `Pr`
- [GEN_PC_Update_PRI_Sumvalue_copy](../mappings/GEN_PC_Update_PRI_Sumvalue_copy.md) - จาก `-` → `Pri`
- [GEN_PM_INITIAL_FEATURE](../mappings/GEN_PM_INITIAL_FEATURE.md) - จาก `-` → `Feature`
- [GEN_PM_INITIAL_FUTUREACTION](../mappings/GEN_PM_INITIAL_FUTUREACTION.md) - จาก `-` → `Futureaction`
- [GEN_PM_INITIAL_PROJECT](../mappings/GEN_PM_INITIAL_PROJECT.md) - จาก `-` → `Project`
- [GEN_PM_INITIAL_PROJECTTASK](../mappings/GEN_PM_INITIAL_PROJECTTASK.md) - จาก `-` → `Projecttask`
- [GEN_PM_INITIAL_PROJECTTYPE](../mappings/GEN_PM_INITIAL_PROJECTTYPE.md) - จาก `-` → `Projecttype`
- [GEN_PM_INITIAL_SPRINT](../mappings/GEN_PM_INITIAL_SPRINT.md) - จาก `-` → `Sprint`
- [GEN_PM_INITIAL_TASKTYPE](../mappings/GEN_PM_INITIAL_TASKTYPE.md) - จาก `-` → `Tasktype`
- [GEN_PM_INITIAL_TEAM](../mappings/GEN_PM_INITIAL_TEAM.md) - จาก `-` → `Team`
- [GEN_PM_INITIAL_TEAMMEMBER](../mappings/GEN_PM_INITIAL_TEAMMEMBER.md) - จาก `-` → `Teammember`
- [GEN_PM_INITIAL_TESTTYPE](../mappings/GEN_PM_INITIAL_TESTTYPE.md) - จาก `-` → `Testtype`
- [GEN_PMS_002_Update_New_Task](../mappings/GEN_PMS_002_Update_New_Task.md) - จาก `-` → `Projecttask`
- [GEN_PMS_P_001_updateTask](../mappings/GEN_PMS_P_001_updateTask.md) - จาก `-` → `Projecttask`
- [GEN_POS_005_updateTaxInvoiceTxNo_POSOB](../mappings/GEN_POS_005_updateTaxInvoiceTxNo_POSOB.md) - จาก `-` → `Posoutbounddelivery`
- [GEN_POS_INITIAL_Changeposoutbounddelivery](../mappings/GEN_POS_INITIAL_Changeposoutbounddelivery.md) - จาก `-` → `Changeposoutbounddelivery`
- [GEN_POS_INITIAL_CONSIGNMENTGOLDCONFIG](../mappings/GEN_POS_INITIAL_CONSIGNMENTGOLDCONFIG.md) - จาก `-` → `Consignmentgoldconfig`
- [GEN_POS_INITIAL_POSDAYEND](../mappings/GEN_POS_INITIAL_POSDAYEND.md) - จาก `-` → `Posdayend`
- [GEN_SALE_INITIAL_CONDIMENT](../mappings/GEN_SALE_INITIAL_CONDIMENT.md) - จาก `-` → `Condiment`
- [GEN_SALE_INITIAL_DISCOUNTFORMULA](../mappings/GEN_SALE_INITIAL_DISCOUNTFORMULA.md) - จาก `-` → `Discountformula`
- [GEN_SALE_INITIAL_KITCHEN](../mappings/GEN_SALE_INITIAL_KITCHEN.md) - จาก `-` → `Kitchen`
- [GEN_SALE_INITIAL_POSDISCOUNTTYPE](../mappings/GEN_SALE_INITIAL_POSDISCOUNTTYPE.md) - จาก `-` → `Posdiscounttype`
- [GEN_SALE_INITIAL_RECIPE](../mappings/GEN_SALE_INITIAL_RECIPE.md) - จาก `-` → `Recipe`
- [GEN_SALE_INITIAL_SALEBOM](../mappings/GEN_SALE_INITIAL_SALEBOM.md) - จาก `-` → `Salebom`
- [GEN_SALE_INITIAL_SALEPRICELIST](../mappings/GEN_SALE_INITIAL_SALEPRICELIST.md) - จาก `-` → `Salepricelist`
- [GEN_SALE_INITIAL_TABLEMATERIAL](../mappings/GEN_SALE_INITIAL_TABLEMATERIAL.md) - จาก `-` → `Tablematerial`
- [GEN_SALE_INITIAL_TXTYPE](../mappings/GEN_SALE_INITIAL_TXTYPE.md) - จาก `-` → `Txtypecounter`
- [GEN_SALE_INITIAL_VOUCHERTYPE](../mappings/GEN_SALE_INITIAL_VOUCHERTYPE.md) - จาก `-` → `Vouchertype`
- [GEN_SALE_INITIAL_ZONETABLE](../mappings/GEN_SALE_INITIAL_ZONETABLE.md) - จาก `-` → `Zonetable`
- [GEN_SD_Create_GR_BY_OB](../mappings/GEN_SD_Create_GR_BY_OB.md) - จาก `-` → `Gr`
- [GEN_SD_INITIAL_AGREEMENTGROUP](../mappings/GEN_SD_INITIAL_AGREEMENTGROUP.md) - จาก `-` → `Agreementgroup`
- [GEN_SD_INITIAL_AGREEMENTMASTER](../mappings/GEN_SD_INITIAL_AGREEMENTMASTER.md) - จาก `-` → `Agreementmaster`
- [GEN_SD_INITIAL_AGREEMENTPROCEDURE](../mappings/GEN_SD_INITIAL_AGREEMENTPROCEDURE.md) - จาก `-` → `Agreementprocedure`
- [GEN_SD_INITIAL_AGREEMENTTYPE](../mappings/GEN_SD_INITIAL_AGREEMENTTYPE.md) - จาก `-` → `Agreementtype`
- [GEN_SD_INITIAL_AP_from_VOR](../mappings/GEN_SD_INITIAL_AP_from_VOR.md) - จาก `-` → `Ap`
- [GEN_SD_INITIAL_AR](../mappings/GEN_SD_INITIAL_AR.md) - จาก `-` → `Ar`
- [GEN_SD_INITIAL_AR_from_VOR](../mappings/GEN_SD_INITIAL_AR_from_VOR.md) - จาก `-` → `Ar`
- [GEN_SD_INITIAL_CAMPAIGN](../mappings/GEN_SD_INITIAL_CAMPAIGN.md) - จาก `-` → `Campaign`
- [GEN_SD_INITIAL_CUSTOMERGROUP](../mappings/GEN_SD_INITIAL_CUSTOMERGROUP.md) - จาก `-` → `Customergroup`
- [GEN_SD_INITIAL_CUSTOMERSHIPPING](../mappings/GEN_SD_INITIAL_CUSTOMERSHIPPING.md) - จาก `-` → `Customershipping`
- [GEN_SD_INITIAL_CUSTOMERTYPE](../mappings/GEN_SD_INITIAL_CUSTOMERTYPE.md) - จาก `-` → `Customertype`
- [GEN_SD_INITIAL_DISTRIBUTIONCHANNEL](../mappings/GEN_SD_INITIAL_DISTRIBUTIONCHANNEL.md) - จาก `-` → `Distributionchannel`
- [GEN_SD_INITIAL_DIVISION](../mappings/GEN_SD_INITIAL_DIVISION.md) - จาก `-` → `Division`
- [GEN_SD_INITIAL_GIFTVOUCHER](../mappings/GEN_SD_INITIAL_GIFTVOUCHER.md) - จาก `-` → `Giftvoucher`
- [GEN_SD_INITIAL_MEMBER](../mappings/GEN_SD_INITIAL_MEMBER.md) - จาก `-` → `Member`
- [GEN_SD_INITIAL_MEMBERPOINT](../mappings/GEN_SD_INITIAL_MEMBERPOINT.md) - จาก `-` → `Memberpoint`
- [GEN_SD_INITIAL_MEMBERTYPE](../mappings/GEN_SD_INITIAL_MEMBERTYPE.md) - จาก `-` → `Membertype`
- [GEN_SD_INITIAL_MRPVIEW](../mappings/GEN_SD_INITIAL_MRPVIEW.md) - จาก `-` → `Mrpview`
- [GEN_SD_INITIAL_OUTBOUNDDELIVERY](../mappings/GEN_SD_INITIAL_OUTBOUNDDELIVERY.md) - จาก `-` → `Outbounddelivery`
- [GEN_SD_INITIAL_PAYMENTCARD](../mappings/GEN_SD_INITIAL_PAYMENTCARD.md) - จาก `-` → `Paymentcard`
- [GEN_SD_INITIAL_PROMOTION](../mappings/GEN_SD_INITIAL_PROMOTION.md) - จาก `-` → `Promotion`
- [GEN_SD_INITIAL_PROMOTIONTYPE](../mappings/GEN_SD_INITIAL_PROMOTIONTYPE.md) - จาก `-` → `Promotiontype`
- [GEN_SD_INITIAL_QRV](../mappings/GEN_SD_INITIAL_QRV.md) - จาก `-` → `Rv`
- [GEN_SD_INITIAL_REBATE](../mappings/GEN_SD_INITIAL_REBATE.md) - จาก `-` → `Rebate`
- [GEN_SD_INITIAL_SALEGROUP](../mappings/GEN_SD_INITIAL_SALEGROUP.md) - จาก `-` → `Salegroup`
- [GEN_SD_INITIAL_SALEORDER](../mappings/GEN_SD_INITIAL_SALEORDER.md) - จาก `-` → `Saleorder`
- [GEN_SD_INITIAL_SALEORGANIZATION](../mappings/GEN_SD_INITIAL_SALEORGANIZATION.md) - จาก `-` → `Saleorganization`
- [GEN_SD_INITIAL_SALEORGHIERARCHY](../mappings/GEN_SD_INITIAL_SALEORGHIERARCHY.md) - จาก `-` → `Saleorghierarchy`
- [GEN_SD_INITIAL_SALEPERSON](../mappings/GEN_SD_INITIAL_SALEPERSON.md) - จาก `-` → `Saleperson`
- [GEN_SD_OB_AfterCreate](../mappings/GEN_SD_OB_AfterCreate.md) - จาก `-` → `Outbounddelivery`
- [GEN_SD_OB_Update_STX_CN](../mappings/GEN_SD_OB_Update_STX_CN.md) - จาก `-` → `Salestaxinvoice`
- [GEN_SD_P_LIMIT_Create_LimitUpdate_From_Invoice](../mappings/GEN_SD_P_LIMIT_Create_LimitUpdate_From_Invoice.md) - จาก `-` → `Limitupdate`
- [GEN_SD_P_LIMIT_Create_LimitUpdate_From_OutboundDelivery](../mappings/GEN_SD_P_LIMIT_Create_LimitUpdate_From_OutboundDelivery.md) - จาก `-` → `Limitupdate`
- [GEN_SD_P_LIMIT_Create_LimitUpdate_From_Rv](../mappings/GEN_SD_P_LIMIT_Create_LimitUpdate_From_Rv.md) - จาก `-` → `Limitupdate`
- [GEN_SD_P_LIMIT_Create_LimitUpdate_From_SaleOrder](../mappings/GEN_SD_P_LIMIT_Create_LimitUpdate_From_SaleOrder.md) - จาก `-` → `Limitupdate`
- [GEN_SD_P_LIMIT_Load_LimitUpdate](../mappings/GEN_SD_P_LIMIT_Load_LimitUpdate.md) - จาก `-` → `Limitupdate`
- [GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate](../mappings/GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate.md) - จาก `-` → `Businesspartner`
- [GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate_Undo](../mappings/GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate_Undo.md) - จาก `-` → `Businesspartner`
- [GEN_SD_P_STX_01_SUMVALUE](../mappings/GEN_SD_P_STX_01_SUMVALUE.md) - จาก `-` → `Salestaxinvoice`
- [GEN_SD_P_Update_SO_MaterialItem_from_AR2](../mappings/GEN_SD_P_Update_SO_MaterialItem_from_AR2.md) - จาก `-` → `Saleorder`
- [GEN_SD_P_Update_STX_from_AR5](../mappings/GEN_SD_P_Update_STX_from_AR5.md) - จาก `-` → `Salestaxinvoice`
- [GEN_SD_P_UpdateCost_OB5](../mappings/GEN_SD_P_UpdateCost_OB5.md) - จาก `-` → `Outbounddelivery`
- [GEN_SD_SO_AfterCreate](../mappings/GEN_SD_SO_AfterCreate.md) - จาก `-` → `Saleorder`
- [GEN_SD_UpdateSTX_Reserve_fromOB5](../mappings/GEN_SD_UpdateSTX_Reserve_fromOB5.md) - จาก `-` → `Salestaxinvoice`
- [GEN_SD_UpdateSTX_unReserve_fromOB5_undo](../mappings/GEN_SD_UpdateSTX_unReserve_fromOB5_undo.md) - จาก `-` → `Salestaxinvoice`
- [GEN_SOP_INITIAL_SOPCENTER](../mappings/GEN_SOP_INITIAL_SOPCENTER.md) - จาก `-` → `Sopcenter`
- [GEN_SOP_INITIAL_SOPCENTERHIERARCHY](../mappings/GEN_SOP_INITIAL_SOPCENTERHIERARCHY.md) - จาก `-` → `Sopcenterhierarchy`
- [GEN_SOP_INITIAL_SOPCENTERKEY](../mappings/GEN_SOP_INITIAL_SOPCENTERKEY.md) - จาก `-` → `Sopcenterkey`
- [GEN_SOP_INITIAL_SOPCENTERVIEW](../mappings/GEN_SOP_INITIAL_SOPCENTERVIEW.md) - จาก `-` → `Sopcenterview`
- [GEN_SOP_INITIAL_SOPPLAN](../mappings/GEN_SOP_INITIAL_SOPPLAN.md) - จาก `-` → `Sopplan`
- [GEN_SUN_INITIAL_PROPERTYCONSIGNMENT](../mappings/GEN_SUN_INITIAL_PROPERTYCONSIGNMENT.md) - จาก `-` → `Propertyconsignment`
- [GEN_SUN_INITIAL_SATISFACTION](../mappings/GEN_SUN_INITIAL_SATISFACTION.md) - จาก `-` → `Satisfaction`
- [GEN_SUN_INITIAL_SLATERMS](../mappings/GEN_SUN_INITIAL_SLATERMS.md) - จาก `-` → `Slaterms`
- [GEN_SUN_INITIAL_SLATOPIC](../mappings/GEN_SUN_INITIAL_SLATOPIC.md) - จาก `-` → `Slatopic`
- [GEN_SUN_INITIAL_SLAVALUE](../mappings/GEN_SUN_INITIAL_SLAVALUE.md) - จาก `-` → `Slavalue`
- [GEN_SUN_INITIAL_SUNCRITICALINFO](../mappings/GEN_SUN_INITIAL_SUNCRITICALINFO.md) - จาก `-` → `Suncriticalinfo`
- [GEN_TRADEX_INITIAL_CMG](../mappings/GEN_TRADEX_INITIAL_CMG.md) - จาก `-` → `Ggwcustomermargin`
- [GoldTrade_API_Update_DC_From_AP7](../mappings/GoldTrade_API_Update_DC_From_AP7.md) - จาก `-` → `Doccontrol`
- [GoldTrade_API_Update_DC_From_GI](../mappings/GoldTrade_API_Update_DC_From_GI.md) - จาก `-` → `Doccontrol`
- [GoldTrade_Initial_RV_From_AR1](../mappings/GoldTrade_Initial_RV_From_AR1.md) - จาก `-` → `Rv`
- [GOLDX_TRADE_IB_INIT_SKUITEM](../mappings/GOLDX_TRADE_IB_INIT_SKUITEM.md) - จาก `-` → `Inbounddelivery`
- [GOLDX_TRADE_OB_INIT_SKUITEM](../mappings/GOLDX_TRADE_OB_INIT_SKUITEM.md) - จาก `-` → `Outbounddelivery`
- [Initial_Invoice_MVAT_From_Billing](../mappings/Initial_Invoice_MVAT_From_Billing.md) - จาก `-` → `Invoice`
- [Initial_Invoice_MVAT_From_CostofUtility](../mappings/Initial_Invoice_MVAT_From_CostofUtility.md) - จาก `-` → `Invoice`
- [Initial_Invoice_MVAT_From_CostofUtility2](../mappings/Initial_Invoice_MVAT_From_CostofUtility2.md) - จาก `-` → `Invoice`
- [Initial_Invoice_MVAT_From_Salecontract](../mappings/Initial_Invoice_MVAT_From_Salecontract.md) - จาก `-` → `Invoice`
- [Initial_PayrollTransaction](../mappings/Initial_PayrollTransaction.md) - จาก `-` → `Payrolltransaction`
- [Load_SO_From_API_SO](../mappings/Load_SO_From_API_SO.md) - จาก `-` → `Saleorder`
- [LoadPage_OB](../mappings/LoadPage_OB.md) - จาก `-` → `Outbounddelivery`
- [MM_Create_Gr_By_Inbounddelivery](../mappings/MM_Create_Gr_By_Inbounddelivery.md) - จาก `-` → `Gr`
- [MM_Load_Gi](../mappings/MM_Load_Gi.md) - จาก `-` → `Gi`
- [MM_Load_Gr](../mappings/MM_Load_Gr.md) - จาก `-` → `Gr`
- [MM_Update_Gi_UnitConvert](../mappings/MM_Update_Gi_UnitConvert.md) - จาก `-` → `Gi`
- [MM_Update_Gr_UnitConvert](../mappings/MM_Update_Gr_UnitConvert.md) - จาก `-` → `Gr`
- [Not_Used_F_17_08_Update_Outbound_Cost_GI](../mappings/Not_Used_F_17_08_Update_Outbound_Cost_GI.md) - จาก `-` → `Outbounddelivery`
- [PM_Create_Jobticket_From_WO](../mappings/PM_Create_Jobticket_From_WO.md) - จาก `-` → `Jobticket`
- [PM_Create_RepairAssets_From_WOA](../mappings/PM_Create_RepairAssets_From_WOA.md) - จาก `-` → `Repairassets`
- [PM_UPDATE_ASSET_ITEMPM](../mappings/PM_UPDATE_ASSET_ITEMPM.md) - จาก `-` → `Assets`
- [PM_UPDATE_ROOM_ITEMPM](../mappings/PM_UPDATE_ROOM_ITEMPM.md) - จาก `-` → `Room`
- [QAP_P_001_Initial_ReferenceItem](../mappings/QAP_P_001_Initial_ReferenceItem.md) - จาก `-` → `Ap`
- [QAP_P_002_Reference_to_Material_notGroup](../mappings/QAP_P_002_Reference_to_Material_notGroup.md) - จาก `-` → `Ap`
- [QAP_P_003_INIT_TOLERANCE](../mappings/QAP_P_003_INIT_TOLERANCE.md) - จาก `-` → `Ap`
- [QAP_P_004_INITIAL_AP_CalMatItem](../mappings/QAP_P_004_INITIAL_AP_CalMatItem.md) - จาก `-` → `Ap`
- [QAP_P_005_detailordernoMaterial_to_Reference](../mappings/QAP_P_005_detailordernoMaterial_to_Reference.md) - จาก `-` → `Ap`
- [QAP_P_006_INITIAL_AP](../mappings/QAP_P_006_INITIAL_AP.md) - จาก `-` → `Ap`
- [QAR_P_001_InitialAR](../mappings/QAR_P_001_InitialAR.md) - จาก `-` → `Ar`
- [QAR_P_002_InitialTolerance](../mappings/QAR_P_002_InitialTolerance.md) - จาก `-` → `Ar`
- [QAR_P_003_InitialARCalMatItem](../mappings/QAR_P_003_InitialARCalMatItem.md) - จาก `-` → `Ar`
- [QGI_P_001_InitialGI](../mappings/QGI_P_001_InitialGI.md) - จาก `-` → `Gi`
- [QGI_P_002_InitialGIMaterialItem](../mappings/QGI_P_002_InitialGIMaterialItem.md) - จาก `-` → `Gi`
- [QGI_P_003_InitialCalMatItem](../mappings/QGI_P_003_InitialCalMatItem.md) - จาก `-` → `Gi`
- [QGR_P_001_Initial_GR](../mappings/QGR_P_001_Initial_GR.md) - จาก `-` → `Gr`
- [QGR_P_002_Initial_GR_MaterialItem](../mappings/QGR_P_002_Initial_GR_MaterialItem.md) - จาก `-` → `Gr`
- [QGR_P_003_Initial_GR_Cal_MatItem](../mappings/QGR_P_003_Initial_GR_Cal_MatItem.md) - จาก `-` → `Gr`
- [QPO_P_001_InitialQpo](../mappings/QPO_P_001_InitialQpo.md) - จาก `-` → `Po`
- [QPO_P_002_Initial_QPO_FROM_QPR](../mappings/QPO_P_002_Initial_QPO_FROM_QPR.md) - จาก `-` → `Po`
- [QPR_P_001_InitialPr](../mappings/QPR_P_001_InitialPr.md) - จาก `-` → `Pr`
- [QPTX_P_001_Initial_MaterialItem](../mappings/QPTX_P_001_Initial_MaterialItem.md) - จาก `-` → `Purchasetaxinvoice`
- [QPTX_P_002_Reference_to_Material_notGroup](../mappings/QPTX_P_002_Reference_to_Material_notGroup.md) - จาก `-` → `Purchasetaxinvoice`
- [QPTX_P_003_INITIAL_PTX_CalMatItem](../mappings/QPTX_P_003_INITIAL_PTX_CalMatItem.md) - จาก `-` → `Purchasetaxinvoice`
- [QPTX_P_004_INITIAL_PTX](../mappings/QPTX_P_004_INITIAL_PTX.md) - จาก `-` → `Purchasetaxinvoice`
- [QPTX_P_005_PTX_initial_from_AP](../mappings/QPTX_P_005_PTX_initial_from_AP.md) - จาก `-` → `Purchasetaxinvoice`
- [QPTX_P_006_orderMaterialItem](../mappings/QPTX_P_006_orderMaterialItem.md) - จาก `-` → `Purchasetaxinvoice`
- [QPV_P_001_Initial_PV_Transfer](../mappings/QPV_P_001_Initial_PV_Transfer.md) - จาก `-` → `Pv`
- [QPV_P_002_Initial_PV_Witholdingtax](../mappings/QPV_P_002_Initial_PV_Witholdingtax.md) - จาก `-` → `Pv`
- [QPV_P_003_Initial_PV_REFTAX_INV](../mappings/QPV_P_003_Initial_PV_REFTAX_INV.md) - จาก `-` → `Pv`
- [QPV_P_004_initial_PV_fromAP](../mappings/QPV_P_004_initial_PV_fromAP.md) - จาก `-` → `Pv`
- [QPV_P_005_Initial_RV_PREPAIDITEM](../mappings/QPV_P_005_Initial_RV_PREPAIDITEM.md) - จาก `-` → `Pv`
- [QPV_P_006_Initial_PV_orderMaterialItem](../mappings/QPV_P_006_Initial_PV_orderMaterialItem.md) - จาก `-` → `Pv`
- [QPV_P_007_Initial_PV_PaymentItem](../mappings/QPV_P_007_Initial_PV_PaymentItem.md) - จาก `-` → `Pv`
- [QPV_P_008_Initial_PV_InvoiceItem](../mappings/QPV_P_008_Initial_PV_InvoiceItem.md) - จาก `-` → `Pv`
- [QPV_P_009_Reference_to_Material_notGroup](../mappings/QPV_P_009_Reference_to_Material_notGroup.md) - จาก `-` → `Pv`
- [QPV_P_010_Initial_PV_CalMatItem](../mappings/QPV_P_010_Initial_PV_CalMatItem.md) - จาก `-` → `Pv`
- [QPV_P_011_Initial_PV_fromPTX](../mappings/QPV_P_011_Initial_PV_fromPTX.md) - จาก `-` → `Pv`
- [QPV_P_012_Initial_PV_orderMatItem_From_PTX](../mappings/QPV_P_012_Initial_PV_orderMatItem_From_PTX.md) - จาก `-` → `Pv`
- [QQT_P_001_InitialQuotation](../mappings/QQT_P_001_InitialQuotation.md) - จาก `-` → `Quotationquick`
- [QRV_P_001_InitialMaterialItem](../mappings/QRV_P_001_InitialMaterialItem.md) - จาก `-` → `Rv`
- [QRV_P_002_InitialCalMatItem](../mappings/QRV_P_002_InitialCalMatItem.md) - จาก `-` → `Rv`
- [QRV_P_003_InitialRVFromSTX](../mappings/QRV_P_003_InitialRVFromSTX.md) - จาก `-` → `Rv`
- [QRV_P_004_InitialRVMaterialItem](../mappings/QRV_P_004_InitialRVMaterialItem.md) - จาก `-` → `Rv`
- [QRV_P_009_InitialRVMaterialItem](../mappings/QRV_P_009_InitialRVMaterialItem.md) - จาก `-` → `Rv`
- [QSO_P_001_Initial_SO](../mappings/QSO_P_001_Initial_SO.md) - จาก `-` → `Saleorder`
- [QSO_P_001_InitialSaleorder](../mappings/QSO_P_001_InitialSaleorder.md) - จาก `-` → `Saleorder`
- [QSTX_P_001_InitialSTX](../mappings/QSTX_P_001_InitialSTX.md) - จาก `-` → `Salestaxinvoice`
- [QSTX_P_002_InitialSTXCalMatItem](../mappings/QSTX_P_002_InitialSTXCalMatItem.md) - จาก `-` → `Salestaxinvoice`
- [QSTX_P_003_InitialSTXFromAR](../mappings/QSTX_P_003_InitialSTXFromAR.md) - จาก `-` → `Salestaxinvoice`
- [RES_FI_P_POS_001_Initial_Rv_From_Posrv](../mappings/RES_FI_P_POS_001_Initial_Rv_From_Posrv.md) - จาก `-` → `Rv`
- [RES_FI_P_POS_001_Initial_RvNon_From_Posrv](../mappings/RES_FI_P_POS_001_Initial_RvNon_From_Posrv.md) - จาก `-` → `Rv`
- [RES_FI_P_POS_002_Initial_RvT_From_PosrvT](../mappings/RES_FI_P_POS_002_Initial_RvT_From_PosrvT.md) - จาก `-` → `Rv`
- [RES_FI_P_POS_004_Initial_Invoice_From_PosrvCLR](../mappings/RES_FI_P_POS_004_Initial_Invoice_From_PosrvCLR.md) - จาก `-` → `Invoice`
- [RES_FI_P_POS_005_Initial_Rv_From_Invoice](../mappings/RES_FI_P_POS_005_Initial_Rv_From_Invoice.md) - จาก `-` → `Rv`
- [Reset_Issue_Receive_Qty_TSO](../mappings/Reset_Issue_Receive_Qty_TSO.md) - จาก `-` → `Transferstock`
- [SD_Autocreate_Businesspartner_from_RoomRequest](../mappings/SD_Autocreate_Businesspartner_from_RoomRequest.md) - จาก `-` → `Businesspartner`
- [SD_Initial_Salecontract_By_Reservation](../mappings/SD_Initial_Salecontract_By_Reservation.md) - จาก `-` → `Salecontract`
- [SD_Update_Billing_DocItemstatus_By_Invoice](../mappings/SD_Update_Billing_DocItemstatus_By_Invoice.md) - จาก `-` → `Billing`
- [SD_Update_CostOfUtility_Roomstatus_By_Invoice](../mappings/SD_Update_CostOfUtility_Roomstatus_By_Invoice.md) - จาก `-` → `Costofutility`
- [SD_Update_DailyCheck_from_uploadCSV](../mappings/SD_Update_DailyCheck_from_uploadCSV.md) - จาก `-` → `Dailycheck`
- [SD_Update_Reservation](../mappings/SD_Update_Reservation.md) - จาก `-` → `Reservation`
- [SD_Update_Reservation_TenantCode](../mappings/SD_Update_Reservation_TenantCode.md) - จาก `-` → `Reservation`
- [SD_Update_Room_SetReserveState_By_Reservation](../mappings/SD_Update_Room_SetReserveState_By_Reservation.md) - จาก `-` → `Room`
- [SD_Update_Room_Status_By_Reservationcancel](../mappings/SD_Update_Room_Status_By_Reservationcancel.md) - จาก `-` → `Room`
- [SD_Update_Room_Status_By_Reservationcancel2](../mappings/SD_Update_Room_Status_By_Reservationcancel2.md) - จาก `-` → `Room`
- [SD_Update_RoomRequest](../mappings/SD_Update_RoomRequest.md) - จาก `-` → `Roomrequest`
- [SD_Update_RoomRequest_TenantCode](../mappings/SD_Update_RoomRequest_TenantCode.md) - จาก `-` → `Roomrequest`
- [SS_AutoCreate_Gi_From_Ingredientissue](../mappings/SS_AutoCreate_Gi_From_Ingredientissue.md) - จาก `-` → `Gi`
- [SS_AutoCreate_Gi_From_Saleorder](../mappings/SS_AutoCreate_Gi_From_Saleorder.md) - จาก `-` → `Gi`
- [SS_AutoCreate_Ingredientissue_By_Saleorder](../mappings/SS_AutoCreate_Ingredientissue_By_Saleorder.md) - จาก `-` → `Ingredientissue`
- [SS_Create_Pdo_By_Saleorderupdate](../mappings/SS_Create_Pdo_By_Saleorderupdate.md) - จาก `-` → `Pdo`
- [SS_Delete_ItemSaleorder_From_Soupchangetable](../mappings/SS_Delete_ItemSaleorder_From_Soupchangetable.md) - จาก `-` → `Saleorder`
- [SS_Initial_Rv_From_Saleorder](../mappings/SS_Initial_Rv_From_Saleorder.md) - จาก `-` → `Rv`
- [SS_Initial_Rvvoid_From_Saleorder](../mappings/SS_Initial_Rvvoid_From_Saleorder.md) - จาก `-` → `Rvvoid`
- [SS_Initial_Saleorderupdate_From_Saleorder](../mappings/SS_Initial_Saleorderupdate_From_Saleorder.md) - จาก `-` → `Saleorderupdate`
- [SS_Initial_Soupchangetable_From_Saleorder](../mappings/SS_Initial_Soupchangetable_From_Saleorder.md) - จาก `-` → `Saleorderupdate`
- [SS_Initial_Soupeditbill_From_Saleorder](../mappings/SS_Initial_Soupeditbill_From_Saleorder.md) - จาก `-` → `Saleorderupdate`
- [SS_Insert_SalePricelist_From_SalePricelistUpdate](../mappings/SS_Insert_SalePricelist_From_SalePricelistUpdate.md) - จาก `-` → `Salepricelist`
- [SS_Undo_Update_Saleorder_By_Posrv](../mappings/SS_Undo_Update_Saleorder_By_Posrv.md) - จาก `-` → `Saleorder`
- [SS_Update_AfterCreate_Saleorder](../mappings/SS_Update_AfterCreate_Saleorder.md) - จาก `-` → `Saleorder`
- [SS_Update_AfterCreate_Saleorderupdate](../mappings/SS_Update_AfterCreate_Saleorderupdate.md) - จาก `-` → `Saleorderupdate`
- [SS_Update_Amount_Saleorder_From_Saleorderupdate](../mappings/SS_Update_Amount_Saleorder_From_Saleorderupdate.md) - จาก `-` → `Saleorder`
- [SS_Update_Append_Saleorder_From_Saleorderupdate](../mappings/SS_Update_Append_Saleorder_From_Saleorderupdate.md) - จาก `-` → `Saleorder`
- [SS_Update_Append_Saleorder_From_Soupchangetable](../mappings/SS_Update_Append_Saleorder_From_Soupchangetable.md) - จาก `-` → `Saleorder`
- [SS_Update_Cancel_Saleorder_From_Saleorderupdate](../mappings/SS_Update_Cancel_Saleorder_From_Saleorderupdate.md) - จาก `-` → `Saleorder`
- [SS_Update_Posrv_Amount](../mappings/SS_Update_Posrv_Amount.md) - จาก `-` → `Posrv`
- [SS_Update_Rv_From_Rvvoid](../mappings/SS_Update_Rv_From_Rvvoid.md) - จาก `-` → `Rv`
- [SS_Update_Saleorder_By_Posrv](../mappings/SS_Update_Saleorder_By_Posrv.md) - จาก `-` → `Saleorder`
- [SS_Update_Saleorder_By_RV](../mappings/SS_Update_Saleorder_By_RV.md) - จาก `-` → `Saleorder`
- [SS_Update_Saleorder_From_Rvvoid](../mappings/SS_Update_Saleorder_From_Rvvoid.md) - จาก `-` → `Saleorder`
- [SS_Update_Saleorder_From_Saleorderupdate](../mappings/SS_Update_Saleorder_From_Saleorderupdate.md) - จาก `-` → `Saleorder`
- [SS_Update_Saleorder_PaymentStatus_From_Rv](../mappings/SS_Update_Saleorder_PaymentStatus_From_Rv.md) - จาก `-` → `Saleorder`
- [SS_Update_SalePricelist_From_SalePricelistUpdate](../mappings/SS_Update_SalePricelist_From_SalePricelistUpdate.md) - จาก `-` → `Salepricelist`
- [SS_Update_Tablematerial_Status_InUse](../mappings/SS_Update_Tablematerial_Status_InUse.md) - จาก `-` → `Tablematerial`
- [SS_Update_Tablematerial_Status_Notuse](../mappings/SS_Update_Tablematerial_Status_Notuse.md) - จาก `-` → `Tablematerial`
- [SUNINTERLOAN3_FILLTER_DOCUMENTITEM](../mappings/SUNINTERLOAN3_FILLTER_DOCUMENTITEM.md) - จาก `-` → `Suninterloan3`
- [SUNINTERLOAN4_FILLTER_DOCUMENTITEM](../mappings/SUNINTERLOAN4_FILLTER_DOCUMENTITEM.md) - จาก `-` → `Suninterloan4`
- [SURVEY_INTER_SET_CURRENUSER](../mappings/SURVEY_INTER_SET_CURRENUSER.md) - จาก `-` → `Surveyquestionsinter`
- [Undo_POSIB_importstatus](../mappings/Undo_POSIB_importstatus.md) - จาก `-` → `Posinbounddelivery`
- [undo_SaleOrder_importstatus](../mappings/undo_SaleOrder_importstatus.md) - จาก `-` → `Saleorder`
- [Undo_Update_Serialnumber_Serialstatus](../mappings/Undo_Update_Serialnumber_Serialstatus.md) - จาก `-` → `Serialnumberupdate`
- [Update_After_Create_Tranferstock](../mappings/Update_After_Create_Tranferstock.md) - จาก `-` → `Transferstock`
- [Update_Courseregist_trainingstatus_N](../mappings/Update_Courseregist_trainingstatus_N.md) - จาก `-` → `Courseregist`
- [Update_Courseregist_trainingstatus_N_2](../mappings/Update_Courseregist_trainingstatus_N_2.md) - จาก `-` → `Courseregist`
- [Update_Courseregist_trainingstatus_Y](../mappings/Update_Courseregist_trainingstatus_Y.md) - จาก `-` → `Courseregist`
- [Update_Courseregist_trainingstatus_Y_2](../mappings/Update_Courseregist_trainingstatus_Y_2.md) - จาก `-` → `Courseregist`
- [Update_DC_From_AP1_API](../mappings/Update_DC_From_AP1_API.md) - จาก `-` → `Doccontrol`
- [Update_DC_From_AR1_API](../mappings/Update_DC_From_AR1_API.md) - จาก `-` → `Doccontrol`
- [Update_DC_From_PO_AP1_UNDO](../mappings/Update_DC_From_PO_AP1_UNDO.md) - จาก `-` → `Doccontrol`
- [Update_DC_From_SO_AR1_UNDO](../mappings/Update_DC_From_SO_AR1_UNDO.md) - จาก `-` → `Doccontrol`
- [Update_delivery_status_PO_From_IB](../mappings/Update_delivery_status_PO_From_IB.md) - จาก `-` → `Po`
- [Update_Gltx_CreateBy](../mappings/Update_Gltx_CreateBy.md) - จาก `-` → `Gltx`
- [Update_Macost_from_GI](../mappings/Update_Macost_from_GI.md) - จาก `-` → `Gi`
- [Update_Macost_from_GR](../mappings/Update_Macost_from_GR.md) - จาก `-` → `Gr`
- [Update_Outbounddelivery_Stockstatus_By_Movement](../mappings/Update_Outbounddelivery_Stockstatus_By_Movement.md) - จาก `-` → `Outbounddelivery`
- [Update_Serialnumber_Serialstatus](../mappings/Update_Serialnumber_Serialstatus.md) - จาก `-` → `Serialnumberupdate`
- [update_taxinvoiceinfo_by_kyc](../mappings/update_taxinvoiceinfo_by_kyc.md) - จาก `-` → `Taxinvoiceinfo`
- [update_taxinvoiceinfo_by_pdpa](../mappings/update_taxinvoiceinfo_by_pdpa.md) - จาก `-` → `Taxinvoiceinfo`
- [Update_TSO_ISSUE_RECEIVE_QTY](../mappings/Update_TSO_ISSUE_RECEIVE_QTY.md) - จาก `-` → `Transferstock`
- [updateManpowerreplace1](../mappings/updateManpowerreplace1.md) - จาก `-` → `Manpowerreplace`
- [updateManpowerreplace2](../mappings/updateManpowerreplace2.md) - จาก `-` → `Manpowerreplace`
- [updateManpowerrequest1](../mappings/updateManpowerrequest1.md) - จาก `-` → `Manpowerrequest`
- [updateManpowerrequest2](../mappings/updateManpowerrequest2.md) - จาก `-` → `Manpowerrequest`
- [UpdatePOSOB_internal_depstatus_vat](../mappings/UpdatePOSOB_internal_depstatus_vat.md) - จาก `-` → `Posoutbounddelivery`
- [UpdateTimeAttendance](../mappings/UpdateTimeAttendance.md) - จาก `-` → `Timeattendance`
