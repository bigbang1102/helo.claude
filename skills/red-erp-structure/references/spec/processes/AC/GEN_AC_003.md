# BP GEN_AC_003

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AC_003.xml`
- โมดูล: AC

## ขั้นตอน (flow)

```
== GEN_AC_003 [General]
  [1] สร้างใบนำส่งภาษีมูลค่าเพิ่ม | act=newFrom | src=VF([INITIAL]),IX(success)@GEN_AC_001,OX(success)@GEN_AC_002 | scr=VF/create | ejb=WFControllerFacade.changeStateWFDIList,VatformFacade.create
  [4] แก้ไขใบนำส่งภาษีมูลค่าเพิ่ม | act=update | src=VF(new) | scr=VF/create | ejb=VatformFacade.update
  [3] ยืนยันใบนำส่งภาษีมูลค่าเพิ่ม | act=confirm | src=VF(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,VatformFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_AC_M_003_Update_Taxform

```
action-handler-ejbs name=GEN_AC_M_003_Update_Taxform
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_1",LIST($F.getModels("OutputtaxFacade",::RED:DATAFROM::.getString("outputtax_refdocno")) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_1",new String("success")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getString("outputtax_refdocno").equals(""))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=OTX_success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",$P.{"pi_ID"}}
      process ⇒ $P..{"refList_2",LIST($F.getModels("InputtaxFacade",::RED:DATAFROM::.getString("inputtax_refdocno")) , "txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_2",new String("success")}
    and-condition
      condition ⇒ !(::RED:DATAFROM::.getString("inputtax_refdocno").equals(""))
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=ITX_success
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=OTX_success condition=!([RT]returnactionmain[ERT].getString("outputtax_refdocno").equals("")) facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("OutputtaxFacade",[RT]returnactionmain[ERT].getString("outputtax_refdocno")) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success
  handler-ejb action=changeStateWFDIList actionname=ITX_success condition=!([RT]returnactionmain[ERT].getString("inputtax_refdocno").equals("")) facade=WFControllerFacade parameter=pi_ID#integer#System#$P.{"pi_ID"}$*$refList#models#System#LIST($F.getModels("InputtaxFacade",[RT]returnactionmain[ERT].getString("inputtax_refdocno")) , "txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#success
```


## มุมมองเอกสารใน BP (bpbdview)

`GEN_AC_003.xml`

```
bpbd-view
  businessprocess name=GEN_AC_003
```

## ตัวกรอง worklist

`GEN_AC_003.xml`

```
workflow-filter
  business-process name=GEN_AC_003
    flows
      flow flow-id=1
        filter-attribute doc-id=2001
          filter-attribute-member businessdocument-from=VF data-type=red.inf.vatform.vatform.VatformModel flow-destination=4,3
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
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=vat_netamount data-type=java.lang.Double search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AC_003.xml`
- accept: roles `GEN_AC_003_A1` → flow 1,300002,300004,300006
- accept: roles `GEN_AC_003_A3` → flow 3,300002,300004,300006
- accept: roles `GEN_AC_003_A4` → flow 4,300002,300004,300006
- accept: roles `Super_SUPER_FLOW` → flow 1,4,3

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AC_003.xml`
- accept: roles `GEN_AC_003_A1_U` → flow 1,300002,300004,300006
- accept: roles `GEN_AC_003_A3_U` → flow 3,300002,300004,300006
- accept: roles `Super_SUPER_FLOW` → flow 1,3,300002,300004,300006

