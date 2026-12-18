# mapping GEN_POS_INITIAL_POSDAYEND

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_POS_INITIAL_POSDAYEND.xml`

- จาก `-` → `Posdayend`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Posdayend`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `RevenueItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `TransferoutItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ExpenseItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `OtherpaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CreditcardItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ReturnPaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `TransferinItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `OtherItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CashItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| outletID | (ชื่อเดียวกัน) |  | Y | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  | Y | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  | Y | reference=outletoutlet referenceName=outlet |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| document_categoryID | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| departmentID | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| departmentCode | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |
| departmentName | (ชื่อเดียวกัน) |  | Y | reference=departmentdepartment referenceName=department |

**PaymentItem** — refMasterField=POSDAYENDID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |

**ReturnPaymentItem** — refMasterField=POSDAYENDID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |

**CashItem** — refMasterField=POSDAYENDID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| accountnumberID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| accountnumberCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| accountnumberName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |

**CreditcardItem** — refMasterField=POSDAYENDID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| creditcard_account_receivemethodID | (ชื่อเดียวกัน) |  | Y | reference=receivemethodreceivemethod referenceName=receivemethod |
| creditcard_account_receivemethodCode | (ชื่อเดียวกัน) |  | Y | reference=receivemethodreceivemethod referenceName=receivemethod |
| creditcard_account_receivemethodName | (ชื่อเดียวกัน) |  | Y | reference=receivemethodreceivemethod referenceName=receivemethod |
| accountnumberID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| accountnumberCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| accountnumberName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |

**OtherItem** — refMasterField=POSDAYENDID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| accountnumberID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| accountnumberCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| accountnumberName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |

**RevenueItem** — refMasterField=POSDAYENDID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**ExpenseItem** — refMasterField=POSDAYENDID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| itemcategoryID | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryCode | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| itemcategoryName | (ชื่อเดียวกัน) |  |  | reference=itemcategoryitemcategory referenceName=itemcategory |
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**OtherpaymentItem** — refMasterField=POSDAYENDID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| accountnumberID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| accountnumberCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| accountnumberName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |

**TransferinItem** — refMasterField=POSDAYENDID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| transfer_accountnumberID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| transfer_accountnumberCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| transfer_accountnumberName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| transfer_receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| transfer_receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| transfer_receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |

**TransferoutItem** — refMasterField=POSDAYENDID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| transfer_accountnumberID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| transfer_accountnumberCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| transfer_accountnumberName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| transfer_paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| transfer_paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| transfer_paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |

**AttachItem** — refMasterField=POSDAYENDID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
