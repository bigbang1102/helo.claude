# BP GEN_MM_016_Work_In_Process_standard_FG

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_MM_016_Work_In_Process_standard_FG.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== GEN_MM_016_Work_In_Process_standard_FG [null]
  [1] สร้างเอกสารคุมอัตโนมัติ | act=newFrom | src=DC([INITIAL]) | scr=DC/create | ejb=DoccontrolFacade.create
  [3] สร้างใบรับ R/M | act=confirm | src=DC(new) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [4] รอยืนยันใบรับ R/M | act=waitstate | src=DC(wait) | scr=/ | ejb=WFControllerFacade.waitstate
  [5] ตัด R/M | act=confirm | src=DC(wait1),DC(wait3),DC(wait1) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [6] รอยืนยันตัด R/M | act=waitstate | src=DC(wait2) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] รับ F/G | act=confirm | src=DC(active),DC(active),DC(active) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
  [8] รอรับ F/G สำเร็จ | act=waitstate | src=DC(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [11] รับ F/G สำเร็จ | act=confirm | src=DC(active2) | scr=/ | ejb=DoccontrolFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_MM_016_WIP_RM_CreateIB_AP7

```
action-handler-ejbs name=GEN_MM_016_WIP_RM_CreateIB_AP7
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_LOAD_WIP_standard","WorkinprocessFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals(""))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadWIP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_CreateIB_Outsource","InbounddeliveryFacade",$F.{"WorkinprocessFacade", $RETURN_EXEC.{"LoadWIP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals("")) && (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InbounddeliveryFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_IB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"docList_3",LIST($F.getModels("InbounddeliveryFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\")")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_PC_005")}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals("")) && (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_3|docList_3|state_3|bpName_3 orderno=4 returnkey=change_to_flowIB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_CreateAP7_Outsource","ApFacade",$F.{"WorkinprocessFacade", $RETURN_EXEC.{"LoadWIP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals("")) && (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessap7outsourceitem b on a.id=b.workinprocessid where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=create parameter-list=model_4 orderno=5 returnkey=Create_AP7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_5",$CURRENTUSERID}
      process ⇒ $P..{"docList_5",LIST($F.getModels("ApFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\")")}
      process ⇒ $P..{"state_5",new String("new")}
      process ⇒ $P..{"bpName_5",new String("GEN_FI_001_AP7")}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals("")) && (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessap7outsourceitem b on a.id=b.workinprocessid where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_5|docList_5|state_5|bpName_5 orderno=6 returnkey=change_to_flowAP7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_6",LIST(QUERYDATA("select txno as flow_refdocno from workinprocessworkinprocess where txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("flow_refdocno")),""), "flow_refdocno:txNo:key","true")}
      process ⇒ $P..{"model_6",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_UpdateWIP_AP7Item","WorkinprocessFacade",LIST(QUERYDATA("select txno as flow_refdocno from workinprocessworkinprocess where txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("flow_refdocno")),""), "flow_refdocno:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals("")) && (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessap7outsourceitem b on a.id=b.workinprocessid where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_6|model_6 orderno=7 returnkey=updateWIP_AP7
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_7",LIST($F.getModels( "DoccontrolFacade",::RED:DATAFROM::.getString("txno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_7",new String("wait1")}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals("")) && (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=ChangeState_DC_Wait1
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_8",LIST($F.getModels( "DoccontrolFacade",::RED:DATAFROM::.getString("txno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_8",new String("active")}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals("")) && (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()==0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=ChangeState_DC_Active
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadWIP condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) facade=WorkinprocessFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("flow_refdocno")$*$model#model#setpredefinemodel#GEN_MM_LOAD_WIP_standard[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_IB condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid  where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0) facade=InbounddeliveryFacade parameter=model#model#setpredefinemodel#GEN_MM_CreateIB_Outsource[RT]LoadWIP[ERT]
  handler-ejb action=createDIPIByDocList actionname=change_to_flowIB condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid  where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("InbounddeliveryFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_PC_005
  handler-ejb action=create actionname=Create_AP7 condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessap7outsourceitem b on a.id=b.workinprocessid  where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0) facade=ApFacade parameter=model#model#setpredefinemodel#GEN_MM_CreateAP7_Outsource[RT]LoadWIP[ERT]
  handler-ejb action=createDIPIByDocList actionname=change_to_flowAP7 condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessap7outsourceitem b on a.id=b.workinprocessid  where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("ApFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_001_AP7
  handler-ejb action=update actionname=updateWIP_AP7 condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessap7outsourceitem b on a.id=b.workinprocessid  where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0) facade=WorkinprocessFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select txno as flow_refdocno from workinprocessworkinprocess where txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("flow_refdocno")),""), "flow_refdocno:txNo:key","true")$*$model#model#setpredefinemodel#GEN_MM_UpdateWIP_AP7Item[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=ChangeState_DC_Wait1 condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid  where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0) facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels( "DoccontrolFacade",[RT]returnactionmain[ERT].getString("txno") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#wait1
  handler-ejb action=changeStateWFDIList actionname=ChangeState_DC_Active condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid  where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()==0) facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels( "DoccontrolFacade",[RT]returnactionmain[ERT].getString("txno") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active
```

- mapping [GEN_MM_LOAD_WIP_standard](../../mappings/GEN_MM_LOAD_WIP_standard.md) - จาก `-` → `Workinprocess`
- mapping [GEN_MM_CreateIB_Outsource](../../mappings/GEN_MM_CreateIB_Outsource.md) - จาก `-` → `Inbounddelivery`
- mapping [GEN_MM_CreateAP7_Outsource](../../mappings/GEN_MM_CreateAP7_Outsource.md) - จาก `-` → `Ap`
- mapping [GEN_MM_UpdateWIP_AP7Item](../../mappings/GEN_MM_UpdateWIP_AP7Item.md) - จาก `-` → `Workinprocess`

### GEN_MM_016_WIP_CreateGI2_IBItem

```
action-handler-ejbs name=GEN_MM_016_WIP_CreateGI2_IBItem
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_LOAD_WIP_standard","WorkinprocessFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals(""))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadWIP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_CREATE_GI2_By_WIP_IBItem","GiFacade",$F.{"WorkinprocessFacade", $RETURN_EXEC.{"LoadWIP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals("")) && (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_GI34
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST($F.getModels("GiFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_19_12_Update_GI_AfterCreate","GiFacade",LIST($F.getModels("GiFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GiFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("GiFacade","parent_refdocno="+::RED:DATAFROM::.getProperty("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\")")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_MM_002_GI")}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals("")) && (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=CHANGE_toFlow
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_5",LIST(QUERYDATA("select txno as flow_refdocno from workinprocessworkinprocess where txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("flow_refdocno")),""), "flow_refdocno:txNo:key","true")}
      process ⇒ $P..{"model_5",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_UpdateWIP_IBItem","WorkinprocessFacade",LIST(QUERYDATA("select txno as flow_refdocno from workinprocessworkinprocess where txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("flow_refdocno")),""), "flow_refdocno:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals("")) && (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_5|model_5 orderno=6 returnkey=updateIB
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_6",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_6",LIST($F.getModels( "DoccontrolFacade",::RED:DATAFROM::.getString("txno") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_6",new String("active")}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals("")) && (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()==0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_6|refList_6|state_6 orderno=7 returnkey=DC_toActive
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadWIP condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) facade=WorkinprocessFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("flow_refdocno")$*$model#model#setpredefinemodel#GEN_MM_LOAD_WIP_standard[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_GI34 condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid  where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0) facade=GiFacade parameter=model#model#setpredefinemodel#GEN_MM_CREATE_GI2_By_WIP_IBItem[RT]LoadWIP[ERT]
  handler-ejb action=update actionname=afterCreate condition=false facade=GiFacade parameter=oldTxNo#String#System#LIST($F.getModels("GiFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\")")$*$model#model#setpredefinemodel#F_19_12_Update_GI_AfterCreate[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=CHANGE_toFlow condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid  where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GiFacade","parent_refdocno="+[RT]returnactionmain[ERT].getProperty("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_002_GI
  handler-ejb action=update actionname=updateIB condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid  where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0) facade=WorkinprocessFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select txno as flow_refdocno from workinprocessworkinprocess where txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("flow_refdocno")),""), "flow_refdocno:txNo:key","true")$*$model#model#setpredefinemodel#GEN_MM_UpdateWIP_IBItem[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=DC_toActive condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessinboundoutsourceitem b on a.id=b.workinprocessid  where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()==0) facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels( "DoccontrolFacade",[RT]returnactionmain[ERT].getString("txno") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#active
```

- mapping [GEN_MM_LOAD_WIP_standard](../../mappings/GEN_MM_LOAD_WIP_standard.md) - จาก `-` → `Workinprocess`
- mapping [GEN_MM_CREATE_GI2_By_WIP_IBItem](../../mappings/GEN_MM_CREATE_GI2_By_WIP_IBItem.md) - จาก `-` → `Gi`
- mapping [F_19_12_Update_GI_AfterCreate](../../mappings/F_19_12_Update_GI_AfterCreate.md) - จาก `-` → `Gi`
- mapping [GEN_MM_UpdateWIP_IBItem](../../mappings/GEN_MM_UpdateWIP_IBItem.md) - จาก `-` → `Workinprocess`

### GEN_MM_016_WIP_CreateGR2_standard

```
action-handler-ejbs name=GEN_MM_016_WIP_CreateGR2_standard
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_LOAD_WIP_standard","WorkinprocessFacade",::RED:DATAFROM::.getString("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals(""))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=LoadWIP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_CREATE_GR2_By_WIP_ActualReceiveItem","GrFacade",$F.{"WorkinprocessFacade", $RETURN_EXEC.{"LoadWIP"}.getProperty("refTxNo")},$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals("")) && (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessactualreceiveitem b on a.id=b.workinprocessid where b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=create parameter-list=model_2 orderno=3 returnkey=Create_GR35
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",LIST($F.getModels("GrFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\")")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("F_19_13_Update_GR_AfterCreate","GrFacade",LIST($F.getModels("GrFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\")"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GrFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=afterCreate
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_4",$CURRENTUSERID}
      process ⇒ $P..{"docList_4",LIST($F.getModels("GrFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\") && $ITEM.{\"movementtypeCode\"}.equals(\"GR-35\")")}
      process ⇒ $P..{"state_4",new String("new")}
      process ⇒ $P..{"bpName_4",new String("GEN_MM_001_GR")}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals("")) && (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessactualreceiveitem b on a.id=b.workinprocessid where b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_4|docList_4|state_4|bpName_4 orderno=5 returnkey=CHANGE_toFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=LoadWIP condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) facade=WorkinprocessFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("flow_refdocno")$*$model#model#setpredefinemodel#GEN_MM_LOAD_WIP_standard[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=Create_GR35 condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessactualreceiveitem b on a.id=b.workinprocessid  where b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0) facade=GrFacade parameter=model#model#setpredefinemodel#GEN_MM_CREATE_GR2_By_WIP_ActualReceiveItem[RT]LoadWIP[ERT]
  handler-ejb action=update actionname=afterCreate condition=false facade=GrFacade parameter=oldTxNo#String#System#LIST($F.getModels("GrFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\")")$*$model#model#setpredefinemodel#F_19_13_Update_GR_AfterCreate[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=CHANGE_toFlow condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessactualreceiveitem b on a.id=b.workinprocessid  where b.flow_refdocno="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0) facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("GrFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("flow_refdocno")),"txno:refTxNo|txtype:refTxType","$ITEM.{\"status\"}.equals(\"new\") [AND] $ITEM.{\"movementtypeCode\"}.equals(\"GR-35\")")$*$state#string#Const#new$*$bpName#string#Const#GEN_MM_001_GR
```

- mapping [GEN_MM_LOAD_WIP_standard](../../mappings/GEN_MM_LOAD_WIP_standard.md) - จาก `-` → `Workinprocess`
- mapping [GEN_MM_CREATE_GR2_By_WIP_ActualReceiveItem](../../mappings/GEN_MM_CREATE_GR2_By_WIP_ActualReceiveItem.md) - จาก `-` → `Gr`
- mapping [F_19_13_Update_GR_AfterCreate](../../mappings/F_19_13_Update_GR_AfterCreate.md) - จาก `-` → `Gr`

### GEN_MM_016_WIP_Update_FromGR2

```
action-handler-ejbs name=GEN_MM_016_WIP_Update_FromGR2
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",LIST(QUERYDATA("select txno as flow_refdocno from workinprocessworkinprocess where txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("flow_refdocno")),""), "flow_refdocno:txNo:key","true")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_UpdateWIP_FromGR2","WorkinprocessFacade",LIST(QUERYDATA("select txno as flow_refdocno from workinprocessworkinprocess where txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("flow_refdocno")),""), "flow_refdocno:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("flow_refdocno").equals("")) && (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessactualreceiveitem b on a.id=b.workinprocessid where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0)
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=update_WIP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",LIST(QUERYDATA("select txno as flow_refdocno from workinprocessworkinprocess where txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("flow_refdocno")),""), "flow_refdocno:txNo:key","true")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_MM_UpdateWIP_FromGR35_SumFG","WorkinprocessFacade",LIST(QUERYDATA("select txno as flow_refdocno from workinprocessworkinprocess where txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("flow_refdocno")),""), "flow_refdocno:txNo:key","true"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WorkinprocessFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=update_qtyFG
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(QUERYDATA("select txno as FLOW_REFDOCNO,txtype as FLOW_REFDOCTYPE from workinprocessworkinprocess where txno="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getProperty("flow_refdocno")),""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"WorkinprocessFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReceiveItem\"),\"quantity\")==GETSUMVALUE($F.{\"WorkinprocessFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReceiveItem\"),\"actual_quantity\")")}
      process ⇒ $P..{"state_3",new String("wait_success")}
    and-condition
      condition ⇒ ($VG.getProperty("GEN_MM_016_WIP_CHANGESTATE_WAIT_SUCCESS").equals("Y"))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=wip_wait_success
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=update_WIP condition=(![RT]returnactionmain[ERT].getString("flow_refdocno").equals("")) [AND] (red.util.script.REDScriptCalculate.getQueryData($F, "select a.txno from workinprocessworkinprocess a inner join workinprocessworkinprocessactualreceiveitem b on a.id=b.workinprocessid  where b.FLOW_REFDOCNO="+red.kernel.dao.SQLTools.SQLString("")+" and a.txno=" + red.kernel.dao.SQLTools.SQLString($P.{"model"}.getString("flow_refdocno")), "").size()>0) facade=WorkinprocessFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select txno as flow_refdocno from workinprocessworkinprocess where txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("flow_refdocno")),""), "flow_refdocno:txNo:key","true")$*$model#model#setpredefinemodel#GEN_MM_UpdateWIP_FromGR2[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_qtyFG facade=WorkinprocessFacade parameter=oldTxNo#String#System#LIST(QUERYDATA("select txno as flow_refdocno from workinprocessworkinprocess where txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("flow_refdocno")),""), "flow_refdocno:txNo:key","true")$*$model#model#setpredefinemodel#GEN_MM_UpdateWIP_FromGR35_SumFG[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=wip_wait_success condition=($VG.getProperty("GEN_MM_016_WIP_CHANGESTATE_WAIT_SUCCESS").equals("Y")) facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST(QUERYDATA("select txno as FLOW_REFDOCNO,txtype as FLOW_REFDOCTYPE from workinprocessworkinprocess where txno="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getProperty("flow_refdocno")),""),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","GETSUMVALUE($F.{\"WorkinprocessFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReceiveItem\"),\"quantity\")==GETSUMVALUE($F.{\"WorkinprocessFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"ReceiveItem\"),\"actual_quantity\")")$*$state#string#Const#wait_success
```

- mapping [GEN_MM_UpdateWIP_FromGR2](../../mappings/GEN_MM_UpdateWIP_FromGR2.md) - จาก `-` → `Workinprocess`
- mapping [GEN_MM_UpdateWIP_FromGR35_SumFG](../../mappings/GEN_MM_UpdateWIP_FromGR35_SumFG.md) - จาก `-` → `Workinprocess`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_MM_016_Work_In_Process_standard_FG.xml`

```
bpbd-view
  businessprocess name=GEN_MM_016_Work_In_Process_standard_FG
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_MM_016_Work_In_Process_standard_FG.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,5,7,11,300006,300007,3000010,3000011,3000013
- accept: roles `BS_by_system` → flow 3,5,7,11

