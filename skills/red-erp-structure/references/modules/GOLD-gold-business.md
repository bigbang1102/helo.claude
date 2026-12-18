# GOLD — ธุรกิจทอง (ร้านทอง POS, ขายฝาก, ออมทอง, เทรดทองออนไลน์)

กลุ่มเอกสารและ flow เฉพาะธุรกิจทองที่ต่อยอดบนเอกสารมาตรฐาน (OB/IB/GR/GI/RV/PV/AR/AP) มีสองโลกที่แยกกันชัด:
(1) **ร้านทองหน้าร้าน (POS ทอง)** — ขาย, รับซื้อคืน, ขายฝาก→เพิ่ม/ลดต้น/ต่อสัญญา→ไถ่ถอน/ริบ, ออมทอง, งานสั่งทำ ใช้เอกสาร POSOB/POSIB/POSIB5/POSIBU แยกประเภทด้วย movementtype
(2) **เทรดทองออนไลน์ (Gold Gateway / GoldTrade / TradeX / GoldX app)** — KYC→เปิดวงเงินหลักประกัน (margin)→คำสั่งซื้อขายผ่าน API (PO/SO→Doccontrol→AP/AR→GR/GI)→พอร์ตทองลูกค้า (GAS/GDS/GPS)→Netting/ดอกเบี้ยผิดนัด/ขายสต็อก และ webhook ไปแอป
เป็น vertical ของลูกค้ากลุ่มทอง (namespace รายงาน GGW, GOX, TDX, NGT, MAE=แม่ดำ, MAL, NGG) — ข้อมูล UAT 233 ของเอกสารทองแทบทั้งหมดเป็น 0 แถว จึงยืนยันได้เฉพาะ "flow ที่ตั้งไว้"

ที่มา: `data/business-processes.md`, `data/document-types.md`, `data/process-graph.md`, `data/screens-and-menu-pages.md`, `data/reports-catalog.md`, `data/menu-reports-standard.md`, XML ดิบ BP/predefineaction/businessdocumentextend (233, 2026-12-18) และ jrxml ของรายงาน `reportdefault/POSG/*` (ใช้ถอดความหมาย movementtype)

---

## Master data

| เอกสาร | ชื่อไทย (เมนู) | ตาราง DB หลัก | rows UAT | ใช้ทำอะไร |
|---|---|---|---|---|
| Companyprice | Company Price / ราคาทองแบบกำหนดเอง | companypricecompanyprice | 181 | ราคาทองที่บริษัทตั้งเอง ลูก: price ตาม materialtype/materialgroup/materialview; รายงาน POSS105 |
| Associatefeedprice | ราคาทองสมาคม / ราคาฟีด | associatefeedpriceassociatefeedprice | 2 | ราคาจากสมาคม/ฟีด |
| Goldassociationprice | GoldAssociationPrice | goldassociationpricegoldassociationprice | 1 | ราคาสมาคม (อีกตาราง — ซ้ำซ้อนกับข้างบน, อนุมาน) |
| Configfeedprice | ConfigFeedPrice | configfeedpriceconfigfeedprice | 1 | ตั้งค่าการดึงราคาฟีด |
| Markupfeedprice | ข้อมูลการปรับปรุงราคาสินค้า | markupfeedpricemarkupfeedprice | 2 | บวก/ลด markup จากราคาฟีดต่อสินค้า (ลูก ggwproductitem) |
| Goldtraderprice | GoldTraderPrice | goldtraderpricegoldtraderprice | 1 | ราคาสำหรับเทรด (ลูก priceitem) |
| Ggwproduct | — | ggwproductggwproduct | 0 | สินค้าของ Gold Gateway |
| Consignmentgoldconfig | Config ขายฝากทอง / ตั้งค่าขายฝากทอง | consignmentgoldconfigconsignmentgoldconfig | 2 | อัตราค่าตอบแทน (ดอกเบี้ย) ขายฝาก ลูก interestitem, interestfractionitem (ขั้นอัตรา/การปัดเศษ — อนุมาน) |
| Goldinstallmentconfig | goldinstallmentconfig | goldinstallmentconfiggoldinstallmentconfig | 2 | ตั้งค่าผ่อนทอง ลูก feeitem |
| Propertyconsignment | — | propertyconsignmentpropertyconsignment | 0 | ไม่พบการใช้ |
| Traderpartner | ข้อมูลลูกค้าเทรด | traderpartnertraderpartner | 0 | พอร์ตลูกค้าเทรด: goldavairableitem (ทองพร้อมใช้), goldmarginitem (หลักประกัน), goldpaiditem (ทองชำระแล้ว) และวงเงิน — ถูกสร้าง/อัปเดตโดย predefine CMG/GR/GI |
| Manageuserauthen | Manage Customer Authen | manageuserauthenmanageuserauthen | 0 | บัญชีผู้ใช้ของลูกค้า (แอป) สร้างตอนอนุมัติ KYC |
| Taxinvoiceinfo | customerinfo / ข้อมูลออกใบกำกับ | taxinvoiceinfotaxinvoiceinfo | 2 | ข้อมูลลูกค้าหน้าร้าน (อัปเดตโดย KC/PDC) |
| Posterminal | POS Terminal / จุดขาย | posterminalposterminal | 5 | เครื่อง POS (หน้า `register.jsp` Register POS Terminal) |
| Posdiscounttype | Posdiscounttype | posdiscounttypeposdiscounttype | 1 | ประเภทส่วนลด POS (ลูก membertypeitem) |

ไม่พบ BP/predefine ใดอ้างถึง Companyprice, feed price ทั้งหลาย, Consignmentgoldconfig, Goldinstallmentconfig — ถูกใช้โดยหน้าจอ/plugin POS โดยตรง (อนุมาน)
หมายเหตุ: `Loancontract` (สัญญาเงินกู้, 3 แถว) **ไม่ใช่ทอง** — ใช้โดย predefine FLOORPLAN ของ RV/PV (ลูกค้า TTN ดีลเลอร์รถ)
ตัวแปร POS อยู่ในตาราง `redposvariable` (หน้า `config_variable_redpos.jsp` "กำหนดค่าตัวแปร POS") — API_POSIBU ใช้ตัดสินสถานะ

---

## เอกสาร Transaction และรหัสย่อย

### ก. ร้านทองหน้าร้าน (POS)

| เอกสาร | รหัสย่อย | ชื่อไทย | ตาราง DB | rows UAT | หน้าที่ |
|---|---|---|---|---|---|
| Posoutbounddelivery | POSOB, POSOB5, POSOBIV, POSOBIVS | POS OB (ขาย / รับคืน-เปลี่ยน) | posoutbounddeliveryposoutbounddelivery | 5 | ขายทอง, ออมทอง, ถอนทองออม; POSOB5 = รับคืน/เปลี่ยนสินค้า |
| Posinbounddelivery | POSIB, POSIB5, POSIBIV | POS IB (รับซื้อคืน / ขายฝาก) | posinbounddeliveryposinbounddelivery | 5 | รับซื้อคืน, รับขายฝาก, เพิ่ม/ลดต้น; POSIB5 = ไถ่ถอน/ริบสินไถ่; ลูก consignmentitem, consignmenthistoryitem, adjustprincipalitm, receive/payment/revenue items |
| Posinbounddeliveryupdate | POSIBU (และ POSIBUIV ในรายงาน) | POS IBU | posinbounddeliveryupdateposinbounddeliveryupdate | 0 | รับค่าตอบแทน (ดอกเบี้ย) ขายฝาก / ต่อสัญญา |
| Possalestaxinvoice | POSIV | ใบกำกับภาษี POS | possalestaxinvoicepossalestaxinvoice | 0 | ออกใบกำกับเต็มรูป |
| Changeposoutbounddelivery | CPOSOB | Change Doc POSOB | changeposoutbounddeliverychangeposoutbounddelivery | 0 | แก้ข้อมูลคู่ค้า/VAT ของ POSOB หลังขาย |
| Posupdateoutbounddelivery | — | — | posupdateoutbounddeliveryposupdateoutbounddelivery | 0 | ไม่พบ BP |
| Posdayend | PDE | ใบปิดสิ้นวันจาก POS | posdayendposdayend | 0 | ปิดยอดสิ้นวัน → AR7/AP7/QR เมื่อมีส่วนต่าง (BP อยู่กลุ่ม GEN_SD) |
| Goldsaving | GS | ใบออมทอง | goldsavinggoldsaving | 0 | บัญชีออมทอง ลูก goldsavingitem, materialitem → post Postgoldsaving(+company) + GL |
| Goldsavingupdate / Goldsavingcompanyupdate | GSU / GSCU | — | goldsavingupdate… / goldsavingcompanyupdate… | 0 | เอกสาร posting ภายในของออมทอง |
| Kyccustomer | KC | KYC Customer | kyccustomerkyccustomer | 0 | KYC ลูกค้าหน้าร้าน → อัปเดต Taxinvoiceinfo |
| Pdpacustomer | PDC | PDPA Customer | pdpacustomerpdpacustomer | 0 | ความยินยอม PDPA → อัปเดต Taxinvoiceinfo |

