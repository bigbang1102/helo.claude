# CRM — ลูกค้าสัมพันธ์ / สินเชื่อ-อสังหา / PDPA

โมดูล CRM ของ red ERP ไม่ใช่ก้อนเดียว แต่เป็น "หลายรุ่นซ้อนกัน" ที่ทำให้ลูกค้าแต่ละรายในช่วงต่างๆ:
(1) CRM ขายทั่วไปชุด `AD_00x` (Lead, Contact Activity, Schedule, Campaign Social) ที่ใช้กับ Auto Dealer/TTN/BTNC,
(2) CRM สินเชื่อ-อสังหารุ่นเก่า (`CRM_LOAN2`, `CRM_Loan`, `SUN_CRM_LOAN`, `SUN_CRM_PRELOAN` + เอกสาร `Form*`, `Suninterloan1..11`, `*inter`) ที่ทำให้ลูกค้า SUN (และน่าจะเป็นธุรกิจนายหน้าสินเชื่อ/อสังหา),
(3) เอกสารสินเชื่อ SUN รุ่นใหม่ `GEN_SUN_00x` และ (4) PDPA/KYC/ข้อมูลลูกค้าแอป (Taxinvoiceinfo, Registercustomer, Banner/FAQ)
ข้อมูลจำนวนแถวมาจาก DB UAT (ข้อมูล ณ 2026-12-18) ซึ่งเกือบทั้งหมดเป็น 0 แถว ใช้ดูโครงสร้างได้ แต่ดูปริมาณการใช้จริงไม่ได้

## Master data

| เอกสาร | ชื่อไทย | ตาราง DB หลัก | ใช้ทำอะไร |
|---|---|---|---|
| Prospect | ลูกค้าเป้าหมาย | `prospectprospect` (53) + socialitem | รายชื่อลูกค้าเป้าหมาย (ปลายทางของ Campaign Social ผ่าน prospectitem) |
| Prospectinfo | ข้อมูลลูกค้าเป้าหมาย | `prospectinfoprospectinfo` (1) + materialitem | สินค้าที่ลูกค้าเป้าหมายสนใจ |
| Sunprospectinfo | Sun Prospect Info | `sunprospectinfosunprospectinfo` (19, 486 attr) | ข้อมูลลูกค้าเป้าหมายแบบละเอียดของ SUN [sun] |
| Suncriticalinfo | - | `suncriticalinfosuncriticalinfo` (0) | ข้อมูลสำคัญลูกค้า SUN (initial `GEN_SUN_INITIAL_SUNCRITICALINFO`) [sun] |
| Customerinter | ข้อมูลลูกค้า | `customerintercustomerinter` (0, 311 attr) | ทะเบียนลูกค้าสินเชื่อรุ่นเก่า สร้างอัตโนมัติจาก CUS_FORM (`CRM_TRACK_P_Customerinter_AutoCreate_From_CUSFORM`) |
| Prospectcustomerinter | ข้อมูลลูกค้า Prospect | `prospectcustomerinterprospectcustomerinter` (0) | ลูกค้า prospect รุ่นเก่าของ SUN_CRM_PRELOAN |
| Documentsuninter | ข้อมูล ระบุเอกสาร | `documentsuninterdocumentsuninter` (0) + itemrequest | รายการเอกสารที่ต้องขอจากลูกค้า (ใช้ใน Centercontactinter) |
| Maincustomerkey | maincustomerkey | `maincustomerkeymaincustomerkey` (4) + historyitem | กุญแจลูกค้ากลาง (มีหน้า `acewebservice/api/initial_maincustomerkey.jsp`) |
| Registercustomer | RegisterCustomer | `registercustomerregistercustomer` (1) + bankitem | ลูกค้าที่ลงทะเบียน (แอป) |
| Taxinvoiceinfo | ข้อมูลออกใบกำกับ (customerinfo) | `taxinvoiceinfotaxinvoiceinfo` (2) + productitem, shippingitem | ข้อมูลลูกค้าสำหรับออกใบกำกับ ถูก update โดย PDPA_Customer / CR_001_KycCustomer |
| Traderpartner | ข้อมูลลูกค้าเทรด | `traderpartnertraderpartner` (0) | ลูกค้าเทรดทอง (ของ GOLD แต่ชื่อคล้าย CRM — อยู่นอก scope) |
| Agency | ข้อมูลบริษัทลูกค้า | `agencyagency` (0) | บริษัทลูกค้า |
| Customersources | แหล่งที่มาของลูกค้า | ไม่มีตาราง | ประกาศ doc แต่ไม่มีตารางใน DB |
| Marketingchanel / Marketinggroup | ช่องทาง/กลุ่มการตลาด | `marketingchanel…` (10), `marketinggroup…` (6) | ที่มาของ lead |
| Occupation / Businesstype | อาชีพ / ลักษณะธุรกิจ | (18) / (6) | ข้อมูลประกอบลูกค้า |
| Communicationtype / Contacttype / Calltype | ประเภทการติดต่อ / การโทร | (10) / (16) / (0) | ใช้ใน Contact Activity (movementtype CAC-xx ใช้แยกประเภทด้วย) |
| Activityconfig / Activitygroup / Activitystep / Activitystatus / Activityinapp | ตั้งค่ากิจกรรม/กลุ่มขั้นตอน/ขั้นตอน/สถานะ | (5)+configitem / (10) / (21) / (1) / (0) | ขั้นตอนการติดตามลูกค้า; system param `CRM_ACTIVITY_CONFIG_CODE`=AC-001, `CRM_ACTIVITY_CONFIG_CREATE_TASK`, `CRM_ACTIVITY_CONFIG_SUCCESS` |
| Futureaction | งานที่ต้องทำต่อไป | `futureactionfutureaction` (4) | ตัวเลือก next action |
| Stepprocess / Stepcontact | กลุ่ม/รายละเอียดการดำเนินงาน | (0) / (0) | ขั้นตอนติดตามรุ่นเก่า |
| Campaign | ข้อมูล Campaign (SD) | `campaigncampaign` (1) + promotionitem | แคมเปญขาย (ผูกโปรโมชั่น) |
| Loantype | รูปแบบสินเชื่อ | `loantypeloantype` (6) | ประเภทสินเชื่อ |
| Loancontract | สัญญาเงินกู้ | `loancontractloancontract` (3) + interestrateitem, loanmovementitem | สัญญาเงินกู้ floor plan (TTN/Auto dealer) — ถูก update จาก RV/PV (ดูหัวข้อบัญชี) |
| Insurancetype / Insurancenotificationtype | รูปแบบประกัน / ประเภทการแจ้งประกัน | (6) / (4) | ใช้ใน Insurance / Financeandinsurance |
| Autodealerconfig | AutoDealerConfig | (1) | ตั้งค่าธุรกิจขายรถ [ttn/BTNC] |
| Satisfaction | แบบสำรวจความพึงพอใจ | `satisfactionsatisfaction` (6) | แบบสำรวจ (initial `GEN_SUN_INITIAL_SATISFACTION`) |
| Slaterms / Slatopic / Slavalue | SLA | (1)/(1)/(1) | SLA บริการ (initial `GEN_SUN_INITIAL_SLA*`) |
| Propertyconsignment | - | (0) | ฝากขายทรัพย์ (initial `GEN_SUN_INITIAL_PROPERTYCONSIGNMENT`) [sun] |
| Servicefee | ประเภทค่าบริการที่เรียกเก็บ | (0) | ค่าบริการสินเชื่อรุ่นเก่า |
| Pdpaagreement / Registeragreement | PDPA Agreement / RegisterAgreement | (3) / (3) | ข้อความยินยอม PDPA / ข้อตกลงสมัครสมาชิก (ใช้คู่ PDPA_Customer, UserAgreementRegister) |
| Supportinginfo / Supportinginfotype | ข้อมูลประกอบ | (1) / (1) | เอกสารแนบประกอบลูกค้า |
| Manageuserauthen | Manage Customer Authen | (0) | สิทธิ์ลูกค้าในแอป |
| Aboutus / Contactus / Faq / Banner / Bannerconfig / Feature | เนื้อหาแอปลูกค้า | (4)/(4)/(4)/(1)/(1)/(4) | content ของแอปลูกค้า (ไม่ใช่ CRM แท้ แต่จัดอยู่กลุ่มนี้) |

