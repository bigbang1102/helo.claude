# BP GEN_PC_002_1

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_PC_002_1.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== GEN_PC_002_1 [null]
  [1] สร้างใบขอซื้อแยกกลุ่ม A | act=newFrom | src=PIA([INITIAL]) | scr=PIA/create | ejb=PriFacade.create
  [2] Auto ยืนยันใบขอซื้อแยกกลุ่ม A | act=confirm | src=PIA(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList,ApproveFacade.create
  [3] รออนุมัติครบทุกกลุ่ม | act=waitstate | src=PIA(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [4] อนุมัติใบขอซื้อแยกกลุ่ม A เงื่อนไขแบบที่1 | act=approve | src=PIA(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList
  [5] อนุมัติใบขอซื้อแยกกลุ่ม A เงื่อนไขแบบที่2ระดับ1 | act=approve | src=PIA(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList,ApproveFacade.create
  [6] เอกสารแนบการอนุมัติใบขอซื้อแยกกลุ่ม A | act=waitstate | src=PIA(wait2),PIA(active),PIA(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [7] อนุมัติใบขอซื้อแยกกลุ่ม A เงื่อนไขแบบที่2ระดับ2 | act=approve | src=PIA(approvestate) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,PriFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_PC_Pr_update_status

```
action-handler-ejbs name=GEN_PC_Pr_update_status
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Pr_Update_PistatusItem","PrFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updatePr_approve_status
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:refTxNo|flow_refdoctype:refTxType","($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PistatusItem\").findAll(\"approve_status\",\"2\")).size()==0")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_2|state_2 orderno=3 returnkey=updatePr_status
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updatePr_approve_status facade=PrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#GEN_PC_Pr_Update_PistatusItem[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=updatePr_status facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:refTxNo|flow_refdoctype:refTxType","($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PistatusItem\").findAll(\"approve_status\",\"2\")).size()==0")$*$state#string#Const#wait
```

- mapping [GEN_PC_Pr_Update_PistatusItem](../../mappings/GEN_PC_Pr_Update_PistatusItem.md) - จาก `-` → `Pr`

### GEN_PC_M_PR_001_APPROVE_UNDO

```
action-handler-ejbs name=GEN_PC_M_PR_001_APPROVE_UNDO
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"txtype_1",::RED:DATAFROM::.getString("txType")}
      process ⇒ $P..{"txno_1",::RED:DATAFROM::.getString("txNo")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=ApproveFacade action=remove parameter-list=txtype_1|txno_1 orderno=2 returnkey=remove_approve
```

stringlist:
```
handler-ejbs
  handler-ejb action=remove actionname=remove_approve facade=ApproveFacade parameter=txtype#string#System#[RT]returnactionmain[ERT].getString("txType")$*$txno#string#System#[RT]returnactionmain[ERT].getString("txNo")
```


### GEN_PC_Pr_update_status_cancel

```
action-handler-ejbs name=GEN_PC_Pr_update_status_cancel
  industry-sector ⇒ GEN
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_1",::RED:DATAFROM::.getProperty("flow_refdocno")}
      process ⇒ $P..{"model_1",red.mapping.Model2ModelUtil.setpredefineModel("GEN_PC_Pr_Update_PistatusItem","PrFacade",::RED:DATAFROM::.getProperty("flow_refdocno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PrFacade action=update parameter-list=oldTxNo_1|model_1 orderno=2 returnkey=updatePr_approve_status
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:refTxNo|flow_refdoctype:refTxType","($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PistatusItem\").findAll(\"approve_status\",\"2\")).size()==0")}
      process ⇒ $P..{"state_2",new String("wait")}
    and-condition
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=refList_2|state_2 orderno=3 returnkey=updatePR_to_wait
```

stringlist:
```
handler-ejbs
  handler-ejb action=update actionname=updatePr_approve_status facade=PrFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("flow_refdocno")$*$model#model#setpredefinemodel#GEN_PC_Pr_Update_PistatusItem[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=updatePR_to_wait facade=WFControllerFacade parameter=refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("MaterialItem").groupBy("flow_refdocno"),"flow_refdocno:refTxNo|flow_refdoctype:refTxType","($F.{\"PrFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"PistatusItem\").findAll(\"approve_status\",\"2\")).size()==0")$*$state#string#Const#wait
```

- mapping [GEN_PC_Pr_Update_PistatusItem](../../mappings/GEN_PC_Pr_Update_PistatusItem.md) - จาก `-` → `Pr`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_PC_002_1.xml`

```
bpbd-view
  businessprocess name=GEN_PC_002_1
```

`GEN_PC_002_1_1.xml`

```
bpbd-view
  businessprocess name=GEN_PC_002_1_1
```

## ตัวกรอง worklist

`GEN_PC_002_1.xml`

```
workflow-filter
  business-process name=GEN_PC_002_1
    flows
      flow flow-id=2
        filter-attribute doc-id=1002
          filter-attribute-member businessdocument-from=PIA data-type=red.inf.pri.pri.PriModel flow-destination=3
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
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=PIA data-type=red.inf.pri.pri.PriModel flow-destination=4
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
              attribute data-from=vat_businesspartnerName data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute data-from=present_toName data-type=java.lang.String description=เสนอ search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
        filter-attribute doc-id=3002
          filter-attribute-member businessdocument-from=PIA data-type=red.inf.pri.pri.PriModel flow-destination=5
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
              attribute data-from=vat_businesspartnerName data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute data-from=present_toName data-type=java.lang.String description=เสนอ search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=1
      flow flow-id=7
      flow flow-id=5
        filter-attribute doc-id=1005
          filter-attribute-member businessdocument-from=PIA data-type=red.inf.pri.pri.PriModel flow-destination=6,7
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
              attribute data-from=vat_businesspartnerName data-type=java.lang.String description=คู่ค้า search-field=v4
              attribute data-from=present_toName data-type=java.lang.String description=เสนอ search-field=v5
              attribute data-from=remark data-type=java.lang.String description=หมายเหตุ search-field=v6
              attribute data-from=netamount_after_vat data-type=java.lang.Double description=จำนวนเงิน search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date description=วันที่เสนอ search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp description=วันที่เอกสาร search-field=v12
      flow flow-id=4
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_PC_002_1.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `GEN_PC_002_1_A1` → flow 1
- accept: roles `GEN_PC_002_1_A4` → flow 4
- accept: roles `GEN_PC_002_1_A5` → flow 5
- accept: roles `GEN_PC_002_1_A7` → flow 7
- accept: roles `Super_SUPER_FLOW` → flow 1,2,4,5,7
- accept: roles `BS_by_system` → flow 2

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_PC_002_1.xml`
- accept: roles `GEN_PC_002_1_A1_U` → flow 1
- accept: roles `GEN_PC_002_1_A2_U` → flow 2
- accept: roles `GEN_PC_002_1_A3_U` → flow 3
- accept: roles `GEN_PC_002_1_A4_U` → flow 4
- accept: roles `GEN_PC_002_1_A5_U` → flow 5
- accept: roles `GEN_PC_002_1_A7_U` → flow 7
- accept: roles `Super_SUPER_FLOW` → flow 1,2,4,5,7,3

