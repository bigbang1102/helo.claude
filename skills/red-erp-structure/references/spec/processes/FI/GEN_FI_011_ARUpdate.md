# BP GEN_FI_011_ARUpdate

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_011_ARUpdate.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_011_ARUpdate [General]
  [1] สร้างใบบันทึกลูกหนี้รายตัว | act=newFrom | src=ARU([INITIAL]) | scr=ARU/create | ejb=ArsubledgerupdateFacade.create
  [2] ยืนยันใบบันทึกลูกหนี้รายตัว | act=confirm | src=ARU(new) | scr=/ | ejb=ArsubledgerupdateFacade.getWFDIReferenceList
  [4] ยืนยันใบบันทึกลูกหนี้ | act=confirm | src=ARU(wait) | scr=/ | ejb=ArsubledgerupdateFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_AC_M_ARU_Reverse

```
action-handler-ejbs name=GEN_AC_M_ARU_Reverse
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_ARU_LoadARU","ArsubledgerupdateFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM arsubledgerupdatearsubledgerupdate where txno= "+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("txNo")), "").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success_revert")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=RED_149398266257122
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_P_GL_Create_ARU_Reverse","ArsubledgerupdateFacade",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && ($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=create parameter-list=model_3 orderno=4 returnkey=CreateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"txType_4",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_4",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_FI_011_ARUpdate")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"CreateReverseARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"CreateReverseARU"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_4|txType_4|txNo_4|state_4|bpName_4 orderno=5 returnkey=ChangeStateReverseARU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST($F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_5",new String("success_revert_h")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=RED_149398266562770
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_6",red.mapping.Model2ModelUtil.convert("ArsubledgerupdateModel","PostarsubledgerMovementModels",$F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")},$F)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"LoadARU"} != null && $F.{"ArsubledgerupdateFacade", $RETURN_EXEC.{"LoadARU"}.getProperty("refTxNo")}.getProperty("txNo") != null && !($VG.getProperty("GL_AUDIT")==null || $VG.getString("GL_AUDIT").equals("Y") )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarsubledgerFacade action=unpost_None2Begin parameter-list=pendmodels_6 orderno=7 returnkey=PostReverseARU
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadARU condition=red.util.script.REDScriptCalculate.getQueryData($F, "SELECT parent_refdocno FROM arsubledgerupdatearsubledgerupdate where txno= "+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("txNo")), "").size()>0 facade=ArsubledgerupdateFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_AC_P_ARU_LoadARU[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=RED_149398266257122 condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert
  handler-ejb action=create actionname=CreateReverseARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] ($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=ArsubledgerupdateFacade parameter=model#model#setpredefinemodel#GEN_AC_P_GL_Create_ARU_Reverse[RT]LoadARU[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateReverseARU condition=[RTV]CreateReverseARU[ERTV] != null [AND] [RT]CreateReverseARU[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]CreateReverseARU[ERT].getString("txType")$*$txNo#string#System#[RT]CreateReverseARU[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_011_ARUpdate
  handler-ejb action=changeStateWFDIList actionname=RED_149398266562770 condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]LoadARU[ERT],"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success_revert_h
  handler-ejb action=unpost_None2Begin actionname=PostReverseARU condition=[RTV]LoadARU[ERTV] != null [AND] [RT]LoadARU[ERT].getProperty("txNo") != null [AND] !($VG.getProperty("GL_AUDIT")==null [OR] $VG.getString("GL_AUDIT").equals("Y") ) facade=PostarsubledgerFacade parameter=pendmodels#undefined#Model#ArsubledgerupdateModel2PostarsubledgerMovementModels[RT]LoadARU[ERT]
```

- mapping [GEN_AC_P_ARU_LoadARU](../../mappings/GEN_AC_P_ARU_LoadARU.md) - จาก `-` → `Arsubledgerupdate`
- mapping [GEN_AC_P_GL_Create_ARU_Reverse](../../mappings/GEN_AC_P_GL_Create_ARU_Reverse.md) - จาก `-` → `Arsubledgerupdate`

### FT_41_04_01_SubledgerProcedurePost_ARU

```
action-handler-ejbs name=FT_41_04_01_SubledgerProcedurePost_ARU
  industry-sector ⇒ General
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pendmodels_1",red.mapping.Model2ModelUtil.convert("ArsubledgerupdateModel","PostarsubledgerMovementModels",::RED:DATAFROM::,$F)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PostarsubledgerFacade action=repost_None2Begin parameter-list=pendmodels_1 orderno=2 returnkey=PostARU
```

stringlist:
```
handler-ejbs
  handler-ejb action=repost_None2Begin actionname=PostARU facade=PostarsubledgerFacade parameter=pendmodels#undefined#Model#ArsubledgerupdateModel2PostarsubledgerMovementModels[RT]returnactionmain[ERT]
```


### GEN_GGW_WEBHOOK_DOCUMENT