## เอกสาร Transaction และรหัสย่อย

| เอกสาร | รหัสย่อย | ชื่อไทย | ตาราง DB | rows UAT | หน้าที่ |
|---|---|---|---|---|---|
| Lead | LD | โอกาสขาย (Lead) | `leadlead` + materialitem, tradeitem, activitystatusitem | 2 | โอกาสขาย (AD_003_Lead) |
| Contactactivity | CAC | ประวัติการติดต่อ | `contactactivitycontactactivity` + attachitem | 3 | บันทึกการติดต่อ/ติดตามเรื่อง (AD_005) |
| Schedule | SCD | ตารางงาน | `scheduleschedule` | 0 | นัดหมาย (AD_002) |
| Activity | ATV | (ไม่มีเมนู) | `activityactivity` | 0 | กิจกรรม — แต่ BP AD_004 ใช้รหัส ACD ซึ่งเป็นของใบตรวจนับ (ดูช่องว่าง) |
| Campaignsocial | CPS | สร้าง Campaign Social | `campaignsocialcampaignsocial` + prospectitem | 23 | ส่งแคมเปญหา prospect (AD_009) |
| Financeandinsurance | FIN | รายการไฟแนนซ์ | `financeandinsurancefinanceandinsurance` + insuranceitem | 0 | ไฟแนนซ์/ประกันของรถ (ไม่พบ BP) |
| Insurance | - | รายการประกันภัย | `insuranceinsurance` | 0 | ไม่พบ BP |
| Pdpacustomer | PDC | PDPA Customer | `pdpacustomerpdpacustomer` + attachitem | 0 | ยินยอม PDPA (PDPA_Customer) |
| Kyccustomer | KC | KYC Customer | `kyccustomerkyccustomer` | 0 | KYC (CR_001_KycCustomer — รายละเอียดใน CR-master-admin.md) |
| Useragreementregister | UAR | UserAgreementRegister | `useragreementregister…` | 4 | ยอมรับข้อตกลง (รายละเอียดใน CR-master-admin.md) |
| Registerinformation | RIF | - | `registerinformation…` + idcarditem | 0 | ข้อมูลลงทะเบียน (ไม่พบ BP) |
| Formcustomer | CS, CUS_FORM | บันทึกข้อมูลลูกค้า (dataaccess) | `formcustomerformcustomer` (399 attr) + projectsubmititem, paymentitem, preliminaryitem, contactformitem, submitanalystitem, submitloanitem, contractitem, reminderitem | 0 | เอกสารแม่ของ flow สินเชื่อ (CS=CRM_LOAN2, CUS_FORM=CRM_Loan) |
| Formcontactinter | CC, CN, CR, CUS_CONTACT, CUS_CRM | ติดต่อลูกค้า | `formcontactinter…` (330 attr) + reminderitem | 0 | บันทึกการติดต่อของ flow สินเชื่อ |
| Formcontactinter1/2/3 | - | รับชำระค่าบริการ / ยืนยันรับชำระ / เอกสาร Preloan | `formcontactinter1..3…` | 0 | ขั้นตอนของ SUN_CRM_PRELOAN |
| Formsubmit | CD, CUS_SUBMIT | ส่งมอบงาน | `formsubmitformsubmit` + attachitem, reminderitem | 0 | ส่งต่องานให้ฝ่ายถัดไป |
| Formupload | CI, CUS_UPLOAD | แจ้งชำระเงิน | `formuploadformupload` | 0 | แจ้ง/อัปโหลดหลักฐานชำระ |
| Formupdate | CL, CU, CUS_COLLECT, CUS_UPDATE | formupdate | `formupdateformupdate` (385 attr) | 0 | ปรับปรุงข้อมูลลูกค้า/ติดตามหนี้ (CL/CUS_COLLECT) |
| Formtransfer | CT, CUS_TRANS | โอนข้อมูลลูกค้า | `formtransferformtransfer` | 0 | โอนลูกค้าให้ผู้ดูแลคนอื่น |
| Formintent | CJ | ใบเจตจำนงค์ | `formintentformintent` | 0 | CRM_FormIntent |
| Formloan | CA, CR | ใบขอใช้บริการนิติกรรมและสินเชื่อ | `formloanformloan` | 2 | CRM_FormLoan |
| Loanagreement | LA | สัญญาเงินกู้ | `loanagreementloanagreement` | 0 | CRM_LoanAgreement |
| Preloanapprove | CP | ใบอนุมัติวงเงินเบื้องต้น | `preloanapprovepreloanapprove` | 0 | CRM_PreLoanApprove |
| Propertycontract | PC | สัญญาโครงการอสังหาริมทรัพย์ | `propertycontractpropertycontract` | 2 | CRM_PropertyContract |
| Servicecontract | SC | servicecontract | `servicecontractservicecontract` | 0 | CRM_ServiceContract |
| Surveyquestionsinter | - | Present โครงการ | `surveyquestionsinter…` | 0 | ขั้นแรกของ SUN_CRM_PRELOAN |
| Resurveyquestionsinter | - | เปลี่ยนสถานะลูกค้า | `resurveyquestionsinter…` | 0 | เปลี่ยนสถานะ prospect |
| Centercontactinter1..5 | - | ระบุเอกสารที่ต้องการ / ออกจดหมาย / ยืนยันเอกสาร / GHB แจ้งรายละเอียด / ส่งเอกสารให้ลูกค้า | `centercontactinter1..5…` (+itemrequest ใน 1-3) | 0 | ขั้นตอนฝ่าย Center ของ SUN_CRM_PRELOAN |
| Suninterloan1..11 | - | (ดู Flow SUN_CRM_LOAN) | ไม่มีตาราง | - | 11 ขั้นของ SUN_CRM_LOAN — ประกาศ doc แต่ไม่มีตารางใน DB UAT |
| Powerofattorney | PA | เอกสารมอบอำนาจนิติกรรม | `powerofattorneypowerofattorney` | 5 | GEN_SUN_001 |
| Formsun | LAF | ใบคำขอสินเชื่อ | `formsunformsun` (397 attr) | 1 | GEN_SUN_002 (FormsunFacade) |
| Loanaccountstatus | (LAS ใน BP) | - | `loanaccountstatus…` + accountdataitem | 0 | GEN_SUN_003 |
| Suninquiry | SIQ | สอบถามข้อมูลทรัพย์ | `suninquirysuninquiry` | 6 | GEN_SUN_004 |
| Jobassign / Jobsend | JR / JO | ใบสั่งงาน / ใบส่งมอบงาน | `jobassignjobassign`, `jobsendjobsend` | 0 | ใช้ใน CRM_LOAN2/CRM_Loan (รายละเอียดใน PROJECT-job-helpdesk-pm.md) |

