# BP GEN_POS_004_changePOSOB

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_POS_004_changePOSOB.xml`
- โมดูล: POS

## ขั้นตอน (flow)

```
== GEN_POS_004_changePOSOB [null]
  [1] สร้างใบแก้ไขข้อมูลคู่ค้า | act=newFrom | src=CPOSOB([INITIAL]) | scr=CPOSOB/create | ejb=ChangeposoutbounddeliveryFacade.create
  [2] AutoConfirmCPOSOB | act=confirm | src=CPOSOB(new) | scr=/ | ejb=ChangeposoutbounddeliveryFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_POS_M_01_updateVatBusinesspartner_POSOB

```
action-handler-ejbs name=GEN_POS_M_01_updateVatBusinesspartner_POSOB
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("posob_txno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_POS_004_1_updateVatBusinesspartner_POSOB","PosoutbounddeliveryFacade",::RED:DATAFROM::.getProperty("posob_txno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PosoutbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_vat_businesspartner
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.getModel("PossalestaxinvoiceFacade","posob_txno="+::RED:DATAFROM::.getProperty("posob_txno")).getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_POS_003_update_POSIV_from_CPOSOB","PossalestaxinvoiceFacade",$F.getModel("PossalestaxinvoiceFacade","posob_txno="+::RED:DATAFROM::.getProperty("posob_txno")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, " select a.taxinvoice_txno from posoutbounddeliveryposoutbounddelivery a inner join possalestaxinvoicepossalestaxinvoice b on a.taxinvoice_txno=b.txno where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("posob_txno")) ,"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PossalestaxinvoiceFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update_POSIV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_POS_002_autoCreate_POSIV_from_CPOSOB","PossalestaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, " select a.taxinvoice_txno from posoutbounddeliveryposoutbounddelivery a inner join possalestaxinvoicepossalestaxinvoice b on a.taxinvoice_txno=b.txno where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("posob_txno")) ,"").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PossalestaxinvoiceFacade action=create parameter-list=model_3 orderno=4 returnkey=create_POSIV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"PossalestaxinvoiceFacade", $RETURN_EXEC.{"create_POSIV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"PossalestaxinvoiceFacade", $RETURN_EXEC.{"create_POSIV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_POS_005_POSIV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"create_POSIV"} != null && $F.{"PossalestaxinvoiceFacade", $RETURN_EXEC.{"create_POSIV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateNewPI_POSIV
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_vat_businesspartner facade=PosoutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("posob_txno")$*$model#model#setpredefinemodel#GEN_POS_004_1_updateVatBusinesspartner_POSOB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_POSIV condition=red.util.script.REDScriptCalculate.getQueryData($F, " select a.taxinvoice_txno from posoutbounddeliveryposoutbounddelivery a inner join possalestaxinvoicepossalestaxinvoice b on a.taxinvoice_txno=b.txno where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("posob_txno")) ,"").size()>0 facade=PossalestaxinvoiceFacade parameter=oldTxNo#String#System#$F.getModel("PossalestaxinvoiceFacade","posob_txno="+[RT]returnactionmain[ERT].getProperty("posob_txno")).getString("txNo")$*$model#model#setpredefinemodel#GEN_POS_003_update_POSIV_from_CPOSOB[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=create_POSIV condition=red.util.script.REDScriptCalculate.getQueryData($F, " select a.taxinvoice_txno from posoutbounddeliveryposoutbounddelivery a inner join possalestaxinvoicepossalestaxinvoice b on a.taxinvoice_txno=b.txno where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("posob_txno")) ,"").size()==0 facade=PossalestaxinvoiceFacade parameter=model#model#setpredefinemodel#GEN_POS_002_autoCreate_POSIV_from_CPOSOB[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_POSIV condition=[RTV]create_POSIV[ERTV] != null [AND] [RT]create_POSIV[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]create_POSIV[ERT].getString("txType")$*$txNo#string#System#[RT]create_POSIV[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_POS_005_POSIV
```

- mapping [GEN_POS_004_1_updateVatBusinesspartner_POSOB](../../mappings/GEN_POS_004_1_updateVatBusinesspartner_POSOB.md) - จาก `-` → `Posoutbounddelivery`
- mapping [GEN_POS_003_update_POSIV_from_CPOSOB](../../mappings/GEN_POS_003_update_POSIV_from_CPOSOB.md) - จาก `-` → `Possalestaxinvoice`
- mapping [GEN_POS_002_autoCreate_POSIV_from_CPOSOB](../../mappings/GEN_POS_002_autoCreate_POSIV_from_CPOSOB.md) - จาก `-` → `Possalestaxinvoice`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_POS_004_changePOSOB.xml`

```
bpbd-view
  businessprocess name=GEN_POS_004_changePOSOB
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_POS_004_changePOSOB.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300003
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_GEN_POS_004_changePOSOB_A1` → flow 300003,1
- accept: roles `Super_GEN_POS_004_changePOSOB_A2` → flow 300003,2
- accept: roles `Super_SUPER_FLOW` → flow 1,300003,2

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_POS_004_changePOSOB.xml`
- accept: roles `Super_GEN_POS_004_changePOSOB_A1` → flow 300003,1
- accept: roles `Super_SUPER_FLOW` → flow 300003,1