**movementtype ของ POS ทอง** (ถอดจาก SQL ใน jrxml ของรายงาน POSG — ตาราง movementtype จริงไม่ได้เปิดดู):

| movementtype | เอกสาร | ความหมาย (จากชื่อรายงาน) | pos_variablegroupsave ที่พบคู่กัน |
|---|---|---|---|
| POS-OB-01 (+ 01G/01GN ในรายงานภาษี) | POSOB/POSOBIV/POSOBIVS | ขายทอง | pos_createposoutbound_gold, _gold_retro, _gold_specify |
| POS-OB-05, POS-OB-07 | POSOB5 | รับคืน / เปลี่ยนคืนสินค้า (POSG106) | pos_change_old_new, pos_change_product, pos_change_product_other (อนุมาน) |
| POS-OB-GS | POSOB | ออมทอง | pos_frugal_gold |
| POS-OB-GW | POSOB | ถอนทอง/แลกทอง (อนุมาน) | pos_withdraw_gold |
| POS-OB-SGW (+ RV-24 / PV-24) | POSOB, RV, PV | ออมทองพิเศษ (รับเงินงวด RV-24 internal_refdocno = rv_specialfrugal) | pos_special_withdraw_gold |
| OB-17 | OB (มาตรฐาน) | งานสั่งทำ (รับสั่ง/รับสินค้า/ส่งมอบ) | — |
| POS-IB-01 | POSIB/POSIBIV | รับซื้อคืน (ทองเก่า) | pos_createposinbound, pos_createposinbound_gold_retro |
| POS-IB-02 | POSIB | รับขายฝาก | pos_pawn_gold (อนุมาน) |
| POS-IB-06 | POSIB | เพิ่มต้นขายฝาก | pos_increase_pawn (อนุมาน) |
| POS-IB-07 | POSIB | ลดต้นและต่อสัญญาขายฝาก | pos_decrease_pawn (อนุมาน) |
| (POSIBU/POSIBUIV) | POSIBU | รับค่าตอบแทนขายฝาก / ต่อสัญญา | pos_renew_contract, pos_contract_extend_pawn (อนุมาน) |
| POS-IB-05 | POSIB5/POSIBIV | ไถ่ถอนสิ้นสุดขายฝาก | pos_contract_close_pawn (อนุมาน) |
| POS-IB-08 | POSIB5 | ริบสินไถ่ (หลุดขายฝาก) | — |

### ข. เทรดทองออนไลน์ / Gold Gateway / GoldX

| เอกสาร | รหัสย่อย | ชื่อไทย | ตาราง DB | rows UAT | หน้าที่ |
|---|---|---|---|---|---|
| Ggwkyccorporation | KYC | ใบตรวจสอบ KYC โดย Admin (flow: "KYC นิติบุคคล") | ggwkyccorporationggwkyccorporation | 0 | เปิดบัญชีลูกค้าเทรด → สร้าง BP + user แอป + ลงทะเบียน O2O |
| Ggwcustomermargin | CMG, CMGS, CMGT (BP ใช้ CMGG, CMGC เพิ่ม) | เมนูรับฝากหลักประกัน / เอกสารจัดการวงเงิน | ggwcustomermarginggwcustomermargin | 0 | ฝาก/ถอนหลักประกันเงิน-ทอง, วงเงินพิเศษตามราคาตลาด (CMGS), วงเงินชั่วคราว (CMGT); ลูก rvitem, gritem, pvitem, giitem |
| Ggweditcustomerinfo | ECS | เอกสารขอแก้ไขคู่ค้า | ggweditcustomerinfoggweditcustomerinfo | 0 | แก้ข้อมูลลูกค้า → อัปเดต BP/Traderpartner/Manageuserauthen |
| Ggwnettingtrade | NTG | เอกสาร Netting | ggwnettingtradeggwnettingtrade | 0 | หักกลบรายการซื้อ-ขายค้างชำระ + ดอกเบี้ย → สร้าง SO/PO/RV/PV/AR7/IB/OB; ลูก buytradeitem, selltradeitem, interestrateitem |
| Ggwinterestratecalculation | IRC | เอกสารคำนวณดอกเบี้ย | ggwinterestratecalculation… | 0 | คำนวณดอกเบี้ย (ลูก so/po items) — ไม่มี predefine |
| Ggwoverdueorder | VOR, VOR1 | เอกสารดอกเบี้ยผิดนัด | ggwoverdueorderggwoverdueorder | 0 | VOR ลูกค้า → AR7; VOR1 vendor → AP7 |
| Ggwsellstock | GTS | Sell Stock | ggwsellstockggwsellstock | 0 | ขายทองจากสต็อก (ลูก goldpaiditem) → GI(AVA)/OB/IB(GOLDPAID) |
| Goldavastock | GAS | Gold Available Stock / ใบทองฝาก | goldavastockgoldavastock | 0 | ทองฝาก (พร้อมใช้) ของลูกค้า → Postgoldavastock |
| Golddepstock | GDS | Gold Deposit Stock / ใบทองหลักประกัน | golddepstockgolddepstock | 0 | ทองหลักประกัน → Postgolddepstock |
| Goldpaidstock | GPS | Gold Paid Stock / ใบทองชำระแล้ว | goldpaidstockgoldpaidstock | 0 | ทองที่ชำระเงินแล้ว → Postgoldpaidstock |
| Goldavastockupdate / Golddepstockupdate / Goldpaidstockupdate | GASU / GDSU / GPSU | — | …update… | 0 | เอกสาร posting ภายใน |
| Transferstock | TSO | MM-TransferStock / ใบโอนย้ายสินค้า | transferstocktransferstock | 18 (รวม MM) | ใช้ txtype เดียวกับ MM แต่มี BP ทองแยก GEN_GOLDX_002_TransferStock |
| Gd | GD | ใบรับสินค้า ฝาก-ค้ำประกัน | gdgd | 0 | รับทองฝาก/ค้ำประกัน (TRADE_MM) |
| Doccontrol | DC, DC1, DC2 | ใบงานเอกสารเป็นชุด | doccontroldoccontrol | 5 | เอกสารคุมใน flow API: ผูก PO/SO กับ AP/AR/GR/GI/RV/PV ที่สร้างอัตโนมัติ |
| Createbusinesspartner | CBP | ใบสร้างข้อมูลคู่ค้า | createbusinesspartner… | 0 | สร้างคู่ค้า (GGW) |
| Quotation | QT | ใบเสนอราคา | quotationquotation | 2 | ใบเสนอราคา GGW → Prospect |
| Useragreementregister | UAR | ใบยอมรับข้อตกลง | useragreementregister… | 4 | บันทึกการยอมรับข้อตกลง (create อย่างเดียว) |
| Serialcontrol | SCL | — | serialcontrolserialcontrol | 0 | สร้าง serial number |

เอกสารมาตรฐานที่ใช้ร่วม: PO, SO, AP1/AP7, AR1/AR7, GR, GI, IB, OB, RV, PV, APU/ARU — ดูไฟล์โมดูล PC/SD/MM/FI

---

## Flow หลัก

### ตาราง BP ทั้งหมดในกลุ่มนี้ (อ้างอิงเร็ว)

