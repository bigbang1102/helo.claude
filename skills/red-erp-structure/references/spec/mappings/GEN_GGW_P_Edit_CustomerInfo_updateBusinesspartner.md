# mapping GEN_GGW_P_Edit_CustomerInfo_updateBusinesspartner

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_P_Edit_CustomerInfo_updateBusinesspartner.xml`

- จาก `-` → `Businesspartner`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Businesspartner`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| name | `$M.{"name"}==null?$P.{"name"}:$M.{"name"}` |  |  |
| usagestatus | `$M.{"usagestatus"}==null?$P.{"usagestatus"}:$M.{"usagestatus"}` |  |  |
| reportname | `$M.{"name"}==null?$P.{"name"}:$M.{"name"}` |  |  |
| business_industry | `$M.{"business_industry"}==null?$P.{"business_industry"}:$M.{"business_industry"}` |  |  |
| business_classification | `$M.{"business_classification"}==null?$P.{"business_classification"}:$M.{"business_classification"}` |  |  |
| taxid | `$M.{"taxid"}==null?$P.{"taxid"}:$M.{"taxid"}` |  |  |
| phone | `$M.{"phone"}==null?$P.{"phone"}:$M.{"phone"}` |  |  |
| mobile | `$M.{"mobile"}==null?$P.{"mobile"}:$M.{"mobile"}` |  |  |
| fax | `$M.{"fax"}==null?$P.{"fax"}:$M.{"fax"}` |  |  |
| email | `$M.{"email"}==null?$P.{"email"}:$M.{"email"}` |  |  |
| address | `$M.{"address"}==null?$P.{"address"}:$M.{"address"}` |  |  |
| zipcode | `$M.{"zipcode"}==null?$P.{"zipcode"}:$M.{"zipcode"}` |  |  |
| city | `$M.{"city"}==null?$P.{"city"}:$M.{"city"}` |  |  |
| country | `$M.{"country"}==null?$P.{"country"}:$M.{"country"}` |  |  |
| branchno | `$M.{"branchno"}==null?$P.{"branchno"}:$M.{"branchno"}` |  |  |
| branchname | `$M.{"branchname"}==null?$P.{"branchname"}:$M.{"branchname"}` |  |  |
| is_vatregistration | `$M.{"is_vatregistration"}==null?$P.{"is_vatregistration"}:$M.{"is_vatregistration"}` |  |  |
| sale_creditterm | `$M.{"sale_creditterm"}==null?$P.{"sale_creditterm"}:$M.{"sale_creditterm"}` |  |  |
| purchase_creditterm | `$M.{"purchase_creditterm"}==null?$P.{"purchase_creditterm"}:$M.{"purchase_creditterm"}` |  |  |
| tax_prefix | `$M.{"tax_prefix"}==null?$P.{"tax_prefix"}:$M.{"tax_prefix"}` |  |  |
| tax_firstname | `$M.{"tax_firstname"}==null?$P.{"tax_firstname"}:$M.{"tax_firstname"}` |  |  |
| tax_lastname | `$M.{"tax_lastname"}==null?$P.{"tax_lastname"}:$M.{"tax_lastname"}` |  |  |
| tax_building | `$M.{"tax_building"}==null?$P.{"tax_building"}:$M.{"tax_building"}` |  |  |
| tax_room_number | `$M.{"tax_room_number"}==null?$P.{"tax_room_number"}:$M.{"tax_room_number"}` |  |  |
| tax_room_floor | `$M.{"tax_room_floor"}==null?$P.{"tax_room_floor"}:$M.{"tax_room_floor"}` |  |  |
| tax_house_village | `$M.{"tax_house_village"}==null?$P.{"tax_house_village"}:$M.{"tax_house_village"}` |  |  |
| tax_house_number | `$M.{"tax_house_number"}==null?$P.{"tax_house_number"}:$M.{"tax_house_number"}` |  |  |
| tax_house_moo | `$M.{"tax_house_moo"}==null?$P.{"tax_house_moo"}:$M.{"tax_house_moo"}` |  |  |
| tax_alley | `$M.{"tax_alley"}==null?$P.{"tax_alley"}:$M.{"tax_alley"}` |  |  |
| tax_alley_intersection | `$M.{"tax_alley_intersection"}==null?$P.{"tax_alley_intersection"}:$M.{"tax_alley_intersection"}` |  |  |
| tax_road | `$M.{"tax_road"}==null?$P.{"tax_road"}:$M.{"tax_road"}` |  |  |
| tax_subdistrict | `$M.{"tax_subdistrict"}==null?$P.{"tax_subdistrict"}:$M.{"tax_subdistrict"}` |  |  |
| tax_district | `$M.{"tax_district"}==null?$P.{"tax_district"}:$M.{"tax_district"}` |  |  |
| tax_city | `$M.{"tax_city"}==null?$P.{"tax_city"}:$M.{"tax_city"}` |  |  |
| tax_zipcode | `$M.{"tax_zipcode"}==null?$P.{"tax_zipcode"}:$M.{"tax_zipcode"}` |  |  |
| countryCode | `$M.{"countryCode"}==null?$P.{"countryCode"}:$M.{"countryCode"}` |  |  |
| tax_district_Code | `$M.{"tax_district_Code"}==null?$P.{"tax_district_Code"}:$M.{"tax_district_Code"}` |  |  |
| businesspartnertypeCode | `$M.{"businesspartnertypeCode"}==null?$P.{"businesspartnertypeCode"}:$M.{"businesspartnertypeCode"}` |  |  |
| tax_subdistrict_Code | `$M.{"tax_subdistrict_Code"}==null?$P.{"tax_subdistrict_Code"}:$M.{"tax_subdistrict_Code"}` |  |  |
| cityCode | `$M.{"cityCode"}==null?$P.{"cityCode"}:$M.{"cityCode"}` |  |  |
| tax_city_Code | `$M.{"tax_city_Code"}==null?$P.{"tax_city_Code"}:$M.{"tax_city_Code"}` |  |  |
| customergroupCode | `$M.{"customergroupCode"}==null?$P.{"customergroupCode"}:$M.{"customergroupCode"}` |  |  |
| customertypeCode | `$M.{"customertypeCode"}==null?$P.{"customertypeCode"}:$M.{"customertypeCode"}` |  |  |
| vendortypeCode | `$M.{"vendortypeCode"}==null?$P.{"vendortypeCode"}:$M.{"vendortypeCode"}` |  |  |
| vendorgroupCode | `$M.{"vendorgroupCode"}==null?$P.{"vendorgroupCode"}:$M.{"vendorgroupCode"}` |  |  |

