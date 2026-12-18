# CR — ข้อมูลหลักกลาง (Common master) + ระบบ Admin / สิทธิ์ / เมนู

ข้อมูลหลักที่ทุกโมดูลใช้ร่วมกัน (คู่ค้า, สินค้า, โครงสร้างองค์กร, ปีบัญชี, ค่าระบบ, ที่อยู่) และกลไกระบบ (ผู้ใช้, role, เมนู, เลขที่เอกสาร, การพิมพ์, upload/migrate, API) — ในเมนูเดิมใช้ prefix `CR-` (common), `CM-` (config metadata), `C-` (rule)

ที่มา: `data/document-types.md`, `data/menu-master-transaction.md`, `data/screens-and-menu-pages.md`, ตาราง `wf*`/`usermenu`/`userrole` ใน red2 (UAT, 2026-12-18) — rows = จำนวนแถวโดยประมาณใน UAT, "-" = ไม่มีตารางชื่อมาตรฐานใน DB

> ไฟล์นี้เขียนโดย agent หลักหลัง sub-agent ชนโควตา จึงสรุปจากแคตตาล็อก + เมนู + ตาราง DB เป็นหลัก ยังไม่ได้ไล่ field ใน XML ทีละตัว — ส่วนที่ตีความจากชื่อติด "(อนุมาน)"

---

## Master data

### คู่ค้า (Business partner)

| เอกสาร | ชื่อไทย (เมนู) | ตาราง DB | rows | ใช้ทำอะไร |
|---|---|---|---|---|
| Businesspartner | ลูกค้า/ผู้ขาย (Business Partner) | `businesspartnerbusinesspartner` | 30 | คู่ค้ารายเดียวใช้ทั้งเป็นลูกค้าและผู้ขาย; item: customercontact, vendorcontact, businessplace, shipto, shippingpoint, billto, payer, payee, bank, receive, payment, attach (= บทบาท/ที่อยู่ส่งของ/วางบิล/ผู้จ่าย/ผู้รับเงิน/บัญชีธนาคาร/เงื่อนไขรับ-จ่าย) |
| Businesspartnertype | ประเภทบริษัท | `businesspartnertypebusinesspartnertype` | 34 | ประเภทคู่ค้า |
| Businesspartnerview | กำหนดมุมมองคู่ค้า | `businesspartnerviewbusinesspartnerview` | 4 | กำหนดว่าคู่ค้าประเภทไหนเห็น/ต้องกรอกแท็บไหน (อนุมาน) |
| Createbusinesspartner | ใบสร้างข้อมูลคู่ค้า (CBP) | `createbusinesspartnercreatebusinesspartner` | — | เอกสาร transaction สำหรับขอเปิดคู่ค้าใหม่ผ่าน workflow |
| Customergroup / Customertype / Vendorgroup / Vendortype | กลุ่ม/ประเภทลูกค้า/ผู้ขาย | — | — | อธิบายใน SD-sales.md / PC-purchasing.md |
| Customershipping | สถานที่ส่งของ(ลูกค้า) | `customershippingcustomershipping` | 4 | ที่อยู่ส่งของของลูกค้า |
| Contactaddressbook / Contactaddressbooktype | ผู้ติดต่อ / ประเภทผู้ติดต่อ | `contactaddressbook…` | 1 / 1 | สมุดผู้ติดต่อ |
| Businesstype / Occupation / Titletype | ลักษณะธุรกิจ / อาชีพ / คำนำหน้าชื่อ | `businesstypebusinesstype`, `occupationoccupation`, `titletypetitletype` | 6 / 18 / 7 | lookup ประกอบข้อมูลลูกค้า |
| Businessentity / Entitygroup | นิติบุคคล / Entity Group | `businessentitybusinessentity`, `entitygroupentitygroup` | 2 / 2 | นิติบุคคล/กลุ่มนิติบุคคล (อนุมาน: ใช้กับหลายบริษัท) |

### สินค้า (Material)

