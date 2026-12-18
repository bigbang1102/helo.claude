# BP QUICK_PC_006_PV

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/QUICK_PC_006_PV.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== QUICK_PC_006_PV [null]
  [1] สร้างใบสั่งจ่าย | act=newFrom | src=QPV([INITIAL]),QPO(new1)@QUICK_PC_002_PO,QPO(new1_patial)@QUICK_PC_002_PO,QPO(active)@QUICK_PC_002_PO,QPO(active_patial)@QUICK_PC_002_PO,QPO(pv_patial)@QUICK_PC_002_PO,QPO(pv_success)@QUICK_PC_002_PO,QAP(new1)@QUICK_PC_003_AP,QAP(new1_patial)@QUICK_PC_003_AP,QAP(active)@QUICK_PC_003_AP,QAP(active_patial)@QUICK_PC_003_AP,QAP(pv_patial)@QUICK_PC_003_AP,QAP(pv_success)@QUICK_PC_003_AP,QPTX(new1)@QUICK_PC_004_TAXINVOICE,QPTX(new1_patial)@QUICK_PC_004_TAXINVOICE,QPTX(active)@QUICK_PC_004_TAXINVOICE,QPTX(active_patial)@QUICK_PC_004_TAXINVOICE,QPTX(pv_patial)@QUICK_PC_004_TAXINVOICE,QPTX(pv_success)@QUICK_PC_004_TAXINVOICE | scr=QPV/create | ejb=PvFacade.create
  [3] auto action | act=confirm | src=QPV(new) | scr=/ | ejb=PvFacade.getWFDIReferenceList
  [4] บันทึกการแก้ไข | act=update | src=QPV(new1),QPV(new1) | scr=QPV/create | ejb=PvFacade.update
  [5] ปิดใบสั่งจ่าย | act=confirm | src=QPV(new1) | scr=/ | ejb=PvFacade.getWFDIReferenceList
  [15] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QPV(new1) | scr=/ | ejb=PvFacade.getWFDIReferenceList
  [16] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QPV(new1) | scr=/ | ejb=PvFacade.getWFDIReferenceList
  [6] ส่งอนุมัติ | act=waitstate | src=QPV(new1) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] อนุมัติใบสั่งจ่าย | act=confirm | src=QPV(wait) | scr=/ | ejb=PvFacade.getWFDIReferenceList
  [8] ไม่อนุมัติใบสั่งจ่าย | act=confirm | src=QPV(wait) | scr=/ | ejb=PvFacade.getWFDIReferenceList
  [9] ส่งคืนแก้ไข | act=confirm | src=QPV(wait) | scr=/ | ejb=PvFacade.getWFDIReferenceList
  [10] ปิดใบสั่งจ่าย | act=confirm | src=QPV(active) | scr=/ | ejb=PvFacade.getWFDIReferenceList
  [11] New Patial | act=waitstate | src=QPV(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [12] Approve Patial | act=waitstate | src=QPV(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [13] ปิดใบสั่งจ่าย | act=confirm | src=QPV(new1_patial) | scr=/ | ejb=PvFacade.getWFDIReferenceList
  [14] ปิดใบสั่งจ่าย | act=confirm | src=QPV(active_patial) | scr=/ | ejb=PvFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### QPV_M_001_update_status_PO

```
action-handler-ejbs name=QPV_M_001_update_status_PO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")==0")}
      process ⇒ $P..{"state_1",new String("pv_success")}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=CHANGE_STATE_PO_to_pv_success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0")}
      process ⇒ $P..{"state_2",new String("pv_patial")}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=CHANGE_STATE_PO_to_pv_patial
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_PO_to_pv_success condition=false [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")==0")$*$state#string#Const#pv_success
  handler-ejb action=changeStateWFDIList actionname=CHANGE_STATE_PO_to_pv_patial condition=false [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPO") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"PoFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"billing_status\")!=0")$*$state#string#Const#pv_patial
```


### QPV_M_002_update_AP

```
action-handler-ejbs name=QPV_M_002_update_AP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("QPV_P_013_Update_QAP_From_QPV","ApFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("QAP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_ap
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")}
      process ⇒ $P..{"state_2",new String("pv_success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("QAP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changeStateAP_to_pv_success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_3",new String("pv_patial")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("QAP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=changeStateAP_to_pv_patial
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_ap condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("QAP") facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#QPV_P_013_Update_QAP_From_QPV[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeStateAP_to_pv_success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("QAP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==0")$*$state#string#Const#pv_success
  handler-ejb action=changeStateWFDIList actionname=changeStateAP_to_pv_patial condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("QAP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#pv_patial
```

- mapping [QPV_P_013_Update_QAP_From_QPV](../../mappings/QPV_P_013_Update_QAP_From_QPV.md) - จาก `-` → `Ap`

### QPV_M_003_update_PTX

```
action-handler-ejbs name=QPV_M_003_update_PTX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("QPV_P_014_Update_QPTX_From_QPV","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("QPTX")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_ptx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_status\")==0")}
      process ⇒ $P..{"state_2",new String("pv_success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("QPTX")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=changeStatePTX_to_pv_success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_status\")!=0")}
      process ⇒ $P..{"state_3",new String("pv_patial")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("QPTX")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=changeStatePTX_to_pv_patial
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_ptx condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("QPTX") facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\")")$*$model#model#setpredefinemodel#QPV_P_014_Update_QPTX_From_QPV[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=changeStatePTX_to_pv_success condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("QPTX") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_status\")==0")$*$state#string#Const#pv_success
  handler-ejb action=changeStateWFDIList actionname=changeStatePTX_to_pv_patial condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("QPTX") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_status\")!=0")$*$state#string#Const#pv_patial
```

- mapping [QPV_P_014_Update_QPTX_From_QPV](../../mappings/QPV_P_014_Update_QPTX_From_QPV.md) - จาก `-` → `Purchasetaxinvoice`

### QPV_M_004_create_WHT

```
action-handler-ejbs name=QPV_M_004_create_WHT
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("QPV_P_019_Create_Taxtx_BY_PV","TaxtxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (!$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) && ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TaxtxFacade action=create parameter-list=model_1 orderno=2 returnkey=createWHT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("TaxtxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("QUICK_PC_007_TAXTX")}
    and-condition
      condition ⇒ (!$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) && ::RED:DATAFROM::.getProperty("WitholdingTaxItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createflowWHT
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createWHT condition=(!$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) [AND] [RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").size()>0 facade=TaxtxFacade parameter=model#model#setpredefinemodel#QPV_P_019_Create_Taxtx_BY_PV[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createflowWHT condition=(!$VG.getString("GEN_FI_CREATE_WHT_CONFIRM").equals("Y")) [AND] [RT]returnactionmain[ERT].getProperty("WitholdingTaxItem").size()>0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("TaxtxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#QUICK_PC_007_TAXTX
```

- mapping [QPV_P_019_Create_Taxtx_BY_PV](../../mappings/QPV_P_019_Create_Taxtx_BY_PV.md) - จาก `-` → `Taxtx`

### QGL_M_001_CreateGL

```
action-handler-ejbs name=QGL_M_001_CreateGL
  industry-sector ⇒ QUICK
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("QGL_P_001_CreateGL","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ((Models)$P.getProperty("model").getProperty("GLAccountItem")).size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("QGL_P_002_CreateGL_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("QUICK_AC_001_GLTX")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=toFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_Gltx condition=((Models)$P.getProperty("model").getProperty("GLAccountItem")).size()>0 facade=GltxFacade parameter=model#model#setpredefinemodel#QGL_P_001_CreateGL[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=afterCreate condition=[RTV]Create_Gltx[ERTV] != null [AND] [RT]Create_Gltx[ERT].getProperty("txNo") != null facade=GltxFacade parameter=oldTxNo#String#System#[RT]Create_Gltx[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#QGL_P_002_CreateGL_AfterCreate[RT]Create_Gltx[ERT]
  handler-ejb action=createDIPI actionname=toFlow condition=[RTV]Create_Gltx[ERTV] != null [AND] [RT]Create_Gltx[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_Gltx[ERT].getString("txType")$*$txNo#string#System#[RT]Create_Gltx[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#QUICK_AC_001_GLTX
```

- mapping [QGL_P_001_CreateGL](../../mappings/QGL_P_001_CreateGL.md) - จาก `-` → `Gltx`
- mapping [QGL_P_002_CreateGL_AfterCreate](../../mappings/QGL_P_002_CreateGL_AfterCreate.md) - จาก `-` → `Gltx`

### QPV_M_005_revert_PO

```
action-handler-ejbs name=QPV_M_005_revert_PO
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"QPO\")")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("QPV_P_015_undo_QPO_MaterialItem","PoFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"QPO\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPO")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PoFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_PO_MaterialItem
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_PO_MaterialItem condition=false [AND] [RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPO") facade=PoFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"QPO\")")$*$model#model#setpredefinemodel#QPV_P_015_undo_QPO_MaterialItem[RT]returnactionmain[ERT]
```

- mapping [QPV_P_015_undo_QPO_MaterialItem](../../mappings/QPV_P_015_undo_QPO_MaterialItem.md) - จาก `-` → `Po`

### QPV_M_006_revert_AP

```
action-handler-ejbs name=QPV_M_006_revert_AP
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"QAP\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("QPV_P_016_undo_QAP_MaterialItem","ApFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"QAP\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QAP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_AP_Materialitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"QAP\"))")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("QPV_P_017_undo_QAP_InvoiceItem","ApFacade",LIST(::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"QAP\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false && ::RED:DATAFROM::.getProperty("ReferenceTaxInvoiceItem").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=undo_AP_Invoiceitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"user_define_status\").equals(\"n\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")}
      process ⇒ $P..{"state_3",new String("new")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("QAP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=AP_new
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"user_define_status\").equals(\"y\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")}
      process ⇒ $P..{"state_4",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("QAP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=AP_active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")}
      process ⇒ $P..{"state_5",new String("pv_patial")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").startsWith("QAP")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=AP_pv_patial
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_AP_Materialitem condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QAP") facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"QAP\"))")$*$model#model#setpredefinemodel#QPV_P_016_undo_QAP_MaterialItem[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=undo_AP_Invoiceitem condition=false [AND] [RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").size()>0 facade=ApFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("ReferenceTaxInvoiceItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"QAP\"))")$*$model#model#setpredefinemodel#QPV_P_017_undo_QAP_InvoiceItem[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=AP_new condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("QAP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"user_define_status\").equals(\"n\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")$*$state#string#Const#new
  handler-ejb action=changeStateWFDIList actionname=AP_active condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("QAP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"user_define_status\").equals(\"y\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")==($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=AP_pv_patial condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").startsWith("QAP") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"ApFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"status\")!=0")$*$state#string#Const#pv_patial
```

- mapping [QPV_P_016_undo_QAP_MaterialItem](../../mappings/QPV_P_016_undo_QAP_MaterialItem.md) - จาก `-` → `Ap`
- mapping [QPV_P_017_undo_QAP_InvoiceItem](../../mappings/QPV_P_017_undo_QAP_InvoiceItem.md) - จาก `-` → `Ap`

### QPV_M_007_revert_PTX

```
action-handler-ejbs name=QPV_M_007_revert_PTX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"QPTX\"))")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("QPV_P_018_undo_QPTX_MaterialItem","PurchasetaxinvoiceFacade",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && ($ITEM.{\"flow_refdoctype\"}.equals(\"QPTX\"))"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPTX")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=undo_PTX_Materialitem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"user_define_status\").equals(\"n\") && GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_status\")==($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")}
      process ⇒ $P..{"state_2",new String("new")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPTX")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=PV_new
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"user_define_status\").equals(\"y\") && GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_status\")==($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")}
      process ⇒ $P..{"state_3",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPTX")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=PV_active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_status\")!=0")}
      process ⇒ $P..{"state_4",new String("pv_patial")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("QPTX")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=PV_pv_patial
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=undo_PTX_Materialitem condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPTX") facade=PurchasetaxinvoiceFacade parameter=oldTxNo#String#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:txNo:key","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] ($ITEM.{\"flow_refdoctype\"}.equals(\"QPTX\"))")$*$model#model#setpredefinemodel#QPV_P_018_undo_QPTX_MaterialItem[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=PV_new condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPTX") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"user_define_status\").equals(\"n\") [AND] GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_status\")==($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")$*$state#string#Const#new
  handler-ejb action=changeStateWFDIList actionname=PV_active condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPTX") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"user_define_status\").equals(\"y\") [AND] GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_status\")==($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\")).size()")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=PV_pv_patial condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("QPTX") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] GETSUMVALUE($F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"MaterialItem\"),\"pay_status\")!=0")$*$state#string#Const#pv_patial
```

- mapping [QPV_P_018_undo_QPTX_MaterialItem](../../mappings/QPV_P_018_undo_QPTX_MaterialItem.md) - จาก `-` → `Purchasetaxinvoice`

### QGL_M_002_CreateGL_undo

```
action-handler-ejbs name=QGL_M_002_CreateGL_undo
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_LoadGltx","GltxFacade",$F.getModel("GltxFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getString("txNo"),::RED:DATAFROM::,$F,$P)}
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
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadGltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"LoadGltx"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo"))+" group by a.txno having gltxno is not null", "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=success_revert_GLTX
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadGltx condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT flow_refdocno FROM gltxgltx where flow_refdocno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" order by flow_refdocno", "").size()>0 facade=GltxFacade parameter=oldTxNo#String#System#$F.getModel("GltxFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_GL_LoadGltx[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=cancel_GLTX condition=[RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having gltxno is null and revert is null", "").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=create actionname=CreateReverseGltx condition=($VG.getString("GL_REVERSE_MODE")==null [OR] $VG.getString("GL_REVERSE_MODE").equals("REVERSE")) [AND] [RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno, max(c.gltxno) as revert from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno left join postgltxpostgltxmovement c on b.gltxno=c.txno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+" group by a.txno having gltxno is not null and revert is null", "").size()>0 facade=GltxFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_Gltx_Reverse[RT]LoadGltx[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseGltx condition=[RTV]CreateReverseGltx[ERTV] != null [AND] [RT]CreateReverseGltx[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseGltx[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseGltx[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
  handler-ejb action=changeStateWFDIList actionname=success_revert_GLTX condition=[RTV]LoadGltx[ERTV] != null [AND] [RT]LoadGltx[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno, b.gltxno from gltxgltx a left join postgltxpostgltxmovement b on a.txno=b.gltxno where a.flow_refdocno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo"))+"  group by a.txno having gltxno is not null", "").size()>0 facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadGltx[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
```

- mapping [GEN_AC_P_GL_LoadGltx](../../mappings/GEN_AC_P_GL_LoadGltx.md) - จาก `-` → `Gltx`
- mapping [GEN_AC_P_GL_Create_Gltx_Reverse](../../mappings/GEN_AC_P_GL_Create_Gltx_Reverse.md) - จาก `-` → `Gltx`

### QUICK_M_002_UpadateToApproveState

```
action-handler-ejbs name=QUICK_M_002_UpadateToApproveState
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

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=toApproveState condition=[RT]returnactionmain[ERT].getString("user_define_status").equals("y") facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT],"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#wait
```


### QUICK_M_001_UpdateAfterEditApprove

```
action-handler-ejbs name=QUICK_M_001_UpdateAfterEditApprove
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ (red.plugin.core.sd.ActionList.changeStateToEditAfterSendApprove($F,$P.getProperty("model").getString("txNo"),$P.getProperty("model").getString("txType")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=debugLog parameter-list=paramP_1 orderno=2 returnkey=RED_178669528676826
```

stringlist:
```
handler-ejbs
  handler-ejb action=debugLog actionname=RED_178669528676826 condition=(red.plugin.core.sd.ActionList.changeStateToEditAfterSendApprove($F,$P.getProperty("model").getString("txNo"),$P.getProperty("model").getString("txType"))) facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
```


## มุมมองเอกสารใน BP (bpbdview)

`QUICK_PC_006_PV.xml`

```
bpbd-view
  businessprocess name=QUICK_PC_006_PV
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `QUICK_PC_006_PV.xml`
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_SUPER_FLOW` → flow 300006,300009,3000016,3000021,3000022,1,4,5,7,8,9,10,13,14

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `QUICK_PC_006_PV.xml`
- accept: roles `Super_SUPER_FLOW` → flow 300006,300009,3000016,3000021,3000022,4

