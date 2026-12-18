# BP GEN_SD_001

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_SD_001.xml`
- โมดูล: SD

## ขั้นตอน (flow)

```
== GEN_SD_001 [General]
  [1] สร้างใบสั่งขาย | act=newFrom | src=SO([INITIAL]) | scr=SO/create | ejb=WFControllerFacade.changeStateWFDIList,SaleorderFacade.create,SaleorderFacade.update
  [2] แก้ไขใบสั่งขาย | act=update | src=SO(new) | scr=SO/create | ejb=SaleorderFacade.update
  [3] ส่งไปอนุมัติใบสั่งขาย | act=confirm | src=SO(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,SaleorderFacade.getWFDIReferenceList,ApproveFacade.create
  [4] อนุมัติใบสั่งขายเงื่อนไขแบบที่1 | act=approve | src=SO(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,SaleorderFacade.getWFDIReferenceList
  [5] อนุมัติใบสั่งขายเงื่อนไขแบบที่2 | act=approve | src=SO(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,SaleorderFacade.getWFDIReferenceList
  [6] อนุมัติใบสั่งขายเงื่อนไขแบบที่3 | act=approve | src=SO(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,SaleorderFacade.getWFDIReferenceList
  [7] Auto ยืนยันใบ SD | act=confirm | src=SO(active) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,ApproveFacade.remove,SaleorderFacade.getWFDIReferenceList,PluginControllerFacade.changeStateParentSO
  [11] ปิดใบสั่งขาย | act=confirm | src=SO(active2),SO(active3),SO(active4),SO(active5),SO(active1),SO(active1P),SO(active2P),SO(active3P),SO(active4P),SO(active5P) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
  [8] เอกสารแนบการอนุมัติใบสั่งขาย | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [9] ขายเชื่อ | act=waitstate | src=SO(active1) | scr=/ | ejb=WFControllerFacade.waitstate
  [10] Auto ปิดถ้า SO หมดอายุ | act=confirm | src=SO(active1) | scr=/ | ejb=SaleorderFacade.getWFDIReferenceList
  [12] ขายเงินมัดจำ/ขายเงินสด | act=waitstate | src=SO(active2) | scr=/ | ejb=WFControllerFacade.waitstate
  [13] ขายบริการ | act=waitstate | src=SO(active3) | scr=/ | ejb=WFControllerFacade.waitstate
  [14] ขาย Consignment | act=waitstate | src=SO(active4) | scr=/ | ejb=WFControllerFacade.waitstate
  [17] ขายบริการชำระเป็นงวด | act=waitstate | src=SO(active5) | scr=/ | ejb=WFControllerFacade.waitstate
  [16] รอปิดเอกสาร | act=waitstate | src=SO(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [18] รอปิดเอกสาร2 | act=waitstate | src=SO(active1P) | scr=/ | ejb=WFControllerFacade.waitstate
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_SD_SO_Update_AfterCreate

```
action-handler-ejbs name=GEN_SD_SO_Update_AfterCreate
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_UPDATE_SO_Settlement","SaleorderFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=is_settlement
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_2",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_SD_UPDATE_SO_DeliveryStatus","SaleorderFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ false
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_2|model_2 orderno=3 returnkey=delivery_status
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_3",::RED:DATAFROM::.getProperty("txNo")}
      process ⇒ $P..{"model_3",red.mapping.Model2ModelUtil.setpredefineModel("Update_Tolerance_SO","SaleorderFacade",::RED:DATAFROM::.getProperty("txNo"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=SaleorderFacade action=update parameter-list=oldTxNo_3|model_3 orderno=4 returnkey=update_tolerance
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=is_settlement facade=SaleorderFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_SD_UPDATE_SO_Settlement[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=delivery_status condition=false facade=SaleorderFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#GEN_SD_UPDATE_SO_DeliveryStatus[RT]returnactionmain[ERT]
  handler-ejb action=update actionname=update_tolerance facade=SaleorderFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("txNo")$*$model#model#setpredefinemodel#Update_Tolerance_SO[RT]returnactionmain[ERT]
```

- mapping [GEN_SD_UPDATE_SO_Settlement](../../mappings/GEN_SD_UPDATE_SO_Settlement.md) - จาก `-` → `Saleorder`
- mapping [GEN_SD_UPDATE_SO_DeliveryStatus](../../mappings/GEN_SD_UPDATE_SO_DeliveryStatus.md) - จาก `-` → `Saleorder`
- mapping Update_Tolerance_SO — ไม่พบไฟล์

## มุมมองเอกสารใน BP (bpbdview)

`GEN_SD_001.xml`

```
bpbd-view
  businessprocess name=GEN_SD_001
```

## ตัวกรอง worklist

`GEN_SD_001.xml`

```
workflow-filter
  business-process name=GEN_SD_001
    flows
      flow flow-id=3
        filter-attribute doc-id=1003
          filter-attribute-member businessdocument-from=SO data-type=red.inf.saleorder.saleorder.SaleorderModel flow-destination=4
            attributes data-level=bp
              attribute search-field=v1
              attribute search-field=v2
              attribute search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute search-field=v11
              attribute search-field=v12
            attributes data-level=flow
              attribute data-from=txNo data-type=java.lang.String search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String search-field=v2
              attribute data-from=createbyName data-type=java.lang.String search-field=v3
              attribute data-from=vat_businesspartnerName data-type=java.lang.String search-field=v4
              attribute data-from=present_toName data-type=java.lang.String search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
        filter-attribute doc-id=2003
          filter-attribute-member businessdocument-from=SO data-type=red.inf.saleorder.saleorder.SaleorderModel flow-destination=5
            attributes data-level=bp
              attribute search-field=v1
              attribute search-field=v2
              attribute search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute search-field=v11
              attribute search-field=v12
            attributes data-level=flow
              attribute data-from=txNo data-type=java.lang.String description=เลขที่เอกสาร search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String description=เลขที่อ้างอิง search-field=v2
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute data-from=vat_businesspartner_name data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute data-from=present_toName data-type=java.lang.String description=เสนอ search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
        filter-attribute doc-id=3003
          filter-attribute-member businessdocument-from=SO data-type=red.inf.saleorder.saleorder.SaleorderModel flow-destination=6
            attributes data-level=bp
              attribute search-field=v1
              attribute search-field=v2
              attribute search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute search-field=v11
              attribute search-field=v12
            attributes data-level=flow
              attribute data-from=txNo data-type=java.lang.String description=เลขที่เอกสาร search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String description=เลขที่อ้างอิง search-field=v2
              attribute data-from=createbyName data-type=java.lang.String description=ผู้จัดทำ search-field=v3
              attribute data-from=vat_businesspartner_name data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute data-from=present_toName data-type=java.lang.String description=เสนอ search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=1
        filter-attribute doc-id=1001
          filter-attribute-member businessdocument-from=SO data-type=red.inf.saleorder.saleorder.SaleorderModel flow-destination=2,3
            attributes data-level=bp
              attribute search-field=v1
              attribute search-field=v2
              attribute search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute search-field=v11
              attribute search-field=v12
            attributes data-level=flow
              attribute data-from=txNo data-type=java.lang.String search-field=v1
              attribute data-from=flow_refdocno data-type=java.lang.String search-field=v2
              attribute data-from=createbyName data-type=java.lang.String search-field=v3
              attribute data-from=vat_businesspartnerName data-type=java.lang.String search-field=v4
              attribute data-from=present_toName data-type=java.lang.String search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=7
      flow flow-id=4
        filter-attribute doc-id=1004
          filter-attribute-member businessdocument-from=SO data-type=red.inf.saleorder.saleorder.SaleorderModel flow-destination=8
            attributes data-level=bp
              attribute search-field=v1
              attribute search-field=v2
              attribute search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute search-field=v11
              attribute search-field=v12
            attributes data-level=flow
              attribute search-field=v1
              attribute search-field=v2
              attribute search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute search-field=v6
              attribute search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute search-field=v11
              attribute search-field=v12
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_SD_001.xml`
- accept: roles `REDField` → flow 4|role|SO.role_destination
- accept: roles `AUTOACTION_autoactionrole` → flow 7,300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048
- accept: roles `BS_by_system` → flow 7
- accept: roles `GEN_SD_001_A1` → flow 1,300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048
- accept: roles `GEN_SD_001_A10` → flow 300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048,10
- accept: roles `GEN_SD_001_A11` → flow 11,300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048
- accept: roles `GEN_SD_001_A2` → flow 2,300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048
- accept: roles `GEN_SD_001_A3` → flow 3,300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048
- accept: roles `GEN_SD_001_A4` → flow 4,300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048
- accept: roles `GEN_SD_001_A5` → flow 5,300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048
- accept: roles `GEN_SD_001_A6` → flow 6,300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048
- accept: roles `REDField` → flow 4|role|SO.role_destination
- accept: roles `Super_SUPER_FLOW` → flow 1,2,3,4,5,6,11,300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048,10

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_SD_001.xml`
- accept: roles `GEN_SD_001_A1_U` → flow 300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048,1
- accept: roles `GEN_SD_001_A3_U` → flow 300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048,3
- accept: roles `GEN_SD_001_A4_U` → flow 300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048,4
- accept: roles `GEN_SD_001_A5_U` → flow 300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048,5
- accept: roles `GEN_SD_001_A6_U` → flow 300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048,6
- accept: roles `GEN_SD_001_A7_U` → flow 300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048,7
- accept: roles `Super_SUPER_FLOW` → flow 300004,300009,3000010,3000011,3000012,3000023,3000028,3000029,3000021,3000024,3000030,3000031,3000035,3000041,3000044,3000045,3000046,3000047,3000048,4,5,6,7,3,1