| กลุ่ม | BP | เอกสาร | สรุป |
|---|---|---|---|
| GEN_POS | GEN_POS_001_POSOB | POSOB | ขาย: ชำระครบ→wait / ไม่ครบ→new1→approve→wait1→wait → Send active / Void cancel |
| | GEN_POS_002_Outbound, _UPDATE | OB | OB ของ POS (Auto/ตรวจ tolerance) → wait/active |
| | GEN_POS_003_POSOB5 | POSOB5 | รับคืน: Send active / Void (ยกเลิก POSOB) / auto confirm อัปเดตสถานะ POSOB |
| | GEN_POS_004_changePOSOB | CPOSOB | auto success + แก้ VAT คู่ค้าใน POSOB / สร้าง-อัปเดต POSIV |
| | GEN_POS_005_POSIV | POSIV | auto success เมื่อ system param OUTLET_DELIVER_VAT ไม่ว่าง |
| | GEN_POS_006_POSIB | POSIB | รับซื้อคืน (POS-IB-01) โครงเดียวกับ POSOB |
| | GEN_POS_007_POSIB5 | POSIB5 | wait → confirm active หรือ cancel (ดู flow_refdocno) |
| | GEN_POS_008_POSIBU | POSIBU | ชำระครบ→success / Send active / Void cancel |
| POS | POS_002_Outbound, _UPDATE | OB | OB POS-OB-01/02 → active → active1 → waitstate "สร้าง RV" |
| API_POSIBU | API_POSIBU [BTNC] | POSIBU | "สร้างใบต่อสัญญาขายฝาก" → RV อัตโนมัติ |
| GEN_SD | GEN_SD_008_POSDayend | PDE | ปิดสิ้นวัน → AR7/AP7/QR ถ้ามีส่วนต่าง |
| GEN_GS | GEN_GS_001_Goldsaving | GS | ออมทอง → post + GL |
| GEN_GGW | GEN_GGW_001_QUOTATION, _002_CREATEBUSINESSPARTNER | QT, CBP | lead/prospect → คู่ค้า |
| | GEN_GGW_KYCCorporaTion, _2level | KYC | เปิดบัญชีเทรด |
| | GEN_GGW_CUSTOMERMargin (+_2level, _GOLD, _MONEY, _Group, _Special, _Special_2level, _Temporally, _Temporally_2level) | CMG/CMGG/CMGC/CMGS/CMGT | วงเงิน/หลักประกัน |
| | GEN_GGW_Edit_CustomerInfo | ECS | แก้ข้อมูลลูกค้า |
| | GEN_GGW_NettingTrade | NTG | หักกลบ |
| | GEN_GGW_InterestRateCalculation | IRC | คำนวณดอกเบี้ย |
| | GEN_GGW_OverdueOrder, _AP7 | VOR, VOR1 | ดอกเบี้ยผิดนัด |
| | GEN_GGW_SellStock | GTS | ขายสต็อก |
| GEN_GOLDX | GEN_GOLDX_001_GAS / _GDS / _GPS | GAS/GDS/GPS | พอร์ตทอง → post |
| | GEN_GOLDX_002_TransferStock | TSO | โอนทอง GI→GR |
| API_GOLDX | API_GOLDX_CUSTOMER_PO_AP1_NEW, _PO_AP1_PV_NEW, _SO_AR1, _SO_AR1_RV_NEW | PO/SO→DC | คำสั่งซื้อขายจากแอป GoldX |
| API_GoldTrade | _PO_AP1(_NEW), _PO_AP1_Deposit(_NEW), _PO_AP7(_NEW), _SO_AR1(_NEW), _SO_AR7(_NEW) [BTNC], _Sellstock | PO/SO→DC, GTS | คำสั่งซื้อขาย GoldTrade |
| API_MatchOrder | _PO_AP1(_NEW, _UNDO), _SO_AR1(_NEW, _UNDO) | PO/SO→DC | จับคู่คำสั่ง + ยกเลิกการจับคู่ |
| TRADE_MM | TRADE_MM_001_GD, TRADE_MM_001_GI | GD, GI | รับ/คืนทองฝาก-ค้ำประกัน |
| อื่นๆ | CR_001_KycCustomer, PDPA_Customer, UserAgreementRegister, SCL_001_CREATE | KC, PDC, UAR, SCL | ข้อมูลลูกค้า/ความยินยอม/serial |
| GEN_MW | GEN_MW_InternalJobRequest, _JobRequest, _JobTrack, _JobTrack2 | IJQ/IJD/IJA, JQI/JDI/JAI, JB/JQ/JD/JS/JA | **ไม่ใช่ money wallet** — ระบบของาน/ส่งงาน (ดูข้อ 14) |

### 1) ขายทองหน้าร้าน — GEN_POS_001_POSOB (+ POSIV, CPOSOB)

```
POSOB [create] ─┬─ ชำระครบ (netamount_after_vat = payment_medium_amount) ─► wait
                └─ ไม่ครบ ─► new1 ─auto[7]─► new + ApproveFacade ─[5] Y─► wait1 ─[4]─► wait
                                                                  └─ U ─► cancel1
wait ─[3] Send─► active        wait ─[9] Void─► cancel        [8] waitstate ที่ wait
```
1. เงื่อนไขสร้างเช็ค movementtypeCode = POS-OB-01 เท่านั้น (เคสอื่นไม่พบเงื่อนไข)
2. อนุมัติ Y เรียก predefine `GEN_POS_004_M_UPDATE_POSOB5_STATUS`
3. "Send" (ส่งข้อมูลจาก POS เข้าระบบหลัก — อนุมาน) → active
4. ใบกำกับเต็มรูป: GEN_POS_005_POSIV auto success เมื่อตั้ง `OUTLET_DELIVER_VAT`; แก้คู่ค้า/VAT ภายหลังด้วย CPOSOB (GEN_POS_004, predefine `GEN_POS_M_01_updateVatBusinesspartner_POSOB`)
5. รับคืน/เปลี่ยน: GEN_POS_003_POSOB5 (POS-OB-05) — auto confirm อัปเดตสถานะ POSOB (`GEN_POS_003_M_UPDATE_POSOB_STATUS`), Void → POSOB cancel (`…_STATUS_UNDO`)
6. ออมทอง (POS-OB-GS), ถอนทอง (POS-OB-GW), ออมทองพิเศษ (POS-OB-SGW) ก็เป็น POSOB — ไม่มี BP แยก (ใช้ BP เดียวกัน, อนุมาน)

### 2) รับซื้อคืน — GEN_POS_006_POSIB (POS-IB-01)

โครงเดียวกับ POSOB: ชำระครบ → wait; ไม่ครบ → new1 → auto approve → wait1 → wait → Send active / Void cancel
แบบฟอร์ม: POSG701 เอกสารรับซื้อคืน, POSG714 ใบส่งของ (ทองเก่า)/ใบสำคัญรับ; ทะเบียน POSG302 "สมุดค้าของเก่า"

### 3) วงจรขายฝาก (Consignment / pawn)

```
รับขายฝาก POSIB [POS-IB-02] ─► เพิ่มต้น POSIB [POS-IB-06] ─┐
        │                       ลดต้น+ต่อสัญญา POSIB [POS-IB-07] ─┤
        │   รับค่าตอบแทน/ต่อสัญญา POSIBU ─► RV (API_POSIBU) ◄──────┘ (วนได้)
        ▼
   ┌── ไถ่ถอนสิ้นสุด POSIB5 [POS-IB-05]   (GEN_POS_007_POSIB5)
   └── ริบสินไถ่ POSIB5 [POS-IB-08]  ← เมื่อเกินกำหนดไถ่ถอน (รายงาน POSG406/417)
```
1. ทุกขั้นเป็นเอกสาร POS (POSIB/POSIB5/POSIBU) แยกด้วย movementtype — สัญญาและประวัติเก็บในลูก consignmentitem / consignmenthistoryitem / adjustprincipalitm (ปรับเงินต้น)
2. GEN_POS_008_POSIBU: สร้าง → wait/new; confirm → success เมื่อมี PaymentItem และยอดชำระครบ; Send → active; Void → cancel
3. API_POSIBU [BTNC] "สร้างใบต่อสัญญาขายฝาก": เช็ค `redposvariable` → wait หรือ new; [10] "ส่ง data interface" new→wait1; [2] auto จาก wait/wait1 → predefine `POS_CreateRVByPOSIBU` สร้าง RV (เข้า GEN_FI_006_RV สถานะ success) → POSIBU active
4. GEN_POS_007_POSIB5: wait → confirm active หรือ cancel ตาม flow_refdocno ของเอกสาร
5. ภาษี: รายงาน POSG420 ภาษีค่าตอบแทนขายฝาก (ภาษีธุรกิจเฉพาะ)
6. อัตราค่าตอบแทน: master Consignmentgoldconfig (ไม่พบ BP อ้างถึง)
- ข้อจำกัดหลักฐาน: เงื่อนไขใน GEN_POS_006/007/008 เช็คเฉพาะ `POS-IB-01` — ไม่พบ BP ที่เช็ค POS-IB-02/05/06/07/08 เลย สถานะของเอกสารขายฝากจึงน่าจะถูกตั้งโดยแอป POS เอง (อนุมาน)
- API_SD_007_Forfeit(_NEW) [BTNC]: GI ผ่าน API (ตรวจ serial) → DC → GR (`Create_GR_FORFEIT_API` → GEN_MM_001_GR) — ชื่อ Forfeit = ริบ แต่ไม่พบหลักฐานว่าใช้กับขายฝากทอง

