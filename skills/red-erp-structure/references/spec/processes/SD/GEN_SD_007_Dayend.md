# BP GEN_SD_007_Dayend

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_SD_007_Dayend.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== GEN_SD_007_Dayend [null]
  [1] สร้างใบปิดสิ้นวัน | act=newFrom | src=DE([INITIAL]) | scr=DE/create | ejb=DayendtransactionFacade.create
  [2] ยืนยันใบปิดสิ้นวัน(Auto ทันที) | act=confirm | src=DE(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,DayendtransactionFacade.getWFDIReferenceList
  [3] ยืนยันใบปิดสิ้นวัน | act=confirm | src=DE(wait) | scr=/ | ejb=DayendtransactionFacade.getWFDIReferenceList
  [5] รอบันทึกรายการบัญชี | act=waitstate | src=DE(success),DE(success) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_SD_Create_QR

```
action-handler-ejbs name=GEN_SD_Create_QR
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_Create_QR_BY_DE","QRFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ GETSUMVALUE(::RED:DATAFROM::.getProperty("CreditcardItem"), "creditcard_amount")>0 || GETSUMVALUE(::RED:DATAFROM::.getProperty("CashItem"), "cash_amount")>0 || GETSUMVALUE(::RED:DATAFROM::.getProperty("VoucherItem"), "voucher_amount")>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=QRFacade action=create parameter-list=model_1 orderno=2 returnkey=createQR
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"txType_2",$F.{"QRFacade", $RETURN_EXEC.{"createQR"}.getProperty("refTxNo")}.getString("txType")}
      process ⇒ $P..{"txNo_2",$F.{"QRFacade", $RETURN_EXEC.{"createQR"}.getProperty("refTxNo")}.getString("txNo")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_CO_008_QR")}
    and-condition
      condition ⇒ $RETURN_EXEC.{"createQR"} != null && $F.{"QRFacade", $RETURN_EXEC.{"createQR"}.getProperty("refTxNo")}.getProperty("txNo") != null
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPI parameter-list=user_ID_2|txType_2|txNo_2|state_2|bpName_2 orderno=3 returnkey=ChangestateQR
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createQR condition=GETSUMVALUE([RT]returnactionmain[ERT].getProperty("CreditcardItem"), "creditcard_amount")>0  [OR]  GETSUMVALUE([RT]returnactionmain[ERT].getProperty("CashItem"), "cash_amount")>0   [OR]  GETSUMVALUE([RT]returnactionmain[ERT].getProperty("VoucherItem"), "voucher_amount")>0 facade=QRFacade parameter=model#model#setpredefinemodel#GEN_SD_Create_QR_BY_DE[RT]returnactionmain[ERT]
  handler-ejb action=createDIPI actionname=ChangestateQR condition=[RTV]createQR[ERTV] != null [AND] [RT]createQR[ERT].getProperty("txNo") != null facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$txType#string#System#[RT]createQR[ERT].getString("txType")$*$txNo#string#System#[RT]createQR[ERT].getString("txNo")$*$state#string#Const#new$*$bpName#string#Const#GEN_CO_008_QR
```

- mapping [GEN_SD_Create_QR_BY_DE](../../mappings/GEN_SD_Create_QR_BY_DE.md) - จาก `-` → `Qr`

### GEN_SD_update_RV_dayend

```
action-handler-ejbs name=GEN_SD_update_RV_dayend
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!($ITEM.{\"flow_refdocno\"}.equals(\"\"))")}
      process ⇒ $P..{"state_1",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=update_status_RV_dayend
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("DepositItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","!($ITEM.{\"parent_refdocno\"}.equals(\"\"))")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=update_status_RV_armediumarmedium
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=update_status_RV_dayend facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","!($ITEM.{\"flow_refdocno\"}.equals(\"\"))")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=update_status_RV_armediumarmedium facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("DepositItem").groupBy("parent_refdocno"),"parent_refdoctype:refTxType|parent_refdocno:refTxNo","!($ITEM.{\"parent_refdocno\"}.equals(\"\"))")$*$state#string#Const#success
```


## มุมมองเอกสารใน BP (bpbdview)

`GEN_SD_007_Dayend.xml`

```
bpbd-view
  businessprocess name=GEN_SD_007_Dayend
```

## ตัวกรอง worklist

`GEN_SD_007_Dayend.xml`

```
workflow-filter
  business-process name=GEN_SD_007_Dayend
    flows
      flow flow-id=3
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=DE data-type=red.inf.dayendtransaction.dayendtransaction.DayendtransactionModel flow-destination=3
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
              attribute search-field=v4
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

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SD_007_Dayend.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300005,300006
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_GEN_SD_007_A1` → flow 1,300005,300006
- accept: roles `Super_GEN_SD_007_A2` → flow 2,300005,300006
- accept: roles `Super_GEN_SD_007_A3` → flow 3,300005,300006
- accept: roles `Super_GEN_SD_007_A3` → flow 3,300005,300006
- accept: roles `Super_GEN_SD_007_A5` → flow 300005,300006
- accept: roles `Super_GEN_SD_007_Dayend_A1` → flow 300005,300006,1
- accept: roles `Super_GEN_SD_007_Dayend_A3` → flow 300005,300006,3
- accept: roles `Super_SUPER_FLOW` → flow 1,2,3,300005,300006

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_SD_007_Dayend.xml`
- accept: roles `Super_GEN_SD_007_A2_U` → flow 300005,300006
- accept: roles `Super_GEN_SD_007_Dayend_A2_U` → flow 2,300005,300006
- accept: roles `Super_SUPER_FLOW` → flow 2,300005,300006

