# หน้า JSP: `wfgui3/customizeinterface/uploadformcustomer`

5 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/uploadformcustomer/customize_interface_function.jsp`

- 843 บรรทัด
- พารามิเตอร์: `___return`
- อ่านตาราง: `btncpropertyfieldmap`, `btncvariable`, `employeeemployee`, `redposvariable`, `redretailvariable`, `wfpiwfdilink`
- Facade: `WFUtilityFacade`, `WFControllerFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `REDScriptCalculate.getcurrenttimestamp`, `REDScriptCalculate.getcurrenttime`, `REDScriptCalculate.getcurrentdate`, `REDScriptCalculate.replacementSUM`, `REDScriptCalculate.replacementAVG`, `REDScriptCalculate.getJavaIF`
- เรียกหน้าอื่น: `bankreconcileoricess.jsp`, `bankreconcileprocess.jsp`, `initBeanshell.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/uploadformcustomer/getRowAttachfile.jsp`

- 162 บรรทัด · ตอบ JSON
- พารามิเตอร์: `id`, `selectType`, `orderno`, `filename`, `des`
- อ่านตาราง: `formcustomerformcustomer`, `formcustomerformcustomerattachitem`
- เขียนตาราง: `insert formcustomerformcustomerattachitem`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/uploadformcustomer/index.jsp`

- 300 บรรทัด · ตอบ JSON
- อ่านตาราง: `formcustomerformcustomer`
- include: `uploadinterface.html`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `getRowAttachfile.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/uploadformcustomer/tools.jsp`

- 827 บรรทัด
- อ่านตาราง: `syscounter`
- เขียนตาราง: `insert syscounter`, `update syscounter`

## `WEB-INF/jsp/wfgui3/customizeinterface/uploadformcustomer/upload.jsp`

- 146 บรรทัด
- พารามิเตอร์: `foldername`, `browse`, `filetype`, `namefile`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `com.jsp`

