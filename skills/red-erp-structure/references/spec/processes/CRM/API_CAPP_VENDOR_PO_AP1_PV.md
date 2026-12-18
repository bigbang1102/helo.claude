# BP API_CAPP_VENDOR_PO_AP1_PV

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_CAPP_VENDOR_PO_AP1_PV.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== API_CAPP_VENDOR_PO_AP1_PV [BTNC]
  [1] สร้างใบสั่งซื้อ API | act=create | src=PO001([INITIAL]) | scr=PO001/create | ejb=PoFacade.create
  [2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
  [4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [7] ยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
  [5] สร้างใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [8] ยืนยันใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GoldTrade_API_Create_AP1_From_PO

```
action-handler-ejbs name=GoldTrade_API_Create_AP1_From_PO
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
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GoldTrade_Create_AP1_From_PO_API","ApFacade",$F.{"PoFacade", $RETURN_EXEC.{"Update_PO"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_AP1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP1"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP1"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_FI_001_AP1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP1"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP1"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_AP1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_PO condition=![RT]returnactionmain[ERT].getString("parent_refdocno").equals("") facade=PoFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("parent_refdocno")$*$model#model#setpredefinemodel#GEN_PC_UPDATE_PO_Settlement[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_AP1 facade=ApFacade parameter=model#model#setpredefinemodel#GoldTrade_Create_AP1_From_PO_API[RT]Update_PO[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_AP1 condition=[RTV]Create_AP1[ERTV] != null [AND] [RT]Create_AP1[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_AP1[ERT].getString("txType")$*$txNo#string#System#[RT]Create_AP1[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_001_AP1
```

- mapping [GEN_PC_UPDATE_PO_Settlement](../../mappings/GEN_PC_UPDATE_PO_Settlement.md) - จาก `-` → `Po`
- mapping [GoldTrade_Create_AP1_From_PO_API](../../mappings/GoldTrade_Create_AP1_From_PO_API.md) - จาก `-` → `Ap`

### NAPP_TRADE_001_CREATE_PV

```
action-handler-ejbs name=NAPP_TRADE_001_CREATE_PV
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
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("NAPP_FI_P_autoCreate_PV_by_AP","PvFacade",$F.{"ApFacade", $RETURN_EXEC.{"Load_AP1"}.getProperty("refTxNo")},$F,$P)}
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
  handler-ejb action=create actionname=Create_PV condition=[RTV]Load_AP1[ERTV] != null [AND] [RT]Load_AP1[ERT].getProperty("txNo") != null  [AND] ![RT]Load_AP1[ERT].getProperty("status").equals("success") facade=PvFacade parameter=model#model#setpredefinemodel#NAPP_FI_P_autoCreate_PV_by_AP[RT]Load_AP1[ERT]
  handler-ejb action=update actionname=afterCreate condition=[RTV]Create_PV[ERTV] != null [AND] [RT]Create_PV[ERT].getProperty("txNo") != null facade=PvFacade parameter=oldTxNo#String#System#[RT]Create_PV[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_Update_AfterUpdate_Create_PV[RT]Create_PV[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_PV condition=[RTV]Create_PV[ERTV] != null [AND] [RT]Create_PV[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_PV[ERT].getString("txType")$*$txNo#string#System#[RT]Create_PV[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_002_PV
```

- mapping [GEN_API_IB_LOAD_AP3](../../mappings/GEN_API_IB_LOAD_AP3.md) - จาก `-` → `Ap`
- mapping [NAPP_FI_P_autoCreate_PV_by_AP](../../mappings/NAPP_FI_P_autoCreate_PV_by_AP.md) - จาก `-` → `Pv`
- mapping [GEN_FI_Update_AfterUpdate_Create_PV](../../mappings/GEN_FI_Update_AfterUpdate_Create_PV.md) - จาก `-` → `Pv`

## มุมมองเอกสารใน BP (bpbdview)

`API_CAPP_VENDOR_PO_AP1_PV.xml`

```
bpbd-view
  businessprocess name=API_CAPP_VENDOR_PO_AP1_PV
```

`API_CAPP_VENDOR_PO_AP1_PV_NEW.xml`

```
bpbd-view
  businessprocess name=API_CAPP_VENDOR_PO_AP1_PV_NEW
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_CAPP_VENDOR_PO_AP1_PV.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,6,7,5,8,300008,300007,3000012
- accept: roles `BS_by_system` → flow 2,6,7,5,8