### 4) ออมทอง / ออมทองพิเศษ / ผ่อนทอง

1. หน้าร้าน: POSOB POS-OB-GS (ออม), POS-OB-GW (ถอน), POS-OB-SGW + RV-24 (รับงวด, `internal_refdocno = rv_specialfrugal`) + PV-24 (จ่าย) สำหรับออมทองพิเศษ; แบบฟอร์ม POSG715 "ออมทองพิเศษ (12 ครั้ง)"
2. เอกสาร GS — GEN_GS_001_Goldsaving:
   - สร้าง → auto: `GEN_GS_001_Goldsaving_CONFIRM_DOC` = Y → wait; ไม่ใช่ Y และ `GoldSavingFunction.checkStockGoldsavingPost` ผ่าน → success
   - wait → ยืนยัน (เช็ค checkStockGoldsavingPost) → success; แก้ไขวน wait
   - success: `FT_19_09_01_GoldsavingProcedurePost` (Postgoldsaving + Postgoldsavingcompany ผ่าน GSU/GSCU) + `FT_48_06_20_CreateGltx_GS_wildfly` (GL)
   - ความสัมพันธ์ระหว่าง GS กับ POSOB ออมทองไม่พบในหลักฐาน
3. ผ่อนทอง: มีแค่รายงาน POSG503 / GS12 "รายงานชำระเงินผ่อนทอง" และ master Goldinstallmentconfig — **ไม่พบ BP/เอกสารผ่อนทองเฉพาะ**

### 5) งานสั่งทำ และ ปิดสิ้นวัน

- งานสั่งทำ: ใช้ OB มาตรฐาน movementtype OB-17 (รายงาน POSG200–215 รับสั่งทำ/รับสินค้า/ส่งมอบ/ค้างส่ง) — ไม่มี BP เฉพาะ
- ปิดสิ้นวัน GEN_SD_008_POSDayend (PDE): สร้าง (`GEN_SD_Update_POSDayend`) → auto: ไม่มีส่วนต่าง (diff_cash/diff_creditcard/diff_other = 0) → success, มีส่วนต่าง → wait → ยืนยัน success; ทั้งสองทางเรียก `FT_32_01_09_Create_AR7_From_PDE`, `FT_31_01_08_Create_AP7_From_PDE`, `GEN_SD_Create_QR_From_PDE`
- OB สำหรับ POS ทั่วไป: GEN_POS_002_Outbound (VG `GEN_SD_002_CONFIRM_OB`, `GEN_SD_002_OUTBOUND_AUTO_TSR`, `GEN_SD_002_Check_Tolerance`) และ POS_002_Outbound (POS-OB-01 → new, POS-OB-02 → new1 "ทำใบ Update OB"; active → active1 → waitstate "สร้าง RV"); _UPDATE รับต่อจาก SO (edge `GEN_SD_001 -> GEN_POS_002_Outbound_UPDATE`)

### 6) เปิดบัญชีเทรด: KYC → วงเงิน — GEN_GGW_KYCCorporaTion(_2level) → GEN_GGW_CUSTOMERMargin*

```
KYC new ─auto─► wait (VG _confirm=Y) ─อนุมัติ─► active (margin_type=margin) | active1 (อื่น ๆ)
           └──► active/active1 ทันที (VG ≠ Y)              └ unapprove
       2level: wait1 ─► wait2 ─► active/active1   (unapprove1/2)
KYC(active) ─► CMG / CMGG / CMGC / CMGS / CMGT  (process-graph: KYC → CUSTOMERMargin ทั้ง 9 BP)
```
1. ขั้นอนุมัติ KYC เรียก predefine:
   - `GEN_GGW_KYCCorporaTion_M_Register` — register, KYC, addAccountMargin, setDataFromO2O (ระบบ O2O ภายนอก)
   - `GEN_GGW_KYC_M_CreateBusinesspartner` — สร้าง Businesspartner + Manageuserauthen
   - `GEN_GGW_KYCCorporaTion_005_SendEmailandSMS`
2. CMG (GEN_GGW_CUSTOMERMargin): สร้างจาก KYC(active) → auto: VG `GEN_GGW_CUSTOMERMargin_confirm` = Y → wait (รออนุมัติ) / ไม่ใช่ → active1 ทันที; อนุมัติ → active1; ไม่อนุมัติ → cancel1; ยกเลิก → cancel; [5] waitstate "ปิดเอกสารจัดการวงเงิน" ที่ active1
   - ตอนเข้า active1 เรียก: `GEN_GGW_M_Margin_001_CreateCustomerTrader` (สร้าง/อัปเดต Traderpartner, BP O2O, ActiveAccMargin/USD), `…Margin_002_CreateTransaction` (สร้าง RV/GR/PV/GI → GEN_FI_006_RV / GEN_MM_001_GR / GEN_FI_002_PV / GEN_MM_002_GI หรือ GI_2LEVEL), `…Margin_003_APIMargin` (Topup/Withdraw MarginBuy/Sell), `GEN_GGW_WEBHOOK_DOCUMENT`
3. _2level: wait → (ระดับ 1) wait2 → (ระดับ 2) active2 + predefine ชุดเดียวกัน; ไม่อนุมัติ → unapprove1/unapprove2
4. _GOLD (CMGG, วงเงินทอง) และ _MONEY (CMGC, วงเงินเงิน): auto → wait1/active; อนุมัติระดับ 1 → wait2; ระดับ 2 → active (`…_GOLD_Approve` / `…_MONEY_Approve` — checkCMGIstatus); ไม่อนุมัติ → unapprove1/2 (`…_unApprove` — ล้าง Gr/Gi หรือ Rv/Pv items)
5. _Group: [4] "แยกส่งไปจัดการตามกลุ่ม" wait → wait1 (`GEN_GGW_M_CUSTOMERMarginGroup_createCMGI` สร้าง CMGC/CMGG ลูกเข้า BP MONEY/GOLD); [5] waitstate "รออนุมัติตามกลุ่ม"; [8] auto จาก wait2 "เมื่ออนุมัติครบทุกกลุ่ม" → active/active3/cancel1; [9] auto active → active2 + predefine Margin_001–003 + webhook
6. _Special (CMGS "เปิดวงเงินตามราคาตลาด") / _Special_2level: → active + `GEN_GGW_M_CMG_Special_002_UpdateTraderPartner` (Topup/Withdraw BUY/SELL)
7. _Temporally (CMGT "เพิ่มวงเงินชั่วคราว") / _2level: → active + `GEN_GGW_M_CMG_Temporally_001_UpdateTraderPartner` (TopupBUY/SELL); [7] waitstate "ตัดวงเงินชั่วคราวครบ"
8. แก้ข้อมูลลูกค้า: GEN_GGW_Edit_CustomerInfo (ECS) — VG `_confirm` → wait/active; predefine `GEN_GGW_M_Edit_CustomerInfo_updateBusinesspartner` (BP + Traderpartner + Manageuserauthen)
9. ช่องทางขาย GGW: GEN_GGW_001_QUOTATION (QT: auto→wait + `GEN_GGW_M_001_CreateProspect`; Approve→success; ยกเลิก→cancel), GEN_GGW_002_CREATEBUSINESSPARTNER (CBP: auto → success เสมอ เพราะเงื่อนไขเขียนตาย `(false);;(true)` + CreateProspect/CreateBusinesspartner)
10. ลูกค้าหน้าร้าน: CR_001_KycCustomer (KC new → auto wait/success → success; TaxinvoiceinfoFacade.update), PDPA_Customer (PDC เหมือนกัน), UserAgreementRegister (UAR create อย่างเดียว)

