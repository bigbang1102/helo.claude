# Formsun — ใบคำขอสินเชื่อ / ใบคำขอสินเชื่อ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | FormsunFacade |
| โมดูล | CRM |
| ตารางหลัก | `formsunformsun` (UAT ~1 แถว) |
| รุ่นย่อย (businessdocumentextend) | Formsun,LAF |
| ใช้ใน BP | GEN_SUN_002_Loanform |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `formsunformsun` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | 0000-00-00 00:00:00 |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(30) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(30) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(50) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(30) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(50) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(30) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| receive_date | Date | date | NO |  |  | วันที่รับเอกสาร / receive_date | textDate |  |  |
| description | String | text | NO |  |  | รายละเอียด / description | textarea |  |  |
| cs_loantype | String | varchar(20) | NO |  |  | ประเภทการกู้ ณ ยื่นกู้ / cs_loantype | select |  | opt: cs_loantype |
| cs_project_name | String | text | NO |  |  | ชื่อโครงการ/หมู่บ้าน / cs_project_name | text |  |  |
| cs_price | String | text | NO |  |  | ราคาซื้อขาย / cs_price | text |  |  |
| cs_deposit | String | text | NO |  |  | เงินมัดจำ / cs_deposit | text |  |  |
| cs_loan_amount | String | text | NO |  |  | จำนวนเงินที่ขอกู้เพื่อที่อยู่อาศัย / cs_loan_amount | text |  |  |
| cs_loan_period | String | text | NO |  |  | ระยะเวลาที่ขอผ่อนชำระ / cs_loan_period | text |  |  |
| cs_interest_rate | String | text | NO |  |  | ประเภทอัตราดอกเบี้ย / cs_interest_rate | text |  |  |
| cs_mrta_amount | String | text | NO |  |  | จำนวนเงินที่ขอกู้ชำระค่าเบี้ยประกันชีวิตคุ้มครองสินเชื่อ (MRTA) / cs_mrta_amount | text |  |  |
| cs_pay_period | String | text | NO |  |  | ระยะเวลาที่ขอผ่อนชำระ / cs_pay_period | text |  |  |
| cs_interest_rate_type | String | text | NO |  |  | ประเภทอัตราดอกเบี้ย / cs_interest_rate_type | text |  |  |
| cs_annuity | String | varchar(20) | NO |  |  | ชำระเงินงวด / cs_annuity | select |  | opt: cs_annuity |
| cs_warranty_detail | String | varchar(20) | NO |  |  | รายละเอียดหลักประกัน / cs_warranty_detail | select |  | opt: cs_warranty_detail |
| cs_deed_no | String | text | NO |  |  | <b>สำหรับที่ดินและสิ่งปลูกสร้าง</b><br>โฉนดเลขที่/น.ส.3ก.ที่ / cs_deed_no | text |  |  |
| cs_building_subdistrict | String | text | NO |  |  | แขวง/ตำบล / cs_building_subdistrict | text |  |  |
| cs_building_district | String | text | NO |  |  | เขต/อำเภอ / cs_building_district | text |  |  |
| cs_building_province | String | text | NO |  |  | จังหวัด / cs_building_province | text |  |  |
| cs_building_area | String | text | NO |  |  | เนื้อที่ (ตร.ว.) / cs_building_area | text |  |  |
| cs_building_no | String | text | NO |  |  | อาคารเลขที่ / cs_building_no | text |  |  |
| cs_building_type | String | varchar(20) | NO |  |  | อาคารแบบ / cs_building_type | select |  | opt: cs_building_type |
| cs_apartment_no | String | text | NO |  |  | <b>สำหรับห้องชุด</b><br>ห้องชุดเลขที่ / cs_apartment_no | text |  |  |
| cs_apartment_floor | String | text | NO |  |  | ชั้นที่ / cs_apartment_floor | text |  |  |
| cs_apartment_area | String | text | NO |  |  | เนื้อที่ (ตร.ม.) / cs_apartment_area | text |  |  |
| cs_apartment_name | String | text | NO |  |  | ชื่ออาคารชุด / cs_apartment_name | text |  |  |
| cs_apartment_type | String | text | NO |  |  | ห้องชุดแบบ / cs_apartment_type | text |  |  |
| cs_apartment_subdistrict | String | text | NO |  |  | แขวง/ตำบล / cs_apartment_subdistrict | text |  |  |
| cs_apartment_district | String | text | NO |  |  | เขต/อำเภอ / cs_apartment_district | text |  |  |
| cs_apartment_province | String | text | NO |  |  | จังหวัด / cs_apartment_province | text |  |  |
| cs_ownership_1 | String | text | NO |  |  | <b>การถือกรรมสิทธิ์ในที่ดินและอาคาร หรือห้องชุด</b><br>1 / cs_ownership_1 | text |  |  |
| cs_ownership_2 | String | text | NO |  |  | <p>2</p> / cs_ownership_2 | text |  |  |
| cs_ownership_3 | String | text | NO |  |  | <p>3</p> / cs_ownership_3 | text |  |  |
| cs_ownership_4 | String | text | NO |  |  | <p>4</p> / cs_ownership_4 | text |  |  |
| cs_borrower_name | String | text | NO |  |  | <b>รายละเอียดการขอกู้</b><br>ผู้ขอกู้ นาย/นาง/นางสาว / cs_borrower_name | text |  |  |
| cs_coborrower_name_1 | String | text | NO |  |  | ผู้ขอกู้ร่วม 1 นาย/นาง/นางสาว / cs_coborrower_name_1 | text |  |  |
| cs_borrower_relation_1 | String | text | NO |  |  | ความสัมพันธ์กับผู้ขอกู้หลัก / cs_borrower_relation_1 | text |  |  |
| cs_coborrower_name_2 | String | text | NO |  |  | ผู้ขอกู้ร่วม 2 นาย/นาง/นางสาว / cs_coborrower_name_2 | text |  |  |
| cs_borrower_relation_2 | String | text | NO |  |  | ความสัมพันธ์กับผู้ขอกู้หลัก / cs_borrower_relation_2 | text |  |  |
| cs_coborrower_name_3 | String | text | NO |  |  | ผู้ขอกู้ร่วม 3 นาย/นาง/นางสาว / cs_coborrower_name_3 | text |  |  |
| cs_borrower_relation_3 | String | text | NO |  |  | ความสัมพันธ์กับผู้ขอกู้หลัก / cs_borrower_relation_3 | text |  |  |
| cs_personal_prefix | String | varchar(20) | NO |  |  | <b>ข้อมูลส่วนบุคคล</b><br>คำนำหน้า / cs_personal_prefix | select |  | opt: cs_personal_prefix |
| cs_personal_name_th | String | text | NO |  |  | ชื่อ - นามสกุล (ภาษาไทย) / cs_personal_name_th | text |  |  |
| cs_personal_name_en | String | text | NO |  |  | ชื่อ - นามสกุล (ภาษาอังกฤษ ให้ตรงกับหนังเดินทาง เขียนด้วยตัวพิมพ์ใหญ่) / cs_personal_name_en | text |  |  |
| cs_personal_date | Date | date | NO |  |  | วัน/เดือน/ปี / cs_personal_date | textDate |  |  |
| cs_personal_age | String | text | NO |  |  | อายุ / cs_personal_age | text |  |  |
| cs_personal_gender | String | text | NO |  |  | เพศ / cs_personal_gender | text |  |  |
| cs_personal_nationality | String | text | NO |  |  | สัญชาติ / cs_personal_nationality | text |  |  |
| cs_personal_id | Boolean | char(1) | NO | N |  | บัตรประชาชน / cs_personal_id | boolean |  |  |
| cs_personal_idcard_no | String | varchar(50) | NO |  |  | เลขที่บัตร / cs_personal_idcard_no | text |  |  |
| cs_personal_idcard_by | String | text | NO |  |  | ออกโดย / cs_personal_idcard_by | text |  |  |
| cs_personal_idcard_issuedate | Date | date | NO |  |  | วันที่ออกบัตร / cs_personal_idcard_issuedate | textDate |  |  |
| cs_personal_idcard_expireddate | Date | date | NO |  |  | วันหมดอายุ / cs_personal_idcard_expireddate | textDate |  |  |
| cs_personal_education_level | String | varchar(20) | NO |  |  | ระดับการศึกษา / cs_personal_education_level | select |  | opt: cs_personal_education_level |
| cs_personal_institution | String | text | NO |  |  | สถาบันการศึกษา / cs_personal_institution | text |  |  |
| cs_personal_faculty | String | text | NO |  |  | คณะ / cs_personal_faculty | text |  |  |
| cs_personal_major | String | text | NO |  |  | สาขาวิชา / cs_personal_major | text |  |  |
| cs_married_couple | String | varchar(20) | NO |  |  | สถานภาพ / cs_married_couple | select |  | opt: cs_married_couple |
| cs_spouse_name | String | text | NO |  |  | ชื่อคู่สมรส / cs_spouse_name | text |  |  |
| cs_spouse_age | String | text | NO |  |  | อายุ / cs_spouse_age | text |  |  |
| cs_spouse_tel_no | String | text | NO |  |  | โทรศัพท์ (มือถือ) / cs_spouse_tel_no | text |  |  |
| cs_spouse_id | String | text | NO |  |  | เลขที่บัตรประชาชน / cs_spouse_id | text |  |  |
| cs_spouse_career | String | text | NO |  |  | อาชีพ / cs_spouse_career | text |  |  |
| cs_number_of_children | String | text | NO |  |  | จำนวนบุตร / cs_number_of_children | text |  |  |
| cs_children_age | String | text | NO |  |  | อายุ / cs_children_age | text |  |  |
| cs_number_of_dependent_children | String | text | NO |  |  | จำนวนบุตรในอุปการะ / cs_number_of_dependent_children | text |  |  |
| cs_borrower_address_no | String | text | NO |  |  | <b>ที่อยู่ตามทะเบียนบ้าน (ผู้ขอกู้)</b><br>เลขที่ / cs_borrower_address_no | text |  |  |
| cs_borrower_village_no | String | text | NO |  |  | หมู่ที่ / cs_borrower_village_no | text |  |  |
| cs_borrower_building | String | text | NO |  |  | อาคาร/หมู่บ้าน / cs_borrower_building | text |  |  |
| cs_borrower_alley | String | text | NO |  |  | ซอย / cs_borrower_alley | text |  |  |
| cs_borrower_road | String | text | NO |  |  | ถนน / cs_borrower_road | text |  |  |
| cs_borrower_subdistrict | String | text | NO |  |  | แขวง/ตำบล / cs_borrower_subdistrict | text |  |  |
| cs_borrower_district | String | text | NO |  |  | เขต/อำเภอ / cs_borrower_district | text |  |  |
| cs_borrower_province | String | text | NO |  |  | จังหวัด / cs_borrower_province | text |  |  |
| cs_borrower_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / cs_borrower_zipcode | text |  |  |
| cs_borrower_home_tel_no | String | text | NO |  |  | โทรศัพท์ (บ้าน) / cs_borrower_home_tel_no | text |  |  |
| cs_current_address | Boolean | char(1) | NO | N |  | <span>ที่อยู่ปัจจุบัน(กรณีไม่เหมือน โปรดระบุ)</span><br>เหมือนที่อยู่ตามทะเบียนบ้าน / cs_current_address | boolean |  |  |
| cs_current_address_no | String | text | NO |  |  | เลขที่ / cs_current_address_no | text |  |  |
| cs_current_village_no | String | text | NO |  |  | หมู่ที่ / cs_current_village_no | text |  |  |
| cs_current_building | String | text | NO |  |  | อาคาร/หมู่บ้าน / cs_current_building | text |  |  |
| cs_current_alley | String | text | NO |  |  | ซอย / cs_current_alley | text |  |  |
| cs_current_road | String | text | NO |  |  | ถนน / cs_current_road | text |  |  |
| cs_current_subdistrict | String | text | NO |  |  | แขวง/ตำบล / cs_current_subdistrict | text |  |  |
| cs_current_district | String | text | NO |  |  | เขต/อำเภอ / cs_current_district | text |  |  |
| cs_current_province | String | text | NO |  |  | จังหวัด / cs_current_province | text |  |  |
| cs_current_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / cs_current_zipcode | text |  |  |
| cs_current_home_tel_no | String | text | NO |  |  | โทรศัพท์ (บ้าน) / cs_current_home_tel_no | text |  |  |
| cs_occupation | String | varchar(20) | NO |  |  | <b>ข้อมูลการทำงาน</b><br>อาชีพ / cs_occupation | select |  | opt: cs_occupation |
| cs_business_type | String | varchar(20) | NO |  |  | รูปแบบธุรกิจ | select |  | opt: cs_business_type |
| cs_working_position | String | text | NO |  |  | ตำแหน่ง / cs_working_position | text |  |  |
| cs_working_experience | String | text | NO |  |  | อายุการทำงาน / cs_working_experience | text |  |  |
| cs_company_name | String | text | NO |  |  | ชื่อบริษัท/ที่ทำงาน / cs_company_name | text |  |  |
| cs_company_address_no | String | text | NO |  |  | เลขที่ / cs_company_address_no | text |  |  |
| cs_company_village_no | String | text | NO |  |  | หมู่ที่ / cs_company_village_no | text |  |  |
| cs_company_building_no | String | text | NO |  |  | อาคาร/หมู่บ้าน / cs_company_building_no | text |  |  |
| cs_company_alley | String | text | NO |  |  | ซอย / cs_company_alley | text |  |  |
| cs_company_road | String | text | NO |  |  | ถนน / cs_company_road | text |  |  |
| cs_company_subdistrict | String | text | NO |  |  | แขวง/ตำบล / cs_company_subdistrict | text |  |  |
| cs_company_district | String | text | NO |  |  | เขต/อำเภอ / cs_company_district | text |  |  |
| cs_company_province | String | text | NO |  |  | จังหวัด / cs_company_province | text |  |  |
| cs_company_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / cs_company_zipcode | text |  |  |
| cs_company_tel_no | String | text | NO |  |  | โทรศัพท์ (ที่ทำงาน) / cs_company_tel_no | text |  |  |
| cs_company_business_about | String | text | NO |  |  | บริษัท/สถานประกอบการ ประกอบธุรกิจเกี่ยวกับ / cs_company_business_about | text |  |  |
| cs_company_age | String | text | NO |  |  | ประกอบกิจการมานาน / cs_company_age | text |  |  |
| cs_company_emp_amount | String | text | NO |  |  | มีพนักงาน/ลูกจ้าง / cs_company_emp_amount | text |  |  |
| cs_income_from | String | varchar(20) | NO |  |  | <b>ข้อมูลทางการเงิน</b><br>รายได้ประจำจาก / cs_income_from | select |  | opt: cs_income_from |
| cs_avg_income | String | text | NO |  |  | รายได้เฉลี่ยโดยประมาณ / cs_avg_income | text |  |  |
| cs_another_income | String | text | NO |  |  | รายได้อื่นๆ / cs_another_income | text |  |  |
| cs_country_income_source | String | varchar(20) | NO |  |  | แหล่งที่มาของรายได้หลักมาจากประเทศ / cs_country_income_source | select |  | opt: cs_country_income_source |
| cs_family_avg_expense | String | text | NO |  |  | ค่าใช้จ่ายครอบครัวเฉลี่ย / cs_family_avg_expense | text |  |  |
| cs_family_avg_income | String | text | NO |  |  | รายได้ครอบครัวเฉลี่ย / cs_family_avg_income | text |  |  |
| cs_finance_pay_status | String | varchar(20) | NO |  |  | ผ่อนชำระเงินกู้กับธนาคารอาคารสงเคราะห์ / cs_finance_pay_status | select |  | opt: cs_finance_pay_status |
| cs_finance_loan_amount | String | text | NO |  |  | วงเงินกู้ / cs_finance_loan_amount | text |  |  |
| cs_account_number | String | varchar(50) | NO |  |  | เลขที่บัญชี / cs_account_number | text |  |  |
| cs_another_pay | String | text | NO |  |  | ผ่อนชำระอื่นๆ (โปรดระบุ) / cs_another_pay | text |  |  |
| cs_delivery_address | String | varchar(20) | NO |  |  | <b>สถานที่ติดต่อ</b><br>ที่อยู่ที่ติดต่อได้สะดวก/ที่อยู่ในการจัดส่งเอกสาร / cs_delivery_address | select |  | opt: cs_delivery_address |
| cs_telephone_no | String | text | NO |  |  | โทรศัพท์ (มือถือ) / cs_telephone_no | text |  |  |
| cs_email | String | text | NO |  |  | E-Mail / cs_email | text |  |  |
| cs_allow_notification | Boolean | char(1) | NO | N |  | ข้าพเจ้าประสงค์ให้ธนาคารแจ้งการนำส่งข้อมูลเครดิตทางอิเล็กทรอนิกส์ / cs_allow_notification | boolean |  |  |
| cs_true_beneficiary | String | varchar(20) | NO |  |  | ผู้รับประโยชน์ที่แท้จริง / cs_true_beneficiary | select |  | opt: cs_true_beneficiary |
| cs_fullname | String | text | NO |  |  | ชื่อ-สกุล / cs_fullname | text |  |  |
| cs_idcard | String | varchar(50) | NO |  |  | เลขประจำตัวประชาชน / cs_idcard | text |  |  |
| cs_contact_person_name_1 | String | text | NO |  |  | <b>บุคคลที่สามารถติดต่อได้</b><br>1. ชื่อ / cs_contact_person_name_1 | text |  |  |
| cs_contact_person_relation_1 | String | text | NO |  |  | ความสัมพันธ์ / cs_contact_person_relation_1 | text |  |  |
| cs_contact_person_tel_no_1 | String | text | NO |  |  | เบอร์โทร / cs_contact_person_tel_no_1 | text |  |  |
| cs_contact_person_name_2 | String | text | NO |  |  | 2. ชื่อ / cs_contact_person_name_2 | text |  |  |
| cs_contact_person_relation_2 | String | text | NO |  |  | ความสัมพันธ์ / cs_contact_person_relation_2 | text |  |  |
| cs_contact_person_tel_no_2 | String | text | NO |  |  | เบอร์โทร / cs_contact_person_tel_no_2 | text |  |  |
| cs_phone_number | String | text | NO |  |  | โทรศัพท์ / cs_phone_number | text |  |  |
| cs_nationality | String | text | NO |  |  | สัญชาติ / cs_nationality | text |  |  |
| cs_passport_no | String | text | NO |  |  | Passport Number / cs_passport_no | text |  |  |
| cs_facebook | String | text | NO |  |  | Facebook / cs_facebook | text |  |  |
| cs_line_id | String | text | NO |  |  | Line ID / cs_line_id | text |  |  |
| cs_demand | String | varchar(20) | NO |  |  | ความต้องการ / cs_demand | select |  | opt: cs_demand |
| cs_avg_property_price | String | text | NO |  |  | ราคาทรัพย์โดยประมาณ / cs_avg_property_price | text |  |  |
| cs_objective_for | String | text | NO |  |  | วัตถุประสงค์การซื้อ / cs_objective_for | text |  |  |
| cs_ref_person_name_th | String | text | NO |  |  | <b>บุคคลอ้างอิงในประเทศไทย</b><br>ชื่อ-นามสกุล (Thai) / cs_ref_person_name_th | text |  |  |
| cs_ref_person_tel_no_th | String | text | NO |  |  | เบอร์มือถือ/Mobile / cs_ref_person_tel_no_th | text |  |  |
| cs_ref_person_email_th | String | text | NO |  |  | E-Mail / cs_ref_person_email_th | text |  |  |
| cs_customer_relation_th | String | text | NO |  |  | ความสัมพันธ์กับลูกค้า / cs_customer_relation_th | text |  |  |
| cs_ref_person_name_en | String | text | NO |  |  | <b>บุคคลอ้างอิงในต่างประเทศ</b><br>ชื่อ-นามสกุล (Thai) / cs_ref_person_name_en | text |  |  |
| cs_ref_person_tel_no_en | String | text | NO |  |  | เบอร์มือถือ/Mobile / cs_ref_person_tel_no_en | text |  |  |
| cs_ref_person_email_en | String | text | NO |  |  | E-Mail / cs_ref_person_email_en | text |  |  |
| cs_customer_relation_en | String | text | NO |  |  | ความสัมพันธ์กับลูกค้า / cs_customer_relation_en | text |  |  |
| ls_loantype | String | varchar(20) | NO |  |  | ประเภทการกู้ ณ ยื่นกู้ / ls_loantype | select |  | opt: ls_loantype |
| ls_project_name | String | text | NO |  |  | ชื่อโครงการ/หมู่บ้าน / ls_project_name | text |  |  |
| ls_price | String | text | NO |  |  | ราคาซื้อขาย / ls_price | text |  |  |
| ls_deposit | String | text | NO |  |  | เงินมัดจำ / ls_deposit | text |  |  |
| ls_loan_amount | String | text | NO |  |  | จำนวนเงินที่ขอกู้เพื่อที่อยู่อาศัย / ls_loan_amount | text |  |  |
| ls_loan_period | String | text | NO |  |  | ระยะเวลาที่ขอผ่อนชำระ / ls_loan_period | text |  |  |
| ls_interest_rate | String | text | NO |  |  | ประเภทอัตราดอกเบี้ย / ls_interest_rate | text |  |  |
| ls_mrta_amount | String | text | NO |  |  | จำนวนเงินที่ขอกู้ชำระค่าเบี้ยประกันชีวิตคุ้มครองสินเชื่อ (MRTA) / ls_mrta_amount | text |  |  |
| ls_pay_period | String | text | NO |  |  | ระยะเวลาที่ขอผ่อนชำระ / ls_pay_period | text |  |  |
| ls_interest_rate_type | String | text | NO |  |  | ประเภทอัตราดอกเบี้ย / ls_interest_rate_type | text |  |  |
| ls_annuity | String | varchar(20) | NO |  |  | ชำระเงินงวด / ls_annuity | select |  | opt: ls_annuity |
| ls_type_property | String | varchar(20) | NO |  |  | ประเภททรัพย์ / ls_type_property | select |  | opt: ls_type_property |
| ls_for_building | String | varchar(20) | NO |  |  | <b>สำหรับที่ดินและสิ่งปลูกสร้าง</b> / ls_for_building | select |  | opt: ls_for_building |
| ls_deed_no | String | text | NO |  |  | โฉนดเลขที่/น.ส.3ก.ที่ / ls_deed_no | text |  |  |
| ls_building_subdistrict | String | text | NO |  |  | แขวง/ตำบล / ls_building_subdistrict | text |  |  |
| ls_building_district | String | text | NO |  |  | เขต/อำเภอ / ls_building_district | text |  |  |
| ls_building_province | String | text | NO |  |  | จังหวัด / ls_building_province | text |  |  |
| ls_building_area | String | text | NO |  |  | เนื้อที่ (ตร.ว.) / ls_building_area | text |  |  |
| ls_building_no | String | text | NO |  |  | อาคารเลขที่ / ls_building_no | text |  |  |
| ls_building_type | String | varchar(20) | NO |  |  | อาคารแบบ / ls_building_type | select |  | opt: ls_building_type |
| ls_apartment_no | String | text | NO |  |  | <b>สำหรับห้องชุด</b><br>ห้องชุดเลขที่ / ls_apartment_no | text |  |  |
| ls_apartment_floor | String | text | NO |  |  | ชั้นที่ / ls_apartment_floor | text |  |  |
| ls_apartment_area | String | text | NO |  |  | เนื้อที่ (ตร.ม.) / ls_apartment_area | text |  |  |
| ls_apartment_name | String | text | NO |  |  | ชื่ออาคารชุด / ls_apartment_name | text |  |  |
| ls_apartment_type | String | text | NO |  |  | ห้องชุดแบบ / ls_apartment_type | text |  |  |
| ls_apartment_subdistrict | String | text | NO |  |  | แขวง/ตำบล / ls_apartment_subdistrict | text |  |  |
| ls_apartment_district | String | text | NO |  |  | เขต/อำเภอ / ls_apartment_district | text |  |  |
| ls_apartment_province | String | text | NO |  |  | จังหวัด / ls_apartment_province | text |  |  |
| ls_ownership_1 | String | text | NO |  |  | <b>การถือกรรมสิทธิ์ในที่ดินและอาคาร หรือห้องชุด</b><br>1 / ls_ownership_1 | text |  |  |
| ls_ownership_2 | String | text | NO |  |  | <p>2</p> / ls_ownership_2 | text |  |  |
| ls_ownership_3 | String | text | NO |  |  | <p>3</p> / ls_ownership_3 | text |  |  |
| ls_ownership_4 | String | text | NO |  |  | <p>4</p> / ls_ownership_4 | text |  |  |
| ls_borrower_name | String | text | NO |  |  | <b>รายละเอียดการขอกู้</b><br>ผู้ขอกู้ นาย/นาง/นางสาว / ls_borrower_name | text |  |  |
| ls_coborrower_name_1 | String | text | NO |  |  | ผู้ขอกู้ร่วม 1 นาย/นาง/นางสาว / ls_coborrower_name_1 | text |  |  |
| ls_borrower_relation_1 | String | text | NO |  |  | ความสัมพันธ์กับผู้ขอกู้หลัก / ls_coborrower_name_1 | text |  |  |
| ls_coborrower_name_2 | String | text | NO |  |  | ผู้ขอกู้ร่วม 2 นาย/นาง/นางสาว / ls_coborrower_name_2 | text |  |  |
| ls_borrower_relation_2 | String | text | NO |  |  | ความสัมพันธ์กับผู้ขอกู้หลัก / ls_borrower_relation_2 | text |  |  |
| ls_coborrower_name_3 | String | text | NO |  |  | ผู้ขอกู้ร่วม 3 นาย/นาง/นางสาว / ls_coborrower_name_3 | text |  |  |
| ls_borrower_relation_3 | String | text | NO |  |  | ความสัมพันธ์กับผู้ขอกู้หลัก / ls_borrower_relation_3 | text |  |  |
| ls_personal_prefix | String | varchar(20) | NO |  |  | <b>ข้อมูลส่วนบุคคล</b><br>คำนำหน้า / ls_personal_prefix | select |  | opt: ls_personal_prefix |
| ls_personal_name_th | String | text | NO |  |  | ชื่อ (ภาษาไทย) / ls_personal_name_th | text |  |  |
| ls_personal_lastname_th | String | text | NO |  |  | นามสกุล (ภาษาไทย) / ls_personal_lastname_th | text |  |  |
| ls_personal_name_en | String | text | NO |  |  | ชื่อ - นามสกุล (ภาษาอังกฤษ ให้ตรงกับหนังเดินทาง เขียนด้วยตัวพิมพ์ใหญ่) / ls_personal_name_en | text |  |  |
| ls_personal_date | Date | date | NO |  |  | วัน/เดือน/ปี / ls_personal_date | textDate |  |  |
| ls_personal_age | String | text | NO |  |  | อายุ / ls_personal_age | text |  |  |
| ls_personal_gender | String | text | NO |  |  | เพศ / ls_personal_gender | text |  |  |
| ls_personal_nationality | String | text | NO |  |  | สัญชาติ / ls_personal_nationality | text |  |  |
| ls_personal_id | Boolean | char(1) | NO | N |  | บัตรประชาชน / ls_personal_id | boolean |  |  |
| ls_personal_idcard_no | String | varchar(50) | NO |  |  | เลขที่บัตร / ls_personal_idcard_no | text |  |  |
| ls_personal_idcard_by | String | text | NO |  |  | ออกโดย / ls_personal_idcard_by | text |  |  |
| ls_personal_idcard_issuedate | Date | date | NO |  |  | วันที่ออกบัตร / ls_personal_idcard_issuedate | textDate |  |  |
| ls_personal_idcard_expireddate | Date | date | NO |  |  | วันหมดอายุ / ls_personal_idcard_expireddate | textDate |  |  |
| ls_personal_education_level | String | varchar(20) | NO |  |  | ระดับการศึกษา / ls_personal_education_level | select |  | opt: ls_personal_education_level |
| ls_personal_institution | String | text | NO |  |  | สถาบันการศึกษา / ls_personal_institution | text |  |  |
| ls_personal_faculty | String | text | NO |  |  | คณะ / ls_personal_faculty | text |  |  |
| ls_personal_major | String | text | NO |  |  | สาขาวิชา / ls_personal_major | text |  |  |
| ls_married_couple | String | varchar(20) | NO |  |  | สถานภาพ / ls_married_couple | select |  | opt: ls_married_couple |
| ls_spouse_name | String | text | NO |  |  | ชื่อคู่สมรส / ls_spouse_name | text |  |  |
| ls_spouse_age | String | text | NO |  |  | อายุ / ls_spouse_age | text |  |  |
| ls_spouse_tel_no | String | text | NO |  |  | โทรศัพท์ (มือถือ) / ls_spouse_tel_no | text |  |  |
| ls_spouse_id | String | varchar(50) | NO |  |  | เลขที่บัตรประชาชน / ls_spouse_id | text |  |  |
| ls_spouse_career | String | text | NO |  |  | อาชีพ / ls_spouse_career | text |  |  |
| ls_number_of_children | String | text | NO |  |  | จำนวนบุตร / ls_number_of_children | text |  |  |
| ls_children_age | String | text | NO |  |  | อายุ / ls_children_age | text |  |  |
| ls_number_of_dependent_children | String | text | NO |  |  | จำนวนบุตรในอุปการะ / ls_number_of_dependent_children | text |  |  |
| ls_borrower_address_no | String | text | NO |  |  | <b>ที่อยู่ตามทะเบียนบ้าน (ผู้ขอกู้)</b><br>เลขที่ / ls_borrower_address_no | text |  |  |
| ls_borrower_village_no | String | text | NO |  |  | หมู่ที่ / ls_borrower_village_no | text |  |  |
| ls_borrower_building_no | String | text | NO |  |  | อาคาร/หมู่บ้าน / ls_borrower_building_no | text |  |  |
| ls_borrower_alley | String | text | NO |  |  | ซอย / ls_borrower_alley | text |  |  |
| ls_borrower_road | String | text | NO |  |  | ถนน / ls_borrower_road | text |  |  |
| ls_borrower_subdistrict | String | text | NO |  |  | แขวง/ตำบล / ls_borrower_subdistrict | text |  |  |
| ls_borrower_district | String | text | NO |  |  | เขต/อำเภอ / ls_borrower_district | text |  |  |
| ls_borrower_province | String | text | NO |  |  | จังหวัด / ls_borrower_province | text |  |  |
| ls_borrower_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / ls_borrower_zipcode | text |  |  |
| ls_borrower_home_tel_no | String | text | NO |  |  | โทรศัพท์ (บ้าน) / ls_borrower_home_tel_no | text |  |  |
| ls_current_address | Boolean | char(1) | NO | N |  | <span>ที่อยู่ปัจจุบัน(กรณีไม่เหมือน โปรดระบุ)</span><br>เหมือนที่อยู่ตามทะเบียนบ้าน / ls_current_address | boolean |  |  |
| ls_current_address_no | String | text | NO |  |  | เลขที่ / ls_current_address_no | text |  |  |
| ls_current_village_no | String | text | NO |  |  | หมู่ที่ / ls_current_village_no | text |  |  |
| ls_current_building_no | String | text | NO |  |  | อาคาร/หมู่บ้าน / ls_current_building_no | text |  |  |
| ls_current_alley | String | text | NO |  |  | ซอย / ls_current_alley | text |  |  |
| ls_current_road | String | text | NO |  |  | ถนน / ls_current_road | text |  |  |
| ls_current_subdistrict | String | text | NO |  |  | แขวง/ตำบล / ls_current_subdistrict | text |  |  |
| ls_current_district | String | text | NO |  |  | เขต/อำเภอ / ls_current_district | text |  |  |
| ls_current_province | String | text | NO |  |  | จังหวัด / ls_current_province | text |  |  |
| ls_current_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / ls_current_zipcode | text |  |  |
| ls_current_home_tel_no | String | text | NO |  |  | โทรศัพท์ (บ้าน) / ls_current_home_tel_no | text |  |  |
| ls_occupation | String | varchar(20) | NO |  |  | <b>ข้อมูลการทำงาน</b><br>อาชีพ / ls_occupation | select |  | opt: ls_occupation |
| ls_business_type | String | varchar(20) | NO |  |  | รูปแบบธุรกิจ / ls_business_type | select |  | opt: ls_business_type |
| ls_working_position | String | text | NO |  |  | ตำแหน่ง / ls_working_position | text |  |  |
| ls_working_experience | String | text | NO |  |  | อายุการทำงาน / ls_working_experience | text |  |  |
| ls_company_name | String | text | NO |  |  | ชื่อบริษัท/ที่ทำงาน / ls_company_name | text |  |  |
| ls_company_address_no | String | text | NO |  |  | เลขที่ / ls_company_address_no | text |  |  |
| ls_company_village_no | String | text | NO |  |  | หมู่ที่ / ls_company_village_no | text |  |  |
| ls_company_building_no | String | text | NO |  |  | อาคาร/หมู่บ้าน / ls_company_building_no | text |  |  |
| ls_company_alley | String | text | NO |  |  | ซอย / ls_company_alley | text |  |  |
| ls_company_road | String | text | NO |  |  | ถนน / ls_company_road | text |  |  |
| ls_company_subdistrict | String | text | NO |  |  | แขวง/ตำบล / ls_company_subdistrict | text |  |  |
| ls_company_district | String | text | NO |  |  | เขต/อำเภอ / ls_company_district | text |  |  |
| ls_company_province | String | text | NO |  |  | จังหวัด / ls_company_province | text |  |  |
| ls_company_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / ls_company_zipcode | text |  |  |
| ls_company_tel_no | String | text | NO |  |  | โทรศัพท์ (ที่ทำงาน) / ls_company_tel_no | text |  |  |
| ls_company_business_about | String | text | NO |  |  | บริษัท/สถานประกอบการ ประกอบธุรกิจเกี่ยวกับ / ls_company_business_about | text |  |  |
| ls_company_age | String | text | NO |  |  | ประกอบกิจการมานาน / ls_company_age | text |  |  |
| ls_company_emp_amount | String | text | NO |  |  | มีพนักงาน/ลูกจ้าง / ls_company_emp_amount | text |  |  |
| ls_income_from | String | varchar(20) | NO |  |  | <b>ข้อมูลทางการเงิน</b><br>รายได้ประจำจาก / ls_income_from | select |  | opt: ls_income_from |
| ls_avg_income | String | text | NO |  |  | รายได้เฉลี่ยโดยประมาณ / ls_avg_income | text |  |  |
| ls_another_income | String | text | NO |  |  | รายได้อื่นๆ / ls_another_income | text |  |  |
| ls_country_income_source | String | varchar(20) | NO |  |  | แหล่งที่มาของรายได้หลักมาจากประเทศ / ls_country_income_source | select |  | opt: ls_country_income_source |
| ls_family_avg_expense | Integer | decimal(10,0) | NO | 0 |  | ค่าใช้จ่ายครอบครัวเฉลี่ย / ls_family_avg_expense | textNumber |  |  |
| ls_family_avg_income | Integer | decimal(10,0) | NO | 0 |  | รายได้ครอบครัวเฉลี่ย / ls_family_avg_income | textNumber |  |  |
| ls_finance_pay_status | String | varchar(20) | NO |  |  | ผ่อนชำระเงินกู้กับธนาคารอาคารสงเคราะห์ / ls_finance_pay_status | select |  | opt: ls_finance_pay_status |
| ls_finance_loan_amount | String | text | NO |  |  | วงเงินกู้ / ls_finance_loan_amount | text |  |  |
| ls_account_number | String | varchar(50) | NO |  |  | เลขที่บัญชี / ls_account_number | text |  |  |
| ls_another_pay | String | text | NO |  |  | ผ่อนชำระอื่นๆ (โปรดระบุ) / ls_another_pay | text |  |  |
| ls_delivery_address | String | varchar(20) | NO |  |  | <b>สถานที่ติดต่อ</b><br>ที่อยู่ที่ติดต่อได้สะดวก/ที่อยู่ในการจัดส่งเอกสาร / ls_delivery_address | select |  | opt: ls_delivery_address |
| ls_telephone_no | String | text | NO |  |  | โทรศัพท์ (มือถือ) / ls_telephone_no | text |  |  |
| ls_email | String | text | NO |  |  | E-Mail / ls_email | text |  |  |
| ls_allow_notification | Boolean | char(1) | NO | N |  | ข้าพเจ้าประสงค์ให้ธนาคารแจ้งการนำส่งข้อมูลเครดิตทางอิเล็กทรอนิกส์ / ls_allow_notification | boolean |  |  |
| ls_true_beneficiary | String | varchar(20) | NO |  |  | ผู้รับประโยชน์ที่แท้จริง / ls_true_beneficiary | select |  | opt: ls_true_beneficiary |
| ls_fullname | String | text | NO |  |  | ชื่อ-สกุล / ls_fullname | text |  |  |
| ls_idcard | String | varchar(50) | NO |  |  | เลขประจำตัวประชาชน / ls_idcard | text |  |  |
| ls_contact_person_name_1 | String | text | NO |  |  | <b>บุคคลที่สามารถติดต่อได้</b><br>1. ชื่อ / ls_contact_person_name_1 | text |  |  |
| ls_contact_person_relation_1 | String | text | NO |  |  | ความสัมพันธ์ / ls_contact_person_relation_1 | text |  |  |
| ls_contact_person_tel_no_1 | String | text | NO |  |  | เบอร์โทร / ls_contact_person_tel_no_1 | text |  |  |
| ls_contact_person_name_2 | String | text | NO |  |  | 2. ชื่อ / ls_contact_person_name_2 | text |  |  |
| ls_contact_person_relation_2 | String | text | NO |  |  | ความสัมพันธ์ / ls_contact_person_relation_2 | text |  |  |
| ls_contact_person_tel_no_2 | String | text | NO |  |  | เบอร์โทร / ls_contact_person_tel_no_2 | text |  |  |
| cls_prefix | String | varchar(20) | NO |  |  | <b>ข้อมูลส่วนบุคคล</b><br>คำนำหน้า / cls_prefix | select |  | opt: cls_prefix |
| cls_fullname_th | String | text | NO |  |  | ชื่อ - นามสกุล (ภาษาไทย) / cls_fullname_th | text |  |  |
| cls_fullname_en | String | text | NO |  |  | ชื่อ - นามสกุล (ภาษาอังกฤษ ให้ตรงกับหนังเดินทาง เขียนด้วยตัวพิมพ์ใหญ่) / cls_fullname_en | text |  |  |
| cls_date | Date | date | NO |  |  | วัน/เดือน/ปี / cls_date | textDate |  |  |
| cls_age | String | text | NO |  |  | อายุ / cls_age | text |  |  |
| cls_gender | String | text | NO |  |  | เพศ / cls_gender | text |  |  |
| cls_ethnicity | String | text | NO |  |  | เชื้อชาติ / cls_ethnicity | text |  |  |
| cls_nationality | String | text | NO |  |  | สัญชาติ / cls_nationality | text |  |  |
| cls_idcard | Boolean | char(1) | NO | N |  | บัตรประชาชน / cls_idcard | boolean |  |  |
| cls_idcard_no | String | varchar(50) | NO |  |  | เลขที่บัตร / cls_idcard_no | text |  |  |
| cls_idcard_by | String | text | NO |  |  | ออกโดย / cls_idcard_by | text |  |  |
| cls_issue_date | Date | date | NO |  |  | วันที่ออกบัตร / cls_issue_date | textDate |  |  |
| cls_expired_date | Date | date | NO |  |  | วันหมดอายุ / cls_expired_date | textDate |  |  |
| cls_education_level | String | varchar(20) | NO |  |  | ระดับการศึกษา / cls_education_level | select |  | opt: cls_education_level |
| cls_personal_institution | String | text | NO |  |  | สถาบันการศึกษา / cls_personal_institution | text |  |  |
| cls_personal_faculty | String | text | NO |  |  | คณะ / cls_personal_faculty | text |  |  |
| cls_personal_major | String | text | NO |  |  | สาขาวิชา / cls_personal_major | text |  |  |
| cls_married_couple | String | varchar(20) | NO |  |  | คู่สมรส / cls_married_couple | select |  | opt: cls_married_couple |
| cls_spouse_name | String | text | NO |  |  | ชื่อคู่สมรส / cls_spouse_name | text |  |  |
| cls_spouse_age | String | text | NO |  |  | อายุ / cls_spouse_age | text |  |  |
| cls_spouse_tel | String | text | NO |  |  | โทรศัพท์ (มือถือ) / cls_spouse_tel | text |  |  |
| cls_spouse_id_number | String | varchar(50) | NO |  |  | เลขที่บัตรประชาชน / cls_spouse_id_number | text |  |  |
| cls_spouse_occupation | String | text | NO |  |  | อาชีพ / cls_spouse_occupation | text |  |  |
| cls_number_of_children | String | text | NO |  |  | จำนวนบุตร / cls_number_of_children | text |  |  |
| cls_children_age | String | text | NO |  |  | อายุ / cls_children_age | text |  |  |
| cls_number_of_dependent_children | String | text | NO |  |  | จำนวนบุตรในอุปการะ / cls_number_of_dependent_children | text |  |  |
| cls_coborrower_address_no | String | text | NO |  |  | <b>ที่อยู่ตามทะเบียนบ้าน (ผู้ขอกู้)</b><br>เลขที่ / cls_coborrower_address_no | text |  |  |
| cls_coborrower_village_no | String | text | NO |  |  | หมู่ที่ / cls_coborrower_village_no | text |  |  |
| cls_coborrower_building | String | text | NO |  |  | อาคาร/หมู่บ้าน / cls_coborrower_building | text |  |  |
| cls_coborrower_alley | String | text | NO |  |  | ซอย / cls_coborrower_alley | text |  |  |
| cls_coborrower_road | String | text | NO |  |  | ถนน / cls_coborrower_road | text |  |  |
| cls_coborrower_sub_district | String | text | NO |  |  | แขวง/ตำบล / cls_coborrower_sub_district | text |  |  |
| cls_coborrower_district | String | text | NO |  |  | เขต/อำเภอ / cls_coborrower_district | text |  |  |
| cls_coborrower_province | String | text | NO |  |  | จังหวัด / cls_coborrower_province | text |  |  |
| cls_coborrower_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / cls_coborrower_zipcode | text |  |  |
| cls_coborrower_home_tel | String | text | NO |  |  | โทรศัพท์ (บ้าน) / cls_coborrower_home_tel | text |  |  |
| cls_current_address | Boolean | char(1) | NO | N |  | <span>ที่อยู่ปัจจุบัน(กรณีไม่เหมือน โปรดระบุ)</span><br>เหมือนที่อยู่ตามทะเบียนบ้าน / cls_current_address | boolean |  |  |
| cls_current_address_no | String | text | NO |  |  | เลขที่ / cls_current_address_no | text |  |  |
| cls_current_village_no | String | text | NO |  |  | หมู่ที่ / cls_current_village_no | text |  |  |
| cls_current_building | String | text | NO |  |  | อาคาร/หมู่บ้าน / cls_current_building | text |  |  |
| cls_current_alley | String | text | NO |  |  | ซอย / cls_current_alley | text |  |  |
| cls_current_road | String | text | NO |  |  | ถนน / cls_current_road | text |  |  |
| cls_current_sub_district | String | text | NO |  |  | แขวง/ตำบล / cls_current_sub_district | text |  |  |
| cls_current_district | String | text | NO |  |  | เขต/อำเภอ / cls_current_district | text |  |  |
| cls_current_province | String | text | NO |  |  | จังหวัด / cls_current_province | text |  |  |
| cls_current_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / cls_current_zipcode | text |  |  |
| cls_current_home_tel | String | text | NO |  |  | โทรศัพท์ (บ้าน) / cls_current_home_tel | text |  |  |
| cls_occupation | String | varchar(20) | NO |  |  | <b>ข้อมูลการทำงาน</b><br>อาชีพ / cls_occupation | select |  | opt: cls_occupation |
| cls_business_type | String | varchar(20) | NO |  |  | รูปแบบธุรกิจ / cls_business_type | select |  | opt: cls_business_type |
| cls_working_position | String | text | NO |  |  | ตำแหน่ง / cls_working_position | text |  |  |
| cls_working_experience | String | text | NO |  |  | อายุการทำงาน / cls_working_experience | text |  |  |
| cls_workplace_name | String | text | NO |  |  | ชื่อบริษัท/ที่ทำงาน / cls_workplace_name | text |  |  |
| cls_workplace_address_no | String | text | NO |  |  | เลขที่ / cls_workplace_address_no | text |  |  |
| cls_workplace_village_no | String | text | NO |  |  | หมู่ที่ / cls_workplace_village_no | text |  |  |
| cls_workplace_building | String | text | NO |  |  | อาคาร/หมู่บ้าน / cls_workplace_building | text |  |  |
| cls_workplace_alley | String | text | NO |  |  | ซอย / cls_workplace_alley | text |  |  |
| cls_workplace_road | String | text | NO |  |  | ถนน / cls_workplace_road | text |  |  |
| cls_workplace_sub_district | String | text | NO |  |  | แขวง/ตำบล / cls_workplace_sub_district | text |  |  |
| cls_workplace_district | String | text | NO |  |  | เขต/อำเภอ / cls_workplace_district | text |  |  |
| cls_workplace_province | String | text | NO |  |  | จังหวัด / cls_workplace_province | text |  |  |
| cls_workplace_zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / cls_workplace_zipcode | text |  |  |
| cls_workplace_tel | String | text | NO |  |  | โทรศัพท์ (บ้าน) / cls_workplace_tel | text |  |  |
| cls_workplace_business_type | String | text | NO |  |  | บริษัท/สถานประกอบการ ประกอบธุรกิจเกี่ยวกับ / cls_workplace_business_type | text |  |  |
| cls_business_age | String | text | NO |  |  | ประกอบกิจการมานาน / cls_business_age | text |  |  |
| cls_number_of_employee | String | text | NO |  |  | มีพนักงาน/ลูกจ้าง / cls_number_of_employee | text |  |  |
| cls_income_from | String | varchar(20) | NO |  |  | <b>ข้อมูลทางการเงิน</b><br>รายได้ประจำจาก / cls_income_from | select |  | opt: cls_income_from |
| cls_avg_income | String | text | NO |  |  | รายได้เฉลี่ยโดยประมาณ / cls_avg_income | text |  |  |
| cls_another_income | String | text | NO |  |  | รายได้อื่นๆ / cls_another_income | text |  |  |
| cls_income_source | String | varchar(20) | NO |  |  | แหล่งที่มาของรายได้หลักมาจากประเทศ / cls_income_source | select |  | opt: cls_income_source |
| cls_avg_family_expense | String | text | NO |  |  | ค่าใช้จ่ายครอบครัวเฉลี่ย / cls_avg_family_expense | text |  |  |
| cls_avg_family_income | String | text | NO |  |  | รายได้ครอบครัวเฉลี่ย / cls_avg_family_income | text |  |  |
| cls_finance_pay_status | String | varchar(20) | NO |  |  | ผ่อนชำระเงินกู้กับธนาคารอาคารสงเคราะห์ / cls_finance_pay_status | select |  | opt: cls_finance_pay_status |
| cls_account_number | String | varchar(50) | NO |  |  | เลขที่บัญชี / cls_account_number | text |  |  |
| cls_another_pay | String | text | NO |  |  | ผ่อนชำระอื่นๆ (โปรดระบุ) / cls_another_pay | text |  |  |
| cls_delivery_address | String | varchar(20) | NO |  |  | <b>สถานที่ติดต่อ</b><br>ที่อยู่ที่ติดต่อได้สะดวก/ที่อยู่ในการจัดส่งเอกสาร / cls_delivery_address | select |  | opt: cls_delivery_address |
| cls_telephone_no | String | text | NO |  |  | โทรศัพท์(มือถือ) / cls_telephone_no | text |  |  |
| cls_email | String | text | NO |  |  | E-Mail / cls_email | text |  |  |
| cls_allow_notification | Boolean | char(1) | NO | N |  | ข้าพเจ้าประสงค์ให้ธนาคารแจ้งการนำส่งข้อมูลเครดิตทางอิเล็กทรอนิกส์ / cls_allow_notification | boolean |  |  |
| cls_true_beneficiary | String | varchar(20) | NO |  |  | ผู้รับประโยชน์ที่แท้จริง / cls_true_beneficiary | select |  | opt: cls_true_beneficiary |
| cls_beneficiary_name | String | text | NO |  |  | ชื่อ-สกุล / cls_beneficiary_name | text |  |  |
| cls_beneficiary_id | String | varchar(50) | NO |  |  | เลขประจำตัวประชาชน / cls_beneficiary_id | text |  |  |
| customerinterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerinterCode | String | varchar(64) | NO |  |  | ลูกค้า / customerinter | text |  |  |
| customerinterName | String | text | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL |  |  |
| movementtypeName | String | text | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | text | NO |  |  |  |  |  |  |
| receive_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receive_byCode | String | varchar(64) | NO |  |  | ผู้รับเอกสาร / receive_by | text |  |  |
| receive_byName | String | text | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | รหัสประเภทงานเอกสาร / document_categoryCode | labelTextL |  |  |
| document_categoryName | String | text | NO |  |  | ชื่อประเภทงานเอกสาร / document_categoryName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text

index: UNIQUE PRIMARY(id
) · UNIQUE formsunformsun_UIL(TXNO
)

### AttachItem — `formsunformsunattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `FORMSUNID` decimal(10,0)

index: UNIQUE FORMSUN_UIL(FORMSUNID
,DETAILORDERNO
) · UNIQUE PRIMARY(FORMSUNID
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
business-documents type=Formsun
  standard
    states
    task-list
  business-document name=Formsun type=Formsun version=1
    states
    validation enable=true end-date=unbound start-date=02/05/2024 suspend=false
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
  business-document name=LAF type=LAF version=1
    states
    validation enable=true end-date=unbound start-date=02/05/2024 suspend=false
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

