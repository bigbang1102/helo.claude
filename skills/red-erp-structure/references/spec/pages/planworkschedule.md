# หน้า JSP: `planworkschedule`

50 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/planworkschedule/ajax_employee.jsp`

- 28 บรรทัด
- พารามิเตอร์: `action`, `employeegroupID`, `startdate`, `enddate`
- อ่านตาราง: `employeeemployee`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/planworkschedule/approve_assignworkschedule_total.jsp`

- ชื่อ/หัวข้อ: อนุมัติตารางการทำงาน · 1008 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`, `employeeid`, `employeetypeList`, `patternworkdaycode`, `employeegroupID`, `lockstatus`, `employeestatus`, `txdate`, `action`
- อ่านตาราง: `employeeemployee`, `employeegroupemployeegroup`, `employeetypeemployeetype`, `lock_schedulework`, `patternworkdaypatternworkday`, `patternworkdaypatternworkdayshiftitem`, `schedulework`, `schedulework_new`, `shifttimeshifttime`
- เขียนตาราง: `insert lock_schedulework`
- include: `../tools.jsp`, `theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `theme.jsp`, `schedulework_detail.jsp`, `/jsp/planworkschedule/listPatternworkday.jsp`, `/jsp/planworkschedule/update_assignworkschedule.jsp`, `/jsp/planworkschedule/listEmployee.jsp`

## `WEB-INF/jsp/planworkschedule/approve_timescan.jsp`

- ชื่อ/หัวข้อ: Information · 187 บรรทัด
- พารามิเตอร์: `action`, `employeeid`, `employeetypeList`, `iYear`, `iMonth`
- อ่านตาราง: `approve`, `employeeemployee`, `employeegroupemployeegroup`, `employeetypeemployeetype`, `leaveformleaveform`, `leaveformleaveformdetail`, `leavetypeleavetype`, `shiftchangerequestshiftchangerequest`, `shiftchangerequestshiftchangerequestdetail`, `shifttimeshifttime`, `timescanupdatetimescanupdate`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/jsp/timescanupdate/timescanupdate/timescanupdate/timescanupdate-controller.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `/jsp/planworkschedule/update_approve.jsp`

## `WEB-INF/jsp/planworkschedule/approve_workday.jsp`

- ชื่อ/หัวข้อ: รายการรออนุมัติ · 241 บรรทัด
- พารามิเตอร์: `action`, `employeeid`, `employeetypeList`, `iYear`, `iMonth`
- อ่านตาราง: `approve`, `employeeemployee`, `employeegroupemployeegroup`, `employeetypeemployeetype`, `leaveformleaveform`, `leaveformleaveformdetail`, `leavetypeleavetype`, `shiftchangerequestshiftchangerequest`, `shiftchangerequestshiftchangerequestdetail`, `shifttimeshifttime`
- include: `../tools.jsp`, `theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `theme.jsp`, `/jsp/leaveform/leaveform/leaveform/leaveform-controller.jsp`, `/jsp/shiftchangerequest/shiftchangerequest/shiftchangerequest/shiftchangerequest-controller.jsp`, `/jsp/planworkschedule/findpiidbytxno.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `/jsp/planworkschedule/update_approve.jsp`

## `WEB-INF/jsp/planworkschedule/assignworkschedule_total.jsp`

- ชื่อ/หัวข้อ: กำหนดตารางการทำงาน · 1030 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`, `employeeid`, `employeetypeList`, `patternworkdaycode`, `employeegroupID`, `lockstatus`, `employeestatus`, `txdate`, `action`
- อ่านตาราง: `employeeemployee`, `employeegroupemployeegroup`, `employeetypeemployeetype`, `lock_schedulework`, `patternworkdaypatternworkday`, `patternworkdaypatternworkdayshiftitem`, `schedulework`, `schedulework_new`, `shifttimeshifttime`
- เขียนตาราง: `insert lock_schedulework`
- include: `../tools.jsp`, `theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `theme.jsp`, `schedulework_detail.jsp`, `/jsp/planworkschedule/listPatternworkday.jsp`, `/jsp/planworkschedule/update_assignworkschedule.jsp`, `/jsp/planworkschedule/update_assignworkschedule_new.jsp`, `/jsp/planworkschedule/listEmployee.jsp`

