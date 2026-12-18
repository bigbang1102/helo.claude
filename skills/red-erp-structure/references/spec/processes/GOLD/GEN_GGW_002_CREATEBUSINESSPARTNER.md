# BP GEN_GGW_002_CREATEBUSINESSPARTNER

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_GGW_002_CREATEBUSINESSPARTNER.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_GGW_002_CREATEBUSINESSPARTNER [null]
  [1] สร้างเอกสารสร้างคู่ค้า | act=newFrom | src=CBP([INITIAL]) | scr=CBP/create | ejb=CreatebusinesspartnerFacade.create
  [2] ยืนยันใบสร้างคู่ค้า (auto) | act=confirm | src=CBP(new) | scr=/ | ejb=CreatebusinesspartnerFacade.getWFDIReferenceList
  [4] แก้ไขใบสร้างคู่ค้า | act=update | src=CBP(wait) | scr=CBP/create | ejb=CreatebusinesspartnerFacade.update
  [5] Approve ใบสร้างคู่ค้า | act=confirm | src=CBP(wait) | scr=/ | ejb=CreatebusinesspartnerFacade.getWFDIReferenceList
  [6] ยกเลิกใบสร้างคู่ค้า | act=confirm | src=CBP(wait) | scr=/ | ejb=CreatebusinesspartnerFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_GGW_M_001_CreateProspect

```
action-handler-ejbs name=GEN_GGW_M_001_CreateProspect
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_001_CreateProspect","ProspectFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (::RED:DATAFROM::.getString("prospectCode").equals("")) && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM prospectprospect where code= "+(red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("prospect_tel")))+" and usagestatus= "+red.kernel.dao.SQLTools.SQLString("release"), "").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ProspectFacade action=create parameter-list=model_1 orderno=2 returnkey=create_Prospect
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=create_Prospect condition=([RT]returnactionmain[ERT].getString("prospectCode").equals("")) [AND] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM prospectprospect where code= "+(red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("prospect_tel")))+" and usagestatus= "+red.kernel.dao.SQLTools.SQLString("release"), "").size()==0 facade=ProspectFacade parameter=model#model#setpredefinemodel#GEN_GGW_001_CreateProspect[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_001_CreateProspect](../../mappings/GEN_GGW_001_CreateProspect.md) - จาก `-` → `Prospect`

### GEN_GGW_M_002_CreateBusinesspartner

```
action-handler-ejbs name=GEN_GGW_M_002_CreateBusinesspartner
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_GGW_002_CreateBusinesspartner","BusinesspartnerFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ (!::RED:DATAFROM::.getString("prospectCode").equals("")) && red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM businesspartnerbusinesspartner where code= "+(red.kernel.dao.SQLTools.SQLString(::RED:DATAFROM::.getString("prospectCode")))+" and usagestatus= "+red.kernel.dao.SQLTools.SQLString("release"), "").size()==0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=BusinesspartnerFacade action=create parameter-list=model_1 orderno=2 returnkey=RED_165337979925631
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=RED_165337979925631 condition=(![RT]returnactionmain[ERT].getString("prospectCode").equals("")) [AND] red.util.script.REDScriptCalculate.getQueryData($F, "SELECT code FROM businesspartnerbusinesspartner where code= "+(red.kernel.dao.SQLTools.SQLString([RT]returnactionmain[ERT].getString("prospectCode")))+" and usagestatus= "+red.kernel.dao.SQLTools.SQLString("release"), "").size()==0 facade=BusinesspartnerFacade parameter=model#model#setpredefinemodel#GEN_GGW_002_CreateBusinesspartner[RT]returnactionmain[ERT]
```

- mapping [GEN_GGW_002_CreateBusinesspartner](../../mappings/GEN_GGW_002_CreateBusinesspartner.md) - จาก `-` → `Businesspartner`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_GGW_002_CREATEBUSINESSPARTNER.xml`

```
bpbd-view
  businessprocess name=GEN_GGW_002_CREATEBUSINESSPARTNER
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_GGW_002_CREATEBUSINESSPARTNER.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300005,300008
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_GEN_GGW_002_CREATEBUSINESSPARTNER_A1` → flow 1,300005,300008
- accept: roles `Super_GEN_GGW_002_CREATEBUSINESSPARTNER_A4` → flow 4,300005,300008
- accept: roles `Super_GEN_GGW_002_CREATEBUSINESSPARTNER_A5` → flow 5,300005,300008
- accept: roles `Super_GEN_GGW_002_CREATEBUSINESSPARTNER_A6` → flow 6,300005,300008
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,6,300005,300008

