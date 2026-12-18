# BP GEN_SUN_001_PowerOfAttorney

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_SUN_001_PowerOfAttorney.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== GEN_SUN_001_PowerOfAttorney [null]
  [1] สร้างหนังสือมอบอำนาจ | act=newFrom | src=PA([INITIAL]) | scr=PA/create | ejb=PowerofattorneyFacade.create
  [3] แก้ไขหนังสือมอบอำนาจ | act=update | src=PA(success) | scr=PA/create | ejb=PowerofattorneyFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_SUN_001_PowerOfAttorney.xml`

```
bpbd-view
  businessprocess name=GEN_SUN_001_PowerOfAttorney
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SUN_001_PowerOfAttorney.xml`
- accept: roles `Super_GEN_SUN_001_PowerOfAttorney_A1` → flow 1,300003
- accept: roles `Super_GEN_SUN_001_PowerOfAttorney_A2` → flow 3,300003
- accept: roles `Super_SUPER_FLOW` → flow 1,3,300003

