# BP GEN_GGW_KYCCorporaTion_2level

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_GGW_KYCCorporaTion_2level.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_GGW_KYCCorporaTion_2level [null]
  [1] สร้างเอกสาร KYC นิติบุคคล | act=newFrom | src=KYC([INITIAL]) | scr=KYC/create | ejb=GgwkyccorporationFacade.create
  [2] ยืนยันเอกสาร KYC นิติบุคคล (auto) | act=confirm | src=KYC(new) | scr=/ | ejb=GgwkyccorporationFacade.getWFDIReferenceList
  [4] อนุมัติเอกสาร KYC นิติบุคคล (ระดับ 1) | act=confirm | src=KYC(wait1) | scr=/ | ejb=GgwkyccorporationFacade.getWFDIReferenceList
  [5] แก้ไขเอกสาร KYC นิติบุคคล (ระดับ 1) | act=update | src=KYC(wait1) | scr=KYC/create | ejb=GgwkyccorporationFacade.update
  [9] ไม่อนุมัติเอกสาร KYC นิติบุคคล | act=confirm | src=KYC(wait1) | scr=/ | ejb=GgwkyccorporationFacade.getWFDIReferenceList
  [6] อนุมัติเอกสาร KYC นิติบุคคล (ระดับ 2) | act=confirm | src=KYC(wait2) | scr=/ | ejb=GgwkyccorporationFacade.getWFDIReferenceList
  [7] ไม่อนุมัติเอกสาร KYC นิติบุคคล | act=confirm | src=KYC(wait2) | scr=/ | ejb=GgwkyccorporationFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_GGW_KYCCorporaTion_M_Register

```
action-handler-ejbs name=GEN_GGW_KYCCorporaTion_M_Register
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_KYCCorporaTion_001_Register","GgwkyccorporationFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwkyccorporationFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=Register
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_KYCCorporaTion_002_KYC","GgwkyccorporationFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwkyccorporationFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=KYC
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_KYCCorporaTion_003_addAccountMargin","GgwkyccorporationFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwkyccorporationFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=AddMarginAcc
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_4",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_4",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_KYCCorporaTion_004_setDataFromO2O","GgwkyccorporationFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwkyccorporationFacade action=update parameter-list=oldTxNo_4|model_4 orderno=5 returnkey=setDataFromO2O
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=Register facade=GgwkyccorporationFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_KYCCorporaTion_001_Register[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=KYC facade=GgwkyccorporationFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_KYCCorporaTion_002_KYC[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=AddMarginAcc facade=GgwkyccorporationFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_KYCCorporaTion_003_addAccountMargin[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=setDataFromO2O facade=GgwkyccorporationFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_KYCCorporaTion_004_setDataFromO2O[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_KYCCorporaTion_001_Register](../../mappings/GEN_GGW_KYCCorporaTion_001_Register.md) - จาก `-` → `Ggwkyccorporation`
- mapping [GEN_GGW_KYCCorporaTion_002_KYC](../../mappings/GEN_GGW_KYCCorporaTion_002_KYC.md) - จาก `-` → `Ggwkyccorporation`
- mapping [GEN_GGW_KYCCorporaTion_003_addAccountMargin](../../mappings/GEN_GGW_KYCCorporaTion_003_addAccountMargin.md) - จาก `-` → `Ggwkyccorporation`
- mapping [GEN_GGW_KYCCorporaTion_004_setDataFromO2O](../../mappings/GEN_GGW_KYCCorporaTion_004_setDataFromO2O.md) - จาก `-` → `Ggwkyccorporation`

### GEN_GGW_KYC_M_CreateBusinesspartner

```
action-handler-ejbs name=GEN_GGW_KYC_M_CreateBusinesspartner
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_KYC_003_CreateBusinesspartner","BusinesspartnerFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=BusinesspartnerFacade action=create parameter-list=model_1 orderno=2 returnkey=createBusinesspartner
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_KYC_004_CreateManageCustomer","ManageuserauthenFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ManageuserauthenFacade action=create parameter-list=model_2 orderno=3 returnkey=createManageuserauthen
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createBusinesspartner facade=BusinesspartnerFacade parameter=model#model#setpredefinemodel#GEN_GGW_KYC_003_CreateBusinesspartner[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=createManageuserauthen facade=ManageuserauthenFacade parameter=model#model#setpredefinemodel#GEN_GGW_KYC_004_CreateManageCustomer[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_KYC_003_CreateBusinesspartner](../../mappings/GEN_GGW_KYC_003_CreateBusinesspartner.md) - จาก `-` → `Businesspartner`
- mapping [GEN_GGW_KYC_004_CreateManageCustomer](../../mappings/GEN_GGW_KYC_004_CreateManageCustomer.md) - จาก `-` → `Manageuserauthen`

### GEN_GGW_KYCCorporaTion_005_SendEmailandSMS

```
action-handler-ejbs name=GEN_GGW_KYCCorporaTion_005_SendEmailandSMS
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_KYCCorporaTion_005_SendEmailandSMS","GgwkyccorporationFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("ERP_SERVER_TRADER").equals("Y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=GgwkyccorporationFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=insertNoti
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=insertNoti condition=$VG.getString("ERP_SERVER_TRADER").equals("Y") facade=GgwkyccorporationFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#GEN_GGW_KYCCorporaTion_005_SendEmailandSMS[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_KYCCorporaTion_005_SendEmailandSMS](../../mappings/GEN_GGW_KYCCorporaTion_005_SendEmailandSMS.md) - จาก `-` → `Ggwkyccorporation`


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_GGW_KYCCorporaTion_2level.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300006,300007,3000010,3000013,3000014
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_GEN_GGW_KYCCorporaTion_2level_A1` → flow 1,300006,300007,3000010,3000013,3000014
- accept: roles `Super_GEN_GGW_KYCCorporaTion_2level_A4` → flow 4,300006,300007,3000010,3000013,3000014
- accept: roles `Super_GEN_GGW_KYCCorporaTion_2level_A5` → flow 5,300006,300007,3000010,3000013,3000014
- accept: roles `Super_GEN_GGW_KYCCorporaTion_2level_A6` → flow 6,300006,300007,3000010,3000013,3000014
- accept: roles `Super_GEN_GGW_KYCCorporaTion_2level_A7` → flow 7,300006,300007,3000010,3000013,3000014
- accept: roles `Super_GEN_GGW_KYCCorporaTion_2level_A9` → flow 9,300006,300007,3000010,3000013,3000014
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,9,6,7,300006,300007,3000010,3000013,3000014

