# mapping GEN_CR_INITIAL_PROSPECT

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_PROSPECT.xml`

- จาก `-` → `Prospect`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Prospect`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businesstypeCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `SocialItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| timelinemonthID | (ชื่อเดียวกัน) |  |  | reference=monthmonth referenceName=month |
| timelinemonthCode | (ชื่อเดียวกัน) |  |  | reference=monthmonth referenceName=month |
| timelinemonthName | (ชื่อเดียวกัน) |  |  | reference=monthmonth referenceName=month |
| sale_personID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| sale_personCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| sale_personName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| contact_backID | (ชื่อเดียวกัน) |  |  | reference=communicationtypecommunicationtype referenceName=communicationtype |
| contact_backCode | (ชื่อเดียวกัน) |  |  | reference=communicationtypecommunicationtype referenceName=communicationtype |
| contact_backName | (ชื่อเดียวกัน) |  |  | reference=communicationtypecommunicationtype referenceName=communicationtype |
| occupationID | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| occupationCode | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| occupationName | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| current_districtID | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| current_districtCode | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| current_districtName | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| senddoc_districtID | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| senddoc_districtCode | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| senddoc_districtName | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| current_cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| current_cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| current_cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| senddoc_cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| senddoc_cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| senddoc_cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| maincustomerkeyID | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |
| maincustomerkeyCode | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |
| maincustomerkeyName | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |
| businessentityID | (ชื่อเดียวกัน) |  | Y | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  | Y | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  | Y | reference=businessentitybusinessentity referenceName=businessentity |
| countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| current_countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| current_countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| current_countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| senddoc_countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| senddoc_countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| senddoc_countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| timelineyearID | (ชื่อเดียวกัน) |  |  | reference=yearyear referenceName=year |
| timelineyearCode | (ชื่อเดียวกัน) |  |  | reference=yearyear referenceName=year |
| timelineyearName | (ชื่อเดียวกัน) |  |  | reference=yearyear referenceName=year |
| procedureID | (ชื่อเดียวกัน) |  |  | reference=procedureprocedure referenceName=procedure |
| procedureCode | (ชื่อเดียวกัน) |  |  | reference=procedureprocedure referenceName=procedure |
| procedureName | (ชื่อเดียวกัน) |  |  | reference=procedureprocedure referenceName=procedure |
| proceduregroupID | (ชื่อเดียวกัน) |  |  | reference=proceduregroupproceduregroup referenceName=proceduregroup |
| proceduregroupCode | (ชื่อเดียวกัน) |  |  | reference=proceduregroupproceduregroup referenceName=proceduregroup |
| proceduregroupName | (ชื่อเดียวกัน) |  |  | reference=proceduregroupproceduregroup referenceName=proceduregroup |
| businesstypeID | (ชื่อเดียวกัน) |  |  | reference=businesstypebusinesstype referenceName=businesstype |
| businesstypeCode | (ชื่อเดียวกัน) |  |  | reference=businesstypebusinesstype referenceName=businesstype |
| businesstypeName | (ชื่อเดียวกัน) |  |  | reference=businesstypebusinesstype referenceName=businesstype |
| employeeID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| employeeName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| marketingchanelID | (ชื่อเดียวกัน) |  |  | reference=marketingchanelmarketingchanel referenceName=marketingchanel |
| marketingchanelCode | (ชื่อเดียวกัน) |  |  | reference=marketingchanelmarketingchanel referenceName=marketingchanel |
| marketingchanelName | (ชื่อเดียวกัน) |  |  | reference=marketingchanelmarketingchanel referenceName=marketingchanel |
| sale_groupID | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| sale_groupCode | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| sale_groupName | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |

**SocialItem** — refMasterField=PROSPECTID

