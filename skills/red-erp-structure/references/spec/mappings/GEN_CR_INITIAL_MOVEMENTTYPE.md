# mapping GEN_CR_INITIAL_MOVEMENTTYPE

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_MOVEMENTTYPE.xml`

- จาก `-` → `Movementtype`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Movementtype`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `PaymentmethodItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PurchasegroupItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReceivemethodItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `EmployeeItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ItemcategoryItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialtypeItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `TxtypeItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MaterialcategoryItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `SettleRuleItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `DocumentcategoryItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |

**MaterialtypeItem** — refMasterField=MOVEMENTTYPEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialtypeID | (ชื่อเดียวกัน) |  | Y | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeCode | (ชื่อเดียวกัน) |  | Y | reference=materialtypematerialtype referenceName=materialtype |
| materialtypeName | (ชื่อเดียวกัน) |  | Y | reference=materialtypematerialtype referenceName=materialtype |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**PurchasegroupItem** — refMasterField=MOVEMENTTYPEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| purchasegroupID | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasegroupCode | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |
| purchasegroupName | (ชื่อเดียวกัน) |  |  | reference=purchasegrouppurchasegroup referenceName=purchasegroup |

**TxtypeItem** — refMasterField=MOVEMENTTYPEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| pricingprocedureID | (ชื่อเดียวกัน) |  |  | reference=pricingprocedurepricingprocedure referenceName=pricingprocedure |
| pricingprocedureCode | (ชื่อเดียวกัน) |  |  | reference=pricingprocedurepricingprocedure referenceName=pricingprocedure |
| pricingprocedureName | (ชื่อเดียวกัน) |  |  | reference=pricingprocedurepricingprocedure referenceName=pricingprocedure |
| agreementprocedureID | (ชื่อเดียวกัน) |  |  | reference=agreementprocedureagreementprocedure referenceName=agreementprocedure |
| agreementprocedureCode | (ชื่อเดียวกัน) |  |  | reference=agreementprocedureagreementprocedure referenceName=agreementprocedure |
| agreementprocedureName | (ชื่อเดียวกัน) |  |  | reference=agreementprocedureagreementprocedure referenceName=agreementprocedure |

**DocumentcategoryItem** — refMasterField=MOVEMENTTYPEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| documentcategoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| documentcategoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| documentcategoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**SettleRuleItem** — refMasterField=MOVEMENTTYPEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| movementtype_settleID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtype_settleCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtype_settleName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |

**MaterialcategoryItem** — refMasterField=MOVEMENTTYPEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialcategoryID | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| materialcategoryCode | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| materialcategoryName | (ชื่อเดียวกัน) |  |  | reference=materialcategorymaterialcategory referenceName=materialcategory |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**ItemcategoryItem** — refMasterField=MOVEMENTTYPEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |

**EmployeeItem** — refMasterField=MOVEMENTTYPEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| movementtypeemployeeID | (ชื่อเดียวกัน) |  |  | reference=movementtypeemployeemovementtypeemployee referenceName=movementtypeemployee |
| movementtypeemployeeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypeemployeemovementtypeemployee referenceName=movementtypeemployee |
| movementtypeemployeeName | (ชื่อเดียวกัน) |  |  | reference=movementtypeemployeemovementtypeemployee referenceName=movementtypeemployee |

**PaymentmethodItem** — refMasterField=MOVEMENTTYPEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |

**ReceivemethodItem** — refMasterField=MOVEMENTTYPEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
