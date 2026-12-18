# BP GEN_FI_001_AP

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_FI_001_AP.xml`
- โมดูล: FI

## ขั้นตอน (flow)

```
== GEN_FI_001_AP [General]
  [1] สร้างใบตั้งเจ้าหนี้ | act=newFrom | src=AP([INITIAL]),PO(active2)@GEN_PC_003,PO(active2AR)@GEN_PC_003,PO(active2ARC)@GEN_PC_003,PO(active3)@GEN_PC_003,PO(active3AR)@GEN_PC_003,PO(active3ARC)@GEN_PC_003,PO(active3AP)@GEN_PC_003,IB(active1)@GEN_PC_005,IB(active1AP)@GEN_PC_005,PO(active1)@GEN_PC_003,IB(active1AP_R)@GEN_PC_005,IB(active1AP_RC)@GEN_PC_005 | scr=AP/create | ejb=ApFacade.create
  [2] ยืนยันใบตั้งเจ้าหนี้ | act=confirm | src=AP(new) | scr=/ | ejb=ApFacade.getWFDIReferenceList
  [4] ยืนยันใบตั้งเจ้าหนี้ | act=confirm | src=AP(wait) | scr=/ | ejb=ApFacade.getWFDIReferenceList
  [5] รอปรับปรุงเจ้าหนี้ | act=waitstate | src=AP(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [6] รอบันทึกใบกำกับภาษี | act=waitstate | src=AP(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] รอบันทึกรายการลงบัญชี | act=waitstate | src=AP(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [8] บันทึกรายตัว | act=waitstate | src=AP(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [10] แก้ไขใบตั้งเจ้าหนี้ | act=update | src=AP(wait) | scr=AP/create | ejb=ApFacade.update
  [9] ปิดใบตั้งเจ้าหนี้ | act=confirm | src=AP(active1) | scr=/ | ejb=ApFacade.getWFDIReferenceList
  [11] รออนุมัติใบปรับปรุงหนี้ | act=waitstate | src=AP(active1) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_FTM_001_AP_CREATE_PTX

```
action-handler-ejbs name=GEN_FI_FTM_001_AP_CREATE_PTX
  industry-sector ⇒ gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Create_PTX_BY_AP","PurchasetaxinvoiceFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PurchasetaxinvoiceFacade action=create parameter-list=model_1 orderno=2 returnkey=createPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_2",$CURRENTUSERID}
      process ⇒ $P..{"docList_2",LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("new")}
      process ⇒ $P..{"bpName_2",new String("GEN_FI_004_Purchase_TaxInvoice")}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_2|docList_2|state_2|bpName_2 orderno=3 returnkey=createflowPTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_Update_Invoice_payStatus_after_auto_PTX","ApFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ $VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y") && ::RED:DATAFROM::.getProperty("InvoiceItem").size()>0 && ::RED:DATAFROM::.getInt("vat_type")!=0
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update state after create
```

stringlist:
```
handler-ejbs
  handler-ejb action=create actionname=createPTX condition=$VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y")[AND][RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0[AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 facade=PurchasetaxinvoiceFacade parameter=model#model#setpredefinemodel#GEN_PC_Create_PTX_BY_AP[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=createflowPTX condition=$VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y")[AND][RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0[AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("PurchasetaxinvoiceFacade","flow_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_FI_004_Purchase_TaxInvoice
  handler-ejb action=update actionname=update state after create condition=$VG.getString("GEN_FI_001_AP_AUTO_CREATE_PTX").equals("Y")[AND][RT]returnactionmain[ERT].getProperty("InvoiceItem").size()>0[AND][RT]returnactionmain[ERT].getInt("vat_type")!=0 facade=ApFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_FI_Update_Invoice_payStatus_after_auto_PTX[RT]returnactionmain[ERT]
```

- mapping [GEN_PC_Create_PTX_BY_AP](../../mappings/GEN_PC_Create_PTX_BY_AP.md) - จาก `-` → `Purchasetaxinvoice`
- mapping [GEN_FI_Update_Invoice_payStatus_after_auto_PTX](../../mappings/GEN_FI_Update_Invoice_payStatus_after_auto_PTX.md) - จาก `-` → `Ap`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_FI_001_AP.xml`

```
bpbd-view
  businessprocess name=GEN_FI_001_AP
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_FI_001_AP.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `Super_SUPER_FLOW` → flow 1,4,10
- accept: roles `BS_by_system` → flow 2

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_FI_001_AP.xml`
- accept: roles `Super_SUPER_FLOW` → flow 2,4

