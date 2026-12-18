# mapping GEN_MM_INITIAL_SERIALNUMBER

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_MM_INITIAL_SERIALNUMBER.xml`

- จาก `-` → `Serialnumber`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Serialnumber`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `SerialCostItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `TrackingItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PartnerItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| description | (ชื่อเดียวกัน) |  | Y |  |
| serialcode | (ชื่อเดียวกัน) |  | Y |  |
| serialstatus | (ชื่อเดียวกัน) |  | Y |  |
| serialbarcode | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| purchasewarrantyprofileID | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| purchasewarrantyprofileCode | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| purchasewarrantyprofileName | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| salewarrantyprofileID | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| salewarrantyprofileCode | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| salewarrantyprofileName | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| weightunitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weightunitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weightunitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| current_storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| current_storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| current_storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| serialprofileID | (ชื่อเดียวกัน) |  | Y | reference=serialprofileserialprofile referenceName=serialprofile |
| serialprofileCode | (ชื่อเดียวกัน) |  | Y | reference=serialprofileserialprofile referenceName=serialprofile |
| serialprofileName | (ชื่อเดียวกัน) |  | Y | reference=serialprofileserialprofile referenceName=serialprofile |

**PartnerItem** — refMasterField=SERIALNUMBERID


**TrackingItem** — refMasterField=SERIALNUMBERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| storagelocation_fromID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_fromCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_fromName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_toID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_toCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocation_toName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**SerialCostItem** — refMasterField=SERIALNUMBERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| inbounddeliveryID | (ชื่อเดียวกัน) |  |  | reference=inbounddeliveryinbounddelivery referenceName=inbounddelivery |
| inbounddeliveryCode | (ชื่อเดียวกัน) |  |  | reference=inbounddeliveryinbounddelivery referenceName=inbounddelivery |
| inbounddeliveryName | (ชื่อเดียวกัน) |  |  | reference=inbounddeliveryinbounddelivery referenceName=inbounddelivery |
