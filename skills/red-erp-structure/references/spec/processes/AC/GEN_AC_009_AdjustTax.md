# BP GEN_AC_009_AdjustTax

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/GEN_AC_009_AdjustTax.xml`
- โมดูล: AC

## ขั้นตอน (flow)

```
== GEN_AC_009_AdjustTax [General]
  [1] สร้างใบปรับปรุงภาษี | act=newFrom | src=ATX([INITIAL]) | scr=ATX/create | ejb=WFControllerFacade.changeStateWFDIList,AdjusttaxFacade.create
  [2] waitstate | act=waitstate | src=ATX(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [4] แก้ไขใบปรับปรุงภาษี | act=update | src=ATX(new) | scr=ATX/create | ejb=WFControllerFacade.changeStateWFDIList,AdjusttaxFacade.update
  [5] ยืนยันใบปรับปรุงภาษี | act=confirm | src=ATX(new) | scr=/ | ejb=WFControllerFacade.changeStateWFDIList,AdjusttaxFacade.getWFDIReferenceList
```

## predefine action (กฎ/การคำนวณ/การเรียก EJB ในแต่ละขั้น)

### GEN_FI_M_Update_ITX_from_ATX

```
action-handler-ejbs name=GEN_FI_M_Update_ITX_from_ATX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-01")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=GEN_FI_M_Update_ITX_from_ATX parameter-list=paramP_1 orderno=2 returnkey=add_PTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")}
      process ⇒ $P..{"state_2",new String("activeS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-01")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=activeS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")}
      process ⇒ $P..{"state_3",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-01")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")}
      process ⇒ $P..{"state_4",new String("successS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-01")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=successS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")}
      process ⇒ $P..{"state_5",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-01")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_6",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-02")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=GEN_FI_Create_ITX_BY_ATX_delete parameter-list=paramP_6 orderno=7 returnkey=delete_PTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")}
      process ⇒ $P..{"state_7",new String("activeTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-02")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(::RED:DATAFROM::.getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\")")}
      process ⇒ $P..{"state_8",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-02")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(::RED:DATAFROM::.getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")}
      process ⇒ $P..{"state_9",new String("successTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-02")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=successTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST(::RED:DATAFROM::.getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")")}
      process ⇒ $P..{"state_10",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-02")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_11",::RED:DATAFROM::.getProperty("inputtax_txno")}
      process ⇒ $P..{"model_11",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_ITX_BY_ATX_SUMheader","InputtaxFacade",::RED:DATAFROM::.getProperty("inputtax_txno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-01") || ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-02")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=InputtaxFacade action=update parameter-list=oldTxNo_11|model_11 orderno=12 returnkey=sumHeader
```

stringlist:
```
handler-ejbs
  handler-ejb action=GEN_FI_M_Update_ITX_from_ATX actionname=add_PTX condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-01") facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=activeS condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-01") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")$*$state#string#Const#activeS
  handler-ejb action=changeStateWFDIList actionname=active condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-01") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=successS condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-01") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")$*$state#string#Const#successS
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-01") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")$*$state#string#Const#success
  handler-ejb action=GEN_FI_Create_ITX_BY_ATX_delete actionname=delete_PTX condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-02") facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=activeTS condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-02") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")$*$state#string#Const#activeTS
  handler-ejb action=changeStateWFDIList actionname=activeT condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-02") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\")")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=successTS condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-02") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")$*$state#string#Const#successTS
  handler-ejb action=changeStateWFDIList actionname=successT condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-02") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("InputtaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"PurchasetaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")")$*$state#string#Const#successT
  handler-ejb action=update actionname=sumHeader condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-01") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-02") facade=InputtaxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("inputtax_txno")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_ITX_BY_ATX_SUMheader[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_UPDATE_ITX_BY_ATX_SUMheader](../../mappings/GEN_FI_UPDATE_ITX_BY_ATX_SUMheader.md) - จาก `-` → `Inputtax`

### GEN_FI_M_Update_OTX_from_ATX

