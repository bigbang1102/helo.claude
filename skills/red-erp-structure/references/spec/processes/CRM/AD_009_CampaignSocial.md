# BP AD_009_CampaignSocial

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AD_009_CampaignSocial.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== AD_009_CampaignSocial [null]
  [1] สร้างเอกสาร Campaign | act=newFrom | src=CPS([INITIAL]) | scr=CPS/create | ejb=CampaignsocialFacade.create
  [2] ยืนยันเอกสาร Campaign (auto) | act=confirm | src=CPS(new) | scr=/ | ejb=CampaignsocialFacade.getWFDIReferenceList
  [6] ยกเลิกเอกสาร Campaign | act=confirm | src=CPS(active),CPS(wait) | scr=/ | ejb=CampaignsocialFacade.getWFDIReferenceList
  [4] อนุมัติเอกสาร Campaign | act=confirm | src=CPS(wait) | scr=/ | ejb=CampaignsocialFacade.getWFDIReferenceList
  [5] แก้ไขเอกสาร Campaign | act=update | src=CPS(wait) | scr=CPS/create | ejb=CampaignsocialFacade.update
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### AD_009_CampaignSocial_M_001_createSocial

```
action-handler-ejbs name=AD_009_CampaignSocial_M_001_createSocial
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("AD_009_CampaignSocial_P_001_createSocial","CampaignsocialFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=CampaignsocialFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_169952833823836
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_169952833823836 facade=CampaignsocialFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#AD_009_CampaignSocial_P_001_createSocial[RT]returnactionmain[ERT]
```

- mapping [AD_009_CampaignSocial_P_001_createSocial](../../mappings/AD_009_CampaignSocial_P_001_createSocial.md) - จาก `-` → `Campaignsocial`

### AD_009_CampaignSocial_M_002_cancelSocial

```
action-handler-ejbs name=AD_009_CampaignSocial_M_002_cancelSocial
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getString("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("AD_009_CampaignSocial_P_002_cancelSocial","CampaignsocialFacade",::RED:DATAFROM::.getString("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=CampaignsocialFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_169960221309420
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_169960221309420 facade=CampaignsocialFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getString("txNo")$*$model#model#setpredefinemodel#AD_009_CampaignSocial_P_002_cancelSocial[RT]returnactionmain[ERT]
```

- mapping [AD_009_CampaignSocial_P_002_cancelSocial](../../mappings/AD_009_CampaignSocial_P_002_cancelSocial.md) - จาก `-` → `Campaignsocial`

## มุมมองเอกสารใน BP (bpbdview)

`AD_009_CampaignSocial.xml`

```
bpbd-view
  businessprocess name=AD_009_CampaignSocial
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AD_009_CampaignSocial.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300005,300009
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,6,300005,300009

