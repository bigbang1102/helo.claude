# BP GEN_AC_004_WitholdingTaxForm

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AC_004_WitholdingTaxForm.xml`
- โมดูล: AC

## ขั้นตอน (flow)

```
== GEN_AC_004_WitholdingTaxForm [General]
  [1] สร้างใบนำส่งภาษีเงินได้หัก ณ. ที่จ่าย | act=newFrom | src=WF([INITIAL]),WHT(activeT)@GEN_FI_015_Taxtx,WHT(active1T)@GEN_FI_015_Taxtx | scr=WF/create | ejb=WFControllerFacade.changeStateWFDIList,WitholdingtaxformFacade.create
  [2] ยืนยันใบนำส่งภาษีเงินได้หัก ณ. ที่จ่าย | act=confirm | src=WF(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WitholdingtaxformFacade.getWFDIReferenceList
  [6] แก้ไขใบนำส่งภาษีเงินได้หัก ณ. ที่จ่าย | act=update | src=WF(wait) | scr=WF/create | ejb=WitholdingtaxformFacade.update
  [7] ยืนยันใบนำส่งภาษีเงินได้หัก ณ. ที่จ่าย | act=confirm | src=WF(wait) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,WitholdingtaxformFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_AC_004_M_changeWHT_from_WF_undo

```
action-handler-ejbs name=GEN_AC_004_M_changeWHT_from_WF_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeP\")")}
      process ⇒ $P..{"state_1",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("WHT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=Undo_WHT_active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1P\")")}
      process ⇒ $P..{"state_2",new String("active1T")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("WHT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=Undo_WHT_active1
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=Undo_WHT_active condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("WHT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeP\")")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=Undo_WHT_active1 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("WHT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1P\")")$*$state#string#Const#active1T
```


### GEN_AC_004_M_changeWHT_from_WF

```
action-handler-ejbs name=GEN_AC_004_M_changeWHT_from_WF
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") || ($F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active1\") || $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active2\") || $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"wait2\"))")}
      process ⇒ $P..{"state_1",new String("activeP")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("WHT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=WHT_notCancel_activeP
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1\") || !($F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active1\") || $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active2\") || $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"wait2\"))")}
      process ⇒ $P..{"state_2",new String("active1P")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("WHT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=WHT_notCancel_active1P
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=WHT_notCancel_activeP condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("WHT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") [OR] ($F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active1\") [OR] $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active2\") [OR] $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"wait2\"))")$*$state#string#Const#activeP
  handler-ejb action=changeStateWFDIList actionname=WHT_notCancel_active1P condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("WHT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1\") [OR] !($F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active1\") [OR] $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active2\") [OR] $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"wait2\"))")$*$state#string#Const#active1P
```


### GEN_AC_WF_WHT_undo

```
action-handler-ejbs name=GEN_AC_WF_WHT_undo
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_1",(new Integer(0))}
      process ⇒ $P..{"refList_1",LIST(::RED:DATAFROM::.getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") || $F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeP\")")}
      process ⇒ $P..{"state_1",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("WHT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_1|refList_1|state_1 orderno=2 returnkey=RED_158919369257912
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1\") || $F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1P\")")}
      process ⇒ $P..{"state_2",new String("active1T")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("WHT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=RED_158919369357812
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") && ($F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active1\") || $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active2\") || $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"wait2\"))")}
      process ⇒ $P..{"state_3",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("WHT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=RED_158919369449853
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") && !($F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active1\") || $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active2\") || $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"wait2\"))")}
      process ⇒ $P..{"state_4",new String("active1T")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("flow_refdoctype").equals("WHT")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=RED_15891936954005
```

stringlist:
```
handler-ejbs
  handler-ejb action=changeStateWFDIList actionname=RED_158919369257912 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("WHT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\") [OR] $F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeP\")")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=RED_158919369357812 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("WHT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1\") [OR] $F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active1P\")")$*$state#string#Const#active1T
  handler-ejb action=changeStateWFDIList actionname=RED_158919369449853 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("WHT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") [AND] ($F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active1\") [OR] $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active2\") [OR] $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"wait2\"))")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=RED_15891936954005 condition=[RT]returnactionmain[ERT].getString("flow_refdoctype").equals("WHT") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("WitholdingtaxItem").groupBy("flow_refdocno"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\") [AND] !($F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active1\") [OR] $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"active2\") [OR] $F.{\"PvFacade\",($F.{\"TaxtxFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"flow_refdocno\"))}.getProperty(\"status\").equals(\"wait2\"))")$*$state#string#Const#active1T
```


## มุมมองเอกสารใน BP (bpbdview)

`GEN_AC_004_WitholdingTaxForm.xml`

```
bpbd-view
  businessprocess name=GEN_AC_004_WitholdingTaxForm
```

## ตัวกรอง worklist

`GEN_AC_004_WitholdingTaxForm.xml`

```
workflow-filter
  business-process name=GEN_AC_004_WitholdingTaxForm
    flows
      flow flow-id=2
        filter-attribute doc-id=2002
          filter-attribute-member businessdocument-from=WF data-type=red.inf.witholdingtaxform.witholdingtaxform.WitholdingtaxformModel flow-destination=6,7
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
              attribute search-field=v3
              attribute search-field=v4
              attribute search-field=v5
              attribute data-from=remark data-type=java.lang.String search-field=v6
              attribute data-from=vat_month data-type=java.lang.Integer search-field=v7
              attribute search-field=v8
              attribute search-field=v9
              attribute search-field=v10
              attribute data-from=txDate data-type=java.sql.Date search-field=v11
              attribute data-from=createtime data-type=java.sql.Timestamp search-field=v12
      flow flow-id=1
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AC_004_WitholdingTaxForm.xml`
- accept: roles `AUTOACTION_autoactionrole` → flow 2
- accept: roles `BS_by_system` → flow 2
- accept: roles `GEN_AC_004_WitholdingTaxForm_A1` → flow 1,300003,300006,300007
- accept: roles `GEN_AC_004_WitholdingTaxForm_A6` → flow 300003,300006,300007
- accept: roles `GEN_AC_004_WitholdingTaxForm_A7` → flow 7,300003,300006,300007
- accept: roles `Super_SUPER_FLOW` → flow 1,7

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AC_004_WitholdingTaxForm.xml`
- accept: roles `GEN_AC_004_WitholdingTaxForm_A2_U` → flow 2,300003,300006,300007
- accept: roles `GEN_AC_004_WitholdingTaxForm_A2_U` → flow 2,300003,300006,300007
- accept: roles `GEN_AC_004_WitholdingTaxForm_A6_U` → flow 300003,300006,300007
- accept: roles `GEN_AC_004_WitholdingTaxForm_A7_U` → flow 7,300003,300006,300007
- accept: roles `Super_SUPER_FLOW` → flow 2,6,7

