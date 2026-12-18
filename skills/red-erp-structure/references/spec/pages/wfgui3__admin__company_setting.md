# หน้า JSP: `wfgui3/admin/company_setting`

5 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/admin/company_setting/change.jsp`

- 164 บรรทัด
- พารามิเตอร์: `show`
- Facade: `SystemparameterFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `changeupdate.jsp`, `editsystempara.jsp`

## `WEB-INF/jsp/wfgui3/admin/company_setting/changeupdate.jsp`

- 252 บรรทัด
- พารามิเตอร์: `query1`, `query2`, `show`, `total`, `sysid_`, `detailorderno_`, `keyname_`
- อ่านตาราง: `systemparametersystemparameterparamitem`, `systemparametersystemparameterparamitem_customize`
- เขียนตาราง: `insert systemparametersystemparameterparamitem`, `insert systemparametersystemparameterparamitem_customize`
- Facade: `WFUtilityFacade`, `SystemparameterFacade`, `AfdFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `systemparaconf.jsp`

## `WEB-INF/jsp/wfgui3/admin/company_setting/editsystempara.jsp`

- ชื่อ/หัวข้อ: Upload · 278 บรรทัด
- พารามิเตอร์: `query`, `code2`, `code`, `systemparameterid`, `keyname`, `keyvalue`, `description`
- อ่านตาราง: `systemparametersystemparameter`, `systemparametersystemparameterparamitem`
- เขียนตาราง: `insert systemparametersystemparameterparamitem`
- Facade: `WFUtilityFacade`
- include: `../../../tools.jsp`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `../../../tools.jsp`, `change.jsp`, `systemparaconf.jsp`

## `WEB-INF/jsp/wfgui3/admin/company_setting/systemparaconf.jsp`

- 101 บรรทัด
- Facade: `SystemparameterFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `change.jsp`

## `WEB-INF/jsp/wfgui3/admin/company_setting/systemparamerge.jsp`

- 174 บรรทัด
- อ่านตาราง: `systemparametersystemparameterparamitem_customize`
- Facade: `WFUtilityFacade`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

