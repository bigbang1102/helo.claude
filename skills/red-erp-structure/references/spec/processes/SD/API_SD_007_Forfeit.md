# BP API_SD_007_Forfeit

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_SD_007_Forfeit.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== API_SD_007_Forfeit [BTNC]
  [1] สร้างใบเบิกสินค้า API | act=newFrom | src=GI([INITIAL]) | scr=GI/create | ejb=GiFacade.create
  [3] ยืนยันใบเบิกสินค้า API | act=confirm | src=GI(new),GI(new) | scr=/ | ejb=GiFacade.getWFDIReferenceList,DoccontrolFacade.create,WFControllerFacade.changeStateWFDIList,WFControllerFacade.createPIImportDI
  [4] รอยืนยันใบเบิกสินค้า | act=waitstate | src=GI(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] ยืนยันใบเบิกสินค้า API | act=confirm | src=GI(waitapi) | scr=/ | ejb=GiFacade.getWFDIReferenceList
  [5] สร้างใบรับสินค้า API | act=confirm | src=DC(new),DC(new),DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### Create_GR_FORFEIT_API

```
action-handler-ejbs name=Create_GR_FORFEIT_API
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("parent_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_LOAD_GI_API","GiFacade",::RED:DATAFROM::.getString("parent_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("parent_refdocno").equals(""))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadGI
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_CREATE_GR_By_FORFEIT_API","GrFacade",$F.{"GiFacade", $RETURN_EXEC.{"LoadGI"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("parent_refdocno").equals(""))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_2 orderno=3 returnkey=createGR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_19_13_Update_GR_AfterCreate","GrFacade",$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getString("txNo"),$F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("GrFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("parent_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\") && $ITEM.{\"movementtypeCode\"}.equals(\"GR-42\")")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_MM_001_GR")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createGR"} != null && $F.{"GrFacade", $RETURN_EXEC.{"createGR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=change_to_flow
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadGI condition=(![RT]returnactionmain[ERT].getString("parent_refdocno").equals("")) facade=GiFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("parent_refdocno")$*$model#model#setpredefinemodel#GEN_MM_LOAD_GI_API[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=createGR condition=(![RT]returnactionmain[ERT].getString("parent_refdocno").equals("")) facade=GrFacade parameter=model#model#setpredefinemodel#GEN_MM_CREATE_GR_By_FORFEIT_API[RT]LoadGI[ERT]
  handler-ejb action=update actionname=afterCreate condition=[RTV]createGR[ERTV] != null [AND] [RT]createGR[ERT].getProperty("txNo") != null facade=GrFacade parameter=oldTxNo#String#System#[RT]createGR[ERT].getString("txNo")$*$model#model#setpredefinemodel#F_19_13_Update_GR_AfterCreate[RT]createGR[ERT]
  handler-ejb action=createDIPIByDocList actionname=change_to_flow condition=[RTV]createGR[ERTV] != null [AND] [RT]createGR[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GrFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("parent_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\") [AND] $ITEM.{\"movementtypeCode\"}.equals(\"GR-42\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_001_GR
```

- mapping [GEN_MM_LOAD_GI_API](../../mappings/GEN_MM_LOAD_GI_API.md) - จาก `-` → `Gi`
- mapping [GEN_MM_CREATE_GR_By_FORFEIT_API](../../mappings/GEN_MM_CREATE_GR_By_FORFEIT_API.md) - จาก `-` → `Gr`
- mapping [F_19_13_Update_GR_AfterCreate](../../mappings/F_19_13_Update_GR_AfterCreate.md) - จาก `-` → `Gr`

## มุมมองเอกสารใน BP (bpbdview)

`API_SD_007_Forfeit.xml`

```
bpbd-view
  businessprocess name=API_SD_007_Forfeit
```

`API_SD_007_Forfeit_NEW.xml`

```
bpbd-view
  businessprocess name=API_SD_007_Forfeit_NEW
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_SD_007_Forfeit.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,5,300005,300007
- accept: roles `BS_by_system` → flow 3,5
- accept: roles `Super_SUPER_FLOW` → flow 6,300005,300007

