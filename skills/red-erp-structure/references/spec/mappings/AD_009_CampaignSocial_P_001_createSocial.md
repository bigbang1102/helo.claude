# mapping AD_009_CampaignSocial_P_001_createSocial

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/AD_009_CampaignSocial_P_001_createSocial.xml`

- จาก `-` → `Campaignsocial`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Campaignsocial`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| remark | `red.plugin.core.CoreFunction.CampaignSocialInsertTemptable($M).equals("")?$P.getString("remark"):($P.getString("remark")+" "+red.plugin.core.CoreFunction.CampaignSocialInsertTemptable($M))` |  |  |

- **ตารางลูก `ProspectItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**ProspectItem** — refMasterField=CAMPAIGNSOCIALID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| prospectID | (ชื่อเดียวกัน) |  | Y | reference=prospectprospect referenceName=prospect |
| prospectCode | (ชื่อเดียวกัน) |  | Y | reference=prospectprospect referenceName=prospect |
| prospectName | (ชื่อเดียวกัน) |  | Y | reference=prospectprospect referenceName=prospect |
