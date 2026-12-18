# HR — บุคคล / เวลาทำงาน / เงินเดือน

โมดูล HR ของ red ERP มี "โครง" ครบ (พนักงาน, ตำแหน่ง, กะ, วันหยุด, ใบลา/OT/เปลี่ยนกะ, ลงเวลา, เงินเดือน, ภาษี, ประกันสังคม, สวัสดิการ, อบรม, ประเมินผล, สรรหา) แต่ **BP ของ HR เกือบทั้งหมดไม่มี XML บน 233** — มีแค่ชื่อ BP ใน security (`wfxmlsecurity`, `wfbprolelist`) และหน้าจอ JSP ที่เรียก BP เหล่านั้น
ส่วนที่ทำงานจริงได้ชัดเจนคือหน้าจอตารางงาน/ลงเวลา `jsp/planworkschedule/*` ที่เขียน SQL ตรง และ BP เดียวที่มีบน 233 คือ `GEN_PMS_003_Leaveform`
เอกสาร transaction ทุกตัว 0 แถวใน DB UAT (2026-12-18); master ส่วนใหญ่มี 1 แถว (ข้อมูลตัวอย่าง) ยกเว้น Employee 33, Position 24, Department 11

## Master data

| เอกสาร | ชื่อไทย | ตาราง DB หลัก | ใช้ทำอะไร |
|---|---|---|---|
| Employee | พนักงาน (roles 34) | `employeeemployee` (33, 174 attr) + directreportitem, departmentitem, subpositionitem, branchitem, storagelocationitem, outletitem, journalitem, charttypeitem, assetitem, lineaccountitem, facebookaccountitem | ทะเบียนพนักงาน — ใช้ทั้งระบบ (ผู้ขาย, ผู้รับงาน, สาขา/คลังที่ดูแล, สินทรัพย์ที่ถือ) ไม่ใช่แค่ HR |
| Department | แผนก/หน่วยงาน (roles 36) | `departmentdepartment` (11) + manpoweritem | แผนก + อัตรากำลัง; ผังองค์กร `departmentorg.jsp` |
| Position | ตำแหน่งงาน (roles 30) | `positionposition` (24) + welfareitem, competencyitem, kpilevelitem, kpitopicitem, **rolepositionitem** | ตำแหน่ง → สวัสดิการ/สมรรถนะ/KPI และ **role สิทธิ์ระบบ** (ดู CR-master-admin.md §ระบบสิทธิ์) |
| Postion | postion | ไม่มีตาราง | ซ้ำกับ Position (สะกดผิด) |
| Section | แผนกหรือส่วน | (0) | |
| Employeetype / Employeegroup / Titletype | ประเภท/กลุ่มพนักงาน / คำนำหน้า | (1)/(1)/(7) | |
| Movementtypeemployee | กลุ่มประเภทรายการพนักงาน (roles 24) | (4) + employeeitem | ผูกพนักงานกับประเภทรายการ (ใช้กำหนดว่าใครทำเอกสารประเภทไหนได้ — อนุมาน) |
| Patternworkday | รูปแบบวันทำงาน (roles 6) | `patternworkdaypatternworkday` (1) + shiftitem | รูปแบบกะต่อสัปดาห์ (เมนู "Planworkschedule" ใช้ controller นี้) |
| Shifttime | กะ/รอบการทำงาน | `shifttimeshifttime` (0) | เวลาเข้า-ออกของกะ |
| Holidaytype / Holidaygroup / Holidayyear / Holidaycalendar | ประเภทวันหยุด / รูปแบบวันหยุด / ปฏิทินวันหยุดประจำปี / วันหยุด | (6) / (3)+holidayitem / (7)+holidayitem / (3) | ปฏิทินวันหยุด |
| Timeattendanceconfig | ตั้งค่าเวลา | (1) | กติกาสาย/ขาด (อนุมาน) |
| Importtime | กำหนดเครื่องสแกนนิ้ว | (1) | config การนำเข้าไฟล์เครื่องสแกน |
| Employeeattendance | ข้อมูลเวลาทำงาน | (1) + leaveprofileitem, lateitem, leaveitem | สรุปสิทธิ์ลา/สาย/ลา ต่อพนักงาน |
| Leavetype / Leaveprofile | ประเภทวันลา / สิทธิการลาของระดับพนักงาน | (3) / (3) | |
| Payrollarea | ข้อมูลบริษัทเพื่อทำเงินเดือน | (1) | |
| Payrollperiod | รอบการจ่ายเงินเดือน | (1) + employeetypeitem, perioditem | |
| Employeepayroll / Employeepayrollx / Emppayroll | เงินเดือนพนักงานรายบุคคล | (1, 220 attr) + incomeitem, expensehistoryitem, salaryslipitem / (0) / (1) | ฐานเงินเดือน + ประวัติ (มี 3 รุ่น) |
| Income / Incometype | รายได้-ค่าใช้จ่าย / ประเภท | (1) / (1) | รายการเงินได้/เงินหัก |
| Incometax | ข้อมูลภาษี | (1) + taxstepitem | ขั้นภาษีเงินได้ |
| Socialsecurity | ประกันสังคม | (1) | อัตราประกันสังคม |
| Wage | Wage | (1) | ค่าแรง |
| Welfare | ประเภทสวัสดิการ | (1) | (mapping `GEN_HR_P_WEL_001_UPDATE_EMPLOYEE_WELFAREITEM`) |
| Course / Courseevaluate / Trainingplace / Lecturer | หลักสูตร / ประเมินอบรม / สถานที่ / วิทยากร | (1)/(1)/(1)/(0) | อบรม |
| Employeedev | ข้อมูลการฝึกอบรมพนักงาน | (0) + talentitem, computerskillitem, trainingitem, languageitem | ประวัติพัฒนาพนักงาน |
| Competency / Kpi / Kpilevel / Kpitarget | สมรรถนะ / KPI / ระดับ / เป้า KPI (roles 18) | (1)/(1)/(1)/(3) | ประเมินผล (Kpitarget ใช้ใน CO ด้วย: `GEN_CO_INITIAL_KPITARGET`) |
| Interviewevaluate | ประเมินผลการสัมภาษณ์ | (1) | สรรหา |
| Delinquent / Penalty / Reward | ประเภทการกระทำผิด / การลงโทษ / การให้รางวัล | (1)/(1)/(1) | วินัย |
| Worker | ข้อมูลเจ้าหน้าที่ | (0) | (ใช้ฝั่ง PM ซ่อม) |

