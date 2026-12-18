# mapping F_36_08_01_Create_NewAR4_From_STM

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_36_08_01_Create_NewAR4_From_STM.xml`

- จาก `-` → `Ar`
- description: Create_NewAR4_From_STM

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Ar`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `AR4` |  |
| txDate | `$M.getDate("external_refdocdate")` |  |  |
| refDocDate | `$M.getDate("txDate")` |  |  |
| remark | `$M.getString("remark")` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| user_owner | `$CURRENTUSERNAME` |  |  |
| role_destination | `"autoaction"` |  |  |
| duedate | `$M.getDate("txDate")` |  |  |
| vat_type | `$M.getString("vat_type")` |  |  |
| exchange_rate |  | `1` |  |
| post_remark | `$M.getString("post_remark")` |  |  |
| init_type |  | `Y` |  |
| businesspartner_taxid | `$M.getString("businesspartner_taxid")` |  |  |
| businesspartner_vatbranch | `$M.getString("businesspartner_vatbranch")` |  |  |
| businesspartner_address | `$M.getString("businesspartner_address")` |  |  |
| businesspartner_city | `$M.getString("businesspartner_city")` |  |  |
| businesspartner_zipcode | `$M.getString("businesspartner_zipcode")` |  |  |
| businesspartner_country | `$M.getString("businesspartner_country")` |  |  |
| businesspartner_tel | `$M.getString("businesspartner_tel")` |  |  |
| vat_businesspartner_name | `$M.getString("vat_businesspartner_name")` |  |  |
| vat_businesspartner_taxid | `$M.getString("vat_businesspartner_taxid")` |  |  |
| vat_businesspartner_vatbranch | `$M.getString("vat_businesspartner_vatbranch")` |  |  |
| vat_businesspartner_address | `$M.getString("vat_businesspartner_address")` |  |  |
| vat_businesspartner_city | `$M.getString("vat_businesspartner_city")` |  |  |
| vat_businesspartner_zipcode | `$M.getString("vat_businesspartner_zipcode")` |  |  |
| vat_businesspartner_country | `$M.getString("vat_businesspartner_country")` |  |  |
| vat_businesspartner_tel | `$M.getString("vat_businesspartner_tel")` |  |  |
| contact_addressbook_name | `$M.getString("contact_addressbook_name")` |  |  |
| contact_position | `$M.getString("contact_position")` |  |  |
| contact_addressbook_address | `$M.getString("contact_addressbook_address")` |  |  |
| contact_addressbook_tel | `$M.getString("contact_addressbook_tel")` |  |  |
| amount | `$M.getDouble("newar_amount")` |  |  |
| discount_amount | `$M.getDouble("newar_discount_amount")` |  |  |
| arap_netamount_before_vat | `$M.getDouble("newar_netamount_before_vat")` |  |  |
| netamount_before_vat | `$M.getDouble("newar_netamount_before_vat")` |  |  |
| arap_vat | `$M.getDouble("newar_vat_amount")` |  |  |
| vat_amount | `$M.getDouble("newar_vat_amount")` |  |  |
| arap_netamount_after_vat | `$M.getDouble("newar_netamount_after_vat")` |  |  |
| netamount_after_vat | `$M.getDouble("newar_netamount_after_vat")` |  |  |
| cur_amount | `$M.getDouble("newar_amount")` |  |  |
| cur_discount_amount | `$M.getDouble("newar_discount_amount")` |  |  |
| cur_arap_netamount_before_vat | `$M.getDouble("newar_netamount_before_vat")` |  |  |
| cur_netamount_before_vat | `$M.getDouble("newar_netamount_before_vat")` |  |  |
| cur_arap_vat | `$M.getDouble("newar_vat_amount")` |  |  |
| cur_vat_amount | `$M.getDouble("newar_vat_amount")` |  |  |
| cur_arap_netamount_after_vat | `$M.getDouble("newar_netamount_after_vat")` |  |  |
| cur_netamount_after_vat | `$M.getDouble("newar_netamount_after_vat")` |  |  |
| outletCode | `$VG.getString("SELLIN_OUTLETCODE")` |  |  |
| branchCode | `$VG.getString("SELLIN_BRANCHCODE")` |  |  |
| movementtypeCode | `red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "AR4" , $M.{"movementtypeCode"})` |  |  |
| createbyCode | `$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")` |  |  |
| currencyCode |  | `THB` |  |
| businesspartnerCode | `$M.getString("businesspartnerCode")` |  |  |
| payer_businesspartnerCode | `$M.getString("businesspartnerCode")` |  |  |
| vat_businesspartnerCode | `$M.getString("vat_businesspartnerCode")` |  |  |
| storagelocationCode | `$VG.getString("SELLIN_STORAGELOCATIONCODE")` |  |  |
| storagelocationtoCode | `($F.getModel("OutletFacade", $M.getString("outletCode"))!=null)?($F.getModel("OutletFacade", $M.getString("outletCode")).getString("storagelocationCode")):""` |  |  |
| document_categoryCode | `red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "AR4" , $M.{"document_categoryCode"})` |  |  |

