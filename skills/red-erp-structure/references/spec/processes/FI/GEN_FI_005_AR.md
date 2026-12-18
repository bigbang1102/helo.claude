# BP GEN_FI_005_AR

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_005_AR.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_005_AR [General]
  [1] สร้างใบตั้งลูกหนี้ | act=newFrom | src=AR([INITIAL]),IB(active1)@GEN_PC_005,SO(active2)@GEN_SD_001,SO(active2AR)@GEN_SD_001,SO(active2ARC)@GEN_SD_001,SO(active3)@GEN_SD_001,SO(active3AR)@GEN_SD_001,SO(active3AP)@GEN_SD_001,OB(active1)@GEN_SD_002,OB(active1AR)@GEN_SD_002,OB(active2)@GEN_SD_002,OB(active2AP)@GEN_SD_002,SO(active3ARC)@GEN_SD_001,IB(active1AP)@GEN_PC_005,IB(active1AP_R)@GEN_PC_005,IB(active1AP_RC)@GEN_PC_005 | scr=AR/create | ejb=ArFacade.create
  [2] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR(new) | scr=/ | ejb=ArFacade.getWFDIReferenceList
  [4] ยืนยันใบตั้งลูกหนี้ | act=confirm | src=AR(wait) | scr=/ | ejb=ArFacade.getWFDIReferenceList
  [5] รอปรับปรุงลูกหนี้ | act=waitstate | src=AR(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] รอบันทึกใบกำกับภาษี | act=waitstate | src=AR(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] รอบันทึกรายการลงบัญชี | act=waitstate | src=AR(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [8] บันทึกรายตัว | act=waitstate | src=AR(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [10] แก้ไขใบตั้งลูกหนี้ | act=update | src=AR(wait) | scr=AR/create | ejb=ArFacade.update
  [9] ปิดใบตั้งลูกหนี้ | act=confirm | src=AR(active1) | scr=/ | ejb=ArFacade.getWFDIReferenceList
  [11] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AR(active1) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_FTM_003_AR_CREATE_STX

```
action-handler-ejbs name=GEN_FI_FTM_003_AR_CREATE_STX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_STX_BY_AR","SalestaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.plugin.core.CoreFunction.checkNotCreateChild(::RED:DATAFROM::, "salestaxinvoice,gltx") && $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") && ::RED:DATAFROM::.getProperty("ReferenceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0 && (::RED:DATAFROM::.getDouble("arap_netamount_after_vat")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M03")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M09")>0 || ::RED:DATAFROM::.getString("flow_refdocno").indexOf("M14")>0)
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
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("F_65_08_Update_AdjustVat_STX","SalestaxinvoiceFacade",$F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"SalestaxinvoiceFacade", $RETURN_EXEC.{"createSTX"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=adjust_vat
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createSTX condition=red.plugin.core.CoreFunction.checkNotCreateChild([RT]returnactionmain[ERT], "salestaxinvoice,gltx") [AND] $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") [AND] [RT]returnactionmain[ERT].getProperty("ReferenceItem").size()>0 [AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 [AND] ([RT]returnactionmain[ERT].getDouble("arap_netamount_after_vat")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M03")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M09")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M14")>0) facade=SalestaxinvoiceFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_STX_BY_AR[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createflowSTX condition=[RTV]createSTX[ERTV] != null [AND] [RT]createSTX[ERT].getProperty("txNo") != null [AND] $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") [AND] [RT]returnactionmain[ERT].getProperty("ReferenceItem").size()>0 [AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 [AND] ([RT]returnactionmain[ERT].getDouble("arap_netamount_after_vat")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M03")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M09")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M14")>0) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("SalestaxinvoiceFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","$ITEM.getProperty(\"status\").equals(\"\")")$*$state#string#Const#wait_ar$*$bpName#string#Const#GEN_FI_008_Sales_TaxInvoice
  handler-ejb action=update actionname=update_invoiceItem_AR condition=[RTV]createSTX[ERTV] != null [AND] [RT]createSTX[ERT].getProperty("txNo") != null [AND] $VG.getString("GEN_FI_005_AR_AUTO_CREATE_STX").equals("Y") [AND] [RT]returnactionmain[ERT].getProperty("ReferenceItem").size()>0 [AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 [AND] ([RT]returnactionmain[ERT].getDouble("arap_netamount_after_vat")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M03")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M09")>0 [OR] [RT]returnactionmain[ERT].getString("flow_refdocno").indexOf("M14")>0) facade=ArFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_SET_INVOICE_RV_FROM_AP[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=adjust_vat condition=false facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#[RT]createSTX[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_65_08_Update_AdjustVat_STX[RT]createSTX[ERT]
```

- mapping [GEN_PC_Create_STX_BY_AR](../../mappings/GEN_PC_Create_STX_BY_AR.md) - จาก `-` → `Salestaxinvoice`
- mapping [GEN_FI_P_SET_INVOICE_RV_FROM_AP](../../mappings/GEN_FI_P_SET_INVOICE_RV_FROM_AP.md) - จาก `-` → `Ar`
- mapping [F_65_08_Update_AdjustVat_STX](../../mappings/F_65_08_Update_AdjustVat_STX.md) - จาก `-` → `Salestaxinvoice`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_005_AR.xml`

```
bpbd-view
  businessprocess name=GEN_FI_005_AR
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_005_AR.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,4,10,9
- accept: roles `BS_by_system` → flow 2

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_005_AR.xml`
- accept: roles `Super_SUPER_FLOW` → flow 2,4

