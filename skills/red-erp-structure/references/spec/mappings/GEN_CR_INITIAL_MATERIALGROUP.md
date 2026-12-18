# mapping GEN_CR_INITIAL_MATERIALGROUP

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_MATERIALGROUP.xml`

- จาก `-` → `Materialgroup`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Materialgroup`

- **ตารางลูก `UnitconvertItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `UnitofmeasureItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| usagestatus | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| productcategoryID | (ชื่อเดียวกัน) |  |  | reference=productcategoryproductcategory referenceName=productcategory |
| productcategoryCode | (ชื่อเดียวกัน) |  |  | reference=productcategoryproductcategory referenceName=productcategory |
| productcategoryName | (ชื่อเดียวกัน) |  |  | reference=productcategoryproductcategory referenceName=productcategory |
| glaccountcodeID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountcodeCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountcodeName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| characteristicclassID | (ชื่อเดียวกัน) |  |  | reference=characteristicclasscharacteristicclass referenceName=characteristicclass |
| characteristicclassCode | (ชื่อเดียวกัน) |  |  | reference=characteristicclasscharacteristicclass referenceName=characteristicclass |
| characteristicclassName | (ชื่อเดียวกัน) |  |  | reference=characteristicclasscharacteristicclass referenceName=characteristicclass |
| mainmaterialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| mainmaterialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| mainmaterialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| gltypeID | (ชื่อเดียวกัน) |  | Y | reference=gltypegltype referenceName=gltype |
| gltypeCode | (ชื่อเดียวกัน) |  | Y | reference=gltypegltype referenceName=gltype |
| gltypeName | (ชื่อเดียวกัน) |  | Y | reference=gltypegltype referenceName=gltype |
| serialprofileID | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |
| serialprofileCode | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |
| serialprofileName | (ชื่อเดียวกัน) |  |  | reference=serialprofileserialprofile referenceName=serialprofile |
| materialtypeID | (ชื่อเดียวกัน) |  | Y | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeCode | (ชื่อเดียวกัน) |  | Y | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeName | (ชื่อเดียวกัน) |  | Y | reference=materialtypematerialtype referenceName=materialtype |

**UnitofmeasureItem** — refMasterField=MATERIALGROUPID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| unitofmeasureID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**UnitconvertItem** — refMasterField=MATERIALGROUPID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| unitofmeasure1ID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasure1Code | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasure1Name | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
