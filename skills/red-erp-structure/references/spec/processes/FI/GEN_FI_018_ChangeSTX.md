# BP GEN_FI_018_ChangeSTX

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_018_ChangeSTX.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_018_ChangeSTX [null]
  [1] สร้างใบแก้ไขใบกำกับภาษีขาย | act=newFrom | src=CSTX([INITIAL]) | scr=CSTX/create | ejb=ChangesalestaxinvoiceFacade.create
  [2] autoยืนยันใบแก้ไขใบกำกับภาษีขาย | act=confirm | src=CSTX(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ChangesalestaxinvoiceFacade.getWFDIReferenceList
  [4] แก้ไขใบแก้ไขใบกำกับภาษีขาย | act=update | src=CSTX(wait) | scr=CSTX/create | ejb=WFControllerFacade.changeStateWFDIList,ChangesalestaxinvoiceFacade.update
  [5] ยืนยันใบแก้ไขใบกำกับภาษีขาย | act=confirm | src=CSTX(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ChangesalestaxinvoiceFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_M_Update_STX_fromCSTX

```
action-handler-ejbs name=GEN_FI_M_Update_STX_fromCSTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("stx_txno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_P_Update_STX_fromCSTX","SalestaxinvoiceFacade",::RED:DATAFROM::.getProperty("stx_txno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SalestaxinvoiceFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=RED_160569876954554
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=RED_160569876954554 facade=SalestaxinvoiceFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("stx_txno")$*$model#model#setpredefinemodel#GEN_FI_P_Update_STX_fromCSTX[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_P_Update_STX_fromCSTX](../../mappings/GEN_FI_P_Update_STX_fromCSTX.md) - จาก `-` → `Salestaxinvoice`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_018_ChangeSTX.xml`

```
bpbd-view
  businessprocess name=GEN_FI_018_ChangeSTX
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_018_ChangeSTX.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 300003,300006,300007
- accept: roles `BS_by_system` → flow 2
- accept: roles `Super_GEN_FI_018_ChangeSTX_A1` → flow 1,300003,300006,300007
- accept: roles `Super_GEN_FI_018_ChangeSTX_A4` → flow 4,300003,300006,300007
- accept: roles `Super_GEN_FI_018_ChangeSTX_A5` → flow 5,300003,300006,300007
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,300003,300006,300007

