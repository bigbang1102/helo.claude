# Ggwkyccorporation — ใบตรวจสอบ KYC โดย Admin / ใบตรวจสอบ KYC โดย Admin

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GgwkyccorporationFacade |
| โมดูล | GOLD |
| ตารางหลัก | `ggwkyccorporationggwkyccorporation` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | Ggwkyccorporation,KYC |
| ใช้ใน BP | GEN_GGW_KYCCorporaTion, GEN_GGW_KYCCorporaTion_2level |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `ggwkyccorporationggwkyccorporation` (UAT ~0 แถว)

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
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| kyc2_reason_notapproved | String | varchar(64) | NO |  |  | เหตุผลการไม่อนุมัติ / kyc2_reason_notapproved | text |  |  |
| username | String | varchar(64) | NO |  |  | username / username | text |  |  |
| password | String | varchar(64) | NO |  |  | password / password | text |  |  |
| pin | String | varchar(64) | NO |  |  | pin / pin | text |  |  |
| businesspartner_code | String | varchar(64) | NO |  |  | code คู่ค้า / businesspartner_code | labelTextL |  |  |
| ggwcustomerid | Integer | decimal(10,0) | NO | 0 |  | ggwcustomerid / ggwcustomerid | textNumber |  |  |
| departmentname | String | varchar(64) | NO |  |  | ชื่อสาขาจากO2O / departmentname | text |  |  |
| account_id | Integer | decimal(10,0) | NO | 0 |  | account_id / account_id | textNumber |  |  |
| account_number_sale | String | varchar(64) | NO |  |  | เลขที่บัญชี(ซื้อ) / account_number_sale | text |  |  |
| account_number_buy | String | varchar(64) | NO |  |  | เลขที่บัญชี(ขาย) / account_number_buy | text |  |  |
| creditterm_buy | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม ซื้อ / creditterm_buy | textNumber |  |  |
| creditterm_sell | Integer | decimal(10,0) | NO | 0 |  | เครดิตเทอม ขาย / creditterm_sell | textNumber |  |  |
| iscustomer | Boolean | char(1) | NO | N |  | ลูกค้า / iscustomer | boolean |  |  |
| isvendor | Boolean | char(1) | NO | N |  | ผู้ขาย / isvendor | boolean |  |  |
| sellingagent_branch | String | text | NO |  |  | สาขาของ Selling Agent / sellingagent_branch | textarea |  |  |
| kyc_type | String | varchar(64) | NO |  |  | ประเภทการลงทะเบียน / kyc_type | select |  | opt: kyc_type |
| margin_type | String | varchar(64) | NO |  |  | ประเภทลูกค้า / margin_type | select |  | opt: margin_type |
| acct_customer_num | String | varchar(64) | NO |  |  | เลขที่บัญชี / รหัสลูกค้า / acct_customer_num | text |  |  |
| acct_open_date | Date | date | NO |  |  | วัน เดือน ปี แจ้งเปิดบัญชี / acct_open_date | textDate |  |  |
| kyc_group | String | varchar(64) | NO |  |  | แบบฟอร์มข้อมูลลูกค้าบุคคลธรรมดา / kyc_group | radio |  | opt: kyc_group |
| prefix | String | varchar(64) | NO |  |  | คำนำหน้าชื่อ / prefix | select |  | opt: prefix |
| prefix_other | String | varchar(64) | NO |  |  | โปรดระบุ / prefix_other | text |  |  |
| first_name_thai | String | varchar(64) | NO |  |  | ชื่อ ไทย / first_name_thai | text |  |  |
| last_name_thai | String | varchar(64) | NO |  |  | นามสกุล ไทย / last_name_thai | text |  |  |
| first_name_eng | String | varchar(64) | NO |  |  | ชื่อ อังกฤษ / first_name_eng | text |  |  |
| last_name_eng | String | varchar(64) | NO |  |  | นามสกุล อังกฤษ / last_name_eng | text |  |  |
| birth_date | Date | date | NO |  |  | วัน / เดือน / ปีเกิด / birth_date | textDate |  |  |
| age | Integer | decimal(10,0) | NO | 0 |  | อายุ / age | textNumber |  |  |
| gender | String | varchar(64) | NO |  |  | เพศ / gender | text |  |  |
| race | String | varchar(64) | NO |  |  | เชื้อชาติ / race | text |  |  |
| nationality | String | varchar(64) | NO |  |  | สัญชาติ / nationality | text |  |  |
| religion | String | varchar(64) | NO |  |  | ศาสนา / religion | text |  |  |
| idcard_type | String | varchar(64) | NO |  |  | ประเภทบัตรประจำตัว / idcard_type | radio |  | opt: idcard_type |
| idcard_no | String | varchar(64) | NO |  |  | เลขที่ / idcard_no | text |  |  |
| idcard_issue_date | Date | date | NO |  |  | วันที่ออก / idcard_issue_date | textDate |  |  |
| idcard_expire_date | Date | date | NO |  |  | วันที่หมดอายุ / idcard_expire_date | textDate |  |  |
| tax_id_no | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษี / tax_id_no | text |  |  |
| email | String | varchar(64) | NO |  |  | อีเมล / email | text |  |  |
| mobile_no | String | varchar(64) | NO |  |  | โทรศัพท์มือถือ / mobile_no | text |  |  |
| tel_home | String | varchar(64) | NO |  |  | โทรศัพท์บ้าน / tel_home | text |  |  |
| fax | String | varchar(64) | NO |  |  | โทรสาร / fax | text |  |  |
| contact_address | String | varchar(64) | NO |  |  | สถานที่ติดต่อได้สะดวก / contact_address | radio |  | opt: contact_address |
| highest_education | String | varchar(64) | NO |  |  | การศึกษาสูงสุด / highest_education | radio |  | opt: highest_education |
| monthly_income_total | String | varchar(64) | NO |  |  | รายรับรวมต่อเดือน / monthly_income_total | radio |  | opt: monthly_income_total |
| kyc_monthly_income | Integer | decimal(10,0) | NO | 0 |  | รายได้ประจำต่อเดือน / kyc_monthly_income | textNumber |  |  |
| kyc_other_income | String | varchar(64) | NO |  |  | รายได้อื่นๆ / kyc_other_income | select |  | opt: kyc_other_income |
| kyc_other_income_specify | Integer | decimal(10,0) | NO | 0 |  | (ระบุ) / kyc_other_income_specify | textNumber |  |  |
| kyc_other_income_source | String | varchar(64) | NO |  |  | แหล่งที่มาของรายได้อื่นๆ / kyc_other_income_source | text |  |  |
| kyc_political_status | String | varchar(64) | NO |  |  | ตำแหน่งทางการเมือง / kyc_political_status | select |  | opt: kyc_political_status |
| kyc_political_status_specify | String | varchar(64) | NO |  |  | (ระบุ) / kyc_political_status_specify | text |  |  |
| kyc_beneficial_owner | String | varchar(64) | NO |  |  | ผู้ได้รับประโยชน์ที่แท้จริงจากการลงทุนในทองคำ / kyc_beneficial_owner | select |  | opt: kyc_beneficial_owner |
| kyc_beneficial_owner_name | String | varchar(64) | NO |  |  | (ระบุชื่อ-สกุล) / kyc_beneficial_owner_name | text |  |  |
| kyc_controlling_person | String | varchar(64) | NO |  |  | ผู้มีอำนาจควบคุมการทำธุรกรรมในทอดสุดท้าย / kyc_controlling_person | select |  | opt: kyc_controlling_person |
| kyc_controlling_person_name | String | varchar(64) | NO |  |  | (ระบุชื่อ-สกุล) / kyc_controlling_person_name | text |  |  |
| kyc_money_launder_last3years | String | varchar(64) | NO |  |  | ประวัติการกระทำผิดตามกฎหมายฟอกเงิน ในช่วง 3 ปีที่ผ่านมา / kyc_money_launder_last3years | select |  | opt: kyc_money_launder_last3years |
| kyc_money_launder_activities | String | varchar(64) | NO |  |  | ในความผิดมูลฐาน / kyc_money_launder_activities | text |  |  |
| kyc_money_launder_activities_in | Integer | decimal(10,0) | NO | 0 |  | ปี / kyc_money_launder_activities_in | textNumber |  |  |
| work_info | String | varchar(64) | NO |  |  | ข้อมูลการทำงาน (อาชีพ) / work_info | select |  | opt: work_info |
| work_info_other | String | varchar(64) | NO |  |  | โปรดระบุ / work_info_other | text |  |  |
| work_name | String | varchar(64) | NO |  |  | ชื่อที่ทำงาน / work_name | text |  |  |
| work_experience_month | Integer | decimal(10,0) | NO | 0 |  | อายุงาน(เดือน) / work_experience_month | textNumber |  |  |
| work_experience_year | Integer | decimal(10,0) | NO | 0 |  | อายุงาน(ปี) / work_experience_year | textNumber |  |  |
| work_tel | String | varchar(64) | NO |  |  | โทรศัพท์ / work_tel | text |  |  |
| marital_status | String | varchar(64) | NO |  |  | สถานภาพการสมรส / marital_status | select |  | opt: marital_status |
| spouse_name | String | varchar(64) | NO |  |  | ชื่อ-นามสกุล คู่สมรส / spouse_name | text |  |  |
| spouse_tel | String | varchar(64) | NO |  |  | โทรศัพท์ / spouse_tel | text |  |  |
| spouse_work | String | varchar(64) | NO |  |  | ที่ทำงาน / spouse_work | text |  |  |
| spouse_monthly_income_total | Integer | decimal(10,0) | NO | 0 |  | รายรับรวมต่อเดือน / spouse_monthly_income_total | textNumber |  |  |
| kyc_spouse_monthly_income | Integer | decimal(10,0) | NO | 0 |  | รายได้ประจำต่อเดือน / kyc_spouse_monthly_income | textNumber |  |  |
| kyc_spouse_other_income | String | varchar(64) | NO |  |  | รายได้อื่นๆ / kyc_spouse_other_income | select |  | opt: kyc_spouse_other_income |
| kyc_spouse_other_income_specify | Integer | decimal(10,0) | NO | 0 |  | (ระบุ) / kyc_spouse_other_income_specify | textNumber |  |  |
| kyc_spouse_other_income_source | String | varchar(64) | NO |  |  | แหล่งที่มาของรายได้อื่นๆ / kyc_spouse_other_income_source | text |  |  |
| kyc_spouse_political_status | String | varchar(64) | NO |  |  | ตำแหน่งทางการเมือง / kyc_spouse_political_status | select |  | opt: kyc_spouse_political_status |
| kyc_spouse_political_status_specify | String | varchar(64) | NO |  |  | (ระบุ) / kyc_spouse_political_status_specify | text |  |  |
| emer_person_contact_name | String | varchar(64) | NO |  |  | ชื่อ-นามสกุล / emer_person_contact_name | text |  |  |
| emer_person_contact_relation | String | varchar(64) | NO |  |  | ความสัมพันธ์ / emer_person_contact_relation | text |  |  |
| emer_addr_no | String | varchar(64) | NO |  |  | เลขที่ / emer_addr_no | text |  |  |
| emer_addr_m | String | varchar(64) | NO |  |  | หมู่ที่ / emer_addr_m | text |  |  |
| emer_addr_building | String | varchar(64) | NO |  |  | อาคาร / หมู่บ้าน / emer_addr_building | text |  |  |
| emer_addr_alley | String | varchar(64) | NO |  |  | ตรอก/ซอย / emer_addr_alley | text |  |  |
| emer_addr_road | String | varchar(64) | NO |  |  | ถนน / emer_addr_road | text |  |  |
| emer_addr_zip_code | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / emer_addr_zip_code | text |  |  |
| emer_tel | String | varchar(64) | NO |  |  | โทรศัพท์ / emer_tel | text |  |  |
| kyc_juristic_group | String | varchar(64) | NO |  |  | แบบฟอร์มข้อมูลลูกค้านิติบุคคล / kyc_juristic_group | radio |  | opt: kyc_juristic_group |
| juristic_type | String | varchar(64) | NO |  |  | ประเภทนิติบุคคล / juristic_type | select |  | opt: juristic_type |
| juristic_type_other | String | varchar(64) | NO |  |  | โปรดระบุ / juristic_type_other | text |  |  |
| juristic_name | String | varchar(64) | NO |  |  | ชื่อนิติบุคคล / juristic_name | text |  |  |
| juristic_nationality | String | varchar(64) | NO |  |  | สัญชาติ / juristic_nationality | text |  |  |
| juristic_id | String | varchar(64) | NO |  |  | เลขทะเบียนนิติบุคคล / juristic_id | text |  |  |
| juristic_tax_id | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษีนิติบุคคล / juristic_tax_id | text |  |  |
| juristic_authorized_director | String | varchar(64) | NO |  |  | กรรมการผู้มีอำนาจลงนาม / juristic_authorized_director | text |  |  |
| juristic_monthly_income_total | String | varchar(64) | NO |  |  | รายรับรวมต่อเดือน / juristic_monthly_income_total | radio |  | opt: juristic_monthly_income_total |
| kyc_juristic_main_business_income | Integer | decimal(10,0) | NO | 0 |  | รายได้หลักจากการประกอบธุรกิจ / kyc_juristic_main_business_income | textNumber |  |  |
| kyc_juristic_lastest_profit_year | Integer | decimal(10,0) | NO | 0 |  | กำไรสุทธิปีล่าสุด ปี / kyc_juristic_lastest_profit_year | textNumber |  |  |
| kyc_juristic_lastest_profit_amount | Integer | decimal(10,0) | NO | 0 |  | จำนวน(บาท) / kyc_juristic_lastest_profit_amount | textNumber |  |  |
| kyc_juristic_beneficial_owner_name | String | varchar(64) | NO |  |  | บุคคลที่ได้รับประโยชน์จากการทำธุรกรรมในทอดสุดท้าย คือ / kyc_juristic_beneficial_owner_name | text |  |  |
| kyc_juristic_controlling_person | String | varchar(64) | NO |  |  | ผู้มีอำนาจควบคุมการทำธุรกรรมในทอดสุดท้าย / kyc_juristic_controlling_person | select |  | opt: kyc_juristic_controlling_person |
| kyc_juristic_controlling_person_name | String | varchar(64) | NO |  |  | (ระบุชื่อ-สกุล) / kyc_juristic_controlling_person_name | text |  |  |
| kyc_juristic_authorized_person | String | varchar(64) | NO |  |  | บุคคลที่ได้รับมอบอำนาจให้กระทำการแทน / kyc_juristic_authorized_person | select |  | opt: kyc_juristic_authorized_person |
| kyc_juristic_authorized_person_name | String | varchar(64) | NO |  |  | (ระบุชื่อ-สกุล) / kyc_juristic_authorized_person_name | text |  |  |
| kyc_juristic_authorized_person_relation_owner | String | varchar(64) | NO |  |  | ความสัมพันธ์ของผู้รับมอบอำนาจกับเจ้าของบัญชี / kyc_juristic_authorized_person_relation_owner | text |  |  |
| kyc_juristic_political_status | String | varchar(64) | NO |  |  | ความสัมพันธ์ที่เกี่ยวข้องกับการเมือง / kyc_juristic_political_status | select |  | opt: kyc_juristic_political_status |
| kyc_juristic_political_status_specify | String | varchar(64) | NO |  |  | (ระบุ) / kyc_juristic_political_status_specify | text |  |  |
| kyc_juristic_money_launder_last3years | String | varchar(64) | NO |  |  | ประวัติการกระทำผิดตามกฎหมายฟอกเงิน ในช่วง 3 ปีที่ผ่านมา / kyc_juristic_money_launder_last3years | select |  | opt: kyc_juristic_money_launder_last3years |
| kyc_juristic_money_launder_activities | String | varchar(64) | NO |  |  | ในความผิดมูลฐาน / kyc_juristic_money_launder_activities | text |  |  |
| kyc_juristic_money_launder_activities_in | Integer | decimal(10,0) | NO | 0 |  | ปี / kyc_juristic_money_launder_activities_in | textNumber |  |  |
| kyc_juristic_contact_name | String | varchar(64) | NO |  |  | ชื่อผู้ติดต่อ / kyc_juristic_contact_name | text |  |  |
| kyc_juristic_contact_tel | String | varchar(64) | NO |  |  | โทรศัพท์ที่ติดต่อ / kyc_juristic_contact_tel | text |  |  |
| kyc_juristic_contact_email | String | varchar(64) | NO |  |  | E-mail address / kyc_juristic_contact_email | text |  |  |
| juristic_authorized_list1 | String | varchar(64) | NO |  |  | 1.ชื่อ / juristic_authorized_list1 | text |  |  |
| juristic_authorized_list1_citizen_id | String | varchar(64) | NO |  |  | เลขบัตรประจำตัวประชาชน / juristic_authorized_list1_citizen_id | text |  |  |
| juristic_authorized_list2 | String | varchar(64) | NO |  |  | 2.ชื่อ / juristic_authorized_list2 | text |  |  |
| juristic_authorized_list2_citizen_id | String | varchar(64) | NO |  |  | เลขบัตรประจำตัวประชาชน / juristic_authorized_list2_citizen_id | text |  |  |
| juristic_authorized_list3 | String | varchar(64) | NO |  |  | 3.ชื่อ / juristic_authorized_list3 | text |  |  |
| juristic_authorized_list3_citizen_id | String | varchar(64) | NO |  |  | เลขบัตรประจำตัวประชาชน / juristic_authorized_list3_citizen_id | text |  |  |
| juristic_authorized_list4 | String | varchar(64) | NO |  |  | 4.ชื่อ / juristic_authorized_list4 | text |  |  |
| juristic_authorized_list4_citizen_id | String | varchar(64) | NO |  |  | เลขบัตรประจำตัวประชาชน / juristic_authorized_list4_citizen_id | text |  |  |
| juristic_authorized_list5 | String | varchar(64) | NO |  |  | 5.ชื่อ / juristic_authorized_list5 | text |  |  |
| juristic_authorized_list5_citizen_id | String | varchar(64) | NO |  |  | เลขบัตรประจำตัวประชาชน / juristic_authorized_list5_citizen_id | text |  |  |
| juristic_signing_conditions | String | varchar(64) | NO |  |  | เงื่อนไขการลงลายมือ / juristic_signing_conditions | text |  |  |
| juristic_shareholders_percentage1_name | String | varchar(64) | NO |  |  | 1.ชื่อ / juristic_shareholders_percentage1_name | text |  |  |
| juristic_shareholders_percentage1 | Integer | decimal(10,0) | NO | 0 |  | ถือหุ้นร้อยละ / juristic_shareholders_percentage1 | textNumber |  |  |
| juristic_shareholders_percentage2_name | String | varchar(64) | NO |  |  | 2.ชื่อ / juristic_shareholders_percentage2_name | text |  |  |
| juristic_shareholders_percentage2 | Integer | decimal(10,0) | NO | 0 |  | ถือหุ้นร้อยละ / juristic_shareholders_percentage2 | textNumber |  |  |
| juristic_shareholders_percentage3_name | String | varchar(64) | NO |  |  | 3.ชื่อ / juristic_shareholders_percentage3_name | text |  |  |
| juristic_shareholders_percentage3 | Integer | decimal(10,0) | NO | 0 |  | ถือหุ้นร้อยละ / juristic_shareholders_percentage3 | textNumber |  |  |
| persons_exp_invest_gold | String | varchar(64) | NO |  |  | ประสบการณ์ในการลงทุน / persons_exp_gold_invest | select |  | opt: persons_exp_invest_gold |
| persons_exp_invest_gold_period | String | varchar(64) | NO |  |  | ระยะเวลา / persons_exp_gold_invest_period | radio |  | opt: persons_exp_invest_gold_period |
| persons_exp_invest_other | String | varchar(64) | NO |  |  | อื่นๆ (โปรดระบุ) / persons_exp_prec_metal_knowledge | text |  |  |
| persons_exp_knowledge_prec_metal | String | varchar(64) | NO |  |  | ความเข้าใจในการซื้อขาย / persons_exp_prec_metal_knowledge_by | select |  | opt: persons_exp_knowledge_prec_metal |
| persons_exp_knowledge_prec_metal_by | String | varchar(64) | NO |  |  | จัดโดย / persons_exp_other | text |  |  |
| persons_exp_knowledge_other | String | varchar(64) | NO |  |  | อื่นๆ (โปรดระบุ) / persons_exp_other_detail | text |  |  |
| persons_recommend | String | varchar(64) | NO |  |  | ผู้แนะนำ / persons_recommend | select |  | opt: persons_recommend |
| persons_recommend_other | String | varchar(64) | NO |  |  | โปรดระบุ / persons_recommend_other | text |  |  |
| persons_prev_finan_inst | String | varchar(64) | NO |  |  | สถาบันการเงินที่เคยติดต่อ / persons_prev_finan_inst | text |  |  |
| persons_prev_finan_inst_period | Integer | decimal(10,0) | NO | 0 |  | ระยะเวลา(ปี) / persons_prev_finan_inst_period | textNumber |  |  |
| persons_prev_finan_inst_acct_type | String | varchar(64) | NO |  |  | ประเภทบัญชี / persons_prev_finan_inst_acct_type | text |  |  |
| persons_prev_finan_inst_credit_limit | Integer | decimal(10,0) | NO | 0 |  | วงเงินที่ได้รับ / persons_prev_finan_inst_credit_limit | textNumber |  |  |
| persons_curr_finan_inst | String | varchar(64) | NO |  |  | สถาบันการเงินที่ติดต่อ ชื่อ / persons_curr_finan_inst | text |  |  |
| persons_curr_finan_inst_acct_type | String | varchar(64) | NO |  |  | ประเภทบัญชี / persons_curr_finan_inst_acct_type | text |  |  |
| persons_curr_finan_inst_acct_no | String | varchar(64) | NO |  |  | เลขที่บัญชี / persons_curr_finan_inst_acct_no | text |  |  |
| persons_term_type_invest | String | varchar(64) | NO |  |  | ลักษณะการลงทุน / persons_term_type_invest | select |  | opt: persons_term_type_invest |
| persons_term_type_invest_other | String | varchar(64) | NO |  |  | โปรดระบุ / persons_term_type_invest_other | text |  |  |
| persons_howto_pay | String | varchar(64) | NO |  |  | เงื่อนไขการรับจ่ายเงินกับบริษัท / persons_howto_pay | select |  | opt: persons_howto_pay |
| persons_howto_pay_bankbranch | String | varchar(64) | NO |  |  | สาขา / persons_howto_pay_bankbranch | text | Y |  |
| persons_howto_pay_bankacct_type | String | varchar(64) | NO |  |  | ประเภทบัญชี / persons_howto_pay_bankacct_type | radio |  | opt: persons_howto_pay_bankacct_type |
| persons_howto_pay_bankacct_no | String | varchar(64) | NO |  |  | เลขที่บัญขี / persons_howto_pay_bankacct_no | text |  |  |
| persons_howto_pay_other | String | varchar(64) | NO |  |  | โปรดระบุ / persons_howto_pay_other | text |  |  |
| spouse_occupationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| spouse_occupationCode | String | varchar(64) | NO |  |  | อาชีพ / spouse_occupation | text |  |  |
| spouse_occupationName | String | varchar(64) | NO |  |  |  |  |  |  |
| emer_addr_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| emer_addr_districtCode | String | varchar(64) | NO |  |  | อำเภอ/เขต / emer_addr_district | text |  |  |
| emer_addr_districtName | String | varchar(64) | NO |  |  |  |  |  |  |
| work_positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| work_positionCode | String | varchar(64) | NO |  |  | ตำแหน่ง / work_position | text |  |  |
| work_positionName | String | varchar(64) | NO |  |  |  |  |  |  |
| kyc_spouse_work_positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| kyc_spouse_work_positionCode | String | varchar(64) | NO |  |  | ตำแหน่งงาน / kyc_spouse_work_position | text |  |  |
| kyc_spouse_work_positionName | String | varchar(64) | NO |  |  |  |  |  |  |
| kyc_juristic_contact_positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| kyc_juristic_contact_positionCode | String | varchar(64) | NO |  |  | ตำแหน่งงาน / kyc_juristic_contact_position | text |  |  |
| kyc_juristic_contact_positionName | String | varchar(64) | NO |  |  |  |  |  |  |
| emer_addr_provinceID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| emer_addr_provinceCode | String | varchar(64) | NO |  |  | จังหวัด / emer_addr_province | text |  |  |
| emer_addr_provinceName | String | varchar(64) | NO |  |  |  |  |  |  |
| customergroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customergroupCode | String | varchar(64) | NO |  |  | กลุ่มลูกค้า / customergroup | text |  |  |
| customergroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendortypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendortypeCode | String | varchar(64) | NO |  |  | รหัสประเภทผู้ขาย* / vendortypeCode | labelTextL |  |  |
| vendortypeName | String | varchar(64) | NO |  |  | ชื่อประเภทผู้ขาย* / vendortypeName | labelTextL |  |  |
| vendorgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorgroupCode | String | varchar(64) | NO |  |  | รหัสกลุ่มผู้ขาย / vendorgroupCode | labelTextL |  |  |
| vendorgroupName | String | varchar(64) | NO |  |  | ชื่อกลุ่มผู้ขาย / vendorgroupName | labelTextL |  |  |
| work_departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| work_departmentCode | String | varchar(64) | NO |  |  | ฝ่าย / work_department | text |  |  |
| work_departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| persons_howto_pay_banknameID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| persons_howto_pay_banknameCode | String | varchar(64) | NO |  |  | ธนาคาร / persons_howto_pay_bankname | text |  |  |
| persons_howto_pay_banknameName | String | varchar(64) | NO |  |  |  |  |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | รหัสวิธีการชำระเงิน / paymentmethodCode | labelTextL | Y |  |
| paymentmethodName | String | varchar(64) | NO |  |  | ชื่อวิธีการชำระเงิน / paymentmethodName | labelTextL | Y |  |
| work_businesstypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| work_businesstypeCode | String | varchar(64) | NO |  |  | ประเภทธุรกิจ / work_businesstype | text |  |  |
| work_businesstypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| kyc_spouse_work_businesstypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| kyc_spouse_work_businesstypeCode | String | varchar(64) | NO |  |  | ประเภทธุรกิจ / kyc_spouse_work_businesstype | text |  |  |
| kyc_spouse_work_businesstypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| juristic_business_typeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| juristic_business_typeCode | String | varchar(64) | NO |  |  | ประเภทธุรกิจ / juristic_business_type | text |  |  |
| juristic_business_typeName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| emer_addr_s_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| emer_addr_s_districtCode | String | varchar(64) | NO |  |  | ตำบล/แขวง / emer_addr_s_district | text |  |  |
| emer_addr_s_districtName | String | varchar(64) | NO |  |  |  |  |  |  |
| customertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customertypeCode | String | varchar(64) | NO |  |  | ประเภทลูกค้า* / customertype | text |  |  |
| customertypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text

