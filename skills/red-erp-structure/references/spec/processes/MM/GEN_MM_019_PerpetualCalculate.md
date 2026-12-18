# BP GEN_MM_019_PerpetualCalculate

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_019_PerpetualCalculate.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_019_PerpetualCalculate [null]
  [1] สร้างเอกสารต้นทุน | act=newFrom | src=PEC([INITIAL]) | scr=PEC/create | ejb=PerpetualcalculateFacade.create
  [3] auto ยืนยันเอกสารต้นทุน | act=confirm | src=PEC(new) | scr=/ | ejb=PerpetualcalculateFacade.getWFDIReferenceList
  [4] ยืนยันเอกสารต้นทุน | act=confirm | src=PEC(wait) | scr=/ | ejb=PerpetualcalculateFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### FT_48_06_23_CreateGltx_PEC

```
action-handler-ejbs name=FT_48_06_23_CreateGltx_PEC
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_23_CreateGltx_PEC","GltxFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) && ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+::RED:DATAFROM::.getString("movementtypeCode")+")") == -1) && (::RED:DATAFROM::.getProperty("DirectLaborCostItem").size()>0 || ::RED:DATAFROM::.getProperty("DirectMaterialCostItem").size()>0 || ::RED:DATAFROM::.getProperty("OverheadItem").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_Gltx
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_48_06_Update_Gltx_AfterCreate","GltxFacade",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo"),$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GltxFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=Update_Gltx_AfterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"txType_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_3",$F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_AC_005")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"Create_Gltx"} != null && $F.{"GltxFacade", $RETURN_EXEC.{"Create_Gltx"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_3|txType_3|txNo_3|state_3|bpName_3 orderno=4 returnkey=ChangeStateNewPI_GL
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_Gltx condition=($VG.getString("POST_GLTX_ALL_DOC").equals("Y")) [AND] ($VG.getString("GEN_FI_023_NOTCREATE_GLTX_BY_MOVEMENTTYPE").indexOf("("+[RT]returnactionmain[ERT].getString("movementtypeCode")+")") == -1) [AND] ([RT]returnactionmain[ERT].getProperty("DirectLaborCostItem").size()>0 [OR] [RT]returnactionmain[ERT].getProperty("DirectMaterialCostItem").size()>0 [OR] [RT]returnactionmain[ERT].getProperty("OverheadItem").size()>0) facade=GltxFacade parameter=model#model#setpredefinemodel#F_48_06_23_CreateGltx_PEC[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=Update_Gltx_AfterCreate condition=[RTV]Create_Gltx[ERTV] != null [AND] [RT]Create_Gltx[ERT].getProperty("txNo") != null facade=GltxFacade parameter=oldTxNo#String#System#[RT]Create_Gltx[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#F_48_06_Update_Gltx_AfterCreate[RT]Create_Gltx[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_GL condition=[RTV]Create_Gltx[ERTV] != null [AND] [RT]Create_Gltx[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_Gltx[ERT].getString("txType")$*$txNo#string#System#[RT]Create_Gltx[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_005
```

- mapping [F_48_06_23_CreateGltx_PEC](../../mappings/F_48_06_23_CreateGltx_PEC.md) - จาก `-` → `Gltx`
- mapping [F_48_06_Update_Gltx_AfterCreate](../../mappings/F_48_06_Update_Gltx_AfterCreate.md) - จาก `-` → `Gltx`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_019_PerpetualCalculate.xml`

```
bpbd-view
  businessprocess name=GEN_MM_019_PerpetualCalculate
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_019_PerpetualCalculate.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,300004,300005
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_SUPER_FLOW` → flow 1,4,300004,300005

