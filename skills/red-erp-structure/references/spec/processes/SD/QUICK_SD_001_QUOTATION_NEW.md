# BP QUICK_SD_001_QUOTATION_NEW

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/QUICK_SD_001_QUOTATION_NEW.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== QUICK_SD_001_QUOTATION_NEW [null]
  [1] สร้างใบเสนอราคา | act=newFrom | src=QQT([INITIAL]) | scr=QQT/create | ejb=QuotationquickFacade.create
  [3] auto action | act=confirm | src=QQT(new) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
  [4] บันทึกการแก้ไข | act=update | src=QQT(new1),QQT(new1) | scr=QQT/create | ejb=QuotationquickFacade.update
  [5] ปิดใบเสนอราคา | act=confirm | src=QQT(new1) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
  [6] แก้ไข (ขั้นตอน UnPost) โดยระบบ | act=confirm | src=QQT(new1) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
  [7] แก้ไข (ขั้นตอน Post ใหม่) โดยระบบ | act=confirm | src=QQT(new1) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
  [8] ส่งอนุมัติ | act=waitstate | src=QQT(new1) | scr=/ | ejb=WFControllerFacade.waitstate
  [9] อนุมัติใบเสนอราคา | act=confirm | src=QQT(wait) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
  [10] ไม่อนุมัติใบเสนอราคา | act=confirm | src=QQT(wait) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
  [11] ส่งคืนแก้ไข | act=confirm | src=QQT(wait) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
  [12] ปิดใบเสนอราคา | act=confirm | src=QQT(active) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
  [13] New Patial | act=waitstate | src=QQT(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [14] Approve Patial | act=waitstate | src=QQT(success) | scr=/ | ejb=WFControllerFacade.waitstate
  [15] ปิดใบเสนอราคา | act=confirm | src=QQT(new1_patial) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
  [16] ปิดใบเสนอราคา | act=confirm | src=QQT(active_patial) | scr=/ | ejb=QuotationquickFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### QQT_M_001_UpadateToApproveState

```
action-handler-ejbs name=QQT_M_001_UpadateToApproveState
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::,"txNo:refTxNo|txType:refTxType","true")}
      process ⇒ $P..{"state_1",new String("wait")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("user_define_status").equals("y")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_1|state_1 orderno=2 returnkey=toApproveState
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=toApproveState condition=[RT]returnactionmain[ERT].getString("user_define_status").equals("y") facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT],"txNo:refTxNo|txType:refTxType","true")$*$state#string#Const#wait
```


### QUICK_M_001_UpdateAfterEditApprove

```
action-handler-ejbs name=QUICK_M_001_UpdateAfterEditApprove
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ (red.plugin.core.sd.ActionList.changeStateToEditAfterSendApprove($F,$P.getProperty("model").getString("txNo"),$P.getProperty("model").getString("txType")))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=debugLog parameter-list=paramP_1 orderno=2 returnkey=RED_178669528676826
```

stringlist:
```
handler-ejbs
  handler-ejb action=debugLog actionname=RED_178669528676826 condition=(red.plugin.core.sd.ActionList.changeStateToEditAfterSendApprove($F,$P.getProperty("model").getString("txNo"),$P.getProperty("model").getString("txType"))) facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
```


## มุมมองเอกสารใน BP (bpbdview)

`QUICK_SD_001_QUOTATION_NEW.xml`

```
bpbd-view
  businessprocess name=QUICK_SD_001_QUOTATION_NEW
```