## เอกสาร Transaction และรหัสย่อย

ไม่มี variant (รหัสย่อย) ยกเว้น Leaveform = LF; ทุกตัว 0 แถวใน UAT

| เอกสาร | รหัสย่อย | ชื่อไทย | ตาราง DB | rows UAT | หน้าที่ |
|---|---|---|---|---|---|
| Leaveform | LF | ใบลา | `leaveformleaveform` + detail, attachitem | 0 | ขอลา (GEN_PMS_003_Leaveform บน 233 / GEN_HR_002_LEAVE จากหน้าตารางงาน) |
| Otform | - | ใบขอเปิดโอที | `otformotform` + otformdetail | 0 | ขอ OT (GEN_HR_004_OT) |
| Shiftchangerequest | - | ใบเปลี่ยนกะ / เปลี่ยนเวลาทำงาน | `shiftchangerequest…` + detail | 0 | (GEN_HR_003_SHIFTCHANGE) |
| Swapholidayrequest | - | เปลี่ยนวันหยุด | `swapholidayrequest…` + detail | 0 | (GEN_HR_005_SWAPHOLIDAY) |
| Timescanupdate | - | ใบลงเวลาทำงาน (แทนการลงเวลา) | `timescanupdate…` + detail | 0 | ลงเวลาแทนสแกน (GEN_HR_006_TIMESCANMANUAL) |
| Timechangerequest | - | - | `timechangerequest…` + detail | 0 | ไม่พบ BP/เมนู |
| Runschedulework | - | กำหนดเวลาทำงาน | `runschedulework…` + employeeitem | 0 | สร้างตารางงาน (GEN_HR_001_RUNSCHEDULEWORK) |
| Timeattendance | - | timeattendance | `timeattendancetimeattendance` | 0 | (BP TimeAttendanceSummary) — ต่างจากตาราง `timeattendance` ที่หน้าจอใช้ |
| Payrollprofile | - | ข้อมูลชุดการทำเงินเดือน | `payrollprofile…` + runtimeitem, employeetypeitem, employeeitem | 0 | กำหนดชุดคำนวณ |
| Payrollrun | - | การทำเงินเดือนพนักงาน | `payrollrunpayrollrun` + payrollitem | 0 | รันเงินเดือน (BP PayRoll) |
| Payrolltransaction | - | PayRollTransaction | `payrolltransaction…` + employeetypeitem, employeeitem, payrollitem | 0 | รายการเงินเดือน (mapping `Initial_PayrollTransaction`) |
| Initsalaryslip / Salaryslip | - | Initsalary / SalarySlip | `initsalaryslip…` / `salaryslipsalaryslip` + incomedetail, expendetail, otdetail | 0 | สลิปเงินเดือน |
| Welfarerequest | - | ขอสวัสดิการ | `welfarerequest…` | 0 | (BP WelfareApproval) |
| Personnelasset | - | แบบฟอร์มส่งมอบ/รับมอบทรัพย์สิน | `personnelasset…` + receiveitem, deliveritem | 0 | ส่งมอบทรัพย์สินพนักงาน |
| Applicationform | - | แบบฟอร์มใบสมัครงาน | `applicationform…` + hrevaluationitem, oaevaluationitem | 0 | (BP ApplicationProcess) |
| Employeeregistration | - | ลงทะเบียนพนักงานใหม่ | `employeeregistration…` + assetitem | 0 | (BP EmployeeRegistration) |
| Employmentform / Employeementform | - | (สัญญาจ้าง) | `employmentform…` / `employeementform…` + oaevaluationitem | 0 | (BP Employment) — มี 2 doc ชื่อเกือบซ้ำ |
| Employeeresign | - | บันทึกพนักงานลาออก | `employeeresign…` | 0 | (BP EmployeeResign) |
| Manpowerrequest / Manpowerreplace | - | ขอเพิ่ม / ขอทดแทนอัตรากำลัง | `manpowerrequest…` / `manpowerreplace…` + documentitem | 0 | (BP Manpowerrequest / Manpowerreplace; mapping updateManpowerrequest1/2, updateManpowerreplace1/2) |
| Setcourse / Opencourse / Courseregist | - | กำหนดหลักสูตร / เปิดหลักสูตร / สมัครอบรม | `setcourse…` / `opencourse…` + scheduleitem, candidateitem, evaluateitem / `courseregist…` | 0 | (BP TrainingCourse / TrainingProcess; mapping `Update_Courseregist_trainingstatus_N/_N_2/_Y/_Y_2`) |
| Evaluateprofile / Evaluateform | - | สรุปคะแนนสถิติเวลาทำงาน / ประเมินผลการปฏิบัติงาน | `evaluateprofile…` / `evaluateform…` + competencyitem, kpilevelitem, kpitopicitem | 0 | (BP EvaluationProcess; mapping `AutoCreateEvaluateformByEvaluateprofile`) |
| Caution | - | ตักเตือน/ลงโทษพนักงาน | `cautioncaution` | 0 | ไม่พบ BP |
| Txitem2 | - | txitem2 | ไม่มีตาราง | - | ไม่พบการใช้ |

