# mapping GEN_SOP_INITIAL_SOPCENTERHIERARCHY

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_SOP_INITIAL_SOPCENTERHIERARCHY.xml`

- จาก `-` → `Sopcenterhierarchy`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Sopcenterhierarchy`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `HierarchyItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| is_down | (ชื่อเดียวกัน) |  | Y |  |
| assign_allocation | (ชื่อเดียวกัน) |  | Y |  |
| propertyID | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| propertyCode | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| propertyName | (ชื่อเดียวกัน) |  |  | reference=propertyproperty referenceName=property |
| sopcenterkeyID | (ชื่อเดียวกัน) |  |  | reference=sopcenterkeysopcenterkey referenceName=sopcenterkey |
| sopcenterkeyCode | (ชื่อเดียวกัน) |  |  | reference=sopcenterkeysopcenterkey referenceName=sopcenterkey |
| sopcenterkeyName | (ชื่อเดียวกัน) |  |  | reference=sopcenterkeysopcenterkey referenceName=sopcenterkey |
| distributionchannelID | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| distributionchannelCode | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| distributionchannelName | (ชื่อเดียวกัน) |  |  | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| customergroupID | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupCode | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupName | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| divisionID | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |
| divisionCode | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |
| divisionName | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |
| sopcenterID | (ชื่อเดียวกัน) |  |  | reference=sopcentersopcenter referenceName=sopcenter |
| sopcenterCode | (ชื่อเดียวกัน) |  |  | reference=sopcentersopcenter referenceName=sopcenter |
| sopcenterName | (ชื่อเดียวกัน) |  |  | reference=sopcentersopcenter referenceName=sopcenter |
| sopcenterhierarchy_parentID | (ชื่อเดียวกัน) |  |  | reference=sopcenterhierarchysopcenterhierarchy referenceName=sopcenterhierarchy |
| sopcenterhierarchy_parentCode | (ชื่อเดียวกัน) |  |  | reference=sopcenterhierarchysopcenterhierarchy referenceName=sopcenterhierarchy |
| sopcenterhierarchy_parentName | (ชื่อเดียวกัน) |  |  | reference=sopcenterhierarchysopcenterhierarchy referenceName=sopcenterhierarchy |
| saleorganizationID | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorganizationCode | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorganizationName | (ชื่อเดียวกัน) |  |  | reference=saleorganizationsaleorganization referenceName=saleorganization |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| sopcenterviewID | (ชื่อเดียวกัน) |  | Y | reference=sopcenterviewsopcenterview referenceName=sopcenterview |
| sopcenterviewCode | (ชื่อเดียวกัน) |  | Y | reference=sopcenterviewsopcenterview referenceName=sopcenterview |
| sopcenterviewName | (ชื่อเดียวกัน) |  | Y | reference=sopcenterviewsopcenterview referenceName=sopcenterview |
| saleorghierarchyID | (ชื่อเดียวกัน) |  |  | reference=saleorghierarchysaleorghierarchy referenceName=saleorghierarchy |
| saleorghierarchyCode | (ชื่อเดียวกัน) |  |  | reference=saleorghierarchysaleorghierarchy referenceName=saleorghierarchy |
| saleorghierarchyName | (ชื่อเดียวกัน) |  |  | reference=saleorghierarchysaleorghierarchy referenceName=saleorghierarchy |
| salegroupID | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupCode | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupName | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |

**HierarchyItem** — refMasterField=SOPCENTERHIERARCHYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| centerhierarchyID | (ชื่อเดียวกัน) |  |  | reference=sopcenterhierarchysopcenterhierarchy referenceName=sopcenterhierarchy |
| centerhierarchyCode | (ชื่อเดียวกัน) |  |  | reference=sopcenterhierarchysopcenterhierarchy referenceName=sopcenterhierarchy |
| centerhierarchyName | (ชื่อเดียวกัน) |  |  | reference=sopcenterhierarchysopcenterhierarchy referenceName=sopcenterhierarchy |
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