## Flow หลัก

สัญลักษณ์: `[n]` = flow-id ใน businessprocess XML, `X(state)` = เอกสารรหัส X ที่สถานะนั้น, "auto" = flow ที่ระบบเดินเอง (autoactiontype / role `BS_by_system`, `AUTOACTION_autoactionrole`)

### AD_003_Lead (LD) — โอกาสขาย
```
[1] create ─> LD(new) ─[2 auto]─> LD(wait) ─[5 Approve]─> LD(success)
                 │                    └[4 update] / [6 cancel]─> cancel
                 └[7 waitstate]─> wait_send ─[8 ยืนยัน]─> wait1 ─[10 Approve]─> success  ([9] cancel)
```
1. [1] สร้าง Lead → new
2. [2] auto จาก (new, wait1) → wait
3. [4] แก้ไขได้ระหว่าง wait; [5] Approve → success; [6]/[9] ยกเลิก → cancel
4. ทางเลือก: [7] พักที่ wait_send → [8] ยืนยัน → wait1 → [10] Approve → success
- Lead เก็บ activitystatusitem (สถานะการติดตาม) และ materialitem/tradeitem (สินค้าที่สนใจ/รถเทิร์น) — ใช้กับ Auto Dealer (เมนู "Auto Dealer(Tran)" ของ role btnc_btnc_superadmin_tran, ttn_ttn_me_001_tran)

