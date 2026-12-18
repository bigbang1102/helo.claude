# mapping GEN_GGW_KYCCorporaTion_001_Register

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_KYCCorporaTion_001_Register.xml`

- จาก `-` → `Ggwkyccorporation`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Ggwkyccorporation`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| remark | `$P.getString("remark")+" "+red.plugin.core.KYCCorporation.API_RegisterCorporation($M)` |  |  |
| username | `red.plugin.core.KYCCorporation.Update_After_RegisterCorporation($M,"username")` |  |  |
| password | `red.plugin.core.KYCCorporation.Update_After_RegisterCorporation($M,"password")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AddressNormalItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AddressJuristicItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| spouse_occupationID | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| spouse_occupationCode | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| spouse_occupationName | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| emer_addr_districtID | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| emer_addr_districtCode | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| emer_addr_districtName | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| work_positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| work_positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| work_positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| kyc_spouse_work_positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| kyc_spouse_work_positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| kyc_spouse_work_positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| kyc_juristic_contact_positionID | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| kyc_juristic_contact_positionCode | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| kyc_juristic_contact_positionName | (ชื่อเดียวกัน) |  |  | reference=positionposition referenceName=position |
| emer_addr_provinceID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| emer_addr_provinceCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| emer_addr_provinceName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| customergroupID | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupCode | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupName | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| vendortypeID | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| vendortypeCode | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| vendortypeName | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| vendorgroupID | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupCode | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupName | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| work_departmentID | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| work_departmentCode | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| work_departmentName | (ชื่อเดียวกัน) |  |  | reference=departmentdepartment referenceName=department |
| persons_howto_pay_banknameID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| persons_howto_pay_banknameCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| persons_howto_pay_banknameName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| paymentmethodID | (ชื่อเดียวกัน) |  | Y | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  | Y | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  | Y | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| work_businesstypeID | (ชื่อเดียวกัน) |  |  | reference=businesstypebusinesstype referenceName=businesstype |
| work_businesstypeCode | (ชื่อเดียวกัน) |  |  | reference=businesstypebusinesstype referenceName=businesstype |
| work_businesstypeName | (ชื่อเดียวกัน) |  |  | reference=businesstypebusinesstype referenceName=businesstype |
| kyc_spouse_work_businesstypeID | (ชื่อเดียวกัน) |  |  | reference=businesstypebusinesstype referenceName=businesstype |
| kyc_spouse_work_businesstypeCode | (ชื่อเดียวกัน) |  |  | reference=businesstypebusinesstype referenceName=businesstype |
| kyc_spouse_work_businesstypeName | (ชื่อเดียวกัน) |  |  | reference=businesstypebusinesstype referenceName=businesstype |
| juristic_business_typeID | (ชื่อเดียวกัน) |  |  | reference=businesstypebusinesstype referenceName=businesstype |
| juristic_business_typeCode | (ชื่อเดียวกัน) |  |  | reference=businesstypebusinesstype referenceName=businesstype |
| juristic_business_typeName | (ชื่อเดียวกัน) |  |  | reference=businesstypebusinesstype referenceName=businesstype |
| branchID | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  | Y | reference=branchbranch referenceName=branch |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| emer_addr_s_districtID | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| emer_addr_s_districtCode | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| emer_addr_s_districtName | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| customertypeID | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| customertypeCode | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| customertypeName | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |

**AddressNormalItem** — refMasterField=GGWKYCCORPORATIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| addr_s_districtID | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| addr_s_districtCode | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| addr_s_districtName | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| addr_districtID | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| addr_districtCode | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| addr_districtName | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| addr_provinceID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| addr_provinceCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| addr_provinceName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |

**AddressJuristicItem** — refMasterField=GGWKYCCORPORATIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| address_type | (ชื่อเดียวกัน) |  | Y |  |
| juristic_addr_s_districtID | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| juristic_addr_s_districtCode | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| juristic_addr_s_districtName | (ชื่อเดียวกัน) |  |  | reference=subdistrictsubdistrict referenceName=subdistrict |
| juristic_addr_districtID | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| juristic_addr_districtCode | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| juristic_addr_districtName | (ชื่อเดียวกัน) |  |  | reference=districtdistrict referenceName=district |
| juristic_addr_provinceID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| juristic_addr_provinceCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| juristic_addr_provinceName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |

**AttachItem** — refMasterField=GGWKYCCORPORATIONID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