| เอกสาร | ชื่อไทย | ตาราง DB | rows | ใช้ทำอะไร |
|---|---|---|---|---|
| Material | สินค้า | `materialmaterial` | 1,460 | สินค้า/บริการ; item: characteristic, attach, unitofmeasure, unitconvert, assemble (ประกอบ), sobom (BOM ขาย), customertype, membertype, withdrawproduct |
| Materialtype | ประเภทสินค้า | `materialtypematerialtype` | 95 | ประเภท (กำหนดพฤติกรรมสต็อก/บัญชี — อนุมาน) |
| Materialgroup / Materialsubgroup / Materialsubgroupcondition | กลุ่ม/กลุ่มย่อย/เงื่อนไขจัดกลุ่มย่อย | `materialgroupmaterialgroup` … | 472 / 1 / 2 | จัดกลุ่มสินค้า (ใช้ผูกกลุ่มจัดซื้อ/อนุมัติ/บัญชี) |
| Materialcategory / Productcategory | หมวดสินค้า | `materialcategorymaterialcategory`, `productcategoryproductcategory` | 6 / 1 | หมวด |
| Materialview | กำหนดมุมมองสินค้า | `materialviewmaterialview` | 3 | แท็บ/ฟิลด์ที่ใช้ตามประเภทสินค้า (อนุมาน) |
| Materialset / Materialmovingtype | MaterialSet / MaterialMovingType | … | 1 / 7 | ชุดสินค้า / ประเภทการเคลื่อนไหว (fast/slow — อนุมาน) |
| Unitofmeasure / Unitofmeasuregroup / Unitconvert | หน่วยนับ / กลุ่มหน่วย / แปลงหน่วย | `unitofmeasureunitofmeasure`, `unitconvertunitconvert` | 83 / 0 / 8 | หน่วยนับและอัตราแปลง |
| Property / Propertygroup | รายการคุณสมบัติ / กลุ่ม | `propertyproperty`, `propertygrouppropertygroup` | 102 / 16 | คุณสมบัติสินค้า |
| Characteristicclass / Characteristic | กลุ่มคุณสมบัติ / ค่าคุณสมบัติ | `characteristicclass…`, `characteristiccharacteristic` | 30 / 174 | classification (เช่น สี/ไซส์/น้ำหนักทอง) |
| Batchnumber / Serialprofile / Serialnumber / Serialmaster(m) / Serialcontrol | ล็อต / ประเภท serial / serial | `batchnumberbatchnumber`, `serialprofileserialprofile`, `serialnumberserialnumber` | 2 / 4 / 1 | ควบคุม lot/serial (การใช้งานใน MM-inventory.md) |
| Itemcategory / Itemcategoryconfig | ประเภทข้อมูล / หลักเกณฑ์ประเภทข้อมูล | `itemcategoryitemcategory`, `itemcategoryconfig…` | 43 / 4 | ประเภทบรรทัดรายการในเอกสาร (สินค้า/บริการ/ข้อความ/ฟรี — อนุมาน) และกฎว่าเอกสารไหนใช้ประเภทไหน |
| Condiment / Kitchen / Recipe / Tablematerial | เครื่องปรุง / ครัว / สูตรอาหาร / โต๊ะ | … | 1 / 1 / 1 / 0 | ชุดร้านอาหาร (industry-sector Restaurant) |
| Warrantytype / Shippingmethod | ประเภทรับประกัน / วิธีขนส่ง | … | 1 / - | lookup |

### โครงสร้างองค์กร

