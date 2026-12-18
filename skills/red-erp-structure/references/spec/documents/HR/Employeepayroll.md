# Employeepayroll — Employeepayroll / ข้อมูลเงินเดือนพนักงานรายบุคคล

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | EmployeepayrollFacade |
| โมดูล | HR |
| ตารางหลัก | `employeepayrollemployeepayroll` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `employeepayrollemployeepayroll` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสพนักงาน / Code | labelTextLH | Y | opt: code |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| bookbanktype | String | varchar(64) | NO |  |  | ประเภทบัญชี / bookbanktype | select |  | opt: bookbanktype |
| bookbankname | String | varchar(64) | NO |  |  | ชื่อบัญชี / bookbankname | text |  |  |
| bookbankno | String | varchar(64) | NO |  |  | เลขที่บัญชี / bookbankno | text |  |  |
| daily_wage | Double | decimal(21,5) | NO | 0.00000 |  | ค่าจ้างรายวัน / daily_wage | labelNumber2pR |  |  |
| parttime_wage | Double | decimal(21,5) | NO | 0.00000 |  | ค่าจ้าง parttime (ชม.) / parttime_wage | labelNumber2pR |  |  |
| salary | Double | decimal(21,5) | NO | 0.00000 |  | เงินเดือน / salary | labelNumber2pR |  |  |
| position_allowance | Double | decimal(21,5) | NO | 0.00000 |  | เงินประจำตำแหน่ง / position_allowance | labelNumber2pR |  |  |
| professional_fee | Double | decimal(21,5) | NO | 0.00000 |  | เงินค่าวิชาชีพ / professional_fee | textNumber2p |  |  |
| allowance | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเบี้ยเลี้ยง / allowance | textNumber2p |  |  |
| gasoline_fee | Double | decimal(21,5) | NO | 0.00000 |  | ค่าน้ำมัน / gasoline_fee | textNumber2p |  |  |
| car_depreciation | Double | decimal(21,5) | NO | 0.00000 |  | ค่าสึกหรอ / car_depreciation | textNumber2p |  |  |
| mobile_allowance | Double | decimal(21,5) | NO | 0.00000 |  | ค่าโทรศัพท์ / mobile_allowance | textNumber2p |  |  |
| other_income1 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 1 / other_income1 | textNumber2p |  |  |
| other_income1_name | String | varchar(64) | NO |  |  | ชื่อรายได้อื่น 1 / other_income1_name | text |  |  |
| other_income2 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 2 / other_income2 | textNumber2p |  |  |
| other_income2_name | String | varchar(64) | NO |  |  | ชื่อรายได้อื่น 2 / other_income2_name | text |  |  |
| other_income3 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 3 / other_income3 | textNumber2p |  |  |
| other_income3_name | String | varchar(64) | NO |  |  | ชื่อรายได้อื่น 3 / other_income3_name | text |  |  |
| other_income4 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 4 / other_income4 | textNumber2p |  |  |
| other_income4_name | String | varchar(64) | NO |  |  | ชื่อรายได้อื่น 4 / other_income4_name | text |  |  |
| other_income5 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 5 / other_income5 | textNumber2p |  |  |
| other_income5_name | String | varchar(64) | NO |  |  | ชื่อรายได้อื่น 5 / other_income5_name | labelTextL |  |  |
| social_security_expense | Double | decimal(21,5) | NO | 0.00000 |  | เงินประกันสังคม / social_security_expense | textNumber2p |  |  |
| provident_fund_expense | Double | decimal(21,5) | NO | 0.00000 |  | เงินสมทบกองทุนสำรองเลี้ยงชีพ / provident_fund_expense | textNumber2p |  |  |
| saving_expense | Double | decimal(21,5) | NO | 0.00000 |  | สหกรณ์ออมทรัพย์ / saving_expense | textNumber2p |  |  |
| other_expense1 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 1 / other_expense1 | textNumber2p |  |  |
| other_expense1_name | String | varchar(64) | NO |  |  | ชื่อรายหักอื่น 1 / other_expense1_name | text |  |  |
| other_expense2 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 2 / other_expense2 | textNumber2p |  |  |
| other_expense2_name | String | varchar(64) | NO |  |  | ชื่อรายหักอื่น 2 / other_expense2_name | text |  |  |
| other_expense3 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 3 / other_expense3 | textNumber2p |  |  |
| other_expense3_name | String | varchar(64) | NO |  |  | ชื่อรายหักอื่น 3 / other_expense3_name | text |  |  |
| other_expense4 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 4 / other_expense4 | textNumber2p |  |  |
| other_expense4_name | String | varchar(64) | NO |  |  | ชื่อรายหักอื่น 4 / other_expense4_name | text |  |  |
| other_expense5 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 5 / other_expense5 | textNumber2p |  |  |
| other_expense5_name | String | varchar(64) | NO |  |  | ชื่อรายหักอื่น 5 / other_expense5_name | text |  |  |
| social_hospital | String | varchar(64) | NO |  |  | สถานพยาบาล / social_hospital | text |  |  |
| social_startdate | Date | date | NO |  |  | วันที่เริ่มประกัน / social_startdate | textDate |  |  |
| father_name | String | varchar(64) | NO |  |  | ชื่อบิดา / father_name | text |  |  |
| father_idcardno | String | varchar(64) | NO |  |  | เลขที่บัตรประชาชนบิดาผู้มีเงินได้ / father_idcardno | text |  |  |
| father_birthday | Date | date | NO |  |  | วันเกิดบิดาผู้มีเงินได้ / father_birthday | textDate |  |  |
| mother_name | String | varchar(64) | NO | 0.00000 |  | ชื่อมารดา / mother_name | text |  |  |
| mother_idcardno | String | varchar(64) | NO |  |  | เลขที่บัตรประชาชนมารดาผู้มีเงินได้ / mother_idcardno | text |  |  |
| mother_birthday | Date | date | NO |  |  | วันเกิดมารดาผู้มีเงินได้ / mother_birthday | textDate |  |  |
| spouse_name | String | varchar(64) | NO |  |  | ชื่อคู่สมรส / spouse_name | text |  |  |
| spouse_idcardno | String | varchar(64) | NO |  |  | เลขที่บัตรประชาชนคู่สมรส / spouse_idcardno | text |  |  |
| spouse_passportno | String | varchar(64) | NO |  |  | เลขที่หนังสือเดินทาง (กรณีคู่สมรสเป็นคนต่างด้าว) / spouse_passportno | text |  |  |
| spouse_birthday | Date | date | NO |  |  | วันเกิดคู่สมรส / spouse_birthday | textDate |  |  |
| marital_status | String | varchar(64) | NO |  |  | สถานะภาพสมรส / marital_status | select |  | opt: marital_status |
| spouse_hand | String | varchar(64) | NO |  |  | คู่สมรสยื่นเสียภาษี / spouse_hand | select |  | opt: spouse_hand |
| father_spouse_name | String | varchar(64) | NO | 0.00000 |  | ชื่อบิดาคู่สมรส / father_spouse_name | text |  |  |
| father_spouse_idcardno | String | varchar(64) | NO | 0.00000 |  | เลขที่บัตรประชาชนบิดาคู่สมรส / father_spouse_idcardno | text |  |  |
| father_spouse_birthday | Date | date | NO |  |  | วันเกิดบิดาคู่สมรส / father_spouse_birthday | textDate |  |  |
| mother_spouse_name | String | varchar(64) | NO | 0.00000 |  | ชื่อมารดา / mother_spouse_name | text |  |  |
| mother_spouse_idcardno | String | varchar(64) | NO | 0.00000 |  | เลขที่บัตรประชาชนมารดาคู่สมรส / mother_spouse_idcardno | text |  |  |
| mother_spouse_birthday | Date | date | NO |  |  | วันเกิดมารดาคู่สมรส / mother_spouse_birthday | textDate |  |  |
| a01_salary | Double | decimal(21,5) | NO | 0.00000 |  | 1. เงินเดือน ค่าจ้าง บำนาญ (รวมเงินที่ยกเว้นตาม ข 5.) / a01_salary | textNumber2p |  |  |
| a02_exempted_income | Double | decimal(21,5) | NO | 0.00000 |  | 2. หักเงินที่ได้รับยกเว้น (ยกมาจาก ข 6.) / a02_exempted_income | textNumber2p |  |  |
| a03_balance | Double | decimal(21,5) | NO | 0.00000 |  | 3. คงเหลือ (1. - 2.) / a03_balance | textNumber2p |  |  |
| a04_expense | Double | decimal(21,5) | NO | 0.00000 |  | 4. หัก ค่าใช้จ่าย (ร้อยละ 40 ของ 3. แต่ไม่เกินที่กฏหมายกำหนด) / a04_expense | textNumber2p |  |  |
| a05_balance | Double | decimal(21,5) | NO | 0.00000 |  | 5. คงเหลือ (3. - 4.) / a05_balance | textNumber2p |  |  |
| a06_allowance | Double | decimal(21,5) | NO | 0.00000 |  | 6. หัก ค่าลดหย่อนฯ (ยกมาจาก ค 13.) / a06_allowance | textNumber2p |  |  |
| a07_balance | Double | decimal(21,5) | NO | 0.00000 |  | 7. คงเหลือ (5. - 6.) / a07_balance | textNumber2p |  |  |
| a08_donation_education | Double | decimal(21,5) | NO | 0.00000 |  | 8. หัก เงินบริจาคสนับสนุนการศึกษา/การกีฬา/อื่นๆ (2 เท่าของจำนวนเงิน แต่ไม่เกินร้อยละ 10 ของ 7.) / a08_donation_education | textNumber2p |  |  |
| a09_balance | Double | decimal(21,5) | NO | 0.00000 |  | 9. คงเหลือ (7. - 8.) / a09_balance | textNumber2p |  |  |
| a10_other_donation | Double | decimal(21,5) | NO | 0.00000 |  | 10. หัก เงินบริจาค (ไม่เกินร้อยละ 10 ของ 9.) / a10_other_donation | textNumber2p |  |  |
| a11_net_income | Double | decimal(21,5) | NO | 0.00000 |  | 11. เงินได้สุทธิ (9. - 10.) / a11_net_income | textNumber2p |  |  |
| a12_tax_compute | Double | decimal(21,5) | NO | 0.00000 |  | 12. ภาษีคำนวณจากได้เงินสุทธิตาม 11. / a12_tax_compute | textNumber2p |  |  |
| a13_exempted_first_home | Double | decimal(21,5) | NO | 0.00000 |  | 13. หัก ภาษีเงินได้ที่ได้รับยกเว้นจากการซื้ออสังหาริมทรัพย์ / a13_exempted_first_home | textNumber2p |  |  |
| a13_first_home_value | Double | decimal(21,5) | NO | 0.00000 |  | 13. มูลค่าอสังหาริมทรัพย์ / a13_first_home_value | textNumber2p |  |  |
| a14_tax_payable | Double | decimal(21,5) | NO | 0.00000 |  | 14. คงเหลือ ภาษีที่ชำระเพิ่มเติม (เฉพาะกรณี 12. มากกว่า 13.) / a14_tax_payable | textNumber2p |  |  |
| a15_witholdingtax | Double | decimal(21,5) | NO | 0.00000 |  | 15. หัก ภาษีเงินได้หักณ.ที่จ่าย / a15_witholdingtax | textNumber2p |  |  |
| a16_total_tax_amount | Double | decimal(21,5) | NO | 0.00000 |  | 16. คงเหลือ ภาษีที่ ชำระเพิ่มเติม / ชำระไว้เกิน / a16_total_tax_amount | textNumber2p |  |  |
| a17_additional_tax_payable | Double | decimal(21,5) | NO | 0.00000 |  | 17. บวก ภาษีที่ชำระเพิ่มเติม (ยกมาจาก ค 6. ของใบแนบ (ถ้ามี)) / a17_additional_tax_payable | textNumber2p |  |  |
| a18_tax_overpaid | Double | decimal(21,5) | NO | 0.00000 |  | 18. หัก ภาษีที่ชำระไว้เกิน (ยกมาจาก ค 7. ของใบแนบ (ถ้ามี)) / a18_tax_overpaid | textNumber2p |  |  |
| a19_tax_paid_previous | Double | decimal(21,5) | NO | 0.00000 |  | 19. หักภาษีที่ชำระไว้ตามแบบ ภ.ง.ด 91 (กรณียื่นเพิ่มเติม) / a19_tax_paid_previous | textNumber2p |  |  |
| a20_tax_amount | Double | decimal(21,5) | NO | 0.00000 |  | 20. ภาษีที่ ชำระเพิ่มเติม / ชำระไว้เกิน / a20_tax_amount | textNumber2p |  |  |
| a21_surcharge | Double | decimal(21,5) | NO | 0.00000 |  | 21. บวก เงินเพิ่ม (ถ้ามี) / a21_surcharge | textNumber2p |  |  |
| a22_total_tax_amount | Double | decimal(21,5) | NO | 0.00000 |  | 22. รวม ภาษีที่ ชำระเพิ่มเติม / ชำระไว้เกิน / a22_total_tax_amount | textNumber2p |  |  |
| b01_provident_fund | Double | decimal(21,5) | NO | 0.00000 |  | 1. เงินสะสมกองทุนสำรองเลี้ยงชีพ (ส่วนที่เกิน 10,000 บาท) / b01_provident_fund | textNumber2p |  |  |
| b02_government_pension_fund | Double | decimal(21,5) | NO | 0.00000 |  | 2. เงินสะสม กบข. / b02_government_pension_fund | textNumber2p |  |  |
| b03_private_teacher_aid_fund | Double | decimal(21,5) | NO | 0.00000 |  | 3. เงินสะสมกองทุนสงเคราะห์ครูโรงเรียนเอกชน / b03_private_teacher_aid_fund | textNumber2p |  |  |
| b04_income_exempted_type | String | varchar(64) | NO |  |  | 4. เงินได้ที่ได้รับยกเว้น กรณี / b04_income_exempted_type | select |  | opt: b04_income_exempted_type |
| b04_income_exempted_amount | Double | decimal(21,5) | NO | 0.00000 |  | 4. เงินได้ที่ได้รับยกเว้น (จำนวนเงิน) / b04_income_exempted_amount | textNumber2p |  |  |
| b05_serverance_pay | Double | decimal(21,5) | NO | 0.00000 |  | 5. เงินค่าชดเชยที่ได้รับตามกฎหมายแรงงาน (กรณีนำมารวมคำนวณภาษี)  / b05_serverance_pay | textNumber2p |  |  |
| b06_total_exempted | Double | decimal(21,5) | NO | 0.00000 |  | 6. รวม (1. ถึง 5.) ยกไปกรอกใน 2. / b06_total_exempted | textNumber2p |  |  |
| c01_taxpayer | Double | decimal(21,5) | NO | 0.00000 |  | 1. ผู้มีเงินได้ / c01_taxpayer | textNumber2p |  |  |
| c02_spouse | Double | decimal(21,5) | NO | 0.00000 |  | 2. คู่สมรส (30,000 บาท กรณีมีเงินได้  รวมคำนวณภาษีหรือไม่มีเงินได้) / c02_spouse | textNumber2p |  |  |
| c03_child_non_study_person | Integer | decimal(10,0) | NO | 0 |  | 3. บุตร คนละ 15000 / c03_child_non_study_person | textNumber |  |  |
| c03_child_non_study_allowance | Double | decimal(21,5) | NO | 0.00000 |  | 3. จำนวนเงินลดหย่อน  / c03_child_non_study_allowance | textNumber2p |  |  |
| c03_child_study_person | Integer | decimal(10,0) | NO | 0 |  | 3. บุตร คนละ 17000 / c03_child_study_person | textNumber |  |  |
| c03_child_study_allowance | Double | decimal(21,5) | NO | 0.00000 |  | 3. จำนวนเงินลดหย่อน  / c03_child_study_allowance | textNumber2p |  |  |
| c04_father_taxpayer | Double | decimal(21,5) | NO | 0.00000 |  | 4. อุปการะเลี้ยงดูบิดา ของผู้มีเงินได้ / c04_father_taxpayer | textNumber2p |  |  |
| c04_mother_taxpayer | Double | decimal(21,5) | NO | 0.00000 |  | 4. อุปการะเลี้ยงดูมารดา ของผู้มีเงินได้ / c04_mother_taxpayer | textNumber2p |  |  |
| c04_father_spouse | Double | decimal(21,5) | NO | 0.00000 |  | 4. อุปการะเลี้ยงดูบิดา ของคู่สมรสที่มีเงินได้รวมคำนวณภาษีหรือไม่มีเงินได้ / c04_father_spouse | textNumber2p |  |  |
| c04_mother_spouse | Double | decimal(21,5) | NO | 0.00000 |  | 4. อุปการะเลี้ยงดูมารดา ของคู่สมรสที่มีเงินได้รวมคำนวณภาษีหรือไม่มีเงินได้ / c04_mother_spouse | textNumber2p |  |  |
| c05_disable_support | Double | decimal(21,5) | NO | 0.00000 |  | 5. อุปการะเลี้ยงดูคนพิการหรือคนทุพพลภาพ (ยกมาจากแบบ ล.ย.04) / c05_disable_support | textNumber2p |  |  |
| c06_father_taxpayer_insurance | Double | decimal(21,5) | NO | 0.00000 |  | 6. เบี้ยประกันสุขภาพ บิดาของผู้มีเงินได้ / c06_father_taxpayer_insurance | textNumber2p |  |  |
| c06_mother_taxpayer_insurance | Double | decimal(21,5) | NO | 0.00000 |  | 6. เบี้ยประกันสุขภาพ มารดาของผู้มีเงินได้ / c06_mother_taxpayer_insurance | textNumber2p |  |  |
| c06_father_spouse_insurance | Double | decimal(21,5) | NO | 0.00000 |  | 6. เบี้ยประกันสุขภาพ บิดาของคู่สมรสผู้มีเงินได้ / c06_father_spouse_insurance | textNumber2p |  |  |
| c06_mother_spouse_insurance | Double | decimal(21,5) | NO | 0.00000 |  | 6. เบี้ยประกันสุขภาพ มารดาของคู่สมรสผู้มีเงินได้ / c06_mother_spouse_insurance | textNumber2p |  |  |
| c07_life_insurance | Double | decimal(21,5) | NO | 0.00000 |  | 7. เบี้ยประกันชีวิต / c07_life_insurance | textNumber2p |  |  |
| c07_pension_insurance | Double | decimal(21,5) | NO | 0.00000 |  | 7. เบี้ยประกันชีวิตแบบบำนาญ / c07_pension_insurance | textNumber2p |  |  |
| c08_provident_fund | Double | decimal(21,5) | NO | 0.00000 |  | 8. เงินสะสมกองทุนสำรองเลี้ยงชีพ (ส่วนที่ไม่เกิน 10,000 บาท) / c08_provident_fund | textNumber2p |  |  |
| c09_rmf | Double | decimal(21,5) | NO | 0.00000 |  | 9. ค่าซื้อหน่วยลงทุนในกองทุนรวมเพื่อการ เลี้ยงชีพ / c09_rmf | textNumber2p |  |  |
| c10_ltf | Double | decimal(21,5) | NO | 0.00000 |  | 10. ค่าซื้อหน่วยลงทุนในกองทุนรวม หุ้นระยะยาว / c10_ltf | textNumber2p |  |  |
| c11_loan_interest | Double | decimal(21,5) | NO | 0.00000 |  | 11. ดอกเบี้ยเงินกู้ยืม เพื่อซื้อ เช่าซื้อ หรือสร้างอาคารอยู่อาศัย / c11_loan_interest | textNumber2p |  |  |
| c12_social_security | Double | decimal(21,5) | NO | 0.00000 |  | 12. เงินสมทบกองทุนประกันสังคม / c12_social_security | textNumber2p |  |  |
| c13_total_allowance | Double | decimal(21,5) | NO | 0.00000 |  | 13. รวม (1. ถึง 12.) ยกไปกรอกใน ก 6. / c13_total_allowance | textNumber2p |  |  |
| bankID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankCode | String | varchar(64) | NO |  |  | ธนาคาร / bank | text |  |  |
| bankName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| employeeCode | String | varchar(64) | NO |  |  | รหัสพนักงาน / employeeCode | labelTextL | Y |  |
| employeeName | String | varchar(64) | NO |  |  | ชื่อพนักงาน / employeeName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE employeepayrollemployeepayroll_UIL(CODE
)