ตารางนอก doc type ที่หน้าจอ planworkschedule ใช้ (SQL ตรง, ทุกตาราง ≈0 แถวใน UAT): `timerecord` (log สแกนดิบ scanid/timescan), `timeattendance` (เวลาเข้าออกรายวัน timein1/timeout1/shift), `schedulework`, `schedulework_new` (ตารางงานรายวันต่อพนักงาน), `lock_schedulework` (ล็อกเดือน/ปี)

## Flow หลัก

### 1) ตารางงานและเวลา (หน้าจอ `jsp/planworkschedule/*` — ส่วนที่มีหลักฐานชัดที่สุด)
```
Patternworkday/Shifttime/Holiday*  ─>  กำหนดตารางการทำงาน (filterschedule_assign / assignworkschedule_total)
                                         └ ยืนยัน/ล็อกเดือน: insert lock_schedulework (confirm_assignworkschedule_total)
เครื่องสแกน ─ไฟล์─> นำเข้าข้อมูลการลงเวลา (importtimedata / filter_import / importtimedataExcel)
                     └ insert timerecord (scanid, timescan, inputtype=auto)
ประมวลเวลาเข้าออกงาน (edittimedata) : timerecord + schedulework_new ─> insert timeattendance (timein1/timeout1/shift)
เปลี่ยนเวลาทำงาน-ลางาน (filterschedule_update → updateworkschedule.jsp) ─ปุ่ม─> เปิด BP:
     GEN_HR_003_SHIFTCHANGE (เปลี่ยนกะ) / GEN_HR_002_LEAVE (ลา) / GEN_HR_004_OT (OT)
     โดยส่ง externalinitialparameter=employeeCode
แบบฟอร์มแทนการลงเวลา (updatetimescan) ─> GEN_HR_006_TIMESCANMANUAL ; อนุมัติที่ approve_timescan.jsp
อนุมัติรวม update_approve.jsp (ค่า default bp_Name = GEN_HR_002_LEAVE)
รายงาน: ตารางการทำงานรวม/รายบุคคล, ประมวลเข้าออกงานรวม, รายละเอียดการเข้าออกงาน
```
- เมนู: role 142 HR_HR_Manager กลุ่ม "Personal time attendance transaction" (กำหนดตารางการทำงาน, นำเข้าข้อมูลการลงเวลา(upload), การเปลี่ยนเวลาทำงาน-ลางาน, แบบฟอร์มแทนการลงเวลาทำงาน, บัญชีรายการรออนุมัติ (Time Scan), แบบฟอร์มใบลา, แบบฟอร์มขอทำงานล่วงเวลา); role 260 PD_Job_Track กลุ่ม "พนักงาน" (กำหนดตารางการทำงาน, เปลี่ยนกะ ลา ทำล่วงเวลา) = self-service ของพนักงาน
- mapping ที่เกี่ยว: `GEN_HR_RUNSCHEDULEWORK_001` (type Runschedulework), `GEN_HR_UPDATESWAPHOLIDAY_002` (Swapholidayrequest), `GEN_HR_UPDATETIMERECORD_003` (Timescanupdate), `UpdateTimeAttendance` (Timeattendance)

