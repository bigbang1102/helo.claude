# BP GEN_IB_TO_PRC

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_IB_TO_PRC.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== GEN_IB_TO_PRC
```

## มุมมองเอกสารใน BP (bpbdview)

`GEN_IB_TO_PRC.xml`

```
bpbd-view
  businessprocess name=GEN_IB_TO_PRC
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_IB_TO_PRC.xml`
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