### AD_005_ContactActivity (CAC) — ประวัติการติดต่อ
```
[1] create─>new ─[3 auto]─> new1 ─[4 In progress]─┬ (movementtype≠CAC-01 และเข้าเงื่อนไข $VG) ─> wait1
                                                  ├ อื่นๆ ─> new2
                                                  └ (true) ─> success
wait1 ─[5 Resolved]─> success      [7 Pending]─> unsuccess     [8 Canceled]─> cancel
[9 Escalated] ─> "wait for approval" + ApproveFacade.create ─[18 approve]─ Y─> approve / U─> wait1
[10 Wait for customer] ─> wait2 ; [12] (wait2,new2)─> wait2 ; [15 Escalated] จาก wait2/new2
[13 In progress#2] wait2─> wait1 ; [19 auto approve]─> active1 ─[20]─> wait2 ; [24 In progress#1] active1─> wait1
[6] update
```
1. สร้าง → auto เป็น new1 (flow 3 ทำโดย `AUTOACTION_autoactionrole`/`BS_by_system`)
2. "In progress" แยกทางด้วย movementtypeCode และตัวแปร `AD_005_ContactActivity_contactype_approve` (ใน Systemparameter GLOBAL ค่าเป็นรายการประเภท เช่น `(Bug_Config),(Enchan…`) — ประเภทที่ต้องอนุมัติไป wait1
3. ปิดงานได้ 3 แบบ: Resolved (success), Pending (unsuccess), Canceled (cancel)
4. Escalate = สร้างใบอนุมัติ (`approve` table) → อนุมัติ Y = approve, U (ตีกลับ) = wait1
5. รอบรอลูกค้า wait2 ↔ wait1 / active1 (flow 19 auto approve)
- โครงสร้างนี้คล้าย ticket/issue tracker มากกว่า CRM ขาย (สถานะ Resolved/Pending/Escalated)

### AD_002_Schedule (SCD) — นัดหมาย
`[1] create→new → [2 auto]→wait → [4 update] / [5 Approve]→success / [6 cancel]→cancel` (ScheduleFacade)

### AD_004_Activity — กิจกรรม
`[1]→new → [2 auto]→wait → [4 update] / [5 cancel]` — XML ใช้เอกสาร ACD และ `ActualstockdataFacade` ซึ่งเป็นของ "ใบตรวจนับ stock จริง" ไม่ใช่ Activity (ATV) → น่าจะ copy BP มาแล้วไม่ได้แก้ (อนุมาน); ตาราง activityactivity 0 แถว

### AD_009_CampaignSocial (CPS)
```
[1] create─>new ─[2 auto]─┬ $VG AD_009_CampaignSocial_confirm = Y ─> wait ─[4 approve]─> active
                          └ อื่นๆ ─> active                         [5 update]  [6 cancel (active,wait)]
```
- ค่า UAT ของ `AD_009_CampaignSocial_confirm` = N (ไม่ต้องอนุมัติ)
- predefineaction `AD_009_CampaignSocial_M_001_createSocial` / `M_002_cancelSocial`, mapping `AD_009_CampaignSocial_P_001/P_002` (สร้าง/ยกเลิก social item ใน prospect — อนุมานจากชื่อ)