| เอกสาร | ชื่อไทย | ตาราง DB | rows | ใช้ทำอะไร |
|---|---|---|---|---|
| Branch | สาขา | `branchbranch` | 7 | สาขา (มี item 1 ตาราง) |
| Businessplace | สาขาที่จดทะเบียน | `businessplacebusinessplace` | 7 | สาขาตามทะเบียนภาษี (ใช้ในใบกำกับภาษี/ภ.พ.30) |
| Businessunit / Businessunitgroup | หน่วยธุรกิจ / กลุ่ม | `businessunitbusinessunit`, … | 8 / 3 | BU (มี item 6 ตาราง) ใช้แยกงบ/รายงานหน่วยธุรกิจ |
| Division | หน่วยธุรกิจ (SD) | `divisiondivision` | 20 | ใช้ใน sales org |
| Department / Section | แผนก / ส่วน | `departmentdepartment`, `sectionsection` | 11 / 0 | ผังองค์กร (หน้า `departmentorg.jsp` แสดง OrganizationChart) |
| Outlet | จุดขาย | `outletoutlet` | 9 | จุดขาย (POS) |
| Storagelocation / Warehouse / Location | คลังสินค้า / คลัง / ตำแหน่ง | `storagelocationstoragelocation` | 10 / - / 0 | คลังที่ใช้จริงคือ Storagelocation |
| Deliveryplace | สถานที่รับสินค้า | `deliveryplacedeliveryplace` | 7 | ที่ส่งของของบริษัท |
| Costcenter / Profitcenter และ hierarchy/view/key | — | — | — | อธิบายใน CO-cost-budget-bank.md |
| Position / Employee | ตำแหน่ง / พนักงาน | — | — | อธิบายใน HR-payroll-time.md (ใช้ผูกสิทธิ์ workflow ผ่าน position) |

### ปีบัญชี / ล็อกงวด / ค่าระบบ / การเงินพื้นฐาน

| เอกสาร | ชื่อไทย | ตาราง DB | rows | ใช้ทำอะไร |
|---|---|---|---|---|
| Fiscalyears | ปีบัญชี | `fiscalyearsfiscalyears` | 18 | ปี/งวดบัญชี |
| Accountfiscalyear | ปีภาษี | `accountfiscalyearaccountfiscalyear` | - | ปีภาษี |
| Lockdata | ล็อกห้ามแก้ไข | `lockdatalockdata` | 1 | ล็อกข้อมูลไม่ให้แก้ |
| Periodlock (transaction) | PeriodLock | `periodlockperiodlock` | 0 | ปิด/เปิดงวด — BP `GEN_CR_001_PeriodLock` (ดู AC-gl-tax-closing.md) |
| Systemparameter | ค่าตัวแปรระบบ / กำหนดค่าระบบ | `systemparametersystemparameter` + `…paramitem` (765 แถว) | 8 | ค่าคอนฟิกทั้งระบบเป็นรายการ key/value; หน้า admin `company_setting/systemparaconf.jsp`, `general_settings/systemparaconf.jsp` |
| Txtypecounter | Txtypecounter | `txtypecountertxtypecounter` | 1 | ตัวนับต่อประเภทเอกสาร (เลขที่เอกสาร — อนุมาน) |
| Currency / Exchangerate | สกุลเงิน / อัตราแลกเปลี่ยน | `currencycurrency`, `exchangerateexchangerate` | 5 / 7 | หลายสกุลเงิน |
| Cashdiscountterm / Termofpaymentkey / Paymentcalendar | เงื่อนไขส่วนลดเงินสด / เงื่อนไขชำระ / ปฏิทินชำระ | … | - / 0 / - | ไม่มีเมนู; เงื่อนไขชำระเงิน (อนุมาน) |
| Colletioncategory | ประเภทเงินที่เรียกเก็บ | `colletioncategorycolletioncategory` | 1 | ประเภทค่าที่เรียกเก็บ |
| Settlementconfig | Settlement Config | `settlementconfigsettlementconfig` | 2 | ตั้งค่าการหักกลบหนี้ (ดู FI) |
| Generalsubledger / Subledgergroup / Subledgerkey / Glmovementtype | — | - | - | ไม่มีเมนู/ตาราง; ฝั่งบัญชีย่อย (ดู AC/FI) |
| Valuationarea / Valuationareaformat / Valuationclass | ขอบเขต/คลาสการตีมูลค่า | - | - | ไม่มีตาราง; โครงต้นทุนสต็อกแบบ SAP ที่ไม่ได้ใช้ใน UAT |
| Costcentertype | ประเภทศูนย์ต้นทุน | - | - | ดู CO |
| Movementtype / Movementtypegroup / Movementtyperule / Movementtypeemployee | ประเภทรายการ / กลุ่ม / หลักเกณฑ์ / กลุ่มประเภทรายการพนักงาน | `movementtypemovementtype` (685, 10 item tables), `movementtyperulemovementtyperule` (206) | — | **ตัวขับพฤติกรรมเอกสาร**: ประเภทรายการกำหนดผลต่อสต็อก/บัญชี/flow; rule ผูกว่าเอกสาร/ผู้ใช้ไหนใช้ประเภทไหนได้ — รายละเอียดการใช้ใน MM/AC |
| Stocktype / Stockstatus | วิธีจัดการสต็อก / สภาพสินค้า | `stocktypestocktype` (5), `stockstatusstockstatus` (4) | — | ใช้กำหนด sign เข้า/ออกสต็อก (MM) |
| Tolerance / Tolerancegroup / Toleranceassign | ค่าเผื่อ | `tolerance…` | 2 / 2 / 1 | เผื่อรับเกิน/ขาด (PC) |