## `WEB-INF/jsp/planworkschedule/assignworkschedule_total2.jsp`

- ชื่อ/หัวข้อ: กำหนดตารางการทำงาน · 794 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`, `employeeid`, `employeetypeList`, `patternworkdaycode`, `employeegroupID`, `lockstatus`, `employeestatus`, `txdate`, `action`
- อ่านตาราง: `employeeemployee`, `employeegroupemployeegroup`, `employeetypeemployeetype`, `lock_schedulework`, `patternworkdaypatternworkday`, `patternworkdaypatternworkdayshiftitem`, `schedulework`, `schedulework_new`, `shifttimeshifttime`
- เขียนตาราง: `insert lock_schedulework`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `schedulework_detail.jsp`, `/jsp/planworkschedule/listPatternworkday.jsp`, `/jsp/planworkschedule/update_assignworkschedule.jsp`, `/jsp/planworkschedule/listEmployee.jsp`

## `WEB-INF/jsp/planworkschedule/confirm_assignworkschedule_total.jsp`

- ชื่อ/หัวข้อ: ยืนยันตารางการทำงาน · 1011 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`, `employeeid`, `employeetypeList`, `patternworkdaycode`, `employeegroupID`, `lockstatus`, `employeestatus`, `txdate`, `action`
- อ่านตาราง: `employeeemployee`, `employeegroupemployeegroup`, `employeetypeemployeetype`, `lock_schedulework`, `patternworkdaypatternworkday`, `patternworkdaypatternworkdayshiftitem`, `schedulework`, `schedulework_new`, `shifttimeshifttime`
- เขียนตาราง: `insert lock_schedulework`
- include: `../tools.jsp`, `theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `theme.jsp`, `schedulework_detail.jsp`, `/jsp/planworkschedule/listPatternworkday.jsp`, `/jsp/planworkschedule/update_assignworkschedule.jsp`, `/jsp/planworkschedule/listEmployee.jsp`

## `WEB-INF/jsp/planworkschedule/edittimedata.jsp`

- ชื่อ/หัวข้อ: นำข้อมูลเวลาเข้า-ออก งานเข้าระบบ · 545 บรรทัด
- พารามิเตอร์: `action`, `startdate`, `enddate`, `index`, `manual_status_`, `manual_shift_`, `manual_workdate_`, `manual_worktype_`, `manual_worktyp4_`, `scanid_`, `timescan_`
- อ่านตาราง: `employeeemployee`, `schedulework_new`, `shifttimeshifttime`, `timeattendance`, `timerecord`
- เขียนตาราง: `delete timeattendance`, `insert timeattendance`, `update timerecord`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/jsp/util/display/holiday.jsp`

## `WEB-INF/jsp/planworkschedule/evaluationtimedata.jsp`

- ชื่อ/หัวข้อ: ประมวลเวลาเข้า-ออก · 214 บรรทัด
- พารามิเตอร์: `action`, `startdate`, `enddate`
- อ่านตาราง: `employeeemployee`, `schedulework`, `timeattendance`, `timerecord`
- เขียนตาราง: `delete timeattendance`, `insert timeattendance`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/jsp/util/display/holiday.jsp`

## `WEB-INF/jsp/planworkschedule/evaluationworkhour.jsp`

- ชื่อ/หัวข้อ: ประมวลเวลา ชั่วโมงการทำงาน · 139 บรรทัด
- พารามิเตอร์: `action`, `startdate`, `enddate`
- อ่านตาราง: `employeeemployee`, `leaveformleaveform`, `schedulework_new`, `shifttimeshifttime`, `timeattendance`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/planworkschedule/filter_import.jsp`

