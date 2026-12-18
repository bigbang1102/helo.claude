# Formcontactinter — formcontactinter / ติดต่อลูกค้า

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | FormcontactinterFacade |
| โมดูล | CRM |
| ตารางหลัก | `formcontactinterformcontactinter` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | CC,CN,CR,CUS_CONTACT,CUS_CRM,Formcontactinter |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `formcontactinterformcontactinter` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  |  | เลขที่ | labelTextLH |  | opt: txNo |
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
| cus_code | String | varchar(64) | YES |  |  | รหัสลูกค้า | labelTextL | Y |  |
| cus_name_first_contact | String | varchar(64) | NO |  |  | ชื่อลูกค้าที่ติดต่อครั้งแรก | labelTextL |  |  |
| cus_name | String | varchar(64) | YES |  |  | ชื่อนามสกุลลูกค้า | labelTextL | Y |  |
| cus_nickname | String | varchar(64) | NO |  |  | ชื่อเล่นของลูกค้า | text |  |  |
| cus_country | String | varchar(64) | YES |  |  | ประเทศ | labelTextL |  | opt: cus_country |
| cus_comfort_time_callback | String | varchar(64) | NO |  |  | เวลาสะดวกที่ลูกค้าให้ติดต่อกลับ | text |  |  |
| cus_mobile_1 | String | varchar(64) | NO |  |  | รหัสประเทศ (มือถือ) | text |  |  |
| cus_mobile_2 | String | varchar(64) | NO |  |  | รหัสเมือง (มือถือ) | text |  |  |
| cus_mobile_3 | String | varchar(64) | NO |  |  | เบอร์มือถือ | text |  |  |
| cus_fax | String | varchar(64) | NO |  |  | FAX | text |  |  |
| cus_data_remark | String | text | NO |  |  | หมายเหตุ | textarea |  |  |
| cus_email | String | varchar(64) | NO |  |  | E_Mail | text |  |  |
| cus_facebook | String | varchar(64) | NO |  |  | Facebook | text |  |  |
| cus_line_id | String | varchar(64) | NO |  |  | Line Chat ID | text |  |  |
| cus_tel_1 | String | varchar(64) | NO |  |  | รหัสประเทศ (โทรศัพท์บ้าน) | text |  |  |
| cus_tel_2 | String | varchar(64) | NO |  |  | รหัสเมือง (โทรศัพท์บ้าน) | text |  |  |
| cus_tel_3 | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์บ้าน | text |  |  |
| cus_property_type_loan | String | varchar(64) | NO |  |  | ประเภทการกู้ | select |  | opt: cus_property_type_loan |
| cus_property_have_asset | String | text | NO |  |  | มีทรัพย์ที่จะยื่นกู้แล้วหรือไม่ | textarea |  |  |
| cus_property_have_asset_status | String | varchar(64) | NO |  |  | เฉพาะกรณีจองแล้ว หรือ มีทรัพย์พร้อมยื่นกู้ | radio |  | opt: cus_property_have_asset_status |
| cus_property_have_project | String | text | NO |  |  | ระบุชื่อโครงการที่จองแล้ว | textarea |  |  |
| cus_property_have_design | String | varchar(64) | NO |  |  | กรณีปลูก มีแบบบ้านแล้วหรือไม่ | radio |  | opt: cus_property_have_design |
| cus_property_have_deed | String | varchar(64) | NO |  |  | กรณีไถ่ถอนจำนอง/ซ่อมแซมตกแต่ง มีสำเนาโฉนดที่ดินที่มีสิ่งปลูกสร้าง | radio |  | opt: cus_property_have_deed |
| cus_property_have_land_owner | String | varchar(64) | NO |  |  | ระบุเป็นที่ดินชื่อของ | text |  |  |
| cus_property_have_district | String | varchar(64) | NO |  |  | เขต/อำเภอ | text |  |  |
| cus_property_have_province | String | varchar(64) | NO |  |  | จังหวัด | text |  |  |
| cus_property_have_price | Integer | decimal(10,0) | NO | 0 |  | ราคาทรัพย์ที่จะใช้ยื่นเรื่องสินเชื่อ | textNumber |  |  |
| cus_property_have_year | String | varchar(64) | NO |  |  | ทรัพย์สร้างเสร็จภายในปี | text |  |  |
| cus_property_have_month | String | varchar(64) | NO |  |  | ทรัพย์สร้างเสร็จภายในเดือน | select |  | opt: cus_property_have_month |
| cus_property_have_plan_transfer | String | varchar(64) | NO |  |  | วันที่ประมาณการโอนกรรมสิทธิ์ | text |  |  |
| cus_property_have_description | String | text | NO |  |  | อธิบายข้อมูลทรัพย์ | textarea |  |  |
| cus_service_type | String | varchar(64) | NO |  |  | ยืนยันประเภทบริการ | select |  | opt: cus_service_type |
| cus_issue_loan_amount | Integer | decimal(10,0) | NO | 0 |  | <b>เฉพาะ Loan Team กรอกเพื่อ update</b><br>วงเงินยื่นขอกู้จริง | textNumber |  |  |
| cus_receive_document | String | varchar(64) | NO |  |  | บริษัทได้รับสัญญาจะซื้อจะขาย / สัญญารับเหมา แล้วหรือไม่ | text |  |  |
| cus_project_buy_from | String | varchar(64) | NO |  |  | ชื่อ Sale โครงการ / ชื่อคนขายทรัพย์ | text |  |  |
| cus_project_buy_name | String | varchar(64) | NO |  |  | ชื่อโครงการ / บริษัทผู้ขาย (ถ้ามี) | text |  |  |
| cus_project_sale_tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ที่ทำงานของผู้ขาย | text |  |  |
| cus_project_sale_mobile | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์มือถือของผู้ขาย | text |  |  |
| cus_project_sale_remark | String | text | NO |  |  | หมายเหตุ | textarea |  |  |
| cus_age | String | varchar(64) | NO |  |  | 1. อายุ | select |  | opt: cus_age |
| cus_sex | String | varchar(64) | NO |  |  | 2. เพศ | radio |  | opt: cus_sex |
| cus_education | String | varchar(64) | NO |  |  | 3. ระดับการศึกษา | select |  | opt: cus_education |
| cus_resident_document | String | varchar(64) | NO |  |  | 4.เอกสารที่แสดงการพำนักในต่างประเทศ คือ | select |  | opt: cus_resident_document |
| cus_status | String | varchar(64) | NO |  |  | 5. สถานภาพการสมรส | radio |  | opt: cus_status |
| cus_spouse_race | String | varchar(64) | NO |  |  | 6. สมรสกับคนสัญชาติ | radio |  | opt: cus_spouse_race |
| cus_marriage_type | String | varchar(64) | NO |  |  | 7. ประเภทการจดทะเบียนสมรส | select |  | opt: cus_marriage_type |
| cus_spouse_age | String | varchar(64) | NO |  |  | 8. อายุคู่สมรส | text |  |  |
| cus_spouse_occupation | String | varchar(64) | NO |  |  | 9. อาชีพคู่สมรส | text |  |  |
| cus_spouse_education | String | varchar(64) | NO |  |  | 10. ระดับการศึกษาคู่สมรส | select |  | opt: cus_spouse_education |
| cus_spouse_remark | String | text | NO |  |  | 11. หมายเหตุเกี่ยวกับคู่สมรส | textarea |  |  |
| cus_survey_q11 | String | varchar(64) | NO |  |  | 12. อาชีพ | select |  | opt: cus_survey_q11 |
| cus_survey_q12 | String | varchar(64) | NO |  |  | 13. ชื่อบริษัท/ชื่อกิจการ | text |  |  |
| cus_survey_q13 | String | varchar(64) | NO |  |  | 14. ประเภทธุรกิจของบริษัท/กิจการ | text |  |  |
| cus_survey_q14 | String | varchar(64) | NO |  |  | 15. ตำแหน่งงานที่ปัจจุบัน | text |  |  |
| cus_survey_q15 | String | varchar(64) | NO |  |  | 16. ทำงานมาแล้วกี่ปีที่ปัจจุบัน | select |  | opt: cus_survey_q15 |
| cus_survey_q16 | String | varchar(64) | NO |  |  | 17. รายได้/เงินเดือน ต่อเดือน (บาท) | select |  | opt: cus_survey_q16 |
| cus_survey_q17 | String | varchar(64) | NO |  |  | 18. ค่าใช้จ่ายส่วนตัว (บาท) | select |  | opt: cus_survey_q17 |
| cus_survey_q17_1 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;&nbsp;&nbsp;ค่าใช้จ่ายครัวเรือน (บาท) | select |  | opt: cus_survey_q17_1 |
| cus_survey_q18 | String | varchar(64) | NO |  |  | 19. ปัจจุบันอายุมากหรือน้อยกว่า 60 ปี | radio |  | opt: cus_survey_q18 |
| cus_survey_q19_1_1 | String | varchar(64) | NO |  |  | 20. เอกสารประกอบการยื่นเรื่อง<br><b>&nbsp;20.1.  กรณีพนักงานบริษัท</b><br>&nbsp;&nbsp;20.1.1. มีหนังสือรับรองการทำงานหรือเงินเดือน/สัญญาว่าจ้าง  | radio |  | opt: cus_survey_q19_1_1 |
| cus_survey_q19_1_2 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.1.2. มี Pay Slip อย่างน้อย 6 เดือน | radio |  | opt: cus_survey_q19_1_2 |
| cus_survey_q19_1_3 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.1.3. มีบัญชีธนาคารในชื่อตนเอง อย่างน้อย 6 เดือน | radio |  | opt: cus_survey_q19_1_3 |
| cus_survey_q19_1_4 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.1.4. เงินเดือนนำฝากหรือโอนเข้าบัญชีธนาคารหรือไม่ | radio |  | opt: cus_survey_q19_1_4 |
| cus_survey_q19_1_5 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.1.5.  มีการเสียภาษี | radio |  | opt: cus_survey_q19_1_5 |
| cus_survey_q19_1_6 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.1.6. ได้เงินเกษียณอายุหรือไม่ | radio |  | opt: cus_survey_q19_1_6 |
| cus_survey_q19_2_1 | String | varchar(64) | NO |  |  | <b>&nbsp;&nbsp;20.2. เจ้าของกิจการ หรือ อาชีพอิสระ</b><br>&nbsp;&nbsp;20.2.1. มีใบจดทะเบียนการค้า หรือจดทะเบียนธุรกิจในชื่อตนเองหรือไม่ | radio |  | opt: cus_survey_q19_2_1 |
| cus_survey_q19_2_2 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.2.2. มีงบกำไรขาดทุน หรือบัญชีรายรับรายจ่ายหรือไม่ อย่างน้อย 2 ปี | radio |  | opt: cus_survey_q19_2_2 |
| cus_survey_q19_2_3 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.2.3. มีบัญชีธนาคารในชื่อบริษัท/ร้านค้าหรือไม่ อย่างน้อย 12 เดือน | radio |  | opt: cus_survey_q19_2_3 |
| cus_survey_q19_2_3_1 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;มีบัญชีธนาคารในชื่อตนเองหรือไม่ อย่างน้อย 12 เดือน | radio |  | opt: cus_survey_q19_2_3_1 |
| cus_survey_q19_2_4 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.2.4. รายได้จากกิจการนำฝากหรือโอนเข้าบัญชีธนาคารหรือไม่ | radio |  | opt: cus_survey_q19_2_4 |
| cus_survey_q19_2_5 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.2.5. มีการเสียภาษีนามกิจการ/ร้านค้าหรือไม่ | radio |  | opt: cus_survey_q19_2_5 |
| cus_survey_q19_2_5_1 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;มีการเสียภาษีนามส่วนตัว | radio |  | opt: cus_survey_q19_2_5_1 |
| cus_survey_q19_2_6 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.2.6. ได้เงินเกษียณอายุหรือไม่ | radio |  | opt: cus_survey_q19_2_6 |
| cus_survey_q19_2_7 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.2.7. กิจการเปิดดำเนินการมาไม่น้อยกว่า 2 ปีใช่หรือไม่ | radio |  | opt: cus_survey_q19_2_7 |
| cus_survey_q19_2_8 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.2.8. มีรูปถ่ายร้านค้า 6-7 รูปหรือไม่ | radio |  | opt: cus_survey_q19_2_8 |
| cus_survey_q10_1 | String | varchar(64) | NO |  |  | ต้องการขอสินเชื่อภายในระยะเวลาเท่าไหร่ | select |  | opt: cus_survey_q10_1 |
| cus_loan_require_amount | String | varchar(64) | NO |  |  | วงเงินกู้ที่ต้องการ | text |  |  |
| cus_loan_require_year | String | varchar(64) | NO |  |  | ต้องการกู้กี่ปี | text |  |  |
| cus_survey_have_coborrower | String | varchar(64) | NO |  |  | มีผู้กู้ร่วมหรือไม่ | radio |  | opt: cus_survey_have_coborrower |
| cus_survey_coborrower_name | String | varchar(64) | NO |  |  | <b>กรณีมีผู้กู้ร่วม</b><br>ชื่อนามสกุลผู้กู้ร่วม | text |  |  |
| cus_survey_coborrower_tel | String | varchar(64) | NO |  |  | เบอร์ติดต่อ | text |  |  |
| cus_survey_coborrower_relate | String | varchar(64) | NO |  |  | ความสัมพันธ์กับผู้กู้หลัก | text |  |  |
| cus_survey_coborrower_age | String | varchar(64) | NO |  |  | 1. อายุ | select |  | opt: cus_survey_coborrower_age |
| cus_survey_coborrower_sex | String | varchar(64) | NO |  |  | 2. เพศ | select |  | opt: cus_survey_coborrower_sex |
| cus_survey_coborrower_education | String | varchar(64) | NO |  |  | 3. ระดับการศึกษา | select |  | opt: cus_survey_coborrower_education |
| cus_survey_coborrower_resident_document | String | varchar(64) | NO |  |  | 4.เอกสารที่แสดงการพำนักในต่างประเทศ คือ | select |  | opt: cus_survey_coborrower_resident_document |
| cus_survey_coborrower_status | String | varchar(64) | NO |  |  | 5. สถานภาพการสมรส | select |  | opt: cus_survey_coborrower_status |
| cus_survey_coborrower_spouse_race | String | varchar(64) | NO |  |  | 6. สมรสกับคนสัญชาติ | select |  | opt: cus_survey_coborrower_spouse_race |
| cus_survey_coborrower_marriage_type | String | varchar(64) | NO |  |  | 7. ประเภทการจดทะเบียนสมรส | select |  | opt: cus_survey_coborrower_marriage_type |
| cus_survey_coborrower_spouse_age | String | varchar(64) | NO |  |  | 8. อายุคู่สมรส | text |  |  |
| cus_survey_coborrower_spouse_occupation | String | varchar(64) | NO |  |  | 9. อาชีพคู่สมรส | text |  |  |
| cus_survey_coborrower_spouse_education | String | varchar(64) | NO |  |  | 10. ระดับการศึกษาคู่สมรส | select |  | opt: cus_survey_coborrower_spouse_education |
| cus_survey_coborrower_spouse_remark | String | text | NO |  |  | 11. หมายเหตุเกี่ยวกับคู่สมรส | textarea |  |  |
| cus_survey_coborrower_q11 | String | varchar(64) | NO |  |  | 12. อาชีพ | select |  | opt: cus_survey_coborrower_q11 |
| cus_survey_coborrower_q12 | String | varchar(64) | NO |  |  | 13. ชื่อบริษัท/ชื่อกิจการ | text |  |  |
| cus_survey_coborrower_q13 | String | varchar(64) | NO |  |  | 14. ประเภทธุรกิจของบริษัท/กิจการ | text |  |  |
| cus_survey_coborrower_q14 | String | varchar(64) | NO |  |  | 15. ตำแหน่งงานที่ปัจจุบัน | text |  |  |
| cus_survey_coborrower_q15 | String | varchar(64) | NO |  |  | 16. ทำงานมาแล้วกี่ปีที่ปัจจุบัน | select |  | opt: cus_survey_coborrower_q15 |
| cus_survey_coborrower_q16 | String | varchar(64) | NO |  |  | 17. รายได้/เงินเดือน ต่อเดือน (บาท) | select |  | opt: cus_survey_coborrower_q16 |
| cus_survey_coborrower_q17 | String | varchar(64) | NO |  |  | 18. ค่าใช้จ่ายส่วนตัว (บาท) | select |  | opt: cus_survey_coborrower_q17 |
| cus_survey_coborrower_q17_1 | String | varchar(64) | NO |  |  |     ค่าใช้จ่ายครัวเรือน (บาท) | select |  | opt: cus_survey_coborrower_q17_1 |
| cus_survey_coborrower_q18 | String | varchar(64) | NO |  |  | 19. ปัจจุบันอายุมากหรือน้อยกว่า 60 ปี | radio |  | opt: cus_survey_coborrower_q18 |
| cus_survey_coborrower_q19_1_1 | String | varchar(64) | NO |  |  | 20. เอกสารประกอบการยื่นเรื่อง<br><b>&nbsp;20.1.  กรณีพนักงานบริษัท</b><br>&nbsp;&nbsp;20.1.1. มีหนังสือรับรองการทำงานหรือเงินเดือน/สัญญาว่าจ้าง  | radio |  | opt: cus_survey_coborrower_q19_1_1 |
| cus_survey_coborrower_q19_1_2 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.1.2. มี Pay Slip อย่างน้อย 6 เดือน | radio |  | opt: cus_survey_coborrower_q19_1_2 |
| cus_survey_coborrower_q19_1_3 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.1.3. มีบัญชีธนาคารในชื่อตนเอง อย่างน้อย 6 เดือน | radio |  | opt: cus_survey_coborrower_q19_1_3 |
| cus_survey_coborrower_q19_1_4 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.1.4. เงินเดือนนำฝากหรือโอนเข้าบัญชีธนาคารหรือไม่ | radio |  | opt: cus_survey_coborrower_q19_1_4 |
| cus_survey_coborrower_q19_1_5 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.1.5.  มีการเสียภาษี | radio |  | opt: cus_survey_coborrower_q19_1_5 |
| cus_survey_coborrower_q19_1_6 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.1.6. ได้เงินเกษียณอายุหรือไม่ | radio |  | opt: cus_survey_coborrower_q19_1_6 |
| cus_survey_coborrower_q19_2_1 | String | varchar(64) | NO |  |  | <b>  20.2. เจ้าของกิจการ หรือ อาชีพอิสระ</b><br>&nbsp;&nbsp;20.2.1. มีใบจดทะเบียนการค้า หรือจดทะเบียนธุรกิจในชื่อตนเองหรือไม่ | radio |  | opt: cus_survey_coborrower_q19_2_1 |
| cus_survey_coborrower_q19_2_2 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.2.2. มีงบกำไรขาดทุน หรือบัญชีรายรับรายจ่ายหรือไม่ อย่างน้อย 2 ปี | radio |  | opt: cus_survey_coborrower_q19_2_2 |
| cus_survey_coborrower_q19_2_3 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.2.3. มีบัญชีธนาคารในชื่อบริษัท/ร้านค้าหรือไม่ อย่างน้อย 12 เดือน | radio |  | opt: cus_survey_coborrower_q19_2_3 |
| cus_survey_coborrower_q19_2_3_1 | String | varchar(64) | NO |  |  |    มีบัญชีธนาคารในชื่อตนเองหรือไม่ อย่างน้อย 12 เดือน | radio |  | opt: cus_survey_coborrower_q19_2_3_1 |
| cus_survey_coborrower_q19_2_4 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.2.4. รายได้จากกิจการนำฝากหรือโอนเข้าบัญชีธนาคารหรือไม่ | radio |  | opt: cus_survey_coborrower_q19_2_4 |
| cus_survey_coborrower_q19_2_5 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.2.5. มีการเสียภาษีนามกิจการ/ร้านค้าหรือไม่ | radio |  | opt: cus_survey_coborrower_q19_2_5 |
| cus_survey_coborrower_q19_2_5_1 | String | varchar(64) | NO |  |  |   มีการเสียภาษีนามส่วนตัว | radio |  | opt: cus_survey_coborrower_q19_2_5_1 |
| cus_survey_coborrower_q19_2_6 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.2.6. ได้เงินเกษียณอายุหรือไม่ | radio |  | opt: cus_survey_coborrower_q19_2_6 |
| cus_survey_coborrower_q19_2_7 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.2.7. กิจการเปิดดำเนินการมาไม่น้อยกว่า 2 ปีใช่หรือไม่ | radio |  | opt: cus_survey_coborrower_q19_2_7 |
| cus_survey_coborrower_q19_2_8 | String | varchar(64) | NO |  |  | &nbsp;&nbsp;20.2.8. มีรูปถ่ายร้านค้า 6-7 รูปหรือไม่ | radio |  | opt: cus_survey_coborrower_q19_2_8 |
| cus_foreign_mailing_address | String | text | NO |  |  | ที่อยู่ในต่างประเทศที่ใช้จัดส่งเอกสาร | textarea |  |  |
| cus_contact_person_in_thai | String | varchar(64) | NO |  |  | บุคคลที่สามารถติดต่อได้ในไทย | text |  |  |
| cus_contact_person_in_thai_relate | String | varchar(64) | NO |  |  | ความสัมพันธ์ของลูกค้า | text |  |  |
| cus_contact_person_in_thai_tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์บ้าน | text |  |  |
| cus_contact_person_in_thai_mobile | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์มือถือ | text |  |  |
| cus_foriegn_present_residence | String | text | NO |  |  | ที่อยู่พำนักในต่างประเทศ (บ้าน) | textarea |  |  |
| cus_contact_person_foreign | String | varchar(64) | NO |  |  | บุคคลที่สามารถติดต่อได้ในต่างประเทศ | text |  |  |
| cus_contact_person_foreign_relate | String | varchar(64) | NO |  |  | ความสัมพันธ์ของลูกค้า | text |  |  |
| cus_contact_person_foreign_tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์บ้าน | text |  |  |
| cus_contact_person_foreign_mobile | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์มือถือ | text |  |  |
| cus_coborrower_contact_person_in_thai | String | varchar(64) | NO |  |  | ผู้กู้ร่วม/ผู้อ้างอิงในไทย | text |  |  |
| cus_coborrower_contact_person_in_thai_relate | String | varchar(64) | NO |  |  | ความสัมพันธ์ของลูกค้า | text |  |  |
| cus_coborrower_contact_person_in_thai_tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์บ้าน | text |  |  |
| cus_coborrower_contact_person_in_thai_mobile | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์มือถือ | text |  |  |
| cus_loan_amount_inform | Integer | decimal(10,0) | YES | 0 |  | ผลวงเงินวิเคราะห์ที่แจ้งลูกค้า (บาท) | textNumber |  |  |
| cus_loan_result_from | String | varchar(64) | NO |  |  | ผลวงเงินเบื้องต้นจาก | text |  |  |
| cus_loan_year_inform | String | varchar(64) | NO |  |  | จำนวนปีกู้สูงสดที่แจ้งลูกค้า | text |  |  |
| cus_loan_inform_date | Date | date | NO |  |  | วันที่แจ้งผลลูกค้า | textDate |  |  |
| cus_loan_need | String | text | NO |  |  | ความต้องการในการดำเนินเรื่องกู้จริง | textarea |  |  |
| cus_loan_have_relate_for_coborrower | String | text | NO |  |  | มีญาติในไทยที่สามารถเป็นผู้กู้ร่วม/ผู้กู้อ้างอิง หรือไม่ | textarea |  |  |
| cus_property_interest_visit | String | varchar(64) | NO |  |  | เคยไปดูโครงการที่ไหนมาบ้างแล้วหรือยัง | radio |  | opt: cus_property_interest_visit |
| cus_property_interest_have | String | varchar(64) | NO |  |  | มีโครงการที่สนใจหรือชอบแล้วหรือไม่ | radio |  | opt: cus_property_interest_have |
| cus_property_interest_project | String | varchar(64) | NO |  |  | ชื่อโครงการทรัพย์ที่สนใจ (หากมี) | text |  |  |
| cus_property_interest_district | String | varchar(64) | NO |  |  | เขต/อำเภอ ทรัพย์ที่สนใจ | text |  |  |
| cus_property_interest_province | String | varchar(64) | YES |  |  | จังหวัด ทรัพย์ที่สนใจ | text |  |  |
| cus_property_interest_project_reason | String | text | NO |  |  | สาเหตุที่ต้องการโครงการนี้ | textarea |  |  |
| cus_property_interest_project_pros | String | text | NO |  |  | จุดเด่นที่สนใจโครงการนี้ | textarea |  |  |
| cus_property_interest_project_contact | String | varchar(64) | NO |  |  | ผู้ติดต่อของโครงการ (กรณีคุยแล้ว) | text |  |  |
| cus_property_interest_type | String | varchar(64) | NO |  |  | ประเภททรัพย์ | text |  |  |
| cus_property_interest_price | String | varchar(64) | NO |  |  | ราคาโดยประมาณ | text |  |  |
| cus_property_interest_data | String | varchar(64) | NO |  |  | ลักษณะทรัพย์ | select |  | opt: cus_property_interest_data |
| cus_property_interest_status | String | text | NO |  |  | สถานะของทรัพย์ที่ต้องการ | textarea |  |  |
| cus_property_interest_finish_year | String | varchar(64) | NO |  |  | ทรัพย์ที่สนใจสร้างเสร็จภายใน (ปี) | text |  |  |
| cus_property_interest_finish_month | String | varchar(64) | NO |  |  | ทรัพย์ที่สนใจสร้างเสร็จภายใน (เดือน) | select |  | opt: cus_property_interest_finish_month |
| cus_property_interest_description | String | text | NO |  |  | อธิบายข้อมูลทรัพย์ที่สนใจ | textareamid |  |  |
| cus_property_interest_remark | String | text | NO |  |  | ความต้องการอื่นๆ | textareamid |  |  |
| cus_property_interest_bedroom | String | varchar(64) | NO |  |  | จำนวนห้องนอน | text |  |  |
| cus_property_interest_toilet | String | varchar(64) | NO |  |  | จำนวนห้องน้ำ | text |  |  |
| cus_property_interest_land | String | varchar(64) | NO |  |  | ขนาดที่ดิน (ตร.วา) | text |  |  |
| cus_property_interest_area | String | varchar(64) | NO |  |  | ขนาดพื้นที่ใช้สอย (ตร.เมตร) | text |  |  |
| cus_property_interest_objective | String | text | NO |  |  | วัตถุประสงค์การพักอาศัย | textarea |  |  |
| cus_property_interest_require | String | text | NO |  |  | หมายเหตุประกอบการหาทรัพย์ | textareamid |  |  |
| cus_property_interest_near_place | String | varchar(64) | NO |  |  | <b>ด้าน Location</b><br>1. สถานที่ใกล้เคียงที่ต้องการ | text |  |  |
| cus_property_interest_near_place_objective | String | text | NO |  |  | 1. วัตถุประสงค์ | textarea |  |  |
| cus_property_interest_near_place2 | String | varchar(64) | NO |  |  | 2. สถานที่ใกล้เคียงที่ต้องการ | text |  |  |
| cus_property_interest_near_place_objective2 | String | text | NO |  |  | 2. วัตถุประสงค์ | textarea |  |  |
| cus_property_interest_near_place3 | String | varchar(64) | NO |  |  | 3. สถานที่ใกล้เคียงที่ต้องการ | text |  |  |
| cus_property_interest_near_place_objective3 | String | text | NO |  |  | 3. วัตถุประสงค์ | textarea |  |  |
| cus_property_interest_number_of_resident | String | varchar(64) | NO |  |  | <b>ด้านข้อมูลเกี่ยวกับลูกค้า</b><br>1. จำนวนผู้พักอาศัย | text |  |  |
| cus_property_interest_decision | String | varchar(64) | NO |  |  | 2. ผู้มีอำนาจตัดสินใจ | text |  |  |
| cus_property_interest_codecision | String | varchar(64) | NO |  |  | 3. ผู้มีส่วนร่วมในการตัดสินใจ | text |  |  |
| cus_province_residence | String | varchar(64) | NO |  |  | 4. ลูกค้าเป็นคนจังหวัด | text |  |  |
| cus_province_birthplace | String | varchar(64) | NO |  |  | 5. สถานที่เกิดอยู่จังหวัดใน | text |  |  |
| cus_province_vocation | String | varchar(64) | NO |  |  | 6. เวลามาเมืองไทยพักอาศัยอยู่ที่ | text |  |  |
| cus_property_contact_tel | String | varchar(64) | NO |  |  | 7. เบอร์โทรบุคคลอ้างอิง | text |  |  |
| cus_property_interest_contact_relate | String | varchar(64) | NO |  |  | 8. ความสัมพันธ์ | text |  |  |
| cus_property_interest_factor_choose | String | text | NO |  |  | 9. ปัจจัยในการตัดสินใจเลือกทรัพย์ | textarea |  |  |
| cus_loan_require_amount_after_analyst | Integer | decimal(10,0) | NO | 0 |  | 10. วงเงินที่ต้องการขอกู้หลังทราบผลวิเคราะห์เบื้องต้น | textNumber |  |  |
| cus_property_interest_max_down_amount | Integer | decimal(10,0) | NO | 0 |  | ความสามารถจ่าย Down สูงสุด (บาท) | textNumber |  |  |
| cus_property_interest_reserve_amount | Integer | decimal(10,0) | NO | 0 |  | เงินสำรองที่เตรียมไว้ในการซื้อทรัพย์ (บาท) | textNumber |  |  |
| cus_property_summary_result | String | varchar(64) | NO |  |  | ผลสรุปการจัดหาทรัพย์ | radio |  | opt: cus_property_summary_result |
| cus_property_summary_date | Date | date | NO |  |  | วันที่ปิดการเสนอทรัพย์ | textDate |  |  |
| cus_property_summary_remark | String | text | NO |  |  | รายละเอียดผลสรุป | textareamid |  |  |
| doc_contact_success_call | String | varchar(64) | NO |  |  | Success Call | select |  | opt: doc_contact_success_call |
| doc_contact_type | String | varchar(64) | NO |  |  | ประเภทการติดต่อ | select |  | opt: doc_contact_type |
| doc_contact_interest_status | String | varchar(64) | NO |  |  | สถานะความสนใจ | select |  | opt: doc_contact_interest_status |
| doc_contact_detail | String | text | NO |  |  | รายละเอียดการติดต่อ | textareamid |  |  |
| doc_contact_nextstep | String | text | NO |  |  | Next Step | textareamid |  |  |
| doc_contact_last_status | String | text | NO |  |  | สถานะลูกค้าล่าสุด  | textareamid |  |  |
| doc_contact_cancel_to_contact | String | varchar(64) | NO |  |  | ยกเลิกการติดต่อลูกค้า | radio |  | opt: doc_contact_cancel_to_contact |
| doc_contact_preparation_date | Date | date | NO |  |  | Preparation Date | textDate |  |  |
| doc_contact_preparation_time | Time | time | NO |  |  | Preparation Time | textTimeHMS |  |  |
| doc_contact_research_date | Date | date | NO |  |  | วันที่เริ่มวิจัย | textDate |  |  |
| doc_contact_pay_fee_date | Date | date | NO |  |  | วันที่เก็บ App Fee | textDate |  |  |
| doc_contact_last_contact_date | Date | date | NO |  |  | ติดต่อวันที่ล่าสุด | labelDate |  |  |
| doc_contact_first_contact_date | Date | date | NO |  |  | วันที่ติดต่อครั้งแรก | labelDate |  |  |
| doc_contact_actual_call_date | Date | date | NO |  |  | Actual Date Call | textDate |  |  |
| doc_contact_actual_call_time | Time | time | NO |  |  | Actual Time Call | textTimeHMS |  |  |
| cus_doc_attach_file1 | String | varchar(64) | NO |  |  | 1.1 เอกสารแนบ | upload |  |  |
| downloadcus_doc_attach_file1 | String | varchar(64) | NO |  |  | download1.1 เอกสารแนบ / download | downloadfromupload |  | opt: downloadcus_doc_attach_file1 |
| cus_doc_attach_type1 | String | varchar(64) | NO |  |  | 1.2 ชื่อแบบฟอร์ม | select |  | opt: cus_doc_attach_type1 |
| cus_doc_attach_description1 | String | varchar(64) | NO |  |  | 1.3 คำอธิบาย | text |  |  |
| cus_doc_attach_file2 | String | varchar(64) | NO |  |  | 2.1 เอกสารแนบ | upload |  |  |
| downloadcus_doc_attach_file2 | String | varchar(64) | NO |  |  | download2.1 เอกสารแนบ / download | downloadfromupload |  | opt: downloadcus_doc_attach_file2 |
| cus_doc_attach_type2 | String | varchar(64) | NO |  |  | 2.2 ชื่อแบบฟอร์ม | select |  | opt: cus_doc_attach_type2 |
| cus_doc_attach_description2 | String | varchar(64) | NO |  |  | 2.3 คำอธิบาย | text |  |  |
| cus_doc_attach_file3 | String | varchar(64) | NO |  |  | 3.1 เอกสารแนบ | upload |  |  |
| downloadcus_doc_attach_file3 | String | varchar(64) | NO |  |  | download3.1 เอกสารแนบ / download | downloadfromupload |  | opt: downloadcus_doc_attach_file3 |
| cus_doc_attach_type3 | String | varchar(64) | NO |  |  | 3.2 ชื่อแบบฟอร์ม | select |  | opt: cus_doc_attach_type3 |
| cus_doc_attach_description3 | String | varchar(64) | NO |  |  | 3.3 คำอธิบาย | text |  |  |
| cus_doc_attach_file4 | String | varchar(64) | NO |  |  | 4.1 เอกสารแนบ | upload |  |  |
| downloadcus_doc_attach_file4 | String | varchar(64) | NO |  |  | download4.1 เอกสารแนบ / download | downloadfromupload |  | opt: downloadcus_doc_attach_file4 |
| cus_doc_attach_type4 | String | varchar(64) | NO |  |  | 4.2 ชื่อแบบฟอร์ม | select |  | opt: cus_doc_attach_type4 |
| cus_doc_attach_description4 | String | varchar(64) | NO |  |  | 4.3 คำอธิบาย | text |  |  |
| cus_crm_crm_code | String | varchar(64) | NO |  |  | รหัสลูกค้า CRM | text |  |  |
| cus_crm_coupon_code | String | varchar(64) | NO |  |  | Coupon Code | text |  |  |
| cus_crm_borrower_name | String | varchar(64) | NO |  |  | ชื่อนามสกุลผู้กู้หลัก | text |  |  |
| cus_crm_borrower_idcard_passport_no | String | varchar(64) | NO |  |  | เลขที่บัตรประชาชน/Passport No | text |  |  |
| cus_crm_borrower_thai_permanent_address | String | text | NO |  |  | ที่อยู่ตามทะเบียนบ้านในไทย (ผู้กู้คนไทย) | textarea |  |  |
| cus_crm_payment_type | String | varchar(64) | NO |  |  | ประเภทการชำระ | select |  | opt: cus_crm_payment_type |
| cus_crm_coborrower_name | String | text | NO |  |  | ชื่อนามสกุลผู้กู้ร่วม (ถ้ามี) | textarea |  |  |
| cus_crm_coborrower_country | String | text | NO |  |  | ประเทศ | textarea |  |  |
| cus_crm_coborrower_idcard_passport_no | String | text | NO |  |  | เลขที่บัตรประชาชน/Passport No | textarea |  |  |
| cus_crm_coborrower_thai_permanent_address | String | text | NO |  |  | ที่อยู่ตามทะเบียนบ้านในไทย (ผู้กู้ร่วมคนไทย) | textarea |  |  |
| cus_crm_coborrower_relate | String | text | NO |  |  | ความสัมพันธ์กับผู้กู้หลัก | textarea |  |  |
| cus_crm_coborrower_tel | String | text | NO |  |  | เบอร์โทรศัพท์บ้าน | textarea |  |  |
| cus_crm_coborrower_mobile | String | text | NO |  |  | เบอร์มือถือ | textarea |  |  |
| cus_crm_other_tel1 | String | varchar(64) | NO |  |  | เบอร์ติดต่ออื่น ๆ 1 | text |  |  |
| cus_crm_other_tel1_remark | String | varchar(64) | NO |  |  | หมายเหตุ 1 | text |  |  |
| cus_crm_other_tel2 | String | varchar(64) | NO |  |  | เบอร์ติดต่ออื่น ๆ 2 | text |  |  |
| cus_crm_other_tel2_remark | String | varchar(64) | NO |  |  | หมายเหตุ 2 | text |  |  |
| cus_crm_other_tel3 | String | varchar(64) | NO |  |  | เบอร์ติดต่ออื่น ๆ 3 | text |  |  |
| cus_crm_other_tel3_remark | String | varchar(64) | NO |  |  | หมายเหตุ 3 | text |  |  |
| cus_crm_other_email | String | text | NO |  |  | Email อื่น ๆ | textarea |  |  |
| cus_crm_occupation | String | varchar(64) | NO |  |  | อาชีพ | text |  |  |
| cus_crm_position | String | varchar(64) | NO |  |  | ตำแหน่ง | text |  |  |
| cus_crm_workplace_name | String | varchar(64) | NO |  |  | ชื่อบริษัท/กิจการ | text |  |  |
| cus_crm_workplace_address | String | text | NO |  |  | ที่อยู่ที่ทำงานในต่างประเทศ | textarea |  |  |
| cus_crm_workplace_tel | String | varchar(64) | NO |  |  | เบอร์โทรที่ทำงาน | text |  |  |
| cus_crm_reference_workplace_person | String | varchar(64) | NO |  |  | <b>Reference Person ในต่างประเทศ</b><br>หัวหน้างาน/นายจ้าง/HR ในต่างประเทศ | text |  |  |
| cus_crm_reference_workplace_relate | String | varchar(64) | NO |  |  | ความสัมพันธ์ลูกค้า | text |  |  |
| cus_crm_reference_workplace_tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์บ้าน | text |  |  |
| cus_crm_reference_workplace_mobile | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์มือถือ | text |  |  |
| cus_crm_reference_workplace_email | String | varchar(64) | NO |  |  | Email | text |  |  |
| cus_crm_reference_workplace_address | String | text | NO |  |  | ที่อยู่ | textarea |  |  |
| cus_crm_reference_foriegn_person | String | varchar(64) | NO |  |  | บุคคลที่สามารถติดต่อในต่างประเทศ | text |  |  |
| cus_crm_reference_foriegn_relate | String | varchar(64) | NO |  |  | ความสัมพันธ์ของลูกค้า | text |  |  |
| cus_crm_reference_foriegn_tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์บ้าน | text |  |  |
| cus_crm_reference_foriegn_mobile | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์มือถือ | text |  |  |
| cus_crm_reference_foriegn_email | String | varchar(64) | NO |  |  | Email | text |  |  |
| cus_crm_reference_foriegn_address | String | text | NO |  |  | ที่อยู่ | textarea |  |  |
| cus_crm_reference_family_person | String | varchar(64) | NO |  |  | <b>Reference Person ในไทย</b><br>บุคคลในครอบครัวในไทย | text |  |  |
| cus_crm_reference_family_relate | String | varchar(64) | NO |  |  | ความสัมพันธ์ของลูกค้า | text |  |  |
| cus_crm_reference_family_tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์บ้าน | text |  |  |
| cus_crm_reference_family_mobile | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์มือถือ | text |  |  |
| cus_crm_reference_family_email | String | varchar(64) | NO |  |  | Email | text |  |  |
| cus_crm_reference_family_address | String | text | NO |  |  | ที่อยู่ | textarea |  |  |
| cus_crm_reference_thai_person | String | varchar(64) | NO |  |  | บุคคลที่สามารถติดต่อได้ในไทย | text |  |  |
| cus_crm_reference_thai_relate | String | varchar(64) | NO |  |  | ความสัมพันธ์ของลูกค้า | text |  |  |
| cus_crm_reference_thai_tel | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์บ้าน | text |  |  |
| cus_crm_reference_thai_mobile | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์มือถือ | text |  |  |
| cus_crm_reference_thai_email | String | varchar(64) | NO |  |  | Email | text |  |  |
| cus_crm_reference_thai_address | String | text | NO |  |  | ที่อยู่ | textarea |  |  |
| cus_crm_collateral_address | String | text | NO |  |  | <b>ข้อมูลหลักทรัพย์ค้ำประกัน และผู้อยู่อาศัย</b><br>ที่ตั้งหลักทรัพย์ | textarea |  |  |
| cus_crm_collateral_type | String | varchar(64) | NO |  |  | ประเภทหลักทรัพย์ | text |  |  |
| cus_crm_collateral_title_deeds | String | varchar(64) | NO |  |  | โฉนดที่ดิน/นส3ก เลขที่ | text |  |  |
| cus_crm_collateral_map_sheet_number | String | varchar(64) | NO |  |  | ระวางทีดินเลขที่ | text |  |  |
| cus_crm_collateral_remark | String | text | NO |  |  | หมายเหตุ | textarea |  |  |
| cus_crm_collateral_have_resident | String | varchar(64) | NO |  |  | มีผู้พักอาศัย | text |  |  |
| cus_crm_collateral_number_of_resident | String | varchar(64) | NO |  |  | จำนวนผู้พักอาศัย | text |  |  |
| cus_crm_collateral_resident1_name | String | varchar(64) | NO |  |  | ชื่อผู้พักอาศัย 1 | text |  |  |
| cus_crm_collateral_resident1_relate | String | varchar(64) | NO |  |  | ความสัมพันธ์กับลูกค้า | text |  |  |
| cus_crm_collateral_resident1_tel | String | varchar(64) | NO |  |  | เบอร์บ้าน | text |  |  |
| cus_crm_collateral_resident1_mobile | String | varchar(64) | NO |  |  | เบอร์มือถือ | text |  |  |
| cus_crm_collateral_resident2_name | String | varchar(64) | NO |  |  | ชื่อผู้พักอาศัย 2 | text |  |  |
| cus_crm_collateral_resident2_relate | String | varchar(64) | NO |  |  | ความสัมพันธ์กับลูกค้า | text |  |  |
| cus_crm_collateral_resident2_tel | String | varchar(64) | NO |  |  | เบอร์บ้าน | text |  |  |
| cus_crm_collateral_resident2_mobile | String | varchar(64) | NO |  |  | เบอร์มือถือ | text |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | text |  |  |
| cus_sourcesID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_sourcesCode | String | varchar(64) | NO |  |  | รหัสแหล่งที่มาของลูกค้า / Code | labelTextL |  |  |
| cus_sourcesName | String | varchar(64) | NO |  |  | ชื่อแหล่งที่มาของลูกค้า / Name | labelTextL |  |  |
| cus_sale_surID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_sale_surCode | String | varchar(64) | NO |  |  | ผู้วิจัย | text |  |  |
| cus_sale_surName | String | varchar(64) | NO |  |  |  |  |  |  |
| cus_csID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_csCode | String | varchar(64) | NO |  |  | รหัสผู้รับผิดชอบ / Code | labelTextL |  |  |
| cus_csName | String | varchar(64) | NO |  |  | ชื่อผู้รับผิดชอบ / Name | labelTextL |  |  |
| cus_sale_conID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_sale_conCode | String | varchar(64) | NO |  |  | ผู้ติดต่อขณะนี้ | text |  |  |
| cus_sale_conName | String | varchar(64) | NO |  |  |  |  |  |  |
| cus_loan_infom_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_loan_infom_byCode | String | varchar(64) | NO |  |  | ผู้แจ้งผล | text |  |  |
| cus_loan_infom_byName | String | varchar(64) | NO |  |  |  |  |  |  |
| doc_contact_stepcontactID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| doc_contact_stepcontactCode | String | varchar(64) | NO |  |  | รหัสขั้นตอน / Code | labelTextL |  |  |
| doc_contact_stepcontactName | String | varchar(64) | NO |  |  | ชื่อขั้นตอน / Name | labelTextL |  |  |
| doc_contact_type_callID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| doc_contact_type_callCode | String | varchar(64) | NO |  |  | Type Call | text |  |  |
| doc_contact_type_callName | String | varchar(64) | NO |  |  |  |  |  |  |
| cus_crm_payment_bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_crm_payment_bankCode | String | varchar(64) | NO |  |  | ธนาคารที่รับชำระ | text |  |  |
| cus_crm_payment_bankName | String | varchar(64) | NO |  |  |  |  |  |  |
| doc_contact_stepprocessID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| doc_contact_stepprocessCode | String | varchar(64) | NO |  |  | รหัสกลุ่มขั้นตอน / Code | labelTextL |  |  |
| doc_contact_stepprocessName | String | varchar(64) | NO |  |  | ชื่อกลุ่มขั้นตอน / Name | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `CUS_CRM_PAYMENT_BANK` varchar(64), `MODIFIEDTIMESTAMP` timestamp