- **ตารางลูก `ReceiveItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CustomerContactItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ShiptoItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PayeeItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BusinessplaceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PayerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `VendorContactItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BankItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** ← แถวต้นทาง = `(Models)$M.{"AttachItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| attachfile | `$ITEM.{"attachfile"}==null?$DESTITEM.{"attachfile"}:$ITEM.{"attachfile"}` |  |  |
| description | `$ITEM.{"description"}==null?$DESTITEM.{"description"}:$ITEM.{"description"}` |  |  |
| attachfiletypeCode | `$ITEM.{"attachfiletypeCode"}==null?$DESTITEM.{"attachfiletypeCode"}:$ITEM.{"attachfiletypeCode"}` |  |  |

- **ตารางลูก `BilltoItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ShippingpointItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| taxid | (ชื่อเดียวกัน) |  | Y |  |
| address | (ชื่อเดียวกัน) |  | Y |  |
| branchno | (ชื่อเดียวกัน) |  | Y |  |
| tax_prefix | (ชื่อเดียวกัน) |  | Y |  |
| tax_firstname | (ชื่อเดียวกัน) |  | Y |  |
| tax_lastname | (ชื่อเดียวกัน) |  | Y |  |
| createby_salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| createby_salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| createby_salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| tax_district_ID | (ชื่อเดียวกัน) |  | Y | reference=districtdistrict referenceName=district |
| tax_district_Code | (ชื่อเดียวกัน) |  | Y | reference=districtdistrict referenceName=district |
| tax_district_Name | (ชื่อเดียวกัน) |  | Y | reference=districtdistrict referenceName=district |
| customer_tolerancegroupID | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| customer_tolerancegroupCode | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| customer_tolerancegroupName | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| vendor_tolerancegroupID | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| vendor_tolerancegroupCode | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| vendor_tolerancegroupName | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| businesspartnertypeID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| businesspartnertypeCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| businesspartnertypeName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| tax_subdistrict_ID | (ชื่อเดียวกัน) |  | Y | reference=subdistrictsubdistrict referenceName=subdistrict |
| tax_subdistrict_Code | (ชื่อเดียวกัน) |  | Y | reference=subdistrictsubdistrict referenceName=subdistrict |
| tax_subdistrict_Name | (ชื่อเดียวกัน) |  | Y | reference=subdistrictsubdistrict referenceName=subdistrict |
| cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| tax_city_ID | (ชื่อเดียวกัน) |  | Y | reference=provinceprovince referenceName=province |
| tax_city_Code | (ชื่อเดียวกัน) |  | Y | reference=provinceprovince referenceName=province |
| tax_city_Name | (ชื่อเดียวกัน) |  | Y | reference=provinceprovince referenceName=province |
| customergroupID | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupCode | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupName | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customertypeID | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| customertypeCode | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| customertypeName | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| vendortypeID | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| vendortypeCode | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| vendortypeName | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| maincustomerkeyID | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |
| maincustomerkeyCode | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |
| maincustomerkeyName | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |
| vendorgroupID | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupCode | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupName | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |

**CustomerContactItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |

**VendorContactItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |

**BusinessplaceItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| vatbranch_code | (ชื่อเดียวกัน) |  | Y |  |
| vatbranch_name | (ชื่อเดียวกัน) |  | Y |  |
| cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |

**ShiptoItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| shiptoID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| shiptoCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| shiptoName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**ShippingpointItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| customershippingID | (ชื่อเดียวกัน) |  |  | reference=customershippingcustomershipping referenceName=customershipping |
| customershippingCode | (ชื่อเดียวกัน) |  |  | reference=customershippingcustomershipping referenceName=customershipping |
| customershippingName | (ชื่อเดียวกัน) |  |  | reference=customershippingcustomershipping referenceName=customershipping |
| cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |

**BilltoItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| billtoID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| billtoCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| billtoName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**PayerItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| payerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**PayeeItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| payeeID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**BankItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| bookno | (ชื่อเดียวกัน) |  | Y |  |
| bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |

**ReceiveItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |

**PaymentItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |

**AttachItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
