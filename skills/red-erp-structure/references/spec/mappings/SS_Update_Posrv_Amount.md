# mapping SS_Update_Posrv_Amount

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SS_Update_Posrv_Amount.xml`

- จาก `-` → `Posrv`
- description: SS_Update_Posrv_Amount

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Posrv`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| amount | `GETSUMVALUE($M.{"InvoiceItem"} , "amount" )` |  |  |
| cashdiscount | `GETSUMVALUE($M.{"InvoiceItem"} , "cashdiscount_amount" )` |  |  |
| payamount | `GETSUMVALUE($M.{"InvoiceItem"} , "payamount" )` |  |  |
| debitamount | `GETSUMVALUE($M.{"InvoiceItem"} , "debitamount" )` |  |  |
| discountamount | `GETSUMVALUE($M.{"InvoiceItem"} , "discount_value" )` |  |  |
| tolerantamount | `GETSUMVALUE($M.{"InvoiceItem"} , "tolerantamount" )` |  |  |
| medium_amount | `GETSUMVALUE($M.{"PaymentItem"} , "amount" )` |  |  |

- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InvoiceItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| outletID | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletCode | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| outletName | (ชื่อเดียวกัน) |  |  | reference=outletoutlet referenceName=outlet |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| receivebyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| receivebyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| receivebyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**InvoiceItem** — refMasterField=POSRVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| membernoID | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| membernoCode | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| membernoName | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| posdiscounttypeID | (ชื่อเดียวกัน) |  |  | reference=posdiscounttypeposdiscounttype referenceName=posdiscounttype |
| posdiscounttypeCode | (ชื่อเดียวกัน) |  |  | reference=posdiscounttypeposdiscounttype referenceName=posdiscounttype |
| posdiscounttypeName | (ชื่อเดียวกัน) |  |  | reference=posdiscounttypeposdiscounttype referenceName=posdiscounttype |

**PaymentItem** — refMasterField=POSRVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| creditcardbankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| creditcardbankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| creditcardbankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
