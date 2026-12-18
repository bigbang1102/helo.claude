# mapping CRM_TRACK_P_CUSFORM_Update_From_CUSUPDATE_Backup

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CRM_TRACK_P_CUSFORM_Update_From_CUSUPDATE_Backup.xml`

- จาก `-` → `Formcustomer`
- description: CUSFORM_Update_From_CUSUPDATE

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Formcustomer`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| cus_code | `$M.getString("cus_code")` |  |  |
| cus_name_first_contact | `$M.getString("cus_name_first_contact")` |  |  |
| cus_name | `$M.getString("cus_name")` |  |  |
| cus_nickname | `$M.getString("cus_nickname")` |  |  |
| cus_country | `$M.getString("cus_country")` |  |  |
| cus_comfort_time_callback | `$M.getString("cus_comfort_time_callback")` |  |  |
| cus_mobile_1 | `$M.getString("cus_mobile_1")` |  |  |
| cus_mobile_2 | `$M.getString("cus_mobile_2")` |  |  |
| cus_mobile_3 | `$M.getString("cus_mobile_3")` |  |  |
| cus_fax | `$M.getString("cus_fax")` |  |  |
| cus_data_remark | `$M.getString("cus_data_remark")` |  |  |
| cus_email | `$M.getString("cus_email")` |  |  |
| cus_facebook | `$M.getString("cus_facebook")` |  |  |
| cus_line_id | `$M.getString("cus_line_id")` |  |  |
| cus_tel_1 | `$M.getString("cus_tel_1")` |  |  |
| cus_tel_2 | `$M.getString("cus_tel_2")` |  |  |
| cus_tel_3 | `$M.getString("cus_tel_3")` |  |  |
| cus_property_type_loan | `$M.getString("cus_property_type_loan")` |  |  |
| cus_property_have_asset | `$M.getString("cus_property_have_asset")` |  |  |
| cus_property_have_asset_status | `$M.getString("cus_property_have_asset_status")` |  |  |
| cus_property_have_project | `$M.getString("cus_property_have_project")` |  |  |
| cus_property_have_design | `$M.getString("cus_property_have_design")` |  |  |
| cus_property_have_deed | `$M.getString("cus_property_have_deed")` |  |  |
| cus_property_have_land_owner | `$M.getString("cus_property_have_land_owner")` |  |  |
| cus_property_have_district | `$M.getString("cus_property_have_district")` |  |  |
| cus_property_have_province | `$M.getString("cus_property_have_province")` |  |  |
| cus_property_have_price | `$M.getString("cus_property_have_price")` |  |  |
| cus_property_have_year | `$M.getString("cus_property_have_year")` |  |  |
| cus_property_have_month | `$M.getString("cus_property_have_month")` |  |  |
| cus_property_have_plan_transfer | `$M.getString("cus_property_have_plan_transfer")` |  |  |
| cus_property_have_description | `$M.getString("cus_property_have_description")` |  |  |
| cus_service_type | `$M.getString("cus_service_type")` |  |  |
| cus_issue_loan_amount | `$M.getInt("cus_issue_loan_amount")` |  |  |
| cus_receive_document | `$M.getString("cus_receive_document")` |  |  |
| cus_project_buy_from | `$M.getString("cus_project_buy_from")` |  |  |
| cus_project_buy_name | `$M.getString("cus_project_buy_name")` |  |  |
| cus_project_sale_tel | `$M.getString("cus_project_sale_tel")` |  |  |
| cus_project_sale_mobile | `$M.getString("cus_project_sale_mobile")` |  |  |
| cus_project_sale_remark | `$M.getString("cus_project_sale_remark")` |  |  |
| cus_age | `$M.getString("cus_age")` |  |  |
| cus_sex | `$M.getString("cus_sex")` |  |  |
| cus_education | `$M.getString("cus_education")` |  |  |
| cus_resident_document | `$M.getString("cus_resident_document")` |  |  |
| cus_status | `$M.getString("cus_status")` |  |  |
| cus_spouse_race | `$M.getString("cus_spouse_race")` |  |  |
| cus_marriage_type | `$M.getString("cus_marriage_type")` |  |  |
| cus_spouse_age | `$M.getString("cus_spouse_age")` |  |  |
| cus_spouse_occupation | `$M.getString("cus_spouse_occupation")` |  |  |
| cus_spouse_education | `$M.getString("cus_spouse_education")` |  |  |
| cus_spouse_remark | `$M.getString("cus_spouse_remark")` |  |  |
| cus_survey_q11 | `$M.getString("cus_survey_q11")` |  |  |
| cus_survey_q12 | `$M.getString("cus_survey_q12")` |  |  |
| cus_survey_q13 | `$M.getString("cus_survey_q13")` |  |  |
| cus_survey_q14 | `$M.getString("cus_survey_q14")` |  |  |
| cus_survey_q15 | `$M.getString("cus_survey_q15")` |  |  |
| cus_survey_q16 | `$M.getString("cus_survey_q16")` |  |  |
| cus_survey_q17 | `$M.getString("cus_survey_q17")` |  |  |
| cus_survey_q17_1 | `$M.getString("cus_survey_q17_1")` |  |  |
| cus_survey_q18 | `$M.getString("cus_survey_q18")` |  |  |
| cus_survey_q19_1_1 | `$M.getString("cus_survey_q19_1_1")` |  |  |
| cus_survey_q19_1_2 | `$M.getString("cus_survey_q19_1_2")` |  |  |
| cus_survey_q19_1_3 | `$M.getString("cus_survey_q19_1_3")` |  |  |
| cus_survey_q19_1_4 | `$M.getString("cus_survey_q19_1_4")` |  |  |
| cus_survey_q19_1_5 | `$M.getString("cus_survey_q19_1_5")` |  |  |
| cus_survey_q19_1_6 | `$M.getString("cus_survey_q19_1_6")` |  |  |
| cus_survey_q19_2_1 | `$M.getString("cus_survey_q19_2_1")` |  |  |
| cus_survey_q19_2_2 | `$M.getString("cus_survey_q19_2_2")` |  |  |
| cus_survey_q19_2_3 | `$M.getString("cus_survey_q19_2_3")` |  |  |
| cus_survey_q19_2_3_1 | `$M.getString("cus_survey_q19_2_3_1")` |  |  |
| cus_survey_q19_2_4 | `$M.getString("cus_survey_q19_2_4")` |  |  |
| cus_survey_q19_2_5 | `$M.getString("cus_survey_q19_2_5")` |  |  |
| cus_survey_q19_2_5_1 | `$M.getString("cus_survey_q19_2_5_1")` |  |  |
| cus_survey_q19_2_6 | `$M.getString("cus_survey_q19_2_6")` |  |  |
| cus_survey_q19_2_7 | `$M.getString("cus_survey_q19_2_7")` |  |  |
| cus_survey_q19_2_8 | `$M.getString("cus_survey_q19_2_8")` |  |  |
| cus_survey_q10_1 | `$M.getString("cus_survey_q10_1")` |  |  |
| cus_loan_require_amount | `$M.getString("cus_loan_require_amount")` |  |  |
| cus_loan_require_year | `$M.getString("cus_loan_require_year")` |  |  |
| cus_survey_have_coborrower | `$M.getString("cus_survey_have_coborrower")` |  |  |
| cus_survey_coborrower_name | `$M.getString("cus_survey_coborrower_name")` |  |  |
| cus_survey_coborrower_tel | `$M.getString("cus_survey_coborrower_tel")` |  |  |
| cus_survey_coborrower_relate | `$M.getString("cus_survey_coborrower_relate")` |  |  |
| cus_survey_coborrower_age | `$M.getString("cus_survey_coborrower_age")` |  |  |
| cus_survey_coborrower_sex | `$M.getString("cus_survey_coborrower_sex")` |  |  |
| cus_survey_coborrower_education | `$M.getString("cus_survey_coborrower_education")` |  |  |
| cus_survey_coborrower_resident_document | `$M.getString("cus_survey_coborrower_resident_document")` |  |  |
| cus_survey_coborrower_status | `$M.getString("cus_survey_coborrower_status")` |  |  |
| cus_survey_coborrower_spouse_race | `$M.getString("cus_survey_coborrower_spouse_race")` |  |  |
| cus_survey_coborrower_marriage_type | `$M.getString("cus_survey_coborrower_marriage_type")` |  |  |
| cus_survey_coborrower_spouse_age | `$M.getString("cus_survey_coborrower_spouse_age")` |  |  |
| cus_survey_coborrower_spouse_occupation | `$M.getString("cus_survey_coborrower_spouse_occupation")` |  |  |
| cus_survey_coborrower_spouse_education | `$M.getString("cus_survey_coborrower_spouse_education")` |  |  |
| cus_survey_coborrower_spouse_remark | `$M.getString("cus_survey_coborrower_spouse_remark")` |  |  |
| cus_survey_coborrower_q11 | `$M.getString("cus_survey_coborrower_q11")` |  |  |
| cus_survey_coborrower_q12 | `$M.getString("cus_survey_coborrower_q12")` |  |  |
| cus_survey_coborrower_q13 | `$M.getString("cus_survey_coborrower_q13")` |  |  |
| cus_survey_coborrower_q14 | `$M.getString("cus_survey_coborrower_q14")` |  |  |
| cus_survey_coborrower_q15 | `$M.getString("cus_survey_coborrower_q15")` |  |  |
| cus_survey_coborrower_q16 | `$M.getString("cus_survey_coborrower_q16")` |  |  |
| cus_survey_coborrower_q17 | `$M.getString("cus_survey_coborrower_q17")` |  |  |
| cus_survey_coborrower_q17_1 | `$M.getString("cus_survey_coborrower_q17_1")` |  |  |
| cus_survey_coborrower_q18 | `$M.getString("cus_survey_coborrower_q18")` |  |  |
| cus_survey_coborrower_q19_1_1 | `$M.getString("cus_survey_coborrower_q19_1_1")` |  |  |
| cus_survey_coborrower_q19_1_2 | `$M.getString("cus_survey_coborrower_q19_1_2")` |  |  |
| cus_survey_coborrower_q19_1_3 | `$M.getString("cus_survey_coborrower_q19_1_3")` |  |  |
| cus_survey_coborrower_q19_1_4 | `$M.getString("cus_survey_coborrower_q19_1_4")` |  |  |
| cus_survey_coborrower_q19_1_5 | `$M.getString("cus_survey_coborrower_q19_1_5")` |  |  |
| cus_survey_coborrower_q19_1_6 | `$M.getString("cus_survey_coborrower_q19_1_6")` |  |  |
| cus_survey_coborrower_q19_2_1 | `$M.getString("cus_survey_coborrower_q19_2_1")` |  |  |
| cus_survey_coborrower_q19_2_2 | `$M.getString("cus_survey_coborrower_q19_2_2")` |  |  |
| cus_survey_coborrower_q19_2_3 | `$M.getString("cus_survey_coborrower_q19_2_3")` |  |  |
| cus_survey_coborrower_q19_2_3_1 | `$M.getString("cus_survey_coborrower_q19_2_3_1")` |  |  |
| cus_survey_coborrower_q19_2_4 | `$M.getString("cus_survey_coborrower_q19_2_4")` |  |  |
| cus_survey_coborrower_q19_2_5 | `$M.getString("cus_survey_coborrower_q19_2_5")` |  |  |
| cus_survey_coborrower_q19_2_5_1 | `$M.getString("cus_survey_coborrower_q19_2_5_1")` |  |  |
| cus_survey_coborrower_q19_2_6 | `$M.getString("cus_survey_coborrower_q19_2_6")` |  |  |
| cus_survey_coborrower_q19_2_7 | `$M.getString("cus_survey_coborrower_q19_2_7")` |  |  |
| cus_survey_coborrower_q19_2_8 | `$M.getString("cus_survey_coborrower_q19_2_8")` |  |  |
| cus_foreign_mailing_address | `$M.getString("cus_foreign_mailing_address")` |  |  |
| cus_contact_person_in_thai | `$M.getString("cus_contact_person_in_thai")` |  |  |
| cus_contact_person_in_thai_relate | `$M.getString("cus_contact_person_in_thai_relate")` |  |  |
| cus_contact_person_in_thai_tel | `$M.getString("cus_contact_person_in_thai_tel")` |  |  |
| cus_contact_person_in_thai_mobile | `$M.getString("cus_contact_person_in_thai_mobile")` |  |  |
| cus_foriegn_present_residence | `$M.getString("cus_foriegn_present_residence")` |  |  |
| cus_contact_person_foreign | `$M.getString("cus_contact_person_foreign")` |  |  |
| cus_contact_person_foreign_relate | `$M.getString("cus_contact_person_foreign_relate")` |  |  |
| cus_contact_person_foreign_tel | `$M.getString("cus_contact_person_foreign_tel")` |  |  |
| cus_contact_person_foreign_mobile | `$M.getString("cus_contact_person_foreign_mobile")` |  |  |
| cus_coborrower_contact_person_in_thai | `$M.getString("cus_coborrower_contact_person_in_thai")` |  |  |
| cus_coborrower_contact_person_in_thai_relate | `$M.getString("cus_coborrower_contact_person_in_thai_relate")` |  |  |
| cus_coborrower_contact_person_in_thai_tel | `$M.getString("cus_coborrower_contact_person_in_thai_tel")` |  |  |
| cus_coborrower_contact_person_in_thai_mobile | `$M.getString("cus_coborrower_contact_person_in_thai_mobile")` |  |  |
| cus_loan_amount_inform | `$M.getInt("cus_loan_amount_inform")` |  |  |
| cus_loan_result_from | `$M.getString("cus_loan_result_from")` |  |  |
| cus_loan_year_inform | `$M.getString("cus_loan_year_inform")` |  |  |
| cus_loan_inform_date | `$M.getDate("cus_loan_inform_date")` |  |  |
| cus_loan_need | `$M.getString("cus_loan_need")` |  |  |
| cus_loan_have_relate_for_coborrower | `$M.getString("_loan_have_relate_for_coborrower")` |  |  |
| cus_property_interest_visit | `$M.getString("cus_property_interest_visit")` |  |  |
| cus_property_interest_have | `$M.getString("cus_property_interest_have")` |  |  |
| cus_property_interest_project | `$M.getString("cus_property_interest_project")` |  |  |
| cus_property_interest_district | `$M.getString("cus_property_interest_district")` |  |  |
| cus_property_interest_province | `$M.getString("cus_property_interest_province")` |  |  |
| cus_property_interest_project_reason | `$M.getString("cus_property_interest_project_reason")` |  |  |
| cus_property_interest_project_pros | `$M.getString("cus_property_interest_project_pros")` |  |  |
| cus_property_interest_project_contact | `$M.getString("cus_property_interest_project_contact")` |  |  |
| cus_property_interest_type | `$M.getString("cus_property_interest_type")` |  |  |
| cus_property_interest_price | `$M.getString("cus_property_interest_price")` |  |  |
| cus_property_interest_data | `$M.getString("cus_property_interest_data")` |  |  |
| cus_property_interest_status | `$M.getString("cus_property_interest_status")` |  |  |
| cus_property_interest_finish_year | `$M.getString("cus_property_interest_finish_year")` |  |  |
| cus_property_interest_finish_month | `$M.getString("cus_property_interest_finish_month")` |  |  |
| cus_property_interest_description | `$M.getString("cus_property_interest_description")` |  |  |
| cus_property_interest_remark | `$M.getString("cus_property_interest_remark")` |  |  |
| cus_property_interest_bedroom | `$M.getString("cus_property_interest_bedroom")` |  |  |
| cus_property_interest_toilet | `$M.getString("cus_property_interest_toilet")` |  |  |
| cus_property_interest_land | `$M.getString("cus_property_interest_land")` |  |  |
| cus_property_interest_area | `$M.getString("cus_property_interest_area")` |  |  |
| cus_property_interest_objective | `$M.getString("cus_property_interest_objective")` |  |  |
| cus_property_interest_require | `$M.getString("cus_property_interest_require")` |  |  |
| cus_property_interest_near_place | `$M.getString("cus_property_interest_near_place")` |  |  |
| cus_property_interest_near_place_objective | `$M.getString("cus_property_interest_near_place_objective")` |  |  |
| cus_property_interest_near_place2 | `$M.getString("cus_property_interest_near_place2")` |  |  |
| cus_property_interest_near_place_objective2 | `$M.getString("cus_property_interest_near_place_objective2")` |  |  |
| cus_property_interest_near_place3 | `$M.getString("cus_property_interest_near_place3")` |  |  |
| cus_property_interest_near_place_objective3 | `$M.getString("cus_property_interest_near_place_objective3")` |  |  |
| cus_property_interest_number_of_resident | `$M.getString("cus_property_interest_number_of_resident")` |  |  |
| cus_property_interest_decision | `$M.getString("cus_property_interest_decision")` |  |  |
| cus_property_interest_codecision | `$M.getString("cus_property_interest_codecision")` |  |  |
| cus_province_residence | `$M.getString("cus_province_residence")` |  |  |
| cus_province_birthplace | `$M.getString("cus_province_birthplace")` |  |  |
| cus_province_vocation | `$M.getString("cus_province_vocation")` |  |  |
| cus_property_contact_tel | `$M.getString("cus_property_contact_tel")` |  |  |
| cus_property_interest_contact_relate | `$M.getString("cus_property_interest_contact_relate")` |  |  |
| cus_property_interest_factor_choose | `$M.getString("cus_property_interest_factor_choose")` |  |  |
| cus_loan_require_amount_after_analyst | `$M.getInt("cus_loan_require_amount_after_analyst")` |  |  |
| cus_property_interest_max_down_amount | `$M.getInt("cus_property_interest_max_down_amount")` |  |  |
| cus_property_interest_reserve_amount | `$M.getInt("cus_property_interest_reserve_amount")` |  |  |
| cus_property_summary_result | `$M.getString("cus_property_summary_result")` |  |  |
| cus_property_summary_date | `$M.getDate("s_property_summary_date")` |  |  |
| cus_property_summary_remark | `$M.getString("cus_property_summary_remark")` |  |  |
| doc_contact_success_call | `$M.getString("doc_contact_success_call")` |  |  |
| doc_contact_type | `$M.getString("doc_contact_type")` |  |  |
| doc_contact_interest_status | `$M.getString("doc_contact_interest_status")` |  |  |
| doc_contact_detail | `$M.getString("doc_contact_detail")` |  |  |
| doc_contact_nextstep | `$M.getString("doc_contact_nextstep")` |  |  |
| doc_contact_last_status | `$M.getString("doc_contact_last_status")` |  |  |
| doc_contact_cancel_to_contact | `$M.getString("doc_contact_cancel_to_contact")` |  |  |
| doc_contact_preparation_date | `$M.getDate("doc_contact_preparation_date")` |  |  |
| doc_contact_preparation_time | `$M.getTime("doc_contact_preparation_time")` |  |  |
| doc_contact_research_date | `$M.getDate("doc_contact_research_date")` |  |  |
| doc_contact_pay_fee_date | `$M.getDate("doc_contact_pay_fee_date")` |  |  |
| doc_contact_last_contact_date | `$M.getDate("doc_contact_actual_call_date")` |  |  |
| doc_contact_first_contact_date | `$M.getDate("doc_contact_first_contact_date")` |  |  |
| doc_contact_actual_call_date | `$M.getDate("doc_contact_actual_call_date")` |  |  |
| doc_contact_actual_call_time | `$M.getTime("doc_contact_actual_call_time")` |  |  |
| cus_doc_attach_file1 | `$M.getString("cus_doc_attach_file1")` |  |  |
| downloadcus_doc_attach_file1 | `$M.getString("downloadcus_doc_attach_file1")` |  |  |
| cus_doc_attach_type1 | `$M.getString("cus_doc_attach_type1")` |  |  |
| cus_doc_attach_description1 | `$M.getString("cus_doc_attach_description1")` |  |  |
| cus_doc_attach_file2 | `$M.getString("cus_doc_attach_file2")` |  |  |
| downloadcus_doc_attach_file2 | `$M.getString("downloadcus_doc_attach_file2")` |  |  |
| cus_doc_attach_type2 | `$M.getString("cus_doc_attach_type2")` |  |  |
| cus_doc_attach_description2 | `$M.getString("cus_doc_attach_description2")` |  |  |
| cus_doc_attach_file3 | `$M.getString("cus_doc_attach_file3")` |  |  |
| downloadcus_doc_attach_file3 | `$M.getString("downloadcus_doc_attach_file3")` |  |  |
| cus_doc_attach_type3 | `$M.getString("cus_doc_attach_type3")` |  |  |
| cus_doc_attach_description3 | `$M.getString("cus_doc_attach_description3")` |  |  |
| cus_doc_attach_file4 | `$M.getString("cus_doc_attach_file4")` |  |  |
| downloadcus_doc_attach_file4 | `$M.getString("downloadcus_doc_attach_file4")` |  |  |
| cus_doc_attach_type4 | `$M.getString("cus_doc_attach_type4")` |  |  |
| cus_doc_attach_description4 | `$M.getString("cus_doc_attach_description4")` |  |  |
| cus_crm_crm_code | `$M.getString("cus_crm_crm_code")` |  |  |
| cus_crm_coupon_code | `$M.getString("cus_crm_coupon_code")` |  |  |
| cus_crm_borrower_name | `$M.getString("cus_crm_borrower_name")` |  |  |
| cus_crm_borrower_idcard_passport_no | `$M.getString("cus_crm_borrower_idcard_passport_no")` |  |  |
| cus_crm_borrower_thai_permanent_address | `$M.getString("cus_crm_borrower_thai_permanent_address")` |  |  |
| cus_crm_payment_type | `$M.getString("cus_crm_payment_type")` |  |  |
| cus_crm_payment_bank | `$M.getString("cus_crm_payment_bank")` |  |  |
| cus_crm_coborrower_name | `$M.getString("cus_crm_coborrower_name")` |  |  |
| cus_crm_coborrower_country | `$M.getString("cus_crm_coborrower_country")` |  |  |
| cus_crm_coborrower_idcard_passport_no | `$M.getString("cus_crm_coborrower_idcard_passport_no")` |  |  |
| cus_crm_coborrower_thai_permanent_address | `$M.getString("cus_crm_coborrower_thai_permanent_address")` |  |  |
| cus_crm_coborrower_relate | `$M.getString("cus_crm_coborrower_relate")` |  |  |
| cus_crm_coborrower_tel | `$M.getString("cus_crm_coborrower_tel")` |  |  |
| cus_crm_coborrower_mobile | `$M.getString("cus_crm_coborrower_mobile")` |  |  |
| cus_crm_other_tel1 | `$M.getString("cus_crm_other_tel1")` |  |  |
| cus_crm_other_tel1_remark | `$M.getString("cus_crm_other_tel1_remark")` |  |  |
| cus_crm_other_tel2 | `$M.getString("cus_crm_other_tel2")` |  |  |
| cus_crm_other_tel2_remark | `$M.getString("cus_crm_other_tel2_remark")` |  |  |
| cus_crm_other_tel3 | `$M.getString("cus_crm_other_tel3")` |  |  |
| cus_crm_other_tel3_remark | `$M.getString("cus_crm_other_tel3_remark")` |  |  |
| cus_crm_other_email | `$M.getString("cus_crm_other_email")` |  |  |
| cus_crm_occupation | `$M.getString("cus_crm_occupation")` |  |  |
| cus_crm_position | `$M.getString("cus_crm_position")` |  |  |
| cus_crm_workplace_name | `$M.getString("cus_crm_workplace_name")` |  |  |
| cus_crm_workplace_address | `$M.getString("cus_crm_workplace_address")` |  |  |
| cus_crm_workplace_tel | `$M.getString("cus_crm_workplace_tel")` |  |  |
| cus_crm_reference_workplace_person | `$M.getString("cus_crm_reference_workplace_person")` |  |  |
| cus_crm_reference_workplace_relate | `$M.getString("cus_crm_reference_workplace_relate")` |  |  |
| cus_crm_reference_workplace_tel | `$M.getString("cus_crm_reference_workplace_tel")` |  |  |
| cus_crm_reference_workplace_mobile | `$M.getString("cus_crm_reference_workplace_mobile")` |  |  |
| cus_crm_reference_workplace_email | `$M.getString("cus_crm_reference_workplace_email")` |  |  |
| cus_crm_reference_workplace_address | `$M.getString("cus_crm_reference_workplace_address")` |  |  |
| cus_crm_reference_foriegn_person | `$M.getString("cus_crm_reference_foriegn_person")` |  |  |
| cus_crm_reference_foriegn_relate | `$M.getString("cus_crm_reference_foriegn_relate")` |  |  |
| cus_crm_reference_foriegn_tel | `$M.getString("cus_crm_reference_foriegn_tel")` |  |  |
| cus_crm_reference_foriegn_mobile | `$M.getString("cus_crm_reference_foriegn_mobile")` |  |  |
| cus_crm_reference_foriegn_email | `$M.getString("cus_crm_reference_foriegn_email")` |  |  |
| cus_crm_reference_foriegn_address | `$M.getString("cus_crm_reference_foriegn_address")` |  |  |
| cus_crm_reference_family_person | `$M.getString("cus_crm_reference_family_person")` |  |  |
| cus_crm_reference_family_relate | `$M.getString("cus_crm_reference_family_relate")` |  |  |
| cus_crm_reference_family_tel | `$M.getString("cus_crm_reference_family_tel")` |  |  |
| cus_crm_reference_family_mobile | `$M.getString("cus_crm_reference_family_mobile")` |  |  |
| cus_crm_reference_family_email | `$M.getString("cus_crm_reference_family_email")` |  |  |
| cus_crm_reference_family_address | `$M.getString("cus_crm_reference_family_address")` |  |  |
| cus_crm_reference_thai_person | `$M.getString("cus_crm_reference_thai_person")` |  |  |
| cus_crm_reference_thai_relate | `$M.getString("cus_crm_reference_thai_relate")` |  |  |
| cus_crm_reference_thai_tel | `$M.getString("cus_crm_reference_thai_tel")` |  |  |
| cus_crm_reference_thai_mobile | `$M.getString("cus_crm_reference_thai_mobile")` |  |  |
| cus_crm_reference_thai_email | `$M.getString("cus_crm_reference_thai_email")` |  |  |
| cus_crm_reference_thai_address | `$M.getString("cus_crm_reference_thai_address")` |  |  |
| cus_crm_collateral_address | `$M.getString("cus_crm_collateral_address")` |  |  |
| cus_crm_collateral_type | `$M.getString("cus_crm_collateral_type")` |  |  |
| cus_crm_collateral_title_deeds | `$M.getString("cus_crm_collateral_title_deeds")` |  |  |
| cus_crm_collateral_map_sheet_number | `$M.getString("cus_crm_collateral_map_sheet_number")` |  |  |
| cus_crm_collateral_remark | `$M.getString("cus_crm_collateral_remark")` |  |  |
| cus_crm_collateral_have_resident | `$M.getString("cus_crm_collateral_have_resident")` |  |  |
| cus_crm_collateral_number_of_resident | `$M.getString("cus_crm_collateral_number_of_resident")` |  |  |
| cus_crm_collateral_resident1_name | `$M.getString("cus_crm_collateral_resident1_name")` |  |  |
| cus_crm_collateral_resident1_relate | `$M.getString("cus_crm_collateral_resident1_relate")` |  |  |
| cus_crm_collateral_resident1_tel | `$M.getString("cus_crm_collateral_resident1_tel")` |  |  |
| cus_crm_collateral_resident1_mobile | `$M.getString("cus_crm_collateral_resident1_mobile")` |  |  |
| cus_crm_collateral_resident2_name | `$M.getString("cus_crm_collateral_resident2_name")` |  |  |
| cus_crm_collateral_resident2_relate | `$M.getString("cus_crm_collateral_resident2_relate")` |  |  |
| cus_crm_collateral_resident2_tel | `$M.getString("cus_crm_collateral_resident2_tel")` |  |  |
| cus_crm_collateral_resident2_mobile | `$M.getString("cus_crm_collateral_resident2_mobile")` |  |  |
| cus_sourcesCode | `$M.getString("cus_sourcesCode")` |  |  |
| cus_sourcesName | `$M.getString("cus_sourcesName")` |  |  |
| cus_sale_surCode | `$M.getString("cus_sale_surCode")` |  |  |
| cus_sale_surName | `$M.getString("cus_sale_surName")` |  |  |
| cus_csCode | `$M.getString("cus_csCode")` |  |  |
| cus_csName | `$M.getString("cus_csName")` |  |  |
| cus_sale_conCode | `$M.getString("cus_sale_conCode")` |  |  |
| cus_sale_conName | `$M.getString("cus_sale_conName")` |  |  |
| cus_loan_infom_byCode | `$M.getString("cus_loan_infom_byCode")` |  |  |
| cus_loan_infom_byName | `$M.getString("cus_loan_infom_byName")` |  |  |
| doc_contact_stepcontactCode | `$M.getString("doc_contact_stepcontactCode")` |  |  |
| doc_contact_stepcontactName | `$M.getString("doc_contact_stepcontactName")` |  |  |
| doc_contact_type_callCode | `$M.getString("doc_contact_type_callCode")` |  |  |
| doc_contact_type_callName | `$M.getString("doc_contact_type_callName")` |  |  |
| doc_contact_stepprocessCode | `$M.getString("doc_contact_stepprocessCode")` |  |  |
| doc_contact_stepprocessName | `$M.getString("doc_contact_stepprocessName")` |  |  |