### CRM_LOAN2 (CS) — flow สินเชื่อหลัก (ไม่มี BP XML บน 233)
```
(อนุมาน จาก filterworklist + security + source ของ BP ลูก)
CS ลูกค้า (Formcustomer) ─> JR ใบสั่งงาน ─> JO ใบส่งมอบงาน ─> CI แจ้งชำระเงิน ─> CD ส่งมอบงาน
   └ CS(active)/CS(wait) ─newFrom─> CJ / CA / LA / CP / PC / SC  (BP ลูก CRM_Form*, ดูด้านล่าง)
```
หลักฐาน:
1. `filterworklist/CRM_LOAN2.xml`: flow 2,10 = JR (Jobassign), 6,22 = CI (Formupload), 18,9 = CD (Formsubmit), 11 = JO (Jobsend), มี flow 1 และ 16
2. `wfxmlsecurity` (DB) dynamic role: flow 4/6/9 → `CS.role_owner`, 11 → `JR.role_destination`, 12/15 → `JR.role_owner`, 13 → `JO.role_owner`, 14 → `JO.role_sender`, 19 → `CD.role_destination`, 20 → `CD.role_owner`, 24 → `CI.role_owner` = งานวิ่งไปหา role ที่เก็บในฟิลด์ของเอกสาร (เจ้าของ/ปลายทาง)
3. security (checkout local ไม่ใช่ 233): `workflowsecurity.cpi` = `CRM_LOAN2|admin,CS_Customer_Service`; roles admin [1,25], BD_BD_Staff [1,7], CRM_CRM_Staff [8], CRM_crmuser [2,5], CS_Customer_Service [1], CS_Senior_CS [1,7], FI_Finance_Officer [25]
4. เมนู: role CS/LA/LS/LO/OP/BD/CRM/FI/CL… มีกลุ่ม "ทะเบียนลูกค้า", "ใบสั่งงาน", "ตอบกลับการขอใช้บริการภายใน"; role 247 IT_Demo_CRM มีกลุ่ม "พัฒนาธุรกิจ/บริการลูกค้า/การเงิน/บริการภายใน"
- สถานะและเงื่อนไขของแต่ละ flow: ไม่พบข้อมูล (XML ไม่อยู่บน 233)

### BP ลูกของ CRM_LOAN2 — CRM_FormIntent / FormLoan / LoanAgreement / PreLoanApprove / PropertyContract
```
[INITIAL] หรือ CS(active)/CS(wait)@CRM_LOAN2 ─[1 newFrom + changeStateWFDIList]─> CJ|CA|LA|CP|PC (success)
```
1. flow เดียว สร้างแล้ว success ทันที (เป็นเอกสารบันทึก/พิมพ์ ไม่มีอนุมัติ)
2. predefinemapping `CRM_Initial_*_exists_txno` ใช้ QUERYDATA `group_concat` เลขที่เอกสารเดิมที่ `flow_refdocno = txno ของ formcustomer and status<>'cancel'` → กันสร้างซ้ำต่อ 1 CS
3. mapping ตั้งต้น `GEN_INITIAL_FORMINTENT / FORMLOAN / LOANAGREEMENT / PRELOANAPPROVE / PROPERTYCONTRACT`
4. CRM_PreLoanApprove, CRM_PropertyContract มี industry-sector = CRM

### CRM_ServiceContract (SC)
```
[1 create] status_doc=1 ─> wait ; status_doc=0 ─> success
[3 update] (wait,wait1): status_doc=1 ─> wait1 ; 0 ─> success
```

### CRM_Loan (CUS_FORM) — รุ่นก่อน CRM_LOAN2 (ไม่มี BP XML บน 233)
- dynamic role (wfxmlsecurity): flow 3/6/15/24 → `CUS_FORM.role_owner`, 8 → `CUS_SUBMIT.role_destination`, 9 → `CUS_SUBMIT.owner_username` (dynamicuser), 22 → `Jobsend.owner_username`
- roles (local): AC-FI_Finance_Supervisor, BD_BD_Staff, CL_Collector, CS_Customer_Service, LA_Loan_Analyst, LE_Legal, LO_Loan_Staff, LS_Loan_Service, OP_OP_Staff ฯลฯ — ชื่อ role บอกว่าเป็นธุรกิจนายหน้าสินเชื่อ (วิเคราะห์สินเชื่อ, กฎหมาย, เก็บเงิน)
- predefinemapping `CRM_TRACK_P_*` ครอบคลุมการเดินงาน: CUSFORM_Initial / Update_AfterCreate / Update_From_CUSCONTACT|CUSSUBMIT|CUSTRANS|CUSUPDATE|CUSUPLOAD; CUSCONTACT_Initial_From_CUSFORM, AutoCreate_From_CUSUPDATE; CUSSUBMIT_Initial_From_CUSFORM, Update_Destination_Owner; CUSTRANS/CUSUPDATE/CUSUPLOAD_Initial_From_CUSFORM; CUSUPLOAD_Update_Verify; Customerinter_AutoCreate_From_CUSFORM; JobAssign_Initial_From_CUSFORM / Update_Destination_Owner / Update_Reminder_Status; JobSend_Initial_From_JobAssign; Reminder_Create(_From_Formcontactinter_1/2, Formsubmit, Formupdate, JobAssign)
- ลำดับ (อนุมานจาก mapping): CUS_FORM → (CUS_CONTACT ติดต่อ / CUS_UPLOAD แจ้งชำระ / CUS_UPDATE ปรับข้อมูล / CUS_TRANS โอนผู้ดูแล / CUS_SUBMIT ส่งงานต่อ) แต่ละใบ update กลับเข้า CUS_FORM; JobAssign (JR) → JobSend (JO); ทุกใบที่มี reminderitem สร้าง Reminder ให้ผู้รับผิดชอบ
- `FormcustomerDA` = BP/ businessprocessdataaccess สำหรับ role CRM_CRM_Staff (flow 1..8) — เมนู "dataaccess" (อนุมาน: ใช้กำหนดว่าใครเห็นลูกค้ารายใด)
- `CRM_LOAN3`: มีชื่อใน security แต่ไม่มี flow

