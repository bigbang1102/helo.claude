# Customerinter — customerinter / ข้อมูลลูกค้า

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | CustomerinterFacade |
| โมดูล | CRM |
| ตารางหลัก | `customerintercustomerinter` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `customerintercustomerinter` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสลูกค้า | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อนามสกุลลูกค้า / Customerinter | labelTextL | Y |  |
| cus_name_first_contact | String | varchar(64) | NO |  |  | ชื่อลูกค้าที่ติดต่อครั้งแรก | labelTextL |  |  |
| cus_nickname | String | varchar(64) | NO |  |  | ชื่อเล่นของลูกค้า | text |  |  |
| cus_country | String | varchar(64) | YES |  |  | ประเทศ | labelTextL |  | opt: cus_country |
| cus_comfort_time_callback | String | varchar(64) | NO |  |  | เวลาสะดวกที่ลูกค้าให้ติดต่อกลับ | text |  |  |
| cus_mobile_1 | String | varchar(64) | NO |  |  | รหัสประเทศ (มือถือ) | text |  |  |
| cus_mobile_2 | String | varchar(64) | NO |  |  | รหัสเมือง (มือถือ) | text |  |  |
| cus_mobile_3 | String | varchar(64) | NO |  |  | เบอร์มือถือ | text |  |  |
| cus_fax | String | varchar(64) | NO |  |  | FAX | text |  |  |
| cus_data_remark | String | text | NO |  |  | หมายเหตุ | text |  |  |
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
| role_owner | String | varchar(64) | NO |  |  | Role Owner | text |  |  |
| cus_sourcesID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_sourcesCode | String | varchar(64) | NO |  | MUL | รหัสแหล่งที่มาของลูกค้า / Code | labelTextL |  |  |
| cus_sourcesName | String | varchar(64) | NO |  |  | ชื่อแหล่งที่มาของลูกค้า / Name | labelTextL |  |  |
| cus_sale_surID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_sale_surCode | String | varchar(64) | NO |  |  | ผู้วิจัย | text |  |  |
| cus_sale_surName | String | varchar(64) | NO |  |  |  |  |  |  |
| cus_csID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_csCode | String | varchar(64) | NO |  |  | รหัสCS ผู้รับผิดชอบ / Code | labelTextL |  |  |
| cus_csName | String | varchar(64) | NO |  |  | ชื่อCS ผู้รับผิดชอบ / Name | labelTextL |  |  |
| cus_sale_conID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_sale_conCode | String | varchar(64) | NO |  | MUL | ผู้ติดต่อขณะนี้ | text |  |  |
| cus_sale_conName | String | varchar(64) | NO |  |  |  |  |  |  |
| cus_loan_infom_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_loan_infom_byCode | String | varchar(64) | NO |  |  | ผู้แจ้งผล | text |  |  |
| cus_loan_infom_byName | String | varchar(64) | NO |  |  |  |  |  |  |
| cus_createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_createbyCode | String | varchar(64) | NO |  |  | ผู้สร้างทะเบียนลูกค้า | text |  |  |
| cus_createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| doc_contact_stepcontactID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| doc_contact_stepcontactCode | String | varchar(64) | NO |  | MUL | รหัสขั้นตอน / Code | labelTextL |  |  |
| doc_contact_stepcontactName | String | varchar(64) | NO |  |  | ชื่อขั้นตอน / Name | labelTextL |  |  |
| doc_contact_type_callID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| doc_contact_type_callCode | String | varchar(64) | NO |  |  | Type Call | text |  |  |
| doc_contact_type_callName | String | varchar(64) | NO |  |  |  |  |  |  |
| cus_crm_payment_bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_crm_payment_bankCode | String | varchar(64) | NO |  |  | ธนาคารที่รับชำระ | text |  |  |
| cus_crm_payment_bankName | String | varchar(64) | NO |  |  |  |  |  |  |
| doc_contact_stepprocessID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| doc_contact_stepprocessCode | String | varchar(64) | NO |  | MUL | รหัสกลุ่มขั้นตอน / Code | labelTextL |  |  |
| doc_contact_stepprocessName | String | varchar(64) | NO |  |  | ชื่อกลุ่มขั้นตอน / Name | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `CUS_CRM_PAYMENT_BANK` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · customerinter_cus_sale_concode(CUS_SALE_CONCODE
) · customerinter_cus_sourcescode(CUS_SOURCESCODE
) · customerinter_doc_contact_stepcontactcode(DOC_CONTACT_STEPCONTACTCODE
) · customerinter_doc_contact_stepprocesscode(DOC_CONTACT_STEPPROCESSCODE
) · UNIQUE customerintercustomerinter_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Customerinter
  standard
    states
    task-list
  business-document name=Customerinter type=Customerinter version=1
    states
    validation enable=true end-date=unbound start-date=17/04/2014 suspend=false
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
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`AUTO_CREATE_CUSTOMER_INTER`, `AUTO_UPDATE_CUSTOMER_INTER`, `AUTO_UPDATE_CUSTOMER_INTER_CODE_FI`, `CRM_TRACK_P_Customerinter_AutoCreate_From_CUSFORM`, `CRM_TRACK_P_Customerinter_Update_From_CUSCONTACT`, `CRM_TRACK_P_Customerinter_Update_From_CUSSUBMIT`, `CRM_TRACK_P_Customerinter_Update_From_CUSTRANS`, `CRM_TRACK_P_Customerinter_Update_From_CUSUPDATE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

