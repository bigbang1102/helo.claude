# หน้า JSP: `wfgui3/admin/adminconfig`

21 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/Corparate_Organizer.jsp`

- ชื่อ/หัวข้อ: ORGANIZATION · 215 บรรทัด
- อ่านตาราง: `department`, `position`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `manage_department.jsp`, `manage_position.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/add_group.jsp`

- ชื่อ/หัวข้อ: Customize · 273 บรรทัด
- พารามิเตอร์: `displayname`, `workType`, `displayType`, `sticon`, `action`, `tmpID`, `newID`, `maxOrderno`, `role`, `groupID`
- อ่านตาราง: `userrole`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `selecticon.jsp`, `wfgui/uploadicongui.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/add_user_management.jsp`

- 524 บรรทัด
- พารามิเตอร์: `action`, `ID`, `user_name`, `user_pass`, `user_pin`, `idcardno`, `name`, `address`, `email`, `mobile`, `internalphone`, `description`, `rePage`, `showfield_count`, `showfield_orderno_`, `showfield_key_`, `token_type_`, `sender_valuefrom_`
- อ่านตาราง: `syscounter`, `users`, `usersaccesskeydetail`
- เขียนตาราง: `delete usersaccesskeydetail`, `insert department`, `insert position`, `insert users`, `insert usersaccesskeydetail`, `insert usersdetail`, `update syscounter`, `update users`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `add_user_management_check_pincode.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/add_user_management_check_pincode.jsp`

- 42 บรรทัด
- พารามิเตอร์: `user_pin`, `username`
- อ่านตาราง: `users`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/adddetailmenu.jsp`

- ชื่อ/หัวข้อ: Customize · 1053 บรรทัด
- พารามิเตอร์: `displayname`, `displayname2`, `wfkeysearch`, `wffromsearch`, `isopennewpage`, `bd`, `bp`, `ir`, `sticon`, `displayID`, `roleID`, `action`, `tmpID`, `newID`, `vsctaskname`, `maxOrderno`, `groupname`, `groupID`, `url`, `grouptype`, `chkGroup`, `role`
- อ่านตาราง: `userrole`
- Facade: `NameFacade`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `getDatafromDT.jsp`, `_context_/inquiryandreport/get_data_xml_inquiryreport.jsp`, `-controller.jsp`, `selecticon.jsp`, `wfgui/uploadicongui.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/delete_detail.jsp`

- ชื่อ/หัวข้อ: Customize · 120 บรรทัด
- พารามิเตอร์: `displayname`, `action`, `displayID`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/delete_group.jsp`

- ชื่อ/หัวข้อ: Customize · 149 บรรทัด
- พารามิเตอร์: `displayname`, `actionPage`, `chkdetail`, `groupID`
- อ่านตาราง: `usermenu`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/favor.jsp`

- ชื่อ/หัวข้อ: Upload · 562 บรรทัด
- พารามิเตอร์: `action`, `fromfield`, `tofield`, `userrole`
- อ่านตาราง: `usermenu`, `userrole`
- เขียนตาราง: `delete usermenu`, `update usermenu`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `delete_group.jsp`, `delete_detail.jsp`, `add_group.jsp`, `adddetailmenu.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/manage_department.jsp`

- ชื่อ/หัวข้อ: MANAGE DEPARTMENT · 511 บรรทัด
- พารามิเตอร์: `action`, `depcode`, `input_depname`, `input_depcode`, `input_depdesc`
- อ่านตาราง: `department`, `position`, `positiondetail`, `syscounter`, `userrole`
- เขียนตาราง: `delete department`, `delete position`, `delete positiondetail`, `delete userrole`, `insert department`, `insert position`, `insert positiondetail`, `insert userrole`, `update department`, `update syscounter`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/manage_position.jsp`

- ชื่อ/หัวข้อ: MANAGE POSITION · 515 บรรทัด
- พารามิเตอร์: `action`, `posname`, `depcode`, `input_posname`, `input_posdesc`
- อ่านตาราง: `department`, `position`, `positiondetail`, `syscounter`, `userrole`, `viewsecurity`
- เขียนตาราง: `delete position`, `delete positiondetail`, `delete userrole`, `delete viewsecurity`, `insert position`, `insert positiondetail`, `insert userrole`, `update position`, `update syscounter`, `update userrole`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `viewsecurity_management_select.jsp`, `viewsecurity_management_xml.jsp`, `favor.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/manage_usersdetail.jsp`

- ชื่อ/หัวข้อ: MANAGE USERSDETAIL · 228 บรรทัด
- พารามิเตอร์: `action`, `username`, `positionname`, `departmentcode`
- อ่านตาราง: `department`, `position`, `users`, `usersdetail`
- เขียนตาราง: `delete usersdetail`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `userdetail_management_new_edition.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/manageuser.jsp`

- 285 บรรทัด
- พารามิเตอร์: `employeeCodeList`, `positionCode`, `positionid`
- อ่านตาราง: `employeeemployee`, `usersdetail`
- เขียนตาราง: `delete usersdetail`, `insert usersdetail`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/tools.jsp`

