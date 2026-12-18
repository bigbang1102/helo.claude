# BP API_MatchOrder_PO_AP1

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_MatchOrder_PO_AP1.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== API_MatchOrder_PO_AP1 [null]
  [1] สร้างใบสั่งซื้อ API | act=newFrom | src=PO([INITIAL]) | scr=PO/create | ejb=PoFacade.create
  [3] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
  [4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [5] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [6] ยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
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

## มุมมองเอกสารใน BP (bpbdview)

`API_MatchOrder_PO_AP1.xml`

```
bpbd-view
  businessprocess name=API_MatchOrder_PO_AP1
```

`API_MatchOrder_PO_AP1_NEW.xml`

```
bpbd-view
  businessprocess name=API_MatchOrder_PO_AP1_NEW
```

`API_MatchOrder_PO_AP1_UNDO.xml`

```
bpbd-view
  businessprocess name=API_MatchOrder_PO_AP1_UNDO
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_MatchOrder_PO_AP1.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,5,6,300008,300009
- accept: roles `BS_by_system` → flow 3,5,6