### SUN_CRM_PRELOAN [sun] — ก่อนยื่นกู้ (ไม่มี BP XML บน 233)
```
(ลำดับจาก filterworklist + ชื่อเอกสาร — อนุมาน)
Surveyquestionsinter (Present โครงการ) ─> Formcontactinter (ติดต่อ) ─> Formcontactinter1 รับชำระค่าบริการ
 ─> Formcontactinter2 ยืนยันรับชำระ ─> Centercontactinter1 ระบุเอกสาร ─> 2 ออกจดหมาย ─> 3 ยืนยันเอกสาร
 ─> 4 GHB แจ้งรายละเอียด ─> 5 ส่งเอกสารให้ลูกค้า ─> Formcontactinter3 เอกสาร Preloan
 (Resurveyquestionsinter = เปลี่ยนสถานะลูกค้าระหว่างทาง)
```
- filterworklist: flow 1 = Surveyquestionsinter, flow 2 = Formcontactinter, มีถึง flow 21
- roles (local): AC-FI_Finance_Staff [2,5,6], Center_Center [17,18], LE_LE_SELECT_DOC [11,12], SS_Sale_Staff [1,2,4,7,8,10,13–16,19–21]
- mapping: `AUTO_CREATE_FORMCONTACT_INTER(_PROS/_PROS_RE)`, `CENTER_INTER_1..5_SET_CURRENUSER`, `FORM_INTER(_1.._3)_SET_CURRENUSER`, `SURVEY_INTER_SET_CURRENUSER`, `CENTERCONTACT2_FILLTER_DOCUMENTITEM`
- เมนู flow: CRM_Preloan_Contact / CRM_Preloan / CRM_Preloan_Change_Status (roles 159 SS_Sale_Staff, 206–208); role 159 มีกลุ่ม "Data Preloan T" (Present โครงการ) และ "Data Loan T"

### SUN_CRM_LOAN [sun] — ยื่นกู้จริง 11 ขั้น (ไม่มี BP XML บน 233)
```
Suninterloan1 ยืนยันลูกค้าตกลงยื่นกู้จริง (Sale)
 ─> 2 ฝ่ายกฎหมายเรียกเก็บเอกสาร ─> 3 ยืนยันเรียกเก็บ ─> 4 ยืนยันการรับเอกสาร          (LE)
 ─> 5 ประสานงานธนาคารส่งเอกสาร ─> 6 ขอเอกสารเพิ่ม ─> 7 ประสานการประเมินทรัพย์      (Center)
 ─> 8 ฝ่ายการเงินชำระค่าประเมินทรัพย์                                            (FI)
 ─> 9 แจ้งผลประเมินและวงเงินกู้จริง ─> 10 CS รับข้อมูล / 11 FI รับข้อมูล
```
- filterworklist flow 1 จาก Suninterloan1 (flows 1,2,4–11)
- roles (local): SS_Sale_Staff [1,11], LE_LE [2,4,5], Center_Center [6,7,8,10], AC-FI_Finance_Staff [9,12]; cpi `SUN_CRM_LOAN|SS_Sale_Staff`
- mapping `CRM_LOAN_1..11_SET_CURRENUSER` (หา employee จาก `cus_name_sale_conCode`), `SUNINTERLOAN3/4_FILLTER_DOCUMENTITEM`
- เอกสาร Suninterloan* "ไม่มีตาราง" ใน DB UAT → flow นี้ใช้งานไม่ได้บน UAT ปัจจุบัน
- การจับคู่ ขั้น→ฝ่าย ข้างบนเป็นการอนุมานจากชื่อเอกสาร+role ไม่ใช่จาก XML

### GEN_SUN_001..004 [sun] — สินเชื่อ SUN รุ่นใหม่ (มี XML บน 233)
- **GEN_SUN_001_PowerOfAttorney** (PA): [1] create → success; [3] update ที่ success
- **GEN_SUN_002_Loanform** (LAF, FormsunFacade): [1] create → success; [3] update — มีหน้า redo `acewebservice/api/_ace_redo_laf_list.jsp`
- **GEN_SUN_003_LoanAccountStatus** (LAS): [1] → new; [3] auto → active
- **GEN_SUN_004_SunInquiry** (SIQ): [3] → new; [4] auto → success
- ทั้ง 4 ตัวเป็น "เอกสารบันทึก" ไม่มีอนุมัติ; master ตั้งต้น `GEN_SUN_INITIAL_PROPERTYCONSIGNMENT / SATISFACTION / SLATERMS / SLATOPIC / SLAVALUE / SUNCRITICALINFO`

### PDPA_Customer (PDC)
```
[1] create─>new ─[2 auto]─ (true) ─> wait  + TaxinvoiceinfoFacade.update   (else ─> success)
wait ─[4 confirm]─> success + TaxinvoiceinfoFacade.update
```
- mapping `update_taxinvoiceinfo_by_pdpa` (type Taxinvoiceinfo) → เขียนผลการยินยอมกลับไปที่ข้อมูลลูกค้า
- CR_001_KycCustomer (KC) ใช้รูปแบบเดียวกัน (`update_taxinvoiceinfo_by_kyc`) — ดู CR-master-admin.md
- เมนู: "ระบบงาน POS" ของ role btnc_btnc_superadmin_tran มี PDPA Customer, KYC Customer, UserAgreementRegister

