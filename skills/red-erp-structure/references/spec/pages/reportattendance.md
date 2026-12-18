# หน้า JSP: `reportattendance`

16 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `reportattendance/filterholidaycalendar.jsp`

- ชื่อ/หัวข้อ: Holiday Calendar · 301 บรรทัด
- พารามิเตอร์: `calendaryear`, `calendarname`
- อ่านตาราง: `holidaygroupholidaygroup`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`

## `reportattendance/filterleave.jsp`

- ชื่อ/หัวข้อ: LEAVE REPORT · 255 บรรทัด
- พารามิเตอร์: `startdate`, `enddate`
- อ่านตาราง: `employeeemployee`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`, `/jsp/util/display/holiday.jsp`

## `reportattendance/filterleaveform.jsp`

- ชื่อ/หัวข้อ: Leave Form · 324 บรรทัด
- พารามิเตอร์: `planyear`, `employeegroupid`, `employeeid`, `status`
- อ่านตาราง: `employeeemployee`, `employeegroupemployeegroup`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`

## `reportattendance/filterleavesum.jsp`

- ชื่อ/หัวข้อ: LEAVE REPORT · 255 บรรทัด
- พารามิเตอร์: `startdate`, `enddate`
- อ่านตาราง: `employeeemployee`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`, `/jsp/util/display/holiday.jsp`

## `reportattendance/filterplanworkschedule.jsp`

- ชื่อ/หัวข้อ: Plan Work Schedule · 272 บรรทัด
- พารามิเตอร์: `startdate`, `enddate`
- อ่านตาราง: `employeegroupemployeegroup`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`

## `reportattendance/filtershiftchangeform.jsp`

- ชื่อ/หัวข้อ: Leave Form · 324 บรรทัด
- พารามิเตอร์: `planyear`, `employeegroupid`, `employeeid`, `status`
- อ่านตาราง: `employeeemployee`, `employeegroupemployeegroup`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`

## `reportattendance/filterswapholiday.jsp`

- ชื่อ/หัวข้อ: TIME RECORD · 263 บรรทัด
- พารามิเตอร์: `startdate`, `enddate`
- อ่านตาราง: `employeeemployee`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`, `/jsp/util/display/holiday.jsp`

## `reportattendance/filterswapshift.jsp`

- ชื่อ/หัวข้อ: SHIFT CHANGE · 263 บรรทัด
- พารามิเตอร์: `startdate`, `enddate`
- อ่านตาราง: `employeeemployee`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`, `/jsp/util/display/holiday.jsp`

## `reportattendance/filtertimeevaluation.jsp`

- ชื่อ/หัวข้อ: TIME EVALUATION · 273 บรรทัด
- พารามิเตอร์: `startdate`, `enddate`
- อ่านตาราง: `employeeemployee`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`, `/jsp/util/display/holiday.jsp`, `/jsp/planworkschedule/updatetimeattendance.jsp`

## `reportattendance/filtertimeevaluation_detail.jsp`

- ชื่อ/หัวข้อ: TIME DETAIL · 438 บรรทัด
- พารามิเตอร์: `startdate`, `enddate`
- อ่านตาราง: `employeeemployee`, `employeegroupemployeegroup`, `employeetypeemployeetype`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`, `/jsp/util/display/holiday.jsp`, `/jsp/planworkschedule/updatetimeattendance.jsp`, `/jsp/planworkschedule/updateworkschedule_total.jsp`

## `reportattendance/filtertimeevaluation_sumaryc.jsp`

- ชื่อ/หัวข้อ: SCHEDULE_FILTER_PAGE · 185 บรรทัด
- อ่านตาราง: `employeegroupemployeegroup`, `employeetypeemployeetype`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/jsp/planworkschedule/updateworkschedule_total.jsp`

## `reportattendance/filtertimeevaluation_summary.jsp`

- ชื่อ/หัวข้อ: TIME SUMMARY · 444 บรรทัด
- พารามิเตอร์: `startdate`, `enddate`
- อ่านตาราง: `employeeemployee`, `employeegroupemployeegroup`, `employeetypeemployeetype`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`, `/jsp/util/display/holiday.jsp`, `/jsp/planworkschedule/updatetimeattendance.jsp`, `/jsp/planworkschedule/updateworkschedule_total.jsp`

## `reportattendance/filtertimerecord.jsp`

- ชื่อ/หัวข้อ: TIME RECORD · 355 บรรทัด
- พารามิเตอร์: `startdate`, `enddate`
- อ่านตาราง: `branchbranch`, `departmentdepartment`, `employeeemployee`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`, `/jsp/util/display/holiday.jsp`

## `reportattendance/filterworkhour.jsp`

- ชื่อ/หัวข้อ: WORK HOUR · 290 บรรทัด
- พารามิเตอร์: `startdate`, `enddate`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`, `/jsp/planworkschedule/evaluationworkhour.jsp`

## `reportattendance/filterworkschedule.jsp`

- ชื่อ/หัวข้อ: Work Schedule · 281 บรรทัด
- พารามิเตอร์: `startdate`, `enddate`
- อ่านตาราง: `employeegroupemployeegroup`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`, `/reportattendance/updateworkschedule.jsp`

## `reportattendance/updateworkschedule.jsp`

- 36 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`
- include: `../WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `../WEB-INF/jsp/tools.jsp`

