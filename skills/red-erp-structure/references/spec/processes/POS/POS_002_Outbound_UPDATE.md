# BP POS_002_Outbound_UPDATE

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/POS_002_Outbound_UPDATE.xml`
- โมดูล: POS

## ขั้นตอน (flow)

```
== POS_002_Outbound_UPDATE [POS]
  [1] สร้างใบอัพเดตใบส่งสินค้า | act=newFrom | src=OB([INITIAL]) | scr=OB/create | ejb=OutbounddeliveryFacade.create
  [2] อัพเดตไปยังใบรับสินค้า | act=confirm | src=OB(new) | scr=/ | ejb=OutbounddeliveryFacade.getWFDIReferenceList
```

## มุมมองเอกสารใน BP (bpbdview)

`POS_002_Outbound_UPDATE.xml`

```
bpbd-view
  businessprocess name=POS_002_Outbound_UPDATE
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `POS_002_Outbound_UPDATE.xml`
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

