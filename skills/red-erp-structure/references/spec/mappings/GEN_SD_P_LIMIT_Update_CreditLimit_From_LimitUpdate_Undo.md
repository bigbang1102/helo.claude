# mapping GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate_Undo

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_SD_P_LIMIT_Update_CreditLimit_From_LimitUpdate_Undo.xml`

- จาก `-` → `Businesspartner`
- description: Update_CreditLimit_From_LimitUpdate

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Businesspartner`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| credituse_so | `$P.getDouble("credituse_so")-$M.getDouble("so_amount")+$M.getDouble("ob_amount")` |  |  |
| credituse_ob | `$P.getDouble("credituse_ob")-$M.getDouble("ob_amount")+$M.getDouble("iv_amount")` |  |  |
| credituse_iv | `$P.getDouble("credituse_iv")-$M.getDouble("iv_amount")+$M.getDouble("rv_amount")` |  |  |

- **ตารางลูก `AddressBookItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AlternativePayerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ContactItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AlternativePayeeItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BankBookItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| businesspartnertypeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| businesspartnertypeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| businesspartnertypeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| salemanID | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| salemanCode | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| salemanName | (ชื่อเดียวกัน) |  |  | reference=salemansaleman referenceName=saleman |
| customergroupID | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupCode | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupName | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| vendorgroupID | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupCode | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupName | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |

**ContactItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |

**AddressBookItem** — refMasterField=BUSINESSPARTNERID


**AlternativePayerItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| alternativepayerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| alternativepayerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| alternativepayerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**AlternativePayeeItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| alternativepayeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| alternativepayeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| alternativepayeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**BankBookItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| booktypeID | (ชื่อเดียวกัน) |  |  | reference=booktypebooktype referenceName=booktype |
| booktypeCode | (ชื่อเดียวกัน) |  |  | reference=booktypebooktype referenceName=booktype |
| booktypeName | (ชื่อเดียวกัน) |  |  | reference=booktypebooktype referenceName=booktype |
