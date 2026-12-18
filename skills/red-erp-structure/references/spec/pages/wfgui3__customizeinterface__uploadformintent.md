# หน้า JSP: `wfgui3/customizeinterface/uploadformintent`

5 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/uploadformintent/customize_interface_function.jsp`

- 843 บรรทัด
- พารามิเตอร์: `___return`
- อ่านตาราง: `btncpropertyfieldmap`, `btncvariable`, `employeeemployee`, `redposvariable`, `redretailvariable`, `wfpiwfdilink`
- Facade: `WFUtilityFacade`, `WFControllerFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `REDScriptCalculate.getcurrenttimestamp`, `REDScriptCalculate.getcurrenttime`, `REDScriptCalculate.getcurrentdate`, `REDScriptCalculate.replacementSUM`, `REDScriptCalculate.replacementAVG`, `REDScriptCalculate.getJavaIF`
- เรียกหน้าอื่น: `bankreconcileoricess.jsp`, `bankreconcileprocess.jsp`, `initBeanshell.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/uploadformintent/getRowAttachfile.jsp`

- 162 บรรทัด · ตอบ JSON
- พารามิเตอร์: `id`, `selectType`, `orderno`, `filename`, `des`
- อ่านตาราง: `formintentformintent`, `formintentformintentattachitem`
- เขียนตาราง: `insert formintentformintentattachitem`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/uploadformintent/index.jsp`

- 269 บรรทัด · ตอบ JSON
- อ่านตาราง: `formintentformintent`
- include: `uploadinterface.html`
- เรียกหน้าอื่น: `red.kernel.web.util.jsp`, `getRowAttachfile.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/uploadformintent/tools.jsp`

- 825 บรรทัด
- อ่านตาราง: `syscounter`
- เขียนตาราง: `insert syscounter`, `update syscounter`

## `WEB-INF/jsp/wfgui3/customizeinterface/uploadformintent/upload.jsp`

- 148 บรรทัด
- พารามิเตอร์: `foldername`, `browse`, `filetype`, `namefile`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `com.jsp`

