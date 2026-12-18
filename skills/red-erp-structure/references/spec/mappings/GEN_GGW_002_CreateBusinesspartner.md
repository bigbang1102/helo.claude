# mapping GEN_GGW_002_CreateBusinesspartner

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_002_CreateBusinesspartner.xml`

- จาก `-` → `Businesspartner`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Businesspartner`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| code | `$M.{"prospectCode"}==null?"":$M.{"prospectCode"}` |  |  |
| name | `$M.{"prospect_name"}==null?"":$M.{"prospect_name"}` |  |  |
| usagestatus | `"release"` |  |  |
| reportname | `$M.{"prospect_name"}==null?"":$M.{"prospect_name"}` |  |  |
| taxid | `$M.{"prospect_taxid"}==null?"":$M.{"prospect_taxid"}` |  |  |
| mobile | `$M.{"prospect_tel"}==null?"":$M.{"prospect_tel"}` |  |  |
| fax | `$M.{"prospect_fax"}==null?"":$M.{"prospect_fax"}` |  |  |
| email | `$M.{"prospect_email"}==null?"":$M.{"prospect_email"}` |  |  |
| address | `$M.{"prospect_address"}==null?"":$M.{"prospect_address"}` |  |  |
| zipcode | `$M.{"prospect_zipcode"}==null?"":$M.{"prospect_zipcode"}` |  |  |
| city | `$M.{"prospect_city"}==null?"":$M.{"prospect_city"}` |  |  |
| country | `$M.{"prospect_country"}==null?"":$M.{"prospect_country"}` |  |  |
| branchno | `$M.{"branchno"}==null?"":$M.{"branchno"}` |  |  |
| branchname | `$M.{"branchname"}==null?"":$M.{"branchname"}` |  |  |
| iscustomer | `$M.{"iscustomer"}==null?"":$M.{"iscustomer"}` |  |  |
| isvendor | `$M.{"isvendor"}==null?"":$M.{"isvendor"}` |  |  |
| is_vatregistration | `$M.{"is_vatregistration"}==null?"":$M.{"is_vatregistration"}` |  |  |
| facebook | `$M.{"facebook"}==null?"":$M.{"facebook"}` |  |  |
| lineid | `$M.{"lineid"}==null?"":$M.{"lineid"}` |  |  |
| twitter | `$M.{"twitter"}==null?"":$M.{"twitter"}` |  |  |
| instagram | `$M.{"instagram"}==null?"":$M.{"instagram"}` |  |  |
| social1 | `$M.{"social1"}==null?"":$M.{"social1"}` |  |  |
| sale_termofpayment | `$M.{"sale_termofpayment"}==null?"":$M.{"sale_termofpayment"}` |  |  |
| sale_creditterm | `$M.{"sale_creditterm"}==null?"":$M.{"sale_creditterm"}` |  |  |
| begindate | `$M.{"begindate"}==null?"":$M.{"begindate"}` |  |  |
| purchase_termofpayment | `$M.{"purchase_termofpayment"}==null?"":$M.{"purchase_termofpayment"}` |  |  |
| purchase_creditterm | `$M.{"purchase_creditterm"}==null?"":$M.{"purchase_creditterm"}` |  |  |
| witholdingtax_condition | `$M.{"witholdingtax_condition"}==null?"":$M.{"witholdingtax_condition"}` |  |  |
| createby_salepersonCode | `$M.{"createby_salepersonCode"}==null?"":$M.{"createby_salepersonCode"}` |  |  |
| salepersonCode | `$M.{"salepersonCode"}==null?"":$M.{"salepersonCode"}` |  |  |
| vendor_tolerancegroupCode | `$M.{"vendor_tolerancegroupCode"}==null?"":$M.{"vendor_tolerancegroupCode"}` |  |  |
| businesspartnertypeCode | `$M.{"businesspartnertypeCode"}==null?"":$M.{"businesspartnertypeCode"}` |  |  |
| customergroupCode | `$M.{"customergroupCode"}==null?"":$M.{"customergroupCode"}` |  |  |
| customertypeCode | `$M.{"customertypeCode"}==null?"":$M.{"customertypeCode"}` |  |  |
| vendortypeCode | `$M.{"vendortypeCode"}==null?"":$M.{"vendortypeCode"}` |  |  |
| vendorgroupCode | `$M.{"vendorgroupCode"}==null?"":$M.{"vendorgroupCode"}` |  |  |

- **ตารางลูก `ReceiveItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CustomerContactItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| contactname | `$M.{"contact_addressbook_name"}==null?"":$M.{"contact_addressbook_name"}` |  |  |
| position | `$M.{"contact_position"}==null?"":$M.{"contact_position"}` |  |  |
| mobile | `$M.{"contact_addressbook_tel"}==null?"":$M.{"contact_addressbook_tel"}` |  |  |
| address | `$M.{"contact_addressbook_address"}==null?"":$M.{"contact_addressbook_address"}` |  |  |

- **ตารางลูก `ShiptoItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PayeeItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BusinessplaceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PayerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `VendorContactItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BankItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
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
| createby_salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| createby_salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| createby_salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| customer_tolerancegroupID | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| customer_tolerancegroupCode | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| customer_tolerancegroupName | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| vendor_tolerancegroupID | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| vendor_tolerancegroupCode | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| vendor_tolerancegroupName | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| businesspartnertypeID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| businesspartnertypeCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| businesspartnertypeName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| customergroupID | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupCode | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupName | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customertypeID | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| customertypeCode | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| customertypeName | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| vendortypeID | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| vendortypeCode | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| vendortypeName | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| vendorgroupID | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupCode | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupName | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |

**CustomerContactItem** — refMasterField=BUSINESSPARTNERID


**VendorContactItem** — refMasterField=BUSINESSPARTNERID


**BusinessplaceItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| vatbranch_code | (ชื่อเดียวกัน) |  | Y |  |
| vatbranch_name | (ชื่อเดียวกัน) |  | Y |  |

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
