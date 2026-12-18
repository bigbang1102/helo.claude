# documentmapping — กฎแปลงเอกสาร → รายการ movement สำหรับลงบัญชี/สต็อก (51 ไฟล์)

ที่มา `conf/red/workflow/documentmapping/*.xml` บน 233 — ใช้โดย `Model2ModelUtil.convert(<from>, <to>)` ใน `PostingProcess` (ดู `02-posting-engine.md`)
`$P.{"MaterialItem[$$itemNo].x"}` = ค่าฟิลด์ x ของแถวที่ $$itemNo ในเอกสารต้นทาง (1 แถวต้นทาง → 1 แถว movement)

## ApopenitemModel2ArapsummaryMovementModels

จาก `red.impl.arapsummary.arapsummary.ArapsummaryMovementModel` → `red.impl.arapsummary.arapsummary.ArapsummaryMovementModel` (`red.impl.arapsummary.arapsummary.ArapsummaryMovementModel`)

แหล่ง `red.inf.apopenitem.apopenitem.ApopenitemModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| detailorderno | Integer | `$P.{"GLAccountItem[$$itemNo].detailOrderNo"}` |  |
| invoicetxno | String | `$P.{"flowrefdocno"}` |  |
| invoicetxtype | String | `$P.{"flowrefdoctype"}` |  |
| invoicetxdate | Date | `$P.{"flowrefdocdate"}` |  |
| businesspartner | Long | `$F.{"BusinesspartnerFacade",$P.{"businesspartnerCode"}}.getProperty("ID")` |  |
| aptype | String | `` | Y |
| artype | String | `` |  |
| glaccount | Long | `$F.{"GlaccountFacade",$P.{"GLAccountItem[$$itemNo].glaccountCode"}}.getProperty("ID")` |  |
| payamount | Double | `$P.{"GLAccountItem[$$itemNo].payamount"}` |  |
| amount | Double | `$P.{"GLAccountItem[$$itemNo].amount"}` |  |

## ApspecialsubledgerupdateModel2PostapspecialsubledgerMovementModels

จาก `red.impl.postapspecialsubledger.postapspecialsubledger.PostapspecialsubledgerMovementModel` → `red.impl.postapspecialsubledger.postapspecialsubledger.PostapspecialsubledgerMovementModel` (`red.impl.postapspecialsubledger.postapspecialsubledger.PostapspecialsubledgerMovementModel`)

แหล่ง `red.inf.apspecialsubledgerupdate.apspecialsubledgerupdate.ApspecialsubledgerupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| description | String | `$P.{"GLAccountItem[$$itemNo].description"}` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| flow_refdoctype | String | `$P.{"flow_refdoctype"}` |  |
| flow_refdocno | String | `$P.{"flow_refdocno"}` |  |
| fiscalyears | Integer | `$P.{"fiscalyears"}` |  |
| period | Integer | `$P.{"period"}` |  |
| remark | String | `$P.{"GLAccountItem[$$itemNo].detailorderno"}` |  |
| businesspartner | Integer | `$P.{"GLAccountItem[$$itemNo].vat_businesspartnerID"}` |  |
| glaccount | Integer | `$P.{"GLAccountItem[$$itemNo].glaccountID"}` |  |
| dr | Double | `$P.{"GLAccountItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"GLAccountItem[$$itemNo].cr"}` |  |

## ApsubledgerupdateModel2PostapsubledgerMovementModels

จาก `red.impl.postapsubledger.postapsubledger.PostapsubledgerMovementModel` → `red.impl.postapsubledger.postapsubledger.PostapsubledgerMovementModel` (`red.impl.postapsubledger.postapsubledger.PostapsubledgerMovementModel`)

