# Employee —  Employee - พนักงาน       / พนักงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | EmployeeFacade |
| โมดูล | HR |
| ตารางหลัก | `employeeemployee` (UAT ~33 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `employeeemployee` (UAT ~33 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(64) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสพนักงาน / Title Name(TH) | labelTextLH | Y | opt: code |
| titlename | String | varchar(64) | NO |  |  | คำนำหน้าชื่อ(ไทย) / name(TH) | text |  |  |
| name | String | varchar(64) | NO |  |  | ชื่อ(ไทย) / usagestatus | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  | MUL | สถานะการใช้งาน / Lastname(TH) | select |  | opt: usagestatus |
| lastname | String | varchar(64) | NO |  |  | นามสกุล(ไทย) / Title Name(TH) | labelTextL | Y |  |
| titlename_e | String | varchar(64) | NO |  |  | คำนำหน้าชื่อ(อังกฤษ) / Name(E) | text |  |  |
| name_e | String | varchar(64) | NO |  |  | ชื่อ(อังกฤษ) / Lastname(E) | text |  |  |
| lastname_e | String | varchar(64) | NO |  |  | นามสกุล(อังกฤษ) / EmployeeStatus | text |  |  |
| employeestatus | String | varchar(64) | NO |  |  | สถานะการทำงาน / Sex | select |  | opt: employeestatus |
| sex | String | varchar(64) | NO |  |  | เพศ / Weight | radio |  | opt: sex |
| weight | Double | decimal(21,5) | NO | 0.00000 |  | น้ำหนัก / High | textNumber2p |  |  |
| height | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนสูง / Telephone No. | textNumber2p |  |  |
| telno | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / Mobile No. | text |  |  |
| mobile | String | varchar(64) | NO |  |  | เบอร์มือถือ / E-mail | text |  |  |
| email | String | varchar(64) | NO |  |  | อีเมล / Social Key | text |  |  |
| social_key | String | varchar(64) | NO |  |  | คีย์ของ Line / Birthdate | text |  |  |
| signature | String | varchar(250) | NO |  |  | ลายเซ็น / signature | upload |  |  |
| downloadsignature | String | varchar(250) | NO |  |  | downloadลายเซ็น / downloadsignature | downloadfromupload |  | opt: downloadsignature |
| birthdate | Date | date | NO |  |  | วัน เดือน ปีเกิด / Place Of Birth | textDate |  |  |
| placebirth | String | varchar(64) | NO |  |  | เกิดที่จังหวัด / ID Card / Passportbook No. | text |  |  |
| idcard | String | varchar(64) | NO |  |  | เลขที่บัตรประชาชน/หนังสือเดินทางเลขที่ / Issued Place | text |  |  |
| issuedplace | String | varchar(64) | NO |  |  | สถานที่ออก / Issued Date | text |  |  |
| issueddate | Date | date | NO |  |  | วันที่ออก / Expired Date | textDate |  |  |
| expireddate | Date | date | NO |  |  | วันที่หมดอายุ / bloodgroup | textDate |  |  |
| bloodgroup | String | varchar(64) | NO |  |  | กลุ่มเลือด / Nationality | radio |  | opt: bloodgroup |
| nationality | String | varchar(64) | NO |  |  | สัญชาติ / Race | text |  |  |
| race | String | varchar(64) | NO |  |  | เชื้อชาติ / Religion | text |  |  |
| religion | String | varchar(64) | NO |  |  | ศาสนา / address_building | text |  |  |
| address_building | String | varchar(64) | NO |  |  | อาคาร / address_no | text |  |  |
| address_no | String | varchar(64) | NO |  |  | เลขที่ / address_floor | text |  |  |
| address_floor | String | varchar(64) | NO |  |  | ชั้นที่ / address_village | text |  |  |
| address_village | String | varchar(64) | NO |  |  | หมู่บ้าน / address_moo | text |  |  |
| address_moo | String | varchar(64) | NO |  |  | หมู่ที่ / address_soi | text |  |  |
| address_soi | String | varchar(64) | NO |  |  | ตรอก/ซอย / address_road | text |  |  |
| address_road | String | varchar(64) | NO |  |  | ถนน / address_subdistrict | text |  |  |
| address_subdistrict | String | varchar(64) | NO |  |  | ตำบล/แขวง / address_district | text |  |  |
| address_district | String | varchar(64) | NO |  |  | อำเภอ/เขต / address_province | text |  |  |
| address_province | String | varchar(64) | NO |  |  | จังหวัด / address_postal | text |  |  |
| address_postal | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / homeregis_building | text |  |  |
| homeregis_building | String | varchar(64) | NO |  |  | อาคาร / homeregis_no | text |  |  |
| homeregis_no | String | varchar(64) | NO |  |  | เลขที่ / homeregis_floor | text |  |  |
| homeregis_floor | String | varchar(64) | NO |  |  | ชั้นที่ / homeregis_village | text |  |  |
| homeregis_village | String | varchar(64) | NO |  |  | หมู่บ้าน / homeregis_moo | text |  |  |
| homeregis_moo | String | varchar(64) | NO |  |  | หมู่ที่ / homeregis_soi | text |  |  |
| homeregis_soi | String | varchar(64) | NO |  |  | ตรอก/ซอย / homeregis_road | text |  |  |
| homeregis_road | String | varchar(64) | NO |  |  | ถนน / homeregis_subdistrict | text |  |  |
| homeregis_subdistrict | String | varchar(64) | NO |  |  | ตำบล/แขวง / homeregis_district | text |  |  |
| homeregis_district | String | varchar(64) | NO |  |  | อำเภอ/เขต / homeregis_province | text |  |  |
| homeregis_province | String | varchar(64) | NO |  |  | จังหวัด / homeregis_postal | text |  |  |
| homeregis_postal | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / homeregis_postal | text |  |  |
| scanid | String | varchar(64) | NO |  |  | รหัสเข้างาน / scanid | text |  |  |
| startdate | Date | date | NO |  |  | วันที่เริ่มงาน / startdate | textDate |  |  |
| enddate | Date | date | NO |  |  | ทำงานวันสุดท้าย / enddate | textDate |  |  |
| effective_out_date | Date | date | NO |  |  | วันที่มีผลลาออก / effective_out_date | textDate |  |  |
| drive_auto | String | varchar(64) | NO |  |  | ขับรถยนต์ / drive_auto | radio |  | opt: drive_auto |
| auto_licence_no | String | varchar(64) | NO |  |  | ใบขับขี่รถยนต์เลขที่ / auto_licence_no | text |  |  |
| drive_motorcycle | String | varchar(64) | NO |  |  | ขี่จักรยานยนต์ / drive_motorcycle | radio |  | opt: drive_motorcycle |
| motorcycle_licence_no | String | varchar(64) | NO |  |  | ใบขับขี่รถจักรยานยนต์เลขที่ / motorcycle_licence_no | text |  |  |
| private_owned_auto | String | varchar(64) | NO |  |  | รถยนต์ส่วนตัว / private_owned_auto | radio |  | opt: private_owned_auto |
| private_owned_motorcycle | String | varchar(64) | NO |  |  | รถจักรยานยนต์ส่วนตัว / private_owned_motorcycle | radio |  | opt: private_owned_motorcycle |
| username | String | varchar(64) | NO |  | MUL | ชื่อผู้ใช้ / username | text | Y |  |
| maritalstatus | String | varchar(64) | NO |  |  | สถานภาพการสมรส / Marital Status | radio |  | opt: maritalstatus |
| militarystatus | String | varchar(64) | NO |  |  | สถานภาพทางทหาร / Military status | radio |  | opt: militarystatus |
| military_year | String | varchar(64) | NO |  |  | จะถูกเกณฑ์ในปี / military_year | text |  |  |
| idcard_doc | String | varchar(64) | NO |  |  | บัตรประชาชน / idcard_doc | upload |  |  |
| downloadidcard_doc | String | varchar(64) | YES |  |  | downloadบัตรประชาชน / downloadidcard_doc | downloadfromupload |  | opt: downloadidcard_doc |
| changename_doc | String | varchar(64) | NO |  |  | ใบเปลี่ยนชื่อ-นามสกุล / changename_doc | upload |  |  |
| downloadchangename_doc | String | varchar(64) | YES |  |  | downloadใบเปลี่ยนชื่อ-นามสกุล / downloadchangename_doc | downloadfromupload |  | opt: downloadchangename_doc |
| marriage_doc | String | varchar(64) | NO |  |  | ทะเบียนสมรส / marriage_doc | upload |  |  |
| downloadmarriage_doc | String | varchar(64) | YES |  |  | downloadทะเบียนสมรส / downloadmarriage_doc | downloadfromupload |  | opt: downloadmarriage_doc |
| household_registration_doc | String | varchar(64) | NO |  |  | ทะเบียนบ้าน / household_registration_doc | upload |  |  |
| downloadhousehold_registration_doc | String | varchar(64) | YES |  |  | downloadทะเบียนบ้าน / downloadhousehold_registration_doc | downloadfromupload |  | opt: downloadhousehold_registration_doc |
| education_doc | String | varchar(64) | NO |  |  | วุฒิการศึกษา / education_doc | text |  |  |
| educational_doc | String | varchar(64) | NO |  |  | วุฒิการศึกษา / educational_doc | upload |  |  |
| downloadeducational_doc | String | varchar(64) | YES |  |  | downloadวุฒิการศึกษา / downloadeducational_doc | downloadfromupload |  | opt: downloadeducational_doc |
| certificate_doc | String | varchar(64) | NO |  |  | ประกาศนียบัตร / certificate_doc | upload |  |  |
| downloadcertificate_doc | String | varchar(64) | YES |  |  | downloadประกาศนียบัตร / downloadcertificate_doc | downloadfromupload |  | opt: downloadcertificate_doc |
| auto_licence_doc | String | varchar(64) | NO |  |  | ใบขับขี่ / auto_licence_doc | upload |  |  |
| downloadauto_licence_doc | String | varchar(64) | YES |  |  | downloadใบขับขี่ / downloadauto_licence_doc | downloadfromupload |  | opt: downloadauto_licence_doc |
| bookbank_doc | String | varchar(64) | NO |  |  | หน้าบัญชีธนาคาร / bookbank_doc | upload |  |  |
| downloadbookbank_doc | String | varchar(64) | YES |  |  | downloadหน้าบัญชีธนาคาร / downloadbookbank_doc | downloadfromupload |  | opt: downloadbookbank_doc |
| caution_doc | String | varchar(64) | NO |  |  | หนังสือเตือน / caution_doc | upload |  |  |
| downloadcaution_doc | String | varchar(64) | YES |  |  | downloadหนังสือเตือน / downloadcaution_doc | downloadfromupload |  | opt: downloadcaution_doc |
| other_doc | String | varchar(64) | NO |  |  | อื่นๆ / other_doc | upload |  |  |
| downloadother_doc | String | varchar(64) | YES |  |  | downloadอื่นๆ / downloadother_doc | downloadfromupload |  | opt: downloadother_doc |
| personalpicture | String | varchar(64) | NO |  |  | รูปประจำตัว / Picture | upload |  |  |
| downloadpersonalpicture | String | varchar(64) | YES |  |  | downloadรูปประจำตัว / downloadPicture | downloadfromupload |  | opt: downloadpersonalpicture |
| view_all_branch | String | char(1) | YES | N |  | ทุกสาขา / view_all_branch | radio |  | opt: view_all_branch |
| view_all_journal | String | varchar(64) | NO |  |  | ทุกสมุดบัญชีรายวัน / view_all_journal | radio |  | opt: view_all_journal |
| view_all_charttype | String | varchar(64) | NO |  |  | ทุกหมวดบัญชี / view_all_charttype | radio |  | opt: view_all_charttype |
| depstatus | String | varchar(50) | YES |  |  | สถานะหน่วยงาน / depstatus | select |  | opt: depstatus |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / Code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| holidaygroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| holidaygroupCode | String | varchar(64) | NO |  |  | กลุ่มวันหยุด / holidaygroup | text |  |  |
| holidaygroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| branchCode | String | varchar(64) | NO |  |  | รหัสประจำสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อประจำสาขา / branchName | labelTextL | Y |  |
| typeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| typeCode | String | varchar(64) | NO |  |  | ประเภท / type | text |  |  |
| typeName | String | varchar(64) | NO |  |  |  |  |  |  |
| patternworkdayID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| patternworkdayCode | String | varchar(64) | NO |  |  | รูปแบบวันทำงาน / patternworkday | text |  |  |
| patternworkdayName | String | varchar(64) | NO |  |  |  |  |  |  |
| employeegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeegroupCode | String | varchar(64) | NO |  |  | กลุ่มพนักงาน / employeegroup | text |  |  |
| employeegroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| departmentCode | String | varchar(64) | NO |  |  | รหัสหน่วยงาน / departmentCode | labelTextL | Y |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อหน่วยงาน / departmentName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `TXTYPE` varchar(50), `PRESENTADDRESS` varchar(64), `HOMEREGIS` varchar(64), `RECRUITYEAR` varchar(64), `SHIFTID` decimal(10,0), `TITLENAMEID` decimal(10,0), `TITLENAME_EID` decimal(10,0), `REMOVESTATUS` varchar(64), `SHIFTNAME` varchar(64), `TITLENAMENAME` varchar(64), `TITLENAME_ECODE` varchar(64), `SHIFTCODE` varchar(64), `TITLENAME_ENAME` varchar(64), `TITLENAMECODE` varchar(64), `PARTYNAME` varchar(64), `POSITIONCODE` varchar(64), `PARTYID` decimal(10,0), `UNITNAME` varchar(64), `PARTYCODE` varchar(64), `UNITCODE` varchar(64), `UNITID` decimal(10,0), `POSITIONID` decimal(10,0), `POSITIONNAME` varchar(64), `POSITION_COMMANDNAME` varchar(64), `POSITION_COMMANDID` decimal(10,0), `POSITION_COMMANDCODE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `FIRST_NAME_TH` varchar(64), `LAST_NAME_TH` varchar(64), `STANDARD_CATALOG` char(1)

index: UNIQUE PRIMARY(id
) · employee_removestatus(REMOVESTATUS
) · employee_usagestatus(USAGESTATUS
) · employee_username_idx(USERNAME
) · UNIQUE employeeemployee_UIL(CODE
)

### DirectReportItem — `employeeemployeedirectreportitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | หมายเหตุ / description | labelText |  |  |
| directreporttoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| directreporttoCode | String | varchar(64) | NO |  |  | ผู้อนุมัติการขอซื้อ2 / directreportto | labelText |  |  |
| directreporttoName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEE_UIL(EMPLOYEEID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEID
,DETAILORDERNO
)

### DepartmentItem — `employeeemployeedepartmentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | หมายเหตุ / description | labelText |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | รหัสหน่วยงาน / departmentCode | labelTextL | Y |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อหน่วยงาน / departmentName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEE_UIL(EMPLOYEEID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEID
,DETAILORDERNO
)

### SubPositionItem — `employeeemployeesubpositionitem` (UAT ~16 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| is_main | String | varchar(64) | NO |  |  | ตำแหน่งหลัก / is_main | select |  | opt: is_main |
| description | String | varchar(64) | NO |  |  | หมายเหตุ / description | labelText |  |  |
| positionID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| positionCode | String | varchar(64) | NO |  |  | ตำแหน่ง / position | labelText |  |  |
| positionName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEE_UIL(EMPLOYEEID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEID
,DETAILORDERNO
) · employeeemployeesubpositionitem_positionid_idx(POSITIONID
)

### BranchItem — `employeeemployeebranchitem` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| branch_check | String | varchar(64) | NO | 1 | MUL | storgelocation / branch_check | select |  | opt: branch_check |
| description | String | varchar(64) | NO |  |  | หมายเหตุ / description | labelText |  |  |
| branch_check_outlet | String | varchar(64) | NO |  | MUL | outlet / branch_check_outlet | select |  | opt: branch_check_outlet |
| branchID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| branchCode | String | varchar(64) | NO |  | MUL | รหัสประจำสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อประจำสาขา / branchName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEE_UIL(EMPLOYEEID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEID
,DETAILORDERNO
) · employeebranchitem_branch_eheck_idx(BRANCH_CHECK
) · employeebranchitem_branch_eheck_outlet_idx(BRANCH_CHECK_OUTLET
) · employeebranchitem_branchcode_idx(BRANCHCODE
) · employeebranchitem_branchid_idx(BRANCHID
) · employeebranchitem_employeeid_idx(EMPLOYEEID
)

### StoragelocationItem — `employeeemployeestoragelocationitem` (UAT ~8 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  | MUL | สถานที่จัดเก็บ / storagelocation | labelText |  |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEE_UIL(EMPLOYEEID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEID
,DETAILORDERNO
) · employeeid_idx(EMPLOYEEID
) · storagelocationcode_idx(STORAGELOCATIONCODE
) · storagelocationid_idx(STORAGELOCATIONID
)

