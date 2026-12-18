# หน้า JSP: `wfgui3/customizeinterface/customizetemplate/member`

4 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/pos_api_member.jsp`

- 202 บรรทัด · ตอบ JSON
- พารามิเตอร์: `actiontype`, `fieldlist`, `tableName`, `customercode`, `membercode`, `txdate`, `memberTaxId`, `customerTaxId`
- อ่านตาราง: `membermember`, `membertypemembertype`, `postmemberpointpostmemberpointsummary`, `promotionpromotion`, `taxinvoiceinfotaxinvoiceinfo`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/pos_create_member.jsp`

- 250 บรรทัด · ตอบ JSON
- พารามิเตอร์: `member_code`, `member_name`, `member_tel`, `member_taxid`, `member_address`, `member_province`, `member_zipcode`, `member_country`, `member_email`, `member_facebook`, `member_instagram`, `member_twitter`, `member_line`, `member_gender`, `member_business`, `member_birthdate`, `member_income`, `member_img`, `path_url`
- อ่านตาราง: `taxinvoiceinfotaxinvoiceinfo`
- Facade: `WFControllerFacade`, `TaxinvoiceinfoFacade`, `MemberFacade`
- ฟังก์ชันที่เรียก: `SystemCoreFunction.getSystemParameter`, `REDScriptCalculate.getAutoGenerateCode`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/pos_create_taxinvoiceinfo.jsp`

- 138 บรรทัด
- พารามิเตอร์: `taxinvoiceinfo_code`, `taxinvoiceinfo_name`, `taxinvoiceinfo_tel`, `taxinvoiceinfo_taxid`, `taxinvoiceinfo_address`, `taxinvoiceinfo_province`, `taxinvoiceinfo_zipcode`, `taxinvoiceinfo_country`, `taxinvoiceinfo_email`, `taxinvoiceinfo_facebook`, `taxinvoiceinfo_instagram`, `taxinvoiceinfo_twitter`, `taxinvoiceinfo_line`
- Facade: `WFControllerFacade`, `TaxinvoiceinfoFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/posinterface/wf-poscheck_inc.jsp`

## `WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/member/pos_include_member.jsp`

- ชื่อ/หัวข้อ: Customer Info · 1706 บรรทัด
- พารามิเตอร์: `posdisplaytype`
- Facade: `BusinesspartnerFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/multilang/pos_display_multi_language.jsp`, `/WEB-INF/jsp/wfgui3/customizeinterface/customizetemplate/idcardreader/pos_include_id_card_reader.jsp`, `/jsp/util/display/lookupM.jsp`, `/jsp/wfgui3/customizeinterface/customizetemplate/member/pos_api_member.jsp`, `pos_create_taxinvoiceinfo.jsp`, `pos_create_member.jsp`