### ที่อยู่ / ภูมิศาสตร์

| เอกสาร | ตาราง | rows | หมายเหตุ |
|---|---|---|---|
| Country | `countrycountry` | 17 | ประเทศ |
| Geography | `geographygeography` | 11 | ภาค |
| Province / Provincemap | `provinceprovince` / `provincemapprovincemap` | 81 / 1 | จังหวัด |
| District | `districtdistrict` | 933 | อำเภอ/เขต |
| Subdistrict | `subdistrictsubdistrict` | 7,442 | ตำบล/แขวง |
| Zonetable | `zonetablezonetable` | 1 | โซน |

### Metadata / การตั้งค่าเอกสาร (CM-)

| เอกสาร | ชื่อไทย | ตาราง | rows | ใช้ทำอะไร |
|---|---|---|---|---|
| Businessdocumentattribute | กำหนดประเภทเอกสาร | `businessdocumentattribute…` | 50 | คุณสมบัติต่อประเภทเอกสาร (เมนู "CM-BusinessdocumentAttribute") |
| Attributename | CM-AttributeName | `attributenameattributename` | 5 | ชื่อ attribute เพิ่มเติม |
| Documentcategory | ประเภทงานเอกสาร | `documentcategorydocumentcategory` | 687 | จัดหมวดเอกสาร/งาน |
| Attachfiletype | ประเภทไฟล์แนบ | `attachfiletypeattachfiletype` | 2 | ประเภทไฟล์แนบ (ทุกเอกสารมี `…attachitem`) |
| Dataviewtype | DataViewType | `dataviewtypedataviewtype` | 6 | ประเภทมุมมองข้อมูล |
| Formconfig | ตั้งค่า Form | `formconfigformconfig` | 64 | ตั้งค่าฟอร์ม |
| Reportfilterconfig | รายงานการกำหนดค่าตัวกรอง | `reportfilterconfigreportfilterconfig` | 5 | ตัวกรองรายงาน |
| Datamigration | Datamigration / ConfFieldDownload | `datamigrationdatamigration` | 94 | กำหนดฟิลด์สำหรับ download/upload ข้อมูล master (หน้า `datamigration/download_data_excel.jsp`, `upload_excel.jsp`) |
| Vouchertype / Worktype | Vouchertype / WorkType | … | 1 / 1 | lookup |

### เนื้อหาแอป/พอร์ทัล (มักใช้กับแอปลูกค้า เช่น GoldX — อนุมาน)

Aboutus (4), Contactus (4), Faq (4), Feature (4), Banner (1), Bannerconfig (1), Supportinginfo/Supportinginfotype (1/1), Registercustomer (1), Registeragreement (3), Useragreementregister (transaction, 4 แถว, BP `UserAgreementRegister`)

---

## เอกสาร Transaction และรหัสย่อย (ของกลุ่มนี้)