แหล่ง `red.inf.apsubledgerupdate.apsubledgerupdate.ApsubledgerupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| description | String | `$P.{"GLAccountItem[$$itemNo].description"}` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| flow_refdoctype | String | `$P.{"flow_refdoctype"}` |  |
| flow_refdocno | String | `$P.{"flow_refdocno"}` |  |
| fiscalyears | Integer | `$P.{"fiscalyears"}` |  |
| period | Integer | `$P.{"period"}` |  |
| remark | String | `$P.{"GLAccountItem[$$itemNo].detailorderno"}` |  |
| businesspartner | Integer | `$P.{"GLAccountItem[$$itemNo].vat_businesspartnerID"}` |  |
| glaccount | Integer | `$P.{"GLAccountItem[$$itemNo].glaccountID"}` |  |
| internal_refdoctype | String | `$P.{"GLAccountItem[$$itemNo].internal_refdoctype"}` |  |
| internal_refdocno | String | `$P.{"GLAccountItem[$$itemNo].internal_refdocno"}` |  |
| dr | Double | `$P.{"GLAccountItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"GLAccountItem[$$itemNo].cr"}` |  |

## AropenitemModel2ArapsummaryMovementModels

จาก `red.impl.arapsummary.arapsummary.ArapsummaryMovementModel` → `red.impl.arapsummary.arapsummary.ArapsummaryMovementModel` (`red.impl.arapsummary.arapsummary.ArapsummaryMovementModel`)

แหล่ง `red.inf.aropenitem.aropenitem.AropenitemModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| detailorderno | Integer | `$P.{"GLAccountItem[$$itemNo].detailOrderNo"}` |  |
| invoicetxno | String | `$P.{"flowrefdocno"}` |  |
| invoicetxtype | String | `$P.{"flowrefdoctype"}` |  |
| invoicetxdate | Date | `$P.{"flowrefdocdate"}` |  |
| businesspartner | Long | `$F.{"BusinesspartnerFacade",$P.{"businesspartnerCode"}}.getProperty("ID")` |  |
| aptype | String | `` |  |
| artype | String | `` | Y |
| glaccount | Long | `$F.{"GlaccountFacade",$P.{"GLAccountItem[$$itemNo].glaccountCode"}}.getProperty("ID")` |  |
| amount | Double | `$P.{"GLAccountItem[$$itemNo].amount"}` |  |

## ArspecialsubledgerupdateModel2PostarspecialsubledgerMovementModels

จาก `red.impl.postarspecialsubledger.postarspecialsubledger.PostarspecialsubledgerMovementModel` → `red.impl.postarspecialsubledger.postarspecialsubledger.PostarspecialsubledgerMovementModel` (`red.impl.postarspecialsubledger.postarspecialsubledger.PostarspecialsubledgerMovementModel`)

แหล่ง `red.inf.arspecialsubledgerupdate.arspecialsubledgerupdate.ArspecialsubledgerupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| description | String | `$P.{"GLAccountItem[$$itemNo].description"}` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| flow_refdoctype | String | `$P.{"flow_refdoctype"}` |  |
| flow_refdocno | String | `$P.{"flow_refdocno"}` |  |
| fiscalyears | Integer | `$P.{"fiscalyears"}` |  |
| period | Integer | `$P.{"period"}` |  |
| remark | String | `$P.{"GLAccountItem[$$itemNo].detailorderno"}` |  |
| businesspartner | Integer | `$P.{"GLAccountItem[$$itemNo].vat_businesspartnerID"}` |  |
| glaccount | Integer | `$P.{"GLAccountItem[$$itemNo].glaccountID"}` |  |
| dr | Double | `$P.{"GLAccountItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"GLAccountItem[$$itemNo].cr"}` |  |

## ArsubledgerupdateModel2PostarsubledgerMovementModels

จาก `red.impl.postarsubledger.postarsubledger.PostarsubledgerMovementModel` → `red.impl.postarsubledger.postarsubledger.PostarsubledgerMovementModel` (`red.impl.postarsubledger.postarsubledger.PostarsubledgerMovementModel`)

แหล่ง `red.inf.arsubledgerupdate.arsubledgerupdate.ArsubledgerupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| description | String | `$P.{"GLAccountItem[$$itemNo].description"}` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| flow_refdoctype | String | `$P.{"flow_refdoctype"}` |  |
| flow_refdocno | String | `$P.{"flow_refdocno"}` |  |
| fiscalyears | Integer | `$P.{"fiscalyears"}` |  |
| period | Integer | `$P.{"period"}` |  |
| remark | String | `$P.{"GLAccountItem[$$itemNo].detailorderno"}` |  |
| businesspartner | Integer | `$P.{"GLAccountItem[$$itemNo].vat_businesspartnerID"}` |  |
| glaccount | Integer | `$P.{"GLAccountItem[$$itemNo].glaccountID"}` |  |
| internal_refdoctype | String | `$P.{"GLAccountItem[$$itemNo].internal_refdoctype"}` |  |
| internal_refdocno | String | `$P.{"GLAccountItem[$$itemNo].internal_refdocno"}` |  |
| dr | Double | `$P.{"GLAccountItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"GLAccountItem[$$itemNo].cr"}` |  |

## BudgetupdateModel2PostbudgetMovementModels

จาก `red.impl.postbudget.postbudget.PostbudgetMovementModel` → `red.impl.postbudget.postbudget.PostbudgetMovementModel` (`red.impl.postbudget.postbudget.PostbudgetMovementModel`)

แหล่ง `red.inf.budgetupdate.budgetupdate.BudgetupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| flow_refdoctype | String | `$P.{"flow_refdoctype"}` |  |
| flow_refdocno | String | `$P.{"flow_refdocno"}` |  |
| doctype | String | `$P.{"txType"}` |  |
| department | Integer | `$P.{"BudgetItem[$$itemNo].departmentCode"}.equals("")?0:$F.{"DepartmentFacade",$P.{"BudgetItem[$$itemNo].departmentCode"}}.getProperty("ID")` |  |
| materialgroup | Integer | `$P.{"BudgetItem[$$itemNo].materialgroupID"}` |  |
| budgetyear | Integer | `$P.{"BudgetItem[$$itemNo].budgetdate"}.getYear()+1900` |  |
| budgetmonth | Integer | `$P.{"BudgetItem[$$itemNo].budgetdate"}.getMonth()+1` |  |
| dr | Double | `$P.{"BudgetItem[$$itemNo].dr"} ` |  |
| cr | Double | `$P.{"BudgetItem[$$itemNo].cr"} ` |  |

## ClearingModel2ArapsummaryMovementModels

จาก `red.impl.arapsummary.arapsummary.ArapsummaryMovementModel` → `red.impl.arapsummary.arapsummary.ArapsummaryMovementModel` (`red.impl.arapsummary.arapsummary.ArapsummaryMovementModel`)

แหล่ง `red.inf.clearing.clearing.ClearingModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| detailorderno | Long | `(!$P.{"CLAROpenItem[$$itemNo].aropenitem_refdocno"}.equals(""))?$P.{"CLAROpenItem[$$itemNo].detailOrderNo"}:0` |  |
| invoicetxno | String | `(!$P.{"CLAROpenItem[$$itemNo].aropenitem_refdocno"}.equals(""))?$P.{"CLAROpenItem[$$itemNo].flowrefdocno"}:null` |  |
| invoicetxtype | String | `(!$P.{"CLAROpenItem[$$itemNo].aropenitem_refdocno"}.equals(""))?$P.{"CLAROpenItem[$$itemNo].flowrefdoctype"}:null` |  |
| payamount | Double | `(!$P.{"CLAROpenItem[$$itemNo].aropenitem_refdocno"}.equals(""))?$P.{"CLAROpenItem[$$itemNo].debitamount"}:0` |  |
| amount | Double | `` | 0 |

## ClearingModel2PostgltxMovementModels

จาก `red.impl.postgltx.postgltx.PostgltxMovementModel` → `red.impl.postgltx.postgltx.PostgltxMovementModel` (`red.impl.postgltx.postgltx.PostgltxMovementModel`)

แหล่ง `red.inf.clearing.clearing.ClearingModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| dr | Double | `$P.{"CLGLItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"CLGLItem[$$itemNo].cr"}` |  |
| detailorderno | Long | `$P.{"CLGLItem[$$itemNo].detailOrderNo"}` |  |
| glaccountsCode | String | `$P.{"CLGLItem[$$itemNo].glaccountCode"}` |  |

## GiModel2PoststockMovementModels

จาก `red.impl.poststock.poststock.PoststockMovementModel` → `red.impl.poststock.poststock.PoststockMovementModel` (`red.impl.poststock.poststock.PoststockMovementModel`)

แหล่ง `red.inf.gi.gi.GiModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].detailOrderNo"}` |  |
| quantity | Double | `($P.{"MaterialItem[$$itemNo].handling_quantity"})*$F.{"MovementtypeFacade",""+$P.{"MaterialItem[$$itemNo].movementtypeCode"}+""}.getProperty("sign")` |  |

## GltxModel2PostgltxMovementModels

จาก `red.impl.postgltx.postgltx.PostgltxMovementModel` → `red.impl.postgltx.postgltx.PostgltxMovementModel` (`red.impl.postgltx.postgltx.PostgltxMovementModel`)

แหล่ง `red.inf.gltx.gltx.GltxModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"flow_refdoctype"}` |  |
| txno | String | `$P.{"flow_refdocno"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"post_remark"}` |  |
| fiscalyears | Integer | `$P.{"fiscalyears"}` |  |
| period | Integer | `$P.{"period"}` |  |
| depstatus | String | `"01"` |  |
| gltxtype | String | `$P.{"txType"}` |  |
| gltxno | String | `$P.{"txNo"}` |  |
| gltxdate | Date | `$P.{"txDate"}` |  |
| detailorderno | Integer | `$P.{"GLAccountItem[$$itemNo].detailOrderNo"}` |  |
| glaccount | Long | `$F.{"GlaccountFacade",$P.{"GLAccountItem[$$itemNo].glaccountCode"}}.getProperty("ID")` |  |
| dr | Double | `$P.{"GLAccountItem[$$itemNo].dramount"} ` |  |
| cr | Double | `$P.{"GLAccountItem[$$itemNo].cramount"}` |  |

## GltxModel2PostgltxMovementModels_AdjustDiff

จาก `red.impl.postgltx.postgltx.PostgltxMovementModel` → `red.impl.postgltx.postgltx.PostgltxMovementModel` (`red.impl.postgltx.postgltx.PostgltxMovementModel`)

แหล่ง `red.inf.gltx.gltx.GltxModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"flow_refdoctype"}` |  |
| txno | String | `$P.{"flow_refdocno"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"post_remark"}` |  |
| fiscalyears | Integer | `$P.{"fiscalyears"}` |  |
| period | Integer | `$P.{"period"}` |  |
| depstatus | String | `"01"` |  |
| gltxtype | String | `$P.{"txType"}` |  |
| gltxno | String | `$P.{"txNo"}` |  |
| gltxdate | Date | `$P.{"txDate"}` |  |
| detailorderno | Integer | `$P.{"GLAccountItem[$$itemNo].detailOrderNo"}` |  |
| glaccount | Long | `$F.{"GlaccountFacade",$P.{"GLAccountItem[$$itemNo].glaccountCode"}}.getProperty("ID")` |  |
| dr | Double | `$P.{"GLAccountItem[$$itemNo].dramount"} ` |  |
| cr | Double | `$P.{"GLAccountItem[$$itemNo].cramount"}` |  |

## GltxModel2PostgltxMovementModels_AdjustGL

จาก `red.impl.postgltx.postgltx.PostgltxMovementModel` → `red.impl.postgltx.postgltx.PostgltxMovementModel` (`red.impl.postgltx.postgltx.PostgltxMovementModel`)

แหล่ง `red.inf.gltx.gltx.GltxModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"flow_refdoctype"}` |  |
| txno | String | `$P.{"flow_refdocno"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"post_remark"}` |  |
| fiscalyears | Integer | `$P.{"fiscalyears"}` |  |
| period | Integer | `$P.{"period"}` |  |
| depstatus | String | `"01"` |  |
| gltxtype | String | `$P.{"txType"}` |  |
| gltxno | String | `$P.{"txNo"}` |  |
| gltxdate | Date | `$P.{"txDate"}` |  |
| detailorderno | Integer | `$P.{"AdjustGLItem[$$itemNo].detailOrderNo"}` |  |
| glaccount | Long | `$F.{"GlaccountFacade",$P.{"AdjustGLItem[$$itemNo].glaccountCode"}}.getProperty("ID")` |  |
| dr | Double | `$P.{"AdjustGLItem[$$itemNo].dramount"} ` |  |
| cr | Double | `$P.{"AdjustGLItem[$$itemNo].cramount"}` |  |

## GltxcenterModel2PostglcenterMovementModels

จาก `red.impl.postglcenter.postglcenter.PostglcenterMovementModel` → `red.impl.postglcenter.postglcenter.PostglcenterMovementModel` (`red.impl.postglcenter.postglcenter.PostglcenterMovementModel`)

แหล่ง `red.inf.gltxcenter.gltxcenter.GltxcenterModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| flow_refdoctype | String | `$P.{"flow_refdoctype"}` |  |
| flow_refdocno | String | `$P.{"flow_refdocno"}` |  |
| fiscalyears | Integer | `$P.{"fiscalyears"}` |  |
| period | Integer | `$P.{"period"}` |  |
| remark | String | `$P.{"remark"}` |  |
| glaccount | Integer | `$P.{"CenterItem[$$itemNo].glaccountID"}` |  |
| dr | Double | `$P.{"CenterItem[$$itemNo].dramount"}` |  |
| cr | Double | `$P.{"CenterItem[$$itemNo].cr"}` |  |

## GltxcostcenterModel2PostgltxcostcenterMovementModels

จาก `red.impl.postgltxcostcenter.postgltxcostcenter.PostgltxcostcenterMovementModel` → `red.impl.postgltxcostcenter.postgltxcostcenter.PostgltxcostcenterMovementModel` (`red.impl.postgltxcostcenter.postgltxcostcenter.PostgltxcostcenterMovementModel`)

แหล่ง `red.inf.gltxcostcenter.gltxcostcenter.GltxcostcenterModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"flow_refdoctype"}` |  |
| txno | String | `$P.{"flow_refdocno"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"post_remark"}` |  |
| fiscalyears | Integer | `$P.{"fiscalyears"}` |  |
| period | Integer | `$P.{"period"}` |  |
| depstatus | String | `` | 01 |
| glctxtype | String | `$P.{"txType"}` |  |
| glctxno | String | `$P.{"txNo"}` |  |
| glctxdate | Date | `$P.{"txDate"}` |  |
| detailorderno | Integer | `$P.{"GLAccountItem[$$itemNo].detailOrderNo"}` |  |
| glaccount | Long | `$F.{"GlaccountFacade",$P.{"GLAccountItem[$$itemNo].glaccountCode"}}.getProperty("ID")` |  |
| dr | Double | `$P.{"GLAccountItem[$$itemNo].dramount"} ` |  |
| cr | Double | `$P.{"GLAccountItem[$$itemNo].cramount"}` |  |
| costcenter | Long | `$F.{"CostcenterFacade",$P.{"GLAccountItem[$$itemNo].costcenterCode"}}.getProperty("ID")` |  |
| costcenterview | Long | `$F.{"CostcenterviewFacade",$P.{"GLAccountItem[$$itemNo].costcenterviewCode"}}.getProperty("ID")` |  |
| costcenterhierarchy1 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy1Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy1Code"}}.getProperty("ID")` |  |
| costcenterhierarchy2 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy2Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy2Code"}}.getProperty("ID")` |  |
| costcenterhierarchy3 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy3Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy3Code"}}.getProperty("ID")` |  |
| costcenterhierarchy4 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy4Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy4Code"}}.getProperty("ID")` |  |
| costcenterhierarchy5 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy5Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy5Code"}}.getProperty("ID")` |  |
| costcenterhierarchy6 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy6Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy6Code"}}.getProperty("ID")` |  |
| costcenterhierarchy7 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy7Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy7Code"}}.getProperty("ID")` |  |
| costcenterhierarchy8 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy8Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy8Code"}}.getProperty("ID")` |  |
| costcenterhierarchy9 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy9Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy9Code"}}.getProperty("ID")` |  |
| costcenterhierarchy10 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy10Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy10Code"}}.getProperty("ID")` |  |
| costcenterhierarchy11 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy11Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy11Code"}}.getProperty("ID")` |  |
| costcenterhierarchy12 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy12Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy12Code"}}.getProperty("ID")` |  |
| costcenterhierarchy13 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy13Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy13Code"}}.getProperty("ID")` |  |
| costcenterhierarchy14 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy14Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy14Code"}}.getProperty("ID")` |  |
| costcenterhierarchy15 | Long | `$P.{"GLAccountItem[$$itemNo].costcenterhierarchy15Code"}.equals("")?0:$F.{"CostcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].costcenterhierarchy15Code"}}.getProperty("ID")` |  |

## GltxinternalorderModel2PostglcenterMovementModels

จาก `red.impl.postglcenter.postglcenter.PostglcenterMovementModel` → `red.impl.postglcenter.postglcenter.PostglcenterMovementModel` (`red.impl.postglcenter.postglcenter.PostglcenterMovementModel`)

แหล่ง `red.inf.gltxinternalorder.gltxinternalorder.GltxinternalorderModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| flow_refdoctype | String | `$P.{"flow_refdoctype"}` |  |
| flow_refdocno | String | `$P.{"flow_refdocno"}` |  |
| fiscalyears | Integer | `$P.{"fiscalyears"}` |  |
| period | Integer | `$P.{"period"}` |  |
| internalorder | Integer | `$P.{"CenterItem[$$itemNo].internalorderID"}` |  |
| remark | String | `$P.{"InternalOrderManualItem[$$itemNo].remark"}` |  |
| glaccount | Integer | `$P.{"InternalOrderManualItem[$$itemNo].glaccountID"}` |  |
| dr | Double | `$P.{"InternalOrderManualItem[$$itemNo].dramount"}` |  |
| cr | Double | `$P.{"InternalOrderManualItem[$$itemNo].cramount"}` |  |

## GltxinternalorderModel2PostglinternalorderMovementModels

จาก `red.impl.postglinternalorder.postglinternalorder.PostglinternalorderMovementModel` → `red.impl.postglinternalorder.postglinternalorder.PostglinternalorderMovementModel` (`red.impl.postglinternalorder.postglinternalorder.PostglinternalorderMovementModel`)

แหล่ง `red.inf.gltxinternalorder.gltxinternalorder.GltxinternalorderModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| flow_refdoctype | String | `$P.{"flow_refdoctype"}` |  |
| flow_refdocno | String | `$P.{"flow_refdocno"}` |  |
| glaccount | Long | `$P.{"InternalOrderManualItem[$$itemNo].glaccountID"}` |  |
| dr | Double | `$P.{"InternalOrderManualItem[$$itemNo].dramount"}` |  |
| cr | Double | `$P.{"InternalOrderManualItem[$$itemNo].cramount"}` |  |

## GltxprofitModel2PostglprofitcenterMovementModels

จาก `red.impl.postglprofitcenter.postglprofitcenter.PostglprofitcenterMovementModel` → `red.impl.postglprofitcenter.postglprofitcenter.PostglprofitcenterMovementModel` (`red.impl.postglprofitcenter.postglprofitcenter.PostglprofitcenterMovementModel`)

แหล่ง `red.inf.gltxprofit.gltxprofit.GltxprofitModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| flow_refdoctype | String | `$P.{"flow_refdoctype"}` |  |
| flow_refdocno | String | `$P.{"flow_refdocno"}` |  |
| fiscalyears | Integer | `$P.{"fiscalyears"}` |  |
| period | Integer | `$P.{"period"}` |  |
| profitcenter | Integer | `$P.{"ProfitcentermanualItem[$$itemNo].profitcenterID"}` |  |
| remark | String | `$P.{"ProfitcentermanualItem[$$itemNo].remark"}` |  |
| glaccount | Integer | `$P.{"ProfitcentermanualItem[$$itemNo].glaccountID"}` |  |
| dr | Double | `$P.{"ProfitcentermanualItem[$$itemNo].dramount"}` |  |
| cr | Double | `$P.{"ProfitcentermanualItem[$$itemNo].cramount"}` |  |

## GltxprofitcenterModel2PostgltxprofitcenterMovementModels

จาก `red.impl.postgltxprofitcenter.postgltxprofitcenter.PostgltxprofitcenterMovementModel` → `red.impl.postgltxprofitcenter.postgltxprofitcenter.PostgltxprofitcenterMovementModel` (`red.impl.postgltxprofitcenter.postgltxprofitcenter.PostgltxprofitcenterMovementModel`)

แหล่ง `red.inf.gltxprofitcenter.gltxprofitcenter.GltxprofitcenterModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"flow_refdoctype"}` |  |
| txno | String | `$P.{"flow_refdocno"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"post_remark"}` |  |
| fiscalyears | Integer | `$P.{"fiscalyears"}` |  |
| period | Integer | `$P.{"period"}` |  |
| depstatus | String | `` | 01 |
| glptxtype | String | `$P.{"txType"}` |  |
| glptxno | String | `$P.{"txNo"}` |  |
| glptxdate | Date | `$P.{"txDate"}` |  |
| detailorderno | Integer | `$P.{"GLAccountItem[$$itemNo].detailOrderNo"}` |  |
| glaccount | Long | `$F.{"GlaccountFacade",$P.{"GLAccountItem[$$itemNo].glaccountCode"}}.getProperty("ID")` |  |
| dr | Double | `$P.{"GLAccountItem[$$itemNo].dramount"} ` |  |
| cr | Double | `$P.{"GLAccountItem[$$itemNo].cramount"}` |  |
| profitcenter | Long | `$F.{"ProfitcenterFacade",$P.{"GLAccountItem[$$itemNo].profitcenterCode"}}.getProperty("ID")` |  |
| profitcenterview | Long | `$F.{"ProfitcenterviewFacade",$P.{"GLAccountItem[$$itemNo].profitcenterviewCode"}}.getProperty("ID")` |  |
| profitcenterhierarchy1 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy1Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy1Code"}}.getProperty("ID")` |  |
| profitcenterhierarchy2 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy2Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy2Code"}}.getProperty("ID")` |  |
| profitcenterhierarchy3 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy3Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy3Code"}}.getProperty("ID")` |  |
| profitcenterhierarchy4 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy4Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy4Code"}}.getProperty("ID")` |  |
| profitcenterhierarchy5 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy5Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy5Code"}}.getProperty("ID")` |  |
| profitcenterhierarchy6 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy6Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy6Code"}}.getProperty("ID")` |  |
| profitcenterhierarchy7 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy7Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy7Code"}}.getProperty("ID")` |  |
| profitcenterhierarchy8 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy8Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy8Code"}}.getProperty("ID")` |  |
| profitcenterhierarchy9 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy9Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy9Code"}}.getProperty("ID")` |  |
| profitcenterhierarchy10 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy10Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy10Code"}}.getProperty("ID")` |  |
| profitcenterhierarchy11 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy11Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy11Code"}}.getProperty("ID")` |  |
| profitcenterhierarchy12 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy12Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy12Code"}}.getProperty("ID")` |  |
| profitcenterhierarchy13 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy13Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy13Code"}}.getProperty("ID")` |  |
| profitcenterhierarchy14 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy14Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy14Code"}}.getProperty("ID")` |  |
| profitcenterhierarchy15 | Long | `$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy15Code"}.equals("")?0:$F.{"ProfitcenterhierarchyFacade",$P.{"GLAccountItem[$$itemNo].profitcenterhierarchy15Code"}}.getProperty("ID")` |  |

## GoldavastockupdateModel2PostgoldavastockMovementModels

จาก `red.impl.postgoldavastock.postgoldavastock.PostgoldavastockMovementModel` → `red.impl.postgoldavastock.postgoldavastock.PostgoldavastockMovementModel` (`red.impl.postgoldavastock.postgoldavastock.PostgoldavastockMovementModel`)

แหล่ง `red.inf.goldavastockupdate.goldavastockupdate.GoldavastockupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"remark"}` |  |
| member | Integer | `` | 0 |
| businesspartner | Integer | `$P.{"GoldavastockItem[$$itemNo].businesspartnerID"}` |  |
| material | Integer | `$P.{"GoldavastockItem[$$itemNo].materialID"}` |  |
| detailorderno | Integer | `$P.{"GoldavastockItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"GoldavastockItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"GoldavastockItem[$$itemNo].cr"}` |  |
| dr2 | Double | `$P.{"GoldavastockItem[$$itemNo].dr2"}` |  |
| cr2 | Double | `$P.{"GoldavastockItem[$$itemNo].cr2"}` |  |

## GolddepstockupdateModel2PostgolddepstockMovementModels

จาก `red.impl.postgolddepstock.postgolddepstock.PostgolddepstockMovementModel` → `red.impl.postgolddepstock.postgolddepstock.PostgolddepstockMovementModel` (`red.impl.postgolddepstock.postgolddepstock.PostgolddepstockMovementModel`)

แหล่ง `red.inf.golddepstockupdate.golddepstockupdate.GolddepstockupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"remark"}` |  |
| member | Integer | `` | 0 |
| businesspartner | Integer | `$P.{"GolddepstockItem[$$itemNo].businesspartnerID"}` |  |
| material | Integer | `$P.{"GolddepstockItem[$$itemNo].materialID"}` |  |
| detailorderno | Integer | `$P.{"GolddepstockItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"GolddepstockItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"GolddepstockItem[$$itemNo].cr"}` |  |
| dr2 | Double | `$P.{"GolddepstockItem[$$itemNo].dr2"}` |  |
| cr2 | Double | `$P.{"GolddepstockItem[$$itemNo].cr2"}` |  |

## GoldpaidstockupdateModel2PostgoldpaidstockMovementModels

จาก `red.impl.postgoldpaidstock.postgoldpaidstock.PostgoldpaidstockMovementModel` → `red.impl.postgoldpaidstock.postgoldpaidstock.PostgoldpaidstockMovementModel` (`red.impl.postgoldpaidstock.postgoldpaidstock.PostgoldpaidstockMovementModel`)

แหล่ง `red.inf.goldpaidstockupdate.goldpaidstockupdate.GoldpaidstockupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"remark"}` |  |
| member | Integer | `` | 0 |
| businesspartner | Integer | `$P.{"GoldpaidstockItem[$$itemNo].businesspartnerID"}` |  |
| material | Integer | `$P.{"GoldpaidstockItem[$$itemNo].materialID"}` |  |
| detailorderno | Integer | `$P.{"GoldpaidstockItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"GoldpaidstockItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"GoldpaidstockItem[$$itemNo].cr"}` |  |
| dr2 | Double | `$P.{"GoldpaidstockItem[$$itemNo].dr2"}` |  |
| cr2 | Double | `$P.{"GoldpaidstockItem[$$itemNo].cr2"}` |  |

## GoldsavingcompanyupdateModel2PostgoldsavingcompanyMovementModels

จาก `red.impl.postgoldsavingcompany.postgoldsavingcompany.PostgoldsavingcompanyMovementModel` → `red.impl.postgoldsavingcompany.postgoldsavingcompany.PostgoldsavingcompanyMovementModel` (`red.impl.postgoldsavingcompany.postgoldsavingcompany.PostgoldsavingcompanyMovementModel`)

แหล่ง `red.inf.goldsavingcompanyupdate.goldsavingcompanyupdate.GoldsavingcompanyupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"remark"}` |  |
| material | Integer | `$P.{"GoldsavingItem[$$itemNo].materialID"}` |  |
| detailorderno | Integer | `$P.{"GoldsavingItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"GoldsavingItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"GoldsavingItem[$$itemNo].cr"}` |  |
| dr2 | Double | `$P.{"GoldsavingItem[$$itemNo].dr2"}` |  |
| cr2 | Double | `$P.{"GoldsavingItem[$$itemNo].cr2"}` |  |

## GoldsavingupdateModel2PostgoldsavingMovementModels

จาก `red.impl.postgoldsaving.postgoldsaving.PostgoldsavingMovementModel` → `red.impl.postgoldsaving.postgoldsaving.PostgoldsavingMovementModel` (`red.impl.postgoldsaving.postgoldsaving.PostgoldsavingMovementModel`)

แหล่ง `red.inf.goldsavingupdate.goldsavingupdate.GoldsavingupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"remark"}` |  |
| member | Integer | `$P.{"GoldsavingItem[$$itemNo].memberID"}` |  |
| businesspartner | Integer | `$P.{"GoldsavingItem[$$itemNo].businesspartnerID"}` |  |
| material | Integer | `$P.{"GoldsavingItem[$$itemNo].materialID"}` |  |
| detailorderno | Integer | `$P.{"GoldsavingItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"GoldsavingItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"GoldsavingItem[$$itemNo].cr"}` |  |
| dr2 | Double | `$P.{"GoldsavingItem[$$itemNo].dr2"}` |  |
| cr2 | Double | `$P.{"GoldsavingItem[$$itemNo].cr2"}` |  |

## GrModel2MacostMovementModels

จาก `red.impl.macost.macost.MacostMovementModel` → `red.impl.macost.macost.MacostMovementModel` (`red.impl.macost.macost.MacostMovementModel`)

แหล่ง `red.inf.gr.gr.GrModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| description | String | `red.plugin.core.CoreFunction.F18_01_checkConfigForMovingAverageStockvalueUpdate($P.{"movementtypeCode"},$P.{"MaterialItem[$$itemNo].itemcategroyCode"} ,$P.{"MaterialItem[$$itemNo].stocktypeCode"}) ?"":null` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"MaterialItem[$$itemNo].remark"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].storagelocationID"}` |  |
| dr | Double | `$P.{"MaterialItem[$$itemNo].netamount_before_vat"} ` |  |

## GrModel2MacostMovementModels_Credit

จาก `red.impl.macost.macost.MacostMovementModel` → `red.impl.macost.macost.MacostMovementModel` (`red.impl.macost.macost.MacostMovementModel`)

แหล่ง `red.inf.gr.gr.GrModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| description | String | `red.plugin.core.CoreFunction.F18_01_checkConfigForMovingAverageStockvalueUpdate($P.{"movementtypeCode"},$P.{"MaterialItem[$$itemNo].itemcategroyCode"} ,$P.{"MaterialItem[$$itemNo].stocktypeCode"}) ?"":null` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"MaterialItem[$$itemNo].remark"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].storagelocationID"}` |  |
| cr | Double | `$P.{"MaterialItem[$$itemNo].netamount_before_vat"} ` |  |

## GrModel2MacostMovementModels_Debit

จาก `red.impl.macost.macost.MacostMovementModel` → `red.impl.macost.macost.MacostMovementModel` (`red.impl.macost.macost.MacostMovementModel`)

แหล่ง `red.inf.gr.gr.GrModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| description | String | `red.plugin.core.CoreFunction.F18_01_checkConfigForMovingAverageStockvalueUpdate($P.{"movementtypeCode"},$P.{"MaterialItem[$$itemNo].itemcategroyCode"} ,$P.{"MaterialItem[$$itemNo].stocktypeCode"}) ?"":null` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"MaterialItem[$$itemNo].remark"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].storagelocationID"}` |  |
| dr | Double | `$P.{"MaterialItem[$$itemNo].netamount_before_vat"} ` |  |

## GrModel2PoststockMovementModels

จาก `red.impl.poststock.poststock.PoststockMovementModel` → `red.impl.poststock.poststock.PoststockMovementModel` (`red.impl.poststock.poststock.PoststockMovementModel`)

แหล่ง `red.inf.gr.gr.GrModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| detailorderno | Long | `$P.{"MaterialItem[$$itemNo].detailOrderNo"}` |  |
| materialID | Integer | `$F.{"MaterialFacade",""+$P.{"MaterialItem[$$itemNo].materialCode"}+""}.getProperty("ID")` |  |
| materialCode | String | `$F.{"MaterialFacade",""+$P.{"MaterialItem[$$itemNo].materialCode"}+""}.getProperty("code")` |  |
| amount | Double | `$P.{"MaterialItem[$$itemNo].after_exchange_amount"}*$F.{"StocktypeFacade",""+$P.{"MaterialItem[$$itemNo].stocktypeCode"}+""}.getProperty("sign")` |  |
| quantity | Double | `$P.{"MaterialItem[$$itemNo].handling_quantity"}*$F.{"StocktypeFacade",""+$P.{"MaterialItem[$$itemNo].stocktypeCode"}+""}.getProperty("sign")` |  |
| stockTypeID | Integer | `$F.{"StocktypeFacade",""+$P.{"MaterialItem[$$itemNo].stocktypeCode"}+""}.getProperty("ID")` |  |
| stockTypeCode | String | `$P.{"MaterialItem[$$itemNo].stocktypeCode"}` |  |
| batchno | String | `$P.{"MaterialItem[$$itemNo].batchno"}` |  |
| warehouseID | Integer | `$F.{"WarehouseFacade",""+$P.{"MaterialItem[$$itemNo].warehouseCode"}+""}.getProperty("ID")` |  |
| warehouseCode | String | `$P.{"MaterialItem[$$itemNo].warehouseCode"}` |  |
| dep | String | `"01"` |  |
| materialTypeID | Integer | `$F.{"MaterialtypeFacade",""+$P.{"MaterialItem[$$itemNo].materialtypeCode"}+""}.getProperty("ID")` |  |
| materialTypeCode | String | `$P.{"MaterialItem[$$itemNo].materialtypeCode"}` |  |
| serialno | String | `$P.{"MaterialItem[$$itemNo].serialno"}` |  |
| movementTypeID | Integer | `$F.{"MovementtypeFacade",""+$P.{"MaterialItem[$$itemNo].movementtypeCode"}+""}.getProperty("ID")` |  |
| movementTypeCode | String | `$P.{"MaterialItem[$$itemNo].movementtypeCode"}` |  |

## GrModel2PoststockMovementModels_Credit

จาก `red.impl.poststock.poststock.PoststockMovementModel` → `red.impl.poststock.poststock.PoststockMovementModel` (`red.impl.poststock.poststock.PoststockMovementModel`)

แหล่ง `red.inf.gr.gr.GrModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| description | String | `red.plugin.core.CoreFunction.F17_02_checkConfigForStockUnitUpdate($P.{"movementtypeCode"},$P.{"MaterialItem[$$itemNo].itemcategroyCode"} ,$P.{"MaterialItem[$$itemNo].stocktypeCode"}) ?"":null` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"MaterialItem[$$itemNo].remark"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| storagelocation | Integer | `$P.{"MaterialItem[$$itemNo].storagelocationID"}` |  |
| stockstatus | Integer | `$P.{"MaterialItem[$$itemNo].stockstatusID"}` |  |
| batchnumber | Integer | `$P.{"MaterialItem[$$itemNo].batchnumberID"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].detailOrderNo"}` |  |
| cr | Double | `$P.{"MaterialItem[$$itemNo].handling_quantity"} ` |  |

## GrModel2PoststockMovementModels_Debit

จาก `red.impl.poststock.poststock.PoststockMovementModel` → `red.impl.poststock.poststock.PoststockMovementModel` (`red.impl.poststock.poststock.PoststockMovementModel`)

แหล่ง `red.inf.gr.gr.GrModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| description | String | `red.plugin.core.CoreFunction.F17_02_checkConfigForStockUnitUpdate($P.{"movementtypeCode"},$P.{"MaterialItem[$$itemNo].itemcategroyCode"} ,$P.{"MaterialItem[$$itemNo].stocktypeCode"}) ?"":null` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"MaterialItem[$$itemNo].remark"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| storagelocation | Integer | `$P.{"MaterialItem[$$itemNo].storagelocationID"}` |  |
| stockstatus | Integer | `$P.{"MaterialItem[$$itemNo].stockstatusID"}` |  |
| batchnumber | Integer | `$P.{"MaterialItem[$$itemNo].batchnumberID"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"MaterialItem[$$itemNo].handling_quantity"} ` |  |

## InbounddeliveryModel2InforecordMovementModels

จาก `red.impl.inforecord.inforecord.InforecordMovementModel` → `red.impl.inforecord.inforecord.InforecordMovementModel` (`red.impl.inforecord.inforecord.InforecordMovementModel`)

แหล่ง `red.inf.inbounddelivery.inbounddelivery.InbounddeliveryModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| description | String | `$P.{"MaterialItem[$$itemNo].description"}` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| vendor | Integer | `$F.{"BusinesspartnerFacade",""+$P.{"vendorCode"}+""}.getProperty("ID")` |  |
| material | Integer | `$F.{"MaterialFacade",""+$P.{"MaterialItem[$$itemNo].materialCode"}+""}.getProperty("ID")` |  |
| price | Double | `$P.{"MaterialItem[$$itemNo].price"}` |  |
| quantity | Double | `$P.{"MaterialItem[$$itemNo].quantity"}` |  |
| order_unit | Integer | `$P.{"MaterialItem[$$itemNo].order_unitID"}` |  |
| base_cost_quantity | Double | `$P.{"MaterialItem[$$itemNo].base_cost_quantity"}` |  |
| base_cost_unit | Integer | `$P.{"MaterialItem[$$itemNo].base_cost_unitID"}` |  |
| base_cost_price | Double | `$P.{"MaterialItem[$$itemNo].base_cost_price"}` |  |
| warehouse | Integer | `$P.{"MaterialItem[$$itemNo].warehouseID"}` |  |
| remark | String | `$P.{"MaterialItem[$$itemNo].remark"}` |  |

## IngredientissueModel2PoststockingredientMovementModels

จาก `red.impl.poststockingredient.poststockingredient.PoststockingredientMovementModel` → `red.impl.poststockingredient.poststockingredient.PoststockingredientMovementModel` (`red.impl.poststockingredient.poststockingredient.PoststockingredientMovementModel`)

แหล่ง `red.inf.ingredientissue.ingredientissue.IngredientissueModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"flow_refdoctype"}` |  |
| txno | String | `$P.{"flow_refdocno"}` |  |
| txdate | Date | `$P.{"flow_refdocdate"}` |  |
| detailorderno | Long | `$P.{"MaterialItem[$$itemNo].detailOrderNo"}` |  |
| materialID | Integer | `$F.{"MaterialFacade",$P.{"MaterialItem[$$itemNo].materialCode"}}.getProperty("ID")` |  |
| amount | Double | `$P.{"MaterialItem[$$itemNo].amount"}` |  |
| quantity | Double | `$P.{"MaterialItem[$$itemNo].quantity"}` |  |
| warehouseID | Integer | `$F.{"WarehouseFacade",$P.{"MaterialItem[$$itemNo].warehouseCode"}}.getProperty("ID")` |  |
| materialTypeID | Integer | `$F.{"MaterialtypeFacade",$F.{"MaterialFacade",$P.{"MaterialItem[$$itemNo].materialCode"}}.getProperty("materialtypeCode")}.getProperty("ID")` |  |

## InvoiceModel2ArapsummaryMovementModels - Copy

จาก `red.impl.arapsummary.arapsummary.ArapsummaryMovementModel` → `red.impl.arapsummary.arapsummary.ArapsummaryMovementModel` (`red.impl.arapsummary.arapsummary.ArapsummaryMovementModel`)

แหล่ง `red.inf.invoice.invoice.InvoiceModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| invoicetxtype | String | `$P.{"txType"}` |  |
| invoicetxno | String | `$P.{"txNo"}` |  |
| invoicetxdate | Date | `$P.{"txDate"}` |  |
| companycode | String | `$P.{"companyCode"}` |  |
| companyname | String | `$P.{"companyName"}` |  |
| amount | Double | `$P.{"INVAROpenItem[$$itemNo].amount"}` |  |
| payamount | Double | `` | 0 |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| detailorderno | Integer | `$P.{"INVAROpenItem[$$itemNo].detailOrderNo"}` |  |
| glaccountCode | String | `$P.{"INVAROpenItem[$$itemNo].glaccountCode"}` |  |
| glaccountName | String | `$P.{"INVAROpenItem[$$itemNo].glaccountName"}` |  |

## InvoiceModel2ArapsummaryMovementModels

จาก `red.impl.arapsummary.arapsummary.ArapsummaryMovementModel` → `red.impl.arapsummary.arapsummary.ArapsummaryMovementModel` (`red.impl.arapsummary.arapsummary.ArapsummaryMovementModel`)

แหล่ง `red.inf.invoice.invoice.InvoiceModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| detailorderno | Integer | `$P.{"INVAROpenItem[$$itemNo].detailOrderNo"}` |  |
| invoicetxno | String | `$P.{"txNo"}` |  |
| invoicetxtype | String | `$P.{"txType"}` |  |
| invoicetxdate | Date | `$P.{"txDate"}` |  |
| payamount | Double | `` | 0 |
| amount | Double | `$P.{"INVAROpenItem[$$itemNo].amount"}` |  |

## MacostcompanyupdateModel2MacostcompanyMovementModels

จาก `red.impl.macostcompany.macostcompany.MacostcompanyMovementModel` → `red.impl.macostcompany.macostcompany.MacostcompanyMovementModel` (`red.impl.macostcompany.macostcompany.MacostcompanyMovementModel`)

แหล่ง `red.inf.macostcompanyupdate.macostcompanyupdate.MacostcompanyupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"remark"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| stockstatus | Integer | `$P.{"MaterialItem[$$itemNo].stockstatusID"}` |  |
| batchnumber | Integer | `$P.{"MaterialItem[$$itemNo].batchnumberID"}` |  |
| serialnumber | Integer | `$P.{"MaterialItem[$$itemNo].serialnumberID"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"MaterialItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"MaterialItem[$$itemNo].cr"}` |  |

## MacosttransitupdateModel2MacosttransitMovementModels

จาก `red.impl.macosttransit.macosttransit.MacosttransitMovementModel` → `red.impl.macosttransit.macosttransit.MacosttransitMovementModel` (`red.impl.macosttransit.macosttransit.MacosttransitMovementModel`)

แหล่ง `red.inf.macosttransitupdate.macosttransitupdate.MacosttransitupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"remark"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| storagelocation | Integer | `$P.{"MaterialItem[$$itemNo].storagelocationID"}` |  |
| stockstatus | Integer | `$P.{"MaterialItem[$$itemNo].stockstatusID"}` |  |
| batchnumber | Integer | `$P.{"MaterialItem[$$itemNo].batchnumberID"}` |  |
| serialnumber | Integer | `$P.{"MaterialItem[$$itemNo].serialnumberID"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"MaterialItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"MaterialItem[$$itemNo].cr"}` |  |

## MacostupdateModel2MacostMovementModels

จาก `red.impl.macost.macost.MacostMovementModel` → `red.impl.macost.macost.MacostMovementModel` (`red.impl.macost.macost.MacostMovementModel`)

แหล่ง `red.inf.macostupdate.macostupdate.MacostupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"remark"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| storagelocation | Integer | `$P.{"MaterialItem[$$itemNo].storagelocationID"}` |  |
| stockstatus | Integer | `$P.{"MaterialItem[$$itemNo].stockstatusID"}` |  |
| batchnumber | Integer | `$P.{"MaterialItem[$$itemNo].batchnumberID"}` |  |
| serialnumber | Integer | `$P.{"MaterialItem[$$itemNo].serialnumberID"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"MaterialItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"MaterialItem[$$itemNo].cr"}` |  |

## MemberpointupdateModel2PostmemberpointMovementModels

จาก `red.impl.postmemberpoint.postmemberpoint.PostmemberpointMovementModel` → `red.impl.postmemberpoint.postmemberpoint.PostmemberpointMovementModel` (`red.impl.postmemberpoint.postmemberpoint.PostmemberpointMovementModel`)

แหล่ง `red.inf.memberpointupdate.memberpointupdate.MemberpointupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"remark"}` |  |
| member | Integer | `$P.{"PointItem[$$itemNo].memberID"}` |  |
| detailorderno | Integer | `$P.{"PointItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"PointItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"PointItem[$$itemNo].cr"}` |  |

## PoModel2InforecordMovementModels

จาก `red.impl.inforecord.inforecord.InforecordMovementModel` → `red.impl.inforecord.inforecord.InforecordMovementModel` (`red.impl.inforecord.inforecord.InforecordMovementModel`)

แหล่ง `red.inf.po.po.PoModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| vendor | Integer | `$P.{"businesspartnerID"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| branch | Integer | `$P.{"branchID"}` |  |
| credit_term | Integer | `$P.{"credit_term"}` |  |
| base_cost_unit | Integer | `$F.{"MaterialFacade",""+$P.{"MaterialItem[$$itemNo].materialCode"}+""}.getProperty("base_cost_unitID")` |  |
| base_cost_price | Double | `F15_02_CONVERTPRICETOPRICEUNIT($P.{"MaterialItem[$$itemNo].materialCode"},1,$P.{"MaterialItem[$$itemNo].order_unitCode"},$F.{"MaterialFacade",""+$P.{"MaterialItem[$$itemNo].materialCode"}+""}.getProperty("base_cost_unitCode"),$P.{"MaterialItem[$$itemNo].price_per_unit"} ) ` |  |

## PrModel2PostbudgetMovementModels

จาก `red.impl.postbudget.postbudget.PostbudgetMovementModel` → `red.impl.postbudget.postbudget.PostbudgetMovementModel` (`red.impl.postbudget.postbudget.PostbudgetMovementModel`)

แหล่ง `red.inf.pr.pr.PrModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| doctype | String | `$P.{"txType"}` |  |
| department | Integer | `$P.{"departmentID"}` |  |
| materialgroup | Integer | `$P.{"materialgroupID"}` |  |
| budgetyear | Integer | `$P.{"txDate"}.getYear()+1900` |  |
| budgetmonth | Integer | `$P.{"txDate"}.getMonth()+1` |  |

## PrModel2PostbudgetMovementModels_revert

จาก `red.impl.postbudget.postbudget.PostbudgetMovementModel` → `red.impl.postbudget.postbudget.PostbudgetMovementModel` (`red.impl.postbudget.postbudget.PostbudgetMovementModel`)

แหล่ง `red.inf.pr.pr.PrModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| description | String | `F11_06_CHECK_POST_BUDGET($P.{"txDate"}.getYear()+1900,$P.{"txDate"}.getMonth()+1,$P.{"materialgroupCode"},$P.{"departmentCode"},$P.{"txType"})?"":null` |  |
| txtype | String | `$P.{"MaterialItem[$$itemNo].flow_refdoctype"}` |  |
| txno | String | `$P.{"MaterialItem[$$itemNo].flow_refdocno"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| doctype | String | `$P.{"txType"}` |  |
| department | Integer | `$P.{"departmentID"}` |  |
| materialgroup | Integer | `$P.{"materialgroupID"}` |  |
| budgetyear | Integer | `$P.{"txDate"}.getYear()+1900` |  |
| budgetmonth | Integer | `$P.{"txDate"}.getMonth()+1` |  |
| return_amount | Double | `$P.{"MaterialItem[$$itemNo].budgetAmount"}` |  |

## PvModel2ArapsummaryMovementModels

จาก `red.impl.arapsummary.arapsummary.ArapsummaryMovementModel` → `red.impl.arapsummary.arapsummary.ArapsummaryMovementModel` (`red.impl.arapsummary.arapsummary.ArapsummaryMovementModel`)

แหล่ง `red.inf.pv.pv.PvModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| detailorderno | Integer | `$P.{"APOpenItem[$$itemNo].detailOrderNo"}` |  |
| invoicetxno | String | `$P.{"APOpenItem[$$itemNo].flowrefdocno"}` |  |
| invoicetxtype | String | `$P.{"APOpenItem[$$itemNo].flowrefdoctype"}` |  |
| invoicetxdate | Date | `$P.{"APOpenItem[$$itemNo].flowrefdocdate"}` |  |
| businesspartner | Long | `$F.{"BusinesspartnerFacade",$P.{"APOpenItem[$$itemNo].businesspartnerCode"}}.getProperty("ID")` |  |
| aptype | String | `` | Y |
| artype | String | `` |  |
| glaccount | Long | `$F.{"GlaccountFacade",$P.{"APOpenItem[$$itemNo].glaccountCode"}}.getProperty("ID")` |  |
| payamount | Double | `$P.{"APOpenItem[$$itemNo].payamount"}` |  |
| amount | Double | `` | 0 |

## RebateupdateModel2PostrebateMovementModels

จาก `red.impl.postrebate.postrebate.PostrebateMovementModel` → `red.impl.postrebate.postrebate.PostrebateMovementModel` (`red.impl.postrebate.postrebate.PostrebateMovementModel`)

แหล่ง `red.inf.rebateupdate.rebateupdate.RebateupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| description | String | `$P.{"remark"}` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |

## RvModel2ArapsummaryMovementModels

จาก `red.impl.arapsummary.arapsummary.ArapsummaryMovementModel` → `red.impl.arapsummary.arapsummary.ArapsummaryMovementModel` (`red.impl.arapsummary.arapsummary.ArapsummaryMovementModel`)

แหล่ง `red.inf.rv.rv.RvModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| processtime | Timestamp | `CURRENTTIMES()` |  |
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| detailorderno | Integer | `$P.{"AROpenItem[$$itemNo].detailOrderNo"}` |  |
| invoicetxno | String | `$P.{"AROpenItem[$$itemNo].flowrefdocno"}` |  |
| invoicetxtype | String | `$P.{"AROpenItem[$$itemNo].flowrefdoctype"}` |  |
| invoicetxdate | Date | `$P.{"AROpenItem[$$itemNo].flowrefdocdate"}` |  |
| businesspartner | Long | `$F.{"BusinesspartnerFacade",$P.{"AROpenItem[$$itemNo].businesspartnerCode"}}.getProperty("ID")` |  |
| aptype | String | `` |  |
| artype | String | `` | Y |
| glaccount | Long | `$F.{"GlaccountFacade",$P.{"AROpenItem[$$itemNo].glaccountCode"}}.getProperty("ID")` |  |
| payamount | Double | `$P.{"AROpenItem[$$itemNo].payamount"}` |  |
| amount | Double | `$P.{"AROpenItem[$$itemNo].amount"}` |  |

## SpecialledgerupdateModel2PostspecialledgerMovementModels

จาก `red.impl.postspecialledger.postspecialledger.PostspecialledgerMovementModel` → `red.impl.postspecialledger.postspecialledger.PostspecialledgerMovementModel` (`red.impl.postspecialledger.postspecialledger.PostspecialledgerMovementModel`)

แหล่ง `red.inf.specialledgerupdate.specialledgerupdate.SpecialledgerupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| fiscalyears | Integer | `$P.{"fiscalyears"}` |  |
| period | Integer | `$P.{"period"}` |  |
| flow_refdoctype | String | `$P.{"flow_refdoctype"}` |  |
| flow_refdocno | String | `$P.{"flow_refdocno"}` |  |
| detailorderno | Integer | `$P.{"GLAccountItem[$$itemNo].detailorderno"}` |  |
| glaccount | Long | `$P.{"GLAccountItem[$$itemNo].glaccountID"}` |  |
| specialledgerview | String | `$P.{"GLAccountItem[$$itemNo].specialledgerview"}` |  |
| specialledger | Long | `$P.{"GLAccountItem[$$itemNo].specialledgerID"}` |  |
| dr | Double | `$P.{"GLAccountItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"GLAccountItem[$$itemNo].cr"}` |  |

## StcostcompanyupdateModel2StcostcompanyMovementModels

จาก `red.impl.stcostcompany.stcostcompany.StcostcompanyMovementModel` → `red.impl.stcostcompany.stcostcompany.StcostcompanyMovementModel` (`red.impl.stcostcompany.stcostcompany.StcostcompanyMovementModel`)

แหล่ง `red.inf.stcostcompanyupdate.stcostcompanyupdate.StcostcompanyupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"remark"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"MaterialItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"MaterialItem[$$itemNo].cr"}` |  |

## StcosttransitupdateModel2StcosttransitMovementModels

จาก `red.impl.stcosttransit.stcosttransit.StcosttransitMovementModel` → `red.impl.stcosttransit.stcosttransit.StcosttransitMovementModel` (`red.impl.stcosttransit.stcosttransit.StcosttransitMovementModel`)

แหล่ง `red.inf.stcosttransitupdate.stcosttransitupdate.StcosttransitupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"remark"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"MaterialItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"MaterialItem[$$itemNo].cr"}` |  |

## StcostupdateModel2StcostMovementModels

จาก `red.impl.stcost.stcost.StcostMovementModel` → `red.impl.stcost.stcost.StcostMovementModel` (`red.impl.stcost.stcost.StcostMovementModel`)

แหล่ง `red.inf.stcostupdate.stcostupdate.StcostupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"MaterialItem[$$itemNo].remark"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"MaterialItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"MaterialItem[$$itemNo].cr"}` |  |

## StockcompanyupdateModel2PoststockcompanyMovementModels

จาก `red.impl.poststockcompany.poststockcompany.PoststockcompanyMovementModel` → `red.impl.poststockcompany.poststockcompany.PoststockcompanyMovementModel` (`red.impl.poststockcompany.poststockcompany.PoststockcompanyMovementModel`)

แหล่ง `red.inf.stockcompanyupdate.stockcompanyupdate.StockcompanyupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"remark"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| stockstatus | Integer | `$P.{"MaterialItem[$$itemNo].stockstatusID"}` |  |
| batchnumber | Integer | `$P.{"MaterialItem[$$itemNo].batchnumberID"}` |  |
| serialnumber | Integer | `$P.{"MaterialItem[$$itemNo].serialnumberID"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"MaterialItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"MaterialItem[$$itemNo].cr"}` |  |
| dr2 | Double | `$P.{"MaterialItem[$$itemNo].dr2"}` |  |
| cr2 | Double | `$P.{"MaterialItem[$$itemNo].cr2"}` |  |

## StocktransitupdateModel2PoststocktransitMovementModels

จาก `red.impl.poststocktransit.poststocktransit.PoststocktransitMovementModel` → `red.impl.poststocktransit.poststocktransit.PoststocktransitMovementModel` (`red.impl.poststocktransit.poststocktransit.PoststocktransitMovementModel`)

แหล่ง `red.inf.stocktransitupdate.stocktransitupdate.StocktransitupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"remark"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| storagelocation | Integer | `$P.{"MaterialItem[$$itemNo].storagelocationID"}` |  |
| stockstatus | Integer | `$P.{"MaterialItem[$$itemNo].stockstatusID"}` |  |
| batchnumber | Integer | `$P.{"MaterialItem[$$itemNo].batchnumberID"}` |  |
| serialnumber | Integer | `$P.{"MaterialItem[$$itemNo].serialnumberID"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"MaterialItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"MaterialItem[$$itemNo].cr"}` |  |

## StockupdateModel2PoststockMovementModels

จาก `red.impl.poststock.poststock.PoststockMovementModel` → `red.impl.poststock.poststock.PoststockMovementModel` (`red.impl.poststock.poststock.PoststockMovementModel`)

แหล่ง `red.inf.stockupdate.stockupdate.StockupdateModel`

| ฟิลด์ movement | ชนิด | สูตร | default |
|---|---|---|---|
| txtype | String | `$P.{"txType"}` |  |
| txno | String | `$P.{"txNo"}` |  |
| txdate | Date | `$P.{"txDate"}` |  |
| remark | String | `$P.{"remark"}` |  |
| material | Integer | `$P.{"MaterialItem[$$itemNo].materialID"}` |  |
| storagelocation | Integer | `$P.{"MaterialItem[$$itemNo].storagelocationID"}` |  |
| stockstatus | Integer | `$P.{"MaterialItem[$$itemNo].stockstatusID"}` |  |
| batchnumber | Integer | `$P.{"MaterialItem[$$itemNo].batchnumberID"}` |  |
| serialnumber | Integer | `$P.{"MaterialItem[$$itemNo].serialnumberID"}` |  |
| detailorderno | Integer | `$P.{"MaterialItem[$$itemNo].detailOrderNo"}` |  |
| dr | Double | `$P.{"MaterialItem[$$itemNo].dr"}` |  |
| cr | Double | `$P.{"MaterialItem[$$itemNo].cr"}` |  |
| dr2 | Double | `$P.{"MaterialItem[$$itemNo].dr2"}` |  |
| cr2 | Double | `$P.{"MaterialItem[$$itemNo].cr2"}` |  |