### IncomeItem — `employeepayrollemployeepayrollincomeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| startdate | Date | date | NO |  |  | วันที่เริ่มเงินเดือน / startdate | labelDate |  |  |
| enddate | Date | date | NO |  |  | วันที่สิ้นสุด / enddate | labelDate |  |  |
| salary | Double | decimal(21,5) | NO | 0.00000 |  | เงินเดือน / salary | labelNumber2pR |  |  |
| position_allowance | Double | decimal(21,5) | NO | 0.00000 |  | เงินประจำตำแหน่ง / position_allowance | labelNumber2pR |  |  |
| professional_fee | Double | decimal(21,5) | NO | 0.00000 |  | เงินค่าวิชาชีพ / professional_fee | textNumber2p |  |  |
| allowance | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเบี้ยเลี้ยง / allowance | textNumber2p |  |  |
| gasoline_fee | Double | decimal(21,5) | NO | 0.00000 |  | ค่าน้ำมัน / gasoline_fee | textNumber2p |  |  |
| car_depreciation | String | varchar(64) | NO |  |  | ค่าสึกหรอ / car_depreciation | textNumber2p |  |  |
| mobile_allowance | String | varchar(64) | NO |  |  | ค่าโทรศัพท์ / mobile_allowance | textNumber2p |  |  |
| other_income1 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 1 / other_income1 | textNumber2p |  |  |
| other_income1_name | String | varchar(64) | NO |  |  | ชื่อรายได้อื่น 1 / other_income1_name | text |  |  |
| other_income2 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 2 / other_income2 | textNumber2p |  |  |
| other_income2_name | String | varchar(64) | NO |  |  | ชื่อรายได้อื่น 2 / other_income2_name | text |  |  |
| other_income3 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 3 / other_income3 | textNumber2p |  |  |
| other_income3_name | String | varchar(64) | NO |  |  | ชื่อรายได้อื่น 3 / other_income3_name | text |  |  |
| other_income4 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 4 / other_income4 | textNumber2p |  |  |
| other_income4_name | String | varchar(64) | NO |  |  | ชื่อรายได้อื่น 4 / other_income4_name | text |  |  |
| other_income5 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 5 / other_income5 | textNumber2p |  |  |
| other_income5_name | String | varchar(64) | NO |  |  | ชื่อรายได้อื่น 5 / other_income5_name | labelTextL |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEPAYROLLID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEEPAYROLL_UIL(EMPLOYEEPAYROLLID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEPAYROLLID
,DETAILORDERNO
)