| เอกสาร | รหัสย่อย | ชื่อไทย | ตาราง DB | rows | หน้าที่ |
|---|---|---|---|---|---|
| Createbusinesspartner | CBP | ใบสร้างข้อมูลคู่ค้า | `createbusinesspartner…` | — | ขอเปิดคู่ค้าผ่าน workflow |
| Periodlock | — | PeriodLock | `periodlockperiodlock` | 0 | ปิดงวด (BP `GEN_CR_001_PeriodLock`) |
| Doccontrol | DC, DC1, DC2 | ใบงานเอกสารเป็นชุด | `doccontroldoccontrol` | 5 | เอกสารคุมชุด ใช้ใน BP `CLT_*` (ดู 01-end-to-end-flows.md ข้อ 8) |
| Useragreementregister | — | ลงทะเบียนยอมรับข้อตกลง | `useragreementregister…` | 4 | BP `UserAgreementRegister` |
| Serialcontrol | — | — | `serialcontrolserialcontrol` | 0 | ควบคุม serial (ไม่มีเมนู) |

### เอกสารที่ไม่มีโมดูลใดอธิบายละเอียด (รวบไว้ที่นี่ให้ครบ)

| เอกสาร | ชื่อในเมนู | ตาราง | rows | ข้อสังเกต |
|---|---|---|---|---|
| Centercontactinter1–5 | ระบุเอกสารที่ต้องการ / ออกจดหมาย / ยืนยันเอกสารที่ต้องการ / GHB แจ้งรายละเอียด / ส่งเอกสารให้ลูกค้า | `centercontactinterN…` | 0 | ขั้นตอนงานติดต่อธนาคาร (GHB) ของ CRM สินเชื่อ — ดู CRM-loan-property.md |
| Suninterloan1–11 | ยืนยันลูกค้ายื่นกู้ → ฝ่ายกฎหมายเรียก/ยืนยัน/รับเอกสาร → ประสานงานธนาคารส่ง/ขอเพิ่ม/ประเมินทรัพย์ → การเงินชำระค่าประเมิน → แจ้งผลวงเงิน → CS/FI รับข้อมูล | ส่วนใหญ่ไม่มีตาราง | — | workflow สินเชื่อของลูกค้า namespace `sun` (11 ขั้นตามลำดับเลข) — ดู CRM-loan-property.md |
| Cff | — | ไม่มีตาราง | — | ไม่พบเมนู/ข้อมูล (อนุมาน: cash flow format) |
| Estimateprice | — (ESP) | `estimatepriceestimateprice` | 0 | ประเมินราคา; ไม่มีเมนู |
| Outstandingupdate | — | `outstandingupdate…` | 3 | ปรับยอดค้าง (คู่กับ backend `Postoutstanding` — อนุมาน) |
| Poa | poa | `poapoa` | 0 | ไม่ชัดเจน (อนุมาน: PO attachment/approval คล้าย PRA) |
| Vattx | vattx | `vattxvattx` | 0 | รายการภาษีมูลค่าเพิ่ม (ดู AC) |

---

## Flow หลัก

กลุ่ม master ส่วนใหญ่ **ไม่มี BP** — สร้าง/แก้ผ่านหน้าจอ master โดยตรง (สถานะมาตรฐาน new/active/cancel จาก `businessdocument`) BP ที่เกี่ยวกับกลุ่มนี้:

| BP | ทำอะไร | ไฟล์ที่อธิบายละเอียด |
|---|---|---|
| `GEN_CR_001_PeriodLock` | ปิด/เปิดงวด | AC-gl-tax-closing.md |
| `CR_001_KycCustomer` | ตรวจ KYC ลูกค้า | GOLD-gold-business.md |
| `UserAgreementRegister` | บันทึกการยอมรับข้อตกลงผู้ใช้ (แอป) | ที่นี่ — flow เดียวสร้าง/ยืนยันเอกสาร (ดู `data/business-processes.md`) |
| `Special_Create_GL`, `Special_Create_GLC_GLP`, `API_CREATE_GL` | สร้าง GL / GL ศูนย์ต้นทุน-กำไร แบบพิเศษ/ผ่าน API | AC-gl-tax-closing.md |
| `CLT_*` | เอกสารเป็นชุด (Doccontrol) | FI / SD / PC / MM ตามเอกสารปลายทาง |