### 2) GEN_PMS_003_Leaveform (LF) — BP ใบลาตัวเดียวที่มี XML บน 233
```
[1] สร้างใบลา ─> LF(new) ─[7 auto ยืนยัน]─> wait  ((false) ─> success)
LF(wait) ─[3 ยืนยันใบลา]─> success      [9] แก้ไขใบลา (ที่ wait)
ทุก flow เรียก WFControllerFacade.changeStateWFDIList
```
- security (DB): Super_GEN_PMS_003_Leaveform_A1/A3/A7/A9, AUTOACTION_autoactionrole, BS_by_system, Super_SUPER_FLOW
- เมนู "ACE Task Transaction → Leave Form" (btnc_btnc_superadmin_tran) — ใช้ในบริบท PMS (ดู PROJECT-job-helpdesk-pm.md)

### 3) GEN_HR_00x — BP ที่หน้าจอเรียก แต่ไม่มี XML บน 233
| BP | เอกสาร | flow ที่รู้ (wfbprolelist / wfxmlsecurity) | ผู้มีสิทธิ์ |
|---|---|---|---|
| GEN_HR_001_RUNSCHEDULEWORK | Runschedulework | 1 สร้างตารางการทำงาน | HR_HR_Manager, admin |
| GEN_HR_002_LEAVE | Leaveform | 1 สร้างใบขอลา, 2 อนุมัติใบลา | HR_HR_Manager, admin |
| GEN_HR_003_SHIFTCHANGE | Shiftchangerequest | 1 (จาก JSP) | ไม่พบใน security |
| GEN_HR_004_OT | Otform | 1 (จาก JSP) | ไม่พบใน security |
| GEN_HR_005_SWAPHOLIDAY | Swapholidayrequest | 1 สร้าง, 2 อนุมัติ, 3 แก้ไขใบเปลี่ยนวันหยุด | HR_HR_Manager, admin |
| GEN_HR_006_TIMESCANMANUAL | Timescanupdate | 1 (จาก JSP) | ไม่พบใน security |
- รูปแบบที่อนุมานได้: สร้าง → อนุมัติ (หัวหน้า/HR) → update ตารางงาน/เวลา ผ่าน mapping `GEN_HR_UPDATE*`
- ต้องหา XML จาก environment อื่น (137 หรือลูกค้าที่ใช้ HR จริง) ถ้าจะยืนยัน

