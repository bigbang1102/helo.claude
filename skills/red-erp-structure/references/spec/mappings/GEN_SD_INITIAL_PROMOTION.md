# mapping GEN_SD_INITIAL_PROMOTION

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_SD_INITIAL_PROMOTION.xml`

- จาก `-` → `Promotion`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Promotion`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `TotalDiscountAmountByValueItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ItemDiscountRateByValueItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ItemDiscountRateByQuantityItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `TotalDiscountRateByQuantityItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ItemDiscountAmountByQuantityItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `FreeGiftByAmountItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PlanningItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `TotalDiscountAmountByQuantityItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `TotalUnitDiscountByQuantityItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PriceByValueItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ItemDiscountAmountByValueItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ConditionItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `OutletConditionItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `FreeGiftByQuantityItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `TotalDiscountRateByValueItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialConditionItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PriceByQuantityItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| agreementgroupID | (ชื่อเดียวกัน) |  |  | reference=agreementgroupagreementgroup referenceName=agreementgroup |
| agreementgroupCode | (ชื่อเดียวกัน) |  |  | reference=agreementgroupagreementgroup referenceName=agreementgroup |
| agreementgroupName | (ชื่อเดียวกัน) |  |  | reference=agreementgroupagreementgroup referenceName=agreementgroup |
| agreementtypeID | (ชื่อเดียวกัน) |  |  | reference=agreementtypeagreementtype referenceName=agreementtype |
| agreementtypeCode | (ชื่อเดียวกัน) |  |  | reference=agreementtypeagreementtype referenceName=agreementtype |
| agreementtypeName | (ชื่อเดียวกัน) |  |  | reference=agreementtypeagreementtype referenceName=agreementtype |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| warrantyprofileID | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| warrantyprofileCode | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| warrantyprofileName | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| agreementmasterID | (ชื่อเดียวกัน) |  |  | reference=agreementmasteragreementmaster referenceName=agreementmaster |
| agreementmasterCode | (ชื่อเดียวกัน) |  |  | reference=agreementmasteragreementmaster referenceName=agreementmaster |
| agreementmasterName | (ชื่อเดียวกัน) |  |  | reference=agreementmasteragreementmaster referenceName=agreementmaster |
| promotiontypeID | (ชื่อเดียวกัน) |  |  | reference=promotiontypepromotiontype referenceName=promotiontype |
| promotiontypeCode | (ชื่อเดียวกัน) |  |  | reference=promotiontypepromotiontype referenceName=promotiontype |
| promotiontypeName | (ชื่อเดียวกัน) |  |  | reference=promotiontypepromotiontype referenceName=promotiontype |

**MaterialConditionItem** — refMasterField=PROMOTIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialgroupID | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupCode | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupName | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialviewID | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |
| materialviewCode | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |
| materialviewName | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |

**OutletConditionItem** — refMasterField=PROMOTIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| distributionchannelID | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| distributionchannelCode | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| distributionchannelName | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| saleorganizationID | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorganizationCode | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorganizationName | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorghierarchyID | (ชื่อเดียวกัน) |  |  | reference=saleorghierarchysaleorghierarchy referenceName=saleorghierarchy |
| saleorghierarchyCode | (ชื่อเดียวกัน) |  |  | reference=saleorghierarchysaleorghierarchy referenceName=saleorghierarchy |
| saleorghierarchyName | (ชื่อเดียวกัน) |  |  | reference=saleorghierarchysaleorghierarchy referenceName=saleorghierarchy |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |

**TotalDiscountAmountByQuantityItem** — refMasterField=PROMOTIONID


**TotalDiscountAmountByValueItem** — refMasterField=PROMOTIONID


**TotalUnitDiscountByQuantityItem** — refMasterField=PROMOTIONID


**TotalDiscountRateByQuantityItem** — refMasterField=PROMOTIONID


**TotalDiscountRateByValueItem** — refMasterField=PROMOTIONID


**PriceByQuantityItem** — refMasterField=PROMOTIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| price_conditiondataID | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |
| price_conditiondataCode | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |
| price_conditiondataName | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |

**PriceByValueItem** — refMasterField=PROMOTIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| price_conditiondataID | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |
| price_conditiondataCode | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |
| price_conditiondataName | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |

**ItemDiscountRateByQuantityItem** — refMasterField=PROMOTIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| price_conditiondataID | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |
| price_conditiondataCode | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |
| price_conditiondataName | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |

**ItemDiscountRateByValueItem** — refMasterField=PROMOTIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| discount_conditiondataID | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |
| discount_conditiondataCode | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |
| discount_conditiondataName | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |

**ItemDiscountAmountByQuantityItem** — refMasterField=PROMOTIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| price_conditiondataID | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |
| price_conditiondataCode | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |
| price_conditiondataName | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |

**ItemDiscountAmountByValueItem** — refMasterField=PROMOTIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| discount_conditiondataID | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |
| discount_conditiondataCode | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |
| discount_conditiondataName | (ชื่อเดียวกัน) |  |  | reference=conditiondataconditiondata referenceName=conditiondata |

**FreeGiftByQuantityItem** — refMasterField=PROMOTIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialviewID | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |
| materialviewCode | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |
| materialviewName | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |

**FreeGiftByAmountItem** — refMasterField=PROMOTIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialviewID | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |
| materialviewCode | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |
| materialviewName | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |

**ConditionItem** — refMasterField=PROMOTIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| specialconditionID | (ชื่อเดียวกัน) |  |  | reference=specialconditionspecialcondition referenceName=specialcondition |
| specialconditionCode | (ชื่อเดียวกัน) |  |  | reference=specialconditionspecialcondition referenceName=specialcondition |
| specialconditionName | (ชื่อเดียวกัน) |  |  | reference=specialconditionspecialcondition referenceName=specialcondition |

**PlanningItem** — refMasterField=PROMOTIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| distributionchannelID | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| distributionchannelCode | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| distributionchannelName | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| saleorganizationID | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorganizationCode | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorganizationName | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialviewID | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |
| materialviewCode | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |
| materialviewName | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