index: UNIQUE PRIMARY(id
) · UNIQUE ggwkyccorporationggwkyccorporation_UIL(TXNO
)

### AddressNormalItem — `ggwkyccorporationggwkyccorporationaddressnormalitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| address_type | String | varchar(64) | NO |  |  | ประเภทที่อยู่ / address_type | select |  | opt: address_type |
| addr_no | String | varchar(64) | NO |  |  | เลขที่ / regist_addr_no | labelText | Y |  |
| addr_m | String | varchar(64) | NO |  |  | หมู่ที่ / regist_addr_m | labelText |  |  |
| addr_building | String | varchar(64) | NO |  |  | อาคาร / หมู่บ้าน / regist_addr_building | labelText |  |  |
| addr_alley | String | varchar(64) | NO |  |  | ตรอก/ซอย / regist_addr_alley | labelText |  |  |
| addr_road | String | varchar(64) | NO |  |  | ถนน / regist_addr_road | labelText |  |  |
| addr_zip_code | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / regist_addr_zip_code | labelText | Y |  |
| addr_s_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| addr_s_districtCode | String | varchar(64) | NO |  |  | ตำบล/แขวง / regist_addr_s_district | labelText | Y |  |
| addr_s_districtName | String | varchar(64) | NO |  |  |  |  | Y |  |
| addr_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| addr_districtCode | String | varchar(64) | NO |  |  | อำเภอ/เขต / regist_addr_district | labelText | Y |  |
| addr_districtName | String | varchar(64) | NO |  |  |  |  | Y |  |
| addr_provinceID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| addr_provinceCode | String | varchar(64) | NO |  |  | จังหวัด / regist_addr_province | labelText | Y |  |
| addr_provinceName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWKYCCORPORATIONID` decimal(10,0)

index: UNIQUE GGWKYCCORPORATION_UIL(GGWKYCCORPORATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWKYCCORPORATIONID
,DETAILORDERNO
)

### AddressJuristicItem — `ggwkyccorporationggwkyccorporationaddressjuristicitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| address_type | String | varchar(64) | YES |  |  | ประเภทที่อยู่ / address_type | select | Y | opt: address_type |
| juristic_addr_no | String | varchar(64) | NO |  |  | เลขที่ / juristic_addr_no | labelText | Y |  |
| juristic_addr_m | String | varchar(64) | NO |  |  | หมู่ที่ / juristic_addr_m | labelText |  |  |
| juristic_addr_building | String | varchar(64) | NO |  |  | อาคาร / หมู่บ้าน / juristic_addr_building | labelText |  |  |
| juristic_addr_alley | String | varchar(64) | NO |  |  | ตรอก/ซอย / juristic_addr_alley | labelText |  |  |
| juristic_addr_road | String | varchar(64) | NO |  |  | ถนน / juristic_addr_road | labelText |  |  |
| juristic_addr_zip_code | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / juristic_addr_zip_code | labelText | Y |  |
| juristic_tel | String | varchar(64) | NO |  |  | โทรศัพท์ / juristic_tel | labelText |  |  |
| juristic_addr_s_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| juristic_addr_s_districtCode | String | varchar(64) | NO |  |  | ตำบล/แขวง / juristic_addr_s_district | labelText | Y |  |
| juristic_addr_s_districtName | String | varchar(64) | NO |  |  |  |  | Y |  |
| juristic_addr_districtID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| juristic_addr_districtCode | String | varchar(64) | NO |  |  | อำเภอ/เขต / juristic_addr_district | labelText | Y |  |
| juristic_addr_districtName | String | varchar(64) | NO |  |  |  |  | Y |  |
| juristic_addr_provinceID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| juristic_addr_provinceCode | String | varchar(64) | NO |  |  | จังหวัด / juristic_addr_province | labelText | Y |  |
| juristic_addr_provinceName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWKYCCORPORATIONID` decimal(10,0)

index: UNIQUE GGWKYCCORPORATION_UIL(GGWKYCCORPORATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWKYCCORPORATIONID
,DETAILORDERNO
)

### AttachItem — `ggwkyccorporationggwkyccorporationattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GGWKYCCORPORATIONID` decimal(10,0)

index: UNIQUE GGWKYCCORPORATION_UIL(GGWKYCCORPORATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(GGWKYCCORPORATIONID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Ggwkyccorporationpersons_howto_pay_banknameName(){_setValue_From_Field('persons_howto_pay_banknameName', FURMULA);}

/*calculate*/function Ggwkyccorporationpersons_howto_pay_banknameCode(){_setValue_From_Field('persons_howto_pay_banknameCode', FURMULA);}

/*calculate*/function Ggwkyccorporationpersons_howto_pay_banknameID(){_setValue_From_Field('persons_howto_pay_banknameID', FURMULA);}

/*constrain*/function Ggwkyccorporationpersons_howto_payconstrain(){
try {
 if(CONSTRAIN){
  removeConstrainError('persons_howto_pay','CONSTRAIN');
 }else{
  addConstrainError('persons_howto_pay','CONSTRAIN');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Ggwkyccorporationpersons_howto_pay_banknameID(); }catch(Exception){}try {Ggwkyccorporationpersons_howto_pay_banknameCode(); }catch(Exception){}try {Ggwkyccorporationpersons_howto_pay_banknameName(); }catch(Exception){}} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.persons_howto_pay') {
  Ggwkyccorporationpersons_howto_payconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
Ggwkyccorporationpersons_howto_payconstrain();/*validate*/}
 function viewConstrain() {
}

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
business-documents type=Ggwkyccorporation
  standard
    states
    task-list
  business-document name=Ggwkyccorporation type=Ggwkyccorporation version=1
    states
    validation enable=true end-date=unbound start-date=08/11/2023 suspend=false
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
  business-document name=KYC type=KYC version=1
    validation enable=true end-date=unbound start-date=08/11/2023 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.ggwkyccorporation.ggwkyccorporation.GgwkyccorporationModel
        attributes class-name=red.inf.ggwkyccorporation.ggwkyccorporation.GgwkyccorporationAddressNormalItemModel name=AddressNormalItem
        attributes class-name=red.inf.ggwkyccorporation.ggwkyccorporation.GgwkyccorporationAddressJuristicItemModel name=AddressJuristicItem
        attributes class-name=red.inf.ggwkyccorporation.ggwkyccorporation.GgwkyccorporationAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member data-type=red.inf.ggwkyccorporation.ggwkyccorporation.GgwkyccorporationModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_GGW_KYCCorporaTion_001_Register`, `GEN_GGW_KYCCorporaTion_002_KYC`, `GEN_GGW_KYCCorporaTion_003_addAccountMargin`, `GEN_GGW_KYCCorporaTion_004_setDataFromO2O`, `GEN_GGW_KYCCorporaTion_005_SendEmailandSMS`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