### OutletItem — `employeeemployeeoutletitem` (UAT ~16 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| outletCode | String | varchar(64) | NO |  | MUL | จุดขาย / outlet | labelText |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEE_UIL(EMPLOYEEID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEID
,DETAILORDERNO
) · employeeid_idx(EMPLOYEEID
) · outletcode_idx(OUTLETCODE
) · outletid_idx(OUTLETID
)

### JournalItem — `employeeemployeejournalitem` (UAT ~25 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| journalID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| journalCode | String | varchar(64) | NO |  |  | สมุดรายวัน / journal | labelText |  |  |
| journalName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEE_UIL(EMPLOYEEID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEID
,DETAILORDERNO
)

### CharttypeItem — `employeeemployeecharttypeitem` (UAT ~10 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| charttype | String | varchar(64) | NO |  |  | หมวดบัญชี / charttype | select |  | opt: charttype |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEE_UIL(EMPLOYEEID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEID
,DETAILORDERNO
)

### AssetItem — `employeeemployeeassetitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | หมายเหตุ / description | labelText |  |  |
| getassetdate | Date | date | NO |  |  | วันรับทรัพย์สิน / getassetdate | labelDate |  |  |
| sendassetdate | Date | date | NO |  |  | วันที่ส่งคืนทรัพย์สิน / sendassetdate | labelDate |  |  |
| assetID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetCode | String | varchar(64) | NO |  |  | ทรัพย์สิน / asset | labelText |  |  |
| assetName | String | varchar(64) | NO |  |  |  |  |  |  |
| senderassetID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| senderassetCode | String | varchar(64) | NO |  |  | ผู้ส่งมอบทรัพย์สิน / senderasset | labelText |  |  |
| senderassetName | String | varchar(64) | NO |  |  |  |  |  |  |
| receiverassetID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receiverassetCode | String | varchar(64) | NO |  |  | ผู้รับคืนทรัพย์สิน / receiverasset | labelText |  |  |
| receiverassetName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEE_UIL(EMPLOYEEID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEID
,DETAILORDERNO
)