- **ตารางลูก `PreliminaryItem`** ← แถวต้นทาง = `$M.getProperty("PreliminaryItem")` 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

  - กลุ่ม `2` — order-no `2` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| preliminary_inform_date | `$ITEM.getDate("preliminary_inform_date")` |  |  |
| preliminary_loan_type | `$ITEM.getString("preliminary_loan_type")` |  |  |
| preliminary_loan_bank | `$ITEM.getString("preliminary_loan_bank")` |  |  |
| preliminary_loan_amount | `$ITEM.getString("preliminary_loan_amount")` |  |  |
| preliminary_max_year | `$ITEM.getString("preliminary_max_year")` |  |  |
| preliminary_installment_amount | `$ITEM.getString("preliminary_installment_amount")` |  |  |
| preliminary_installment_description | `$ITEM.getString("preliminary_installment_description")` |  |  |
| preliminary_method | `$ITEM.getString("preliminary_method")` |  |  |
| preliminary_remark | `$ITEM.getString("preliminary_remark")` |  |  |

- **ตารางลูก `ContactFormItem`** ← แถวต้นทาง = `$M.getProperty("ContactFormItem")` 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

  - กลุ่ม `2` — order-no `2` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| contact_form_issue_date | `$ITEM.getDate("contact_form_issue_date")` |  |  |
