# mapping GEN_SD_INITIAL_MEMBER

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_SD_INITIAL_MEMBER.xml`

- จาก `-` → `Member`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Member`

- **ตารางลูก `UsedCouponItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PointEarnItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AvailableCouponItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `MembertypeHistoryItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ExpiredCouponItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| membertypeID | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| membertypeCode | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| membertypeName | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| businessentityID | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityCode | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| businessentityName | (ชื่อเดียวกัน) |  |  | reference=businessentitybusinessentity referenceName=businessentity |
| countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| occupationID | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| occupationCode | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| occupationName | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| customergroupID | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupCode | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupName | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| maincustomerkeyID | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |
| maincustomerkeyCode | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |
| maincustomerkeyName | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |
| customerID | (ชื่อเดียวกัน) |  |  | reference=taxinvoiceinfotaxinvoiceinfo referenceName=taxinvoiceinfo |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=taxinvoiceinfotaxinvoiceinfo referenceName=taxinvoiceinfo |
| customerName | (ชื่อเดียวกัน) |  |  | reference=taxinvoiceinfotaxinvoiceinfo referenceName=taxinvoiceinfo |

**AvailableCouponItem** — refMasterField=MEMBERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| couponID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| couponCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| couponName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**UsedCouponItem** — refMasterField=MEMBERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| couponID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| couponCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| couponName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**ExpiredCouponItem** — refMasterField=MEMBERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| couponID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| couponCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| couponName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**PointEarnItem** — refMasterField=MEMBERID


**MembertypeHistoryItem** — refMasterField=MEMBERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| membertypeID | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| membertypeCode | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
| membertypeName | (ชื่อเดียวกัน) |  |  | reference=membertypemembertype referenceName=membertype |
