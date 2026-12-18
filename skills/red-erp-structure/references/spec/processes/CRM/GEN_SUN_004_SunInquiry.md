# BP GEN_SUN_004_SunInquiry

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_SUN_004_SunInquiry.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== GEN_SUN_004_SunInquiry [null]
  [3] สร้างเอกสารสอบถามข้อมูลทรัพย์ | act=newFrom | src=SIQ([INITIAL]) | scr=SIQ/create | ejb=SuninquiryFacade.create
  [4] auto เอกสารสอบถามข้อมูลทรัพย์ | act=confirm | src=SIQ(new) | scr=/ | ejb=SuninquiryFacade.getWFDIReferenceList
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SUN_004_SunInquiry.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 4,300003
- accept: roles `BS_by_system` → flow 4
- accept: roles `Super_SUPER_FLOW` → flow 3,300003