- **ตารางลูก `DistributeprofitcenterItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BillingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReturnPaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReferenceTaxInvoiceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `WitholdingTaxItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReferenceItem`** ← แถวต้นทาง = `$M.getProperty("ARNewInvoiceItem")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity | `$ITEM.getDouble("quantity")` |  |  |
| price_per_unit | `$ITEM.getDouble("price_per_unit")` |  |  |
| amount | `$ITEM.getDouble("amount")` |  |  |
| discount_value | `$ITEM.getString("discount_value")` |  |  |
| discount_amount | `$ITEM.getDouble("discount_amount")` |  |  |
| extra_discount_amount | `$ITEM.getDouble("extra_discount_amount")` |  |  |
| netamount_before_vat | `$ITEM.getDouble("netamount_before_vat")` |  |  |
| vat_value | `$ITEM.getString("vat_value")` |  |  |
| vat_amount | `$ITEM.getDouble("vat_amount")` |  |  |
| netamount_after_vat | `$ITEM.getDouble("netamount_after_vat")` |  |  |
| status |  | `1` |  |
| flow_refdoctype |  | `STM` |  |
| flow_refdocno | `$ITEM.getString("flow_refdocno")` |  |  |
| flow_refdetailorderno | `$ITEM.getInt("flow_refdetailorderno")` |  |  |
| discount_reference | `(QUERYDATA("select a.code, a.materialgroupcode, gp.partner, gp.gp_per, gp.reference_code from materialmaterial a, ( select cd.* from ( (select cd.id, cd.code, cd.valid_from, if(cd.have_valid_to<>'N',cd.valid_to,'') as valid_to, cd.conditionmastercode, bp.customergroupcode, bp.code as partner, cd_dis.materialgroupcode, '' as materialcode, cd_dis.fix_amount as gp_per, cd_dis.reference_code from conditiondataconditiondata as cd left join conditiondataconditiondatabusinesspartneritem as cd_bu on cd.id=cd_bu.conditiondataid left join businesspartnerviewbusinesspartnerview as bv on cd_bu.businesspartnerviewid=bv.id left join businesspartnerviewbusinesspartnerviewbusinesspartneritem as bv_item on bv.id=bv_item.businesspartnerviewid left join businesspartnerbusinesspartner as bp on bv_item.businesspartnerid=bp.id left join conditiondataconditiondatadiscountitem as cd_dis on cd.id=cd_dis.conditiondataid where cd.conditiontypecode='CT02' and cd.conditiongroupcode='CG05' and cd.usagestatus='release' and cd.removestatus='' and cd.valid_from<='"+$M.getDate("txDate")+"' and cd.conditionmastercode in ('20 PartnerView / MaterialGroup') and bp.code='"+$M.getString("businesspartnerCode")+"' and fix_amount="+(($ITEM.getString("discount_value").indexOf("%",0)>0)?($ITEM.getString("discount_value").substring(0,$ITEM.getString("discount_value").indexOf("%"))):"0")+" and (cd_dis.materialcode='"+$ITEM.getString("materialCode")+"' or cd_dis.materialgroupcode='"+(($F.getModel("MaterialFacade", $ITEM.getString("materialCode"))!=null)?($F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getString("materialgroupCode")):"")+"') group by bp.customergroupcode, bv.code, cd_dis.materialgroupcode, cd_dis.fix_amount, cd_dis.reference_code, cd_dis.condition_value_min order by bp.customergroupcode, bv.code, cd_dis.materialgroupcode, cd_dis.fix_amount, cd_dis.reference_code, cd_dis.condition_value_min ) UNION (select cd.id, cd.code, cd.valid_from, if(cd.have_valid_to<>'N',cd.valid_to,'') as valid_to, cd.conditionmastercode, bp.customergroupcode, bp.code as partner ,'' as materialgroupcode, '' as materialcode, cd_dis.fix_amount as gp_per, cd_dis.reference_code from conditiondataconditiondata as cd left join conditiondataconditiondatabusinesspartneritem as cd_bu on cd.id=cd_bu.conditiondataid left join businesspartnerviewbusinesspartnerview as bv on cd_bu.businesspartnerviewid=bv.id left join businesspartnerviewbusinesspartnerviewbusinesspartneritem as bv_item on bv.id=bv_item.businesspartnerviewid left join businesspartnerbusinesspartner as bp on bv_item.businesspartnerid=bp.id left join conditiondataconditiondatadiscountitem as cd_dis on cd.id=cd_dis.conditiondataid left join materialviewmaterialviewmaterialitem as mv_item on cd_dis.materialviewid=mv_item.materialviewid left join materialmaterial as mat on mv_item.materialid=mat.id where cd.conditiontypecode='CT02' and cd.conditiongroupcode='CG05' and cd.usagestatus='release' and cd.removestatus='' and cd.valid_from<='"+$M.getDate("txDate")+"' and cd.conditionmastercode in ('07 PartnerView / MaterialView') and bp.code='"+$M.getString("businesspartnerCode")+"' and fix_amount="+(($ITEM.getString("discount_value").indexOf("%",0)>0)?($ITEM.getString("discount_value").substring(0,$ITEM.getString("discount_value").indexOf("%"))):"0")+" and (cd_dis.materialcode='"+$ITEM.getString("materialCode")+"' or cd_dis.materialgroupcode='"+(($F.getModel("MaterialFacade", $ITEM.getString("materialCode"))!=null)?($F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getString("materialgroupCode")):"")+"') group by bp.customergroupcode, bv.code, cd_dis.materialgroupcode, cd_dis.fix_amount, cd_dis.reference_code, cd_dis.condition_value_min order by bp.customergroupcode, bv.code, cd_dis.materialgroupcode, cd_dis.fix_amount, cd_dis.reference_code, cd_dis.condition_value_min ) ) as cd order by conditionmastercode, valid_from desc, id desc limit 1 ) as gp where a.code='"+$ITEM.getString("materialCode")+"' ","").size()>0)?(((Model)QUERYDATA("select a.code, a.materialgroupcode, gp.partner, gp.gp_per, gp.reference_code from materialmaterial a, ( select cd.* from ( (select cd.id, cd.code, cd.valid_from, if(cd.have_valid_to<>'N',cd.valid_to,'') as valid_to, cd.conditionmastercode, bp.customergroupcode, bp.code as partner, cd_dis.materialgroupcode, '' as materialcode, cd_dis.fix_amount as gp_per, cd_dis.reference_code from conditiondataconditiondata as cd left join conditiondataconditiondatabusinesspartneritem as cd_bu on cd.id=cd_bu.conditiondataid left join businesspartnerviewbusinesspartnerview as bv on cd_bu.businesspartnerviewid=bv.id left join businesspartnerviewbusinesspartnerviewbusinesspartneritem as bv_item on bv.id=bv_item.businesspartnerviewid left join businesspartnerbusinesspartner as bp on bv_item.businesspartnerid=bp.id left join conditiondataconditiondatadiscountitem as cd_dis on cd.id=cd_dis.conditiondataid where cd.conditiontypecode='CT02' and cd.conditiongroupcode='CG05' and cd.usagestatus='release' and cd.removestatus='' and cd.valid_from<='"+$M.getDate("txDate")+"' and cd.conditionmastercode in ('20 PartnerView / MaterialGroup') and bp.code='"+$M.getString("businesspartnerCode")+"' and fix_amount="+(($ITEM.getString("discount_value").indexOf("%",0)>0)?($ITEM.getString("discount_value").substring(0,$ITEM.getString("discount_value").indexOf("%"))):"0")+" and (cd_dis.materialcode='"+$ITEM.getString("materialCode")+"' or cd_dis.materialgroupcode='"+(($F.getModel("MaterialFacade", $ITEM.getString("materialCode"))!=null)?($F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getString("materialgroupCode")):"")+"') group by bp.customergroupcode, bv.code, cd_dis.materialgroupcode, cd_dis.fix_amount, cd_dis.reference_code, cd_dis.condition_value_min order by bp.customergroupcode, bv.code, cd_dis.materialgroupcode, cd_dis.fix_amount, cd_dis.reference_code, cd_dis.condition_value_min ) UNION (select cd.id, cd.code, cd.valid_from, if(cd.have_valid_to<>'N',cd.valid_to,'') as valid_to, cd.conditionmastercode, bp.customergroupcode, bp.code as partner ,'' as materialgroupcode, '' as materialcode, cd_dis.fix_amount as gp_per, cd_dis.reference_code from conditiondataconditiondata as cd left join conditiondataconditiondatabusinesspartneritem as cd_bu on cd.id=cd_bu.conditiondataid left join businesspartnerviewbusinesspartnerview as bv on cd_bu.businesspartnerviewid=bv.id left join businesspartnerviewbusinesspartnerviewbusinesspartneritem as bv_item on bv.id=bv_item.businesspartnerviewid left join businesspartnerbusinesspartner as bp on bv_item.businesspartnerid=bp.id left join conditiondataconditiondatadiscountitem as cd_dis on cd.id=cd_dis.conditiondataid left join materialviewmaterialviewmaterialitem as mv_item on cd_dis.materialviewid=mv_item.materialviewid left join materialmaterial as mat on mv_item.materialid=mat.id where cd.conditiontypecode='CT02' and cd.conditiongroupcode='CG05' and cd.usagestatus='release' and cd.removestatus='' and cd.valid_from<='"+$M.getDate("txDate")+"' and cd.conditionmastercode in ('07 PartnerView / MaterialView') and bp.code='"+$M.getString("businesspartnerCode")+"' and fix_amount="+(($ITEM.getString("discount_value").indexOf("%",0)>0)?($ITEM.getString("discount_value").substring(0,$ITEM.getString("discount_value").indexOf("%"))):"0")+" and (cd_dis.materialcode='"+$ITEM.getString("materialCode")+"' or cd_dis.materialgroupcode='"+(($F.getModel("MaterialFacade", $ITEM.getString("materialCode"))!=null)?($F.getModel("MaterialFacade", $ITEM.getString("materialCode")).getString("materialgroupCode")):"")+"') group by bp.customergroupcode, bv.code, cd_dis.materialgroupcode, cd_dis.fix_amount, cd_dis.reference_code, cd_dis.condition_value_min order by bp.customergroupcode, bv.code, cd_dis.materialgroupcode, cd_dis.fix_amount, cd_dis.reference_code, cd_dis.condition_value_min ) ) as cd order by conditionmastercode, valid_from desc, id desc limit 1 ) as gp where a.code='"+$ITEM.getString("materialCode")+"' ","").get(0)).getProperty("REFERENCE_CODE")+""):""` |  |  |
| ext_str1 | `$ITEM.getString("parent_refdoctype")` |  |  |
| ext_str2 | `$ITEM.getString("parent_refdocno")` |  |  |
| ext_str3 | `$ITEM.getString("parent_refdetailorderno")` |  |  |
| ext_str4 | `(QUERYDATA("SELECT B.DISCOUNT_VALUE AS GP_PERCENT, I"+"F(B.TAG_PRICE=0,0,RO"+"UND((B.TAG_PRICE-B.REFERENCE_PRICE)*100/B.TAG_PRICE,0)) AS DISCOUNT_PERCENT FROM OUTBOUNDDELIVERYOUTBOUNDDELIVERY A LEFT JOIN OUTBOUNDDELIVERYOUTBOUNDDELIVERYMATERIALITEM B ON A.ID=B.OUTBOUNDDELIVERYID WHERE A.TXNO='"+$ITEM.getString("parent_refdocno")+"' AND B.DETAILORDERNO="+$ITEM.getInt("parent_refdetailorderno")+" LIMIT 1", "").size()>0)?(((Model)QUERYDATA("SELECT B.DISCOUNT_VALUE AS GP_PERCENT, I"+"F(B.TAG_PRICE=0,0,RO"+"UND((B.TAG_PRICE-B.REFERENCE_PRICE)*100/B.TAG_PRICE,0)) AS DISCOUNT_PERCENT FROM OUTBOUNDDELIVERYOUTBOUNDDELIVERY A LEFT JOIN OUTBOUNDDELIVERYOUTBOUNDDELIVERYMATERIALITEM B ON A.ID=B.OUTBOUNDDELIVERYID WHERE A.TXNO='"+$ITEM.getString("parent_refdocno")+"' AND B.DETAILORDERNO="+$ITEM.getInt("parent_refdetailorderno")+" LIMIT 1", "").get(0)).getProperty("GP_PERCENT")+""):""` |  |  |
| ext_str5 | `(QUERYDATA("SELECT B.DISCOUNT_VALUE AS GP_PERCENT, I"+"F(B.TAG_PRICE=0,0,RO"+"UND((B.TAG_PRICE-B.REFERENCE_PRICE)*100/B.TAG_PRICE,0)) AS DISCOUNT_PERCENT FROM OUTBOUNDDELIVERYOUTBOUNDDELIVERY A LEFT JOIN OUTBOUNDDELIVERYOUTBOUNDDELIVERYMATERIALITEM B ON A.ID=B.OUTBOUNDDELIVERYID WHERE A.TXNO='"+$ITEM.getString("parent_refdocno")+"' AND B.DETAILORDERNO="+$ITEM.getInt("parent_refdetailorderno")+" LIMIT 1", "").size()>0)?(((Model)QUERYDATA("SELECT B.DISCOUNT_VALUE AS GP_PERCENT, I"+"F(B.TAG_PRICE=0,0,RO"+"UND((B.TAG_PRICE-B.REFERENCE_PRICE)*100/B.TAG_PRICE,0)) AS DISCOUNT_PERCENT FROM OUTBOUNDDELIVERYOUTBOUNDDELIVERY A LEFT JOIN OUTBOUNDDELIVERYOUTBOUNDDELIVERYMATERIALITEM B ON A.ID=B.OUTBOUNDDELIVERYID WHERE A.TXNO='"+$ITEM.getString("parent_refdocno")+"' AND B.DETAILORDERNO="+$ITEM.getInt("parent_refdetailorderno")+" LIMIT 1", "").get(0)).getProperty("DISCOUNT_PERCENT")+""):""` |  |  |
| discount_value_per_unit | `$ITEM.getDouble("discount_value_per_unit")` |  |  |
| previous_discount_value_per_unit | `$ITEM.getDouble("previous_discount_value_per_unit")` |  |  |
| netamount_before_extra_discount | `$ITEM.getDouble("netamount_before_vat")+$ITEM.getDouble("extra_discount_amount")` |  |  |
| netamount_before_adjust | `$ITEM.getDouble("netamount_before_vat")+$ITEM.getDouble("extra_discount_amount")` |  |  |
| materialCode | `$ITEM.getString("materialCode")` |  |  |
| order_unitCode | `$ITEM.getString("order_unitCode")` |  |  |
| itemcategoryCode |  | `IC_001` |  |
| branchCode | `$VG.getString("SELLIN_BRANCHCODE")` |  |  |
| outletCode | `$VG.getString("SELLIN_OUTLETCODE")` |  |  |
| vat_businesspartnerCode | `$M.getString("vat_businesspartnerCode")` |  |  |

