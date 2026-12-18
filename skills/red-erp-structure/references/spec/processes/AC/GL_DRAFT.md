# BP GL_DRAFT

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GL_DRAFT.xml`
- โมดูล: AC

## ขั้นตอน (flow)

```
== GL_DRAFT [AR7]
  [1] create | act=create | src=GL_DRAFT([INITIAL]) | scr=GL_DRAFT/create | ejb=GltxFacade.create
  [3] waitstate | act=waitstate | src=GL_DRAFT(new) | scr=/ | ejb=WFControllerFacade.waitstate
```

## มุมมองเอกสารใน BP (bpbdview)

`GL_DRAFT.xml`

```
bpbd-view
  businessprocess name=GL_DRAFT
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GL_DRAFT.xml`
- accept: roles `Super_GL_DRAFT_A1` → flow 1,300003
- accept: roles `Super_GL_DRAFT_A3` → flow 3,300003
- accept: roles `Super_SUPER_FLOW` → flow 1,3,300003