### 7) คำสั่งซื้อขายผ่าน API — API_GoldTrade_* / API_MatchOrder_* / API_GOLDX_CUSTOMER_*

```
PO (ลูกค้าขายทองให้บริษัท — อนุมาน) ─auto─► PO active + สร้าง DC ─► DC ─► AP1/AP7 ─► (GOLDX) GR_C ─► (PV)
SO (ลูกค้าซื้อทองจากบริษัท — อนุมาน) ─auto─► SO active + สร้าง DC ─► DC ─► AR1/AR7 ─► (GOLDX) GI_C ─► (RV)
```
1. ทุก BP: [1] สร้าง PO/SO ผ่าน API → [2/3] auto สร้าง Doccontrol (DoccontrolFacade.create + createPIImportDI) → PO/SO active
2. รุ่นเดิม (ไม่มี _NEW): DC(new) → predefine สร้าง AP/AR (`GoldTrade_API_Create_AP1_From_PO`, `…AP7_From_PO`, `…AR1_From_SO`, `…AR7_From_SO` หรือ `MatchOrder_API_Create_AP1_From_PO` / `…AR1_From_SO` ที่อัปเดต settlement บน PO/SO) → DC wait → auto ยืนยัน AP/AR (ตามค่า BP flow `confirmAP1`/`confirmAR1`/`confirmAR7` ของ GEN_FI_005_*) → DC active1/success
3. รุ่น _NEW: DC(new1) → สร้าง AP/AR → **หยุดที่ DC wait** ("รอยืนยันใบบันทึกเจ้าหนี้/ลูกหนี้") — ยืนยันต่อจากภายนอก
4. _Deposit (GoldTrade PO_AP1): หลัง AP1 → `GoldTrade_API_Create_GI_From_PO_Deposit` "ใบเบิกสินค้ารับฝาก" (→ TRADE_MM_001_GI) → `GoldTrade_API_Create_IB_From_PO_Deposit` (→ GEN_PC_005) → DC success; รุ่น _NEW รอที่ DC active2 ก่อนสร้าง IB
5. API_GOLDX_CUSTOMER_PO_AP1_NEW / _SO_AR1: นอกจาก AP1/AR1 ยังสร้าง GR/GI ฝั่งลูกค้า (`GOLDX_TRADE_M_002_CREATE_GR_C` → GEN_MM_001_GR, `GOLDX_TRADE_M_001_CREATE_GI_C` → GEN_MM_002_GI)
6. _PV_NEW / _RV_NEW: DC active1 → `Create_PV_From_AP_API_GoldxNetting` / `Create_RV_From_AR_API_GoldxNetting` → DC active2 → auto success
7. **ยกเลิกการจับคู่** API_MatchOrder_PO_AP1_UNDO / SO_AR1_UNDO: สร้าง DC → เช็ค `GoldtradeFunction.checkUndoMatching_byRefdocno` → ผ่าน: `MatchOrder_API_UPDATE_AP1_UNDO` / `AR1_UNDO` (ย้อน/ยกเลิก posting), `…_UNDO_GLTX` (reverse Gltx/APU/ARU), `MatchOrder_API_UPDATE_OLD_STATUS` → DC wait1 → `MatchOrder_API_UPDATE_PO_UNDO` / `SO_UNDO` (PO/SO → cancel) → DC success/success1; ไม่ผ่าน → DC wait
8. API_GoldTrade_Sellstock: GTS new → success เสมอ (เงื่อนไข `(false)` ทำให้ไม่เคยไป wait) — ไม่มี predefine
- ป้าย [BTNC] บน API_GoldTrade_* เป็น industry-sector ใน XML ไม่ได้บอกว่าเป็นของลูกค้า BTNC จริง (ไม่ยืนยัน)
- API_CAPP_VENDOR_PO_AP1_PV ก็เรียก `GoldTrade_API_Create_AP1_From_PO` + `NAPP_TRADE_001_CREATE_PV` (ใช้ซ้ำข้ามโมดูล)

### 8) พอร์ตทองลูกค้า — GEN_GOLDX_001_GAS / _GDS / _GPS

```
GR (GEN_MM_001_GR_NEW) ──► GAS ใบทองฝาก / GDS ใบทองหลักประกัน
GI (GEN_MM_002_GI*)    ──► GAS / GDS (ฝั่งตัดออก)
RV (GEN_FI_006_RV)     ──► GPS ใบทองชำระแล้ว      OB (GEN_SD_002_Outbound) ──► GPS
GAS/GDS/GPS new ─auto─► success (VG _CONFIRM_DOC ≠ Y) | wait ─► success   → Post* + webhook
```
1. ทั้งสาม BP โครงเดียวกัน: auto ตาม `GEN_GOLDX_001_<X>_CONFIRM_DOC` → success หรือ wait; success เรียก `FT_19_12_01_<Goldavastock|Golddepstock|Goldpaidstock>ProcedurePost` (posting ผ่าน GASU/GDSU/GPSU → Postgoldavastock/Postgolddepstock/Postgoldpaidstock) + `GEN_GGW_WEBHOOK_DOCUMENT`
2. ต้นทางอัตโนมัติ: GR: `FT_19_09_01_CreateGoldavaGASProcess`, `…CreateGolddepGDSProcess`; GI: เวอร์ชัน …ProcessGI; RV: `FT_19_09_01_CreateGoldpaidGPSByRv` (→ `PluginControllerFacade.GEN_TRADEX_Create_GoldPaidStockByRv`); OB: `FT_19_09_01_OB_CreateGoldpaidGPSProcess`
3. GR/GI ยังอัปเดต Traderpartner (`GEN_GGW_M_GR_UpdateCustomerTrader` + webhook "UpdatePortGoldAvailible"; `GI_UpdateCustomerTrader`, `GOLDX_TRADE_M_004_GI_Webhook_UpdatePortGoldPaid`)

### 9) โอนทอง — GEN_GOLDX_002_TransferStock (TSO)

1. สร้าง → [3] auto → wait2 → [4] auto `TRADEX_CreateGI_From_Transfer` (ตรวจสถานะสต็อกด้วย `KYCCorporation.F16_01_CheckStockStausByModels_TSO`) ผ่าน → active2 / ไม่ผ่าน → wait
2. wait → [6] ยืนยัน → wait3 → วนกลับ [3]; [8] ยกเลิก → cancel
3. active2 → [5] auto `TRADEX_CreateGR_From_Transfer` → active3 → [7] waitstate "รับเข้าสำเร็จ"
4. ต้นทางอัตโนมัติ: `GOLDX_TRADE_M_006_CreateTSO_From_IB/OB/RV/PV` เมื่อ movementtype อยู่ใน VG `MOVEMENTTYPE_IB_TRADEX_CREATETSO` / `MOVEMENTTYPE_OB_TRADEX_CREATETSO` (GEN_PC_005 flow 8 เรียก CreateTSO_From_IB)

### 10) Netting — GEN_GGW_NettingTrade (NTG)

```
new ─[2] Marketing─► active (VG ≠Y) | wait ─อนุมัติ─► active / ไม่อนุมัติ─► unapprove
active ─[6] Account─► active1 | wait1 ─► active1 / unapprove1     (UNLOCK)
active1 ─[10] Management─► wait2 | active2 (buy_unpaid>0) | active3
wait2 ─[11] อนุมัติ─► active2 | active3 | success_rv | success_pv   + สร้างเอกสาร
success_rv/active2: waitstate "รอรับเงินครบ"   success_pv/active3: waitstate "รอชำระเงินครบ"
success_rv ─[14] คืนวงเงิน RV (auto)─► success
```
1. VG: `GEN_GGW_NettingTrade_Marketing_confirm`, `_Account_confirm`, `_Management_confirm`; ขั้น Account เรียก `GEN_GGW_NETTING_M_007_UNLOCK`
2. ปลายทางขึ้นกับ sell_unpaid_amount, buy_unpaid_amount, interest_rate_amount (เงื่อนไขยาว ถูกตัดในข้อมูลที่ดึง)
3. Management อนุมัติเรียก:
   - `GEN_GGW_M_NETTING_015_CREATE_AR7_INTEREST` → AR7 ดอกเบี้ย (GEN_FI_005_AR7)
   - `…_001_CREATEDOC` → SO/PO/RV/PV (เข้า API_GOLDX_CUSTOMER_SO_AR1_RV_NEW, API_GOLDX_CUSTOMER_PO_AP1_PV_NEW, GEN_FI_006_RV, GEN_FI_002_PV)
   - `…_004_DOC_CASHBALANCE` → RV/PV cash balance
   - `…_016_CREATE_IB_OB` → IB (GEN_PC_005) / OB (GEN_SD_002_Outbound); เรียกซ้ำตอน [14] คืนวงเงิน
