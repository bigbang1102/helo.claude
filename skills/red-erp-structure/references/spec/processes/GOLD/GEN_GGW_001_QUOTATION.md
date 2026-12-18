# BP GEN_GGW_001_QUOTATION

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_GGW_001_QUOTATION.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_GGW_001_QUOTATION [null]
  [1] สร้างเอกสารใบเสนอราคา | act=newFrom | src=QT([INITIAL]) | scr=QT/create | ejb=QuotationFacade.create
  [2] ยืนยันใบเสนอราคา (auto) | act=confirm | src=QT(new) | scr=/ | ejb=QuotationFacade.getWFDIReferenceList
  [4] แก้ไขใบเสนอราคา | act=update | src=QT(wait) | scr=QT/create | ejb=QuotationFacade.update
  [5] Approve ใบเสนอราคา | act=confirm | src=QT(wait) | scr=/ | ejb=QuotationFacade.getWFDIReferenceList
  [6] ยกเลิกใบเสนอราคา | act=confirm | src=QT(wait) | scr=/ | ejb=QuotationFacade.getWFDIReferenceList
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

## มุมมองเอกสารใน BP (bpbdview)

`GEN_GGW_001_QUOTATION.xml`

```
bpbd-view
  businessprocess name=GEN_GGW_001_QUOTATION
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_GGW_001_QUOTATION.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2,300005,300006,300008
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_GEN_GGW_001_QUOTATION_A1` → flow 1,300005,300006,300008
- accept: roles `Super_GEN_GGW_001_QUOTATION_A4` → flow 4,300005,300006,300008
- accept: roles `Super_GEN_GGW_001_QUOTATION_A5` → flow 5,300005,300006,300008
- accept: roles `Super_GEN_GGW_001_QUOTATION_A6` → flow 6,300005,300006,300008
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,6,300005,300006,300008

