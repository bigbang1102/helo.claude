# BP AR7_DRAFT

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AR7_DRAFT.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== AR7_DRAFT [AR7]
  [1] create | act=create | src=AR7_DRAFT([INITIAL]) | scr=AR7_DRAFT/create | ejb=ArFacade.create
  [3] waitstate | act=waitstate | src=AR7_DRAFT(new) | scr=/ | ejb=WFControllerFacade.waitstate
```

## มุมมองเอกสารใน BP (bpbdview)

`AR7_DRAFT.xml`

```
bpbd-view
  businessprocess name=AR7_DRAFT
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AR7_DRAFT.xml`
- accept: roles `Super_AR7_DRAFT_A1` → flow 1,300003
- accept: roles `Super_AR7_DRAFT_A3` → flow 3,300003
- accept: roles `Super_SUPER_FLOW` → flow 1,3,300003

