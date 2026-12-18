# หน้า JSP: `wfgui3/customizeinterface/customizetemplate/member/new`

10 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_api_member.jsp`

- 441 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actiontype`, `fieldlist`, `tableName`, `mainkeycode`, `taxinvoiceinfocode`, `tel`, `taxid`, `code`, `txdate`, `membercode`, `lang`, `namespace`, `businesspartnercode`, `frugaltype`, `glaccountcode`, `movementtypecode`, `receivemethodcode`, `customertypecode`
- อ่านตาราง: `businesspartnerbusinesspartner`, `maincustomerkeymaincustomerkey`, `materialmaterial`, `membermember`, `membertypemembertype`, `posoutbounddeliveryposoutbounddeliverypaymentitem`, `postgoldsavingpostgoldsavingsummary`, `postmemberpointpostmemberpointsummary`, `promotionpromotion`, `pvpvpaymentitem`, `taxinvoiceinfotaxinvoiceinfo`
- Facade: `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_check_taxinvoiceinfo.jsp`

- 152 บรรทัด · ตอบ JSON
- พารามิเตอร์: `code`, `tel`, `taxid`, `name`, `address`, `province`, `zipcode`, `country`, `email`, `facebook`, `instagram`, `twitter`, `line`, `gender`, `business`, `birthdate`, `income`
- อ่านตาราง: `taxinvoiceinfotaxinvoiceinfo`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_create_businesspartner.jsp`

- 384 บรรทัด · ตอบ JSON
- พารามิเตอร์: `path_url`
- อ่านตาราง: `businesspartnerbusinesspartner`
- Facade: `WFControllerFacade`, `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.getAutoGenerateCode`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_create_member.jsp`

- 823 บรรทัด · ตอบ JSON
- พารามิเตอร์: `path_url`
- อ่านตาราง: `membermember`, `taxinvoiceinfotaxinvoiceinfo`
- Facade: `WFControllerFacade`, `TaxinvoiceinfoFacade`, `MemberFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `REDScriptCalculate.getAutoGenerateCode`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_create_taxinvoiceinfo.jsp`

- 410 บรรทัด · ตอบ JSON
- พารามิเตอร์: `path_url`
- อ่านตาราง: `taxinvoiceinfotaxinvoiceinfo`
- Facade: `WFControllerFacade`, `TaxinvoiceinfoFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `REDScriptCalculate.getAutoGenerateCode`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`, `pos_apifunction.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_create_taxinvoiceinfo2.jsp`

- 187 บรรทัด · ตอบ JSON
- พารามิเตอร์: `taxinvoiceinfo_code`, `taxinvoiceinfo_name`, `taxinvoiceinfo_tel`, `taxinvoiceinfo_taxid`, `taxinvoiceinfo_address`, `taxinvoiceinfo_province`, `taxinvoiceinfo_zipcode`, `taxinvoiceinfo_country`, `taxinvoiceinfo_email`, `taxinvoiceinfo_facebook`, `taxinvoiceinfo_instagram`, `taxinvoiceinfo_twitter`, `taxinvoiceinfo_line`, `taxinvoiceinfo_gender`, `taxinvoiceinfo_business`, `taxinvoiceinfo_birthdate`, `taxinvoiceinfo_income`, `taxinvoiceinfo_img`, `taxinvoiceinfo_province_t`, `taxinvoiceinfo_country_t`, `path_url`
- Facade: `WFControllerFacade`, `TaxinvoiceinfoFacade`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.getAutoGenerateCode`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_include_member.jsp`

- ชื่อ/หัวข้อ: Customer Info · 980 บรรทัด
- พารามิเตอร์: `posdisplaytype`, `edit`, `edit_key`, `load_casual_customer`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_update_businesspartner2.jsp`

- 466 บรรทัด · ตอบ JSON
- พารามิเตอร์: `businesspartner_key`, `businesspartner_code`, `businesspartner_name`, `businesspartner_tel`, `businesspartner_taxid`, `businesspartner_address`, `businesspartner_province`, `businesspartner_zipcode`, `businesspartner_country`, `businesspartner_email`, `businesspartner_facebook`, `businesspartner_instagram`, `businesspartner_twitter`, `businesspartner_line`, `businesspartner_gender`, `businesspartner_business`, `businesspartner_birthdate`, `businesspartner_income`, `businesspartner_img`, `businesspartner_province_t`, `businesspartner_country_t`, `path_url`
- อ่านตาราง: `businesspartnerbusinesspartner`, `taxinvoiceinfotaxinvoiceinfo`
- Facade: `WFControllerFacade`, `BusinesspartnerFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `REDScriptCalculate.getAutoGenerateCode`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_update_taxinvoiceinfo2.jsp`

- 464 บรรทัด · ตอบ JSON
- พารามิเตอร์: `taxinvoiceinfo_key`, `taxinvoiceinfo_code`, `taxinvoiceinfo_name`, `taxinvoiceinfo_tel`, `taxinvoiceinfo_taxid`, `taxinvoiceinfo_address`, `taxinvoiceinfo_province`, `taxinvoiceinfo_zipcode`, `taxinvoiceinfo_country`, `taxinvoiceinfo_email`, `taxinvoiceinfo_facebook`, `taxinvoiceinfo_instagram`, `taxinvoiceinfo_twitter`, `taxinvoiceinfo_line`, `taxinvoiceinfo_gender`, `taxinvoiceinfo_business`, `taxinvoiceinfo_birthdate`, `taxinvoiceinfo_income`, `taxinvoiceinfo_img`, `taxinvoiceinfo_province_t`, `taxinvoiceinfo_country_t`, `path_url`
- อ่านตาราง: `taxinvoiceinfotaxinvoiceinfo`
- Facade: `WFControllerFacade`, `TaxinvoiceinfoFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.getSystemParameter`, `REDScriptCalculate.getAutoGenerateCode`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/test_member.jsp`

- 46 บรรทัด
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/new/pos_include_member.jsp`
- URL ภายนอก: `http://127.0.0.1:5080/smartcard/data`

