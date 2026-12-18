# Payrolltransaction — PayRollTransaction / PayRollTransaction

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PayrolltransactionFacade |
| โมดูล | HR |
| ตารางหลัก | `payrolltransactionpayrolltransaction` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `payrolltransactionpayrolltransaction` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | text |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| processyear | Integer | decimal(10,0) | NO | 0 |  | ปี / processyear | labelNumberR |  |  |
| period | Integer | decimal(10,0) | NO | 0 |  | เดือน / period | labelNumberR |  |  |
| startdate | Date | date | NO |  |  | วันที่เริ่มต้น / startdate | labelDate |  |  |
| enddate | Date | date | NO |  |  | วันที่สิ้นสุด / enddate | labelDate |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE payrolltransactionpayrolltransaction_UIL(TXNO
)

### EmployeetypeItem — `payrolltransactionpayrolltransactionemployeetypeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| employeetypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeetypeCode | String | varchar(64) | NO |  |  | ประเภทพนักงาน / employeetype | labelText |  |  |
| employeetypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PAYROLLTRANSACTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PAYROLLTRANSACTION_UIL(PAYROLLTRANSACTIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(PAYROLLTRANSACTIONID
,DETAILORDERNO
)

### EmployeeItem — `payrolltransactionpayrolltransactionemployeeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | ข้อมูลพนักงาน / employee | labelText |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PAYROLLTRANSACTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PAYROLLTRANSACTION_UIL(PAYROLLTRANSACTIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(PAYROLLTRANSACTIONID
,DETAILORDERNO
)

