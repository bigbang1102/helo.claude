# หน้า JSP: `login`

15 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `login/gui3.jsp`

- 11 บรรทัด
- เรียกหน้าอื่น: `plus.jsp`

## `login/loginreportserver.jsp`

- 19 บรรทัด
- พารามิเตอร์: `ssousername`, `ssopassword`
- เรียกหน้าอื่น: `login-reportserver.jsp`, `/jsp/wfgui3/mainmenugui3.jsp`

## `login/loginreportxml.jsp`

- 293 บรรทัด
- พารามิเตอร์: `xmltype`, `fieldlist`, `modulename`, `key`, `reportname`, `username`
- อ่านตาราง: `employeeemployee`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `posinterfacereportxml.jsp`

## `login/plus.jsp`

- 46 บรรทัด
- include: `/WEB-INF/jsp/cH-edition-entry-guard.jsp`
- เรียกหน้าอื่น: `gui3.jsp`, `/WEB-INF/jsp/cH-edition-entry-guard.jsp`, `login-gui3.jsp`, `login-url-error.jsp`, `/jsp/login-term_con-check.jsp`

## `login/pm.jsp`

- 8 บรรทัด
- เรียกหน้าอื่น: `login-pm.jsp`, `/jsp/wfgui3/customizeinterface/projectmanagement/mainpage.jsp`

## `login/posgoldgui.jsp`

- 23 บรรทัด
- เรียกหน้าอื่น: `login-posgoldgui.jsp`, `/jsp/login-term_con-check.jsp`, `/jsp/wfgui3/customizeinterface/customize3/maincustomize2menu.jsp`, `/jsp/wfgui3/customizeinterface/customizemainmenu/maincustomizemenu.jsp`, `posgui5error.jsp`

## `login/posgui4.jsp`

- 17 บรรทัด
- เรียกหน้าอื่น: `login-posgui4.jsp`, `/jsp/wfgui3/customizeinterface/customize2/maincustomize2menu.jsp`, `posgui4error.jsp`

## `login/posgui4error.jsp`

- 11 บรรทัด
- เรียกหน้าอื่น: `/login/gui3.jsp`

## `login/posgui5.jsp`

- 23 บรรทัด
- เรียกหน้าอื่น: `login-posgui5.jsp`, `/jsp/wfgui3/customizeinterface/customizemainmenu/maincustomizemenu.jsp`, `posgui5error.jsp`

## `login/posgui5error.jsp`

- 3 บรรทัด

## `login/posguierror.jsp`

- 190 บรรทัด
- ฟังก์ชันที่เรียก: `SystemCoreFunction.getSystemParameter`
- เรียกหน้าอื่น: `/login/registerpos.jsp`

## `login/quick.jsp`

- 40 บรรทัด
- include: `/WEB-INF/jsp/cH-edition-entry-guard.jsp`
- เรียกหน้าอื่น: `login.jsp`, `gui3.jsp`, `/WEB-INF/jsp/cH-edition-entry-guard.jsp`, `login-quick.jsp`, `/jsp/login-term_con-check.jsp`

## `login/registerpos.jsp`

- 12 บรรทัด
- เรียกหน้าอื่น: `login-gui3.jsp`, `gui3.jsp`, `/jsp/wfgui3/admin/terminal/register.jsp`

## `login/ssogui.jsp`

- 12 บรรทัด
- พารามิเตอร์: `ssousername`, `ssopassword`
- เรียกหน้าอื่น: `login-ssogui.jsp`, `/jsp/wfgui3/init-ssogui.jsp`

## `login/ssoguiaction.jsp`

- 65 บรรทัด
- พารามิเตอร์: `ssocheckuserlogintime`, `ssomainservercontext`, `ssooutletcode`, `ssousername`, `ssopassword`, `ssocompanynamespace`, `actiontype`, `loginbysystem`, `pageurl`
- เรียกหน้าอื่น: `login-ssoguiaction.jsp`, `/login/posgui4error.jsp`
- URL ภายนอก: `http://host/ace/loginsso?token=[REDACTED]&ssousername=admin&ssopassword=[REDACTED]&ssocompanyid=1004400006&pageurl=%2Fallocation%2Findex.face%3FprojectId%3D1%26page_id%3D`

