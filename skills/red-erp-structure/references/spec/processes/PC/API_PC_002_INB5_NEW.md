# BP API_PC_002_INB5_NEW

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_PC_002_INB5_NEW.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== API_PC_002_INB5_NEW [BTNC]
  [1] สร้างใบบันทึกรายการขาย API | act=newFrom | src=IB5([INITIAL]) | scr=IB5/create | ejb=InbounddeliveryFacade.create
  [2] สร้างเอกสารคุมอัตโนมัติ | act=confirm | src=IB5(new),IB5(new) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
  [4] สร้างเอกสารคุมอัตโนมัติ | act=waitstate | src=IB5(new1) | scr=/ | ejb=WFControllerFacade.waitstate
  [5] ยืนยันการขาย(API) | act=confirm | src=IB5(waitapi) | scr=/ | ejb=InbounddeliveryFacade.getWFDIReferenceList
  [6] สร้างใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=confirm | src=DC(new1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [7] รอยืนยันใบบันทึกเจ้าหนี้ (อัตโนมัติ) | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
  [8] สร้างใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [9] ยืนยันใบชำระเงิน (อัตโนมัติ) | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### Create_AP5_IB5_API2

```
action-handler-ejbs name=Create_AP5_IB5_API2
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("parent_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_03_04_Load_IB_From_API_INB","InbounddeliveryFacade",::RED:DATAFROM::.getString("parent_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("parent_refdocno")!=""
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=load_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("Create_AP5_BY_IB5_API","ApFacade",$F.{"InbounddeliveryFacade", $RETURN_EXEC.{"load_IB"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ ( QUERYDATA("select movementTypeCode from inbounddeliveryinbounddelivery where movementtypecode in ("+red.kernel.dao.SQLTools.SQLString("IB-15")+") and txno ="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("parent_refdocno")),"").size()>0 ) || ( ::RED:DATAFROM::.getProperty("flow_refdocno").equals("") && (::RED:DATAFROM::.getProperty("movementTypeCode").equals("IB-15")) )
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_AP5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("Update_DC_From_AP","DoccontrolFacade",::RED:DATAFROM::.getString("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DoccontrolFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_dc_ap_txno
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_AP_01_Reference_to_Material_notGroup","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=Ref_to_Mat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_P_AP_02_INIT_TOLERANCE","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=INIT_TOLERANCE
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_INITIAL_AP_CalMatItem","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=CalMatItem
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_7",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_7",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_AP_03_detailordernoMaterial_to_Reference","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_7|model_7 orderno=8 returnkey=detailordernoMaterial
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_8",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_8",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_AdjustVat","ApFacade",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_8|model_8 orderno=9 returnkey=AdjustVat
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_9",$CURRENTUSERID}
      process ⇒ $P..{"txType_9",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_9",$F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_9",new String("new")}
      process ⇒ $P..{"bpName_9",new String("GEN_FI_001_AP5")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Create_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_9|txType_9|txNo_9|state_9|bpName_9 orderno=10 returnkey=changeToFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=load_IB condition=[RT]returnactionmain[ERT].getString("parent_refdocno")!="" facade=InbounddeliveryFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("parent_refdocno")$*$model#model#setpredefinemodel#BTNC_01_03_04_Load_IB_From_API_INB[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_AP5 condition=( QUERYDATA("select movementTypeCode from inbounddeliveryinbounddelivery where movementtypecode in ("+red.kernel.dao.SQLTools.SQLString("IB-15")+") and txno ="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("parent_refdocno")),"").size()>0 ) [OR] ( [RT]returnactionmain[ERT].getProperty("flow_refdocno").equals("") [AND] ([RT]returnactionmain[ERT].getProperty("movementTypeCode").equals("IB-15")) ) facade=ApFacade parameter=model#model#setpredefinemodel#Create_AP5_BY_IB5_API[RT]load_IB[ERT]
  handler-ejb action=update actionname=update_dc_ap_txno condition=[RTV]Create_AP5[ERTV] != null [AND] [RT]Create_AP5[ERT].getProperty("txNo") != null facade=DoccontrolFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#Update_DC_From_AP[RT]Create_AP5[ERT]
  handler-ejb action=update actionname=Ref_to_Mat condition=[RTV]Create_AP5[ERTV] != null [AND] [RT]Create_AP5[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]Create_AP5[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_AP_01_Reference_to_Material_notGroup[RT]Create_AP5[ERT]
  handler-ejb action=update actionname=INIT_TOLERANCE condition=[RTV]Create_AP5[ERTV] != null [AND] [RT]Create_AP5[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]Create_AP5[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_PC_P_AP_02_INIT_TOLERANCE[RT]Create_AP5[ERT]
  handler-ejb action=update actionname=CalMatItem condition=[RTV]Create_AP5[ERTV] != null [AND] [RT]Create_AP5[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]Create_AP5[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_INITIAL_AP_CalMatItem[RT]Create_AP5[ERT]
  handler-ejb action=update actionname=detailordernoMaterial condition=[RTV]Create_AP5[ERTV] != null [AND] [RT]Create_AP5[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]Create_AP5[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_AP_03_detailordernoMaterial_to_Reference[RT]Create_AP5[ERT]
  handler-ejb action=update actionname=AdjustVat condition=[RTV]Create_AP5[ERTV] != null [AND] [RT]Create_AP5[ERT].getProperty("txNo") != null facade=ApFacade parameter=oldTxNo#String#System#[RT]Create_AP5[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_Update_AdjustVat[RT]Create_AP5[ERT]
  handler-ejb action=createDIPI actionname=changeToFlow condition=[RTV]Create_AP5[ERTV] != null [AND] [RT]Create_AP5[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_AP5[ERT].getString("txType")$*$txNo#string#System#[RT]Create_AP5[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_001_AP5
```

- mapping [BTNC_01_03_04_Load_IB_From_API_INB](../../mappings/BTNC_01_03_04_Load_IB_From_API_INB.md) - จาก `-` → `Inbounddelivery`
- mapping [Create_AP5_BY_IB5_API](../../mappings/Create_AP5_BY_IB5_API.md) - จาก `-` → `Ap`
- mapping [Update_DC_From_AP](../../mappings/Update_DC_From_AP.md) - จาก `-` → `Doccontrol`
- mapping [GEN_PC_P_AP_01_Reference_to_Material_notGroup](../../mappings/GEN_PC_P_AP_01_Reference_to_Material_notGroup.md) - จาก `-` → `Ap`
- mapping [GEN_PC_P_AP_02_INIT_TOLERANCE](../../mappings/GEN_PC_P_AP_02_INIT_TOLERANCE.md) - จาก `-` → `Ap`
- mapping [GEN_FI_INITIAL_AP_CalMatItem](../../mappings/GEN_FI_INITIAL_AP_CalMatItem.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_AP_03_detailordernoMaterial_to_Reference](../../mappings/GEN_FI_P_AP_03_detailordernoMaterial_to_Reference.md) - จาก `-` → `Ap`
- mapping [GEN_FI_P_Update_AdjustVat](../../mappings/GEN_FI_P_Update_AdjustVat.md) - จาก `-` → `Ap`

### Create_RV_AP5_API_CLOSE_CONTRACT

```
action-handler-ejbs name=Create_RV_AP5_API_CLOSE_CONTRACT
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_API_IB_LOAD_AP3","ApFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Load_AP5
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("Create_RV_AP5_API","RvFacade",$F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_RV_01_INIT_REFTAX_INV_CLOSE_CONTRACT","RvFacade",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo"),$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("BTNC_01_02_04_FindIBU_RV_AP5_new","RvFacade",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo"),$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_RV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo") != null && red.util.script.REDScriptCalculate.getQueryData($F,"select c.txno from inbounddeliveryinbounddelivery a left join posinbounddeliveryposinbounddelivery b on a.FLOW_REFDOCNO=b.txno left join posinbounddeliveryupdateposinbounddeliveryupdate c on c.FLOW_REFDOCNO=b.txno where a.txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("parent_refdocno"))+" and c.txtype="+red.kernel.dao.SQLTools.SQLString("POSIBU")+ " and c.status in ("+red.kernel.dao.SQLTools.SQLString("new")+") order by c.txno","").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=findPOSIBU
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("F_32_03_04_After_Update_RV","RvFacade",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo"),$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_6",$CURRENTUSERID}
      process ⇒ $P..{"txType_6",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_6",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_6",new String("new")}
      process ⇒ $P..{"bpName_6",new String("GEN_FI_006_RV")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Load_AP5"} != null && $F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("txNo") != null && !$F.{"ApFacade", $RETURN_EXEC.{"Load_AP5"}.getProperty("refTxNo")}.getProperty("status").equals("success")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_6|txType_6|txNo_6|state_6|bpName_6 orderno=7 returnkey=ChangeStateNewPI_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST($F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") && $ITEM.{\"flow_refdoctype\"}.equals(\"POSIBU\") ")}
      process ⇒ $P..{"state_7",new String("success")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_RV"} != null && $F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=POSIBU_Tosuccess
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Load_AP5 facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("flow_refdocno")$*$model#model#setpredefinemodel#GEN_API_IB_LOAD_AP3[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_RV condition=[RTV]Load_AP5[ERTV] != null [AND] [RT]Load_AP5[ERT].getProperty("txNo") != null  [AND] ![RT]Load_AP5[ERT].getProperty("status").equals("success") facade=RvFacade parameter=model#model#setpredefinemodel#Create_RV_AP5_API[RT]Load_AP5[ERT]
  handler-ejb action=update actionname=afterCreate condition=[RTV]Load_AP5[ERTV] != null [AND] [RT]Load_AP5[ERT].getProperty("txNo") != null  [AND] ![RT]Load_AP5[ERT].getProperty("status").equals("success") facade=RvFacade parameter=oldTxNo#String#System#[RT]Create_RV[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_FI_P_RV_01_INIT_REFTAX_INV_CLOSE_CONTRACT[RT]Create_RV[ERT]
  handler-ejb action=update actionname=findPOSIBU condition=[RTV]Create_RV[ERTV] != null [AND] [RT]Create_RV[ERT].getProperty("txNo") != null [AND] red.util.script.REDScriptCalculate.getQueryData($F,"select c.txno from inbounddeliveryinbounddelivery a left join posinbounddeliveryposinbounddelivery b on a.FLOW_REFDOCNO=b.txno left join posinbounddeliveryupdateposinbounddeliveryupdate c on c.FLOW_REFDOCNO=b.txno where a.txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("parent_refdocno"))+"  and c.txtype="+red.kernel.dao.SQLTools.SQLString("POSIBU")+ " and c.status in ("+red.kernel.dao.SQLTools.SQLString("new")+") order by c.txno","").size()>0 facade=RvFacade parameter=oldTxNo#String#System#[RT]Create_RV[ERT].getString("txNo")$*$model#model#setpredefinemodel#BTNC_01_02_04_FindIBU_RV_AP5_new[RT]Create_RV[ERT]
  handler-ejb action=update actionname=afterCreate condition=[RTV]Load_AP5[ERTV] != null [AND] [RT]Load_AP5[ERT].getProperty("txNo") != null  [AND] ![RT]Load_AP5[ERT].getProperty("status").equals("success") facade=RvFacade parameter=oldTxNo#String#System#[RT]Create_RV[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_32_03_04_After_Update_RV[RT]Create_RV[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_RV condition=[RTV]Load_AP5[ERTV] != null [AND] [RT]Load_AP5[ERT].getProperty("txNo") != null  [AND] ![RT]Load_AP5[ERT].getProperty("status").equals("success") facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_RV[ERT].getString("txType")$*$txNo#string#System#[RT]Create_RV[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_006_RV
  handler-ejb action=changeStateWFDIList actionname=POSIBU_Tosuccess condition=[RTV]Create_RV[ERTV] != null [AND] [RT]Create_RV[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]Create_RV[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!$ITEM.{\"flow_refdocno\"}.equals(\"\") [AND] $ITEM.{\"flow_refdoctype\"}.equals(\"POSIBU\") ")$*$state#string#Const#success
```

- mapping [GEN_API_IB_LOAD_AP3](../../mappings/GEN_API_IB_LOAD_AP3.md) - จาก `-` → `Ap`
- mapping [Create_RV_AP5_API](../../mappings/Create_RV_AP5_API.md) - จาก `-` → `Rv`
- mapping [GEN_FI_P_RV_01_INIT_REFTAX_INV_CLOSE_CONTRACT](../../mappings/GEN_FI_P_RV_01_INIT_REFTAX_INV_CLOSE_CONTRACT.md) - จาก `-` → `Rv`
- mapping [BTNC_01_02_04_FindIBU_RV_AP5_new](../../mappings/BTNC_01_02_04_FindIBU_RV_AP5_new.md) - จาก `-` → `Rv`
- mapping [F_32_03_04_After_Update_RV](../../mappings/F_32_03_04_After_Update_RV.md) - จาก `-` → `Rv`

## มุมมองเอกสารใน BP (bpbdview)

`API_PC_002_INB5_NEW.xml`

```
bpbd-view
  businessprocess name=API_PC_002_INB5_NEW
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_PC_002_INB5_NEW.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 300006,300009,3000010,2,6,8,9
- accept: roles `BS_by_system` → flow 2,6,8,9
- accept: roles `Super_SUPER_FLOW` → flow 300006,300009,3000010,1,4