| contact_form_send_date | `$ITEM.getDate("contact_form_send_date")` |  |  |
| contact_form_txno | `$ITEM.getString("contact_form_txno")` |  |  |
| contact_form_description | `$ITEM.getString("contact_form_description")` |  |  |
| contact_form_issue_byCode | `$ITEM.getString("contact_form_issue_byCode")` |  |  |
| contact_form_issue_byName | `$ITEM.getString("contact_form_issue_byName")` |  |  |

- **ตารางลูก `ReminderItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ContractItem`** ← แถวต้นทาง = `$M.getProperty("ContractItem")` 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

  - กลุ่ม `2` — order-no `2` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| contract_no | `$ITEM.getString("contract_no")` |  |  |
| loan_amount | `$ITEM.getString("loan_duration")` |  |  |
| contract_date | `$ITEM.getDate("contract_date")` |  |  |
| loan_duration | `$ITEM.getString("loan_duration")` |  |  |
| loan_objective | `$ITEM.getString("loan_objective")` |  |  |
| first_installment_amount | `$ITEM.getDouble("first_installment_amount")` |  |  |
| present_installment_amount | `$ITEM.getDouble("present_installment_amount")` |  |  |
| report_date | `$ITEM.getDate("report_date")` |  |  |
| due_date | `$ITEM.getDate("due_date")` |  |  |
| remark | `$ITEM.getString("remark")` |  |  |

