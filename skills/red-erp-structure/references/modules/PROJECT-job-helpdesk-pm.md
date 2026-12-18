# PROJECT — โครงการ/งาน (PMS), สั่งงาน-ส่งงาน (Job/MW), Helpdesk, ซ่อมบำรุง (PM)

ไฟล์นี้รวม 4 ระบบย่อยที่ "ติดตามงาน" แต่ไม่เกี่ยวกับสต็อก/บัญชีเป็นหลัก:
(1) **PMS** — โปรเจค/งาน/สปรินต์ แบบ ACE Plan Task (`GEN_PMS_00x`, ตาราง Project/Projecttask/Sprint/Team)
(2) **Job / MW** — ทะเบียนคุมโปรเจค ของาน-ส่งงาน ระหว่างฝ่าย (`GEN_MW_*`, Jobform/Jobrequest/Jobdelivery/Jobsubmit/Jobappend, Internaljob*) และใบสั่งงาน/ส่งมอบงานที่ CRM สินเชื่อใช้ (Jobassign/Jobsend)
(3) **Helpdesk** — ใบแจ้งปัญหา/การให้บริการ (BP รุ่นเก่า ไม่มีบน 233) และ (4) **PM ซ่อมบำรุง** — ใบแจ้งซ่อมสินทรัพย์ → นัดหมาย → ซ่อม → ปิดงาน (`PM_Repair_ASSET`)
จำนวนแถวจาก DB UAT (2026-12-18): เอกสาร transaction ทุกตัวในกลุ่มนี้ = 0 แถว มีแค่ master ของ PMS ไม่กี่แถว

## Master data

| เอกสาร | ชื่อไทย | ตาราง DB หลัก | ใช้ทำอะไร |
|---|---|---|---|
| Project | โปรเจค | `projectproject` (4) + employeeitem | โปรเจค + สมาชิก (เมนู "ACE Plan Task") |
| Projecttask | งาน | `projecttaskprojecttask` (3) + planupdateitem, actualupdateitem, attachmentitem | งานย่อยของโปรเจค เก็บประวัติ plan/actual update ไว้ใน item |
| Projecttype | ประเภทโปรเจค | (10) | |
| Sprint | Sprint | (4) | รอบงาน |
| Team / Teammember | Team / สมาชิกทีม | `teamteam` (3) + memberitem / `teammemberteammember` (4) | ทีมพัฒนา |
| Tasktype | ประเภทงาน | (16) | |
| Testtype / Testpattern | ประเภทการทดสอบ / - | (4) / (0) | งานทดสอบ (mapping `GEN_PMS_004_Create_Test_Task`) |
| Feature / Futureaction | Feature / งานที่ต้องทำต่อไป | (4) / (4) | initial `GEN_PM_INITIAL_FEATURE / FUTUREACTION` |
| Jobtype | ประเภทโปรเจค (Job) | `jobtypejobtype` (0) + jobstatusitem | ประเภทงานของ Jobform + สถานะที่ใช้ได้ + lead time แจ้งเตือน |
| Jobstatus / Jobstatusgroup | สถานะโปรเจค / กลุ่มสถานะ | (0) / (0) | สถานะที่ Jobsubmit เปลี่ยนให้ Jobform |
| Taskrequest / Tasksubject | หัวข้องาน / หัวข้องานขอใช้บริการ | (0) / (0) | หัวข้อของงานภายใน (Internaljob) ใช้คำนวณ lead time |
| Helpdesktype | ข้อมูลปัญหาที่แจ้ง | (0) | ประเภทปัญหา |
| Problemgroup / Problemlist | กลุ่ม/รายการปัญหา | (0) / (0) | |
| Preventivegroup / Preventivelist | กลุ่ม/รายการบำรุงรักษาเชิงป้องกัน | (0) / (0) + procedureitem | ใช้ใน Pmschedule |
| Repairtype / Repairwork | ประเภทงานซ่อม / งานซ่อม | (0) / (1) + sparepartitem, planminutesitem | มาตรฐานงานซ่อม + อะไหล่ + เวลา |
| Sparepartgroup / Servicebomdetail | กลุ่มอะไหล่ / BOM งานบริการ | (1) / (1) + sparepartitem | |
| Warranty / Warrantytype | ประกันสินค้า | ไม่มีตาราง / (1) | |
| Worker / Worktype | ข้อมูลเจ้าหน้าที่ / WorkType | (0) / (1) | ช่างซ่อม |
| Location / Room / Roomtype / Roomstatus / Roomstatusvalue | สถานที่/ห้อง | (0) ทั้งหมด | ห้อง/พื้นที่ ที่แจ้งซ่อมได้ (mapping `PM_UPDATE_ROOM_ITEMPM`) |
| Slaterms / Slatopic / Slavalue | SLA | (1)/(1)/(1) | (อยู่ใน CRM ด้วย) ใช้กำหนดระดับบริการ — ยังไม่พบจุดที่ Helpdesk ใช้ |

