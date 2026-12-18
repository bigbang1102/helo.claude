# BP AP7_DRAFT

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AP7_DRAFT.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== AP7_DRAFT [pr]
  [1] create | act=create | src=AP7_DRAFT([INITIAL]) | scr=AP7_DRAFT/create | ejb=ApFacade.create
  [3] waitstate | act=waitstate | src=AP7_DRAFT(new) | scr=/ | ejb=WFControllerFacade.waitstate
```

## มุมมองเอกสารใน BP (bpbdview)

`AP7_DRAFT.xml`

```
bpbd-view
  businessprocess name=AP7_DRAFT
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AP7_DRAFT.xml`
- accept: roles `Super_AP7_DRAFT_A1` → flow 1,300003
- accept: roles `Super_AP7_DRAFT_A3` → flow 3,300003
- accept: roles `Super_SUPER_FLOW` → flow 1,3,300003

