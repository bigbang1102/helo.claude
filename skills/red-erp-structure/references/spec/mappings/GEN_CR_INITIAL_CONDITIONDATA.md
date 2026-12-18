# mapping GEN_CR_INITIAL_CONDITIONDATA

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_CONDITIONDATA.xml`

- จาก `-` → `Conditiondata`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Conditiondata`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `StoragelocationItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `OutletItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BranchItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BusinesspartnerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DiscountItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PriceItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| conditionmasterID | (ชื่อเดียวกัน) |  |  | reference=conditionmasterconditionmaster referenceName=conditionmaster |
| conditionmasterCode | (ชื่อเดียวกัน) |  |  | reference=conditionmasterconditionmaster referenceName=conditionmaster |
| conditionmasterName | (ชื่อเดียวกัน) |  |  | reference=conditionmasterconditionmaster referenceName=conditionmaster |
| conditiongroupID | (ชื่อเดียวกัน) |  |  | reference=conditiongroupconditiongroup referenceName=conditiongroup |
| conditiongroupCode | (ชื่อเดียวกัน) |  |  | reference=conditiongroupconditiongroup referenceName=conditiongroup |
| conditiongroupName | (ชื่อเดียวกัน) |  |  | reference=conditiongroupconditiongroup referenceName=conditiongroup |
| uomID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| uomCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| uomName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| conditiontypeID | (ชื่อเดียวกัน) |  |  | reference=conditiontypeconditiontype referenceName=conditiontype |
| conditiontypeCode | (ชื่อเดียวกัน) |  |  | reference=conditiontypeconditiontype referenceName=conditiontype |
| conditiontypeName | (ชื่อเดียวกัน) |  |  | reference=conditiontypeconditiontype referenceName=conditiontype |

**BusinesspartnerItem** — refMasterField=CONDITIONDATAID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerviewID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerviewbusinesspartnerview referenceName=businesspartnerview |
| businesspartnerviewCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerviewbusinesspartnerview referenceName=businesspartnerview |
| businesspartnerviewName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerviewbusinesspartnerview referenceName=businesspartnerview |
| customergroupID | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupCode | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupName | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |

**BranchItem** — refMasterField=CONDITIONDATAID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |

**OutletItem** — refMasterField=CONDITIONDATAID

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

**StoragelocationItem** — refMasterField=CONDITIONDATAID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |

**PriceItem** — refMasterField=CONDITIONDATAID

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
| special_conditionID | (ชื่อเดียวกัน) |  |  | reference=specialconditionspecialcondition referenceName=specialcondition |
| special_conditionCode | (ชื่อเดียวกัน) |  |  | reference=specialconditionspecialcondition referenceName=specialcondition |
| special_conditionName | (ชื่อเดียวกัน) |  |  | reference=specialconditionspecialcondition referenceName=specialcondition |
| materialtypeID | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeCode | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeName | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |

**DiscountItem** — refMasterField=CONDITIONDATAID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialgroupID | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupCode | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupName | (ชื่อเดียวกัน) |  |  | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialtypeID | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeCode | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeName | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| materialviewID | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |
| materialviewCode | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |
| materialviewName | (ชื่อเดียวกัน) |  |  | reference=materialviewmaterialview referenceName=materialview |
| special_conditionID | (ชื่อเดียวกัน) |  |  | reference=specialconditionspecialcondition referenceName=specialcondition |
| special_conditionCode | (ชื่อเดียวกัน) |  |  | reference=specialconditionspecialcondition referenceName=specialcondition |
| special_conditionName | (ชื่อเดียวกัน) |  |  | reference=specialconditionspecialcondition referenceName=specialcondition |