## เอกสาร Transaction และรหัสย่อย

| เอกสาร | รหัสย่อย | ชื่อไทย | ตาราง DB | rows UAT | หน้าที่ |
|---|---|---|---|---|---|
| Plantaskupdate | PTU | Plan Task Update | `plantaskupdateplantaskupdate` | 0 | ขอปรับแผนงาน (GEN_PMS_001) |
| Actualtaskupdate | ATU | Actual Task Update | `actualtaskupdateactualtaskupdate` | 0 | บันทึกผลจริง (GEN_PMS_002) — สร้างจาก AR4/AR5 ได้ |
| Drafttaskupdate | DTU | Draft Task Update | `drafttaskupdatedrafttaskupdate` | 0 | ร่างงาน (GEN_PMS_003) |
| Leaveform | LF | ใบลา | `leaveformleaveform` | 0 | ใบลาของทีมโปรเจค (GEN_PMS_003_Leaveform) — รายละเอียดใน HR-payroll-time.md |
| Jobform | JB | ทะเบียนคุมโปรเจค | `jobformjobform` + attachitem, reminderitem | 0 | หัวงานของ GEN_MW_JobTrack |
| Jobrequest | JQ, JQI | ของาน / ของานภายใน | `jobrequestjobrequest` | 0 | JQ=JobTrack, JQI=JobRequest |
| Jobdelivery | JD, JDI | ส่งงาน | `jobdeliveryjobdelivery` | 0 | ส่งงานกลับผู้ขอ (ต้องรับงาน/approve) |
| Jobsubmit | JS | เปลี่ยนสถานะโปรเจค | `jobsubmitjobsubmit` (83 attr) | 0 | ขอเปลี่ยนสถานะ JB (ต้องอนุมัติ) |
| Jobappend | JA, JAI | ของานเพิ่มเติม | `jobappendjobappend` | 0 | สร้างจาก JD (`GEN_MW_P_JobAppend_Create_From_JobDelivery`) |
| Declinejobsubmit | DJS | ปฏิเสธการเปลี่ยนสถานะ | `declinejobsubmitdeclinejobsubmit` | 0 | สร้างจาก JS (`GEN_MW_P_Declinejobsubmit_Create_From_Jobsubmit`) |
| Internaljobrequest | IJQ | ใบของานอื่น | `internaljobrequest…` | 0 | GEN_MW_InternalJobRequest |
| Internaljobdelivery | IJD | ใบส่งงานอื่น | `internaljobdelivery…` | 0 | |
| Internaljobappend | IJA | (ไม่มีเมนู) | `internaljobappend…` | 0 | |
| Jobassign | JR | ใบสั่งงาน (roles 15) | `jobassignjobassign` + attachitem, reminderitem | 0 | สั่งงานใน CRM_LOAN2 / CRM_Loan |
| Jobsend | JO | ใบส่งมอบงาน | `jobsendjobsend` | 0 | ส่งมอบงานใน CRM_LOAN2 / CRM_Loan |
| Jobticket | JT, JTA | ใบงานซ่อม | `jobticketjobticket` (94 attr) + materialitem | 0 | JTA = งานซ่อมสินทรัพย์ (PM_Repair_ASSET) |
| Workorder | WO, WOA | ใบแจ้งซ่อม | `workorderworkorder` | 0 | WOA = แจ้งซ่อมสินทรัพย์ |
| Workrequest | WR | (ไม่มีเมนู) | `workrequestworkrequest` (191 attr) + materialitem, paymentitem | 0 | ไม่พบ BP |
| Pmschedule | - | ตารางบำรุงรักษา | `pmschedulepmschedule` + roomitem, assetitem, preventiveitem | 0 | แผน PM ต่อห้อง/สินทรัพย์ (ไม่พบ BP; มีหน้า `wfgui2/PM/pm_viewCalendar.jsp` "ตารางรายการซ่อมบำรุง") |
| Helpdesknotify | HDN, HDN_1 | เอกสารใบแจ้งปัญหา | `helpdesknotifyhelpdesknotify` + uploaddata | 0 | ใช้ใน BP HELPDESKFLOW (ไม่มีบน 233) |
| Helpdeskservice | HDS, HDS_1 | เอกสารการให้บริการ | `helpdeskservicehelpdeskservice` | 0 | |
| Helpdesk / Helpdeskinform / Helpdeskitem | HD / - / - | helpdesk | `helpdeskhelpdesk`, `helpdeskinform…`, `helpdeskitem…` (+repairitem, toolvalue) | 0 | รุ่นเก่ากว่า (BP HELPDESK) |
| Reminder | REM | reminder | `reminderreminder` | 0 | แจ้งเตือนจาก reminderitem (GEN_Reminder) |
| Notification | - | notification | `notificationnotification` + attachfileitem, logitem | 0 | แจ้งเตือน lead time ของ Job/Internaljob |
| Jobschedule | - | - | ไม่มีตาราง (+scheduleitem) | - | ไม่พบ BP |
| Boardcomment | - | boardcomment | (0) | 0 | ไม่พบ BP |