### LineaccountItem — `employeeemployeelineaccountitem` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| lineaccount | String | varchar(64) | NO |  |  | ชื่อบัญชีไลน์ที่ดูแล / lineaccount | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEE_UIL(EMPLOYEEID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEID
,DETAILORDERNO
)

### FacebookaccountItem — `employeeemployeefacebookaccountitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| facebookaccount | String | varchar(64) | NO |  |  | ชื่อบัญชีเฟซบุ๊คที่ดูแล / facebookaccount | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `EMPLOYEEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE EMPLOYEE_UIL(EMPLOYEEID
,DETAILORDERNO
) · UNIQUE PRIMARY(EMPLOYEEID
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
business-documents type=Employee
  standard
    states
    task-list
  business-document name=Employee type=Employee version=1
    states
    validation enable=true end-date=unbound start-date=29/11/2022 suspend=false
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
    init-attribute
      init-attribute-member data-type=red.inf.employee.employee.EmployeeModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_EMPLOYEE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_EMPLOYEE`, `GEN_HR_P_WEL_001_UPDATE_EMPLOYEE_WELFAREITEM`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployee_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, CCODE, CNAME, NAME_E, EMPLOYEESTATUS, SEX, WEIGHT, PLACEBIRTH

```sql
SELECT A.ID ,A.CODE,A.NAME,C.CODE AS CCODE,C.NAME AS CNAME,A.NAME_E,A.EMPLOYEESTATUS,A.SEX,A.WEIGHT,A.PLACEBIRTH FROM  employeeemployee A , employeetypeemployeetype F, employeegroupemployeegroup D, titletypetitletype B, branchbranch G, departmentdepartment E, holidaygroupholidaygroup I, patternworkdaypatternworkday H, titletypetitletype C WHERE  A.HOLIDAYGROUPID = I.ID AND  A.EMPLOYEEGROUPID = D.ID AND  A.TYPEID = F.ID AND  A.SHIFTID = H.ID AND  A.TITLENAME_EID = C.ID AND  A.TITLENAMEID = B.ID AND  A.BRANCHID = G.ID AND  A.DEPARTMENTID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployee_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, CCODE, CNAME, NAME_E, EMPLOYEESTATUS, SEX, WEIGHT, PLACEBIRTH
- query: เหมือน `WEB-INF/jsp/employee/form/employee/employee/employeeemployee_L.jrxml`

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeecomputerskillitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.employeeID  FROM  employeeemployeecomputerskillitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeecomputerskillitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/form/employee/employee/employeeemployeecomputerskillitem_L.jrxml`

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeeeducationitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.employeeID  FROM  employeeemployeeeducationitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeeeducationitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/form/employee/employee/employeeemployeeeducationitem_L.jrxml`

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeeemergencyitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.employeeID  FROM  employeeemployeeemergencyitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeeemergencyitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/form/employee/employee/employeeemployeeemergencyitem_L.jrxml`

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeefamilyitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.employeeID  FROM  employeeemployeefamilyitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeefamilyitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/form/employee/employee/employeeemployeefamilyitem_L.jrxml`

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeeguaranteeitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.employeeID  FROM  employeeemployeeguaranteeitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeeguaranteeitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/form/employee/employee/employeeemployeeguaranteeitem_L.jrxml`

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeelanguageitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.employeeID  FROM  employeeemployeelanguageitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeelanguageitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/form/employee/employee/employeeemployeelanguageitem_L.jrxml`

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeepositionitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.employeeID  FROM  employeeemployeepositionitem A , positionposition B WHERE  A.POSITIONID = B.ID AND EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeepositionitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/form/employee/employee/employeeemployeepositionitem_L.jrxml`

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeerelativecompanyitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.employeeID  FROM  employeeemployeerelativecompanyitem A , positionposition B WHERE  A.POSITIONID = B.ID AND EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeerelativecompanyitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/form/employee/employee/employeeemployeerelativecompanyitem_L.jrxml`

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeetrainingitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.employeeID  FROM  employeeemployeetrainingitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeetrainingitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/form/employee/employee/employeeemployeetrainingitem_L.jrxml`

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeeworkingitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.employeeID  FROM  employeeemployeeworkingitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/form/employee/employee/employeeemployeeworkingitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/form/employee/employee/employeeemployeeworkingitem_L.jrxml`

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployee_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, CCODE, CNAME, NAME_E, EMPLOYEESTATUS, SEX, WEIGHT, PLACEBIRTH
- query: เหมือน `WEB-INF/jsp/employee/form/employee/employee/employeeemployee_L.jrxml`

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployee_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, CCODE, CNAME, NAME_E, EMPLOYEESTATUS, SEX, WEIGHT, PLACEBIRTH
- query: เหมือน `WEB-INF/jsp/employee/form/employee/employee/employeeemployee_L.jrxml`

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeecomputerskillitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.EMPLOYEEID  FROM  employeeemployeecomputerskillitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeecomputerskillitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/report/employee/employee/employeeemployeecomputerskillitem_L.jrxml`

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeeeducationitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.EMPLOYEEID  FROM  employeeemployeeeducationitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeeeducationitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/report/employee/employee/employeeemployeeeducationitem_L.jrxml`

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeeemergencyitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.EMPLOYEEID  FROM  employeeemployeeemergencyitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeeemergencyitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/report/employee/employee/employeeemployeeemergencyitem_L.jrxml`

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeefamilyitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.EMPLOYEEID  FROM  employeeemployeefamilyitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeefamilyitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/report/employee/employee/employeeemployeefamilyitem_L.jrxml`

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeeguaranteeitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.EMPLOYEEID  FROM  employeeemployeeguaranteeitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeeguaranteeitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/report/employee/employee/employeeemployeeguaranteeitem_L.jrxml`

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeelanguageitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.EMPLOYEEID  FROM  employeeemployeelanguageitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeelanguageitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/report/employee/employee/employeeemployeelanguageitem_L.jrxml`

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeepositionitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.EMPLOYEEID  FROM  employeeemployeepositionitem A , positionposition B WHERE  A.POSITIONID = B.ID AND EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeepositionitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/report/employee/employee/employeeemployeepositionitem_L.jrxml`

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeerelativecompanyitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.EMPLOYEEID  FROM  employeeemployeerelativecompanyitem A , positionposition B WHERE  A.POSITIONID = B.ID AND EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeerelativecompanyitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/report/employee/employee/employeeemployeerelativecompanyitem_L.jrxml`

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeetrainingitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.EMPLOYEEID  FROM  employeeemployeetrainingitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeetrainingitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/report/employee/employee/employeeemployeetrainingitem_L.jrxml`

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeeworkingitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.EMPLOYEEID  FROM  employeeemployeeworkingitem A  WHERE EMPLOYEEID=$P{masterid}
```

### `WEB-INF/jsp/employee/report/employee/employee/employeeemployeeworkingitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/employee/report/employee/employee/employeeemployeeworkingitem_L.jrxml`