- ชื่อ/หัวข้อ: นำข้อมูลเวลาเข้า-ออก งานเข้าระบบ · 242 บรรทัด
- พารามิเตอร์: `action`, `count`, `scan_`, `time_`, `name_`
- อ่านตาราง: `employeetypeemployeetype`, `importtimeimporttime`
- เขียนตาราง: `insert timerecord`
- include: `../tools.jsp`, `theme.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `theme.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `uploadgui-2.jsp`, `/redtools/generate/alert.jsp`

## `WEB-INF/jsp/planworkschedule/filter_inout.jsp`

- ชื่อ/หัวข้อ: SCHEDULE_FILTER_PAGE · 186 บรรทัด
- อ่านตาราง: `employeeemployee`, `employeegroupemployeegroup`, `employeetypeemployeetype`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `ajax_employee.jsp`, `/jsp/planworkschedule/inout_detail.jsp`

## `WEB-INF/jsp/planworkschedule/filter_timeattendancesummary.jsp`

- ชื่อ/หัวข้อ: UpdateTimeAttendanceSummary · 341 บรรทัด
- อ่านตาราง: `employeeemployee`, `employeetypeemployeetype`
- Facade: `TimeattendanceFacade`
- include: `../tools.jsp`, `theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `theme.jsp`, `/jsp/wf/wf-newbpi-doflow2.jsp`, `/savehandler/savehandler.jsp`, `-controller.jsp`, `/jsp/util/display/savehandler2.jsp`, `/jsp/generic/maingenericxml-controller.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`

## `WEB-INF/jsp/planworkschedule/filterschedule.jsp`

- ชื่อ/หัวข้อ: SCHEDULE_FILTER_PAGE · 185 บรรทัด
- อ่านตาราง: `employeegroupemployeegroup`, `employeetypeemployeetype`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/jsp/planworkschedule/planworkschedule_total.jsp`

## `WEB-INF/jsp/planworkschedule/filterschedule_assign.jsp`

- ชื่อ/หัวข้อ: SCHEDULE_FILTER_PAGE · 249 บรรทัด
- อ่านตาราง: `employeegroupemployeegroup`, `employeetypeemployeetype`
- include: `../tools.jsp`, `theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `theme.jsp`, `/jsp/planworkschedule/assignworkschedule_total.jsp`

## `WEB-INF/jsp/planworkschedule/filterschedule_empl.jsp`

- ชื่อ/หัวข้อ: SCHEDULE_FILTER_PAGE · 152 บรรทัด
- อ่านตาราง: `employeeemployee`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `planworkschedule.jsp`

## `WEB-INF/jsp/planworkschedule/filterschedule_inout.jsp`

- ชื่อ/หัวข้อ: SCHEDULE_FILTER_PAGE · 186 บรรทัด
- อ่านตาราง: `employeegroupemployeegroup`, `employeetypeemployeetype`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/jsp/planworkschedule/inout_total.jsp`

## `WEB-INF/jsp/planworkschedule/filterschedule_update.jsp`

- ชื่อ/หัวข้อ: SCHEDULE_FILTER_PAGE · 251 บรรทัด
- อ่านตาราง: `employeegroupemployeegroup`, `employeetypeemployeetype`
- include: `../tools.jsp`, `theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `theme.jsp`, `/jsp/planworkschedule/updateworkschedule_total.jsp`

## `WEB-INF/jsp/planworkschedule/findpiidbytxno.jsp`

- 12 บรรทัด
- พารามิเตอร์: `txno`
- อ่านตาราง: `wfpiwfdilink`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/planworkschedule/holidayschedule.jsp`