## Flow หลัก

### GEN_PMS_001_Plan_Task_Update (PTU)
```
[1] create ─> PTU(new) ─[7 auto]─┬ is_task=2/3 หรือ $VG GEN_PMS_001_AUTO_CONFIRM_PTU = Y ─> success
                                 └ is_task=1 และไม่ใช่ Y ─> wait ─[3 confirm]─> success   ([9] update ที่ wait)
```
- ค่า UAT `GEN_PMS_001_AUTO_CONFIRM_PTU` = Y → ยืนยันอัตโนมัติ
- ผลกับ Projecttask ผ่าน predefinemapping: `GEN_PMS_001_Create_New_Task`, `002_Update_New_Task`, `003_Update_Task`, `004_Create_Test_Task`, `009_Update_adjustTask`, `010_Update_PercentProgress`, `GEN_PMS_P_001_updateTask` (type Projecttask) — การจับคู่ mapping ↔ flow-id ไม่ได้ตรวจทีละตัว

### GEN_PMS_002_Actual_Task_Update (ATU)
```
[INITIAL] / AR5(active1)@GEN_FI_005_AR5 / AR4(active)@GEN_FI_005_AR4 ─[1]─> ATU(new)
ATU(new) ─[7 auto]─ $VG GEN_PMS_002_AUTO_CONFIRM_ATU = Y ─> success ; else ─> wait (มีกิ่งไป active)
wait ─[3 confirm]─> success ; [9] update ; active ─[5 auto update task]─> new
```
- สร้างต่อจากใบแจ้งหนี้/ใบกำกับ AR4/AR5 ได้ (process-graph: `GEN_FI_005_AR4/AR5 -> GEN_PMS_002_Actual_Task_Update`) = บันทึกผลงานจริงจากการวางบิลลูกค้า (อนุมาน: billing ตาม milestone)
- mapping `GEN_PMS_005_Create_Actual_Task`, `006_Update_Actual_Task`, `007_chaneTaskTest_forTest`, `008_adjustTestTask_afterFinish`
- ค่า UAT `GEN_PMS_002_AUTO_CONFIRM_ATU` = Y

