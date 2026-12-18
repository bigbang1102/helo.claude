# หน้า JSP: `wfgui3/printform`

5 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/printform/create_temp_form_gltx - Copy.jsp`

- 393 บรรทัด
- พารามิเตอร์: `txno`, `txtype`, `empName`
- อ่านตาราง: `apap`, `apapdeposititem`, `apapmaterialitem`, `apappaymentitem`, `arar`, `arardeposititem`, `ararmaterialitem`, `ararpaymentitem`, `bankbookbankbook`, `businessdocumentattributebusinessdocumentattribute`, `businessdocumentattributebusinessdocumentattributeattributeitem`, `businesspartnerbusinesspartner`, `clearingclearing`, `clearingclearingapitem`, `clearingclearingaritem`, `departmentdepartment`, `gdgd`, `gdgdmaterialitem`, `gigi`, `gigimaterialitem`, `glaccountglaccount`, `glaccounttypeglaccounttype`, `glprocessformatglprocessformat`, `glprocessformatglprocessformatgltypeitem`, `glprocessformatglprocessformatmovementtypeitem`, `gltypegltype`, `grgr`, `grgrmaterialitem`, `inbounddeliveryinbounddelivery`, `inputtaxinputtax` … (+32)
- เขียนตาราง: `delete temp_form_gltx`, `insert temp_form_gltx`
- Facade: `PvFacade`, `RvFacade`, `ApFacade`, `ArFacade`, `GiFacade`, `GrFacade`, `GdFacade`, `QpFacade`, `QrFacade`, `InputtaxFacade`, `PurchasetaxinvoiceFacade`, `PricechangeFacade`, `ClearingFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `/reporttemplate/report-tools.jsp`
- เรียกหน้าอื่น: `/reporttemplate/report-tools.jsp`, `create_temp_form_gltx.jsp`

## `WEB-INF/jsp/wfgui3/printform/create_temp_form_gltx.jsp`

- 393 บรรทัด
- พารามิเตอร์: `txno`, `txtype`, `empName`
- อ่านตาราง: `apap`, `apapdeposititem`, `apapmaterialitem`, `apappaymentitem`, `arar`, `arardeposititem`, `ararmaterialitem`, `ararpaymentitem`, `bankbookbankbook`, `businessdocumentattributebusinessdocumentattribute`, `businessdocumentattributebusinessdocumentattributeattributeitem`, `businesspartnerbusinesspartner`, `clearingclearing`, `clearingclearingapitem`, `clearingclearingaritem`, `departmentdepartment`, `gdgd`, `gdgdmaterialitem`, `gigi`, `gigimaterialitem`, `glaccountglaccount`, `glaccounttypeglaccounttype`, `glprocessformatglprocessformat`, `glprocessformatglprocessformatgltypeitem`, `glprocessformatglprocessformatmovementtypeitem`, `gltypegltype`, `grgr`, `grgrmaterialitem`, `inbounddeliveryinbounddelivery`, `inputtaxinputtax` … (+32)
- เขียนตาราง: `delete temp_form_gltx`, `insert temp_form_gltx`
- Facade: `PvFacade`, `RvFacade`, `ApFacade`, `ArFacade`, `GiFacade`, `GrFacade`, `GdFacade`, `QpFacade`, `QrFacade`, `InputtaxFacade`, `PurchasetaxinvoiceFacade`, `PricechangeFacade`, `ClearingFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `/reporttemplate/report-tools.jsp`
- เรียกหน้าอื่น: `/reporttemplate/report-tools.jsp`

## `WEB-INF/jsp/wfgui3/printform/create_temp_form_serial.jsp`

- 303 บรรทัด
- พารามิเตอร์: `txno`, `txtype`
- อ่านตาราง: `gigi`, `grgr`, `inbounddeliveryinbounddelivery`, `materialmaterial`, `outbounddeliveryoutbounddelivery`, `temp_form_serial`, `transferstockrequesttransferstockrequest`, `transferstocktransferstock`
- เขียนตาราง: `delete temp_form_serial`, `insert temp_form_serial`
- include: `/reporttemplate/report-tools.jsp`
- เรียกหน้าอื่น: `/reporttemplate/report-tools.jsp`

## `WEB-INF/jsp/wfgui3/printform/wf-confirm-printgui3.jsp`

- ชื่อ/หัวข้อ: PrintForm · 41 บรรทัด
- พารามิเตอร์: `txType`, `txNo`, `status`, `formcode`, `formpath`, `formname`, `exportTo`
- เรียกหน้าอื่น: `/jsp/wfgui3/printform/wf-display-printgui3.jsp`

## `WEB-INF/jsp/wfgui3/printform/wf-display-printgui3.jsp`

- ชื่อ/หัวข้อ: Print · 235 บรรทัด
- พารามิเตอร์: `txType`, `txNo`, `status`, `formcode`, `formpath`, `formname`, `exportTo`
- อ่านตาราง: `employeeemployee`
- เขียนตาราง: `insert wfmanageprintformhistory`
- include: `../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/reporttemplate/business-entity.jsp`
- เรียกหน้าอื่น: `../../tools.jsp`, `/WEB-INF/jsp/util/display/displayFunction.jsp`, `/WEB-INF/jsp/util/display/theme.jsp`, `/WEB-INF/jsp/util/display/displayMultilanguage.jsp`, `/reporttemplate/business-entity.jsp`, `/jsp/wfgui3/printform/create_temp_form_serial.jsp`, `/jsp/wfgui3/printform/create_temp_form_gltx.jsp`