- 961 บรรทัด
- อ่านตาราง: `syscounter`
- เขียนตาราง: `insert syscounter`, `update syscounter`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/update_user_role.jsp`

- ชื่อ/หัวข้อ: UERROLE · 290 บรรทัด
- อ่านตาราง: `employeeemployee`, `positionposition`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `/jsp/favor.jsp`, `favor.jsp`, `/jsp/wfgui3/admin/adminconfig/manageuser.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/user_management_new_edition.jsp`

- ชื่อ/หัวข้อ: USER MANAGEMENT · 431 บรรทัด
- พารามิเตอร์: `action`, `orderbyname`, `userActive`, `input_user_name`, `input_user_pass`, `input_addusername`, `input_adduserpass`, `userActive_Delete`
- อ่านตาราง: `department`, `position`, `syscounter`, `users`, `usersdetail`, `usersterminaldetail`
- เขียนตาราง: `delete users`, `insert department`, `insert position`, `insert users`, `insert usersdetail`, `update syscounter`, `update users`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `manage_user.jsp`, `add_user_management.jsp`, `userdetail_management_new_edition.jsp`, `Corparate_Organizer.jsp`, `onlybyterminal.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/userdetail_management_new_edition.jsp`

- ชื่อ/หัวข้อ: USER MANAGEMENT · 288 บรรทัด
- พารามิเตอร์: `action`, `username`, `selectDepartment`, `selectPosition`, `userPositionActive_Delete`, `userDepartmentActive_Delete`
- อ่านตาราง: `department`, `position`, `users`, `usersdetail`
- เขียนตาราง: `delete usersdetail`, `insert usersdetail`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `user_management_new_edition.jsp`, `manage_usersdetail.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/userrole.jsp`

- ชื่อ/หัวข้อ: UERROLE · 167 บรรทัด
- อ่านตาราง: `userrole`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `/jsp/favor.jsp`, `favor.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/viewsecurity_management_db.jsp`

- ชื่อ/หัวข้อ: VIEWSECURITY MANAGEMENT · 1068 บรรทัด
- พารามิเตอร์: `rolename`, `xmlFile`, `subBDS`, `action`, `directoryTarget`, `amountModel`, `key_`, `amountRow_`, `fieldname_`, `attributename_`, `attributevalue_`
- อ่านตาราง: `userrole`, `viewsecurity`
- เขียนตาราง: `delete viewsecurity`, `insert viewsecurity`, `update viewsecurity`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `viewsecurity_management_xml.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/viewsecurity_management_select.jsp`

- ชื่อ/หัวข้อ: SELECT TYPE · 64 บรรทัด
- พารามิเตอร์: `rolename`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `viewsecurity_management_xml.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/viewsecurity_management_xml.jsp`

- ชื่อ/หัวข้อ: VIEWSECURITY MANAGEMENT · 162 บรรทัด
- พารามิเตอร์: `selectType`, `rolename`, `directoryTarget`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `viewsecurity_management_db.jsp`, `viewsecurity_management_xml2.jsp`

## `WEB-INF/jsp/wfgui3/admin/adminconfig/viewsecurity_management_xml2.jsp`

- ชื่อ/หัวข้อ: VIEWSECURITY MANAGEMENT · 126 บรรทัด
- พารามิเตอร์: `rolename`, `directoryTarget`, `xmlFile`
- include: `tools.jsp`
- เรียกหน้าอื่น: `tools.jsp`, `viewsecurity_management_db.jsp`

