# mapping GEN_CR_INITIAL_OUTLET

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_OUTLET.xml`

- จาก `-` → `Outlet`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Outlet`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `PaymentmethodItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReceivemethodItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SalegroupItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DivisionItem`** (คัดลอกทั้งตาราง)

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
| saleorganizationID | (ชื่อเดียวกัน) |  | Y | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorganizationCode | (ชื่อเดียวกัน) |  | Y | reference=saleorganizationsaleorganization referenceName=saleorganization |
| saleorganizationName | (ชื่อเดียวกัน) |  | Y | reference=saleorganizationsaleorganization referenceName=saleorganization |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| distributionchannelID | (ชื่อเดียวกัน) |  | Y | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| distributionchannelCode | (ชื่อเดียวกัน) |  | Y | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| distributionchannelName | (ชื่อเดียวกัน) |  | Y | reference=distributionchanneldistributionchannel referenceName=distributionchannel |
| saleorghierarchyID | (ชื่อเดียวกัน) |  | Y | reference=saleorghierarchysaleorghierarchy referenceName=saleorghierarchy |
| saleorghierarchyCode | (ชื่อเดียวกัน) |  | Y | reference=saleorghierarchysaleorghierarchy referenceName=saleorghierarchy |
| saleorghierarchyName | (ชื่อเดียวกัน) |  | Y | reference=saleorghierarchysaleorghierarchy referenceName=saleorghierarchy |
| businessplaceID | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| businessplaceCode | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| businessplaceName | (ชื่อเดียวกัน) |  | Y | reference=businessplacebusinessplace referenceName=businessplace |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |

**SalegroupItem** — refMasterField=OUTLETID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| salegroupID | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupCode | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |
| salegroupName | (ชื่อเดียวกัน) |  |  | reference=salegroupsalegroup referenceName=salegroup |

**DivisionItem** — refMasterField=OUTLETID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| divisionID | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |
| divisionCode | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |
| divisionName | (ชื่อเดียวกัน) |  |  | reference=divisiondivision referenceName=division |

**ReceivemethodItem** — refMasterField=OUTLETID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |

**PaymentmethodItem** — refMasterField=OUTLETID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