```
action-handler-ejbs name=GEN_FI_M_Update_OTX_from_ATX
  industry-sector ⇒ null
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-03")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=GEN_FI_M_Update_ITX_from_ATX parameter-list=paramP_1 orderno=2 returnkey=add_OTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_2",(new Integer(0))}
      process ⇒ $P..{"refList_2",LIST(::RED:DATAFROM::.getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")}
      process ⇒ $P..{"state_2",new String("activeS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-03")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_2|refList_2|state_2 orderno=3 returnkey=activeS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_3",(new Integer(0))}
      process ⇒ $P..{"refList_3",LIST(::RED:DATAFROM::.getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")}
      process ⇒ $P..{"state_3",new String("active")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-03")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_3|refList_3|state_3 orderno=4 returnkey=active
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_4",(new Integer(0))}
      process ⇒ $P..{"refList_4",LIST(::RED:DATAFROM::.getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")}
      process ⇒ $P..{"state_4",new String("successS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-03")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_4|refList_4|state_4 orderno=5 returnkey=successS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_5",(new Integer(0))}
      process ⇒ $P..{"refList_5",LIST(::RED:DATAFROM::.getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")}
      process ⇒ $P..{"state_5",new String("success")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-03")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_5|refList_5|state_5 orderno=6 returnkey=success
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_6",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-04")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=GEN_FI_Create_ITX_BY_ATX_delete parameter-list=paramP_6 orderno=7 returnkey=delete_OTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_7",(new Integer(0))}
      process ⇒ $P..{"refList_7",LIST(::RED:DATAFROM::.getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")}
      process ⇒ $P..{"state_7",new String("activeTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-04")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_7|refList_7|state_7 orderno=8 returnkey=activeTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_8",(new Integer(0))}
      process ⇒ $P..{"refList_8",LIST(::RED:DATAFROM::.getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\")")}
      process ⇒ $P..{"state_8",new String("activeT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-04")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_8|refList_8|state_8 orderno=9 returnkey=activeT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_9",(new Integer(0))}
      process ⇒ $P..{"refList_9",LIST(::RED:DATAFROM::.getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")}
      process ⇒ $P..{"state_9",new String("successTS")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-04")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_9|refList_9|state_9 orderno=10 returnkey=successTS
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"pi_ID_10",(new Integer(0))}
      process ⇒ $P..{"refList_10",LIST(::RED:DATAFROM::.getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")")}
      process ⇒ $P..{"state_10",new String("successT")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-04")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=changeStateWFDIList parameter-list=pi_ID_10|refList_10|state_10 orderno=11 returnkey=successT
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"oldTxNo_11",::RED:DATAFROM::.getProperty("outputtax_txno")}
      process ⇒ $P..{"model_11",red.mapping.Model2ModelUtil.setpredefineModel("GEN_FI_UPDATE_OTX_BY_ATX_SUMheader","OutputtaxFacade",::RED:DATAFROM::.getProperty("outputtax_txno"),::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-03") || ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-04")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=OutputtaxFacade action=update parameter-list=oldTxNo_11|model_11 orderno=12 returnkey=sumHeader
```

stringlist:
```
handler-ejbs
  handler-ejb action=GEN_FI_M_Update_ITX_from_ATX actionname=add_OTX condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-03") facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=activeS condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-03") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeTS\")")$*$state#string#Const#activeS
  handler-ejb action=changeStateWFDIList actionname=active condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-03") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeT\")")$*$state#string#Const#active
  handler-ejb action=changeStateWFDIList actionname=successS condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-03") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successTS\")")$*$state#string#Const#successS
  handler-ejb action=changeStateWFDIList actionname=success condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-03") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successT\")")$*$state#string#Const#success
  handler-ejb action=GEN_FI_Create_ITX_BY_ATX_delete actionname=delete_OTX condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-04") facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
  handler-ejb action=changeStateWFDIList actionname=activeTS condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-04") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"activeS\")")$*$state#string#Const#activeTS
  handler-ejb action=changeStateWFDIList actionname=activeT condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-04") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"active\")")$*$state#string#Const#activeT
  handler-ejb action=changeStateWFDIList actionname=successTS condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-04") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"successS\")")$*$state#string#Const#successTS
  handler-ejb action=changeStateWFDIList actionname=successT condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-04") facade=WFControllerFacade parameter=pi_ID#string#System#(new Integer(0))$*$refList#models#System#LIST([RT]returnactionmain[ERT].getProperty("OutputTaxItem"),"flow_refdoctype:refTxType|flow_refdocno:refTxNo","$F.{\"SalestaxinvoiceFacade\",$ITEM.{\"flow_refdocno\"}}.getProperty(\"status\").equals(\"success\")")$*$state#string#Const#successT
  handler-ejb action=update actionname=sumHeader condition=[RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-03") [OR] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-04") facade=OutputtaxFacade parameter=oldTxNo#String#System#[RT]returnactionmain[ERT].getProperty("outputtax_txno")$*$model#model#setpredefinemodel#GEN_FI_UPDATE_OTX_BY_ATX_SUMheader[RT]returnactionmain[ERT]
```

- mapping [GEN_FI_UPDATE_OTX_BY_ATX_SUMheader](../../mappings/GEN_FI_UPDATE_OTX_BY_ATX_SUMheader.md) - จาก `-` → `Outputtax`

### GEN_FI_M_Create_Revert_GLTX_fromATX