```
action-handler-ejbs name=GEN_GGW_WEBHOOK_DOCUMENT
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_CUSTOMERMARGIN","GgwcustomermarginFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").startsWith("CMG")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwcustomermarginFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=CMG
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GI","GiFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GI")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=GI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GR","GrFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GR")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=GR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_IB","InbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("IB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_OB","OutbounddeliveryFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("OB")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutbounddeliveryFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=OB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_PV","PvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("PV")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PvFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=PV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_RV","RvFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("RV")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GAS","GoldavastockFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GAS")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldavastockFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=GAS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_9",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_9",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GDS","GolddepstockFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GDS")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GolddepstockFacade action=update parameter-list=oldTxNo_9|model_9 orderno=10 returnkey=GDS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_10",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_10",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_GPS","GoldpaidstockFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("GPS")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GoldpaidstockFacade action=update parameter-list=oldTxNo_10|model_10 orderno=11 returnkey=GPS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_11",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_11",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_APU","ApsubledgerupdateFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("APU")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApsubledgerupdateFacade action=update parameter-list=oldTxNo_11|model_11 orderno=12 returnkey=APU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_12",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_12",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_WEBHOOK_ARU","ArsubledgerupdateFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y") && ::RED:DATAFROM::.getString("txType").equals("ARU")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ArsubledgerupdateFacade action=update parameter-list=oldTxNo_12|model_12 orderno=13 returnkey=ARU
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=CMG condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").startsWith("CMG") facade=GgwcustomermarginFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_CUSTOMERMARGIN[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GI condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GI") facade=GiFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GI[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GR condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GR") facade=GrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GR[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=IB condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("IB") facade=InbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_IB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=OB condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("OB") facade=OutbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_OB[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=PV condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("PV") facade=PvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_PV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=RV condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("RV") facade=RvFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_RV[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GAS condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GAS") facade=GoldavastockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GAS[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GDS condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GDS") facade=GolddepstockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GDS[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=GPS condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("GPS") facade=GoldpaidstockFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_GPS[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=APU condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("APU") facade=ApsubledgerupdateFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_APU[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=ARU condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") [AND] [RT]returnactionmain[ERT].getString("txType").equals("ARU") facade=ArsubledgerupdateFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_WEBHOOK_ARU[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_WEBHOOK_CUSTOMERMARGIN](../../mappings/GEN_GGW_WEBHOOK_CUSTOMERMARGIN.md) - จาก `-` → `Ggwcustomermargin`
- mapping [GEN_GGW_WEBHOOK_GI](../../mappings/GEN_GGW_WEBHOOK_GI.md) - จาก `-` → `Gi`
- mapping [GEN_GGW_WEBHOOK_GR](../../mappings/GEN_GGW_WEBHOOK_GR.md) - จาก `-` → `Gr`
- mapping [GEN_GGW_WEBHOOK_IB](../../mappings/GEN_GGW_WEBHOOK_IB.md) - จาก `-` → `Inbounddelivery`
- mapping [GEN_GGW_WEBHOOK_OB](../../mappings/GEN_GGW_WEBHOOK_OB.md) - จาก `-` → `Outbounddelivery`
- mapping [GEN_GGW_WEBHOOK_PV](../../mappings/GEN_GGW_WEBHOOK_PV.md) - จาก `-` → `Pv`
- mapping [GEN_GGW_WEBHOOK_RV](../../mappings/GEN_GGW_WEBHOOK_RV.md) - จาก `-` → `Rv`
- mapping [GEN_GGW_WEBHOOK_GAS](../../mappings/GEN_GGW_WEBHOOK_GAS.md) - จาก `-` → `Goldavastock`
- mapping [GEN_GGW_WEBHOOK_GDS](../../mappings/GEN_GGW_WEBHOOK_GDS.md) - จาก `-` → `Golddepstock`
- mapping [GEN_GGW_WEBHOOK_GPS](../../mappings/GEN_GGW_WEBHOOK_GPS.md) - จาก `-` → `Goldpaidstock`
- mapping [GEN_GGW_WEBHOOK_APU](../../mappings/GEN_GGW_WEBHOOK_APU.md) - จาก `-` → `Apsubledgerupdate`
- mapping [GEN_GGW_WEBHOOK_ARU](../../mappings/GEN_GGW_WEBHOOK_ARU.md) - จาก `-` → `Arsubledgerupdate`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_011_ARUpdate.xml`

```
bpbd-view
  businessprocess name=GEN_FI_011_ARUpdate
```

## ตัวกรอง worklist

`GEN_FI_011_ARUpdate.xml`

```
workflow-filter
  business-process name=GEN_FI_011_ARUpdate
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=ARU data-type=red.inf.arsubledgerupdate.arsubledgerupdate.ArsubledgerupdateModel flow-destination=4
            attributes data-level=bp
              attribute search-field=v1
              attribute search-field=v2
              attribute search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute search-field=v11
              attribute search-field=v12
            attributes data-level=flow
              attribute data-from=txNo data-type=java.lang.String search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String search-field=v2
              attribute data-from=createbyName data-type=java.lang.String search-field=v3
              attribute data-from=businesspartnerName data-type=java.lang.String search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_011_ARUpdate.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_FI_011_ARUpdate_A1` → flow 1,300004,300005
- accept: roles `GEN_FI_011_ARUpdate_A2` → flow 2,300004,300005
- accept: roles `GEN_FI_011_ARUpdate_A4` → flow 4,300004,300005
- accept: roles `Super_SUPER_FLOW` → flow 1,4

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_011_ARUpdate.xml`
- accept: roles `GEN_FI_011_ARUpdate_A2_U` → flow 2,300004,300005
- accept: roles `GEN_FI_011_ARUpdate_A4_U` → flow 4,300004,300005
- accept: roles `Super_SUPER_FLOW` → flow 2,4