### 4) BP HR รุ่นเก่า (ชื่อ+flow-id อยู่ใน `wfxmlsecurity` ของ DB UAT ทั้งหมด role admin; ไม่มี XML บน 233)
| BP | flow-ids | เอกสารที่น่าจะใช้ (อนุมานจากชื่อ) |
|---|---|---|
| LeaveApproval | 1,2,4 | Leaveform |
| OvertimeApproval | 1,2,4 | Otform |
| TimeAttendanceSummary | 1,2 | Timeattendance |
| PayRoll | 1,2,4,5,7,8 | Payrollprofile → Payrollrun → Payrolltransaction → Salaryslip |
| WelfareApproval | 1,2,4,5 (admin, HR_HR_Manager, HR-HR_HR_Staff) | Welfarerequest |
| ApplicationProcess | 1,2,4 | Applicationform (+Interviewevaluate) |
| EmployeeRegistration | 1,2,4,5,6,7 | Employeeregistration → Employee |
| Employment | 1,2,4,5,6,7 | Employmentform / Employeementform |
| EmployeeResign | 1,2 | Employeeresign |
| Manpowerrequest | 1,3,4,5,6 | Manpowerrequest |
| Manpowerreplace | 1,2,4,5,7 | Manpowerreplace |
| TrainingCourse | 1,2 | Setcourse / Course |
| TrainingProcess | 1,2,4,5,6,7,8 | Opencourse → Courseregist → Courseevaluate |
| EvaluationProcess | 1,4,5,6,7,9,10,11 | Evaluateprofile → Evaluateform |
- checkout local ยังมี `GEN_HR_SALARY` [1,4,5] (HR_HR_Manager), `AttendanceSummary` (ว่าง), "Overtime Approval" (ชื่อมีช่องว่าง) ใน security — ไม่พบใน DB
- predefinemapping ที่ชี้ว่าแต่ละขั้น update อะไร: `Initial_PayrollTransaction`, `AutoCreateEvaluateformByEvaluateprofile`, `Update_Courseregist_trainingstatus_N/_N_2/_Y/_Y_2`, `updateManpowerrequest1/2`, `updateManpowerreplace1/2`, `GEN_HR_P_WEL_001_UPDATE_EMPLOYEE_WELFAREITEM` (สวัสดิการที่ใช้ไป → Employee.welfareitem)
- ลำดับ state/เงื่อนไข: ไม่พบข้อมูล

