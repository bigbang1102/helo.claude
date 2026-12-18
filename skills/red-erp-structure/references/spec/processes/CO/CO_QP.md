# BP CO_QP

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/CO_QP.xml`
- โมดูล: CO

## ขั้นตอน (flow)

```
== CO_QP [General]
  [1] Create QP | act=newFrom | src=Qp([INITIAL]),PV(success)@GEN_FI_002_PV | scr=Qp/create | ejb=QpFacade.create
  [2] Confirm QP | act=confirm | src=Qp(new) | scr=/ | ejb= WFControllerFacade.changeStateWFDIList,QpFacade.getWFDIReferenceList
  [4] waitstate | act=waitstate | src=Qp(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [5] PostGL QP | act=confirm | src=Gltx(wait) | scr=/ | ejb=GltxFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`CO_QP.xml`

```
bpbd-view
  businessprocess name=CO_QP
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `CO_QP.xml`
- accept: roles `AC-FI_Finance_Admin` → flow 1,2,5
- accept: roles `AC-FI_Finance_Staff` → flow 1,2,5
- accept: roles `AC-FI_Finance_Supervisor` → flow 1,2,5
- accept: roles `FI_Finance_Officer` → flow 1,2,5
- accept: roles `Super_SUPER_FLOW` → flow 1,2,5

