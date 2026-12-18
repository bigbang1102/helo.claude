# Sunprospectinfo — Sun Prospect Info / sunprospectinfo

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SunprospectinfoFacade |
| โมดูล | CRM |
| ตารางหลัก | `sunprospectinfosunprospectinfo` (UAT ~19 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `sunprospectinfosunprospectinfo` (UAT ~19 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | YES |  | UNI | รหัสข้อมูลเพิ่มเติม / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อข้อมูลเพิ่มเติม / name | labelTextL | Y |  |
| usagestatus | String | varchar(50) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| txdate | Date | date | NO |  |  | วันที่วิจัย / txdate | textDate |  |  |
| researcher | String | text | NO |  |  | ผู้วิจัย / researcher | text |  |  |
| cs_loantype | String | text | NO |  |  | ประเภทการกู้ ณ ยื่นกู้ / cs_loantype | select |  | opt: cs_loantype |
| cs_type_property | String | text | NO |  |  | ประเภททรัพย์ / cs_type_property | select |  | opt: cs_type_property |
| cs_loan_property | String | text | NO |  |  | มีทรัพย์ที่จะยื่นกู้แล้วหรือไม่ / cs_loan_property | textarea |  |  |
| cs_date_trans_ownership | String | text | NO |  |  | วันที่ประมาณการโอนกรรมสิทธิ์ / cs_date_trans_ownership | text |  |  |
| cs_description_property | String | text | NO |  |  | อธิบายข้อมูลทรัพย์ / cs_description_property | textarea |  |  |
| cs_type_service | String | text | NO |  |  | ยืนยันประเภทบริการ / cs_type_service | select |  | opt: cs_type_service |
| cs_desired_loan_amount | String | text | NO |  |  | วงเงินกู้ที่ต้องการ / cs_desired_loan_amount | text |  |  |
| cs_years_loan | String | text | NO |  |  | ต้องการกู้กี่ปี / cs_years_loan | text |  |  |
| cs_co_borrower | String | text | NO |  |  | มีผู้กู้ร่วมหรือไม่ / cs_co_borrower | select |  | opt: cs_co_borrower |
| cs_mb_relationship | String | text | NO |  |  | ความสัมพันธ์กับผู้กู้หลัก / cs_mb_relationship | text |  |  |
| cs_translate | String | text | NO |  |  | แปล / cs_translate | select |  | opt: cs_translate |
| cs_vip | String | text | NO |  |  | VIP / cs_vip | select |  | opt: cs_vip |
| cs_income_type | String | text | NO |  |  | ประเภทรายได้ผู้กู้ / cs_income_type | select |  | opt: cs_income_type |
| cs_twomen_woincome | String | text | NO |  |  | หญิงไทยไม่มีรายได้คู่สมรสต่างชาติ / cs_twomen_woincome | select |  | opt: cs_twomen_woincome |
| cs_thai_co_borrower | String | text | NO |  |  | มีผู้กู้ร่วมคนไทยหรือไม่ / cs_thai_co_borrower | select |  | opt: cs_thai_co_borrower |
| cs_job_co_borrower | String | text | NO |  |  | ผู้กู้ร่วมคนไทยมีอาชีพใด / cs_job_co_borrower | select |  | opt: cs_job_co_borrower |
| mb_age | String | text | NO |  |  | อายุ / mb_age | text |  |  |
| mb_age_mt60 | String | text | NO |  |  | ปัจจุบันอายุมากหรือน้อยกว่า 60 ปี / mb_age_mt60 | select |  | opt: mb_age_mt60 |
| mb_gender | String | text | NO |  |  | เพศ / mb_gender | select |  | opt: mb_gender |
| mb_education | String | text | NO |  |  | ระดับการศึกษา / mb_education | select |  | opt: mb_education |
| mb_foreign_residence_docs | String | text | NO |  |  | เอกสารที่แสดงการพำนักในต่างประเทศ / mb_foreign_residence_docs | select |  | opt: mb_foreign_residence_docs |
| mb_marital_status | String | text | NO |  |  | สถานภาพการสมรส / mb_marital_status | select |  | opt: mb_marital_status |
| mb_married_national | String | text | NO |  |  | สมรสกับคนสัญชาติ / mb_married_national | select |  | opt: mb_married_national |
| mb_type_married_regis | String | text | NO |  |  | ประเภทการจดทะเบียนสมรส / mb_type_married_regis | select |  | opt: mb_type_married_regis |
| mb_spouse_age | String | text | NO |  |  | อายุคู่สมรส / mb_spouse_age | text |  |  |
| mb_spouse_career | String | text | NO |  |  | อาชีพคู่สมรส / mb_spouse_career | select |  | opt: mb_spouse_career |
| mb_spouse_education | String | text | NO |  |  | ระดับการศึกษาคู่สมรส / mb_spouse_education | select |  | opt: mb_spouse_education |
| mb_spouse_remark | String | text | NO |  |  | หมายเหตุเกี่ยวกับคู่สมรส / mb_spouse_remark | textarea |  |  |
| mb_career | String | text | NO |  |  | อาชีพผู้กู้ / mb_career | select |  | opt: mb_career |
| mb_company | String | text | NO |  |  | ชื่อบริษัท/ชื่อกิจการ / mb_company | text |  |  |
| mb_business_type | String | text | NO |  |  | ประเภทธุรกิจของบริษัท/กิจการ / mb_business_type | text |  |  |
| mb_present_position | String | text | NO |  |  | ตำแหน่งงานที่ปัจจุบัน / mb_present_position | text |  |  |
| mb_present_years_work | String | text | NO |  |  | ทำงานมาแล้วกี่ปีที่ปัจจุบัน / mb_present_years_work | text |  |  |
| mb_income | String | text | NO |  |  | รายได้/เงินเดือน ต่อเดือน (บาท) / mb_income | select |  | opt: mb_income |
| mb_personal_expenses | String | text | NO |  |  | ค่าใช้จ่ายส่วนตัว (บาท) / mb_personal_expenses | select |  | opt: mb_personal_expenses |
| mb_household_expenses | String | text | NO |  |  | ค่าใช้จ่ายครัวเรือน (บาท) / mb_household_expenses | select |  | opt: mb_household_expenses |
| mb_salary_certi | String | text | NO |  |  | มีหนังสือรับรองการทำงานหรือเงินเดือน/สัญญาว่าจ้าง / mb_salary_certi | select |  | opt: mb_salary_certi |
| mb_pay_slip_least_6m | String | text | NO |  |  | มี Pay Slip อย่างน้อย 6 เดือน / mb_pay_slip_least_6m | select |  | opt: mb_pay_slip_least_6m |
| mb_ba_ownname_least_6m | String | text | NO |  |  | มีบัญชีธนาคารในชื่อตนเอง อย่างน้อย 6 เดือน / mb_ba_ownname_least_6m | select |  | opt: mb_ba_ownname_least_6m |
| mb_salary_transfer_ba | String | text | NO |  |  | เงินเดือนนำไปฝากหรือโอนเข้าบัญชีธนาคารหรือไม่ / mb_salary_transfer_ba | select |  | opt: mb_salary_transfer_ba |
| mb_pay_tax | String | text | NO |  |  | มีการเสียภาษี / mb_pay_tax | select |  | opt: mb_pay_tax |
| mb_emp_retire_money | String | text | NO |  |  | ได้เงินเกษียณอายุหรือไม่ / mb_emp_retire_money | select |  | opt: mb_emp_retire_money |
| mb_owner_freelance | String | text | NO |  |  | เจ้าของกิจการ หรือ อาชีพอิสระ / mb_owner_freelance | select |  | opt: mb_owner_freelance |
| mb_regtrade_ownname | String | text | NO |  |  | มีใบจดทะเบียนการค้า หรือจดทะเบียนธุรกิจในชื่อตนเองหรือไม่ / mb_regtrade_ownname | select |  | opt: mb_regtrade_ownname |
| mb_income_stm | String | text | NO |  |  | มีงบกำไรขาดทุน หรือบัญชีรายรับรายจ่ายหรือไม่ / mb_income_stm | select |  | opt: mb_income_stm |
| mb_company_ba_least_12m | String | text | NO |  |  | มีบัญชีธนาคารในชื่อบริษัท/ร้านค้าหรือไม่ อย่างน้อย 12 เดือน / mb_company_ba_least_12m | select |  | opt: mb_company_ba_least_12m |
| mb_ba_ownname_least_12m | String | text | NO |  |  | มีบัญชีธนาคารในชื่อตนเองหรือไม่ อย่างน้อย 12 เดือน / mb_ba_ownname_least_12m | select |  | opt: mb_ba_ownname_least_12m |
| mb_company_pay_tax | String | text | NO |  |  | มีการเสียภาษีนามกิจการ/ร้านค้าหรือไม่ / mb_company_pay_tax | select |  | opt: mb_company_pay_tax |
| mb_ownname_pay_tax | String | text | NO |  |  | มีการเสียภาษีนามส่วนตัวหรือไม่ / mb_ownname_pay_tax | select |  | opt: mb_ownname_pay_tax |
| mb_owner_retire_money | String | text | NO |  |  | ได้เงินเกษียณอายุหรือไม่ / mb_owner_retire_money | select |  | opt: mb_owner_retire_money |
| mb_retire_receive_docs | String | text | NO |  |  | มีเอกสารได้รับเงินเกษียณอายุหรือไม่ / mb_retire_receive_docs | select |  | opt: mb_retire_receive_docs |
| mb_operation_least_2y | String | text | NO |  |  | กิจการเปิดดำเนินการมาไม่น้อยกว่า 2 ปีใช่หรือไม่ / mb_operation_least_2y | select |  | opt: mb_operation_least_2y |
| mb_photo_company | String | text | NO |  |  | มีรูปถ่ายร้านค้า 6-7 รูปใช่หรือไม่ / mb_photo_company | select |  | opt: mb_photo_company |
| cb_age | String | text | NO |  |  | อายุ / cb_age | text |  |  |
| cb_age_mt60 | String | text | NO |  |  | ปัจจุบันอายุมากหรือน้อยกว่า 60 ปี / cb_age_mt60 | select |  | opt: cb_age_mt60 |
| cb_gender | String | text | NO |  |  | เพศ / cb_gender | select |  | opt: cb_gender |
| cb_education | String | text | NO |  |  | ระดับการศึกษา / cb_education | select |  | opt: cb_education |
| cb_foreign_residence_docs | String | text | NO |  |  | เอกสารที่แสดงการพำนักในต่างประเทศ / cb_foreign_residence_docs | select |  | opt: cb_foreign_residence_docs |
| cb_marital_status | String | text | NO |  |  | สถานภาพการสมรส / cb_marital_status | select |  | opt: cb_marital_status |
| cb_married_national | String | text | NO |  |  | สมรสกับคนสัญชาติ / cb_married_national | select |  | opt: cb_married_national |
| cb_type_married_regis | String | text | NO |  |  | ประเภทการจดทะเบียนสมรส / cb_type_married_regis | select |  | opt: cb_type_married_regis |
| cb_spouse_age | String | text | NO |  |  | อายุคู่สมรส / cb_spouse_age | text |  |  |
| cb_spouse_career | String | text | NO |  |  | อาชีพคู่สมรส / cb_spouse_career | select |  | opt: cb_spouse_career |
| cb_spouse_education | String | text | NO |  |  | ระดับการศึกษาคู่สมรส / cb_spouse_education | select |  | opt: cb_spouse_education |
| cb_spouse_remark | String | text | NO |  |  | หมายเหตุเกี่ยวกับคู่สมรส / cb_spouse_remark | textarea |  |  |
| cb_career | String | text | NO |  |  | อาชีพผู้กู้ / cb_career | select |  | opt: cb_career |
| cb_company | String | text | NO |  |  | ชื่อบริษัท/ชื่อกิจการ / cb_company | text |  |  |
| cb_business_type | String | text | NO |  |  | ประเภทธุรกิจของบริษัท/กิจการ / cb_business_type | text |  |  |
| cb_present_position | String | text | NO |  |  | ตำแหน่งงานที่ปัจจุบัน / cb_present_position | text |  |  |
| cb_present_years_work | String | text | NO |  |  | ทำงานมาแล้วกี่ปีที่ปัจจุบัน / cb_present_years_work | text |  |  |
| cb_income | String | text | NO |  |  | รายได้/เงินเดือน ต่อเดือน (บาท) / cb_income | select |  | opt: cb_income |
| cb_personal_expenses | String | text | NO |  |  | ค่าใช้จ่ายส่วนตัว (บาท) / cb_personal_expenses | select |  | opt: cb_personal_expenses |
| cb_household_expenses | String | text | NO |  |  | ค่าใช้จ่ายครัวเรือน (บาท) / cb_household_expenses | select |  | opt: cb_household_expenses |
| cb_salary_certi | String | text | NO |  |  | มีหนังสือรับรองการทำงานหรือเงินเดือน/สัญญาว่าจ้าง / cb_salary_certi | select |  | opt: cb_salary_certi |
| cb_pay_slip_least_6m | String | text | NO |  |  | มี Pay Slip อย่างน้อย 6 เดือน | select |  | opt: cb_pay_slip_least_6m |
| cb_ba_ownname_least_6m | String | text | NO |  |  | มีบัญชีธนาคารในชื่อตนเอง อย่างน้อย 6 เดือน / cb_ba_ownname_least_6m | select |  | opt: cb_ba_ownname_least_6m |
| cb_salary_transfer_ba | String | text | NO |  |  | เงินเดือนนำไปฝากหรือโนเข้าบัญชีธนาคารหรือไม่ / cb_salary_transfer_ba | select |  | opt: cb_salary_transfer_ba |
| cb_pay_tax | String | text | NO |  |  | มีการเสียภาษี / cb_pay_tax | select |  | opt: cb_pay_tax |
| cb_emp_retire_money | String | text | NO |  |  | ได้เงินเกษียณอายุหรือไม่ / cb_emp_retire_money | select |  | opt: cb_emp_retire_money |
| cb_owner_freelance | String | text | NO |  |  | เจ้าของกิจการ หรือ อาชีพอิสระ / cb_owner_freelance | select |  | opt: cb_owner_freelance |
| cb_regtrade_ownname | String | text | NO |  |  | มีใบจดทะเบียนการค้า หรือจดทะเบียนธุรกิจในชื่อตนเองหรือไม่ / cb_regtrade_ownname | select |  | opt: cb_regtrade_ownname |
| cb_income_stm | String | text | NO |  |  | มีงบกำไรขาดทุน หรือบัญชีรายรับรายจ่ายหรือไม่ / cb_income_stm | select |  | opt: cb_income_stm |
| cb_company_ba_least_12m | String | text | NO |  |  | มีบัญชีธนาคารในชื่อบริษัท/ร้านค้าหรือไม่ อย่างน้อย 12 เดือน / cb_company_ba_least_12m | select |  | opt: cb_company_ba_least_12m |
| cb_ba_ownname_least_12m | String | text | NO |  |  | มีบัญชีธนาคารในชื่อตนเองหรือไม่ อย่างน้อย 12 เดือน / cb_ba_ownname_least_12m | select |  | opt: cb_ba_ownname_least_12m |
| cb_company_pay_tax | String | text | NO |  |  | มีการเสียภาษีนามกิจการ/ร้านค้าหรือไม่ / cb_company_pay_tax | select |  | opt: cb_company_pay_tax |
| cb_ownname_pay_tax | String | text | NO |  |  | มีการเสียภาษีนามส่วนตัวหรือไม่ / cb_ownname_pay_tax | select |  | opt: cb_ownname_pay_tax |
| cb_owner_retire_money | String | text | NO |  |  | ได้เงินเกษียณอายุหรือไม่ / cb_owner_retire_money | select |  | opt: cb_owner_retire_money |
| cb_retire_receive_docs | String | text | NO |  |  | มีเอกสารได้รับเงินเกษียณอายุหรือไม่ / cb_retire_receive_docs | select |  | opt: cb_retire_receive_docs |
| cb_operation_least_2y | String | text | NO |  |  | กิจการเปิดดำเนินการมาไม่น้อยกว่า 2 ปีใช่หรือไม่ / cb_operation_least_2y | select |  | opt: cb_operation_least_2y |
| cb_photo_company | String | text | NO |  |  | มีรูปถ่ายร้านค้า 6-7 รูปใช่หรือไม่ / cb_photo_company | select |  | opt: cb_photo_company |
| pls_transfer | String | text | NO |  |  | แปล / pls_transfer | text |  |  |
| pls_vip | String | text | NO |  |  | VIP / pls_vip | text |  |  |
| pls_type_income | String | text | NO |  |  | ประเภทรายได้ผู้กู้ / pls_type_income | text |  |  |
| pls_two_woincome | String | text | NO |  |  | หญิงไทยไม่มีรายได้คู่สมรสต่างชาติ / pls_two_woincome | text |  |  |
| pls_thai_co_borrower | String | text | NO |  |  | มีผู้กู้ร่วมคนไทยหรือไม่ / pls_thai_co_borrower | text |  |  |
| pls_job_co_borrower | String | text | NO |  |  | ผู้กู้ร่วมคนไทยมีอาชีพใด / pls_job_co_borrower | text |  |  |
| pls_approval_date | Date | date | YES |  |  | วันที่อนุมัติ PL / pls_approval_date | textDate |  |  |
| pls_result_customer | Date | date | YES |  |  | วันที่แจ้งผล PL / pls_result_customer | textDate |  |  |
| pls_rec_email_bank_date | Date | date | YES |  |  | วันที่ได้รับ E-mail จากธนาคาร / pls_rec_email_bank_date | textDate |  |  |
| pls_loan_approval | String | text | NO |  |  | ผลอนุมัติสินเชื่อเบื้องต้น (บาท) / pls_loan_approval | text |  |  |
| pls_loan_period | String | text | NO |  |  | ระยะเวลาการกู้ (ปี) / pls_loan_period | text |  |  |
| pls_txno | String | text | NO |  |  | เลขที่เอกสาร / pls_txno | text |  |  |
| pls_urgency | String | text | NO |  |  | ความเร่งด่วน / pls_urgency | select |  | opt: pls_urgency |
| pls_status | String | varchar(64) | NO |  |  | สถานะปัจจุบัน / pls_status | select |  | opt: pls_status |
| ls_loantype | String | text | NO |  |  | ประเภทการกู้ ณ ยื่นกู้ / ls_loantype | select |  | opt: ls_loantype |
| ls_property_condition | String | text | NO |  |  | สภาพทรัพย์ / ls_property_condition | select |  | opt: ls_property_condition |
| ls_type_property | String | text | NO |  |  | ประเภททรัพย์ / ls_type_property | select |  | opt: ls_type_property |
| ls_purchase_relatives | String | text | NO |  |  | ซื้อต่อจากญาติ / ls_purchase_relatives | select |  | opt: ls_purchase_relatives |
| ls_status_property_loan | String | text | NO |  |  | สถานะทรัพย์ที่ยื่นกู้ / ls_status_property_loan | select |  | opt: ls_status_property_loan |
| ls_relations_relative | String | text | NO |  |  | ระบุความสัมพันธ์ (กรณีซื้อจากญาติ) / ls_relations_relative | text |  |  |
| ls_project_name | String | text | NO |  |  | ชื่อโครงการ / ls_project_name | text |  |  |
| ls_seller_detail | String | text | NO |  |  | ข้อมูลผู้ขาย / ls_seller_detail | select |  | opt: ls_seller_detail |
| ls_country | String | text | NO |  |  | จังหวัด / ls_country | text |  |  |
| ls_district | String | text | NO |  |  | อำเภอ / ls_district | text |  |  |
| ls_seller_company | String | text | NO |  |  | ชื่อผู้ขาย/บริษัทที่เป็นผู้ขาย / ls_seller_company | text |  |  |
| ls_seller_contract_number | String | text | NO |  |  | เบอร์ติดต่อผู้ขาย/Sales โครงการ / ls_seller_contract_number | text |  |  |
| ls_trans_ownership | String | text | NO |  |  | กำหนดโอนกรรมสิทธิ์ / ls_trans_ownership | text |  |  |
| ls_open_house_number | String | text | NO |  |  | เบอร์ติดต่อผู้เปิดบ้าน / ls_open_house_number | text |  |  |
| ls_price | String | text | NO |  |  | ราคาซื้อขายตามสัญญา (บาท) / ls_price | text |  |  |
| ls_loan_amount | String | text | NO |  |  | วงเงินที่ขอกู้ (บาท) / ls_loan_amount | text |  |  |
| ls_cost_estimate | String | text | NO |  |  | ราคาประเมิน (บาท) / ls_cost_estimate | text |  |  |
| ls_appraisal_price | String | text | NO |  |  | ราคาประเมินทบทวน (บาท) / ls_appraisal_price | text |  |  |
| ls_appraisal_company_price | String | text | NO |  |  | ชื่อบริษัทประเมิน / ls_appraisal_company_price | text |  |  |
| ls_appraisal_number | String | text | NO |  |  | เบอร์ติดต่อประเมิน / ls_appraisal_number | text |  |  |
| ls_loan_approval | String | text | NO |  |  | ผลอนุมัติสัญญาเงินกู้ (บาท) / ls_loan_approval | text |  |  |
| ls_loan_period | String | text | NO |  |  | ระยะเวลาการกู้ (ปี) / ls_loan_period | text |  |  |
| ls_bank_status | String | varchar(64) | NO |  |  | ธนาคารอนุมัติ / ls_bank_status | radio |  | opt: ls_bank_status |
| ls_bank_approval_date | Date | date | YES |  |  | วันที่อนุมัติจากธนาคาร / ls_bank_approval_date | textDate |  |  |
| ls_rec_email_bank_date | Date | date | YES |  |  | วันที่ได้รับ E-mail จากธนาคาร / ls_rec_email_bank_date | textDate |  |  |
| ls_conditions_legal_act | String | text | NO |  |  | เงื่อนไขการทำนิติกรรม / ls_conditions_legal_act | select |  | opt: ls_conditions_legal_act |
| ls_number_co_borrowers | String | text | NO |  |  | จำนวนผู้กู้ร่วม (คน) / ls_number_co_borrowers | text |  |  |
| ls_sg_joint_loan | String | text | NO |  |  | กู้เดี่ยว/ร่วม / ls_sg_joint_loan | select |  | opt: ls_sg_joint_loan |
| ls_married_couple | String | text | NO |  |  | คู่สมรส / ls_married_couple | select |  | opt: ls_married_couple |
| le_sign_contract_thai | Date | date | YES |  |  | วันที่นัดเซ็นไทย / le_sign_contract_thai | textDate |  |  |
| le_approve_amount2 | Double | decimal(21,5) | YES | 0.00000 |  | วงเงินอนุมัติรอบสอง / le_approve_amount2 | textNumber2p |  |  |
| le_loan_account_no | String | varchar(64) | NO |  |  | เลขที่บัญชีเงินกู้ / le_loan_account_no | text |  |  |
| le_loan_limit | Double | decimal(21,5) | NO | 0.00000 |  | ยอดวงเงินกู้ / le_loan_limit | textNumber2p |  |  |
| le_guarantee | String | varchar(64) | NO |  |  | เช็คค้ำประกัน / le_guarantee | radio |  | opt: le_guarantee |
| le_guarantee_amount | Double | decimal(21,5) | NO | 0.00000 |  | <span></span> / le_guarantee_amount | textNumber2p |  |  |
| le_first_payment | Double | decimal(21,5) | NO | 0.00000 |  | ค่างวดงวดแรก / le_first_payment | textNumber2p |  |  |
| le_other | String | varchar(64) | NO |  |  | เงินรับแทนอื่นๆ / le_other | radio |  | opt: le_other |
| le_other_amount | Double | decimal(21,5) | NO | 0.00000 |  | <span></span> / le_other_amount | textNumber2p |  |  |
| sla_cs_01_plsdate | Integer | decimal(10,0) | YES | 0 |  | SLA ส่งเคส CS / sla_cs_01_plsdate | textNumber |  |  |
| sla_pls_01_kpi | Integer | decimal(10,0) | YES | 0 |  | SLA Follow Up - PLS / sla_pls_01_kpi | textNumber |  |  |
| sla_pls_02_kpi | Integer | decimal(10,0) | YES | 0 |  | SLA ผลพิจารณาสินเชื่อเบื้องต้น / sla_pls_02_kpi | textNumber |  |  |
| sla_pls_03_tobank | Integer | decimal(10,0) | YES | 0 |  | SLA รายงานธนาคาร PLS / sla_pls_03_tobank | textNumber |  |  |
| sla_le_01_oversea | Integer | decimal(10,0) | YES | 0 |  | SLA ส่งออกเอกสาร / sla_le_01_oversea | textNumber |  |  |
| sla_ls_01_01_exportparcels | Integer | decimal(10,0) | YES | 0 |  | SLA LS ส่งออกพัสดุ / sla_ls_01_01_exportparcels | textNumber |  |  |
| sla_ls_01_02_tobank | Integer | decimal(10,0) | YES | 0 |  | SLA LS ส่งเข้าธนาคาร / sla_ls_01_02_tobank | textNumber |  |  |
| sla_ls_02_bank | Integer | decimal(10,0) | YES | 0 |  | SLA ส่งเคสเข้าธนาคารกู้จริง / sla_ls_02_bank | textNumber |  |  |
| sla_fi_01_01_invoice | Integer | decimal(10,0) | YES | 0 |  | SLA FI ส่งใบแจ้งหนี้ / sla_fi_01_01_invoice | textNumber |  |  |
| sla_fi_01_02_receive | Integer | decimal(10,0) | YES | 0 |  | SLA FI รอชำระเงิน / sla_fi_01_02_receive | textNumber |  |  |
| crm_collateral_residents | String | text | NO |  |  | ผู้พักอาศัยในหลักประกัน / crm_collateral_residents | select |  | opt: crm_collateral_residents |
| crm_relations_borrower | String | text | NO |  |  | ความสัมพันธ์กับผู้กู้ / crm_relations_borrower | text |  |  |
| crm_purchase_purpose | String | text | NO |  |  | วัตถุประสงค์การซื้อทรัพย์นี้ / crm_purchase_purpose | textarea |  |  |
| crm_contract_person_thai_1 | String | text | NO |  |  | บุคคลที่สามารถติดต่อได้ในไทย #1 / crm_contract_person_thai_1 | text |  |  |
| crm_thai_relations_1 | String | text | NO |  |  | ความสัมพันธ์ของลูกค้า / crm_thai_relations_1 | text |  |  |
| crm_thai_phone_1 | String | text | NO |  |  | เบอร์โทรศัพท์มือถือ / crm_thai_phone_1 | text |  |  |
| crm_thai_home_phone_1 | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน / crm_thai_home_phone_1 | text |  |  |
| crm_thai_line_1 | String | text | NO |  |  | LINE ID / crm_thai_line_1 | text |  |  |
| crm_contract_person_thai_2 | String | text | NO |  |  | บุคคลที่สามารถติดต่อได้ในไทย #2 / crm_contract_person_thai_2 | text |  |  |
| crm_thai_relations_2 | String | text | NO |  |  | ความสัมพันธ์ของลูกค้า / crm_thai_relations_2 | text |  |  |
| crm_thai_phone_2 | String | text | NO |  |  | เบอร์โทรศัพท์มือถือ / crm_thai_phone_2 | text |  |  |
| crm_thai_home_phone_2 | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน / crm_thai_home_phone_2 | text |  |  |
| crm_thai_line_2 | String | text | NO |  |  | LINE ID / crm_thai_line_2 | text |  |  |
| crm_contract_person_thai_3 | String | text | NO |  |  | บุคคลที่สามารถติดต่อได้ในไทย #3 / crm_contract_person_thai_3 | text |  |  |
| crm_thai_relations_3 | String | text | NO |  |  | ความสัมพันธ์ของลูกค้า / crm_thai_relations_3 | text |  |  |
| crm_thai_phone_3 | String | text | NO |  |  | เบอร์โทรศัพท์มือถือ / crm_thai_phone_3 | text |  |  |
| crm_thai_home_phone_3 | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน / crm_thai_home_phone_3 | text |  |  |
| crm_thai_line_3 | String | text | NO |  |  | LINE ID / crm_thai_line_3 | text |  |  |
| crm_contract_person_foreign_1 | String | text | NO |  |  | บุคคลที่สามารถติดต่อได้ในตปท #1 / crm_contract_person_foreign_1 | text |  |  |
| crm_foreign_relations_1 | String | text | NO |  |  | ความสัมพันธ์ของลูกค้า / crm_foreign_relations_1 | text |  |  |
| crm_foreign_phone_1 | String | text | NO |  |  | เบอร์โทรศัพท์มือถือ / crm_foreign_phone_1 | text |  |  |
| crm_foreign_home_phone_1 | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน / crm_foreign_home_phone_1 | text |  |  |
| crm_foreign_line_1 | String | text | NO |  |  | LINE ID / crm_foreign_line_1 | text |  |  |
| crm_contract_person_foreign_2 | String | text | NO |  |  | บุคคลที่สามารถติดต่อได้ในตปท #2 / crm_contract_person_foreign_2 | text |  |  |
| crm_foreign_relations_2 | String | text | NO |  |  | ความสัมพันธ์ของลูกค้า / crm_foreign_relations_2 | text |  |  |
| crm_foreign_phone_2 | String | text | NO |  |  | เบอร์โทรศัพท์มือถือ / crm_foreign_phone_2 | text |  |  |
| crm_foreign_home_phone_2 | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน / crm_foreign_home_phone_2 | text |  |  |
| crm_foreign_line_2 | String | text | NO |  |  | LINE ID / crm_foreign_line_2 | text |  |  |
| cus_sale_sur | String | text | NO |  |  | ผู้วิจัย / cus_sale_sur | textarea |  |  |
| cus_cs | String | text | NO |  |  | ผู้รับผิดชอบ / cus_cs | textarea |  |  |
| cus_sale_con | String | text | NO |  |  | ผู้ติดต่อขณะนี้ / cus_sale_con | textarea |  |  |
| cus_code | String | text | NO |  |  | รหัสลูกค้า / cus_code | text |  |  |
| cus_name_first_contact | String | text | NO |  |  | ชื่อลูกค้าที่ติดต่อครั้งแรก / cus_name_first_contact | text |  |  |
| cus_name | String | text | NO |  |  | ชื่อนามสกุลลูกค้า / cus_name | text |  |  |
| cus_nickname | String | text | NO |  |  | ชื่อเล่นของลูกค้า / cus_nickname | text |  |  |
| cus_country | String | text | NO |  |  | ประเทศ / cus_country | select |  | opt: cus_country |
| cus_comfort_time_callback | String | text | NO |  |  | เวลาสะดวกที่ลูกค้าให้ติดต่อกลับ / cus_comfort_time_callback | text |  |  |
| cus_mobile_1 | String | text | NO |  |  | รหัสประเทศ (มือถือ) / cus_mobile_1 | text |  |  |
| cus_mobile_2 | String | text | NO |  |  | รหัสเมือง (มือถือ) / cus_mobile_2 | text |  |  |
| cus_mobile_3 | String | text | NO |  |  | เบอร์มือถือ / cus_mobile_3 | text |  |  |
| cus_fax | String | text | NO |  |  | FAX / cus_fax | text |  |  |
| cus_sources | String | text | NO |  |  | แหล่งที่มาของลูกค้า / cus_sources | textarea |  |  |
| cus_data_remark | String | text | NO |  |  | หมายเหตุ / cus_data_remark | textarea |  |  |
| cus_email | String | text | NO |  |  | E_Mail / cus_email | text |  |  |
| cus_facebook | String | text | NO |  |  | Facebook / cus_facebook | text |  |  |
| cus_line_id | String | text | NO |  |  | Line Chat ID / cus_line_id | text |  |  |
| cus_tel_1 | String | text | NO |  |  | รหัสประเทศ (โทรศัพท์บ้าน) / cus_tel_1 | text |  |  |
| cus_tel_2 | String | text | NO |  |  | รหัสเมือง (โทรศัพท์บ้าน) / cus_tel_2 | text |  |  |
| cus_tel_3 | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน / cus_tel_3 | text |  |  |
| cus_property_type_loan | String | text | NO |  |  | ประเภทการกู้ / cus_property_type_loan | select |  | opt: cus_property_type_loan |
| cus_property_have_asset | String | text | NO |  |  | มีทรัพย์ที่จะยื่นกู้แล้วหรือไม่ / cus_property_have_asset | textarea |  |  |
| cus_property_have_asset_status | String | text | NO |  |  | เฉพาะกรณีจองแล้ว หรือ มีทรัพย์พร้อมยื่นกู้ / cus_property_have_asset_status | radio |  | opt: cus_property_have_asset_status |
| cus_property_have_project | String | text | NO |  |  | ระบุชื่อโครงการที่จองแล้ว / cus_property_have_project | textarea |  |  |
| cus_property_have_design | String | text | NO |  |  | กรณีปลูก มีแบบบ้านแล้วหรือไม่ / cus_property_have_design | radio |  | opt: cus_property_have_design |
| cus_property_have_deed | String | text | NO |  |  | กรณีไถ่ถอนจำนอง/ซ่อมแซมตกแต่ง มีสำเนาโฉนดที่ดินที่มีสิ่งปลูกสร้าง / cus_property_have_deed | radio |  | opt: cus_property_have_deed |
| cus_property_have_land_owner | String | text | NO |  |  | ระบุเป็นที่ดินชื่อของ / cus_property_have_land_owner | text |  |  |
| cus_property_have_district | String | text | NO |  |  | เขต/อำเภอ / cus_property_have_district | text |  |  |
| cus_property_have_province | String | text | NO |  |  | จังหวัด / cus_property_have_province | text |  |  |
| cus_property_have_price | Integer | decimal(10,0) | NO | 0 |  | ราคาทรัพย์ที่จะใช้ยื่นเรื่องสินเชื่อ / cus_property_have_price | textNumber |  |  |
| cus_property_have_year | String | text | NO |  |  | ทรัพย์สร้างเสร็จภายในปี / cus_property_have_year | text |  |  |
| cus_property_have_month | String | text | NO |  |  | ทรัพย์สร้างเสร็จภายในเดือน / cus_property_have_month | select |  | opt: cus_property_have_month |
| cus_property_have_plan_transfer | String | text | NO |  |  | วันที่ประมาณการโอนกรรมสิทธิ์ / cus_property_have_plan_transfer | text |  |  |
| cus_property_have_description | String | text | NO |  |  | อธิบายข้อมูลทรัพย์ / cus_property_have_description | textarea |  |  |
| cus_service_type | String | text | NO |  |  | ยืนยันประเภทบริการ / cus_service_type | select |  | opt: cus_service_type |
| cus_issue_loan_amount | Integer | decimal(10,0) | NO | 0 |  | <b>เฉพาะ Loan Team กรอกเพื่อ update</b><br>วงเงินยื่นขอกู้จริง / cus_issue_loan_amount | textNumber |  |  |
| cus_receive_document | String | text | NO |  |  | บริษัทได้รับสัญญาจะซื้อจะขาย / สัญญารับเหมา แล้วหรือไม่ / cus_receive_document | text |  |  |
| cus_project_buy_from | String | text | NO |  |  | ชื่อ Sale โครงการ / ชื่อคนขายทรัพย์ / cus_project_buy_from | text |  |  |
| cus_project_buy_name | String | text | NO |  |  | ชื่อโครงการ / บริษัทผู้ขาย (ถ้ามี) / cus_project_buy_name | text |  |  |
| cus_project_sale_tel | String | text | NO |  |  | เบอร์โทรศัพท์ที่ทำงานของผู้ขาย / cus_project_sale_tel | text |  |  |
| cus_project_sale_mobile | String | text | NO |  |  | เบอร์โทรศัพท์มือถือของผู้ขาย / cus_project_sale_mobile | text |  |  |
| cus_project_sale_remark | String | text | NO |  |  | หมายเหตุ / cus_project_sale_remark | textarea |  |  |
| cus_age | String | text | NO |  |  | 1. อายุ / cus_age | select |  | opt: cus_age |
| cus_sex | String | text | NO |  |  | 2. เพศ / cus_sex | radio |  | opt: cus_sex |
| cus_education | String | text | NO |  |  | 3. ระดับการศึกษา / cus_education | select |  | opt: cus_education |
| cus_resident_document | String | text | NO |  |  | 4.เอกสารที่แสดงการพำนักในต่างประเทศ คือ / cus_resident_document | select |  | opt: cus_resident_document |
| cus_status | String | text | NO |  |  | 5. สถานภาพการสมรส / cus_status | radio |  | opt: cus_status |
| cus_spouse_race | String | text | NO |  |  | 6. สมรสกับคนสัญชาติ / cus_spouse_race | radio |  | opt: cus_spouse_race |
| cus_marriage_type | String | text | NO |  |  | 7. ประเภทการจดทะเบียนสมรส / cus_marriage_type | select |  | opt: cus_marriage_type |
| cus_spouse_age | String | text | NO |  |  | 8. อายุคู่สมรส / cus_spouse_age | text |  |  |
| cus_spouse_occupation | String | text | NO |  |  | 9. อาชีพคู่สมรส / cus_spouse_occupation | text |  |  |
| cus_spouse_education | String | text | NO |  |  | 10. ระดับการศึกษาคู่สมรส / cus_spouse_education | select |  | opt: cus_spouse_education |
| cus_spouse_remark | String | text | NO |  |  | 11. หมายเหตุเกี่ยวกับคู่สมรส / cus_spouse_remark | textarea |  |  |
| cus_survey_q11 | String | text | NO |  |  | 12. อาชีพ / cus_survey_q11 | select |  | opt: cus_survey_q11 |
| cus_survey_q12 | String | text | NO |  |  | 13. ชื่อบริษัท/ชื่อกิจการ / cus_survey_q12 | text |  |  |
| cus_survey_q13 | String | text | NO |  |  | 14. ประเภทธุรกิจของบริษัท/กิจการ / cus_survey_q13 | text |  |  |
| cus_survey_q14 | String | text | NO |  |  | 15. ตำแหน่งงานที่ปัจจุบัน / cus_survey_q14 | text |  |  |
| cus_survey_q15 | String | text | NO |  |  | 16. ทำงานมาแล้วกี่ปีที่ปัจจุบัน / cus_survey_q15 | select |  | opt: cus_survey_q15 |
| cus_survey_q16 | String | text | NO |  |  | 17. รายได้/เงินเดือน ต่อเดือน (บาท) / cus_survey_q16 | select |  | opt: cus_survey_q16 |
| cus_survey_q17 | String | text | NO |  |  | 18. ค่าใช้จ่ายส่วนตัว (บาท) / cus_survey_q17 | select |  | opt: cus_survey_q17 |
| cus_survey_q17_1 | String | text | NO |  |  | &nbsp;&nbsp;&nbsp;&nbsp;ค่าใช้จ่ายครัวเรือน (บาท) / cus_survey_q17_1 | select |  | opt: cus_survey_q17_1 |
| cus_survey_q18 | String | text | NO |  |  | 19. ปัจจุบันอายุมากหรือน้อยกว่า 60 ปี / cus_survey_q18 | radio |  | opt: cus_survey_q18 |
| cus_survey_q19_1_1 | String | text | NO |  |  | 20. เอกสารประกอบการยื่นเรื่อง<br><b>&nbsp;20.1.  กรณีพนักงานบริษัท</b><br>&nbsp;&nbsp;20.1.1. มีหนังสือรับรองการทำงานหรือเงินเดือน/สัญญาว่าจ้าง  / cus_survey_q19_1_1 | radio |  | opt: cus_survey_q19_1_1 |
| cus_survey_q19_1_2 | String | text | NO |  |  | &nbsp;&nbsp;20.1.2. มี Pay Slip อย่างน้อย 6 เดือน / cus_survey_q19_1_2 | radio |  | opt: cus_survey_q19_1_2 |
| cus_survey_q19_1_3 | String | text | NO |  |  | &nbsp;&nbsp;20.1.3. มีบัญชีธนาคารในชื่อตนเอง อย่างน้อย 6 เดือน / cus_survey_q19_1_3 | radio |  | opt: cus_survey_q19_1_3 |
| cus_survey_q19_1_4 | String | text | NO |  |  | &nbsp;&nbsp;20.1.4. เงินเดือนนำฝากหรือโอนเข้าบัญชีธนาคารหรือไม่ / cus_survey_q19_1_4 | radio |  | opt: cus_survey_q19_1_4 |
| cus_survey_q19_1_5 | String | text | NO |  |  | &nbsp;&nbsp;20.1.5.  มีการเสียภาษี / cus_survey_q19_1_5 | radio |  | opt: cus_survey_q19_1_5 |
| cus_survey_q19_1_6 | String | text | NO |  |  | &nbsp;&nbsp;20.1.6. ได้เงินเกษียณอายุหรือไม่ / cus_survey_q19_1_6 | radio |  | opt: cus_survey_q19_1_6 |
| cus_survey_q19_2_1 | String | text | NO |  |  | <b>&nbsp;&nbsp;20.2. เจ้าของกิจการ หรือ อาชีพอิสระ</b><br>&nbsp;&nbsp;20.2.1. มีใบจดทะเบียนการค้า หรือจดทะเบียนธุรกิจในชื่อตนเองหรือไม่ / cus_survey_q19_2_1 | radio |  | opt: cus_survey_q19_2_1 |
| cus_survey_q19_2_2 | String | text | NO |  |  | &nbsp;&nbsp;20.2.2. มีงบกำไรขาดทุน หรือบัญชีรายรับรายจ่ายหรือไม่ อย่างน้อย 2 ปี / cus_survey_q19_2_2 | radio |  | opt: cus_survey_q19_2_2 |
| cus_survey_q19_2_3 | String | text | NO |  |  | &nbsp;&nbsp;20.2.3. มีบัญชีธนาคารในชื่อบริษัท/ร้านค้าหรือไม่ อย่างน้อย 12 เดือน / cus_survey_q19_2_3 | radio |  | opt: cus_survey_q19_2_3 |
| cus_survey_q19_2_3_1 | String | text | NO |  |  | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;มีบัญชีธนาคารในชื่อตนเองหรือไม่ อย่างน้อย 12 เดือน / cus_survey_q19_2_3_1 | radio |  | opt: cus_survey_q19_2_3_1 |
| cus_survey_q19_2_4 | String | text | NO |  |  | &nbsp;&nbsp;20.2.4. รายได้จากกิจการนำฝากหรือโอนเข้าบัญชีธนาคารหรือไม่ / cus_survey_q19_2_4 | radio |  | opt: cus_survey_q19_2_4 |
| cus_survey_q19_2_5 | String | text | NO |  |  | &nbsp;&nbsp;20.2.5. มีการเสียภาษีนามกิจการ/ร้านค้าหรือไม่ / cus_survey_q19_2_5 | radio |  | opt: cus_survey_q19_2_5 |
| cus_survey_q19_2_5_1 | String | text | NO |  |  | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;มีการเสียภาษีนามส่วนตัว / cus_survey_q19_2_5_1 | radio |  | opt: cus_survey_q19_2_5_1 |
| cus_survey_q19_2_6 | String | text | NO |  |  | &nbsp;&nbsp;20.2.6. ได้เงินเกษียณอายุหรือไม่ / cus_survey_q19_2_6 | radio |  | opt: cus_survey_q19_2_6 |
| cus_survey_q19_2_7 | String | text | NO |  |  | &nbsp;&nbsp;20.2.7. กิจการเปิดดำเนินการมาไม่น้อยกว่า 2 ปีใช่หรือไม่ / cus_survey_q19_2_7 | radio |  | opt: cus_survey_q19_2_7 |
| cus_survey_q19_2_8 | String | text | NO |  |  | &nbsp;&nbsp;20.2.8. มีรูปถ่ายร้านค้า 6-7 รูปหรือไม่ / cus_survey_q19_2_8 | radio |  | opt: cus_survey_q19_2_8 |
| cus_survey_q10_1 | String | text | NO |  |  | ต้องการขอสินเชื่อภายในระยะเวลาเท่าไหร่ / cus_survey_q10_1 | select |  | opt: cus_survey_q10_1 |
| cus_loan_require_amount | String | text | NO |  |  | วงเงินกู้ที่ต้องการ / cus_loan_require_amount | text |  |  |
| cus_loan_require_year | String | text | NO |  |  | ต้องการกู้กี่ปี / cus_loan_require_year | text |  |  |
| cus_survey_have_coborrower | String | text | NO |  |  | มีผู้กู้ร่วมหรือไม่ / cus_survey_have_coborrower | radio |  | opt: cus_survey_have_coborrower |
| cus_survey_coborrower_name | String | text | NO |  |  | <b>กรณีมีผู้กู้ร่วม</b><br>ชื่อนามสกุลผู้กู้ร่วม / cus_survey_coborrower_name | text |  |  |
| cus_survey_coborrower_tel | String | text | NO |  |  | เบอร์ติดต่อ / cus_survey_coborrower_tel | text |  |  |
| cus_survey_coborrower_relate | String | text | NO |  |  | ความสัมพันธ์กับผู้กู้หลัก / cus_survey_coborrower_relate | text |  |  |
| cus_survey_coborrower_age | String | text | NO |  |  | 1. อายุ / cus_survey_coborrower_age | select |  | opt: cus_survey_coborrower_age |
| cus_survey_coborrower_sex | String | text | NO |  |  | 2. เพศ / cus_survey_coborrower_sex | select |  | opt: cus_survey_coborrower_sex |
| cus_survey_coborrower_education | String | text | NO |  |  | 3. ระดับการศึกษา / cus_survey_coborrower_education | select |  | opt: cus_survey_coborrower_education |
| cus_survey_coborrower_resident_document | String | text | NO |  |  | 4.เอกสารที่แสดงการพำนักในต่างประเทศ คือ / cus_survey_coborrower_resident_document | select |  | opt: cus_survey_coborrower_resident_document |
| cus_survey_coborrower_status | String | text | NO |  |  | 5. สถานภาพการสมรส / cus_survey_coborrower_status | select |  | opt: cus_survey_coborrower_status |
| cus_survey_coborrower_spouse_race | String | text | NO |  |  | 6. สมรสกับคนสัญชาติ / cus_survey_coborrower_spouse_race | select |  | opt: cus_survey_coborrower_spouse_race |
| cus_survey_coborrower_marriage_type | String | text | NO |  |  | 7. ประเภทการจดทะเบียนสมรส / cus_survey_coborrower_marriage_type | select |  | opt: cus_survey_coborrower_marriage_type |
| cus_survey_coborrower_spouse_age | String | text | NO |  |  | 8. อายุคู่สมรส / cus_survey_coborrower_spouse_age | text |  |  |
| cus_survey_coborrower_spouse_occupation | String | text | NO |  |  | 9. อาชีพคู่สมรส / cus_survey_coborrower_spouse_occupation | text |  |  |
| cus_survey_coborrower_spouse_education | String | text | NO |  |  | 10. ระดับการศึกษาคู่สมรส / cus_survey_coborrower_spouse_education | select |  | opt: cus_survey_coborrower_spouse_education |
| cus_survey_coborrower_spouse_remark | String | text | NO |  |  | 11. หมายเหตุเกี่ยวกับคู่สมรส / cus_survey_coborrower_spouse_remark | textarea |  |  |
| cus_survey_coborrower_q11 | String | text | NO |  |  | 12. อาชีพ / cus_survey_coborrower_q11 | select |  | opt: cus_survey_coborrower_q11 |
| cus_survey_coborrower_q12 | String | text | NO |  |  | 13. ชื่อบริษัท/ชื่อกิจการ / cus_survey_coborrower_q12 | text |  |  |
| cus_survey_coborrower_q13 | String | text | NO |  |  | 14. ประเภทธุรกิจของบริษัท/กิจการ / cus_survey_coborrower_q13 | text |  |  |
| cus_survey_coborrower_q14 | String | text | NO |  |  | 15. ตำแหน่งงานที่ปัจจุบัน / cus_survey_coborrower_q14 | text |  |  |
| cus_survey_coborrower_q15 | String | text | NO |  |  | 16. ทำงานมาแล้วกี่ปีที่ปัจจุบัน / cus_survey_coborrower_q15 | select |  | opt: cus_survey_coborrower_q15 |
| cus_survey_coborrower_q16 | String | text | NO |  |  | 17. รายได้/เงินเดือน ต่อเดือน (บาท) / cus_survey_coborrower_q16 | select |  | opt: cus_survey_coborrower_q16 |
| cus_survey_coborrower_q17 | String | text | NO |  |  | 18. ค่าใช้จ่ายส่วนตัว (บาท) / cus_survey_coborrower_q17 | select |  | opt: cus_survey_coborrower_q17 |
| cus_survey_coborrower_q17_1 | String | text | NO |  |  |     ค่าใช้จ่ายครัวเรือน (บาท) / cus_survey_coborrower_q17_1 | select |  | opt: cus_survey_coborrower_q17_1 |
| cus_survey_coborrower_q18 | String | text | NO |  |  | 19. ปัจจุบันอายุมากหรือน้อยกว่า 60 ปี / cus_survey_coborrower_q18 | radio |  | opt: cus_survey_coborrower_q18 |
| cus_survey_coborrower_q19_1_1 | String | text | NO |  |  | 20. เอกสารประกอบการยื่นเรื่อง<br><b>&nbsp;20.1.  กรณีพนักงานบริษัท</b><br>&nbsp;&nbsp;20.1.1. มีหนังสือรับรองการทำงานหรือเงินเดือน/สัญญาว่าจ้าง  / cus_survey_coborrower_q19_1_1 | radio |  | opt: cus_survey_coborrower_q19_1_1 |
| cus_survey_coborrower_q19_1_2 | String | text | NO |  |  | &nbsp;&nbsp;20.1.2. มี Pay Slip อย่างน้อย 6 เดือน / cus_survey_coborrower_q19_1_2 | radio |  | opt: cus_survey_coborrower_q19_1_2 |
| cus_survey_coborrower_q19_1_3 | String | text | NO |  |  | &nbsp;&nbsp;20.1.3. มีบัญชีธนาคารในชื่อตนเอง อย่างน้อย 6 เดือน / cus_survey_coborrower_q19_1_3 | radio |  | opt: cus_survey_coborrower_q19_1_3 |
| cus_survey_coborrower_q19_1_4 | String | text | NO |  |  | &nbsp;&nbsp;20.1.4. เงินเดือนนำฝากหรือโอนเข้าบัญชีธนาคารหรือไม่ / cus_survey_coborrower_q19_1_4 | radio |  | opt: cus_survey_coborrower_q19_1_4 |
| cus_survey_coborrower_q19_1_5 | String | text | NO |  |  | &nbsp;&nbsp;20.1.5.  มีการเสียภาษี / cus_survey_coborrower_q19_1_5 | radio |  | opt: cus_survey_coborrower_q19_1_5 |
| cus_survey_coborrower_q19_1_6 | String | text | NO |  |  | &nbsp;&nbsp;20.1.6. ได้เงินเกษียณอายุหรือไม่ / cus_survey_coborrower_q19_1_6 | radio |  | opt: cus_survey_coborrower_q19_1_6 |
| cus_survey_coborrower_q19_2_1 | String | text | NO |  |  | <b>  20.2. เจ้าของกิจการ หรือ อาชีพอิสระ</b><br>&nbsp;&nbsp;20.2.1. มีใบจดทะเบียนการค้า หรือจดทะเบียนธุรกิจในชื่อตนเองหรือไม่ / cus_survey_coborrower_q19_2_1 | radio |  | opt: cus_survey_coborrower_q19_2_1 |
| cus_survey_coborrower_q19_2_2 | String | text | NO |  |  | &nbsp;&nbsp;20.2.2. มีงบกำไรขาดทุน หรือบัญชีรายรับรายจ่ายหรือไม่ อย่างน้อย 2 ปี / cus_survey_coborrower_q19_2_2 | radio |  | opt: cus_survey_coborrower_q19_2_2 |
| cus_survey_coborrower_q19_2_3 | String | text | NO |  |  | &nbsp;&nbsp;20.2.3. มีบัญชีธนาคารในชื่อบริษัท/ร้านค้าหรือไม่ อย่างน้อย 12 เดือน / cus_survey_coborrower_q19_2_3 | radio |  | opt: cus_survey_coborrower_q19_2_3 |
| cus_survey_coborrower_q19_2_3_1 | String | text | NO |  |  |    มีบัญชีธนาคารในชื่อตนเองหรือไม่ อย่างน้อย 12 เดือน / cus_survey_coborrower_q19_2_3_1 | radio |  | opt: cus_survey_coborrower_q19_2_3_1 |
| cus_survey_coborrower_q19_2_4 | String | text | NO |  |  | &nbsp;&nbsp;20.2.4. รายได้จากกิจการนำฝากหรือโอนเข้าบัญชีธนาคารหรือไม่ / cus_survey_coborrower_q19_2_4 | radio |  | opt: cus_survey_coborrower_q19_2_4 |
| cus_survey_coborrower_q19_2_5 | String | text | NO |  |  | &nbsp;&nbsp;20.2.5. มีการเสียภาษีนามกิจการ/ร้านค้าหรือไม่ / cus_survey_coborrower_q19_2_5 | radio |  | opt: cus_survey_coborrower_q19_2_5 |
| cus_survey_coborrower_q19_2_5_1 | String | text | NO |  |  |   มีการเสียภาษีนามส่วนตัว / cus_survey_coborrower_q19_2_5_1 | radio |  | opt: cus_survey_coborrower_q19_2_5_1 |
| cus_survey_coborrower_q19_2_6 | String | text | NO |  |  | &nbsp;&nbsp;20.2.6. ได้เงินเกษียณอายุหรือไม่ / cus_survey_coborrower_q19_2_6 | radio |  | opt: cus_survey_coborrower_q19_2_6 |
| cus_survey_coborrower_q19_2_7 | String | text | NO |  |  | &nbsp;&nbsp;20.2.7. กิจการเปิดดำเนินการมาไม่น้อยกว่า 2 ปีใช่หรือไม่ / cus_survey_coborrower_q19_2_7 | radio |  | opt: cus_survey_coborrower_q19_2_7 |
| cus_survey_coborrower_q19_2_8 | String | text | NO |  |  | &nbsp;&nbsp;20.2.8. มีรูปถ่ายร้านค้า 6-7 รูปหรือไม่ / cus_survey_coborrower_q19_2_8 | radio |  | opt: cus_survey_coborrower_q19_2_8 |
| cus_foreign_mailing_address | String | text | NO |  |  | ที่อยู่ในต่างประเทศที่ใช้จัดส่งเอกสาร / cus_foreign_mailing_address | textarea |  |  |
| cus_contact_person_in_thai | String | text | NO |  |  | บุคคลที่สามารถติดต่อได้ในไทย / cus_contact_person_in_thai | text |  |  |
| cus_contact_person_in_thai_relate | String | text | NO |  |  | ความสัมพันธ์ของลูกค้า / cus_contact_person_in_thai_relate | text |  |  |
| cus_contact_person_in_thai_tel | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน / cus_contact_person_in_thai_tel | text |  |  |
| cus_contact_person_in_thai_mobile | String | text | NO |  |  | เบอร์โทรศัพท์มือถือ / cus_contact_person_in_thai_mobile | text |  |  |
| cus_foriegn_present_residence | String | text | NO |  |  | ที่อยู่พำนักในต่างประเทศ (บ้าน) / cus_foriegn_present_residence | textarea |  |  |
| cus_contact_person_foreign | String | text | NO |  |  | บุคคลที่สามารถติดต่อได้ในต่างประเทศ / cus_contact_person_foreign | text |  |  |
| cus_contact_person_foreign_relate | String | text | NO |  |  | ความสัมพันธ์ของลูกค้า / cus_contact_person_foreign_relate | text |  |  |
| cus_contact_person_foreign_tel | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน / cus_contact_person_foreign_tel | text |  |  |
| cus_contact_person_foreign_mobile | String | text | NO |  |  | เบอร์โทรศัพท์มือถือ / cus_contact_person_foreign_mobile | text |  |  |
| cus_coborrower_contact_person_in_thai | String | text | NO |  |  | ผู้กู้ร่วม/ผู้อ้างอิงในไทย / cus_coborrower_contact_person_in_thai | text |  |  |
| cus_coborrower_contact_person_in_thai_relate | String | text | NO |  |  | ความสัมพันธ์ของลูกค้า / cus_coborrower_contact_person_in_thai_relate | text |  |  |
| cus_coborrower_contact_person_in_thai_tel | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน / cus_coborrower_contact_person_in_thai_tel | text |  |  |
| cus_coborrower_contact_person_in_thai_mobile | String | text | NO |  |  | เบอร์โทรศัพท์มือถือ / cus_coborrower_contact_person_in_thai_mobile | text |  |  |
| cus_loan_amount_inform | Integer | decimal(10,0) | NO | 0 |  | ผลวงเงินวิเคราะห์ที่แจ้งลูกค้า (บาท) / cus_loan_amount_inform | textNumber |  |  |
| cus_loan_result_from | String | text | NO |  |  | ผลวงเงินเบื้องต้นจาก / cus_loan_result_from | text |  |  |
| cus_loan_year_inform | String | text | NO |  |  | จำนวนปีกู้สูงสดที่แจ้งลูกค้า / cus_loan_year_inform | text |  |  |
| cus_loan_inform_date | Date | date | YES |  |  | วันที่แจ้งผลลูกค้า / cus_loan_inform_date | textDate |  |  |
| cus_loan_infom_by | String | text | NO |  |  | ผู้แจ้งผล / cus_loan_infom_by | textarea |  |  |
| cus_loan_need | String | text | NO |  |  | ความต้องการในการดำเนินเรื่องกู้จริง / cus_loan_need | textarea |  |  |
| cus_loan_have_relate_for_coborrower | String | text | NO |  |  | มีญาติในไทยที่สามารถเป็นผู้กู้ร่วม/ผู้กู้อ้างอิง หรือไม่ / cus_loan_have_relate_for_coborrower | textarea |  |  |
| cus_property_interest_visit | String | text | NO |  |  | เคยไปดูโครงการที่ไหนมาบ้างแล้วหรือยัง / cus_property_interest_visit | radio |  | opt: cus_property_interest_visit |
| cus_property_interest_have | String | text | NO |  |  | มีโครงการที่สนใจหรือชอบแล้วหรือไม่ / cus_property_interest_have | radio |  | opt: cus_property_interest_have |
| cus_property_interest_project | String | text | NO |  |  | ชื่อโครงการทรัพย์ที่สนใจ (หากมี) / cus_property_interest_project | text |  |  |
| cus_property_interest_district | String | text | NO |  |  | เขต/อำเภอ ทรัพย์ที่สนใจ / cus_property_interest_district | text |  |  |
| cus_property_interest_province | String | text | NO |  |  | จังหวัด ทรัพย์ที่สนใจ / cus_property_interest_province | text |  |  |
| cus_property_interest_project_reason | String | text | NO |  |  | สาเหตุที่ต้องการโครงการนี้ / cus_property_interest_project_reason | textarea |  |  |
| cus_property_interest_project_pros | String | text | NO |  |  | จุดเด่นที่สนใจโครงการนี้ / cus_property_interest_project_pros | textarea |  |  |
| cus_property_interest_project_contact | String | text | NO |  |  | ผู้ติดต่อของโครงการ (กรณีคุยแล้ว) / cus_property_interest_project_contact | text |  |  |
| cus_property_interest_type | String | text | NO |  |  | ประเภททรัพย์ / cus_property_interest_type | text |  |  |
| cus_property_interest_price | String | text | NO |  |  | ราคาโดยประมาณ / cus_property_interest_price | text |  |  |
| cus_property_interest_data | String | text | NO |  |  | ลักษณะทรัพย์ / cus_property_interest_data | select |  | opt: cus_property_interest_data |
| cus_property_interest_status | String | text | NO |  |  | สถานะของทรัพย์ที่ต้องการ / cus_property_interest_status | textarea |  |  |
| cus_property_interest_finish_year | String | text | NO |  |  | ทรัพย์ที่สนใจสร้างเสร็จภายใน (ปี) / cus_property_interest_finish_year | text |  |  |
| cus_property_interest_finish_month | String | text | NO |  |  | ทรัพย์ที่สนใจสร้างเสร็จภายใน (เดือน) / cus_property_interest_finish_month | select |  | opt: cus_property_interest_finish_month |
| cus_property_interest_description | String | text | NO |  |  | อธิบายข้อมูลทรัพย์ที่สนใจ / cus_property_interest_description | textareamid |  |  |
| cus_property_interest_remark | String | text | NO |  |  | ความต้องการอื่นๆ / cus_property_interest_remark | textareamid |  |  |
| cus_property_interest_bedroom | String | text | NO |  |  | จำนวนห้องนอน / cus_property_interest_bedroom | text |  |  |
| cus_property_interest_toilet | String | text | NO |  |  | จำนวนห้องน้ำ / cus_property_interest_toilet | text |  |  |
| cus_property_interest_land | String | text | NO |  |  | ขนาดที่ดิน (ตร.วา) / cus_property_interest_land | text |  |  |
| cus_property_interest_area | String | text | NO |  |  | ขนาดพื้นที่ใช้สอย (ตร.เมตร) / cus_property_interest_area | text |  |  |
| cus_property_interest_objective | String | text | NO |  |  | วัตถุประสงค์การพักอาศัย / cus_property_interest_objective | textarea |  |  |
| cus_property_interest_require | String | text | NO |  |  | หมายเหตุประกอบการหาทรัพย์ / cus_property_interest_require | textareamid |  |  |
| cus_property_interest_near_place | String | text | NO |  |  | <b>ด้าน Location</b><br>1. สถานที่ใกล้เคียงที่ต้องการ / cus_property_interest_near_place | text |  |  |
| cus_property_interest_near_place_objective | String | text | NO |  |  | 1. วัตถุประสงค์ / cus_property_interest_near_place_objective | textarea |  |  |
| cus_property_interest_near_place2 | String | text | NO |  |  | 2. สถานที่ใกล้เคียงที่ต้องการ / cus_property_interest_near_place2 | text |  |  |
| cus_property_interest_near_place_objective2 | String | text | NO |  |  | 2. วัตถุประสงค์ / cus_property_interest_near_place_objective2 | textarea |  |  |
| cus_property_interest_near_place3 | String | text | NO |  |  | 3. สถานที่ใกล้เคียงที่ต้องการ / cus_property_interest_near_place3 | text |  |  |
| cus_property_interest_near_place_objective3 | String | text | NO |  |  | 3. วัตถุประสงค์ / cus_property_interest_near_place_objective3 | textarea |  |  |
| cus_property_interest_number_of_resident | String | text | NO |  |  | <b>ด้านข้อมูลเกี่ยวกับลูกค้า</b><br>1. จำนวนผู้พักอาศัย / cus_property_interest_number_of_resident | text |  |  |
| cus_property_interest_decision | String | text | NO |  |  | 2. ผู้มีอำนาจตัดสินใจ / cus_property_interest_decision | text |  |  |
| cus_property_interest_codecision | String | text | NO |  |  | 3. ผู้มีส่วนร่วมในการตัดสินใจ / cus_property_interest_codecision | text |  |  |
| cus_province_residence | String | text | NO |  |  | 4. ลูกค้าเป็นคนจังหวัด / cus_province_residence | text |  |  |
| cus_province_birthplace | String | text | NO |  |  | 5. สถานที่เกิดอยู่จังหวัดใน / cus_province_birthplace | text |  |  |
| cus_province_vocation | String | text | NO |  |  | 6. เวลามาเมืองไทยพักอาศัยอยู่ที่ / cus_province_vocation | text |  |  |
| cus_property_contact_tel | String | text | NO |  |  | 7. เบอร์โทรบุคคลอ้างอิง / cus_property_contact_tel | text |  |  |
| cus_property_interest_contact_relate | String | text | NO |  |  | 8. ความสัมพันธ์ / cus_property_interest_contact_relate | text |  |  |
| cus_property_interest_factor_choose | String | text | NO |  |  | 9. ปัจจัยในการตัดสินใจเลือกทรัพย์ / cus_property_interest_factor_choose | textarea |  |  |
| cus_loan_require_amount_after_analyst | Integer | decimal(10,0) | NO | 0 |  | 10. วงเงินที่ต้องการขอกู้หลังทราบผลวิเคราะห์เบื้องต้น / cus_loan_require_amount_after_analyst | textNumber |  |  |
| cus_property_interest_max_down_amount | Integer | decimal(10,0) | NO | 0 |  | ความสามารถจ่าย Down สูงสุด (บาท) / cus_property_interest_max_down_amount | textNumber |  |  |
| cus_property_interest_reserve_amount | Integer | decimal(10,0) | NO | 0 |  | เงินสำรองที่เตรียมไว้ในการซื้อทรัพย์ (บาท) / cus_property_interest_reserve_amount | textNumber |  |  |
| cus_property_summary_result | String | text | NO |  |  | ผลสรุปการจัดหาทรัพย์ / cus_property_summary_result | radio |  | opt: cus_property_summary_result |
| cus_property_summary_date | Date | date | NO |  |  | วันที่ปิดการเสนอทรัพย์ / cus_property_summary_date | textDate |  |  |
| cus_property_summary_remark | String | text | NO |  |  | รายละเอียดผลสรุป / cus_property_summary_remark | textareamid |  |  |
| doc_contact_success_call | String | text | NO |  |  | Success Call / doc_contact_success_call | select |  | opt: doc_contact_success_call |
| doc_contact_type | String | text | NO |  |  | ประเภทการติดต่อ / doc_contact_type | select |  | opt: doc_contact_type |
| doc_contact_type_call | String | text | NO |  |  | Type Call / doc_contact_type_call | textarea |  |  |
| doc_contact_stepcontact | String | text | NO |  |  | ขั้นตอน / doc_contact_stepcontact | textarea |  |  |
| doc_contact_stepprocess | String | text | NO |  |  | กลุ่มขั้นตอน / doc_contact_stepprocess | textarea |  |  |
| doc_contact_interest_status | String | text | NO |  |  | สถานะความสนใจ / doc_contact_interest_status | select |  | opt: doc_contact_interest_status |
| doc_contact_detail | String | text | NO |  |  | รายละเอียดการติดต่อ / doc_contact_detail | textareamid |  |  |
| doc_contact_nextstep | String | text | NO |  |  | Next Step / doc_contact_nextstep | textareamid |  |  |
| doc_contact_last_status | String | text | NO |  |  | สถานะลูกค้าล่าสุด  / doc_contact_last_status | textareamid |  |  |
| doc_contact_cancel_to_contact | String | text | NO |  |  | ยกเลิกการติดต่อลูกค้า / doc_contact_cancel_to_contact | radio |  | opt: doc_contact_cancel_to_contact |
| doc_contact_preparation_date | Date | date | NO |  |  | Preparation Date / doc_contact_preparation_date | textDate |  |  |
| doc_contact_preparation_time | Time | time | NO |  |  | Preparation Time / doc_contact_preparation_time | textTimeHMS |  |  |
| doc_contact_research_date | Date | date | NO |  |  | วันที่เริ่มวิจัย / doc_contact_research_date | textDate |  |  |
| doc_contact_pay_fee_date | Date | date | NO |  |  | วันที่เก็บ App Fee / doc_contact_pay_fee_date | textDate |  |  |
| doc_contact_last_contact_date | Date | date | NO |  |  | ติดต่อวันที่ล่าสุด / doc_contact_last_contact_date | textDate |  |  |
| doc_contact_first_contact_date | Date | date | NO |  |  | วันที่ติดต่อครั้งแรก / doc_contact_first_contact_date | textDate |  |  |
| doc_contact_actual_call_date | Date | date | NO |  |  | Actual Date Call / doc_contact_actual_call_date | textDate |  |  |
| doc_contact_actual_call_time | Time | time | NO |  |  | Actual Time Call / doc_contact_actual_call_time | textTimeHMS |  |  |
| cus_doc_attach_file1 | String | text | NO |  |  | 1.1 เอกสารแนบ / cus_doc_attach_file1 | upload |  |  |
| downloadcus_doc_attach_file1 | String | text | NO |  |  | download1.1 เอกสารแนบ / downloadcus_doc_attach_file1 | downloadfromupload |  | opt: downloadcus_doc_attach_file1 |
| cus_doc_attach_type1 | String | text | NO |  |  | 1.2 ชื่อแบบฟอร์ม / cus_doc_attach_type1 | select |  | opt: cus_doc_attach_type1 |
| cus_doc_attach_description1 | String | text | NO |  |  | 1.3 คำอธิบาย / cus_doc_attach_description1 | textarea |  |  |
| cus_doc_attach_file2 | String | text | NO |  |  | 2.1 เอกสารแนบ / cus_doc_attach_file2 | upload |  |  |
| downloadcus_doc_attach_file2 | String | text | NO |  |  | download2.1 เอกสารแนบ / downloadcus_doc_attach_file2 | downloadfromupload |  | opt: downloadcus_doc_attach_file2 |
| cus_doc_attach_type2 | String | text | NO |  |  | 2.2 ชื่อแบบฟอร์ม / cus_doc_attach_type2 | select |  | opt: cus_doc_attach_type2 |
| cus_doc_attach_description2 | String | text | NO |  |  | 2.3 คำอธิบาย / cus_doc_attach_description2 | textarea |  |  |
| cus_doc_attach_file3 | String | text | NO |  |  | 3.1 เอกสารแนบ / cus_doc_attach_file3 | upload |  |  |
| downloadcus_doc_attach_file3 | String | text | NO |  |  | download3.1 เอกสารแนบ / downloadcus_doc_attach_file3 | downloadfromupload |  | opt: downloadcus_doc_attach_file3 |
| cus_doc_attach_type3 | String | text | NO |  |  | 3.2 ชื่อแบบฟอร์ม / cus_doc_attach_type3 | select |  | opt: cus_doc_attach_type3 |
| cus_doc_attach_description3 | String | text | NO |  |  | 3.3 คำอธิบาย / cus_doc_attach_description3 | textarea |  |  |
| cus_doc_attach_file4 | String | text | NO |  |  | 4.1 เอกสารแนบ / cus_doc_attach_file4 | upload |  |  |
| downloadcus_doc_attach_file4 | String | text | NO |  |  | download4.1 เอกสารแนบ / downloadcus_doc_attach_file4 | downloadfromupload |  | opt: downloadcus_doc_attach_file4 |
| cus_doc_attach_type4 | String | text | NO |  |  | 4.2 ชื่อแบบฟอร์ม / cus_doc_attach_type4 | select |  | opt: cus_doc_attach_type4 |
| cus_doc_attach_description4 | String | text | NO |  |  | 4.3 คำอธิบาย / cus_doc_attach_description4 | textarea |  |  |
| cus_crm_crm_code | String | text | NO |  |  | รหัสลูกค้า CRM / cus_crm_crm_code | text |  |  |
| cus_crm_coupon_code | String | text | NO |  |  | Coupon Code / cus_crm_coupon_code | text |  |  |
| cus_crm_borrower_name | String | text | NO |  |  | ชื่อนามสกุลผู้กู้หลัก / cus_crm_borrower_name | text |  |  |
| cus_crm_borrower_idcard_passport_no | String | text | NO |  |  | เลขที่บัตรประชาชน/Passport No / cus_crm_borrower_idcard_passport_no | text |  |  |
| cus_crm_borrower_thai_permanent_address | String | text | NO |  |  | ที่อยู่ตามทะเบียนบ้านในไทย (ผู้กู้คนไทย) / cus_crm_borrower_thai_permanent_address | textarea |  |  |
| cus_crm_payment_type | String | text | NO |  |  | ประเภทการชำระ / cus_crm_payment_type | select |  | opt: cus_crm_payment_type |
| cus_crm_payment_bank | String | text | NO |  |  | ธนาคารที่รับชำระ / cus_crm_payment_bank | textarea |  |  |
| cus_crm_coborrower_name | String | text | NO |  |  | ชื่อนามสกุลผู้กู้ร่วม (ถ้ามี) / cus_crm_coborrower_name | textarea |  |  |
| cus_crm_coborrower_country | String | text | NO |  |  | ประเทศ / cus_crm_coborrower_country | textarea |  |  |
| cus_crm_coborrower_idcard_passport_no | String | text | NO |  |  | เลขที่บัตรประชาชน/Passport No / cus_crm_coborrower_idcard_passport_no | textarea |  |  |
| cus_crm_coborrower_thai_permanent_address | String | text | NO |  |  | ที่อยู่ตามทะเบียนบ้านในไทย (ผู้กู้ร่วมคนไทย) / cus_crm_coborrower_thai_permanent_address | textarea |  |  |
| cus_crm_coborrower_relate | String | text | NO |  |  | ความสัมพันธ์กับผู้กู้หลัก / cus_crm_coborrower_relate | textarea |  |  |
| cus_crm_coborrower_tel | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน / cus_crm_coborrower_tel | textarea |  |  |
| cus_crm_coborrower_mobile | String | text | NO |  |  | เบอร์มือถือ / cus_crm_coborrower_mobile | textarea |  |  |
| cus_crm_other_tel1 | String | text | NO |  |  | เบอร์ติดต่ออื่น ๆ 1 / cus_crm_other_tel1 | text |  |  |
| cus_crm_other_tel1_remark | String | text | NO |  |  | หมายเหตุ 1 / cus_crm_other_tel1_remark | textarea |  |  |
| cus_crm_other_tel2 | String | text | NO |  |  | เบอร์ติดต่ออื่น ๆ 2 / cus_crm_other_tel2 | text |  |  |
| cus_crm_other_tel2_remark | String | text | NO |  |  | หมายเหตุ 2 / cus_crm_other_tel2_remark | textarea |  |  |
| cus_crm_other_tel3 | String | text | NO |  |  | เบอร์ติดต่ออื่น ๆ 3 / cus_crm_other_tel3 | text |  |  |
| cus_crm_other_tel3_remark | String | text | NO |  |  | หมายเหตุ 3 / cus_crm_other_tel3_remark | textarea |  |  |
| cus_crm_other_email | String | text | NO |  |  | Email อื่น ๆ / cus_crm_other_email | textarea |  |  |
| cus_crm_occupation | String | text | NO |  |  | อาชีพ / cus_crm_occupation | text |  |  |
| cus_crm_position | String | text | NO |  |  | ตำแหน่ง / cus_crm_position | text |  |  |
| cus_crm_workplace_name | String | text | NO |  |  | ชื่อบริษัท/กิจการ / cus_crm_workplace_name | text |  |  |
| cus_crm_bigcompany | String | text | NO |  |  | เป็นบริษัทใหญ่ / cus_crm_bigcompany | select |  | opt: cus_crm_bigcompany |
| cus_crm_workplace_address | String | text | NO |  |  | ที่อยู่ที่ทำงานในต่างประเทศ / cus_crm_workplace_address | textarea |  |  |
| cus_crm_workplace_tel | String | text | NO |  |  | เบอร์โทรที่ทำงาน / cus_crm_workplace_tel | text |  |  |
| cus_crm_reference_workplace_person | String | text | NO |  |  | <b>Reference Person ในต่างประเทศ</b><br>หัวหน้างาน/นายจ้าง/HR ในต่างประเทศ / cus_crm_reference_workplace_person | text |  |  |
| cus_crm_reference_workplace_relate | String | text | NO |  |  | ความสัมพันธ์ลูกค้า / cus_crm_reference_workplace_relate | text |  |  |
| cus_crm_reference_workplace_tel | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน / cus_crm_reference_workplace_tel | text |  |  |
| cus_crm_reference_workplace_mobile | String | text | NO |  |  | เบอร์โทรศัพท์มือถือ / cus_crm_reference_workplace_mobile | text |  |  |
| cus_crm_reference_workplace_email | String | text | NO |  |  | Email / cus_crm_reference_workplace_email | text |  |  |
| cus_crm_reference_workplace_address | String | text | NO |  |  | ที่อยู่ / cus_crm_reference_workplace_address | textarea |  |  |
| cus_crm_reference_foriegn_person | String | text | NO |  |  | บุคคลที่สามารถติดต่อในต่างประเทศ / cus_crm_reference_foriegn_person | text |  |  |
| cus_crm_reference_foriegn_relate | String | text | NO |  |  | ความสัมพันธ์ของลูกค้า / cus_crm_reference_foriegn_relate | text |  |  |
| cus_crm_reference_foriegn_tel | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน / cus_crm_reference_foriegn_tel | text |  |  |
| cus_crm_reference_foriegn_mobile | String | text | NO |  |  | เบอร์โทรศัพท์มือถือ / cus_crm_reference_foriegn_mobile | text |  |  |
| cus_crm_reference_foriegn_email | String | text | NO |  |  | Email / cus_crm_reference_foriegn_email | text |  |  |
| cus_crm_reference_foriegn_address | String | text | NO |  |  | ที่อยู่ / cus_crm_reference_foriegn_address | textarea |  |  |
| cus_crm_reference_family_person | String | text | NO |  |  | <b>Reference Person ในไทย</b><br>บุคคลในครอบครัวในไทย / cus_crm_reference_family_person | text |  |  |
| cus_crm_reference_family_relate | String | text | NO |  |  | ความสัมพันธ์ของลูกค้า / cus_crm_reference_family_relate | text |  |  |
| cus_crm_reference_family_tel | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน / cus_crm_reference_family_tel | text |  |  |
| cus_crm_reference_family_mobile | String | text | NO |  |  | เบอร์โทรศัพท์มือถือ / cus_crm_reference_family_mobile | text |  |  |
| cus_crm_reference_family_email | String | text | NO |  |  | Email / cus_crm_reference_family_email | text |  |  |
| cus_crm_reference_family_address | String | text | NO |  |  | ที่อยู่ / cus_crm_reference_family_address | textarea |  |  |
| cus_crm_reference_thai_person | String | text | NO |  |  | บุคคลที่สามารถติดต่อได้ในไทย / cus_crm_reference_thai_person | text |  |  |
| cus_crm_reference_thai_relate | String | text | NO |  |  | ความสัมพันธ์ของลูกค้า / cus_crm_reference_thai_relate | text |  |  |
| cus_crm_reference_thai_tel | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน / cus_crm_reference_thai_tel | text |  |  |
| cus_crm_reference_thai_mobile | String | text | NO |  |  | เบอร์โทรศัพท์มือถือ / cus_crm_reference_thai_mobile | text |  |  |
| cus_crm_reference_thai_email | String | text | NO |  |  | Email / cus_crm_reference_thai_email | text |  |  |
| cus_crm_reference_thai_address | String | text | NO |  |  | ที่อยู่ / cus_crm_reference_thai_address | textarea |  |  |
| cus_crm_collateral_address | String | text | NO |  |  | <b>ข้อมูลหลักทรัพย์ค้ำประกัน และผู้อยู่อาศัย</b><br>ที่ตั้งหลักทรัพย์ / cus_crm_collateral_address | textarea |  |  |
| cus_crm_collateral_type | String | text | NO |  |  | ประเภทหลักทรัพย์ / cus_crm_collateral_type | text |  |  |
| cus_crm_collateral_title_deeds | String | text | NO |  |  | โฉนดที่ดิน/นส3ก เลขที่ / cus_crm_collateral_title_deeds | text |  |  |
| cus_crm_collateral_map_sheet_number | String | text | NO |  |  | ระวางทีดินเลขที่ / cus_crm_collateral_map_sheet_number | text |  |  |
| cus_crm_collateral_remark | String | text | NO |  |  | หมายเหตุ / cus_crm_collateral_remark | textarea |  |  |
| cus_crm_collateral_have_resident | String | text | NO |  |  | มีผู้พักอาศัย / cus_crm_collateral_have_resident | text |  |  |
| cus_crm_collateral_number_of_resident | String | text | NO |  |  | จำนวนผู้พักอาศัย / cus_crm_collateral_number_of_resident | text |  |  |
| cus_crm_collateral_resident1_name | String | text | NO |  |  | ชื่อผู้พักอาศัย 1 / cus_crm_collateral_resident1_name | text |  |  |
| cus_crm_collateral_resident1_relate | String | text | NO |  |  | ความสัมพันธ์กับลูกค้า / cus_crm_collateral_resident1_relate | text |  |  |
| cus_crm_collateral_resident1_tel | String | text | NO |  |  | เบอร์บ้าน / cus_crm_collateral_resident1_tel | text |  |  |
| cus_crm_collateral_resident1_mobile | String | text | NO |  |  | เบอร์มือถือ / cus_crm_collateral_resident1_mobile | text |  |  |
| cus_crm_collateral_resident2_name | String | text | NO |  |  | ชื่อผู้พักอาศัย 2 / cus_crm_collateral_resident2_name | text |  |  |
| cus_crm_collateral_resident2_relate | String | text | NO |  |  | ความสัมพันธ์กับลูกค้า / cus_crm_collateral_resident2_relate | text |  |  |
| cus_crm_collateral_resident2_tel | String | text | NO |  |  | เบอร์บ้าน / cus_crm_collateral_resident2_tel | text |  |  |
| cus_crm_collateral_resident2_mobile | String | text | NO |  |  | เบอร์มือถือ / cus_crm_collateral_resident2_mobile | text |  |  |
| prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| prospectCode | String | varchar(50) | NO |  |  | ลูกค้าเป้าหมาย / prospect | text |  |  |
| prospectName | String | text | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `ROLE_OWNER` text, `CUS_CREATEBY` text, `LE_SERVICE_CONTRACT_DATE` date, `LE_OWNERSHIP_TRANSFER_DATE` timestamp, `CRM_SENDING_FIRST_INSTALLMENT_BANK_DATE` date, `CRM_TYPEPAYMENT_SERVICE` text, `CRM_CUSTOMERS_PAY_THROUGH_COMPANY_NO` date, `CRM_CUSTOMER_CLOSES_ACCOUNT_BANK_DATE` date, `CRM_CUSTOMER_NOTIFIESCANCELLATION_SERVICE_DATE` date, `CRM_INSTALLMENT_CUSTOMERPAYING_HIMSELF_DATE` date, `CS_THAI_TEMPLE_FESTIVAL` varchar(80), `CS_CHANNEL_ACQUISITION` varchar(80), `CS_POPULAR_GATHERING_PLACE` varchar(80), `CS_USE_PANTIP` varchar(250), `CS_POPULAR_THAI_RESTAURAN` varchar(80), `BUSINESSENTITYID` decimal(10,0), `BUSINESSENTITYNAME` varchar(250), `BUSINESSENTITYCODE` varchar(250)

index: UNIQUE PRIMARY(id
) · UNIQUE sunprospectinfosunprospectinfo_UIL(CODE
)

### AttachItem — `sunprospectinfosunprospectinfoattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| role_owner | String | varchar(80) | NO |  |  | Role Owner / role_owner | labelText |  |  |
| cus_createby | String | text | NO |  |  | ผู้สร้างทะเบียนลูกค้า / cus_createby | textarea |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `SUNPROSPECTINFOID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(SUNPROSPECTINFOID
,DETAILORDERNO
) · UNIQUE SUNPROSPECTINFO_UIL(SUNPROSPECTINFOID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*RecalMaster*/function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Sunprospectinfo
  standard
    states
    task-list
  business-document name=Sunprospectinfo type=Sunprospectinfo version=1
    states
    validation enable=true end-date=unbound start-date=27/12/2022 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
        tasks
      action name=newfrom
        tasks
      action name=update
        tasks
      action name=confirm
        tasks
      action name=changestate
        tasks
      action name=approve
        tasks
      action name=approvetime
        tasks
      action name=lock
        tasks
      action name=unlock
        tasks
      action name=createByModelList
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
```