### 5) Master initial
`GEN_HR_INITIAL_*`: COUREEVALUATE, EMPLOYEEATTENDANCE, EMPLOYEEDEV, EMPLOYEEGROUP, EMPLOYEEPAYROLL, EMPLOYEETYPE, EMPPAYROLL, HOLIDAYCALENDAR, HOLIDAYGROUP, HOLIDAYTYPE, HOLIDAYYEAR, IMPORTTIME, KPI, KPILEVEL, LEAVEPROFILE, LEAVETYPE, PATTERNWORKDAY, PAYROLLAREA, PAYROLLPERIOD, SHIFTTIME, TIMEATTENDANCECONFIG, WELFARE; `GEN_CR_INITIAL_EMPLOYEE`, `GEN_CR_INITIAL_MOVEMENTTYPEEMPLOYEE`

## เชื่อมกับโมดูลอื่น
- **ระบบสิทธิ์ (CR/admin)**: user → position (`usersdetail.POSITION_ID`) → role (`positionpositionrolepositionitem.ROLEPOSITIONNAME`) → เมนู/flow — Position เป็นสะพานระหว่าง HR กับสิทธิ์ (ดู CR-master-admin.md)
- **ทุกโมดูล**: Employee ถูกอ้างเป็นพนักงานขาย/ผู้รับผิดชอบ/ผู้รับงาน (CRM mapping `CRM_LOAN_*_SET_CURRENUSER` อ่าน employeeemployee), พนักงานต่อสาขา/คลัง/จุดขาย (branchitem, storagelocationitem, outletitem), Toleranceassign.employeeitem, Reportfilterconfig.employeeitem, Movementtype.employeeitem
- **AS (สินทรัพย์)**: Employee.assetitem, Personnelasset, mapping AA_P_005/009/013 (สินทรัพย์ต่อพนักงาน)
- **CO**: Kpitarget (`GEN_CO_INITIAL_KPITARGET`), Businessunit/cost center (ผูกผ่าน Department — อนุมาน)
- **PROJECT**: Leaveform ใช้ใน PMS; Project.employeeitem
- **FI/AP**: ค่าใช้จ่ายเงินเดือนเข้า AP ผ่าน API (ด้านล่าง)

## ผลต่อบัญชี/ข้อมูลอื่น
- ใน BP/predefinemapping ของ HR ไม่พบการสร้าง GL/AP โดยตรง
- หลักฐานเดียวที่พบ: `acewebservice/api/_ace_t_payroll_expense.jsp` อ่านตาราง `payroll_expense` (IMPORT_STATUS<>'Y') แล้วสร้างเอกสาร AP ด้วย BP จากตัวแปร `btncvariable.AP_BP_NAME` = `GEN_FI_001_AP7`, movementtype `AP_MOVEMENTTYPECODE` = `AP-02`, เลขอ้างอิง = prefix + PAYROLL_DATE → ค่าใช้จ่ายเงินเดือน "รายวันที่จ่าย" เข้าระบบเป็นตั้งหนี้ AP7 [BTNC]; ตาราง `payroll_expense` ไม่พบใน schema red2 ของ UAT (อาจอยู่ฐาน/ระบบเงินเดือนภายนอก — ยังไม่ยืนยัน)
- ผลต่อข้อมูล: ใบลา/OT/เปลี่ยนกะ/ลงเวลาแทน update ตารางงานและเวลา (`schedulework_new`, `timeattendance`) ผ่าน mapping GEN_HR_UPDATE* (อนุมานจากชื่อ); สวัสดิการ update Employee.welfareitem

