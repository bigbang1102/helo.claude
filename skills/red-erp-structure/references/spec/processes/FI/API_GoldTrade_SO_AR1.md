# BP API_GoldTrade_SO_AR1

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_GoldTrade_SO_AR1.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== API_GoldTrade_SO_AR1 [BTNC]
  [1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
  [2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
  [4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [7] ยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GoldTrade_API_Create_AR1_From_SO

```
action-handler-ejbs name=GoldTrade_API_Create_AR1_From_SO
  industry-sector ⇒ GoldTrade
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
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GoldTrade_Create_AR1_From_SO_API","ArFacade",$F.{"SaleorderFacade", $RETURN_EXEC.{"Update_SO"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_AR1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR1"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR1"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_FI_005_AR1")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR1"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR1"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_AR1
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Update_SO condition=![RT]returnactionmain[ERT].getString("parent_refdocno").equals("") facade=SaleorderFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("parent_refdocno")$*$model#model#setpredefinemodel#GEN_SD_UPDATE_SO_Settlement[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_AR1 facade=ArFacade parameter=model#model#setpredefinemodel#GoldTrade_Create_AR1_From_SO_API[RT]Update_SO[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_AR1 condition=[RTV]Create_AR1[ERTV] != null [AND] [RT]Create_AR1[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_AR1[ERT].getString("txType")$*$txNo#string#System#[RT]Create_AR1[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR1
```

- mapping [GEN_SD_UPDATE_SO_Settlement](../../mappings/GEN_SD_UPDATE_SO_Settlement.md) - จาก `-` → `Saleorder`
- mapping [GoldTrade_Create_AR1_From_SO_API](../../mappings/GoldTrade_Create_AR1_From_SO_API.md) - จาก `-` → `Ar`

## มุมมองเอกสารใน BP (bpbdview)

`API_GoldTrade_SO_AR1.xml`

```
bpbd-view
  businessprocess name=API_GoldTrade_SO_AR1
```

`API_GoldTrade_SO_AR1_NEW.xml`

```
bpbd-view
  businessprocess name=API_GoldTrade_SO_AR1_NEW
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_GoldTrade_SO_AR1.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,6,7,300009
- accept: roles `BS_by_system` → flow 2,6,7
- accept: roles `Super_SUPER_FLOW` → flow 1,2,6,7,300009

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `API_GoldTrade_SO_AR1.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

