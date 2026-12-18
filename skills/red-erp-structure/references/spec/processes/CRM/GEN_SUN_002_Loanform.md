# BP GEN_SUN_002_Loanform

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_SUN_002_Loanform.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== GEN_SUN_002_Loanform [null]
  [1] สร้างใบคำขอสินเชื่อ | act=newFrom | src=LAF([INITIAL]) | scr=LAF/create | ejb=FormsunFacade.create
  [3] แก้ไขใบคำขอสินเชื่อ | act=update | src=LAF(success) | scr=LAF/create | ejb=FormsunFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_SUN_002_Loanform.xml`

```
bpbd-view
  businessprocess name=GEN_SUN_002_Loanform
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SUN_002_Loanform.xml`
- accept: roles `Super_SUPER_FLOW` → flow 3,1,300003

