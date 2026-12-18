# BP runMRP

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/runMRP.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== runMRP [null]
  [1] MRP Run | act=newFrom | src=Mrprun([INITIAL]) | scr=MRP/create | ejb=MrprunFacade.create
  [2] สร้างเอกสารตาม MRP | act=confirm | src=MRP(new) | scr=/ | ejb=MrprunFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`runMRP.xml`

```
bpbd-view
  businessprocess name=runMRP
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `runMRP.xml`
- accept: roles `ACE_SD_ACE_SD_SOP_MENU` → flow 300003,1,2