### PayrollItem — `payrolltransactionpayrolltransactionpayrollitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| salary | Double | decimal(21,5) | NO | 0.00000 |  | เงินเดือน / salary | eba_labelNumber2pR |  |  |
| daily_wage | Double | decimal(21,5) | NO | 0.00000 |  | ค่าจ้างรายวัน / daily_wage | eba_labelNumber2pR |  |  |
| parttime_wage | Double | decimal(21,5) | NO | 0.00000 |  | ค่าแรง parttime / parttime_wage | eba_labelNumber2pR |  |  |
| position_allowance | Double | decimal(21,5) | NO | 0.00000 |  | เงินประจำตำแหน่ง / position_allowance | eba_labelNumber2pR |  |  |
| professional_fee | Double | decimal(21,5) | NO | 0.00000 |  | เงินค่าวิชาชีพ / professional_fee | eba_labelNumber2pR |  |  |
| allowance | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเบี้ยเลี้ยง / allowance | eba_labelNumber2pR |  |  |
| gasoline_fee | Double | decimal(21,5) | NO | 0.00000 |  | ค่าน้ำมัน / gasoline_fee | eba_labelNumber2pR |  |  |
| car_depreciation | Double | decimal(21,5) | NO | 0.00000 |  | ค่าสึกหรอ / car_depreciation | eba_labelNumber2pR |  |  |
| mobile_allowance | Double | decimal(21,5) | NO | 0.00000 |  | ค่าโทรศัพท์ / mobile_allowance | eba_labelNumber2pR |  |  |
| other_income1 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 1 / other_income1 | eba_labelNumber2pR |  |  |
| other_income2 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 2 / other_income2 | eba_labelNumber2pR |  |  |
| other_income3 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 3 / other_income3 | eba_labelNumber2pR |  |  |
| other_income4 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 4 / other_income4 | eba_labelNumber2pR |  |  |
| other_income5 | Double | decimal(21,5) | NO | 0.00000 |  | รายได้อื่น 5 / other_income5 | eba_labelNumber2pR |  |  |
| deligent_allowance | Double | decimal(21,5) | NO | 0.00000 |  | เบี้ยขยัน / deligent_allowance | eba_labelNumber2pR |  |  |
| incentive | Double | decimal(21,5) | NO | 0.00000 |  | ค่า Incentive / incentive | eba_labelNumber2pR |  |  |
| overtime | Double | decimal(21,5) | NO | 0.00000 |  | ค่าล่วงเวลา / overtime | eba_labelNumber2pR |  |  |
| overtime1x | Double | decimal(21,5) | NO | 0.00000 |  | OTx1 (บาท) / overtime1x | eba_labelNumber2pR |  |  |
| overtime1_5x | Double | decimal(21,5) | NO | 0.00000 |  | OTx1.5 (บาท) / overtime1_5x | eba_labelNumber2pR |  |  |
| overtime2x | Double | decimal(21,5) | NO | 0.00000 |  | OTx2 (บาท) / overtime2x | eba_labelNumber2pR |  |  |
| overtime3x | Double | decimal(21,5) | NO | 0.00000 |  | OTx3 (บาท) / overtime3x | eba_labelNumber2pR |  |  |
| overtime1x_hour | Double | decimal(21,5) | NO | 0.00000 |  | OTx1 (ชม.) / overtime1x_hour | eba_labelNumber2pR |  |  |
| overtime1_5x_hour | Double | decimal(21,5) | NO | 0.00000 |  | OTx1.5 (ชม.) / overtime1_5x_hour | eba_labelNumber2pR |  |  |
| overtime2x_hour | Double | decimal(21,5) | NO | 0.00000 |  | OTx2 (ชม.) / overtime2x_hour | eba_labelNumber2pR |  |  |
| overtime3x_hour | Double | decimal(21,5) | NO | 0.00000 |  | OTx3 (ชม.) / overtime3x_hour | eba_labelNumber2pR |  |  |
| parttime_hour | Double | decimal(21,5) | NO | 0.00000 |  | Parttime (ชม.) / parttime_hour | eba_labelNumber2pR |  |  |
| parttime | Double | decimal(21,5) | NO | 0.00000 |  | Parttime (บาท) / parttime | eba_labelNumber2pR |  |  |
| special_income | Double | decimal(21,5) | NO | 0.00000 |  | เงินพิเศษ / special_income | eba_labelNumber2pR |  |  |
| overdue_salary | Double | decimal(21,5) | NO | 0.00000 |  | ตกเบิกค่าจ้าง / overdue_salary | eba_labelNumber2pR |  |  |
| bonus | Double | decimal(21,5) | NO | 0.00000 |  | โบนัส / bonus | eba_labelNumber2pR |  |  |
| short_notice | Double | decimal(21,5) | NO | 0.00000 |  | ค่าบอกกล่าว / short_notice | eba_labelNumber2pR |  |  |
| severance | Double | decimal(21,5) | NO | 0.00000 |  | ค่าชดเชย / severance | eba_labelNumber2pR |  |  |
| total_revenue | Double | decimal(21,5) | NO | 0.00000 |  | รายได้รวมสุทธิ / total_revenue | eba_labelNumber2pR |  |  |
| social_security_expense | Double | decimal(21,5) | NO | 0.00000 |  | เงินประกันสังคม / social_security_expense | eba_labelNumber2pR |  |  |
| provident_fund_expense | Double | decimal(21,5) | NO | 0.00000 |  | เงินสมทบกองทุนสำรองเลี้ยงชีพ / provident_fund_expense | eba_labelNumber2pR |  |  |
| saving_expense | Double | decimal(21,5) | NO | 0.00000 |  | สหกรณ์ออมทรัพย์ / saving_expense | eba_labelNumber2pR |  |  |
| other_expense1 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 1 / other_expense1 | eba_labelNumber2pR |  |  |
| other_expense2 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 2 / other_expense2 | eba_labelNumber2pR |  |  |
| other_expense3 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 3 / other_expense3 | eba_labelNumber2pR |  |  |
| other_expense4 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 4 / other_expense4 | eba_labelNumber2pR |  |  |
| other_expense5 | Double | decimal(21,5) | NO | 0.00000 |  | รายหักอื่น 5 / other_expense5 | eba_labelNumber2pR |  |  |
| late_fine | Double | decimal(21,5) | NO | 0.00000 |  | หัก ขาดลาสาย / late_fine | eba_labelNumber2pR |  |  |
| gurantee_expense | Double | decimal(21,5) | NO | 0.00000 |  | หักเงินประกัน / gurantee_expense | eba_labelNumber2pR |  |  |
| incentive_expense | Double | decimal(21,5) | NO | 0.00000 |  | หัก Incentive / incentive_expense | eba_labelNumber2pR |  |  |
| loan_expense | Double | decimal(21,5) | NO | 0.00000 |  | หักเงินกู้ยืม / loan_expense | eba_labelNumber2pR |  |  |
| advance_salary | Double | decimal(21,5) | NO | 0.00000 |  | หักเงินจ่ายล่วงหน้า / advance_salary | eba_labelNumber2pR |  |  |
| special_expense | Double | decimal(21,5) | NO | 0.00000 |  | หักเงินพิเศษ / special_expense | eba_labelNumber2pR |  |  |
| damage_expense | Double | decimal(21,5) | NO | 0.00000 |  | หักค่าของเสียหาย / damage_expense | eba_labelNumber2pR |  |  |
| total_expense | Double | decimal(21,5) | NO | 0.00000 |  | รายได้รวมสุทธิ / total_expense | eba_labelNumber2pR |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | ข้อมูลพนักงาน / employee | labelText |  |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | แผนก / department | labelText |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| positionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| positionCode | String | varchar(64) | NO |  |  | ตำแหน่ง / position | labelText |  |  |
| positionName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PAYROLLTRANSACTIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PAYROLLTRANSACTION_UIL(PAYROLLTRANSACTIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(PAYROLLTRANSACTIONID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue(){_setValue_From_Field('total_revenue', (_getValue_From_Field('salary')*1.0)+(_getValue_From_Field('position_allowance')*1.0)+(_getValue_From_Field('professional_fee')*1.0)+(_getValue_From_Field('allowance')*1.0)+(_getValue_From_Field('gasoline_fee')*1.0)+(_getValue_From_Field('car_depreciation')*1.0)+(_getValue_From_Field('mobile_allowance')*1.0)+(_getValue_From_Field('other_income1')*1.0)+(_getValue_From_Field('other_income2')*1.0)+(_getValue_From_Field('other_income3')*1.0)+(_getValue_From_Field('other_income4')*1.0)+(_getValue_From_Field('other_income5')*1.0)+(_getValue_From_Field('deligent_allowance')*1.0)+(_getValue_From_Field('incentive')*1.0)+(_getValue_From_Field('overtime')*1.0)+(((_getValue_From_Field('daily_wage')*1.0)*(_getValue_From_Field('overtime1x_hour')*1.0))*1.0)+(((_getValue_From_Field('daily_wage')*1.0)*(_getValue_From_Field('overtime1_5x_hour')*1.5))*1.0)+(((_getValue_From_Field('daily_wage')*1.0)*(_getValue_From_Field('overtime2x_hour')*2.0))*1.0)+(((_getValue_From_Field('daily_wage')*1.0)*(_getValue_From_Field('overtime3x_hour')*3.0))*1.0)+(_getValue_From_Field('special_income')*1.0)+(_getValue_From_Field('overdue_salary')*1.0)+(_getValue_From_Field('bonus')*1.0)+(_getValue_From_Field('short_notice')*1.0)+(_getValue_From_Field('severance')*1.0)+(((_getValue_From_Field('daily_wage')*1.0)*(_getValue_From_Field('overtime1_5x_hour')*1.5))*1.0));}

function PayrolltransactionPayrollItemPayrolltransactionPayrollItemparttime(){_setValue_From_Field('parttime', (_getValue_From_Field('parttime_hour')*1.0)*(_getValue_From_Field('parttime_wage')*1.0));}

function PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime3x(){_setValue_From_Field('overtime3x', (_getValue_From_Field('daily_wage')*1.0)*(_getValue_From_Field('overtime3x_hour')*3.0));}

function PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime2x(){_setValue_From_Field('overtime2x', (_getValue_From_Field('daily_wage')*1.0)*(_getValue_From_Field('overtime2x_hour')*2.0));}

function PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense(){_setValue_From_Field('total_expense', (_getValue_From_Field('social_security_expense')*1.0)-(_getValue_From_Field('provident_fund_expense')*1.0)-(_getValue_From_Field('saving_expense')*1.0)-(_getValue_From_Field('other_expense1')*1.0)-(_getValue_From_Field('other_expense2')*1.0)-(_getValue_From_Field('other_expense3')*1.0)-(_getValue_From_Field('other_expense4')*1.0)-(_getValue_From_Field('other_expense5')*1.0)-(_getValue_From_Field('late_fine')*1.0)-(_getValue_From_Field('gurantee_expense')*1.0)-(_getValue_From_Field('incentive_expense')*1.0)-(_getValue_From_Field('loan_expense')*1.0)-(_getValue_From_Field('advance_salary')*1.0)-(_getValue_From_Field('special_expense')*1.0)-(_getValue_From_Field('damage_expense')*1.0));}

function PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime1_5x(){_setValue_From_Field('overtime1_5x', (_getValue_From_Field('daily_wage')*1.0)*(_getValue_From_Field('overtime1_5x_hour')*1.5));}

function PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime1x(){_setValue_From_Field('overtime1x', (_getValue_From_Field('daily_wage')*1.0)*(_getValue_From_Field('overtime1x_hour')*1.0));}

function recal(field) {if(field=='all'){try {PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime1x(); }catch(Exception){}try {PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue(); }catch(Exception){}try {PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime3x(); }catch(Exception){}try {PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime1_5x(); }catch(Exception){}try {PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime2x(); }catch(Exception){}try {PayrolltransactionPayrollItemPayrolltransactionPayrollItemparttime(); }catch(Exception){}try {PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense(); }catch(Exception){}}if(field == 'DeleteItemFormPayrollItem.other_income4'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.provident_fund_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.social_security_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.overdue_salary'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.salary'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.mobile_allowance'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.parttime_wage'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemparttime();}if(field == 'DeleteItemFormPayrollItem.allowance'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.overtime1x_hour'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime1x();}if(field == 'DeleteItemFormPayrollItem.loan_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.other_income1'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.other_expense1'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.other_expense2'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.other_income2'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.bonus'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.position_allowance'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.other_income5'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.other_income3'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.overtime2x_hour'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime2x();}if(field == 'DeleteItemFormPayrollItem.incentive_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.other_expense3'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.advance_salary'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.damage_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.other_expense4'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.severance'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.professional_fee'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.overtime1_5x_hour'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime1_5x();}if(field == 'DeleteItemFormPayrollItem.incentive'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.other_expense5'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.gurantee_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.car_depreciation'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.saving_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.special_income'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.deligent_allowance'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.daily_wage'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime3x();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime2x();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime1_5x();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime1x();}if(field == 'DeleteItemFormPayrollItem.special_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.short_notice'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.parttime_hour'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemparttime();}if(field == 'DeleteItemFormPayrollItem.overtime'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'DeleteItemFormPayrollItem.late_fine'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'DeleteItemFormPayrollItem.overtime3x_hour'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime3x();}if(field == 'DeleteItemFormPayrollItem.gasoline_fee'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();} 
 
 try { flushAllField('DeleteItemFormPayrollItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormPayrollItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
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

function recal(field) {if(field=='all'){try {PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime1x(); }catch(Exception){}try {PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue(); }catch(Exception){}try {PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime3x(); }catch(Exception){}try {PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime1_5x(); }catch(Exception){}try {PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime2x(); }catch(Exception){}try {PayrolltransactionPayrollItemPayrolltransactionPayrollItemparttime(); }catch(Exception){}try {PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense(); }catch(Exception){}}if(field == 'updateMaster.special_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'updateMaster.car_depreciation'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.overtime2x_hour'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime2x();}if(field == 'updateMaster.professional_fee'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.other_expense3'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'updateMaster.saving_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'updateMaster.position_allowance'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.severance'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.incentive'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.mobile_allowance'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.other_income1'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.parttime_hour'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemparttime();}if(field == 'updateMaster.provident_fund_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'updateMaster.gasoline_fee'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.other_income5'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.incentive_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'updateMaster.other_expense1'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'updateMaster.deligent_allowance'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.damage_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'updateMaster.other_expense4'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'updateMaster.overtime1_5x_hour'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime1_5x();}if(field == 'updateMaster.allowance'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.bonus'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.short_notice'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.other_expense5'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'updateMaster.overtime1x_hour'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime1x();}if(field == 'updateMaster.daily_wage'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime3x();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime2x();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime1_5x();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime1x();}if(field == 'updateMaster.other_income3'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.salary'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.special_income'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.loan_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'updateMaster.overtime'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.late_fine'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'updateMaster.other_income4'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.other_expense2'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'updateMaster.parttime_wage'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemparttime();}if(field == 'updateMaster.gurantee_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'updateMaster.social_security_expense'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();}if(field == 'updateMaster.other_income2'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.overtime3x_hour'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();PayrolltransactionPayrollItemPayrolltransactionPayrollItemovertime3x();}if(field == 'updateMaster.overdue_salary'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_revenue();}if(field == 'updateMaster.advance_salary'){PayrolltransactionPayrollItemPayrolltransactionPayrollItemtotal_expense();} 
 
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
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Payrolltransaction
  standard
    states
    task-list
  business-document name=Payrolltransaction type=Payrolltransaction version=1
    states
    validation enable=true end-date=unbound start-date=27/01/2014 suspend=false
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
      init-attribute-member businessdocument-from=Payrollprofile data-type=red.inf.payrolltransaction.payrolltransaction.PayrolltransactionModel documenttype-from=Payrollprofile item-from=Master
        predefine-mappings
          predefine-mapping ⇒ Initial_PayrollTransaction
        attributes data-from=EmployeetypeItem data-to=EmployeetypeItem data-type=red.inf.payrolltransaction.payrolltransaction.PayrolltransactionEmployeetypeItemModel
          attribute data-from=employeetypeCode data-to=employeetypeCode data-type=java.lang.String isGroup=false
        attributes data-from=EmployeeItem data-to=EmployeeItem data-type=red.inf.payrolltransaction.payrolltransaction.PayrolltransactionEmployeeItemModel
          attribute data-from=employeeCode data-to=employeeCode data-type=java.lang.String isGroup=false
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`Initial_PayrollTransaction`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

