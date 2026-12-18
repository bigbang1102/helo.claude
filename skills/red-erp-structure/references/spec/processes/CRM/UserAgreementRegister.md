# BP UserAgreementRegister

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/UserAgreementRegister.xml`
- โมดูล: CRM

## ขั้นตอน (flow)

```
== UserAgreementRegister [null]
  [1] สร้างใบยอมรับข้อตกลง | act=create | src=UAR([INITIAL]) | scr=UAR/create | ejb=UseragreementregisterFacade.create
```

## มุมมองเอกสารใน BP (bpbdview)

`UserAgreementRegister.xml`

```
bpbd-view
  businessprocess name=UserAgreementRegister
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `UserAgreementRegister.xml`
- accept: roles `Super_SUPER_FLOW` → flow 300002,1

