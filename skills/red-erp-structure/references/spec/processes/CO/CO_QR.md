# BP CO_QR

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CO_QR.xml`
- โมดูล: CO

## ขั้นตอน (flow)

```
== CO_QR [General]
  [1] Create QR | act=newFrom | src=Qr([INITIAL]) | scr=Qr/create | ejb=QrFacade.create
  [2] Confirm QR | act=confirm | src=Qr(new) | scr=/ | ejb= WFControllerFacade.changeStateWFDIList,QrFacade.getWFDIReferenceList
  [4] waitstate | act=waitstate | src=Qr(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [5] PostGL QR | act=confirm | src=Gltx(wait) | scr=/ | ejb=GltxFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`CO_QR.xml`

```
bpbd-view
  businessprocess name=CO_QR
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CO_QR.xml`
- accept: roles `AC-FI_Finance_Admin` → flow 1,2,5
- accept: roles `AC-FI_Finance_Staff` → flow 1,2,5
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,2,5
- accept: roles `FI_Finance_Officer` → flow 1,2,5
- accept: roles `Super_SUPER_FLOW` → flow 1,2,5

