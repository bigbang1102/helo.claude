# BP API_GoldTrade_SO_AR7

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_GoldTrade_SO_AR7.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== API_GoldTrade_SO_AR7 [BTNC]
  [1] สร้างใบสั่งขาย API | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=SaleorderFacade.create
  [2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=SO(new) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
  [4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] สร้างใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [7] ยืนยันใบบันทึกลูกหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GoldTrade_API_Create_AR7_From_SO

```
action-handler-ejbs name=GoldTrade_API_Create_AR7_From_SO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("parent_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GoldTrade_LOAD_SO_AR7","SaleorderFacade",::RED:DATAFROM::.getString("parent_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_SO
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GoldTrade_Create_AR7_From_SO_API","ArFacade",$F.{"SaleorderFacade", $RETURN_EXEC.{"Load_SO"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_SO"} != null && $F.{"SaleorderFacade", $RETURN_EXEC.{"Load_SO"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_AR7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR7"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"ArFacade", $RETURN_EXEC.{"Create_AR7"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_FI_005_AR7")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AR7"} != null && $F.{"ArFacade", $RETURN_EXEC.{"Create_AR7"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_AR7
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Load_SO facade=SaleorderFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("parent_refdocno")$*$model#model#setpredefinemodel#GoldTrade_LOAD_SO_AR7[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_AR7 condition=[RTV]Load_SO[ERTV] != null [AND] [RT]Load_SO[ERT].getProperty("txNo") != null facade=ArFacade parameter=model#model#setpredefinemodel#GoldTrade_Create_AR7_From_SO_API[RT]Load_SO[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_AR7 condition=[RTV]Create_AR7[ERTV] != null [AND] [RT]Create_AR7[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_AR7[ERT].getString("txType")$*$txNo#string#System#[RT]Create_AR7[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_005_AR7
```

- mapping [GoldTrade_LOAD_SO_AR7](../../mappings/GoldTrade_LOAD_SO_AR7.md) - จาก `-` → `Saleorder`
- mapping [GoldTrade_Create_AR7_From_SO_API](../../mappings/GoldTrade_Create_AR7_From_SO_API.md) - จาก `-` → `Ar`

## มุมมองเอกสารใน BP (bpbdview)

`API_GoldTrade_SO_AR7.xml`

```
bpbd-view
  businessprocess name=API_GoldTrade_SO_AR7
```

`API_GoldTrade_SO_AR7_NEW.xml`

```
bpbd-view
  businessprocess name=API_GoldTrade_SO_AR7_NEW
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_GoldTrade_SO_AR7.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,6,7,300009
- accept: roles `BS_by_system` → flow 2,6,7
- accept: roles `Super_SUPER_FLOW` → flow 1,2,6,7,300009