การ map BP ทุกตัว → ไฟล์โมดูล: `data/bp-index.md`

---

## ระบบสิทธิ์และเมนู

### เมนู (`usermenu`, 15,565 แถว)

- โครงต้นไม้: `id`, `groupid` (parent), `orderno`, `menutype` (`group` = โฟลเดอร์, `detail` = รายการ), `displayname`/`displayname2` (ไทย/อังกฤษ), `pathurl` (`_context_/jsp/<doc>/<doc>/<doc>/<doc>-controller.jsp?requestName=<doc>&callPage=main&action=main&callFromType=mainmenu…` หรือ path รายงาน), `iconfile`, `isopennewpage`
- ผูกสิทธิ์: `roleid` — ผู้ใช้เห็นเมนูของ role ที่ตัวเองมี
- แยกแท็บเมนูบน UI ด้วย `worktype`: `master` → Master, `transaction` → Transaction, `report` → Report, `dashboard`/`kpi`/`workchart` → Dashboard, `implementer_config` → ตั้งค่าสำหรับทีม implement, `flow` → เมนู flow (และ `bp`/`bd`/`ir`/`initpibpname`/`wfkeysearch`/`wffromsearch`/`wfworklisttemplate` = เปิดหน้าจอโดยผูก BP/BD/สถานะเริ่มต้น หรือเป็น worklist ของ flow)
- `namespace`: standard หรือชื่อลูกค้า (ngt, ep, sun, cien, hpt, ttn, goldgateway, malinda, maedam) — ใช้แยกเมนูเฉพาะลูกค้า (login มี `login_set_namespace.jsp`)
- แผนที่ (map) : `displayimg`, `displaytype`, `x_position`, `y_position`, `map_width`, `map_height` = เมนูแบบรูปภาพ/แผนผัง (อนุมาน)
- ตารางสำรองเก่า: `usermenu_04022021`, `usermenu_2019_*`, `usermenu_2020_11_18`, `usermenugen` (784 — เมนูที่ generate อัตโนมัติ, อนุมาน), `usermenu_report_item` (410 — รายการรายงานภายในเมนู)
- role ตัวอย่าง: `285 Super_SUPER_MENU` (master/transaction ครบ), `5 Super_all_report_for_admin`, `306 Super_SUPER_R_MENU`, `308 Super_SUPER_R2_MENU`, `107 admin`, `142 HR_HR_Manager`, `100120 btnc_btnc_admin_maste` (role ลูกค้าตั้งชื่อ `<namespace>_<namespace>_<ชื่อ>`)

### ผู้ใช้และ role

| ตาราง | rows | ความหมาย |
|---|---|---|
| `users`, `usersdetail`, `usersdetail_superuser`, `usersaccesskeydetail`, `usersterminaldetail` | 14 / 311 / 1 / 0 / 0 | ผู้ใช้, รายละเอียด (role/position ต่อผู้ใช้ — อนุมาน), access key, ผูกเครื่อง POS |
| `userrole` | 2,246 | นิยาม role (ID, ROLENAME, DESCRIPTION, status, lockstatus) |
| `user_roles` | 7 | role ระดับ container (JAAS) |
| `redsystemterminal`, `redsystemterminalgroup` | 11 / 4 | เครื่อง/กลุ่มเครื่อง (POS terminal register: `admin/terminal/register.jsp`) |
| EJB `red-security-ejb`: `redsystemusers`, `redsystemuserrole`, `redsystemposition` | — | facade จัดการผู้ใช้/role/ตำแหน่ง |

### สิทธิ์ทำงานใน workflow