```
action-handler-ejbs name=GEN_FI_M_Create_Revert_GLTX_fromATX
  industry-sector ⇒ Gen
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"paramP_1",$P.{"model"}.getString("txNo")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("OutputTaxItem").size()>0 && ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-03")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=PluginControllerFacade action=adjusttax_create_revert_GLTX parameter-list=paramP_1 orderno=2 returnkey=createGLTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"model_2",red.mapping.Model2ModelUtil.setpredefineModel("GEN_AC_ATX_Create_DC_UNDO_GLTX_STX","DoccontrolFacade",::RED:DATAFROM::,$F,$P)}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("OutputTaxItem").size()>0 && ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-04")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=DoccontrolFacade action=create parameter-list=model_2 orderno=3 returnkey=revertGLTX
  action-handler-ejbs
    pre-process
      process ⇒ $P..{"user_ID_3",$CURRENTUSERID}
      process ⇒ $P..{"docList_3",LIST($F.getModels("DoccontrolFacade","parent_refdocno="+::RED:DATAFROM::.getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")}
      process ⇒ $P..{"state_3",new String("new")}
      process ⇒ $P..{"bpName_3",new String("GEN_AC_011_UNDO_GLTX_STX")}
    and-condition
      condition ⇒ ::RED:DATAFROM::.getProperty("OutputTaxItem").size()>0 && ::RED:DATAFROM::.getString("movementtypeCode").equals("ATX-04")
      condition ⇒ 0<=0
    action-handler-ejbs orderno=1
      action-handler-ejb facade=WFControllerFacade action=createDIPIByDocList parameter-list=user_ID_3|docList_3|state_3|bpName_3 orderno=4 returnkey=changeToFlow
```

stringlist:
```
handler-ejbs
  handler-ejb action=adjusttax_create_revert_GLTX actionname=createGLTX condition=[RT]returnactionmain[ERT].getProperty("OutputTaxItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-03") facade=PluginControllerFacade parameter=paramP#String#System#$P.{"model"}.getString("txNo")#String#System#[RT]returnactionmain[ERT]
  handler-ejb action=create actionname=revertGLTX condition=[RT]returnactionmain[ERT].getProperty("OutputTaxItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-04") facade=DoccontrolFacade parameter=model#model#setpredefinemodel#GEN_AC_ATX_Create_DC_UNDO_GLTX_STX[RT]returnactionmain[ERT]
  handler-ejb action=createDIPIByDocList actionname=changeToFlow condition=[RT]returnactionmain[ERT].getProperty("OutputTaxItem").size()>0 [AND] [RT]returnactionmain[ERT].getString("movementtypeCode").equals("ATX-04") facade=WFControllerFacade parameter=user_ID#integer#System#$CURRENTUSERID$*$docList#models#System#LIST($F.getModels("DoccontrolFacade","parent_refdocno="+[RT]returnactionmain[ERT].getProperty("txNo")),"txno:refTxNo|txtype:refTxType","true")$*$state#string#Const#new$*$bpName#string#Const#GEN_AC_011_UNDO_GLTX_STX
```

- mapping [GEN_AC_ATX_Create_DC_UNDO_GLTX_STX](../../mappings/GEN_AC_ATX_Create_DC_UNDO_GLTX_STX.md) - จาก `-` → `Doccontrol`

## มุมมองเอกสารใน BP (bpbdview)

`GEN_AC_009_AdjustTax.xml`

```
bpbd-view
  businessprocess name=GEN_AC_009_AdjustTax
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `GEN_AC_009_AdjustTax.xml`
- accept: roles `Super_GEN_AC_009_AdjustTax_A1` → flow 1,300004,300005,300006,300008
- accept: roles `Super_GEN_AC_009_AdjustTax_A2` → flow 300004,300005,300006,300008,2
- accept: roles `Super_GEN_AC_009_AdjustTax_A4` → flow 4,300004,300005,300006,300008
- accept: roles `Super_GEN_AC_009_AdjustTax_A5` → flow 5,300004,300005,300006,300008
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,300004,300005,300006,300008,2

### สิทธิ์ย้อน/undo แต่ละขั้น (undoworkflowsecurity) — `GEN_AC_009_AdjustTax.xml`
- accept: roles `Super_GEN_AC_009_AdjustTax_A1_U` → flow 1,300004,300005,300006,300008
- accept: roles `Super_GEN_AC_009_AdjustTax_A4_U` → flow 4,300004,300005,300006,300008
- accept: roles `Super_GEN_AC_009_AdjustTax_A5_U` → flow 5,300004,300005,300006,300008
- accept: roles `Super_SUPER_FLOW` → flow 1,4,5,300004,300005,300006,300008