### ExpenseHistoryItem — `employeepayrollemployeepayrollexpensehistoryitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| startdate | Date | date | NO |  |  | วันที่เริ่มเงินเดือน / startdate | labelDate |  |  |
| enddate | Date | date | NO |  |  | วันที่สิ้นสุด / enddate | labelDate |  |  |
| social_security_expense | Double | decimal(21,5) | NO | 0.00000 |  | เงินประกันสังคม / social_security_expense | textNumber2p |  |  |
| provident_fund_expense | Double | decimal(21,5) | NO | 0.00000 |  | เงินสมทบกองทุนสำรองเลี้ยงชีพ / provident_fund_expense | textNumber2p |  |  |
| saving_expense | Double | decimal(21,5) | NO | 0.00000 |  | สหกรณ์ออมทรัพย์ / saving_expense | textNumber2p |  |  |
| other_expense1 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 1 / other_expense1 | textNumber2p |  |  |
| other_expense1_name | String | varchar(64) | NO |  |  | ชื่อรายหักอื่น 1 / other_expense1_name | text |  |  |
| other_expense2 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 2 / other_expense2 | textNumber2p |  |  |
| other_expense2_name | String | varchar(64) | NO |  |  | ชื่อรายหักอื่น 2 / other_expense2_name | text |  |  |
| other_expense3 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 3 / other_expense3 | textNumber2p |  |  |
| other_expense3_name | String | varchar(64) | NO |  |  | ชื่อรายหักอื่น 3 / other_expense3_name | text |  |  |
| other_expense4 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 4 / other_expense4 | textNumber2p |  |  |
| other_expense4_name | String | varchar(64) | NO |  |  | ชื่อรายหักอื่น 4 / other_expense4_name | text |  |  |
| other_expense5 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 5 / other_expense5 | textNumber2p |  |  |
| other_expense5_name | String | varchar(64) | NO |  |  | ชื่อรายหักอื่น 5 / other_expense5_name | text |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEPAYROLLID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEEPAYROLL_UIL(EMPLOYEEPAYROLLID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEPAYROLLID
,DETAILORDERNO
)