- 326 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`, `coldate`, `employeeCode`, `patternworkdaycode`, `txdate`, `action`, `fieldname`, `formname`, `ebaGridID`, `row`, `col`
- อ่านตาราง: `employeeemployee`, `holidaycalendarholidaycalendar`, `holidaygroupholidaygroup`, `holidaygroupholidaygroupholidayitem`, `swapholidayrequestswapholidayrequest`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`

## `WEB-INF/jsp/planworkschedule/importtimedata.jsp`

- ชื่อ/หัวข้อ: นำข้อมูลเวลาเข้า-ออก งานเข้าระบบ · 318 บรรทัด
- พารามิเตอร์: `action`, `startdate`, `enddate`
- อ่านตาราง: `employeeemployee`, `timeattendance`, `timerecord`
- เขียนตาราง: `delete timeattendance`, `insert timeattendance`, `insert timerecord`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/jsp/util/display/holiday.jsp`
- URL ภายนอก: `http://202.170.122.52/why/registerip.sav`, `http://cityviva.dyndns.org:88/`, `http://localhost:8883/form/Download?sdate=`, `http://localhost:8883/csl/download`

## `WEB-INF/jsp/planworkschedule/importtimedataExcel.jsp`

- ชื่อ/หัวข้อ: นำข้อมูลเวลาเข้า-ออก งานเข้าระบบ · 211 บรรทัด
- พารามิเตอร์: `action`, `count`, `scan_`, `time_`, `name_`
- อ่านตาราง: `importtimeimporttime`
- เขียนตาราง: `insert timerecord`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `uploadgui-2.jsp`, `/redtools/generate/alert.jsp`

## `WEB-INF/jsp/planworkschedule/information_workday.jsp`

- ชื่อ/หัวข้อ: Information · 259 บรรทัด
- พารามิเตอร์: `action`, `employeeid`, `employeetypeList`, `workdate`
- อ่านตาราง: `employeeemployee`, `leaveformleaveform`, `shiftchangerequestshiftchangerequest`
- include: `../tools.jsp`, `theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `theme.jsp`, `/red/jsp/leaveform/leaveform/leaveform/leaveform-controller.jsp`, `/red/jsp/shiftchangerequest/shiftchangerequest/shiftchangerequest/shiftchangerequest-controller.jsp`, `/jsp/planworkschedule/findpiidbytxno.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`

## `WEB-INF/jsp/planworkschedule/inout_detail.jsp`

- ชื่อ/หัวข้อ: นำข้อมูลเวลาเข้า-ออก งานเข้าระบบ · 718 บรรทัด
- พารามิเตอร์: `action`, `startdate`, `enddate`, `employeeID`, `updatelist_in`, `updatelist_out`, `scanid`
- อ่านตาราง: `employeeemployee`, `schedulework_new`, `shifttimeshifttime`, `timeattendance`, `timerecord`
- เขียนตาราง: `delete timeattendance`, `insert timeattendance`, `update timerecord`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `edittimedata.jsp`, `/jsp/util/display/holiday.jsp`

## `WEB-INF/jsp/planworkschedule/inout_edittimedata.jsp`

- ชื่อ/หัวข้อ: นำข้อมูลเวลาเข้า-ออก งานเข้าระบบ · 464 บรรทัด
- พารามิเตอร์: `action`, `employeeid`, `employeetypeList`, `scanid`, `startdate`, `enddate`, `year`, `month`, `date`, `index`, `manual_status_`, `manual_shift_`, `manual_workdate_`, `manual_worktype_`, `scanid_`, `timescan_`
- อ่านตาราง: `employeeemployee`, `shifttimeshifttime`, `timeattendance`, `timerecord`
- เขียนตาราง: `delete timeattendance`, `insert timeattendance`, `update timerecord`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `inout_total.jsp`, `/jsp/util/display/holiday.jsp`

## `WEB-INF/jsp/planworkschedule/inout_total.jsp`

- ชื่อ/หัวข้อ: ตารางการทำงาน · 413 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`, `employeeid`, `employeetypeList`, `patternworkdaycode`, `txdate`, `action`, `updatedata`, `employeegroupID`
- อ่านตาราง: `employeeemployee`, `patternworkdaypatternworkday`, `patternworkdaypatternworkdayshiftitem`, `schedulework`, `schedulework_new`, `shifttimeshifttime`, `timeattendance`, `timerecord`
- เขียนตาราง: `delete timeattendance`, `insert timeattendance`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `oxcalendar.jsp`, `inout_edittimedata.jsp`