| ตาราง/ไฟล์ | ความหมาย |
|---|---|
| `wfbprolelist` (1,451), `wfbprolelistposition` (4,474) | role/position ไหนทำ flow ไหนของ BP ไหนได้ (อนุมานจากชื่อ) |
| `wfxmlsecurity` (10,853), `wfxmlsecurityundo` (4,882) + `conf/red/security/*.xml|.obp`, `undoworkflowsecurity/` | security ต่อ BP/flow และสิทธิ์ undo |
| `wfworklistroles` (4,425), `wfundoworklistroles` (2,570), `wfundoworkliststatemap` | ใครเห็นงานใน worklist (myWorks) และ undo ได้ถึงสถานะไหน |
| `approve`, `approveroledetail`, `wfformapproveconf(item)`, `conf/red/util/approve/*.xml` | สายอนุมัติ/วงเงิน |
| `wfreportbyposition` (1,186) | สิทธิ์รายงานตามตำแหน่ง |
| หน้า admin | `ace_set_role_position.jsp` (Set สิทธิ์), `disable_ace_set_role_position.jsp`, `adminconfig/userrole.jsp` (เมนูผู้ใช้), `update_user_role.jsp` (ปรับปรุงสิทธิ์), `user_management_new_edition.jsp` (จัดการผู้ใช้), `genwf/main/manage_bp.jsp` (คำอธิบายขั้นตอนการทำงาน) |

### เครื่องมือ admin / ระบบ (จาก `data/screens-and-menu-pages.md`)

| หน้า | หน้าที่ |
|---|---|
| `admin/config_txno/config_txno_pattern.jsp` + ตาราง `redsystemtxnopattern`, `redsystemtxnopatternmapvalue` (1,102) | รูปแบบเลขที่เอกสาร |
| `admin/print_manager/printmanager.jsp` + `wfmanageprintform` (1,608), `adminconfig_form/config_show_printform.jsp` | ผูก/แสดงแบบฟอร์มพิมพ์ต่อเอกสาร |
| `admin/display_status/display_status.jsp`, `display_data_info_tab.jsp` + `wfdisplay_*` | สถานะเอกสาร/แท็บข้อมูลเพิ่มเติมที่แสดง |
| `admin/config_error/config_Error_Show.jsp` + `wferrormessagemap` | ข้อความผิดพลาด |
| `adminconfig_form/config_variable_redpos.jsp`, `config_variable_redretail.jsp` | ตัวแปร POS / Retail |
| `customize1/uploadtransaction/upload_excel.jsp`, `uploadtransaction2/mainpage_upload.jsp` + `wfuploadtransactionconf*` | upload เอกสารรายการจาก Excel |
| `customize1/datamigration/*`, `migrate/copytable/viewmasterdata.jsp`, `migrate_form/...`, `importmaterial/upload_importmaterial.jsp`, `materialprice/…`, `importprospect/…`, `stockupdate/*`, `uploadstockcalculate/*` | migrate/upload master, สินค้า, ราคา, prospect, นับสต็อก |
| `customize1/maincustomize1.jsp` (181 เมนูชี้มา) | "AR/AP Settlement Tools" และเครื่องมือ customize รวม |
| `monitorsystem/mainpagemin.jsp`, `user_monitoring/api/wf-processdata-link`, `acewebservice/api/monitoring/_monitor_main.jsp` + `wfmonitoring*` | monitoring ระบบ/API |
| `util/tracer/debug/setup.jsp`, `wf/wf-logBeanshell.jsp` | log/debug |
| `wf/util/wf-docflow-status.jsp`, `wf/util/wf-sendmail-doclist.jsp`, `wfgui/wf-list-approve-task.jsp`, `wf/wf-selectPR.jsp` | สถานะ flow เอกสาร, ส่งอีเมล, รายการรออนุมัติ, VendorSelection |
| `bar.jsp`, `line.jsp`, `pie.jsp`, `donut.jsp`, `gauge.jsp`, `barhorizontal*.jsp` | กราฟ Dashboard |
| `acewebservice/_ace_*.jsp`, `aceservice/*`, `api/callout` | API ให้ระบบภายนอก (ขาย/รับ/ส่ง/SOP/สินค้า/โปรโมชั่น) |