4. ไม่อนุมัติทุกระดับเรียก `GEN_GGW_M_NETTING_014_UNRESERVE_INTERESTRATE`
5. ป้อนกลับ: RV/PV อัปเดต NTG ผ่าน `GEN_GGW_M_NETTING_002_RVUpdateNTG` / `003_PVUpdateNTG` (ใน GEN_FI_006_RV / GEN_FI_002_PV) — process-graph: NTG → GEN_FI_002_PV, GEN_FI_006_RV

### 11) ดอกเบี้ย — GEN_GGW_InterestRateCalculation (IRC), GEN_GGW_OverdueOrder (VOR), _AP7 (VOR1)

- IRC: new → auto wait/active (VG `_confirm`) → ยืนยัน active; ไม่มี predefine/ปลายทาง
- VOR (ลูกค้าผิดนัด): new → auto wait/active → ยืนยัน active → [6] waitstate "ตั้งหนี้" → AR7 (edge `GEN_GGW_OverdueOrder -> GEN_FI_005_AR7`)
- VOR1 (vendor): เหมือนกัน → AP7 (edge `-> GEN_FI_001_AP7`)

### 12) ขายสต็อก — GEN_GGW_SellStock (GTS)

```
new ─[3] auto (updateAP1)─► wait1 (VG confirm_1=Y) ─[5]─► wait  | wait (≠Y)
wait ─[4] สร้าง GI (AVA)─► wait_gi (รอยืนยัน GI) | active
active ─[7] สร้าง OB (GOLDPAID)─► wait_OB (รอยืนยัน OB) | active1
active1 ─[9] สร้าง IB (GOLDPAID)─► success
```
- predefine: `GEN_GGW_SellStock_M_001_updateAP1`, `_002_createGIAVA` (→ GEN_MM_002_GI, เมื่อ VG `_waitGIava`=Y และ goldava_qty>0 จะรอ), `_003_createOBGoldpaid` (→ GEN_SD_002_Outbound, VG `_waitOBgoldpaid` + มี GoldpaidItem), `_004_createIBGoldpaid` (→ GEN_PC_005)

### 13) รับทองฝาก/ค้ำประกัน — TRADE_MM_001_GD → TRADE_MM_001_GI

1. GD สร้าง (PluginControllerFacade.Update_Macost_from_GR) → auto: VG `TRADE_MM_001_GD_CONFIRM_1` = Y → wait ไม่เช่นนั้น active1; ทุกขั้นเรียก `GEN_MM_FTM_003_Update_Handling_Quantity_GD`
2. active1/active2 → auto: `TRADE_MM_001_GI_CONFIRM_2` = Y → active (รออนุมัติ) / ไม่ใช่ → success; อนุมัติ → success / ไม่อนุมัติ → unapprove
3. GD success: `FT_19_04_01_StockProcedurePost_GR_GI`, `FT_19_04_01_StockCompanyProcedurePost_GR_GI`, `FT_48_06_17_CreateGltx_GD_wildfly`
4. GI สร้างจาก GD(success) (edge `TRADE_MM_001_GD -> TRADE_MM_001_GI`) → auto active1/wait (VG `TRADE_MM_001_GI_CONFIRM_1`, ยกเว้น movementtype ใน `…_NOT_CONFIRM1_MOVEMENTTYPE`) → ยืนยัน → active/success
5. GI success: `FT_48_06_02_CreateGltx_GI`, `Update_Cost_From_GR_GI_Trade`, `changestate_for_GI_success_Trade`, `Update_GD_By_GI` (ปิด GD) + webhook (flow 10)

### 14) GEN_MW — ระบบของาน/ส่งงาน (ไม่เกี่ยวกับทองหรือกระเป๋าเงิน)

| BP | Flow |
|---|---|
| GEN_MW_InternalJobRequest | IJQ ของานอื่น + Approve (รับทราบ) → แจ้งเตือน → [5] ส่งงาน IJD + Approve → [7] รับงาน (อัปเดต IJQ) → waitstate; IJA "ของานเพิ่มเติม" |
| GEN_MW_JobRequest | JQI ของานภายใน → [3] ส่งงาน JDI + Approve → [5] รับงาน → waitstate; JAI ของานเพิ่ม |
| GEN_MW_JobTrack | JB ทะเบียนคุมงาน(โปรเจค) active → JQ ของาน / JS เปลี่ยนสถานะโปรเจค (Approve) → JQ → JD ส่งงาน (Approve) → รับงาน; Notify JB/JQ; JA ของานเพิ่ม |
| GEN_MW_JobTrack2 | เหมือน JobTrack แต่ "เปลี่ยนสถานะงาน" และไม่มี Notify |

รายงานที่ใช้ชุดนี้: `ngg/*` (11 ตัว — ใบของานเกินกำหนด, leadtime เทียบ SLA, สถานะทะเบียนคุมงาน) → น่าจะเป็นของลูกค้า NGG (อนุมาน)
logic "money wallet" จริงอยู่ใน predefine ของ RV/PV: `GEN_GGW_M_RVPV_WALLET_BY_RECEIVEMETHOD` (`KYCCorporation.checkRVPVMoneywallet`), `GOLDX_TRADE_M_007` TOPUP/WITHDRAW_CASHBALANCE

### 15) BP อื่นที่เกี่ยวข้องบางส่วน (หลักฐานไม่พอจะผูกกับทอง)

| BP | สรุป | สถานะหลักฐาน |
|---|---|---|
| SCL_001_CREATE | SCL new → confirm (wait/…) → confirmbyuser | ใช้กับ serial ทั่วไป |
| API_SD_007_Forfeit(_NEW) [BTNC] | GI API (checkSerial_post) → DC → GR "Create_GR_FORFEIT_API" | ชื่อสื่อถึงการริบ ไม่ยืนยันว่าเป็นทอง |
| API_PC_002_INB2_2(_NEW) [BTNC] | IB API → DC → AP → PV → RV (`Consign_Increase_Decrease_Create_PV`) | consignment ทั่วไป ไม่ยืนยันว่าเป็นทอง |
| API_SD_*_Deposit / _dealer [BTNC] | SO/OB API → DC → AR → RV | "Deposit" น่าจะ = มัดจำ ไม่ใช่ฝากทอง (อนุมาน) |
| CLT (38 BP) | doc-control ทั่วไป | ไม่มีส่วนเฉพาะทอง |

---

## เชื่อมกับโมดูลอื่น

**จาก process-graph (ลูกศรข้าม BP ที่ยืนยันได้)**
- GEN_GGW_KYCCorporaTion / _2level → GEN_GGW_CUSTOMERMargin ทั้ง 9 BP (KYC)
- GEN_GGW_NettingTrade → GEN_FI_002_PV, GEN_FI_006_RV (NTG)
- GEN_GGW_OverdueOrder → GEN_FI_005_AR7 (VOR); _AP7 → GEN_FI_001_AP7 (VOR1)
- TRADE_MM_001_GD → TRADE_MM_001_GI (GD)
- GEN_SD_001 → GEN_POS_002_Outbound_UPDATE (SO)

**จาก predefine (สร้างเอกสารข้ามโมดูลอัตโนมัติ — ไม่อยู่ใน process-graph)**

