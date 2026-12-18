# BP API_GoldTrade_PO_AP1_Deposit

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_GoldTrade_PO_AP1_Deposit.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== API_GoldTrade_PO_AP1_Deposit [BTNC]
  [1] สร้างใบสั่งซื้อ API | act=newFrom | src=PO([INITIAL]) | scr=PO/create | ejb=PoFacade.create
  [2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=PO(new) | scr=/ | ejb=PoFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
  [4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=PO(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new),DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [7] ยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(wait) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
  [5] สร้างใบเบิกสินค้ารับฝาก (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList,DoccontrolFacade.update
  [8] สร้างใบรับสินค้า (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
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

### GoldTrade_API_Create_GI_From_PO_Deposit

```
action-handler-ejbs name=GoldTrade_API_Create_GI_From_PO_Deposit
  industry-sector ⇒ GoldTrade
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GoldTrade_API_Create_GI_From_PO_Deposit","GiFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_GI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("GiFacade","parent_refdocno="+::RED:DATAFROM::.getProperty("parent_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("TRADE_MM_001_GI")}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, a.status from gigi a where a.parent_refdocno=" + red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("parent_refdocno")) + " and a.status <> " + red.kernel.dao.SQLTools.SQLString("cancel"), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=ChangeStateNewPI_GI
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_GI facade=GiFacade parameter=model#model#setpredefinemodel#GoldTrade_API_Create_GI_From_PO_Deposit[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateNewPI_GI condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, a.status from gigi a where a.parent_refdocno=" + red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("parent_refdocno")) + " and a.status <> " + red.kernel.dao.SQLTools.SQLString("cancel"), "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GiFacade","parent_refdocno="+[RT]returnactionmain[ERT].getProperty("parent_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#TRADE_MM_001_GI
```

- mapping [GoldTrade_API_Create_GI_From_PO_Deposit](../../mappings/GoldTrade_API_Create_GI_From_PO_Deposit.md) - จาก `-` → `Gi`

### GoldTrade_API_Create_IB_From_PO_Deposit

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

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_IB facade=InbounddeliveryFacade parameter=model#model#setpredefinemodel#GoldTrade_API_Create_IB_From_PO_Deposit[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=ChangeStateNewPI_IB condition=red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, a.status from inbounddeliveryinbounddelivery a where a.flow_refdocno=" + red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("parent_refdocno")) + " and a.status <> " + red.kernel.dao.SQLTools.SQLString("cancel"), "").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("InbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("parent_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_PC_005
```

- mapping [GoldTrade_API_Create_IB_From_PO_Deposit](../../mappings/GoldTrade_API_Create_IB_From_PO_Deposit.md) - จาก `-` → `Inbounddelivery`

## มุมมองเอกสารใน BP (bpbdview)

`API_GoldTrade_PO_AP1_Deposit.xml`

```
bpbd-view
  businessprocess name=API_GoldTrade_PO_AP1_Deposit
```

`API_GoldTrade_PO_AP1_Deposit_NEW.xml`

```
bpbd-view
  businessprocess name=API_GoldTrade_PO_AP1_Deposit_NEW
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_GoldTrade_PO_AP1_Deposit.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,6,7,5,8,300007,300009,3000011,3000012,3000013
- accept: roles `BS_by_system` → flow 2,6,7,5,8
- accept: roles `Super_SUPER_FLOW` → flow 1,2,6,7,5,8,300007,300009,3000011,3000012,3000013