## `WEB-INF/jsp/planworkschedule/listEmployee.jsp`

- ชื่อ/หัวข้อ: ตารางการทำงาน · 123 บรรทัด
- พารามิเตอร์: `employeegroup`, `action`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/planworkschedule/listPatternworkday.jsp`

- ชื่อ/หัวข้อ: ตารางการทำงาน · 181 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`, `employeeid`, `start_day`, `end_day`, `defaultPatternWorkday`, `action`
- อ่านตาราง: `patternworkdaypatternworkday`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/planworkschedule/mainmenupage.jsp`

- ชื่อ/หัวข้อ: SCHEDULE_FILTER_PAGE · 135 บรรทัด
- อ่านตาราง: `employeetypeemployeetype`
- include: `../tools.jsp`, `theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `theme.jsp`, `/jsp/planworkschedule/filter_import.jsp`, `/jsp/planworkschedule/filter_timeattendancesummary.jsp`, `/jsp/planworkschedule/filterschedule_assign.jsp`, `/jsp/planworkschedule/filterschedule_update.jsp`, `/jsp/planworkschedule/confirm_assignworkschedule_total.jsp`, `/jsp/planworkschedule/approve_assignworkschedule_total.jsp`

## `WEB-INF/jsp/planworkschedule/oxshift.jsp`

- ชื่อ/หัวข้อ: เลือกกะการทำงาน · 90 บรรทัด
- พารามิเตอร์: `employeeid`, `txdate`, `shiftid`, `action`
- อ่านตาราง: `patternworkdaypatternworkday`
- เขียนตาราง: `insert schedulework`, `update schedulework`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`

## `WEB-INF/jsp/planworkschedule/planworkschedule.jsp`

- 494 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`, `employeeid`, `employeecode`, `shiftid`, `patternworkdaycode`, `txdate`, `action`, `fieldname`, `formname`
- อ่านตาราง: `employeeemployee`, `holidaycalendarholidaycalendar`, `holidaygroupholidaygroup`, `holidaygroupholidaygroupholidayitem`, `patternworkdaypatternworkday`, `schedulework`
- เขียนตาราง: `insert schedulework`, `update schedulework`
- Facade: `RunscheduleworkFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `oxshift.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `/jsp/wf/wf-newbpi-doflow2.jsp`, `/savehandler/savehandler.jsp`, `/jsp/util/display/savehandler2.jsp`, `/jsp/generic/maingenericxml-controller.jsp`

## `WEB-INF/jsp/planworkschedule/planworkschedule2.jsp`

- ชื่อ/หัวข้อ: ตารางการทำงาน · 482 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`, `employeeid`, `employeecode`, `shiftid`, `patternworkdaycode`, `txdate`, `action`
- อ่านตาราง: `employeeemployee`, `holidaycalendarholidaycalendar`, `holidaygroupholidaygroup`, `holidaygroupholidaygroupholidayitem`, `patternworkdaypatternworkday`, `schedulework`
- เขียนตาราง: `insert schedulework`, `update schedulework`
- Facade: `RunscheduleworkFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `planworkschedule.jsp`, `oxshift.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `/jsp/wf/wf-newbpi-doflow2.jsp`, `/savehandler/savehandler.jsp`, `/jsp/util/display/savehandler2.jsp`, `/jsp/generic/maingenericxml-controller.jsp`

## `WEB-INF/jsp/planworkschedule/planworkschedule_total.jsp`

- ชื่อ/หัวข้อ: ตารางการทำงาน · 381 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`, `employeeid`, `employeetypeList`, `patternworkdaycode`, `txdate`, `action`, `employeegroupID`
- อ่านตาราง: `employeeemployee`, `employeegroupemployeegroup`, `employeetypeemployeetype`, `patternworkdaypatternworkday`, `patternworkdaypatternworkdayshiftitem`, `schedulework`, `schedulework_new`, `shifttimeshifttime`
- เขียนตาราง: `insert schedulework`, `update schedulework`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `oxcalendar.jsp`

