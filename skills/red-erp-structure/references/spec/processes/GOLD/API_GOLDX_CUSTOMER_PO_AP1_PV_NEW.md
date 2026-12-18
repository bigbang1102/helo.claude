# BP API_GOLDX_CUSTOMER_PO_AP1_PV_NEW

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_GOLDX_CUSTOMER_PO_AP1_PV_NEW.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== API_GOLDX_CUSTOMER_PO_AP1_PV_NEW [null]
  [1] สร้างใบสั่งซื้อ API | act=newFrom | src=PO([INITIAL]) | scr=PO/create | ejb=PoFacade.create
  [3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
  [4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [5] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [6] รอยืนยันใบบันทึกเจ้าหนี้ | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] สร้างใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [8] ยืนยันใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### MatchOrder_API_Create_AP1_From_PO

```
action-handler-ejbs name=MatchOrder_API_Create_AP1_From_PO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("parent_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_UPDATE_PO_Settlement","PoFacade",::RED:DATAFROM::.getString("parent_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ !::RED:DATAFROM::.getString("parent_refdocno").equals("")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Update_PO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("MatchOrder_Create_AP1_From_PO_API","ApFacade",$F.{"PoFacade", $RETURN_EXEC.{"Update_PO"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_AP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("Update_DC_From_AP","DoccontrolFacade",::RED:DATAFROM::.getString("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP1"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP1"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP1"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DoccontrolFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_dc_ap_txno
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP1"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP1"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_001_AP1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP1"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP1"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_AP1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_PO condition=![RT]returnactionmain[ERT].getString("parent_refdocno").equals("") facade=PoFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("parent_refdocno")$*$model#model#setpredefinemodel#GEN_PC_UPDATE_PO_Settlement[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_AP1 facade=ApFacade parameter=model#model#setpredefinemodel#MatchOrder_Create_AP1_From_PO_API[RT]Update_PO[ERT]
  handler-ejb action=update actionname=update_dc_ap_txno condition=[RTV]Create_AP1[ERTV] != null [AND] [RT]Create_AP1[ERT].getProperty("txNo") != null facade=DoccontrolFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#Update_DC_From_AP[RT]Create_AP1[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_AP1 condition=[RTV]Create_AP1[ERTV] != null [AND] [RT]Create_AP1[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_AP1[ERT].getString("txType")$*$txNo#string#System#[RT]Create_AP1[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_001_AP1
```

- mapping [GEN_PC_UPDATE_PO_Settlement](../../mappings/GEN_PC_UPDATE_PO_Settlement.md) - จาก `-` → `Po`
- mapping [MatchOrder_Create_AP1_From_PO_API](../../mappings/MatchOrder_Create_AP1_From_PO_API.md) - จาก `-` → `Ap`
- mapping [Update_DC_From_AP](../../mappings/Update_DC_From_AP.md) - จาก `-` → `Doccontrol`

### GOLDX_TRADE_M_002_CREATE_GR_C

```
action-handler-ejbs name=GOLDX_TRADE_M_002_CREATE_GR_C
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("parent_refdocno")}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=getWFDIReferenceList parameter-list=oldTxNo_1 orderno=2 returnkey=Load_PO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GOLDX_TRADE_P_002_CREATE_GR_C","GrFacade",$F.{"PoFacade", $RETURN_EXEC.{"Load_PO"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_PO"} != null && $F.{"PoFacade", $RETURN_EXEC.{"Load_PO"}.getProperty("refTxNo")}.getProperty("txNo") != null[CON]$RETURN_EXEC.{"Load_PO"} != null && $F.{"PoFacade", $RETURN_EXEC.{"Load_PO"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_GR_C
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GrFacade", $RETURN_EXEC.{"Create_GR_C"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_19_13_Update_GR_AfterCreate","GrFacade",$F.{"GrFacade", $RETURN_EXEC.{"Create_GR_C"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GrFacade", $RETURN_EXEC.{"Create_GR_C"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_GR_C"} != null && $F.{"GrFacade", $RETURN_EXEC.{"Create_GR_C"}.getProperty("refTxNo")}.getProperty("txNo") != null[CON]$RETURN_EXEC.{"Create_GR_C"} != null && $F.{"GrFacade", $RETURN_EXEC.{"Create_GR_C"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"GrFacade", $RETURN_EXEC.{"Create_GR_C"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"GrFacade", $RETURN_EXEC.{"Create_GR_C"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_MM_001_GR")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_GR_C"} != null && $F.{"GrFacade", $RETURN_EXEC.{"Create_GR_C"}.getProperty("refTxNo")}.getProperty("txNo") != null[CON]$RETURN_EXEC.{"Create_GR_C"} != null && $F.{"GrFacade", $RETURN_EXEC.{"Create_GR_C"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_GR
```

stringlist:
```
handler-ejbs
  handler-ejb action=getWFDIReferenceList actionname=Load_PO condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") facade=PoFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("parent_refdocno")
  handler-ejb action=create actionname=Create_GR_C condition=[RTV]Load_PO[ERTV] != null [AND] [RT]Load_PO[ERT].getProperty("txNo") != null[CON][RTV]Load_PO[ERTV] != null [AND] [RT]Load_PO[ERT].getProperty("txNo") != null facade=GrFacade parameter=model#model#setpredefinemodel#GOLDX_TRADE_P_002_CREATE_GR_C[RT]Load_PO[ERT]
  handler-ejb action=update actionname=afterCreate condition=[RTV]Create_GR_C[ERTV] != null [AND] [RT]Create_GR_C[ERT].getProperty("txNo") != null[CON][RTV]Create_GR_C[ERTV] != null [AND] [RT]Create_GR_C[ERT].getProperty("txNo") != null facade=GrFacade parameter=oldTxNo#String#System#[RT]Create_GR_C[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_13_Update_GR_AfterCreate[RT]Create_GR_C[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_GR condition=[RTV]Create_GR_C[ERTV] != null [AND] [RT]Create_GR_C[ERT].getProperty("txNo") != null[CON][RTV]Create_GR_C[ERTV] != null [AND] [RT]Create_GR_C[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_GR_C[ERT].getString("txType")$*$txNo#string#System#[RT]Create_GR_C[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_001_GR
```

- mapping [GOLDX_TRADE_P_002_CREATE_GR_C](../../mappings/GOLDX_TRADE_P_002_CREATE_GR_C.md) - จาก `-` → `Gr`
- mapping [F_19_13_Update_GR_AfterCreate](../../mappings/F_19_13_Update_GR_AfterCreate.md) - จาก `-` → `Gr`

### Create_PV_From_AP_API_GoldxNetting

```
action-handler-ejbs name=Create_PV_From_AP_API_GoldxNetting
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_API_IB_LOAD_AP3","ApFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_AP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("Create_PV_From_AP_API_GoldxNetting","PvFacade",$F.{"ApFacade", $RETURN_EXEC.{"Load_AP1"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AP1"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Load_AP1"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApFacade", $RETURN_EXEC.{"Load_AP1"}.getProperty("refTxNo")}.getProperty("status").equals("success")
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
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_002_PV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_PV"} != null && $F.{"PvFacade", $RETURN_EXEC.{"Create_PV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_PV
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Load_AP1 facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("flow_refdocno")$*$model#model#setpredefinemodel#GEN_API_IB_LOAD_AP3[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_PV condition=[RTV]Load_AP1[ERTV] != null [AND] [RT]Load_AP1[ERT].getProperty("txNo") != null  [AND] ![RT]Load_AP1[ERT].getProperty("status").equals("success") facade=PvFacade parameter=model#model#setpredefinemodel#Create_PV_From_AP_API_GoldxNetting[RT]Load_AP1[ERT]
  handler-ejb action=update actionname=afterCreate condition=[RTV]Create_PV[ERTV] != null [AND] [RT]Create_PV[ERT].getProperty("txNo") != null facade=PvFacade parameter=oldTxNo#String#System#[RT]Create_PV[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_Update_AfterUpdate_Create_PV[RT]Create_PV[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_PV condition=[RTV]Create_PV[ERTV] != null [AND] [RT]Create_PV[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_PV[ERT].getString("txType")$*$txNo#string#System#[RT]Create_PV[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_002_PV
```

- mapping [GEN_API_IB_LOAD_AP3](../../mappings/GEN_API_IB_LOAD_AP3.md) - จาก `-` → `Ap`
- mapping [Create_PV_From_AP_API_GoldxNetting](../../mappings/Create_PV_From_AP_API_GoldxNetting.md) - จาก `-` → `Pv`
- mapping [GEN_FI_Update_AfterUpdate_Create_PV](../../mappings/GEN_FI_Update_AfterUpdate_Create_PV.md) - จาก `-` → `Pv`

## มุมมองเอกสารใน BP (bpbdview)

`API_GOLDX_CUSTOMER_PO_AP1_PV_NEW.xml`

```
bpbd-view
  businessprocess name=API_GOLDX_CUSTOMER_PO_AP1_PV_NEW
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_GOLDX_CUSTOMER_PO_AP1_PV_NEW.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,5,7,8,300008,300009
- accept: roles `BS_by_system` → flow 3,5,7,8

