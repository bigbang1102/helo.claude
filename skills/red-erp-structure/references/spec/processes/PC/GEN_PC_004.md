# BP GEN_PC_004

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_PC_004.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== GEN_PC_004 [null]
  [1] สร้างใบสัญญา | act=newFrom | src=CO([INITIAL]) | scr=CO/create | ejb=ContractFacade.create
  [3] ใบสัญญา (Auto ทันที) | act=confirm | src=CO(new) | scr=/ | ejb=ContractFacade.getWFDIReferenceList
  [4] ยืนยันใบสัญญา | act=confirm | src=CO(new1) | scr=/ | ejb=ContractFacade.getWFDIReferenceList
  [6] ยืนยันใบสัญญา | act=confirm | src=CO(new2) | scr=/ | ejb=ContractFacade.getWFDIReferenceList
  [7] ยืนยันใบสัญญา | act=confirm | src=CO(active1) | scr=/ | ejb=ContractFacade.getWFDIReferenceList,ApproveFacade.create
  [8] แก้ไขใบสัญญา | act=update | src=CO(active1) | scr=CO/create | ejb=ContractFacade.update
  [5] อนุมัติใบสัญญาเงื่อนไขแบบที่ 1 | act=approve | src=CO(approvestate) | scr=/ | ejb=ContractFacade.getWFDIReferenceList
  [10] อนุมัติใบสัญญาเงื่อนไขแบบที่ 2 | act=approve | src=CO(approvestate) | scr=/ | ejb=ContractFacade.getWFDIReferenceList
  [12] อนุมัติใบสัญญาเงื่อนไขแบบที่ 3 | act=approve | src=CO(approvestate) | scr=/ | ejb=ContractFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### F_05_Cancel_Sourcelist_By_Contract

```
action-handler-ejbs name=F_05_Cancel_Sourcelist_By_Contract
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.getModels("ContractFacade",::RED:DATAFROM::.getString("txNo")) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("cancel")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=changeStateCO_to_cancel
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",$F.getModel("SourcelistFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getProperty("code")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("F_05_03_Remove_Sourcelist_By_Contract","SourcelistFacade",$F.getModel("SourcelistFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")).getProperty("code"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SourcelistFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=cancel_sourcelist_by_contract
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=changeStateCO_to_cancel facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("ContractFacade",[RT]returnactionmain[ERT].getString("txNo")) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#cancel
  handler-ejb action=update actionname=cancel_sourcelist_by_contract facade=SourcelistFacade parameter=oldTxNo#String#System#$F.getModel("SourcelistFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")).getProperty("code")$*$model#model#setpredefinemodel#F_05_03_Remove_Sourcelist_By_Contract[RT]returnactionmain[ERT]
```

- mapping [F_05_03_Remove_Sourcelist_By_Contract](../../mappings/F_05_03_Remove_Sourcelist_By_Contract.md) - จาก `-` → `Sourcelist`

### F_05_Update_Sourcelist_By_Contract

```
action-handler-ejbs name=F_05_Update_Sourcelist_By_Contract
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("F_05_02_Update_Sourcelist_By_Contract","SourcelistFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("update_sourcelist").equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SourcelistFacade action=create parameter-list=model_1 orderno=2 returnkey=createSourcelist
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createSourcelist condition=[RT]returnactionmain[ERT].getString("update_sourcelist").equals("Y")  facade=SourcelistFacade parameter=model#model#setpredefinemodel#F_05_02_Update_Sourcelist_By_Contract[RT]returnactionmain[ERT]
```

- mapping [F_05_02_Update_Sourcelist_By_Contract](../../mappings/F_05_02_Update_Sourcelist_By_Contract.md) - จาก `-` → `Sourcelist`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_PC_004.xml`

```
bpbd-view
  businessprocess name=GEN_PC_004
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_004.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,7,6
- accept: roles `GEN_PC_004_A1` → flow 1
- accept: roles `GEN_PC_004_A10` → flow 10
- accept: roles `GEN_PC_004_A12` → flow 12
- accept: roles `GEN_PC_004_A4` → flow 4
- accept: roles `GEN_PC_004_A5` → flow 5
- accept: roles `GEN_PC_004_A8` → flow 8
- accept: roles `Super_SUPER_FLOW` → flow 1,4,8,5,10,12

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_PC_004.xml`
- accept: roles `GEN_PC_004_A1_U` → flow 1
- accept: roles `GEN_PC_004_A3_U` → flow 3
- accept: roles `GEN_PC_004_A7_U` → flow 7
- accept: roles `GEN_PC_004_A8_U` → flow 8
- accept: roles `Super_SUPER_FLOW` → flow 1,3,8,7