### GEN_PMS_003_Draft_Task_Update (DTU)
`[1] create → new → [4 auto, เงื่อนไขเดียวกัน] → wait → [5 confirm] → success`

### GEN_PMS_003_Leaveform (LF)
`[1] สร้างใบลา → new → [7 auto] → wait ((false) → success) → [3 confirm] → success; [9] แก้ไข` — security `Super_GEN_PMS_003_Leaveform_A1/A3` + `Super_SUPER_FLOW`; เมนู "ACE Task Transaction → Leave Form" (role btnc_btnc_superadmin_tran) = ใบลาของทีมโปรเจคใช้คำนวณ capacity (อนุมาน)

### GEN_MW_JobTrack (JB → JQ → JD, JS) — ทะเบียนคุมโปรเจค
```
[1] สร้าง JB ─> JB(active)
   ├[2 ของาน]─> JQ(wait) ─[5 ส่งงาน + changeState]─> JD(active) + Approve
   │                                     └[9 รับงาน approve] Y─> JD(success1) / U─> JD(success)
   │                                     └ JA(active) ─[11 รับทราบของานเพิ่มเติม]─> success
   ├[4 เปลี่ยนสถานะโปรเจค]─> JS(active) + Approve + JobrequestFacade.create
   │                                     └[7 approve] Y─> JS(success) / U─> JS(success1)
   ├[6 auto NotifyJobformJB]  : เทียบ job_plan_finish_timestamp กับ lead time ใน Jobtype/Jobstatus → NotificationFacade.create
   └[12 auto NotifyJobRequestJQ] : แจ้งเตือน JQ ที่ค้าง
waitstate: [8] JS(success), [14] JD(active), [10] JD(success1)
```
- approve ใช้ `$P.{"approveStatus"}` Y = รับ/อนุมัติ, U = ตีกลับ (ตามรูปแบบทั้งระบบ)
- mapping `GEN_MW_P_*`: JobForm_Initial / Close / Update_From_JobSubmit / NotifyCount / RoleOwner; JobRequest_Initial(_From_JobForm) / Create_From_JobSubmit / Update_Destination_Owner / From_JobDelivery / NotifyCount; JobDelivery_Initial_From_JobRequest / Update_AfterCreate; JobAppend_Create_From_JobDelivery; Declinejobsubmit_Create_From_Jobsubmit; Notification_Create_From_*; Reminder_Create_From_* (ReminderItem)
- dynamic role (wfxmlsecurity): flow 4,5,7,9,11 = dynamicrole (ผู้รับงานตาม role ที่เก็บในเอกสาร); flow 1,2 role `PD_Job_Track` (wfbprolelist module MW) — เมนู role 260 PD_Job_Track: "ทะเบียนคุมโปรเจค", "ใบของานอื่น"

### GEN_MW_JobTrack2
เหมือน JobTrack แต่ไม่มี flow notify: [1] JB, [2] JQ, [4] เปลี่ยนสถานะงาน JS (+approve), [5] ส่งงาน JD, [7] JS approve Y→success / U→success1, [9] JD รับงาน Y→success / U→active1, [8] JA รับทราบ; waitstate [11] JS(active), [10] JS(success), [6] JD(active1)

