# mapping GEN_CR_INITIAL_MATERIAL

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_MATERIAL.xml`

- จาก `-` → `Material`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Material`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businesspartnerCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `WithdrawProductItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CustomertypeItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AssembleItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `UnitconvertItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MembertypeItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `UnitofmeasureItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SOBomItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CharacteristicItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| do_gr | (ชื่อเดียวกัน) |  | Y |  |
| do_stock2 | (ชื่อเดียวกัน) |  | Y |  |
| materialgroupID | (ชื่อเดียวกัน) |  | Y | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupCode | (ชื่อเดียวกัน) |  | Y | reference=materialgroupmaterialgroup referenceName=materialgroup |
| materialgroupName | (ชื่อเดียวกัน) |  | Y | reference=materialgroupmaterialgroup referenceName=materialgroup |
| baseunitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| baseunitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| baseunitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2ID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Code | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Name | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weightunitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weightunitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weightunitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| base_cost_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| materialmovingtypeID | (ชื่อเดียวกัน) |  |  | reference=materialmovingtypematerialmovingtype referenceName=materialmovingtype |
| materialmovingtypeCode | (ชื่อเดียวกัน) |  |  | reference=materialmovingtypematerialmovingtype referenceName=materialmovingtype |
| materialmovingtypeName | (ชื่อเดียวกัน) |  |  | reference=materialmovingtypematerialmovingtype referenceName=materialmovingtype |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| coupontypeID | (ชื่อเดียวกัน) |  |  | reference=coupontypecoupontype referenceName=coupontype |
| coupontypeCode | (ชื่อเดียวกัน) |  |  | reference=coupontypecoupontype referenceName=coupontype |
| coupontypeName | (ชื่อเดียวกัน) |  |  | reference=coupontypecoupontype referenceName=coupontype |
| materialtypeID | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeCode | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeName | (ชื่อเดียวกัน) |  |  | reference=materialtypematerialtype referenceName=materialtype |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| divisionID | (ชื่อเดียวกัน) |  | Y | reference=divisiondivision referenceName=division |
| divisionCode | (ชื่อเดียวกัน) |  | Y | reference=divisiondivision referenceName=division |
| divisionName | (ชื่อเดียวกัน) |  | Y | reference=divisiondivision referenceName=division |
| warrantyprofileID | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| warrantyprofileCode | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| warrantyprofileName | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| tolerancegroupID | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| tolerancegroupCode | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| tolerancegroupName | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| materialsubgroupID | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| materialsubgroupCode | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| materialsubgroupName | (ชื่อเดียวกัน) |  |  | reference=materialsubgroupmaterialsubgroup referenceName=materialsubgroup |
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| serialprofileID | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |
| serialprofileCode | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |
| serialprofileName | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |

**CharacteristicItem** — refMasterField=MATERIALID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| characteristicID | (ชื่อเดียวกัน) |  |  | reference=characteristiccharacteristic referenceName=characteristic |
| characteristicCode | (ชื่อเดียวกัน) |  |  | reference=characteristiccharacteristic referenceName=characteristic |
| characteristicName | (ชื่อเดียวกัน) |  |  | reference=characteristiccharacteristic referenceName=characteristic |

**AttachItem** — refMasterField=MATERIALID


**UnitofmeasureItem** — refMasterField=MATERIALID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| unitofmeasureID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**UnitconvertItem** — refMasterField=MATERIALID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| unitofmeasure1ID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasure1Code | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasure1Name | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**AssembleItem** — refMasterField=MATERIALID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| assemble_materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| assemble_materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| assemble_materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**SOBomItem** — refMasterField=MATERIALID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| sobom_materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| sobom_materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| sobom_materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**CustomertypeItem** — refMasterField=MATERIALID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| customertypeID | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| customertypeCode | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| customertypeName | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |

**MembertypeItem** — refMasterField=MATERIALID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| membertypeID | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| membertypeCode | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| membertypeName | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |

**WithdrawProductItem** — refMasterField=MATERIALID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| withdraw_materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| withdraw_materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| withdraw_materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
