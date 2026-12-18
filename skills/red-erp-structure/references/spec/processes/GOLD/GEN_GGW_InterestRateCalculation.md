# BP GEN_GGW_InterestRateCalculation

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_GGW_InterestRateCalculation.xml`
- โมดูล: GOLD

## ขั้นตอน (flow)

```
== GEN_GGW_InterestRateCalculation [null]
  [1] สร้างเอกสารคำนวณดอกเบี้ย | act=newFrom | src=IRC([INITIAL]) | scr=IRC/create | ejb=GgwinterestratecalculationFacade.create
  [3] auto ยืนยันเอกสารคำนวณดอกเบี้ย | act=confirm | src=IRC(new) | scr=/ | ejb=GgwinterestratecalculationFacade.getWFDIReferenceList
  [4] ยืนยันเอกสารคำนวณดอกเบี้ย | act=confirm | src=IRC(wait) | scr=/ | ejb=GgwinterestratecalculationFacade.getWFDIReferenceList
  [5] แก้ไขเอกสารคำนวณดอกเบี้ย | act=update | src=IRC(wait) | scr=IRC/create | ejb=GgwinterestratecalculationFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_GGW_InterestRateCalculation.xml`

```
bpbd-view
  businessprocess name=GEN_GGW_InterestRateCalculation
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_GGW_InterestRateCalculation.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 3,300006
- accept: roles `BS_by_system` → flow 3
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,300006