### GEN_MW_JobRequest (JQI → JDI, JAI) — ของานภายใน
```
[1] ของานภายใน ─> JQI(wait) ─[3 ส่งงานภายใน]─> JDI(active) + Approve
JDI ─[5 รับงาน]─ Y─> success / U─> active1 ([6] waitstate ที่ active1)
JAI(active) ─[4 รับทราบของานเพิ่มเติม]─> success
```
- dynamic role: flow 3 → `JQI.role_destination`, flow 4 → `JAI.role_destination`

### GEN_MW_InternalJobRequest (IJQ → IJD, IJA) — ของานอื่น
```
[1] สร้าง IJQ ─> new + Approve ─[4 รับทราบ approve]─ Y─> wait / U─> success1
[3 auto Notify] (IJQ wait/new/active): notify_count==0 และเกิน lead time
     (red.plugin.mw.MwDAO + TaskrequestFacade.calculate_moniter_leadtime) ─> NotificationFacade.create + update IJQ
[5 ส่งงานอื่น] IJQ(wait) ─> IJD(active) + Approve
[7 รับงานอื่น approve] Y─> IJD(success1) / U─> success (+update IJQ, changeState)
[10] waitstate IJD(active), [8] IJD(success1) ; [9] IJA(active) ─รับทราบเพิ่มเติม─> success
```
- dynamicuser (wfxmlsecurity): flow 4/5 → `IJQ.user_destination`, 7 → `IJD.user_owner`, 9 → `IJA.user_destination` = งานวิ่งไปหา "ผู้ใช้" ที่ระบุ ไม่ใช่ role
- เมนู role 247: "บริการภายใน → แจ้งขอใช้บริการภายใน"; role CRM ต่างๆ มี "ตอบกลับการขอใช้บริการภายใน"

### Jobassign (JR) / Jobsend (JO) — ใบสั่งงาน/ส่งมอบงาน
ไม่มี BP ของตัวเอง ใช้ภายใน CRM_LOAN2 / CRM_Loan (ดู CRM-loan-property.md): mapping `CRM_TRACK_P_JobAssign_Initial_From_CUSFORM`, `JobAssign_Update_Destination_Owner`, `JobAssign_Update_Reminder_Status`, `JobSend_Initial_From_JobAssign`; dynamic role JR.role_destination / JR.role_owner / JO.role_owner / JO.role_sender

### GEN_Reminder (REM)
```
[1] Create Reminder ─> REM(new) ─[2 waitstate]
```
- สร้างจาก reminderitem ในเอกสาร (Jobform/Jobrequest/Jobdelivery/Jobassign/Formcontactinter/Formsubmit/Formupdate…): `GEN_CREATE_Reminder_From_ReminderItem` เลือก `ReminderItem` ที่ status!=success; `AA_Update_Grassets_ReminderItem_Status` (ฝั่งสินทรัพย์ใช้ reminder ด้วย)
- security role `CRM_crmuser` flow 1; wfbprolelist module "Reminder"; เมนู admin มีกลุ่ม "Reminder" (Reminder, Jobassign)