### GEN_Reminder (REM) — แจ้งเตือน
`[1] create → new; [2] waitstate` — security role `CRM_crmuser` flow 1; สร้างจาก reminderitem ของเอกสาร CRM/Job (`GEN_CREATE_Reminder_From_ReminderItem` เลือก item ที่ status!=success, `CRM_TRACK_P_Reminder_Create_*` กำหนดผู้รับ = sale contact / issue_by) รายละเอียดใน PROJECT-job-helpdesk-pm.md

### API_CAPP_* [BTNC] — สร้างเอกสารจาก API แล้วเดินบัญชีอัตโนมัติ
```
VENDOR_PO_AP1_PV:  [1] PO001 create ─[2]─> PO active + DC create (เอกสารคุม) ─[4 waitstate]
                   DC(new) ─[6]─> AP1 ─[7]─> DC(active1) ─[5]─> PV ─> DC(active2) ─[8]─> ยืนยัน PV
VENDOR_SO_AR1_RV:  [1] SO create ─[3]─> SO active + DC create ─[4 waitstate]
                   DC(new) ─[5]─> AR1 ─[6]─> DC(active1) ─[7]─> RV ─> DC(active2) ─[8]─> ยืนยัน RV
*_NEW:             DC เริ่มที่ new1 และมี waitstate "รอยืนยันใบบันทึกเจ้าหนี้/ลูกหนี้" ก่อนสร้าง PV/RV
```
- 4 BP: `API_CAPP_VENDOR_PO_AP1_PV`, `_NEW`, `API_CAPP_VENDOR_SO_AR1_RV`, `_NEW` — ชื่อมี "CAPP" แต่เนื้อหาเป็น PC/SD/FI ผ่าน Doccontrol (เอกสารเป็นชุด); เงื่อนไขภายในใช้ `getWFBPFlowValue GEN_FI_005_AP1/AR1 confirm` (จากการอ่าน XML ก่อนหน้า)
- จัดไว้ในไฟล์นี้ตามที่ได้รับมอบหมาย แต่ ERP ใหม่ควรย้ายไปกลุ่ม integration ของ PC/SD

## เชื่อมกับโมดูลอื่น
- **SD**: Lead/Contact Activity ใช้กับ Auto Dealer (จองรถ = SO/POS, รายงาน CRMA10–13); Campaign มี promotionitem; Quotationquick (QQT) อยู่ SD; system param `CRM_SALES_DOCUMENT`, `CRM_AUTO_PRODUCT_LINK` (เสนอราคา=qt, จอง=so…)
- **FI**: Loancontract update จาก RV/PV (`GEN_FI_P_FLOORPLAN_001/002 Update_LoanContract fromRV/PV`), สร้าง AP7/AR7 เงินกู้ (`GEN_FI_P_CreateAP7_LOAN_FromRV`, `CreateAR7_LOAN_FromPV`), master ตั้งต้น `GEN_FI_INITIAL_LOANCONTRACT`; API_CAPP สร้าง AP1/AR1/PV/RV
- **PROJECT/Job**: CRM_LOAN2 และ CRM_Loan ใช้ Jobassign (JR), Jobsend (JO), Reminder
- **CR (master)**: ใช้ Businesspartner/Material/Employee; PDPA/KYC update Taxinvoiceinfo; Movementtype CAC-xx แยกประเภทการติดต่อ
- **HR**: mapping CRM_LOAN_*_SET_CURRENUSER อ่าน `employeeemployee` เพื่อหาผู้รับงาน
- **ApproveFacade**: AD_005 Escalated ใช้ตาราง `approve` กลาง (86 แถว รวมทุกโมดูล)

## ผลต่อบัญชี/ข้อมูลอื่น
- CRM ขาย (AD_00x), CRM สินเชื่อ (CRM_*, SUN_*), GEN_SUN: ไม่พบการ post GL โดยตรง (ไม่มี GltxFacade/Post* ใน BP)
- API_CAPP_*: สร้างเจ้าหนี้/ลูกหนี้และชำระ/รับเงินอัตโนมัติ (AP1/PV, AR1/RV) → ผลบัญชีเกิดที่เอกสาร FI เหล่านั้น
- PDPA_Customer / KYC: เขียนข้อมูลลง `taxinvoiceinfotaxinvoiceinfo`
- Loancontract (floor plan): ยอดสัญญาเงินกู้ถูก update จาก RV/PV และสร้าง AP7/AR7 (ฝั่ง FI)
- CRM_TRACK_P_*: อัปเดตเอกสารแม่ (CUS_FORM) และสร้าง Customerinter/Reminder อัตโนมัติ

