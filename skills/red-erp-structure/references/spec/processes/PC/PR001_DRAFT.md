# BP PR001_DRAFT

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/PR001_DRAFT.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== PR001_DRAFT [pr]
  [1] create | act=create | src=PR001_DRAFT([INITIAL]) | scr=PR001_DRAFT/create | ejb=PrFacade.create
  [3] waitstate | act=waitstate | src=PR001_DRAFT(new) | scr=/ | ejb=WFControllerFacade.waitstate
```

## มุมมองเอกสารใน BP (bpbdview)

`PR001_DRAFT.xml`

```
bpbd-view
  businessprocess name=PR001_DRAFT
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `PR001_DRAFT.xml`
- accept: roles `admin` → flow 1,3