## รายงาน
- หน้าใน `reportattendance/`: filterholidaycalendar, filterleave, filterleaveform, filterleavesum, filterplanworkschedule ("รายงานแผนตารางงาน" role 142), filtershiftchangeform, filterswapholiday, filterswapshift, filtertimeevaluation (+_detail, _summary, _sumaryc), filtertimerecord, filterworkhour, filterworkschedule
- หน้าใน `planworkschedule/`: filterschedule (ตารางการทำงานรวม), filterschedule_empl (รายบุคคล), filterschedule_inout (ประมวลเข้าออกงานรวม), filter_inout (รายละเอียดการเข้าออกงาน), filter_timeattendancesummary, evaluationtimedata/evaluationworkhour
- ฟอร์มพิมพ์ต่อเอกสาร (`<doc>/<doc>/<doc>.rxml`): employeeattendance, employeedev, employeementform, employeepayroll(x), employeeregistration, employeeresign, emppayroll, evaluateform, evaluateprofile, initsalaryslip, interviewevaluate, courseevaluate ฯลฯ
- รายงานเงินเดือน/ภาษี (ภ.ง.ด.1, สปส.): ไม่พบข้อมูล
- เมนูเก่า `WEB-INF/jsp/menu-hr.jsp` อ้าง requestName ที่ไม่มี doc type แล้ว (application, attendanceform, fundtype, manpower, shift, taxparameter, workhour) = เมนูรุ่นเก่าค้าง

## ข้อสังเกตสำหรับ ERP ใหม่
- HR ของระบบเดิมเป็น "โครงที่ไม่ครบ": master/เอกสารมีครบ แต่ workflow ส่วนใหญ่หาย ข้อมูล UAT ว่าง และคำนวณเงินเดือนไม่พบ engine (ไม่พบสูตรภาษี/ประกันสังคมในโค้ดที่ตรวจ) → อย่าพอร์ต ให้ออกแบบใหม่หรือใช้ระบบ HR/Payroll สำเร็จรูป แล้ว integrate แค่ (1) Employee master (2) ค่าใช้จ่ายเงินเดือนเข้าบัญชี (แบบ `_ace_t_payroll_expense` → AP7/GL)
- ส่วนที่ควรเก็บแนวคิด: Patternworkday + Shifttime + Holidaygroup → ตารางงานรายวัน (schedulework) → จับคู่กับ log สแกน (timerecord) → timeattendance; และ self-service ของพนักงานที่เปิด BP ลา/OT/เปลี่ยนกะจากหน้าปฏิทิน
- หน้าจอ planworkschedule เขียน SQL ตรงด้วยการต่อ string (`"insert into timerecord ... values('"+scanID+"'..."`) — เสี่ยง SQL injection และข้าม workflow; ERP ใหม่ต้องผ่าน service layer
- Employee ในระบบเดิมถูกใช้เป็น "ผู้ใช้งานธุรกิจ" ทุกโมดูล (สาขา/คลัง/จุดขายที่ดูแล) — ERP ใหม่ควรแยก Employee (HR) กับ User/Staff assignment (สิทธิ์ตามสาขา) ให้ชัด
- Position → Role (rolepositionitem) เป็นกลไกสิทธิ์จริงของระบบ ต้องย้ายไปเป็น RBAC ที่ผูกตำแหน่งได้
- มี doc ซ้ำ/สะกดผิด (Postion/Position, Employmentform/Employeementform, Employeepayroll/Employeepayrollx/Emppayroll) — รวมเป็นตัวเดียว

## ช่องว่าง/ยังไม่ยืนยัน
- **ไม่มี BP XML ของ HR บน 233 ยกเว้น GEN_PMS_003_Leaveform** — GEN_HR_001..006 และ BP รุ่นเก่า 14 ตัว รู้แค่ชื่อ/flow-id/role; state และเงื่อนไขไม่พบข้อมูล
- GEN_HR_003_SHIFTCHANGE, GEN_HR_004_OT, GEN_HR_006_TIMESCANMANUAL ถูกเรียกจาก JSP แต่ไม่มีทั้ง XML และ security ใน DB → กดใช้งานบน UAT น่าจะ error (ยังไม่ได้ทดสอบจริง)
- การคำนวณเงินเดือน/ภาษี/ประกันสังคม: ไม่พบ engine; ตาราง `payroll_expense` ไม่อยู่ใน red2
- จำนวนแถวตาราง time (`timerecord`, `timeattendance`, `schedulework*`) มาจาก information_schema (ค่าประมาณ) = 0
- ไม่ได้ตรวจ field-level ของ Employee (174 attr) / Employeepayroll (220 attr)