### ReminderItem — `formcontactinterformcontactinterreminderitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remind_date | Date | date | NO |  |  | วันที่แจ้งเตือน | labelDate |  |  |
| remind_time | Time | time | NO |  |  | เวลาแจ้งเตือน | eba_textTimeHMS |  |  |
| subject | String | varchar(64) | NO |  |  | ห้วข้อแจ้งเตือน | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | labelText |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| recipientID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| recipientCode | String | varchar(64) | NO |  |  | ผู้ได้รับแจ้งเตือน | labelText |  |  |
| recipientName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `FORMCONTACTINTERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE FORMCONTACTINTER_UIL(FORMCONTACTINTERID
,DETAILORDERNO
) · UNIQUE PRIMARY(FORMCONTACTINTERID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Formcontactintercus_crm_workplace_tel(){_setValue_From_Field('cus_crm_workplace_tel', FURMULA);}

function Formcontactintercus_crm_reference_family_email(){_setValue_From_Field('cus_crm_reference_family_email', FURMULA);}

function Formcontactintercus_crm_workplace_telconstrain(){if(CONSTRAIN){removeConstrainError('cus_crm_workplace_tel','CONSTRAIN');}else{addConstrainError('cus_crm_workplace_tel','CONSTRAIN');}}

function Formcontactintercus_crm_reference_family_emailconstrain(){if(CONSTRAIN){removeConstrainError('cus_crm_reference_family_email','CONSTRAIN');}else{addConstrainError('cus_crm_reference_family_email','CONSTRAIN');}}

function recal(field) {if(field=='all'){try {Formcontactintercus_crm_workplace_tel(); }catch(Exception){}try {Formcontactintercus_crm_reference_family_email(); }catch(Exception){}} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
Formcontactintercus_crm_workplace_telconstrain();Formcontactintercus_crm_reference_family_emailconstrain();}
 function viewConstain() {
}

function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Formcontactinter
  standard
    states
    task-list
  business-document name=Formcontactinter type=Formcontactinter version=1
    validation enable=true end-date=unbound start-date=16/08/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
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
    init-attribute
      init-attribute-member businessdocument-from=Surveyquestionsinter data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Surveyquestionsinter item-from=Master
        attribute data-from=cus_name_sale data-to=cus_name_sale_sur data-type=java.lang.String isGroup=false
        attribute data-to=cus_name_sale_con data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        predefine-mappings
          predefine-mapping ⇒ FORM_INTER_SET_CURRENUSER
    init-attribute
      init-attribute-member businessdocument-from=Formcontactinter data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Formcontactinter item-from=Master
        attribute data-to=txDate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=confirmTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=approveTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=mlastcontact data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=docpreparationdate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=docpreparationtime data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=doctimebegin data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=doctimefinish data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=docactualdatcall data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=doccontactactualtimecall data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=internal_name_require data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=internal_detail data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=internal_remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=doctime data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=cus_name_sale_conCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=cus_name_sale_conName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ FORM_INTER_SET_CURRENUSER
          predefine-mapping ⇒ CRM_SET_FORMCONTACTINTER_FORM_CUSTOMER
    states
    hidden
      attribute-member data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel
        attribute hiddentype=hide name=mstatus
        attribute hiddentype=hide name=msuccess
        attribute hiddentype=hide name=mcancel
        attribute hiddentype=hide name=mdateresearch
        attribute hiddentype=hide name=mdategetmoney
        attribute hiddentype=hide name=mlastcontact
        attribute hiddentype=hide name=docpreparationtime
        attribute hiddentype=hide name=doctimebegin
        attribute hiddentype=hide name=doctimefinish
        attribute hiddentype=hide name=docactualdatcall
        attribute hiddentype=hide name=doccontactactualtimecall
  business-document name=CUS_CONTACT type=CUS_CONTACT version=1
    validation enable=true end-date=unbound start-date=16/08/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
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
    init-attribute
      init-attribute-member businessdocument-from=Surveyquestionsinter data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Surveyquestionsinter item-from=Master
        attribute data-from=cus_name_sale data-to=cus_name_sale_sur data-type=java.lang.String isGroup=false
        attribute data-to=cus_name_sale_con data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        predefine-mappings
          predefine-mapping ⇒ FORM_INTER_SET_CURRENUSER
    init-attribute
      init-attribute-member businessdocument-from=Formcontactinter data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Formcontactinter item-from=Master
        attribute data-to=txDate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=confirmTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=approveTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=mlastcontact data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=docpreparationdate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=docpreparationtime data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=doctimebegin data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=doctimefinish data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=docactualdatcall data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=doccontactactualtimecall data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=internal_name_require data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=internal_detail data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=internal_remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=doctime data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=cus_name_sale_conCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=cus_name_sale_conName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ FORM_INTER_SET_CURRENUSER
          predefine-mapping ⇒ CRM_SET_FORMCONTACTINTER_FORM_CUSTOMER
    init-attribute
      init-attribute-member businessdocument-from=CUS_FORM data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-to=txDate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=confirmTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=approveTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=doc_createtime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-from=cus_code data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=doc_createbyCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=doc_createbyName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_CUSCONTACT_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    states
    hidden
      attribute-member data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=cus_crm_crm_code
        attribute hiddentype=hide name=cus_crm_coupon_code
        attribute hiddentype=hide name=cus_crm_borrower_name
        attribute hiddentype=hide name=cus_crm_borrower_idcard_passport_no
        attribute hiddentype=hide name=cus_crm_borrower_thai_permanent_address
        attribute hiddentype=hide name=cus_crm_payment_type
        attribute hiddentype=hide name=cus_crm_payment_bank
        attribute hiddentype=hide name=cus_crm_coborrower_name
        attribute hiddentype=hide name=cus_crm_coborrower_country
        attribute hiddentype=hide name=cus_crm_coborrower_idcard_passport_no
        attribute hiddentype=hide name=cus_crm_coborrower_thai_permanent_address
        attribute hiddentype=hide name=cus_crm_coborrower_relate
        attribute hiddentype=hide name=cus_crm_coborrower_tel
        attribute hiddentype=hide name=cus_crm_coborrower_mobile
        attribute hiddentype=hide name=cus_crm_comfort_time_callback
        attribute hiddentype=hide name=cus_crm_mobile_1
        attribute hiddentype=hide name=cus_crm_mobile_2
        attribute hiddentype=hide name=cus_crm_mobile_3
        attribute hiddentype=hide name=cus_crm_tel_1
        attribute hiddentype=hide name=cus_crm_tel_2
        attribute hiddentype=hide name=cus_crm_tel_3
        attribute hiddentype=hide name=cus_crm_other_tel1
        attribute hiddentype=hide name=cus_crm_other_tel1_remark
        attribute hiddentype=hide name=cus_crm_other_tel2
        attribute hiddentype=hide name=cus_crm_other_tel2_remark
        attribute hiddentype=hide name=cus_crm_other_tel3
        attribute hiddentype=hide name=cus_crm_other_tel3_remark
        attribute hiddentype=hide name=cus_crm_email
        attribute hiddentype=hide name=cus_crm_facebook
        attribute hiddentype=hide name=cus_crm_line_id
        attribute hiddentype=hide name=cus_crm_fax
        attribute hiddentype=hide name=cus_crm_other_email
        attribute hiddentype=hide name=cus_crm_foriegn_mailling_address
        attribute hiddentype=hide name=cus_crm_foriegn_present_residence
        attribute hiddentype=hide name=cus_crm_occupation
        attribute hiddentype=hide name=cus_crm_position
        attribute hiddentype=hide name=cus_crm_workplace_name
        attribute hiddentype=hide name=cus_crm_workplace_address
        attribute hiddentype=hide name=cus_crm_workplace_tel
        attribute hiddentype=hide name=cus_crm_reference_workplace_person
        attribute hiddentype=hide name=cus_crm_reference_workplace_relate
        attribute hiddentype=hide name=cus_crm_reference_workplace_tel
        attribute hiddentype=hide name=cus_crm_reference_workplace_mobile
        attribute hiddentype=hide name=cus_crm_reference_workplace_email
        attribute hiddentype=hide name=cus_crm_reference_workplace_address
        attribute hiddentype=hide name=cus_crm_reference_foriegn_person
        attribute hiddentype=hide name=cus_crm_reference_foriegn_relate
        attribute hiddentype=hide name=cus_crm_reference_foriegn_tel
        attribute hiddentype=hide name=cus_crm_reference_foriegn_mobile
        attribute hiddentype=hide name=cus_crm_reference_foriegn_email
        attribute hiddentype=hide name=cus_crm_reference_foriegn_address
        attribute hiddentype=hide name=cus_crm_reference_family_person
        attribute hiddentype=hide name=cus_crm_reference_family_relate
        attribute hiddentype=hide name=cus_crm_reference_family_tel
        attribute hiddentype=hide name=cus_crm_reference_family_mobile
        attribute hiddentype=hide name=cus_crm_reference_family_email
        attribute hiddentype=hide name=cus_crm_reference_family_address
        attribute hiddentype=hide name=cus_crm_reference_thai_person
        attribute hiddentype=hide name=cus_crm_reference_thai_relate
        attribute hiddentype=hide name=cus_crm_reference_thai_tel
        attribute hiddentype=hide name=cus_crm_reference_thai_mobile
        attribute hiddentype=hide name=cus_crm_reference_thai_email
        attribute hiddentype=hide name=cus_crm_reference_thai_address
        attribute hiddentype=hide name=cus_crm_collateral_address
        attribute hiddentype=hide name=cus_crm_collateral_type
        attribute hiddentype=hide name=cus_crm_collateral_title_deeds
        attribute hiddentype=hide name=cus_crm_collateral_map_sheet_number
        attribute hiddentype=hide name=cus_crm_collateral_remark
        attribute hiddentype=hide name=cus_crm_collateral_have_resident
        attribute hiddentype=hide name=cus_crm_collateral_number_of_resident
        attribute hiddentype=hide name=cus_crm_collateral_resident1_name
        attribute hiddentype=hide name=cus_crm_collateral_resident1_relate
        attribute hiddentype=hide name=cus_crm_collateral_resident1_tel
        attribute hiddentype=hide name=cus_crm_collateral_resident1_mobile
        attribute hiddentype=hide name=cus_crm_collateral_resident2_name
        attribute hiddentype=hide name=cus_crm_collateral_resident2_relate
        attribute hiddentype=hide name=cus_crm_collateral_resident2_tel
        attribute hiddentype=hide name=cus_crm_collateral_resident2_mobile
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=doc_createtime
        attribute hiddentype=hide name=doc_createbyID
        attribute hiddentype=hide name=doc_createbyCode
        attribute hiddentype=hide name=doc_createbyName
        attributes class-name=red.inf.formcontactinter.formcontactinter.FormcontactinterProjectSubmitItemModel name=ProjectSubmitItem
        attributes class-name=red.inf.formcontactinter.formcontactinter.FormcontactinterContractItemModel name=ContractItem
  business-document name=CUS_CRM type=CUS_CRM version=1
    validation enable=true end-date=unbound start-date=16/08/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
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
    init-attribute
      init-attribute-member businessdocument-from=Surveyquestionsinter data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Surveyquestionsinter item-from=Master
        attribute data-from=cus_name_sale data-to=cus_name_sale_sur data-type=java.lang.String isGroup=false
        attribute data-to=cus_name_sale_con data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        predefine-mappings
          predefine-mapping ⇒ FORM_INTER_SET_CURRENUSER
    init-attribute
      init-attribute-member businessdocument-from=Formcontactinter data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Formcontactinter item-from=Master
        attribute data-to=txDate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=confirmTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=approveTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=mlastcontact data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=docpreparationdate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=docpreparationtime data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=doctimebegin data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=doctimefinish data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=docactualdatcall data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=doccontactactualtimecall data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=internal_name_require data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=internal_detail data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=internal_remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=doctime data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=cus_name_sale_conCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=cus_name_sale_conName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ FORM_INTER_SET_CURRENUSER
          predefine-mapping ⇒ CRM_SET_FORMCONTACTINTER_FORM_CUSTOMER
    states
    hidden
      attribute-member data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=doc_createtime
        attribute hiddentype=hide name=doc_createbyID
        attribute hiddentype=hide name=doc_createbyCode
        attribute hiddentype=hide name=doc_createbyName
        attributes class-name=red.inf.formcontactinter.formcontactinter.FormcontactinterProjectSubmitItemModel name=ProjectSubmitItem
        attributes class-name=red.inf.formcontactinter.formcontactinter.FormcontactinterContractItemModel name=ContractItem
  business-document name=CC type=CC version=1
    validation enable=true end-date=unbound start-date=16/08/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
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
    init-attribute
      init-attribute-member businessdocument-from=Surveyquestionsinter data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Surveyquestionsinter item-from=Master
        attribute data-from=cus_name_sale data-to=cus_name_sale_sur data-type=java.lang.String isGroup=false
        attribute data-to=cus_name_sale_con data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        predefine-mappings
          predefine-mapping ⇒ FORM_INTER_SET_CURRENUSER
    init-attribute
      init-attribute-member businessdocument-from=Formcontactinter data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Formcontactinter item-from=Master
        attribute data-to=txDate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=confirmTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=approveTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=mlastcontact data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=docpreparationdate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=docpreparationtime data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=doctimebegin data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=doctimefinish data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=docactualdatcall data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=doccontactactualtimecall data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=internal_name_require data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=internal_detail data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=internal_remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=doctime data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=cus_name_sale_conCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=cus_name_sale_conName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ FORM_INTER_SET_CURRENUSER
          predefine-mapping ⇒ CRM_SET_FORMCONTACTINTER_FORM_CUSTOMER
    init-attribute
      init-attribute-member businessdocument-from=CUS_FORM data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-to=txDate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=confirmTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=approveTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=doc_createtime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-from=cus_code data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=doc_createbyCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=doc_createbyName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_CUSCONTACT_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    init-attribute
      init-attribute-member businessdocument-from=CS data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=cus_sale_conCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=cus_sale_conName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_CUSCONTACT_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    states
    hidden
      attribute-member data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel
        attribute hiddentype=hide name=ID
        attribute hiddentype=hide name=activityID
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=txNo
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=isConfirm
        attribute hiddentype=hide name=confirmBy
        attribute hiddentype=hide name=confirmTime
        attribute hiddentype=hide name=isApprove
        attribute hiddentype=hide name=approveBy
        attribute hiddentype=hide name=approveTime
        attribute hiddentype=hide name=cus_crm_crm_code
        attribute hiddentype=hide name=cus_crm_coupon_code
        attribute hiddentype=hide name=cus_crm_borrower_name
        attribute hiddentype=hide name=cus_crm_borrower_idcard_passport_no
        attribute hiddentype=hide name=cus_crm_borrower_thai_permanent_address
        attribute hiddentype=hide name=cus_crm_payment_type
        attribute hiddentype=hide name=cus_crm_payment_bank
        attribute hiddentype=hide name=cus_crm_coborrower_name
        attribute hiddentype=hide name=cus_crm_coborrower_country
        attribute hiddentype=hide name=cus_crm_coborrower_idcard_passport_no
        attribute hiddentype=hide name=cus_crm_coborrower_thai_permanent_address
        attribute hiddentype=hide name=cus_crm_coborrower_relate
        attribute hiddentype=hide name=cus_crm_coborrower_tel
        attribute hiddentype=hide name=cus_crm_coborrower_mobile
        attribute hiddentype=hide name=cus_crm_other_tel1
        attribute hiddentype=hide name=cus_crm_other_tel1_remark
        attribute hiddentype=hide name=cus_crm_other_tel2
        attribute hiddentype=hide name=cus_crm_other_tel2_remark
        attribute hiddentype=hide name=cus_crm_other_tel3
        attribute hiddentype=hide name=cus_crm_other_tel3_remark
        attribute hiddentype=hide name=cus_crm_other_email
        attribute hiddentype=hide name=cus_crm_occupation
        attribute hiddentype=hide name=cus_crm_position
        attribute hiddentype=hide name=cus_crm_workplace_name
        attribute hiddentype=hide name=cus_crm_workplace_address
        attribute hiddentype=hide name=cus_crm_workplace_tel
        attribute hiddentype=hide name=cus_crm_reference_workplace_person
        attribute hiddentype=hide name=cus_crm_reference_workplace_relate
        attribute hiddentype=hide name=cus_crm_reference_workplace_tel
        attribute hiddentype=hide name=cus_crm_reference_workplace_mobile
        attribute hiddentype=hide name=cus_crm_reference_workplace_email
        attribute hiddentype=hide name=cus_crm_reference_workplace_address
        attribute hiddentype=hide name=cus_crm_reference_foriegn_person
        attribute hiddentype=hide name=cus_crm_reference_foriegn_relate
        attribute hiddentype=hide name=cus_crm_reference_foriegn_tel
        attribute hiddentype=hide name=cus_crm_reference_foriegn_mobile
        attribute hiddentype=hide name=cus_crm_reference_foriegn_email
        attribute hiddentype=hide name=cus_crm_reference_foriegn_address
        attribute hiddentype=hide name=cus_crm_reference_family_person
        attribute hiddentype=hide name=cus_crm_reference_family_relate
        attribute hiddentype=hide name=cus_crm_reference_family_tel
        attribute hiddentype=hide name=cus_crm_reference_family_mobile
        attribute hiddentype=hide name=cus_crm_reference_family_email
        attribute hiddentype=hide name=cus_crm_reference_family_address
        attribute hiddentype=hide name=cus_crm_reference_thai_person
        attribute hiddentype=hide name=cus_crm_reference_thai_relate
        attribute hiddentype=hide name=cus_crm_reference_thai_tel
        attribute hiddentype=hide name=cus_crm_reference_thai_mobile
        attribute hiddentype=hide name=cus_crm_reference_thai_email
        attribute hiddentype=hide name=cus_crm_reference_thai_address
        attribute hiddentype=hide name=cus_crm_collateral_address
        attribute hiddentype=hide name=cus_crm_collateral_type
        attribute hiddentype=hide name=cus_crm_collateral_title_deeds
        attribute hiddentype=hide name=cus_crm_collateral_map_sheet_number
        attribute hiddentype=hide name=cus_crm_collateral_remark
        attribute hiddentype=hide name=cus_crm_collateral_have_resident
        attribute hiddentype=hide name=cus_crm_collateral_number_of_resident
        attribute hiddentype=hide name=cus_crm_collateral_resident1_name
        attribute hiddentype=hide name=cus_crm_collateral_resident1_relate
        attribute hiddentype=hide name=cus_crm_collateral_resident1_tel
        attribute hiddentype=hide name=cus_crm_collateral_resident1_mobile
        attribute hiddentype=hide name=cus_crm_collateral_resident2_name
        attribute hiddentype=hide name=cus_crm_collateral_resident2_relate
        attribute hiddentype=hide name=cus_crm_collateral_resident2_tel
        attribute hiddentype=hide name=cus_crm_collateral_resident2_mobile
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attributes class-name=red.inf.formcontactinter.formcontactinter.FormcontactinterProjectSubmitItemModel name=ProjectSubmitItem
        attributes class-name=red.inf.formcontactinter.formcontactinter.FormcontactinterContractItemModel name=ContractItem
  business-document name=CR type=CR version=1
    validation enable=true end-date=unbound start-date=16/08/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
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
    init-attribute
      init-attribute-member businessdocument-from=Surveyquestionsinter data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Surveyquestionsinter item-from=Master
        attribute data-from=cus_name_sale data-to=cus_name_sale_sur data-type=java.lang.String isGroup=false
        attribute data-to=cus_name_sale_con data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        predefine-mappings
          predefine-mapping ⇒ FORM_INTER_SET_CURRENUSER
    init-attribute
      init-attribute-member businessdocument-from=Formcontactinter data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Formcontactinter item-from=Master
        attribute data-to=txDate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=confirmTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=approveTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=mlastcontact data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=docpreparationdate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=docpreparationtime data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=doctimebegin data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=doctimefinish data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=docactualdatcall data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=doccontactactualtimecall data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=internal_name_require data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=internal_detail data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=internal_remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=doctime data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=cus_name_sale_conCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=cus_name_sale_conName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ FORM_INTER_SET_CURRENUSER
          predefine-mapping ⇒ CRM_SET_FORMCONTACTINTER_FORM_CUSTOMER
    states
    hidden
      attribute-member data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel
        attribute hiddentype=hide name=doc_contact_actual_call_date
        attribute hiddentype=hide name=doc_contact_actual_call_time
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attributes class-name=red.inf.formcontactinter.formcontactinter.FormcontactinterProjectSubmitItemModel name=ProjectSubmitItem
        attributes class-name=red.inf.formcontactinter.formcontactinter.FormcontactinterContractItemModel name=ContractItem
  business-document name=CN type=CN version=1
    validation enable=true end-date=unbound start-date=16/08/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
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
    init-attribute
      init-attribute-member businessdocument-from=Surveyquestionsinter data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Surveyquestionsinter item-from=Master
        attribute data-from=cus_name_sale data-to=cus_name_sale_sur data-type=java.lang.String isGroup=false
        attribute data-to=cus_name_sale_con data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        predefine-mappings
          predefine-mapping ⇒ FORM_INTER_SET_CURRENUSER
    init-attribute
      init-attribute-member businessdocument-from=Formcontactinter data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Formcontactinter item-from=Master
        attribute data-to=txDate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=confirmTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=approveTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=mlastcontact data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=docpreparationdate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=docpreparationtime data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=doctimebegin data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=doctimefinish data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=docactualdatcall data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=doccontactactualtimecall data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=internal_name_require data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=internal_detail data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=internal_remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=doctime data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=cus_name_sale_conCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=cus_name_sale_conName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ FORM_INTER_SET_CURRENUSER
          predefine-mapping ⇒ CRM_SET_FORMCONTACTINTER_FORM_CUSTOMER
    init-attribute
      init-attribute-member businessdocument-from=CUS_FORM data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-to=txDate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=confirmTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=approveTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=doc_createtime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-from=cus_code data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-to=doc_createbyCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=doc_createbyName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_CUSCONTACT_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    init-attribute
      init-attribute-member businessdocument-from=CS data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=cus_sale_conCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=cus_sale_conName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_CUSCONTACT_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    states
    hidden
      attribute-member data-type=red.inf.formcontactinter.formcontactinter.FormcontactinterModel
        attribute hiddentype=hide name=ID
        attribute hiddentype=hide name=activityID
        attribute hiddentype=hide name=status
        attribute hiddentype=hide name=securityaccesskey
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=txNo
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=isConfirm
        attribute hiddentype=hide name=confirmBy
        attribute hiddentype=hide name=confirmTime
        attribute hiddentype=hide name=isApprove
        attribute hiddentype=hide name=approveBy
        attribute hiddentype=hide name=approveTime
        attribute hiddentype=hide name=cus_nickname
        attribute hiddentype=hide name=cus_comfort_time_callback
        attribute hiddentype=hide name=cus_mobile_1
        attribute hiddentype=hide name=cus_mobile_2
        attribute hiddentype=hide name=cus_mobile_3
        attribute hiddentype=hide name=cus_fax
        attribute hiddentype=hide name=cus_data_remark
        attribute hiddentype=hide name=cus_email
        attribute hiddentype=hide name=cus_facebook
        attribute hiddentype=hide name=cus_line_id
        attribute hiddentype=hide name=cus_tel_1
        attribute hiddentype=hide name=cus_tel_2
        attribute hiddentype=hide name=cus_tel_3
        attribute hiddentype=hide name=cus_age
        attribute hiddentype=hide name=cus_sex
        attribute hiddentype=hide name=cus_education
        attribute hiddentype=hide name=cus_status
        attribute hiddentype=hide name=cus_spouse_race
        attribute hiddentype=hide name=cus_marriage_type
        attribute hiddentype=hide name=cus_spouse_age
        attribute hiddentype=hide name=cus_spouse_occupation
        attribute hiddentype=hide name=cus_spouse_education
        attribute hiddentype=hide name=cus_foreign_mailing_address
        attribute hiddentype=hide name=cus_contact_person_in_thai
        attribute hiddentype=hide name=cus_contact_person_in_thai_relate
        attribute hiddentype=hide name=cus_contact_person_in_thai_tel
        attribute hiddentype=hide name=cus_contact_person_in_thai_mobile
        attribute hiddentype=hide name=cus_foriegn_present_residence
        attribute hiddentype=hide name=cus_contact_person_foreign
        attribute hiddentype=hide name=cus_contact_person_foreign_relate
        attribute hiddentype=hide name=cus_contact_person_foreign_tel
        attribute hiddentype=hide name=cus_contact_person_foreign_mobile
        attribute hiddentype=hide name=cus_survey_q1
        attribute hiddentype=hide name=cus_survey_q2
        attribute hiddentype=hide name=cus_survey_q3
        attribute hiddentype=hide name=cus_survey_q4
        attribute hiddentype=hide name=cus_survey_q5
        attribute hiddentype=hide name=cus_survey_q6
        attribute hiddentype=hide name=cus_survey_q7
        attribute hiddentype=hide name=cus_survey_q8
        attribute hiddentype=hide name=cus_survey_q8_1
        attribute hiddentype=hide name=cus_survey_q8_2
        attribute hiddentype=hide name=cus_survey_q8_3
        attribute hiddentype=hide name=cus_survey_q8_4
        attribute hiddentype=hide name=cus_survey_q8_5
        attribute hiddentype=hide name=cus_survey_q8_6
        attribute hiddentype=hide name=cus_survey_q8_6_1
        attribute hiddentype=hide name=cus_survey_q9
        attribute hiddentype=hide name=cus_survey_q10
        attribute hiddentype=hide name=cus_survey_q10_1
        attribute hiddentype=hide name=cus_survey_q11
        attribute hiddentype=hide name=cus_survey_q12
        attribute hiddentype=hide name=cus_survey_q13
        attribute hiddentype=hide name=cus_survey_q14
        attribute hiddentype=hide name=cus_survey_q15
        attribute hiddentype=hide name=cus_survey_q16
        attribute hiddentype=hide name=cus_survey_q17
        attribute hiddentype=hide name=cus_survey_q17_1
        attribute hiddentype=hide name=cus_survey_q18
        attribute hiddentype=hide name=cus_survey_q19_1_1
        attribute hiddentype=hide name=cus_survey_q19_1_2
        attribute hiddentype=hide name=cus_survey_q19_1_3
        attribute hiddentype=hide name=cus_survey_q19_1_4
        attribute hiddentype=hide name=cus_survey_q19_1_5
        attribute hiddentype=hide name=cus_survey_q19_1_6
        attribute hiddentype=hide name=cus_survey_q19_2_1
        attribute hiddentype=hide name=cus_survey_q19_2_2
        attribute hiddentype=hide name=cus_survey_q19_2_3
        attribute hiddentype=hide name=cus_survey_q19_2_3_1
        attribute hiddentype=hide name=cus_survey_q19_2_4
        attribute hiddentype=hide name=cus_survey_q19_2_5
        attribute hiddentype=hide name=cus_survey_q19_2_5_1
        attribute hiddentype=hide name=cus_survey_q19_2_6
        attribute hiddentype=hide name=cus_survey_q19_2_7
        attribute hiddentype=hide name=cus_survey_q19_2_8
        attribute hiddentype=hide name=cus_survey_q20
        attribute hiddentype=hide name=cus_survey_q21
        attribute hiddentype=hide name=cus_survey_q22
        attribute hiddentype=hide name=cus_survey_q23
        attribute hiddentype=hide name=cus_survey_coborrower_name
        attribute hiddentype=hide name=cus_survey_coborrower_age
        attribute hiddentype=hide name=cus_survey_coborrower_education
        attribute hiddentype=hide name=cus_survey_coborrower_relate
        attribute hiddentype=hide name=cus_survey_coborrower_country
        attribute hiddentype=hide name=cus_survey_coborrower_q11
        attribute hiddentype=hide name=cus_survey_coborrower_q12
        attribute hiddentype=hide name=cus_survey_coborrower_q13
        attribute hiddentype=hide name=cus_survey_coborrower_q14
        attribute hiddentype=hide name=cus_survey_coborrower_q15
        attribute hiddentype=hide name=cus_survey_coborrower_q16
        attribute hiddentype=hide name=cus_survey_coborrower_q17
        attribute hiddentype=hide name=cus_survey_coborrower_q17_1
        attribute hiddentype=hide name=cus_survey_coborrower_q18
        attribute hiddentype=hide name=cus_survey_coborrower_q19_1_1
        attribute hiddentype=hide name=cus_survey_coborrower_q19_1_2
        attribute hiddentype=hide name=cus_survey_coborrower_q19_1_3
        attribute hiddentype=hide name=cus_survey_coborrower_q19_1_4
        attribute hiddentype=hide name=cus_survey_coborrower_q19_1_5
        attribute hiddentype=hide name=cus_survey_coborrower_q19_1_6
        attribute hiddentype=hide name=cus_survey_coborrower_q19_2_1
        attribute hiddentype=hide name=cus_survey_coborrower_q19_2_2
        attribute hiddentype=hide name=cus_survey_coborrower_q19_2_3
        attribute hiddentype=hide name=cus_survey_coborrower_q19_2_3_1
        attribute hiddentype=hide name=cus_survey_coborrower_q19_2_4
        attribute hiddentype=hide name=cus_survey_coborrower_q19_2_5
        attribute hiddentype=hide name=cus_survey_coborrower_q19_2_5_1
        attribute hiddentype=hide name=cus_survey_coborrower_q19_2_6
        attribute hiddentype=hide name=cus_survey_coborrower_q19_2_7
        attribute hiddentype=hide name=cus_survey_coborrower_q19_2_8
        attribute hiddentype=hide name=cus_survey_coborrower_q20
        attribute hiddentype=hide name=cus_survey_coborrower_q21
        attribute hiddentype=hide name=cus_survey_coborrower_q22
        attribute hiddentype=hide name=cus_survey_coborrower_q23
        attribute hiddentype=hide name=cus_survey_additional_interview
        attribute hiddentype=hide name=cus_loan_amount
        attribute hiddentype=hide name=cus_loan_year
        attribute hiddentype=hide name=cus_loan_result_from
        attribute hiddentype=hide name=cus_loan_date
        attribute hiddentype=hide name=cus_loan_amount_inform
        attribute hiddentype=hide name=cus_loan_year_inform
        attribute hiddentype=hide name=cus_loan_inform_date
        attribute hiddentype=hide name=cus_loan_need
        attribute hiddentype=hide name=cus_property_type_loan
        attribute hiddentype=hide name=cus_property_have_asset
        attribute hiddentype=hide name=cus_property_have_type
        attribute hiddentype=hide name=cus_property_have_price
        attribute hiddentype=hide name=cus_property_have_project
        attribute hiddentype=hide name=cus_property_have_district
        attribute hiddentype=hide name=cus_property_have_province
        attribute hiddentype=hide name=cus_property_have_status
        attribute hiddentype=hide name=cus_property_have_year
        attribute hiddentype=hide name=cus_property_have_month
        attribute hiddentype=hide name=cus_property_have_data
        attribute hiddentype=hide name=cus_property_have_description
        attribute hiddentype=hide name=cus_property_have_remark
        attribute hiddentype=hide name=cus_property_interest_type
        attribute hiddentype=hide name=cus_property_interest_price
        attribute hiddentype=hide name=cus_property_interest_bedroom
        attribute hiddentype=hide name=cus_property_interest_toilet
        attribute hiddentype=hide name=cus_property_interest_land
        attribute hiddentype=hide name=cus_property_interest_area
        attribute hiddentype=hide name=cus_property_interest_project
        attribute hiddentype=hide name=cus_property_interest_district
        attribute hiddentype=hide name=cus_property_interest_country
        attribute hiddentype=hide name=cus_property_interest_status
        attribute hiddentype=hide name=cus_property_interest_finish_year
        attribute hiddentype=hide name=cus_property_interest_finish_month
        attribute hiddentype=hide name=cus_property_interest_objective
        attribute hiddentype=hide name=cus_property_interest_description
        attribute hiddentype=hide name=cus_property_interest_near_place
        attribute hiddentype=hide name=cus_property_interest_remark
        attribute hiddentype=hide name=cus_property_interest_number_of_resident
        attribute hiddentype=hide name=cus_property_interest_decision
        attribute hiddentype=hide name=cus_property_interest_require
        attribute hiddentype=hide name=cus_property_interest_loan_require_amount
        attribute hiddentype=hide name=cus_property_interest_max_down_amount
        attribute hiddentype=hide name=cus_property_interest_reserve_amount
        attribute hiddentype=hide name=doc_contact_actual_call_date
        attribute hiddentype=hide name=doc_contact_actual_call_time
        attribute hiddentype=hide name=cus_crm_crm_code
        attribute hiddentype=hide name=cus_crm_coupon_code
        attribute hiddentype=hide name=cus_crm_borrower_name
        attribute hiddentype=hide name=cus_crm_borrower_idcard_passport_no
        attribute hiddentype=hide name=cus_crm_borrower_thai_permanent_address
        attribute hiddentype=hide name=cus_crm_payment_type
        attribute hiddentype=hide name=cus_crm_payment_bank
        attribute hiddentype=hide name=cus_crm_coborrower_name
        attribute hiddentype=hide name=cus_crm_coborrower_country
        attribute hiddentype=hide name=cus_crm_coborrower_idcard_passport_no
        attribute hiddentype=hide name=cus_crm_coborrower_thai_permanent_address
        attribute hiddentype=hide name=cus_crm_coborrower_relate
        attribute hiddentype=hide name=cus_crm_coborrower_tel
        attribute hiddentype=hide name=cus_crm_coborrower_mobile
        attribute hiddentype=hide name=cus_crm_other_tel1
        attribute hiddentype=hide name=cus_crm_other_tel1_remark
        attribute hiddentype=hide name=cus_crm_other_tel2
        attribute hiddentype=hide name=cus_crm_other_tel2_remark
        attribute hiddentype=hide name=cus_crm_other_tel3
        attribute hiddentype=hide name=cus_crm_other_tel3_remark
        attribute hiddentype=hide name=cus_crm_other_email
        attribute hiddentype=hide name=cus_crm_occupation
        attribute hiddentype=hide name=cus_crm_position
        attribute hiddentype=hide name=cus_crm_workplace_name
        attribute hiddentype=hide name=cus_crm_workplace_address
        attribute hiddentype=hide name=cus_crm_workplace_tel
        attribute hiddentype=hide name=cus_crm_reference_workplace_person
        attribute hiddentype=hide name=cus_crm_reference_workplace_relate
        attribute hiddentype=hide name=cus_crm_reference_workplace_tel
        attribute hiddentype=hide name=cus_crm_reference_workplace_mobile
        attribute hiddentype=hide name=cus_crm_reference_workplace_email
        attribute hiddentype=hide name=cus_crm_reference_workplace_address
        attribute hiddentype=hide name=cus_crm_reference_foriegn_person
        attribute hiddentype=hide name=cus_crm_reference_foriegn_relate
        attribute hiddentype=hide name=cus_crm_reference_foriegn_tel
        attribute hiddentype=hide name=cus_crm_reference_foriegn_mobile
        attribute hiddentype=hide name=cus_crm_reference_foriegn_email
        attribute hiddentype=hide name=cus_crm_reference_foriegn_address
        attribute hiddentype=hide name=cus_crm_reference_family_person
        attribute hiddentype=hide name=cus_crm_reference_family_relate
        attribute hiddentype=hide name=cus_crm_reference_family_tel
        attribute hiddentype=hide name=cus_crm_reference_family_mobile
        attribute hiddentype=hide name=cus_crm_reference_family_email
        attribute hiddentype=hide name=cus_crm_reference_family_address
        attribute hiddentype=hide name=cus_crm_reference_thai_person
        attribute hiddentype=hide name=cus_crm_reference_thai_relate
        attribute hiddentype=hide name=cus_crm_reference_thai_tel
        attribute hiddentype=hide name=cus_crm_reference_thai_mobile
        attribute hiddentype=hide name=cus_crm_reference_thai_email
        attribute hiddentype=hide name=cus_crm_reference_thai_address
        attribute hiddentype=hide name=cus_crm_collateral_address
        attribute hiddentype=hide name=cus_crm_collateral_type
        attribute hiddentype=hide name=cus_crm_collateral_title_deeds
        attribute hiddentype=hide name=cus_crm_collateral_map_sheet_number
        attribute hiddentype=hide name=cus_crm_collateral_remark
        attribute hiddentype=hide name=cus_crm_collateral_have_resident
        attribute hiddentype=hide name=cus_crm_collateral_number_of_resident
        attribute hiddentype=hide name=cus_crm_collateral_resident1_name
        attribute hiddentype=hide name=cus_crm_collateral_resident1_relate
        attribute hiddentype=hide name=cus_crm_collateral_resident1_tel
        attribute hiddentype=hide name=cus_crm_collateral_resident1_mobile
        attribute hiddentype=hide name=cus_crm_collateral_resident2_name
        attribute hiddentype=hide name=cus_crm_collateral_resident2_relate
        attribute hiddentype=hide name=cus_crm_collateral_resident2_tel
        attribute hiddentype=hide name=cus_crm_collateral_resident2_mobile
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=cus_sourcesID
        attribute hiddentype=hide name=cus_sourcesCode
        attribute hiddentype=hide name=cus_sourcesName
        attribute hiddentype=hide name=cus_sale_surID
        attribute hiddentype=hide name=cus_sale_surCode
        attribute hiddentype=hide name=cus_sale_surName
        attribute hiddentype=hide name=cus_csID
        attribute hiddentype=hide name=cus_csCode
        attribute hiddentype=hide name=cus_csName
        attribute hiddentype=hide name=cus_sale_conID
        attribute hiddentype=hide name=cus_sale_conCode
        attribute hiddentype=hide name=cus_sale_conName
        attributes class-name=red.inf.formcontactinter.formcontactinter.FormcontactinterProjectSubmitItemModel name=ProjectSubmitItem
        attributes class-name=red.inf.formcontactinter.formcontactinter.FormcontactinterContractItemModel name=ContractItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`AUTO_CREATE_FORMCONTACT_INTER`, `AUTO_CREATE_FORMCONTACT_INTER_PROS`, `AUTO_CREATE_FORMCONTACT_INTER_PROS_RE`, `CRM_SET_FORMCONTACTINTER_FORM_CUSTOMER`, `CRM_TRACK_P_CUSCONTACT_AutoCreate_From_CUSUPDATE`, `CRM_TRACK_P_CUSCONTACT_Initial_From_CUSFORM`, `CRM_TRACK_P_Formcontactinter_Update_Reminder_Status`, `FORM_INTER_SET_CURRENUSER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

