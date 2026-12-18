# mapping GEN_CR_INITIAL_SERIALMASTER

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_SERIALMASTER.xml`

- จาก `-` → `Serialmaster`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Serialmaster`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businesspartnerCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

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
| purchasewarrantyprofileID | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| purchasewarrantyprofileCode | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| purchasewarrantyprofileName | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| salewarrantyprofileID | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| salewarrantyprofileCode | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| salewarrantyprofileName | (ชื่อเดียวกัน) |  |  | reference=warrantyprofilewarrantyprofile referenceName=warrantyprofile |
| outbounddeliveryID | (ชื่อเดียวกัน) |  |  | reference=outbounddeliveryoutbounddelivery referenceName=outbounddelivery |
| outbounddeliveryCode | (ชื่อเดียวกัน) |  |  | reference=outbounddeliveryoutbounddelivery referenceName=outbounddelivery |
| outbounddeliveryName | (ชื่อเดียวกัน) |  |  | reference=outbounddeliveryoutbounddelivery referenceName=outbounddelivery |
| inbounddeliveryID | (ชื่อเดียวกัน) |  |  | reference=inbounddeliveryinbounddelivery referenceName=inbounddelivery |
| inbounddeliveryCode | (ชื่อเดียวกัน) |  |  | reference=inbounddeliveryinbounddelivery referenceName=inbounddelivery |
| inbounddeliveryName | (ชื่อเดียวกัน) |  |  | reference=inbounddeliveryinbounddelivery referenceName=inbounddelivery |
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| serialprofileID | (ชื่อเดียวกัน) |  | Y | reference=serialprofileserialprofile referenceName=serialprofile |
| serialprofileCode | (ชื่อเดียวกัน) |  | Y | reference=serialprofileserialprofile referenceName=serialprofile |
| serialprofileName | (ชื่อเดียวกัน) |  | Y | reference=serialprofileserialprofile referenceName=serialprofile |

**PartnerItem** — refMasterField=SERIALMASTERID

