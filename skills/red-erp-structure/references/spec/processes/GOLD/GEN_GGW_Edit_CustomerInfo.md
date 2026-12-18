# BP GEN_GGW_Edit_CustomerInfo

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_GGW_Edit_CustomerInfo.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_GGW_Edit_CustomerInfo [null]
  [1] สร้างเอกสารขอแก้ไขคู่ค้า | act=newFrom | src=ECS([INITIAL]) | scr=ECS/create | ejb=GgweditcustomerinfoFacade.create
  [3] ยืนยันเอกสารขอแก้ไขคู่ค้า (auto) | act=confirm | src=ECS(new) | scr=/ | ejb=GgweditcustomerinfoFacade.getWFDIReferenceList
  [4] ยืนยันเอกสารขอแก้ไขคู่ค้า | act=confirm | src=ECS(wait) | scr=/ | ejb=GgweditcustomerinfoFacade.getWFDIReferenceList
  [5] แก้ไขเอกสารขอแก้ไขคู่ค้า | act=update | src=ECS(wait) | scr=ECS/create | ejb=GgweditcustomerinfoFacade.update
  [6] ยกเลิกเอกสารขอแก้ไขคู่ค้า | act=confirm | src=ECS(wait) | scr=/ | ejb=GgweditcustomerinfoFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_GGW_M_Edit_CustomerInfo_updateBusinesspartner

```
action-handler-ejbs name=GEN_GGW_M_Edit_CustomerInfo_updateBusinesspartner
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("businesspartnerCode")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_Edit_CustomerInfo_updateBusinesspartner","BusinesspartnerFacade",::RED:DATAFROM::.getProperty("businesspartnerCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ QUERYDATA("select code from businesspartnerbusinesspartner where code="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("businesspartnerCode")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=BusinesspartnerFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updateBus
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("businesspartnerCode")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_Edit_CustomerInfo_updateTraderPartner","TraderpartnerFacade",::RED:DATAFROM::.getProperty("businesspartnerCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ QUERYDATA("select code from traderpartnertraderpartner where businesspartnercode="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("businesspartnerCode")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=TraderpartnerFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=updateTraderpartner
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("businesspartnerCode")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_P_Edit_CustomerInfo_updateCusAuthen","ManageuserauthenFacade",::RED:DATAFROM::.getProperty("businesspartnerCode"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ QUERYDATA("select code from manageuserauthenmanageuserauthen where businesspartner_code="+red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("businesspartnerCode")),"").size()>0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ManageuserauthenFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=updateCusAuthen
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updateBus condition=QUERYDATA("select code from businesspartnerbusinesspartner where code="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("businesspartnerCode")),"").size()>0 facade=BusinesspartnerFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("businesspartnerCode")$*$model#model#setpredefinemodel#GEN_GGW_P_Edit_CustomerInfo_updateBusinesspartner[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updateTraderpartner condition=QUERYDATA("select code from traderpartnertraderpartner where businesspartnercode="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("businesspartnerCode")),"").size()>0 facade=TraderpartnerFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("businesspartnerCode")$*$model#model#setpredefinemodel#GEN_GGW_P_Edit_CustomerInfo_updateTraderPartner[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=updateCusAuthen condition=QUERYDATA("select code from manageuserauthenmanageuserauthen where businesspartner_code="+red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("businesspartnerCode")),"").size()>0 facade=ManageuserauthenFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("businesspartnerCode")$*$model#model#setpredefinemodel#GEN_GGW_P_Edit_CustomerInfo_updateCusAuthen[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_P_Edit_CustomerInfo_updateBusinesspartner](../../mappings/GEN_GGW_P_Edit_CustomerInfo_updateBusinesspartner.md) - จาก `-` → `Businesspartner`
- mapping [GEN_GGW_P_Edit_CustomerInfo_updateTraderPartner](../../mappings/GEN_GGW_P_Edit_CustomerInfo_updateTraderPartner.md) - จาก `-` → `Traderpartner`
- mapping [GEN_GGW_P_Edit_CustomerInfo_updateCusAuthen](../../mappings/GEN_GGW_P_Edit_CustomerInfo_updateCusAuthen.md) - จาก `-` → `Manageuserauthen`


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_GGW_Edit_CustomerInfo.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,300005,300009
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_GEN_GGW_Edit_CustomerInfo_A1` → flow 1,300005,300009
- accept: roles `Super_GEN_GGW_Edit_CustomerInfo_A4` → flow 4,300005,300009
- accept: roles `Super_GEN_GGW_Edit_CustomerInfo_A5` → flow 5,300005,300009
- accept: roles `Super_GEN_GGW_Edit_CustomerInfo_A6` → flow 6,300005,300009
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,6,300005,300009