- **ตารางลูก `PaymentItem`** ← แถวต้นทาง = `$M.getProperty("PaymentItem")` 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

  - กลุ่ม `2` — order-no `2` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| receive_date | `$ITEM.getDate("receive_date")` |  |  |
| receive_amount | `$ITEM.getDouble("receive_amount")` |  |  |
| description | `$ITEM.getString("description")` |  |  |
| flow_refdoctype | `$ITEM.getString("flow_refdoctype")` |  |  |
| flow_refdocno | `$ITEM.getString("flow_refdocno")` |  |  |
| servicefeeCode | `$ITEM.getString("servicefeeCode")` |  |  |
| servicefeeName | `$ITEM.getString("servicefeeName")` |  |  |
| issue_byCode | `$ITEM.getString("issue_byCode")` |  |  |
| issue_byName | `$ITEM.getString("issue_byName")` |  |  |

- **ตารางลูก `SubmitLoanItem`** ← แถวต้นทาง = `$M.getProperty("ContactFormItem")` 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

  - กลุ่ม `2` — order-no `2` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| submit_loan_send_date | `$ITEM.getDate("submit_loan_send_date")` |  |  |
| submit_loan_bank | `$ITEM.getDate("submit_loan_bank")` |  |  |
| submit_loan_type | `$ITEM.getString("submit_loan_type")` |  |  |
| submit_loan_remark | `$ITEM.getString("submit_loan_remark")` |  |  |
| submit_loan_issue_byCode | `$ITEM.getString("submit_loan_issue_byCode")` |  |  |
| submit_loan_issue_byName | `$ITEM.getString("submit_loan_issue_byName")` |  |  |