## รายงาน
- รายงาน CRM ทั่วไป (เมนู "รายงาน CRM"): CRMG10 รายชื่อ Lead, CRMG11 สรุป Lead ตามสถานะ, CRMG12/14 สรุปจำนวนโอกาสขาย, CRMG13 การติดต่อประจำวันและนัดหมาย, CRMG20/21 ต้นทุน OB, CRMG22 ยกเลิกการจอง, CRMG23 ใบเสนอราคา
- Auto dealer: CRMA10 สรุปการจองรถ, CRMA11 ยอดจอง-ขาย, CRMA12 ค้างจอง, CRMA13 ยอดจำหน่ายรถ; TTN-LC-01/02 สัญญาเงินกู้ [ttn]; TTN-MM-01 รับสินค้าเข้าคลัง (Auto dealer); report_crm_customize TTN10/TTN10-1
- GGW-LD-01 การติดต่อประจำวัน, GGW-LD-02 รายชื่อลูกค้าตามผู้รับผิดชอบ [goldgateway]
- SUN-LD-01..09 (ติดตามต่อเนื่อง, ติดต่อประจำวัน, สถานะลูกค้าประจำเดือน, สถานะการติดต่อ, ใบประวัติการติดตาม, Preparation, การชำระเงินประจำเดือน, สถานะแยกตามขั้นตอน) [sun]
- `crm_suninter/*` 15 ไฟล์ (SA-01 ใบประวัติการติดตามลูกค้า, SA-02 ติดต่อประจำวัน, SA-03 Preparation, SA-04 Summary, SA-05 สถานะ Pre Loan, SA-06 สถานะขายแยกเกรด, SA-09 ติดต่อประจำวันกู้จริง, Form แจ้งขอเอกสารลูกค้า ฯลฯ) [sun]
- ฟอร์มพิมพ์ต่อเอกสาร `<doc>/<doc>/<doc>.rxml` (มีเกือบทุกเอกสาร CRM/Form*)

## ข้อสังเกตสำหรับ ERP ใหม่
- CRM มี 3–4 รุ่นซ้อนกัน และแต่ละรุ่นผูกกับลูกค้าเฉพาะราย: SUN (`SUN_*`, `*inter*`, `Suninterloan*`, `GEN_SUN_*`, `crm_suninter`), TTN/BTNC (Auto dealer, Loancontract floor plan, API_CAPP), goldgateway (GGW-LD) — ERP ใหม่ควรออกแบบ CRM แกนกลางชุดเดียว (Prospect → Lead → Activity/Ticket → Opportunity → Quotation) แล้วให้ธุรกิจสินเชื่อเป็น "pipeline template" ที่ตั้งค่าได้ ไม่ใช่สร้างเอกสารใหม่ต่อขั้น (Suninterloan1..11 = 11 doc types สำหรับ 11 ขั้น)
- รูปแบบ "เอกสารแม่ + เอกสารขั้นตอน + update กลับเอกสารแม่ด้วย predefinemapping" (CUS_FORM ↔ CUS_CONTACT/UPLOAD/SUBMIT…) ควรแทนด้วย entity เดียวที่มี activity log + stage
- การมอบหมายงานผ่าน dynamic role (ฟิลด์ `role_owner`, `role_destination`, `owner_username` ในเอกสาร) เป็นแนวคิดที่ดี ควรเก็บไว้แต่ทำเป็น assignment model ชัดเจน
- AD_005 ContactActivity จริงๆ คือ ticket (Resolved/Pending/Escalated) — แยกเป็น Case/Ticket module
- ตัวแปรเปิด-ปิดอนุมัติ (`AD_009_CampaignSocial_confirm`, `AD_005_ContactActivity_contactype_approve`) อยู่ใน Systemparameter GLOBAL — ERP ใหม่ควรมี approval policy ต่อประเภทเอกสาร
- PDPA/KYC/consent เป็นของจำเป็นตามกฎหมาย ควรเป็น service กลางของ Customer master ไม่ใช่เอกสาร workflow แยก
- เนื้อหาแอป (Banner/FAQ/Aboutus/Feature) ไม่ควรอยู่ใน CRM

## ช่องว่าง/ยังไม่ยืนยัน
- **CRM_LOAN2, CRM_Loan, SUN_CRM_LOAN, SUN_CRM_PRELOAN, FormcustomerDA ไม่มี BP XML บน 233** — มีแค่ filterworklist, wfxmlsecurity (DB) และ security ใน checkout local; สถานะ/เงื่อนไขของแต่ละ flow ไม่พบข้อมูล ลำดับขั้นที่เขียนไว้เป็นการอนุมาน
- เอกสาร Suninterloan1..11 ไม่มีตารางใน DB UAT; เอกสาร CRM เกือบทั้งหมด 0 แถว → ไม่รู้ว่ายังใช้งานจริงที่ลูกค้ารายใด
- AD_004_Activity อ้าง ACD/ActualstockdataFacade (ผิดเอกสาร) — ยังไม่ยืนยันว่าเป็น bug หรือจงใจ
- Financeandinsurance (FIN), Insurance, Registerinformation (RIF), Agency, Campaign: ไม่พบ BP
- ความหมายของ variant ย่อย (CC/CN/CR ของ Formcontactinter, CL/CU ของ Formupdate) ไม่พบคำอธิบาย
- รายละเอียดฟิลด์/field-level security ไม่ได้ตรวจ