### PM_Repair_ASSET (WOA → JTA) [PM] — ซ่อมสินทรัพย์
```
[1] สร้างใบแจ้งซ่อม WOA ─> WOA(new)
      └ ถ้า assign_employee = N : สร้าง JTA อัตโนมัติ (PM_Create_Jobticket_From_WO) + changeState
[2] นัดหมายซ่อม  WOA(new) ─newFrom─> JTA(new)   (status_repair = Cancel → changeState ปิดสาย)
[4] ดำเนินการซ่อม JTA(new|wait): status_repair = Close/Cancel ─> JTA(active) ; อื่นๆ ─> JTA(wait)
[5] ปิดงานซ่อม   JTA(active) ─> JTA(success) + changeState (repair_result = F มีกิ่ง changeState เพิ่ม)
```
- **PM_Repair_ASSET_TMP**: XML เหมือนกันทุก flow ต่างแค่ attribute `include-other-pi=""` และส่ง `$P` เพิ่มใน setpredefineModel ของ flow 1 (น่าจะเป็นตัวทดลอง — อนุมาน)
- mapping อื่นที่ชื่อเกี่ยว: `PM_Create_RepairAssets_From_WOA` (type Repairassets), `PM_UPDATE_ASSET_ITEMPM` (type Assets), `PM_UPDATE_ROOM_ITEMPM` (type Room) — ไม่พบการเรียกใน BP XML บน 233 (อาจเรียกจาก businessdocument/หน้าจอ — ยังไม่ยืนยัน)
- security (local): `PM_Repair_ASSET` admin, IT_IT_Demo, IT_IT_Demo1, IT_IT_Manager; เมนู role 180 IT_IT_Demo: "สร้างใบแจ้งซ่อมสินทรัพย์", "Create Job Maintenance", "สร้างใบแจ้งซ่อมพื้นที่", "ตารางรายการซ่อมบำรุง" (pm_viewCalendar.jsp)
- BP รุ่นเก่า (มีแค่ใน security local ไม่มี XML บน 233): `PM_Maintenance` [1,3], `PM_Repair` [1,2,4,5]

### Helpdesk (ไม่มี BP XML บน 233)
- `HELPDESKFLOW`: role GENERICDEP_generic_staff_a [flow 1], _b [2], _c [4] (local security) — เมนู role 270–272 กลุ่ม "Helpdesk → เอกสารใบแจ้งปัญหา" (Helpdesknotify) = ผู้แจ้ง → ผู้รับเรื่อง → ผู้ให้บริการ (อนุมาน)
- `HELPDESK`, `TEST_GEN_HD` [1,2,4]: รุ่นทดลอง/เก่า
- มีรายงานทดสอบ `testHelpdeskService` (Report_HD0001, ReportHelpdesk)
- สถานะ/เงื่อนไข: ไม่พบข้อมูล (businessdocument Helpdesknotify มีแต่ state มาตรฐาน new…success1)

### Team.xml (ไฟล์ผิดที่)
`workflow/businessprocess/Team.xml` ไม่ใช่ BP แต่เป็น businessdocument ของ Team (TeamFacade tasks) ที่วางผิดโฟลเดอร์ — ไม่มี flow

## เชื่อมกับโมดูลอื่น
- **FI/AR**: ATU สร้างต่อจาก AR4(active)/AR5(active1) (GEN_FI_005_AR4/AR5); มี Doccontrol `CLT_006_AR_TO_STX` จาก AR4/AR5 เช่นกัน (ดู 01-end-to-end-flows.md)
- **AP (รายงาน)**: AP307 รายงานค่าใช้จ่ายตามโครงการ (report_apar_project) — โครงการในฝั่ง AP/AR อาจเป็น cost object คนละตัวกับ Project ของ PMS (ยังไม่ยืนยัน)
- **CRM**: Jobassign/Jobsend/Reminder ใช้ใน CRM_LOAN2/CRM_Loan
- **AS (สินทรัพย์)**: PM ซ่อมสินทรัพย์ update Assets (`PM_UPDATE_ASSET_ITEMPM`), Pmschedule มี assetitem; `AA_Update_Grassets_ReminderItem_Status`
- **HR**: Leaveform (LF) ใช้ร่วม; Project.employeeitem / Teammember อ้างพนักงาน
- **Approve กลาง**: JS/JD/IJQ/IJD ใช้ `ApproveFacade.create` (ตาราง `approve`)

## ผลต่อบัญชี/ข้อมูลอื่น
- ไม่พบการ post GL/stock ใน BP ของกลุ่มนี้ (ไม่มี GltxFacade / Post* / Gi/Gr)
- Jobticket มี materialitem (อะไหล่) แต่ไม่พบการตัดสต็อกใน PM_Repair_ASSET → การเบิกอะไหล่ (ถ้ามี) น่าจะทำผ่าน GI แยก (อนุมาน)
- ผลต่อข้อมูล: PTU/ATU/DTU → update Projecttask (planupdateitem/actualupdateitem, % progress); Job* → update Jobform/Jobrequest + สร้าง Notification/Reminder; PM → update Assets/Room