- **ตารางลูก `ProjectSubmitItem`** ← แถวต้นทาง = `$M.getProperty("ProjectSubmitItem")` 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

  - กลุ่ม `2` — order-no `2` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| project_name | `$ITEM.getString("project_name")` |  |  |
| project_company | `$ITEM.getString("project_company")` |  |  |
| project_district | `$ITEM.getString("project_district")` |  |  |
| project_province | `$ITEM.getString("project_province")` |  |  |
| project_submit_date | `$ITEM.getDate("project_submit_date")` |  |  |
| project_result | `$ITEM.getString("project_result")` |  |  |
| project_choose | `$ITEM.getString("project_choose")` |  |  |

- **ตารางลูก `SubmitAnalystItem`** ← แถวต้นทาง = `$M.getProperty("SubmitAnalystItem")` 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

  - กลุ่ม `2` — order-no `2` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| submit_analyst_send_date | `$ITEM.getDate("submit_analyst_send_date")` |  |  |
| submit_analyst_bank | `$ITEM.getString("submit_analyst_bank")` |  |  |
| submit_analyst_type | `$ITEM.getString("submit_analyst_type")` |  |  |
| submit_analyst_remark | `$ITEM.getString("submit_analyst_remark")` |  |  |
| submit_analyst_issue_byCode | `$ITEM.getString("submit_analyst_issue_byCode")` |  |  |
| submit_analyst_issue_byName | `$ITEM.getString("submit_analyst_issue_byName")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| cus_code | (ชื่อเดียวกัน) |  | Y |  |
| cus_name | (ชื่อเดียวกัน) |  | Y |  |
| cus_sourcesID | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
| cus_sourcesCode | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
| cus_sourcesName | (ชื่อเดียวกัน) |  |  | reference=customersourcescustomersources referenceName=customersources |
| cus_sale_surID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_sale_surCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_sale_surName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_csID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_csCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_csName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_sale_conID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_sale_conCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_sale_conName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_loan_infom_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_loan_infom_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_loan_infom_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| doc_contact_stepcontactID | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| doc_contact_stepcontactCode | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| doc_contact_stepcontactName | (ชื่อเดียวกัน) |  |  | reference=stepcontactstepcontact referenceName=stepcontact |
| doc_contact_type_callID | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
| doc_contact_type_callCode | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
| doc_contact_type_callName | (ชื่อเดียวกัน) |  |  | reference=calltypecalltype referenceName=calltype |
| doc_contact_stepprocessID | (ชื่อเดียวกัน) |  |  | reference=stepprocessstepprocess referenceName=stepprocess |
| doc_contact_stepprocessCode | (ชื่อเดียวกัน) |  |  | reference=stepprocessstepprocess referenceName=stepprocess |
| doc_contact_stepprocessName | (ชื่อเดียวกัน) |  |  | reference=stepprocessstepprocess referenceName=stepprocess |

**ProjectSubmitItem** — refMasterField=FORMCUSTOMERID


**PaymentItem** — refMasterField=FORMCUSTOMERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| servicefeeID | (ชื่อเดียวกัน) |  |  | reference=servicefeeservicefee referenceName=servicefee |
| servicefeeCode | (ชื่อเดียวกัน) |  |  | reference=servicefeeservicefee referenceName=servicefee |
| servicefeeName | (ชื่อเดียวกัน) |  |  | reference=servicefeeservicefee referenceName=servicefee |
| issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**PreliminaryItem** — refMasterField=FORMCUSTOMERID


**ContactFormItem** — refMasterField=FORMCUSTOMERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| contact_form_issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| contact_form_issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| contact_form_issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**SubmitAnalystItem** — refMasterField=FORMCUSTOMERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| submit_analyst_issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| submit_analyst_issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| submit_analyst_issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**SubmitLoanItem** — refMasterField=FORMCUSTOMERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| submit_loan_issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| submit_loan_issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| submit_loan_issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**ContractItem** — refMasterField=FORMCUSTOMERID


**ReminderItem** — refMasterField=FORMCUSTOMERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
