# mapping FI_Initial_Salecontract_By_Businesspartner

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/FI_Initial_Salecontract_By_Businesspartner.xml`

- จาก `-` → `Salecontract`
- data-from-expression: `$F.{"ReservationFacade",$M.{"flow_parentrefdocno"}}`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Salecontract`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| tenant_name | `$MITEM.getProperty("tenant_name")` |  |  |
| tenant_surname | `$MITEM.getProperty("tenant_surname")` |  |  |
| tenant_idcardno | `$MITEM.getProperty("tenant_idcardno")` |  |  |
| tenant_passportno | `$MITEM.getProperty("tenant_passportno")` |  |  |
| tenant_address | `$MITEM.getProperty("tenant_address")` |  |  |
| tenant_road | `$MITEM.getProperty("tenant_road")` |  |  |
| tenant_subdistrict | `$MITEM.getProperty("tenant_subdistrict")` |  |  |
| tenant_district | `$MITEM.getProperty("tenant_district")` |  |  |
| tenant_city | `$MITEM.getProperty("tenant_city")` |  |  |
| tenant_zipcode | `$MITEM.getProperty("tenant_zipcode")` |  |  |
| tenant_country | `$MITEM.getProperty("tenant_country")` |  |  |
| tenant_tel | `$MITEM.getProperty("tenant_tel")` |  |  |
| tenant_mobile | `$MITEM.getProperty("tenant_mobile")` |  |  |
| tenant_fax | `$MITEM.getProperty("tenant_fax")` |  |  |
| tenant_email | `$MITEM.getProperty("tenant_email")` |  |  |
| tenant_companyname | `$MITEM.getProperty("tenant_company_name")` |  |  |
| tenant_companytaxno | `$MITEM.getProperty("tenant_company_taxno")` |  |  |
| tenant_company_address | `$MITEM.getProperty("tenant_company_address")` |  |  |
| tenant_company_road | `$MITEM.getProperty("tenant_company_road")` |  |  |
| tenant_company_subdistrict | `$MITEM.getProperty("tenant_company_subdistrict")` |  |  |
| tenant_company_district | `$MITEM.getProperty("tenant_company_district")` |  |  |
| tenant_company_city | `$MITEM.getProperty("tenant_company_city")` |  |  |
| tenant_company_zipcode | `$MITEM.getProperty("tenant_company_zipcode")` |  |  |
| tenant_company_country | `$MITEM.getProperty("tenant_company_country")` |  |  |
| tenant_company_tel | `$MITEM.getProperty("tenant_company_tel")` |  |  |
| tenant_company_mobile | `$MITEM.getProperty("tenant_company_mobile")` |  |  |
| tenant_company_fax | `$MITEM.getProperty("tenant_company_fax")` |  |  |
| tenant_company_email | `$MITEM.getProperty("tenant_company_email")` |  |  |
| tenant_company_contact_person | `$MITEM.getProperty("tenant_company_contact_person")` |  |  |
| tenant_company_contact_position | `$MITEM.getProperty("tenant_company_contact_position")` |  |  |
| tenant_company_contact_devision | `$MITEM.getProperty("tenant_company_contact_devision")` |  |  |
| tenant_company_contact_tel | `$MITEM.getProperty("tenant_company_contact_tel")` |  |  |
| tenant_company_contact_mobile | `$MITEM.getProperty("tenant_company_contact_mobile")` |  |  |
| tenant_company_contact_fax | `$MITEM.getProperty("tenant_company_contact_fax")` |  |  |
| tenant_company_contact_email | `$MITEM.getProperty("tenant_company_contact_email")` |  |  |
| reservation_address | `$MITEM.getProperty("contact_address")` |  |  |
| reservation_road | `$MITEM.getProperty("contact_road")` |  |  |
| reservation_subdistrict | `$MITEM.getProperty("contact_subdistrict")` |  |  |
| reservation_district | `$MITEM.getProperty("contact_district")` |  |  |
| reservation_city | `$MITEM.getProperty("contact_city")` |  |  |
| reservation_zipcode | `$MITEM.getProperty("contact_zipcode")` |  |  |
| reservation_country | `$MITEM.getProperty("contact_country")` |  |  |
| reservation_tel | `$MITEM.getProperty("contact_tel")` |  |  |
| reservation_mobile | `$MITEM.getProperty("contact_email")` |  |  |
| reservation_fax | `$MITEM.getProperty("contact_fax")` |  |  |
| reservation_email | `$MITEM.getProperty("contact_email")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesssectionID | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
| businesssectionCode | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
| businesssectionName | (ชื่อเดียวกัน) |  |  | reference=businesssectionbusinesssection referenceName=businesssection |
| tenant_businesstypeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| tenant_businesstypeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| tenant_businesstypeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| tenantID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenantCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenantName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenanterID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenanterCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenanterName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**SalecontractRoomItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |

**SalecontractContractItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| unitofmeasureID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| pricingmethodID | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |
| pricingmethodCode | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |
| pricingmethodName | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |

**SalecontractRentItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| unitofmeasureID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| pricingmethodID | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |
| pricingmethodCode | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |
| pricingmethodName | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |

**SalecontractServiceItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| unitofmeasureID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| pricingmethodID | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |
| pricingmethodCode | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |
| pricingmethodName | (ชื่อเดียวกัน) |  |  | reference=pricingmethodpricingmethod referenceName=pricingmethod |

**SalecontractUtilityItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| unitofmeasureID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| unitofmeasureName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**SalecontractLedgerItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**SalecontractActivityItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| activitytypeID | (ชื่อเดียวกัน) |  |  | reference=activitytypeactivitytype referenceName=activitytype |
| activitytypeCode | (ชื่อเดียวกัน) |  |  | reference=activitytypeactivitytype referenceName=activitytype |
| activitytypeName | (ชื่อเดียวกัน) |  |  | reference=activitytypeactivitytype referenceName=activitytype |

**SalecontractOtherItem** — refMasterField=SALECONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**SalecontractDocItem** — refMasterField=SALECONTRACTID