| ต้นทาง | สร้าง/อัปเดต | ปลายทาง BP |
|---|---|---|
| CMG (Margin_002) | RV, GR, PV, GI | GEN_FI_006_RV, GEN_MM_001_GR, GEN_FI_002_PV, GEN_MM_002_GI(_2LEVEL) |
| NTG | AR7, SO, PO, RV, PV, IB, OB | GEN_FI_005_AR7, API_GOLDX_*_NEW, GEN_FI_*, GEN_PC_005, GEN_SD_002_Outbound |
| PO/SO (API) | DC, AP1/AP7, AR1/AR7, GR_C, GI_C, PV, RV, GI(Deposit), IB(Deposit) | GEN_FI_005_*, GEN_MM_*, TRADE_MM_001_GI, GEN_PC_005 |
| GTS | GI(AVA), OB, IB (GOLDPAID) | GEN_MM_002_GI, GEN_SD_002_Outbound, GEN_PC_005 |
| GR / GI / RV / OB | GAS, GDS, GPS | GEN_GOLDX_001_* |
| IB / OB / RV / PV | TSO | GEN_GOLDX_002_TransferStock |
| POSIBU | RV | GEN_FI_006_RV |
| PDE | AR7, AP7, QR | GEN_FI_*, (QR) |

**hook ทองที่ฝังอยู่ใน BP มาตรฐาน** (เอกสารพวกนี้อยู่โมดูลอื่น แต่ทำงานทองด้วย)
- GEN_FI_006_RV: CreateGoldpaidGPSByRv, ReturnMarginSell (อัปเดต ggwcustomermargin), RV_TOPUP_CASHBALANCE, Netting RVUpdateNTG, `GoldTrade_API_M_Netting_Create_OB`, CreateTSO_From_RV, RVPV_WALLET_BY_RECEIVEMETHOD, WEBHOOK
- GEN_FI_002_PV: ReturnMarginBuy, PV_WITHDRAW_CASHBALANCE, PVUpdateNTG, Netting_Create_IB, CreateTSO_From_PV, Margin_004_UnApprove_PV_GI, wallet, WEBHOOK
- GEN_MM_001_GR_NEW/loadtest: UpdateCustomerTrader, CreateGolddepGDS, CreateGoldavaGAS
- GEN_MM_002_GI/_2LEVEL/_NEW/_loadtest: GI_UpdateCustomerTrader, GI_Webhook_UpdatePortGoldPaid, GDS/GAS ProcessGI, WEBHOOK
- GEN_PC_005 (IB) flow 8: CreateTSO_From_IB + WEBHOOK; GEN_SD_002_Outbound: OB_CreateGoldpaidGPSProcess
- GEN_FI_011_ARUpdate / GEN_FI_012_APUpdate: WEBHOOK
- `GEN_GGW_WEBHOOK_DOCUMENT` ส่ง webhook สำหรับ CMG, GI, GR, IB, OB, PV, RV, GAS, GDS, GPS, APU, ARU (ปลายทาง = backend แอป, อนุมาน)
- VG `ERP_SERVER_TRADER` ปรากฏใน predefine ทองหลายตัว (น่าจะเป็นสวิตช์ว่าเครื่องนี้เป็น trader server หรือไม่ — อนุมาน)

---

## ผลต่อสต็อก/บัญชี

| เอกสาร | สต็อก | บัญชี/ledger | หลักฐาน |
|---|---|---|---|
| GAS / GDS / GPS | ไม่แตะสต็อกคลัง แต่ post ledger พอร์ตลูกค้า Postgoldavastock / Postgolddepstock / Postgoldpaidstock | ไม่มี GL | FT_19_12_01_* |
| GS ออมทอง | — | Postgoldsaving + Postgoldsavingcompany + **GL** (FT_48_06_20 → Gltx) | BP GEN_GS_001 |
| GD รับฝาก-ค้ำประกัน | **post สต็อก** (StockProcedurePost_GR_GI + StockCompany) | **GL** (FT_48_06_17) | TRADE_MM_001_GD |
| GI (TRADE) | ปรับต้นทุน (Update_Cost_From_GR_GI_Trade) | **GL** (FT_48_06_02) | TRADE_MM_001_GI |
| GR/GI/IB/OB/RV/PV ที่ถูกสร้างจาก CMG/NTG/GTS/API | ตามเอกสารมาตรฐาน (อนุมาน) | ตามเอกสารมาตรฐาน (อนุมาน) | predefine ปลายทาง |
| MatchOrder UNDO | ย้อน posting AP1/AR1 | reverse Gltx/APU/ARU | `…_UNDO`, `…_UNDO_GLTX` |
| CMG / CMGS / CMGT | — | วงเงินใน Traderpartner (ไม่ใช่ GL) + เงิน/ทองผ่าน RV/PV/GR/GI | Margin_001/003, CMG_* |
| POSOB / POSIB / POSIB5 / POSIBU | **ไม่พบ posting ใน BP POS** | ไม่พบ GL ใน BP POS; POSIBU → RV, PDE → AR7/AP7/QR | GEN_POS_*, API_POSIBU, GEN_SD_008 |

- การตัดสต็อก/ลงบัญชีของการขายหน้าร้านน่าจะทำผ่าน plugin ฝั่ง POS หรือเอกสาร OB/RV ที่สร้างภายหลัง ("สร้าง RV" ใน POS_002_Outbound) — ไม่พบหลักฐานตรง (อนุมาน)
- `FT_19_09_01_CreateGoldpaidGPSProcess` (สร้าง GPS โดยโหลด SO จาก RV) มีไฟล์ predefine แต่ไม่พบ BP ใดอ้างชื่อนี้ตรง ๆ

---

## รายงาน

**รายงาน POS ทอง (POSG, 90 ตัว — เมนู "รายงาน POS ทอง")**
- ขาย 100–117: รายการ/สรุปยอดขายตามจุดขาย-วันที่, บัตรเครดิต, โปรโมชั่น, คะแนนสะสม (105), เปลี่ยนคืน OB5 (106), โอนเงิน, ตามประเภท/กลุ่มสินค้า, ภาษีขาย (111, 112, 112-1 สนญ.), ยกเลิกรายการขาย (113)
- รับสั่งทำ 200–215: รับสั่งทำ, รับสินค้าสั่งทำ, ส่งมอบ, ค้างส่ง (OB-17) ทั้งรายการและสรุป
- รับซื้อคืน 300–306: รายการ/สรุปตามจุดขาย-วันที่, สมุดค้าของเก่า (302), ยกเลิก (303), ภาษีซื้อ (306)
- ขายฝาก 400–420: รับขายฝาก, เพิ่มต้น, ลดต้น+ต่อสัญญา, ไถ่ถอน, รับค่าตอบแทน, ค่าตอบแทนค้างชำระ, เกินกำหนดไถ่ถอน, ริบสินไถ่, ยกเลิก 3 แบบ, สรุปต่อประเภท (411–418), ประจำวัน (419), ภาษีธุรกิจเฉพาะ (420)
- ออมทอง 500–505: ลูกค้าออมทอง (+เบอร์โทร), ออมทองพิเศษ (+ประจำวัน), ชำระเงินผ่อนทอง (503), สรุป
- ปิดสิ้นวัน 600–602: รายรับ-จ่ายประจำวัน, Cashflow ประจำวัน, สรุป (super report รวมทุก movementtype ทอง)
- แบบฟอร์ม 700–715: ใบกำกับอย่างย่อ, เอกสารรับซื้อคืน, สัญญาขายฝาก (702), ใบเสร็จไถ่ถอน (703), ใบเสร็จค่าตอบแทน (704), ใบกำกับ/ใบเสร็จต้นฉบับ-สำเนา, รายการขายฝาก/ค่าตอบแทน/ไถ่ถอน/ริบ (707–710), ใบกำกับเต็มรูปทอง A5 (711–712), ใบเสร็จ (จำนำ) (713), ใบส่งของทองเก่า (714), ออมทองพิเศษ 12 ครั้ง (715)

**รายงาน POS รุ่นอื่นที่เป็นทอง**
- `report_erp_pos_new/*`: GS10–GS21 (ออมทอง/ผ่อนทอง), CON10–CON34 + CON-C1/C2 (ขายฝาก), BUY10–BUY21 + BUY-C1 (รับซื้อคืน) — ชุดเดียวกับ POSG รหัสเก่า
- POS10–POS23 (เมนู "รายงาน POS"): รับเข้า POS IB, รับคืน IB5, **รับดอกเบี้ยจำนำ POS IBU**, ขาย POS OB; `report_erp_pos/*` POS30–POS43 ชุดเดียวกันรุ่นเก่า
- POSS105 ราคาทอง Company Price; POSR reprint G-CPOSOB-IV-01-C, G-POSOB-16 (Void), G-POSOB-20-C