## `WEB-INF/jsp/planworkschedule/planworkschedule_total2.jsp`

- ชื่อ/หัวข้อ: ตารางการทำงาน · 308 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`, `employeeid`, `employeecode`, `shiftid`, `patternworkdaycode`, `txdate`, `action`
- อ่านตาราง: `employeeemployee`, `patternworkdaypatternworkday`, `schedulework`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `oxshift.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`

## `WEB-INF/jsp/planworkschedule/reportpage.jsp`

- ชื่อ/หัวข้อ: SCHEDULE_FILTER_PAGE · 129 บรรทัด
- อ่านตาราง: `employeetypeemployeetype`
- include: `../tools.jsp`, `theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `theme.jsp`, `/jsp/planworkschedule/mainmenupage.jsp`, `/jsp/planworkschedule/filterschedule_assign.jsp`, `/jsp/planworkschedule/filterschedule_update.jsp`, `/jsp/planworkschedule/confirm_assignworkschedule_total.jsp`, `/jsp/planworkschedule/approve_assignworkschedule_total.jsp`

## `WEB-INF/jsp/planworkschedule/runschedule.jsp`

- ชื่อ/หัวข้อ: run schedule · 102 บรรทัด
- พารามิเตอร์: `action`
- อ่านตาราง: `runscheduleworkrunschedulework`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/planworkschedule/schedulework_detail.jsp`

- 200 บรรทัด
- พารามิเตอร์: `workdate`, `employeegroupID`, `employeetypeList`
- อ่านตาราง: `employeeemployee`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/planworkschedule/theme.jsp`

- 621 บรรทัด
- อ่านตาราง: `employeeemployee`
- เรียกหน้าอื่น: `mainmenupage.jsp`

## `WEB-INF/jsp/planworkschedule/timerecord.jsp`

- 54 บรรทัด
- URL ภายนอก: `http://202.170.122.52/fingerscan/registerip.sav`

## `WEB-INF/jsp/planworkschedule/update_approve.jsp`

- 115 บรรทัด
- พารามิเตอร์: `txtype`, `txno`, `approvekey`, `createtime`, `status`, `remark`, `remark2`, `bp_Name`
- Facade: `ApproveFacade`, `WFControllerFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/planworkschedule/update_approvex.jsp`

- 115 บรรทัด
- พารามิเตอร์: `txtype`, `txno`, `approvekey`, `createtime`, `status`, `remark`, `remark2`, `bp_Name`
- Facade: `ApproveFacade`, `WFControllerFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/planworkschedule/update_assignworkschedule.jsp`

- 14 บรรทัด
- พารามิเตอร์: `employeeid`, `patternworkdayid`, `defaultpatternworkdayid`, `workdate`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/planworkschedule/update_assignworkschedule_new.jsp`

- 45 บรรทัด
- พารามิเตอร์: `employeeid`, `startDate`, `endDate`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/planworkschedule/updatetimeattendance.jsp`

