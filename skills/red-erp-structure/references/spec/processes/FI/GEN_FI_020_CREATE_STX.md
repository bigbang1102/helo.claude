# BP GEN_FI_020_CREATE_STX

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_020_CREATE_STX.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_020_CREATE_STX [null]
  [1] create STX | act=newFrom | src=AR3([INITIAL]) | scr=AR3/create | ejb=ArFacade.create
  [3] confirm | act=confirm | src=AR3(redo_stx) | scr=/ | ejb=ArFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_FTM_003_AR_CREATE_STX_redo

```
action-handler-ejbs name=GEN_FI_FTM_003_AR_CREATE_STX_redo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_STX_BY_AR","SalestaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "salestaxinvoice") && $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") && ::RED:DATAFROM::.getProperty("ReferenceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0 && (::RED:DATAFROM::.getDouble("arap_netamount_after_vat")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M03")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M09")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M14")>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=createSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")}
      process ⇒ $P..{"state_2",new String("wait_ar")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_008_Sales_TaxInvoice")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createSTX"} != null && $F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")}.getProperty("txNo") != null && $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") && ::RED:DATAFROM::.getProperty("ReferenceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0 && (::RED:DATAFROM::.getDouble("arap_netamount_after_vat")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M03")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M09")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M14")>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createflowSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_SET_INVOICE_RV_FROM_AP","ArFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createSTX"} != null && $F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")}.getProperty("txNo") != null && $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") && ::RED:DATAFROM::.getProperty("ReferenceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0 && (::RED:DATAFROM::.getDouble("arap_netamount_after_vat")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M03")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M09")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M14")>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_invoiceItem_AR
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createSTX condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "salestaxinvoice") [AND] $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") [AND] [RT]returnactionmain[ERT].getProperty("ReferenceItem").size()>0 [AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 [AND] ([RT]returnactionmain[ERT].getDouble("arap_netamount_after_vat")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M03")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M09")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M14")>0) facade=SalestaxinvoiceFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_STX_BY_AR[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createflowSTX condition=[RTV]createSTX[ERTV] != null [AND] [RT]createSTX[ERT].getProperty("txNo") != null [AND] $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") [AND] [RT]returnactionmain[ERT].getProperty("ReferenceItem").size()>0 [AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 [AND] ([RT]returnactionmain[ERT].getDouble("arap_netamount_after_vat")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M03")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M09")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M14")>0) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#wait_ar$*$bpName#string#Const#GEN_FI_008_Sales_TaxInvoice
  handler-ejb action=update actionname=update_invoiceItem_AR condition=[RTV]createSTX[ERTV] != null [AND] [RT]createSTX[ERT].getProperty("txNo") != null [AND] $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") [AND] [RT]returnactionmain[ERT].getProperty("ReferenceItem").size()>0 [AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 [AND] ([RT]returnactionmain[ERT].getDouble("arap_netamount_after_vat")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M03")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M09")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M14")>0) facade=ArFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_SET_INVOICE_RV_FROM_AP[RT]returnactionmain[ERT]
```

- mapping [GEN_PC_Create_STX_BY_AR](../../mappings/GEN_PC_Create_STX_BY_AR.md) - จาก `-` → `Salestaxinvoice`
- mapping [GEN_FI_P_SET_INVOICE_RV_FROM_AP](../../mappings/GEN_FI_P_SET_INVOICE_RV_FROM_AP.md) - จาก `-` → `Ar`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_020_CREATE_STX.xml`

```
bpbd-view
  businessprocess name=GEN_FI_020_CREATE_STX
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_020_CREATE_STX.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,300003
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_SUPER_FLOW` → flow 3,300003