### SalaryslipItem — `employeepayrollemployeepayrollsalaryslipitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| processyear | Integer | decimal(10,0) | NO | 0 |  | ปี / processyear | eba_labelNumberR |  |  |
| period | Integer | decimal(10,0) | NO | 0 |  | เดือน / period | eba_labelNumberR |  |  |
| daily_wage | Double | decimal(21,5) | NO | 0.00000 |  | ค่าจ้างรายวัน / daily_wage | labelNumber2pR |  |  |
| hour_wage | Double | decimal(21,5) | NO | 0.00000 |  | ค่าแรงรายชั่วโมง / hour_wage | eba_labelNumber2pR |  |  |
| salary | Double | decimal(21,5) | NO | 0.00000 |  | เงินเดือน / salary | labelNumber2pR |  |  |
| position_allowance | Double | decimal(21,5) | NO | 0.00000 |  | เงินประจำตำแหน่ง / position_allowance | labelNumber2pR |  |  |
| professional_fee | Double | decimal(21,5) | NO | 0.00000 |  | เงินค่าวิชาชีพ / professional_fee | textNumber2p |  |  |
| allowance | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเบี้ยเลี้ยง / allowance | textNumber2p |  |  |
| gasoline_fee | Double | decimal(21,5) | NO | 0.00000 |  | ค่าน้ำมัน / gasoline_fee | textNumber2p |  |  |
| car_depreciation | Double | decimal(21,5) | NO | 0.00000 |  | ค่าสึกหรอ / car_depreciation | textNumber2p |  |  |
| mobile_allowance | Double | decimal(21,5) | NO | 0.00000 |  | ค่าโทรศัพท์ / mobile_allowance | textNumber2p |  |  |
| other_income1 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 1 / other_income1 | textNumber2p |  |  |
| other_income2 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 2 / other_income2 | textNumber2p |  |  |
| other_income3 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 3 / other_income3 | textNumber2p |  |  |
| other_income4 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 4 / other_income4 | textNumber2p |  |  |
| other_income5 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 5 / other_income5 | textNumber2p |  |  |
| deligent_allowance | Double | decimal(21,5) | NO | 0.00000 |  | เบี้ยขยัน / deligent_allowance | eba_labelNumber2pR |  |  |
| incentive | Double | decimal(21,5) | NO | 0.00000 |  | ค่า Incentive / incentive | eba_labelNumber2pR |  |  |
| parttime_hour | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนชั่วโมง (parttime) / parttime_hour | eba_labelNumber2pR |  |  |
| parttime_income | Double | decimal(21,5) | NO | 0.00000 |  | ค่าแรง (parttime) / parttime_income | eba_labelNumber2pR |  |  |
| overtime | Double | decimal(21,5) | NO | 0.00000 |  | ค่าล่วงเวลา / overtime | eba_labelNumber2pR |  |  |
| overtime1x_hour | Double | decimal(21,5) | NO | 0.00000 |  | OTx1 (ชม.) / overtime1x_hour | eba_labelNumber2pR |  |  |
| overtime1x | Double | decimal(21,5) | NO | 0.00000 |  | OTx1 (บาท) / overtime1x | eba_labelNumber2pR |  |  |
| overtime1_5x_hour | Double | decimal(21,5) | NO | 0.00000 |  | OTx1.5 (ชม.) / overtime1_5x_hour | eba_labelNumber2pR |  |  |
| overtime1_5x | Double | decimal(21,5) | NO | 0.00000 |  | OTx1.5 (บาท) / overtime1_5x | eba_labelNumber2pR |  |  |
| overtime2x_hour | Double | decimal(21,5) | NO | 0.00000 |  | OTx2 (ชม.) / overtime2x_hour | eba_labelNumber2pR |  |  |
| overtime2x | Double | decimal(21,5) | NO | 0.00000 |  | OTx2 (บาท) / overtime2x | eba_labelNumber2pR |  |  |
| overtime3x_hour | Double | decimal(21,5) | NO | 0.00000 |  | OTx3 (ชม.) / overtime3x_hour | eba_labelNumber2pR |  |  |
| overtime3x | Double | decimal(21,5) | NO | 0.00000 |  | OTx3 (บาท) / overtime3x | eba_labelNumber2pR |  |  |
| special_income | Double | decimal(21,5) | NO | 0.00000 |  | เงินพิเศษ / special_income | eba_labelNumber2pR |  |  |
| overdue_salary | Double | decimal(21,5) | NO | 0.00000 |  | ตกเบิกค่าจ้าง / overdue_salary | eba_labelNumber2pR |  |  |
| bonus | Double | decimal(21,5) | NO | 0.00000 |  | โบนัส / bonus | eba_labelNumber2pR |  |  |
| short_notice | Double | decimal(21,5) | NO | 0.00000 |  | ค่าบอกกล่าว / short_notice | eba_labelNumber2pR |  |  |
| severance | Double | decimal(21,5) | NO | 0.00000 |  | ค่าชดเชย / severance | eba_labelNumber2pR |  |  |
| total_revenue | Double | decimal(21,5) | NO | 0.00000 |  | รายได้รวมสุทธิ / total_revenue | eba_labelNumber2pR |  |  |
| social_security_expense | Double | decimal(21,5) | NO | 0.00000 |  | เงินประกันสังคม / social_security_expense | textNumber2p |  |  |
| provident_fund_expense | Double | decimal(21,5) | NO | 0.00000 |  | เงินสมทบกองทุนสำรองเลี้ยงชีพ / provident_fund_expense | textNumber2p |  |  |
| saving_expense | Double | decimal(21,5) | NO | 0.00000 |  | สหกรณ์ออมทรัพย์ / saving_expense | textNumber2p |  |  |
| other_expense1 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 1 / other_expense1 | textNumber2p |  |  |
| other_expense2 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 2 / other_expense2 | textNumber2p |  |  |
| other_expense3 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 3 / other_expense3 | textNumber2p |  |  |
| other_expense4 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 4 / other_expense4 | textNumber2p |  |  |
| other_expense5 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 5 / other_expense5 | textNumber2p |  |  |
| late_fine | Double | decimal(21,5) | NO | 0.00000 |  | หัก ขาดลาสาย / late_fine | eba_labelNumber2pR |  |  |
| gurantee_expense | Double | decimal(21,5) | NO | 0.00000 |  | หักเงินประกัน / gurantee_expense | eba_labelNumber2pR |  |  |
| incentive_expense | Double | decimal(21,5) | NO | 0.00000 |  | หัก Incentive / incentive_expense | eba_labelNumber2pR |  |  |
| loan_expense | Double | decimal(21,5) | NO | 0.00000 |  | หักเงินกู้ยืม / loan_expense | eba_labelNumber2pR |  |  |
| advance_salary | Double | decimal(21,5) | NO | 0.00000 |  | หักเงินจ่ายล่วงหน้า / advance_salary | eba_labelNumber2pR |  |  |
| special_expense | Double | decimal(21,5) | NO | 0.00000 |  | หักเงินพิเศษ / special_expense | eba_labelNumber2pR |  |  |
| damage_expense | Double | decimal(21,5) | NO | 0.00000 |  | หักค่าของเสียหาย / damage_expense | eba_labelNumber2pR |  |  |
| total_expense | Double | decimal(21,5) | NO | 0.00000 |  | รายได้รวมสุทธิ / total_expense | eba_labelNumber2pR |  |  |
| tax | Double | decimal(21,5) | NO | 0.00000 |  | ภาษี / tax | eba_labelNumber2pR |  |  |
| estimate_annual_income | Double | decimal(21,5) | NO | 0.00000 |  | ประมาณการรายได้ต่อปี / estimate_annual_income | eba_labelNumber2pR |  |  |
| total_allowance | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมรายการลดหย่อน / total_allowance | eba_labelNumber2pR |  |  |
| accumulate_income | Double | decimal(21,5) | NO | 0.00000 |  | รายได้สุทธิคำนวณภาษี / accumulate_income | eba_labelNumber2pR |  |  |
| accumulate_tax | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีสะสม / accumulate_tax | eba_labelNumber2pR |  |  |
| accumulate_social_security | Double | decimal(21,5) | NO | 0.00000 |  | ประกันสังคมสะสม / accumulate_social_security | eba_labelNumber2pR |  |  |
| accumulate_provident_fund | Double | decimal(21,5) | NO | 0.00000 |  | กองทุนสำรองเลี่ยงชีพสะสม / accumulate_provident_fund | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEPAYROLLID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEEPAYROLL_UIL(EMPLOYEEPAYROLLID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEPAYROLLID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Employeepayrolla05_balance(){_setValue_From_Field('a05_balance', (((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0));}

function Employeepayrolla11_net_income(){_setValue_From_Field('a11_net_income', (((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0));}

function Employeepayrolla03_balance(){_setValue_From_Field('a03_balance', (_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0));}

function Employeepayrollc13_total_allowance(){_setValue_From_Field('c13_total_allowance', (_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0));}

function Employeepayrolla02_exempted_income(){_setValue_From_Field('a02_exempted_income', (((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0));}

function Employeepayrollcode(){_setValue_From_Field('newCode', (_getValue_From_Field('employeeCode')));}

function Employeepayrolla09_balance(){_setValue_From_Field('a09_balance', (((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0));}

function Employeepayrolla06_allowance(){_setValue_From_Field('a06_allowance', (((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0));}

function Employeepayrolla12_tax_compute(){_setValue_From_Field('a12_tax_compute', ((((((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0))*1.0)<=150000?0:
((((((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0))*1.0)<=300000?(((((((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0))*1.0)-150000)*0.05):((((((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0))*1.0)<=500000?7500+(((((((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0))*1.0)-300000)*0.1):((((((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0))*1.0)<=750000?27500+(((((((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0))*1.0)-500000)*0.15):((((((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0))*1.0)<=1000000?65000+(((((((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0))*1.0)-750000)*0.2):((((((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0))*1.0)<=2000000?115000+(((((((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0))*1.0)-1000000)*0.25):((((((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0))*1.0)<=4000000?365000+(((((((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0))*1.0)-2000000)*0.3):965000+((((((((((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0))*1.0)-(_getValue_From_Field('a08_donation_education')*1.0))*1.0)-(_getValue_From_Field('a10_other_donation')*1.0))*1.0)-4000000)*0.35))))))));}

function Employeepayrolla07_balance(){_setValue_From_Field('a07_balance', (((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*1.0)-(((((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)*1.0))*1.0)-(((((_getValue_From_Field('c01_taxpayer')*1.0)+(_getValue_From_Field('c02_spouse')*1.0)+(((_getValue_From_Field('c03_child_non_study_person')*1.0)*15000)*1.0)+(((_getValue_From_Field('c03_child_study_person')*1.0)*17000)*1.0)+(_getValue_From_Field('c04_father_taxpayer')*1.0)+(_getValue_From_Field('c04_mother_taxpayer')*1.0)+(_getValue_From_Field('c04_father_spouse')*1.0)+(_getValue_From_Field('c04_mother_spouse')*1.0)+(_getValue_From_Field('c05_disable_support')*1.0)+(_getValue_From_Field('c06_father_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_mother_taxpayer_insurance')*1.0)+(_getValue_From_Field('c06_father_spouse_insurance')*1.0)+(_getValue_From_Field('c06_mother_spouse_insurance')*1.0)+(_getValue_From_Field('c07_life_insurance')*1.0)+(_getValue_From_Field('c07_pension_insurance')*1.0)+(_getValue_From_Field('c08_provident_fund')*1.0)+(_getValue_From_Field('c09_rmf')*1.0)+(_getValue_From_Field('c10_ltf')*1.0)+(_getValue_From_Field('c11_loan_interest')*1.0)+(_getValue_From_Field('c12_social_security')*1.0))*1.0))*1.0));}

function Employeepayrolla04_expense(){_setValue_From_Field('a04_expense', (((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)>60000?60000:(((_getValue_From_Field('a01_salary')*1.0)-(((((_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0))*1.0))*1.0))*0.4)
)
;}

function Employeepayrollb06_total_exempted(){_setValue_From_Field('b06_total_exempted', (_getValue_From_Field('b01_provident_fund')*1.0)+(_getValue_From_Field('b02_government_pension_fund')*1.0)+(_getValue_From_Field('b03_private_teacher_aid_fund')*1.0)+(_getValue_From_Field('b04_income_exempted_amount')*1.0)+(_getValue_From_Field('b05_serverance_pay')*1.0));}

function Employeepayrollc03_child_non_study_allowance(){_setValue_From_Field('c03_child_non_study_allowance', (_getValue_From_Field('c03_child_non_study_person')*1.0)*15000);}

function Employeepayrollc03_child_study_allowance(){_setValue_From_Field('c03_child_study_allowance', (_getValue_From_Field('c03_child_study_person')*1.0)*17000);}

function recal(field) {if(field=='all'){try {Employeepayrollcode(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}}if(field == 'updateMaster.c05_disable_support'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.c04_father_spouse'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.c06_father_spouse_insurance'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.c04_mother_taxpayer'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.b05_serverance_pay'){Employeepayrolla05_balance();Employeepayrolla11_net_income();Employeepayrolla03_balance();Employeepayrolla02_exempted_income();Employeepayrolla09_balance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();Employeepayrolla04_expense();Employeepayrollb06_total_exempted();}if(field == 'updateMaster.c08_provident_fund'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.a08_donation_education'){Employeepayrolla11_net_income();Employeepayrolla09_balance();Employeepayrolla12_tax_compute();}if(field == 'updateMaster.c06_mother_spouse_insurance'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.c07_life_insurance'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.c03_child_non_study_person'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();Employeepayrollc03_child_non_study_allowance();}if(field == 'updateMaster.c12_social_security'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.c02_spouse'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.c06_mother_taxpayer_insurance'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.c11_loan_interest'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.c10_ltf'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.c04_mother_spouse'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.employeeCode'){Employeepayrollcode();}if(field == 'updateMaster.b04_income_exempted_amount'){Employeepayrolla05_balance();Employeepayrolla11_net_income();Employeepayrolla03_balance();Employeepayrolla02_exempted_income();Employeepayrolla09_balance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();Employeepayrolla04_expense();Employeepayrollb06_total_exempted();}if(field == 'updateMaster.b02_government_pension_fund'){Employeepayrolla05_balance();Employeepayrolla11_net_income();Employeepayrolla03_balance();Employeepayrolla02_exempted_income();Employeepayrolla09_balance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();Employeepayrolla04_expense();Employeepayrollb06_total_exempted();}if(field == 'updateMaster.c07_pension_insurance'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.c06_father_taxpayer_insurance'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.a10_other_donation'){Employeepayrolla11_net_income();Employeepayrolla12_tax_compute();}if(field == 'updateMaster.b01_provident_fund'){Employeepayrolla05_balance();Employeepayrolla11_net_income();Employeepayrolla03_balance();Employeepayrolla02_exempted_income();Employeepayrolla09_balance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();Employeepayrolla04_expense();Employeepayrollb06_total_exempted();}if(field == 'updateMaster.a01_salary'){Employeepayrolla05_balance();Employeepayrolla11_net_income();Employeepayrolla03_balance();Employeepayrolla09_balance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();Employeepayrolla04_expense();}if(field == 'updateMaster.c01_taxpayer'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.c09_rmf'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();}if(field == 'updateMaster.c03_child_study_person'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();Employeepayrollc03_child_study_allowance();}if(field == 'updateMaster.b03_private_teacher_aid_fund'){Employeepayrolla05_balance();Employeepayrolla11_net_income();Employeepayrolla03_balance();Employeepayrolla02_exempted_income();Employeepayrolla09_balance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();Employeepayrolla04_expense();Employeepayrollb06_total_exempted();}if(field == 'updateMaster.c04_father_taxpayer'){Employeepayrolla11_net_income();Employeepayrollc13_total_allowance();Employeepayrolla09_balance();Employeepayrolla06_allowance();Employeepayrolla12_tax_compute();Employeepayrolla07_balance();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
 function validateConstain() {
}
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
business-documents type=Employeepayroll
  standard
    states
    task-list
  business-document name=Employeepayroll type=Employeepayroll version=1
    states
    validation enable=true end-date=unbound start-date=23/12/2013 suspend=false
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
      init-attribute-member data-type=red.inf.employeepayroll.employeepayroll.EmployeepayrollModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_EMPLOYEEPAYROLL
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_EMPLOYEEPAYROLL`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