- 136 บรรทัด
- พารามิเตอร์: `startdate`, `enddate`
- อ่านตาราง: `employeeemployee`, `timeattendance`, `timerecord`
- เขียนตาราง: `delete timeattendance`, `insert timeattendance`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/planworkschedule/updatetimescan.jsp`

- ชื่อ/หัวข้อ: สร้างเอกสาร ใบแทนแสกนนิ้ว · 494 บรรทัด
- พารามิเตอร์: `action`, `employeeCode`, `workdate`
- อ่านตาราง: `employeeemployee`, `employeegroupemployeegroup`, `shifttimeshifttime`
- Facade: `TimescanupdateFacade`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `/jsp/wf/wf-newbpi-doflow2.jsp`, `/savehandler/savehandler.jsp`, `/jsp/util/display/savehandler2.jsp`, `/jsp/generic/maingenericxml-controller.jsp`

## `WEB-INF/jsp/planworkschedule/updateworkschedule.jsp`

- 955 บรรทัด
- พารามิเตอร์: `actionselect`, `action`, `employeeid`, `employeetypeList`, `workdate`, `year`, `month`, `date`
- อ่านตาราง: `employeeemployee`, `leaveformleaveform`, `leavetypeleavetype`, `schedulework_new`, `shiftchangerequestshiftchangerequest`, `shifttimeshifttime`
- Facade: `ShiftchangerequestFacade`, `LeaveformFacade`, `OtformFacade`
- include: `../tools.jsp`, `theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `theme.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`, `/jsp/planworkschedule/validate.jsp`, `/jsp/wf/wf-newbpi-doflow2.jsp`, `/savehandler/savehandler.jsp`, `/jsp/util/display/savehandler2.jsp`, `/jsp/generic/maingenericxml-controller.jsp`

## `WEB-INF/jsp/planworkschedule/updateworkschedule_total.jsp`

- 721 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`, `employeeid`, `employeetypeList`, `patternworkdaycode`, `employeegroupID`, `txdate`, `action`, `employeestatus`
- อ่านตาราง: `employeeemployee`, `employeegroupemployeegroup`, `employeetypeemployeetype`, `leaveformleaveform`, `leaveformleaveformdetail`, `otformotform`, `patternworkdaypatternworkday`, `patternworkdaypatternworkdayshiftitem`, `schedulework`, `schedulework_new`, `shiftchangerequestshiftchangerequest`, `shiftchangerequestshiftchangerequestdetail`, `shifttimeshifttime`
- include: `../tools.jsp`, `theme.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `theme.jsp`, `updateworkschedule.jsp`, `schedulework_detail.jsp`, `information_workday.jsp`, `approve_workday.jsp`

## `WEB-INF/jsp/planworkschedule/uploadgui-2.jsp`

- 309 บรรทัด
- พารามิเตอร์: `browse`, `importtimeCode2`, `filetype`
- อ่านตาราง: `employeeemployee`, `importtimeimporttime`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `com.jsp`, `xxxuploadgui-2.jsp`, `filter_import.jsp`, `importtimedataExcel.jsp`

## `WEB-INF/jsp/planworkschedule/validate.jsp`

- 39 บรรทัด
- พารามิเตอร์: `action`, `workdate`, `shiftCode`, `employeeid`
- อ่านตาราง: `schedulework_new`, `shiftchangerequestshiftchangerequest`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`

## `WEB-INF/jsp/planworkschedule/workschedule.jsp`

- 336 บรรทัด
- พารามิเตอร์: `iYear`, `iMonth`, `colshifttimecode`, `colshifttimename`, `coldate`, `employeeCode`, `patternworkdaycode`, `txdate`, `action`, `fieldname`, `formname`, `ebaGridID`, `row`, `col`
- อ่านตาราง: `employeeemployee`, `holidaycalendarholidaycalendar`, `holidaygroupholidaygroup`, `holidaygroupholidaygroupholidayitem`, `patternworkdaypatternworkday`, `schedulework`
- include: `../tools.jsp`
- เรียกหน้าอื่น: `../tools.jsp`, `/jsp/wf/wf-clearsession-wfbusinessprocesskey.jsp`