**เทรดทอง**
- TDX (TradeX, 34 ตัว — เมนู "รายงาน TradeX"): เจ้าหนี้/ลูกหนี้ overdue-due (AP/AR 01–03), ฝากถอนทองประกัน (CL-01) / เงินหลักประกัน (CL-02), วงเงินพิเศษ CMGS (CM-01), วงเงินชั่วคราว (CM-02), Goldpaid (CM-03), Gold Available (CM-04), Customer/Company Portfolio (CR-01/02), template upload PO/SO (CR-03/04), ลูกค้าส่งมอบทอง (IB-01), คลัง Gold trade (MM-01), กระทบยอดคลังกับ wallet (MM-02..04), ส่งมอบทองคำ (OB-01), จ่ายค่าทอง/Netting (PV-01/02), รับชำระ/Netting/ลูกหนี้ Netting ค้าง (RV-01..03), Trading report, account status, gold withdraw, Netting report, Sell Stock, Free Margin, KYC status (TC-01..08)
- NGT GT01–GT47 (27 ตัว) และ `report_trade/*` (25 ตัว ชุดเดียวกัน): Portfolio, รับ/จ่ายเงิน (Gold paid), ฝาก/ถอน Margin เงิน, AR/AP/SO/PO aging-due-overdue, Goods Receive/Deposit/Delivery/Withdraw, GD ฝาก/ค้ำประกัน (GT34), Cashflow, Net settlement, Account status, Overdue, Trading report, Trade result
- GOX: รายงานการแลกทองรูปพรรณ (`GOX/GW/01`)
- GGW: GGW-LD-01 การติดต่อประจำวัน, GGW-LD-02 รายชื่อลูกค้าตามผู้รับผิดชอบ (เชิง CRM)

**เฉพาะลูกค้า**: MAE-IB-A01 แบบฟอร์มสัญญาขายฝาก (แม่ดำ), MAL-MM-A01 สต็อกสินค้า (Photo), NGG-CR/MM (ยอดขาย POS, ARM, RV, OB, OB5, ราคาขาย, GR/GI, POS Taxinvoice, Inventory photo), `ngg/*` 11 ตัว (งาน GEN_MW)
**ตรวจสอบ Doccontrol**: DC-A01..A05 (ตรวจ DC, DC AR4/AR5, ราคา OB/OB5, AR4/AR5)

---

## ข้อสังเกตสำหรับ ERP ใหม่ (ความเห็น)

1. **แยกเป็น vertical/plugin ไม่ใช่ core** — ทั้ง POS ทองและเทรดทองฝังเข้าไปใน BP มาตรฐาน (RV/PV/GR/GI/IB/OB มี hook ทองนับสิบตัว) ทำให้ลูกค้าที่ไม่ขายทองก็แบก logic นี้ ควรออกแบบ extension point (event/hook) ใน core แล้วให้โมดูลทองลงทะเบียนเอง
2. **แยกสองผลิตภัณฑ์**: (ก) Gold Retail POS (ขาย/ซื้อคืน/ขายฝาก/ออม/สั่งทำ) กับ (ข) Gold Trading Platform (KYC/margin/order/netting/portfolio) — ผู้ใช้ กฎหมาย และรอบการทำงานต่างกันมาก ของเดิมปนกันผ่าน Doccontrol และ webhook
3. **ขายฝากควรเป็น "สัญญา" เป็น entity หลัก** (เงินต้น, วันครบกำหนด, อัตราค่าตอบแทน, สถานะ: เปิด/ต่อ/ไถ่ถอน/ริบ) แทนการไล่ movementtype ของเอกสาร POSIB หลายใบ — ของเดิม BP ไม่ตรวจ movementtype ขายฝากเลย กฎทั้งหมดอยู่ในแอป POS ซึ่งตรวจย้อนยาก; ต้องรองรับ ภาษีธุรกิจเฉพาะของค่าตอบแทน และแบบฟอร์มสัญญาตามกฎหมาย
4. **ออมทอง/ผ่อนทอง**: ของเดิมมีสองทาง (POSOB POS-OB-GS/SGW + RV-24 กับเอกสาร GS ที่ post ledger) โดยไม่เห็นความเชื่อมโยง และผ่อนทองไม่มีเอกสารเลย — ใหม่ควรมี "บัญชีออม/ผ่อน" entity เดียว พร้อม ledger รายลูกค้า (ยอดเงิน/น้ำหนักสะสม)
5. **ราคา**: มี master ราคา 6 ตาราง (Companyprice, Associatefeedprice, Goldassociationprice, Configfeedprice, Markupfeedprice, Goldtraderprice) ซ้ำซ้อน — ยุบเป็น price feed + markup rule + price snapshot ต่อเอกสาร (เพื่อ audit ราคาที่ขายจริง)
6. **พอร์ตลูกค้าเทรด**: GAS/GDS/GPS + Post* + Traderpartner items คือ sub-ledger ทองรายลูกค้า — เก็บแนวคิดไว้ แต่ทำเป็น ledger ตารางเดียว (ประเภท: available/margin/paid) แทน 3 เอกสาร × 3 update-doc × 3 post-table
7. **Doccontrol + _NEW/_UNDO** เป็น saga ที่ทำด้วย workflow state — ERP ใหม่ควรใช้ orchestration/transaction ที่ชัด (idempotent API, outbox สำหรับ webhook) และมี undo ที่ออกแบบตั้งแต่ต้น
8. อนุมัติหลายระดับซ้ำ (_2level ทุกเอกสาร) → ใช้ approval engine กลาง
9. **GEN_MW ไม่ควรอยู่ในโมดูลทอง** — เป็นงาน Job/Project tracking ทั่วไป ย้ายไปกลุ่ม Workflow/Project

---

## ช่องว่าง/ยังไม่ยืนยัน

- ข้อมูล UAT ของเอกสารทองเกือบทั้งหมด = 0 แถว (มีแค่ POSIB/POSOB 5, DC 5, UAR 4, Companyprice 181) → พฤติกรรมจริงยืนยันไม่ได้
- ความหมาย movementtype POS ถอดจากชื่อรายงาน/SQL เท่านั้น ยังไม่ได้เปิดตาราง movementtype และ `redposvariable`; การจับคู่ pos_variablegroupsave ↔ movementtype ขายฝากเป็นการอนุมาน
- BP POS บน 233 เช็คเฉพาะ POS-IB-01 / POS-OB-01 / POS-OB-05 — ไม่พบ flow ที่คุมสถานะขายฝาก (02/05/06/07/08), ออมทอง (GS/GW/SGW) — logic น่าจะอยู่ในแอป POS (ไม่ได้อ่านโค้ด)
- ไม่พบการ post สต็อก/GL ของ POSOB/POSIB ใน BP — ไม่รู้ว่าตัดสต็อกทองหน้าร้านที่ไหน
- ผ่อนทอง: มีแค่รายงานและ config ไม่พบเอกสาร/flow
- ความสัมพันธ์ GS (Goldsaving) กับออมทองหน้าร้าน POSOB ไม่พบ
- ทิศทางธุรกรรม PO = ลูกค้าขาย / SO = ลูกค้าซื้อ เป็นการอนุมานจากชนิดเอกสาร (AP+GR vs AR+GI)
- เงื่อนไขยาวหลายจุดถูกตัดในข้อมูลที่ดึง (Netting ปลายทาง, API GoldTrade confirm) — ต้องอ่าน XML เต็มถ้าจะลอกกฎ
- ค่าจริงของ VG (`*_confirm`, `_CONFIRM_DOC`, `ERP_SERVER_TRADER`, `MOVEMENTTYPE_*_TRADEX_CREATETSO`) ไม่ได้เปิดดู
- ปลายทาง webhook / ระบบ O2O / backend แอป GoldX อยู่นอก ERP ไม่ได้สำรวจ (ตามบันทึกโปรเจกต์ แอป GoldX มี backend แยกเช่น moneywallet — ไฟล์นี้ครอบคลุมเฉพาะฝั่ง ERP)
- ป้าย [BTNC] บน API_GoldTrade_*/API_POSIBU เป็นค่า industry ใน XML ไม่ได้ยืนยันว่าเป็นลูกค้า BTNC
- API_SD_007_Forfeit, API_PC_002_INB2_2 (Consign), API_SD_*_Deposit — ยังไม่ยืนยันว่าเกี่ยวกับทอง