## รายงาน
- `pm/pmlisting` รายงานการแจ้งซ่อม; หน้า `wfgui2/PM/pm_viewCalendar.jsp` ตารางรายการซ่อมบำรุง
- `testHelpdeskService` (Report_HD0001, ReportHelpdesk) — ชื่อบอกว่าเป็นรายงานทดสอบ
- AP307 ค่าใช้จ่ายตามโครงการ
- ฟอร์มพิมพ์ต่อเอกสาร (`<doc>/<doc>/<doc>.rxml`): jobassign, jobsend, jobform, jobrequest, jobdelivery, jobappend, jobstatus(group), declinejobsubmit, internaljobrequest, internaljobdelivery, helpdesk, helpdeskinform, helpdeskitem, helpdesknotify, helpdeskservice, helpdesktype ฯลฯ
- รายงานเฉพาะของ PMS (burndown/progress): ไม่พบข้อมูล

## ข้อสังเกตสำหรับ ERP ใหม่
- มีระบบ "ติดตามงาน" ซ้ำซ้อนอย่างน้อย 5 ชุด (PMS task, JobTrack, JobRequest, InternalJobRequest, Jobassign/Jobsend ของ CRM, Helpdesk, ContactActivity ใน CRM) ทุกชุดมี pattern เดียวกัน: ขอ → ส่ง → รับ/ตีกลับ → แจ้งเตือน lead time — ERP ใหม่ควรมี **Work Item / Ticket engine เดียว** (type, assignee เป็น user/role, SLA, status, comment, attachment, reminder) แล้วตั้งค่าเป็นประเภทต่างๆ
- รูปแบบ approve Y/U (รับงาน/ตีกลับ) ผ่านตาราง `approve` กลาง ควรเป็นสถานะของ work item โดยตรง
- Notification คำนวณ lead time ด้วย plugin `red.plugin.mw.MwDAO` + flow auto — ERP ใหม่ควรเป็น scheduler/SLA timer ปกติ
- PM ซ่อมบำรุง: มีแค่แจ้งซ่อม→ปิดงาน; preventive (Pmschedule/Preventivelist) มี master แต่ไม่พบ BP → ถ้าจะทำ CMMS ใหม่ต้องออกแบบเพิ่มเอง
- PMS (ACE Plan Task) น่าจะเป็นเครื่องมือภายในของบริษัทผู้พัฒนา (เมนู "ACE Plan Task/ACE Task Transaction" ของ role btnc_* และ Super_SUPER_ADMIN) ไม่ใช่ฟีเจอร์ของลูกค้า — ประเมินก่อนว่าต้องย้ายหรือไม่
- Helpdesk รุ่นเก่า (HELPDESKFLOW, GENERICDEP_*) ไม่มี BP บน 233 แล้ว ถือว่าเลิกใช้

## ช่องว่าง/ยังไม่ยืนยัน
- HELPDESK, HELPDESKFLOW, TEST_GEN_HD, PM_Maintenance, PM_Repair ไม่มี BP XML บน 233 (มีแค่ security ใน checkout local) — flow จริงไม่พบข้อมูล
- Pmschedule, Workrequest, Jobschedule, Boardcomment, Helpdeskservice: ไม่พบ BP
- mapping PM_UPDATE_ASSET_ITEMPM / ROOM / RepairAssets ไม่พบผู้เรียกใน BP XML
- การจับคู่ mapping GEN_PMS_00x กับ flow-id ของ PTU/ATU/DTU ยังไม่ได้ตรวจทีละตัว
- ทุกเอกสาร transaction 0 แถวใน UAT → ใช้งานจริงหรือไม่ ไม่ทราบ
