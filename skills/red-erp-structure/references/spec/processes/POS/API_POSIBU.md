# BP API_POSIBU

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/API_POSIBU.xml`
- โมดูล: POS

## ขั้นตอน (flow)

```
== API_POSIBU [BTNC]
  [1] สร้างใบต่อสัญญาขายฝาก | act=newFrom | src=POSIBU([INITIAL]) | scr=POSIBU/create | ejb=PosinbounddeliveryupdateFacade.create
  [2] สร้างใบเสร็จรับเงิน (อัตโนมัติ) | act=confirm | src=POSIBU(wait),POSIBU(wait1) | scr=/ | ejb=PosinbounddeliveryupdateFacade.getWFDIReferenceList
  [10] ส่ง data interface | act=confirm | src=POSIBU(new) | scr=/ | ejb=PosinbounddeliveryupdateFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### POS_CreateRVByPOSIBU

```
action-handler-ejbs name=POS_CreateRVByPOSIBU
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("Create_RV_From_POSIBU","RvFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=RvFacade action=create parameter-list=model_1 orderno=2 returnkey=Create_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"RvFacade", $RETURN_EXEC.{"Create_RV"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_006_RV")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=ChangeStateNewPI_RV
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST( $F.getModels( "PosinbounddeliveryupdateFacade",::RED:DATAFROM::.getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=ChangeStatePOSIBU
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=Create_RV facade=RvFacade parameter=model#model#setpredefinemodel#Create_RV_From_POSIBU[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangeStateNewPI_RV facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]Create_RV[ERT].getString("txType")$*$txNo#string#System#[RT]Create_RV[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_006_RV
  handler-ejb action=changeStateWFDIList actionname=ChangeStatePOSIBU facade=WFControllerFacade parameter=pi_ID#integer#System#(new Integer(0))$*$refList#models#System#LIST( $F.getModels( "PosinbounddeliveryupdateFacade",[RT]returnactionmain[ERT].getString("txNo") ) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success
```

- mapping [Create_RV_From_POSIBU](../../mappings/Create_RV_From_POSIBU.md) - จาก `-` → `Rv`

## มุมมองเอกสารใน BP (bpbdview)

`API_POSIBU.xml`

```
bpbd-view
  businessprocess name=API_POSIBU
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `API_POSIBU.xml`
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 300004,300005,1,10

