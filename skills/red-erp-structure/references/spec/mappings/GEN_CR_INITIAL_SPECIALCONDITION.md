# mapping GEN_CR_INITIAL_SPECIALCONDITION

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_CR_INITIAL_SPECIALCONDITION.xml`

- จาก `-` → `Specialcondition`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Specialcondition`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| businessentityCode | `$M.{"init_type"}.equals("Y")?$M.{"businessentityCode"}:$VG.getProperty("MAIN_BUSINESS_ENTITY")` |  |  |

- **ตารางลูก `PaymentcardItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MembertypeItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `RebateItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MemberItem`** (คัดลอกทั้งตาราง)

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

**MembertypeItem** — refMasterField=SPECIALCONDITIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| membertypeID | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| membertypeCode | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| membertypeName | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |

**MemberItem** — refMasterField=SPECIALCONDITIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| memberID | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberCode | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |
| memberName | (ชื่อเดียวกัน) |  |  | reference=membermember referenceName=member |

**PaymentcardItem** — refMasterField=SPECIALCONDITIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| paymentcardID | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| paymentcardCode | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| paymentcardName | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |

**RebateItem** — refMasterField=SPECIALCONDITIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| rebate_membertypeID | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| rebate_membertypeCode | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| rebate_membertypeName | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| rebate_paymentcardID | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| rebate_paymentcardCode | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| rebate_paymentcardName | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
