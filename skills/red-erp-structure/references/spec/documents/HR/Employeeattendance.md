# Employeeattendance — Employeeattendance / ข้อมูลเวลาทำงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | EmployeeattendanceFacade |
| โมดูล | HR |
| ตารางหลัก | `employeeattendanceemployeeattendance` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `employeeattendanceemployeeattendance` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสพนักงาน / code | labelTextLH | Y | opt: code |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelTextL |  |  |
| scanid | String | varchar(64) | NO |  |  | scanid / scanid | labelTextL |  |  |
| leaveprofileID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| leaveprofileCode | String | varchar(64) | NO |  |  | รหัสสิทธิ์การลา / leaveprofileCode | labelTextL |  |  |
| leaveprofileName | String | varchar(64) | NO |  |  | ชื่อสิทธิ์การลา / leaveprofileName | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  |  |  |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| employeeCode | String | varchar(64) | NO |  |  | รหัสพนักงาน / employeeCode | labelTextL | Y |  |
| employeeName | String | varchar(64) | NO |  |  | ชื่อพนักงาน / employeeName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE employeeattendanceemployeeattendance_UIL(CODE
)

### LeaveprofileItem — `employeeattendanceemployeeattendanceleaveprofileitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| fromdate | Date | date | NO |  |  | ตั้งแต่วันที่ / fromdate | labelDate |  |  |
| todate | Date | date | NO |  |  | ถึงวันที่ / todate | labelDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelTextL |  |  |
| vacation | Double | decimal(21,5) | NO | 0.00000 |  | ลาพักร้อน(สิทธิ์) / vacation | eba_labelNumber2pR |  |  |
| vacation_open | Double | decimal(21,5) | NO | 0.00000 |  | ลาพักร้อน(ยกมา) / vacation_open | eba_labelNumber2pR |  |  |
| vacation_use | Double | decimal(21,5) | NO | 0.00000 |  | ลาพักร้อน(ใช้ไป) / vacation_use | eba_labelNumber2pR |  |  |
| vacation_bal | Double | decimal(21,5) | NO | 0.00000 |  | ลาพักร้อน(คงเหลือ) / vacation_bal | eba_labelNumber2pR |  |  |
| casual | Double | decimal(21,5) | NO | 0.00000 |  | ลากิจ(สิทธิ์) / casual | eba_labelNumber2pR |  |  |
| casual_open | Double | decimal(21,5) | NO | 0.00000 |  | ลากิจ(ยกมา) / casual_open | eba_labelNumber2pR |  |  |
| casual_use | Double | decimal(21,5) | NO | 0.00000 |  | ลากิจ(ใช้ไป) / casual_use | eba_labelNumber2pR |  |  |
| casualn_bal | Double | decimal(21,5) | NO | 0.00000 |  | ลากิจ(คงเหลือ) / casualn_bal | eba_labelNumber2pR |  |  |
| sick | Double | decimal(21,5) | NO | 0.00000 |  | ลาป่วย(สิทธิ์) / sick | eba_labelNumber2pR |  |  |
| sick_open | Double | decimal(21,5) | NO | 0.00000 |  | ลาป่วย(ยกมา) / sick_open | eba_labelNumber2pR |  |  |
| sick_use | Double | decimal(21,5) | NO | 0.00000 |  | ลาป่วย(ใช้ไป) / sick_use | eba_labelNumber2pR |  |  |
| sick_bal | Double | decimal(21,5) | NO | 0.00000 |  | ลาป่วย(คงเหลือ) / sick_bal | eba_labelNumber2pR |  |  |
| sterilization | Double | decimal(21,5) | NO | 0.00000 |  | ลาทำหมัน(สิทธิ์) / sterilization | eba_labelNumber2pR |  |  |
| sterilization_open | Double | decimal(21,5) | NO | 0.00000 |  | ลาทำหมัน(ยกมา) / sterilization_open | eba_labelNumber2pR |  |  |
| sterilization_use | Double | decimal(21,5) | NO | 0.00000 |  | ลาทำหมัน(ใช้ไป) / sterilization_use | eba_labelNumber2pR |  |  |
| sterilization_bal | Double | decimal(21,5) | NO | 0.00000 |  | ลาทำหมัน(คงเหลือ) / sterilization_bal | eba_labelNumber2pR |  |  |
| maternit | Double | decimal(21,5) | NO | 0.00000 |  | ลาคลอด(สิทธิ์) / maternit | eba_labelNumber2pR |  |  |
| maternit_open | Double | decimal(21,5) | NO | 0.00000 |  | ลาคลอด(ยกมา) / maternit_open | eba_labelNumber2pR |  |  |
| maternit_use | Double | decimal(21,5) | NO | 0.00000 |  | ลาคลอด(ใช้ไป) / maternit_use | eba_labelNumber2pR |  |  |
| maternit_bal | Double | decimal(21,5) | NO | 0.00000 |  | ลาคลอด(คงเหลือ) / maternit_bal | eba_labelNumber2pR |  |  |
| marriage | Double | decimal(21,5) | NO | 0.00000 |  | ลาแต่งงาน(สิทธิ์) / marriage | eba_labelNumber2pR |  |  |
| marriage_open | Double | decimal(21,5) | NO | 0.00000 |  | ลาแต่งงาน(ยกมา) / marriage_open | eba_labelNumber2pR |  |  |
| marriage_use | Double | decimal(21,5) | NO | 0.00000 |  | ลาแต่งงาน(ใช้ไป) / marriage_use | eba_labelNumber2pR |  |  |
| marriageit_bal | Double | decimal(21,5) | NO | 0.00000 |  | ลาแต่งงาน(คงเหลือ) / marriageit_bal | eba_labelNumber2pR |  |  |
| military | Double | decimal(21,5) | NO | 0.00000 |  | ลาทหาร(สิทธิ์) / military | eba_labelNumber2pR |  |  |
| military_open | Double | decimal(21,5) | NO | 0.00000 |  | ลาทหาร(ยกมา) / military_open | eba_labelNumber2pR |  |  |
| military_use | Double | decimal(21,5) | NO | 0.00000 |  | ลาทหาร(ใช้ไป) / military_use | eba_labelNumber2pR |  |  |
| military_bal | Double | decimal(21,5) | NO | 0.00000 |  | ลาทหาร(คงเหลือ) / military_bal | eba_labelNumber2pR |  |  |
| ordinate | Double | decimal(21,5) | NO | 0.00000 |  | ลาอุปสมบท(สิทธิ์) / ordinate | eba_labelNumber2pR |  |  |
| ordinate_open | Double | decimal(21,5) | NO | 0.00000 |  | ลาอุปสมบท(ยกมา) / ordinate_open | eba_labelNumber2pR |  |  |
| ordinate_use | Double | decimal(21,5) | NO | 0.00000 |  | ลาอุปสมบท(ใช้ไป) / ordinate_use | eba_labelNumber2pR |  |  |
| ordinate_bal | Double | decimal(21,5) | NO | 0.00000 |  | ลาอุปสมบท(คงเหลือ) / ordinate_bal | eba_labelNumber2pR |  |  |
| funeral | Double | decimal(21,5) | NO | 0.00000 |  | ลาจัดงานศพ(สิทธิ์) / funeral | eba_labelNumber2pR |  |  |
| funeral_open | Double | decimal(21,5) | NO | 0.00000 |  | ลาจัดงานศพ(ยกมา) / funeral_open | eba_labelNumber2pR |  |  |
| funeral_use | Double | decimal(21,5) | NO | 0.00000 |  | ลาจัดงานศพ(ใช้ไป) / funeral_use | eba_labelNumber2pR |  |  |
| funeral_bal | Double | decimal(21,5) | NO | 0.00000 |  | ลาจัดงานศพ(คงเหลือ) / funeral_bal | eba_labelNumber2pR |  |  |
| train | Double | decimal(21,5) | NO | 0.00000 |  | ลาฝึกอบรม(สิทธิ์) / train | eba_labelNumber2pR |  |  |
| train_open | Double | decimal(21,5) | NO | 0.00000 |  | ลาฝึกอบรม(ยกมา) / train_open | eba_labelNumber2pR |  |  |
| train_use | Double | decimal(21,5) | NO | 0.00000 |  | ลาฝึกอบรม(ใช้ไป) / train_use | eba_labelNumber2pR |  |  |
| train_bal | Double | decimal(21,5) | NO | 0.00000 |  | ลาฝึกอบรม(คงเหลือ) / train_bal | eba_labelNumber2pR |  |  |
| other1 | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ1(สิทธิ์) / other1 | eba_labelNumber2pR |  |  |
| other1_open | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ1(ยกมา) / other1_open | eba_labelNumber2pR |  |  |
| other1_use | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ1(ใช้ไป) / other1_use | eba_labelNumber2pR |  |  |
| other1_bal | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ1(คงเหลือ) / other1_bal | eba_labelNumber2pR |  |  |
| other2 | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ2(สิทธิ์) / other2 | eba_labelNumber2pR |  |  |
| other2_open | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ2(ยกมา) / other2_open | eba_labelNumber2pR |  |  |
| other2_use | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ2(ใช้ไป) / other2_use | eba_labelNumber2pR |  |  |
| other2_bal | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ2(คงเหลือ) / other2_bal | eba_labelNumber2pR |  |  |
| other3 | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ3(สิทธิ์) / other3 | eba_labelNumber2pR |  |  |
| other3_open | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ3(ยกมา) / other3_open | eba_labelNumber2pR |  |  |
| other3_use | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ3(ใช้ไป) / other3_use | eba_labelNumber2pR |  |  |
| other3_bal | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ3(คงเหลือ) / other3_bal | eba_labelNumber2pR |  |  |
| leaveprofileID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| leaveprofileCode | String | varchar(64) | NO |  |  | รหัสสิทธิ์การลา / leaveprofileCode | labelTextL |  |  |
| leaveprofileName | String | varchar(64) | NO |  |  | ชื่อสิทธิ์การลา / leaveprofileName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEATTENDANCEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEEATTENDANCE_UIL(EMPLOYEEATTENDANCEID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEATTENDANCEID
,DETAILORDERNO
)