---

## เชื่อมกับโมดูลอื่น

- Businesspartner → ทุกเอกสารซื้อ/ขาย/การเงิน; Material → ทุกเอกสารที่มี MaterialItem; Storagelocation/Branch/Businessplace/Businessunit → สต็อก ภาษี รายงาน
- Movementtype/Movementtyperule/Itemcategory → กำหนด flow/posting ของ MM, SD, PC, FI
- Systemparameter → ค่าคอนฟิกที่ flow อ่าน (เช่น วงเงินอนุมัติ, การ auto confirm — อนุมาน)
- Fiscalyears/Periodlock/Lockdata → ห้ามบันทึกย้อนงวด (AC)

## ผลต่อบัญชี/ข้อมูลอื่น

master ไม่ลงบัญชีเอง แต่เป็นตัวกำหนดบัญชี (เช่น บัญชีคุมลูกหนี้/เจ้าหนี้รายตัวผูกที่ `Arsubledger`/`Apsubledger`, บัญชีสต็อกผูกผ่าน movement type/glprocessformat) — ดู AC-gl-tax-closing.md

## รายงาน

- รายงาน master: `reportdefault/report_erp_master/*` (14 path), `report_businesspartner`, `report_material`, `material/*`, `report_serialnumber`, `report_barcode/*` — ดู `data/reports-catalog.md`
- รายงาน admin: `report_userposition`, `report_userrolereport`, `report_check_login`, `report_usertracking_edit`, `userlogin`, กลุ่มเมนู "Administrator Report" ใน `data/menu-reports-standard.md`

## ข้อสังเกตสำหรับ ERP ใหม่ (ความเห็น)

1. รวม "Businesspartner" เดียวสำหรับลูกค้า/ผู้ขายเป็นแนวทางที่ดี เก็บไว้ (role-based: customer/vendor/payer/payee/shipto/billto)
2. ผูก `Movementtype` + `Itemcategory` + `Glprocessformat` เป็น "configuration engine" ของระบบเดิม — ระบบใหม่ควรมีชั้น config ที่ชัดเจนแบบเดียวกันแต่ลดจำนวน (685 movement types ใน UAT มากเกินไป)
3. ตัดของที่ไม่มีข้อมูล/ไม่มีตาราง (Valuationarea/class, Cashdiscountterm, Termofpaymentkey, Generalsubledger, Cff, Warehouse ซ้ำกับ Storagelocation)
4. สิทธิ์เดิมกระจายหลายชั้น (usermenu ต่อ role + wfbprolelist + wfxmlsecurity + worklist roles + report by position) — ระบบใหม่ควรรวมเป็น RBAC เดียว: role → permission (เมนู/เอกสาร/action/สถานะ/ข้อมูลตาม org)
5. แยก customization ของลูกค้า (namespace) ออกจาก core ตั้งแต่ต้น (เช่น plugin/tenant config) แทนการปนในเมนูเดียว
6. ตาราง backup ใน DB จริงจำนวนมาก (`*_2019_*`, `*_copy1`, `*_bak`) — ระบบใหม่ควรมี migration/versioning แทน

## ช่องว่าง/ยังไม่ยืนยัน

- ยังไม่ได้อ่าน field-level ของ Businesspartner/Material XML และค่าใน `systemparameter…paramitem` (765 key)
- ความหมายตาราง `wf*` ด้านสิทธิ์อนุมานจากชื่อ+จำนวนแถว ยังไม่ได้อ่านซอร์ส `red-security-ejb` / `red-wf-ejb`
- ยังไม่ได้ตรวจว่า role ไหนผูกกับผู้ใช้จริงคนไหน (`usersdetail`)
- Cff, Poa, Estimateprice ไม่มีเมนูและข้อมูล — ความหมายยังไม่ชัด