- **ตารางลูก `PrepaidItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DepositItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CreditNoteItem`** (คัดลอกทั้งตาราง)

## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `EmployeeFacade`: `username`, `"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| currencyID | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationtoName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**MaterialItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| ref_materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| ref_materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| ref_materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**ReferenceTaxInvoiceItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flow_refdocno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |

**PrepaidItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flow_refdocno | (ชื่อเดียวกัน) |  | Y |  |
| refdetailorderno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**DepositItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| flow_refdocno | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**InvoiceItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txno | (ชื่อเดียวกัน) |  | Y |  |
| taxinvoice_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| taxinvoice_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**BillingItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**PaymentItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**WitholdingTaxItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtax_departmentID | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| witholdingtax_departmentCode | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| witholdingtax_departmentName | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| witholdingtax_vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| witholdingtax_vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**CreditNoteItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**ReturnPaymentItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymedium_booknoID | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| paymedium_booknoCode | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| paymedium_booknoName | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**AttachItem** — refMasterField=ARID


**ReferenceItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| salegroupID | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupCode | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupName | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| distributionchannelID | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| distributionchannelCode | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| distributionchannelName | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| saleorganizationID | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorganizationCode | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorganizationName | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| divisionID | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |
| divisionCode | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |
| divisionName | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |
| customergroupID | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupCode | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupName | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| vat_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vat_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| ref_materialID | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| ref_materialCode | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| ref_materialName | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| batchnumberID | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberCode | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| batchnumberName | (ชื่อเดียวกัน) |  |  | reference=batchnumberbatchnumber referenceName=batchnumber |
| serialnumberID | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberCode | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |
| serialnumberName | (ชื่อเดียวกัน) |  |  | reference=serialnumberserialnumber referenceName=serialnumber |

**DistributeprofitcenterItem** — refMasterField=ARID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| profitcenterviewID | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterviewName | (ชื่อเดียวกัน) |  |  | reference=profitcenterviewprofitcenterview referenceName=profitcenterview |
| profitcenterID | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterCode | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterName | (ชื่อเดียวกัน) |  |  | reference=profitcenterprofitcenter referenceName=profitcenter |
| profitcenterhierarchy1ID | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Code | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
| profitcenterhierarchy1Name | (ชื่อเดียวกัน) |  |  | reference=profitcenterhierarchyprofitcenterhierarchy referenceName=profitcenterhierarchy |