### LateItem — `employeeattendanceemployeeattendancelateitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| late_date | Date | date | NO |  |  | วันที่สาย / late_date | labelDate |  |  |
| late_time | Time | time | NO |  |  | สาย / late_time | eba_textTimeHMS |  |  |
| dscription | String | varchar(64) | NO |  |  | รายละเอียด / dscription | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEATTENDANCEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEEATTENDANCE_UIL(EMPLOYEEATTENDANCEID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEATTENDANCEID
,DETAILORDERNO
)

### LeaveItem — `employeeattendanceemployeeattendanceleaveitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| fromdate | Date | date | NO |  |  | ตั้งแต่วันที่ / fromdate | labelDate |  |  |
| fromtime | Time | time | NO |  |  | ลาตั้งแต่เวลา / fromtime | eba_textTimeHMS |  |  |
| todate | Date | date | NO |  |  | ถึงวันที่ / todate | labelDate |  |  |
| totime | Time | time | NO |  |  | ลาถึงเวลา / totime | eba_textTimeHMS |  |  |
| cause | String | varchar(64) | NO |  |  | เหตุผลการลา / cause | labelText |  |  |
| refdocno | String | varchar(64) | NO |  |  | เลขที่ใบลา / refdocno | labelText |  |  |
| leavedate | Date | date | NO |  |  | วันที่ใบลา / leavedate | labelDate |  |  |
| leavetypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| leavetypeCode | String | varchar(64) | NO |  |  | ประเภทการลา / leavetype | labelText |  |  |
| leavetypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEATTENDANCEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEEATTENDANCE_UIL(EMPLOYEEATTENDANCEID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEATTENDANCEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Employeeattendancecode(){_setValue_From_Field('newCode', (_getValue_From_Field('employeeCode')));}

function EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemcasualn_bal(){_setValue_From_Field('casualn_bal', (_getValue_From_Field('casual')*1.0)+(_getValue_From_Field('casual_open')*1.0)-(_getValue_From_Field('casual_use')*1.0));}

function EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemtrain_bal(){_setValue_From_Field('train_bal', (_getValue_From_Field('train')*1.0)+(_getValue_From_Field('train_open')*1.0)-(_getValue_From_Field('train_use')*1.0));}

function EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother2_bal(){_setValue_From_Field('other2_bal', (_getValue_From_Field('other2')*1.0)+(_getValue_From_Field('other2_open')*1.0)-(_getValue_From_Field('other2_use')*1.0));}

function EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsick_bal(){_setValue_From_Field('sick_bal', (_getValue_From_Field('sick')*1.0)+(_getValue_From_Field('sick_open')*1.0)-(_getValue_From_Field('sick_use')*1.0));}

function EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemvacation_bal(){_setValue_From_Field('vacation_bal', (_getValue_From_Field('vacation')*1.0)+(_getValue_From_Field('vacation_open')*1.0)-(_getValue_From_Field('vacation_use')*1.0));}

function EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemfuneral_bal(){_setValue_From_Field('funeral_bal', (_getValue_From_Field('funeral')*1.0)+(_getValue_From_Field('funeral_open')*1.0)-(_getValue_From_Field('funeral_use')*1.0));}

function EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother1_bal(){_setValue_From_Field('other1_bal', (_getValue_From_Field('other1')*1.0)+(_getValue_From_Field('other1_open')*1.0)-(_getValue_From_Field('other1_use')*1.0));}

function EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemordinate_bal(){_setValue_From_Field('ordinate_bal', (_getValue_From_Field('ordinate')*1.0)+(_getValue_From_Field('ordinate_open')*1.0)-(_getValue_From_Field('ordinate_use')*1.0));}

function EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsterilization_bal(){_setValue_From_Field('sterilization_bal', (_getValue_From_Field('sterilization')*1.0)+(_getValue_From_Field('sterilization_open')*1.0)-(_getValue_From_Field('sterilization_use')*1.0));}

function EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmarriageit_bal(){_setValue_From_Field('marriageit_bal', (_getValue_From_Field('marriage')*1.0)+(_getValue_From_Field('marriage_open')*1.0)-(_getValue_From_Field('marriage_use')*1.0));}

function EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother3_bal(){_setValue_From_Field('other3_bal', (_getValue_From_Field('other3')*1.0)+(_getValue_From_Field('other3_open')*1.0)-(((_getValue_From_Field('other3')*1.0)+(_getValue_From_Field('other3_open')*1.0)-(_getValue_From_Field('other3_bal')*1.0))*1.0));}

function EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmaternit_bal(){_setValue_From_Field('maternit_bal', (_getValue_From_Field('maternit')*1.0)+(_getValue_From_Field('maternit_open')*1.0)-(_getValue_From_Field('maternit_use')*1.0));}

function EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmilitary_bal(){_setValue_From_Field('military_bal', (_getValue_From_Field('military')*1.0)+(_getValue_From_Field('military_open')*1.0)-(_getValue_From_Field('military_use')*1.0));}

function recal(field) {if(field=='all'){try {Employeeattendancecode(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmarriageit_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmaternit_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemcasualn_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother1_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmilitary_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother2_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemfuneral_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsick_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother3_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemtrain_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemordinate_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemvacation_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsterilization_bal(); }catch(Exception){}}if(field == 'DeleteItemFormLeaveprofileItem.ordinate_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemordinate_bal();}if(field == 'DeleteItemFormLeaveprofileItem.other3_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother3_bal();}if(field == 'DeleteItemFormLeaveprofileItem.other2_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother2_bal();}if(field == 'DeleteItemFormLeaveprofileItem.sick_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsick_bal();}if(field == 'DeleteItemFormLeaveprofileItem.marriage_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmarriageit_bal();}if(field == 'DeleteItemFormLeaveprofileItem.ordinate_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemordinate_bal();}if(field == 'DeleteItemFormLeaveprofileItem.funeral_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemfuneral_bal();}if(field == 'DeleteItemFormLeaveprofileItem.train_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemtrain_bal();}if(field == 'DeleteItemFormLeaveprofileItem.sterilization_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsterilization_bal();}if(field == 'DeleteItemFormLeaveprofileItem.other2'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother2_bal();}if(field == 'DeleteItemFormLeaveprofileItem.sick'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsick_bal();}if(field == 'DeleteItemFormLeaveprofileItem.maternit_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmaternit_bal();}if(field == 'DeleteItemFormLeaveprofileItem.funeral_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemfuneral_bal();}if(field == 'DeleteItemFormLeaveprofileItem.train_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemtrain_bal();}if(field == 'DeleteItemFormLeaveprofileItem.military'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmilitary_bal();}if(field == 'DeleteItemFormLeaveprofileItem.other2_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother2_bal();}if(field == 'DeleteItemFormLeaveprofileItem.vacation_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemvacation_bal();}if(field == 'DeleteItemFormLeaveprofileItem.casual'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemcasualn_bal();}if(field == 'DeleteItemFormLeaveprofileItem.maternit'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmaternit_bal();}if(field == 'DeleteItemFormLeaveprofileItem.vacation_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemvacation_bal();}if(field == 'DeleteItemFormLeaveprofileItem.other1'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother1_bal();}if(field == 'DeleteItemFormLeaveprofileItem.ordinate'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemordinate_bal();}if(field == 'DeleteItemFormLeaveprofileItem.funeral'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemfuneral_bal();}if(field == 'updateMaster.employeeCode'){Employeeattendancecode();}if(field == 'DeleteItemFormLeaveprofileItem.sterilization_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsterilization_bal();}if(field == 'DeleteItemFormLeaveprofileItem.sick_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsick_bal();}if(field == 'DeleteItemFormLeaveprofileItem.train'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemtrain_bal();}if(field == 'DeleteItemFormLeaveprofileItem.marriage'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmarriageit_bal();}if(field == 'DeleteItemFormLeaveprofileItem.casual_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemcasualn_bal();}if(field == 'DeleteItemFormLeaveprofileItem.other1_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother1_bal();}if(field == 'DeleteItemFormLeaveprofileItem.other3'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother3_bal();}if(field == 'DeleteItemFormLeaveprofileItem.vacation'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemvacation_bal();}if(field == 'DeleteItemFormLeaveprofileItem.military_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmilitary_bal();}if(field == 'DeleteItemFormLeaveprofileItem.maternit_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmaternit_bal();}if(field == 'DeleteItemFormLeaveprofileItem.marriage_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmarriageit_bal();}if(field == 'DeleteItemFormLeaveprofileItem.military_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmilitary_bal();}if(field == 'DeleteItemFormLeaveprofileItem.sterilization'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsterilization_bal();}if(field == 'DeleteItemFormLeaveprofileItem.other1_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother1_bal();}if(field == 'DeleteItemFormLeaveprofileItem.casual_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemcasualn_bal();} 
 
 try { flushAllField('DeleteItemFormLeaveprofileItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormLeaveprofileItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function recal(field) {if(field=='all'){try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmarriageit_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmaternit_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemcasualn_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother1_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmilitary_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemfuneral_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother2_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsick_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother3_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemtrain_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemordinate_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemvacation_bal(); }catch(Exception){}try {EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsterilization_bal(); }catch(Exception){}}if(field == 'updateMaster.other1'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother1_bal();}if(field == 'updateMaster.funeral'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemfuneral_bal();}if(field == 'updateMaster.marriage_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmarriageit_bal();}if(field == 'updateMaster.other2_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother2_bal();}if(field == 'updateMaster.casual_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemcasualn_bal();}if(field == 'updateMaster.marriage'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmarriageit_bal();}if(field == 'updateMaster.vacation_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemvacation_bal();}if(field == 'updateMaster.vacation_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemvacation_bal();}if(field == 'updateMaster.sterilization_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsterilization_bal();}if(field == 'updateMaster.sick_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsick_bal();}if(field == 'updateMaster.vacation'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemvacation_bal();}if(field == 'updateMaster.casual'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemcasualn_bal();}if(field == 'updateMaster.military_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmilitary_bal();}if(field == 'updateMaster.ordinate'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemordinate_bal();}if(field == 'updateMaster.funeral_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemfuneral_bal();}if(field == 'updateMaster.train_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemtrain_bal();}if(field == 'updateMaster.marriage_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmarriageit_bal();}if(field == 'updateMaster.military'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmilitary_bal();}if(field == 'updateMaster.other1_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother1_bal();}if(field == 'updateMaster.ordinate_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemordinate_bal();}if(field == 'updateMaster.other1_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother1_bal();}if(field == 'updateMaster.train_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemtrain_bal();}if(field == 'updateMaster.ordinate_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemordinate_bal();}if(field == 'updateMaster.sick_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsick_bal();}if(field == 'updateMaster.maternit_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmaternit_bal();}if(field == 'updateMaster.sterilization'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsterilization_bal();}if(field == 'updateMaster.military_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmilitary_bal();}if(field == 'updateMaster.maternit'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmaternit_bal();}if(field == 'updateMaster.funeral_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemfuneral_bal();}if(field == 'updateMaster.train'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemtrain_bal();}if(field == 'updateMaster.other2_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother2_bal();}if(field == 'updateMaster.other2'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother2_bal();}if(field == 'updateMaster.other3_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother3_bal();}if(field == 'updateMaster.sterilization_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsterilization_bal();}if(field == 'updateMaster.maternit_open'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemmaternit_bal();}if(field == 'updateMaster.other3'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemother3_bal();}if(field == 'updateMaster.casual_use'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemcasualn_bal();}if(field == 'updateMaster.sick'){EmployeeattendanceLeaveprofileItemEmployeeattendanceLeaveprofileItemsick_bal();} 
 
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
business-documents type=Employeeattendance
  standard
    states
    task-list
  business-document name=Employeeattendance type=Employeeattendance version=1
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
      init-attribute-member data-type=red.inf.employeeattendance.employeeattendance.EmployeeattendanceModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_EMPLOYEEATTENDANCE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_EMPLOYEEATTENDANCE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

