# BP Special_Create_GLC_GLP

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/Special_Create_GLC_GLP.xml`
- โมดูล: AC

## ขั้นตอน (flow)

```
== Special_Create_GLC_GLP [null]
  [1] เริ่มต้น | act=newFrom | src=GL([INITIAL]) | scr=GL/create | ejb=GltxFacade.create
  [3] create GLC | act=confirm | src=GL(active1) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,GltxcostcenterFacade.update,PostgltxcostcenterFacade.unpost_None2Begin,PostgltxcostcenterFacade.repost_None2Begin
  [4] create GLP | act=confirm | src=GL(active2) | scr=/ | ejb=GltxFacade.getWFDIReferenceList,GltxprofitcenterFacade.update,PostgltxprofitcenterFacade.unpost_None2Begin,PostgltxprofitcenterFacade.repost_None2Begin
```

## มุมมองเอกสารใน BP (bpbdview)

`Special_Create_GLC_GLP.xml`

```
bpbd-view
  businessprocess name=Special_Create_GLC_GLP
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `Special_Create_GLC_GLP.xml`
```
workflow-security
  business-document-security-constrain name=doc1
    security-type type=accept
      roles
        role ⇒ user
      business-document name=MARS
        actions
          action ⇒ actionname1
          action ⇒ actionname2
        properties
          property ⇒ attributename1
          property ⇒ attributename2
```

