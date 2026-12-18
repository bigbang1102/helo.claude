# Glspecialledger — AC-GLSpecialLedger / กำหนดบัญชีที่คุมแยกประเภทพิเศษ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | GlspecialledgerFacade |
| โมดูล | AC |
| ตารางหลัก | `glspecialledgerglspecialledger` (UAT ~3 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `glspecialledgerglspecialledger` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(50) | NO |  | UNI | รหัส / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  | MUL | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| valid_from_period | Integer | decimal(10,0) | NO | 0 |  | Period ที่เริ่มใช้ / filter_type | labelNumberR | Y |  |
| filter_type | String | varchar(250) | NO |  |  | ตั้งค่าตาม / filter_type | select |  | opt: filter_type |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| glaccountCode | String | varchar(50) | NO |  |  | รหัสหมายเลขรายการลงบัญชี / glaccountCode | labelTextL | Y |  |
| glaccountName | String | varchar(64) | NO |  |  | ชื่อหมายเลขรายการลงบัญชี / glaccountName | labelTextL | Y |  |
| valid_from_fiscalyearsID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| valid_from_fiscalyearsCode | String | varchar(50) | NO |  |  | รหัสปีภาษี ที่เริ่มใช้ / valid_from_fiscalyearsCode | labelTextL | Y |  |
| valid_from_fiscalyearsName | String | varchar(64) | NO |  |  | ชื่อปีภาษี ที่เริ่มใช้ / valid_from_fiscalyearsName | labelTextL | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(20), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · glspecialledger_index_txtype(USAGESTATUS
,REMOVESTATUS
) · UNIQUE glspecialledgerglspecialledger_UIL(CODE
)

### CustomertypeItem — `glspecialledgerglspecialledgercustomertypeitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| customertypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customertypeCode | String | varchar(50) | NO |  |  | ประเภทลูกหนี้ / customertype | labelText |  |  |
| customertypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### CustomergroupItem — `glspecialledgerglspecialledgercustomergroupitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| customergroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customergroupCode | String | varchar(50) | NO |  |  | กลุ่มลูกหนี้ / customergroup | labelText |  |  |
| customergroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### VendortypeItem — `glspecialledgerglspecialledgervendortypeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| vendortypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendortypeCode | String | varchar(50) | NO |  |  | ประเภทเจ้าหนี้ / vendortype | labelText |  |  |
| vendortypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### VendorgroupItem — `glspecialledgerglspecialledgervendorgroupitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| vendorgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorgroupCode | String | varchar(50) | NO |  |  | กลุ่มเจ้าหนี้ / vendorgroup | labelText |  |  |
| vendorgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### BusinesspartnerItem — `glspecialledgerglspecialledgerbusinesspartneritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(50) | NO |  |  | ลูกหนี้ / เจ้าหนี้ / businesspartner | labelText |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### DepartmenttypeItem — `glspecialledgerglspecialledgerdepartmenttypeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| departmenttype | String | varchar(64) | NO |  |  | ประเภทค่าใช้จ่าย / departmenttype | select |  | opt: departmenttype |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### DepartmentItem — `glspecialledgerglspecialledgerdepartmentitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(50) | NO |  |  | หน่วยงาน / department | labelText |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### BranchItem — `glspecialledgerglspecialledgerbranchitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(50) | NO |  |  | สาขา / branch | labelText |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### OutletItem — `glspecialledgerglspecialledgeroutletitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| outletID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| outletCode | String | varchar(50) | NO |  |  | จุดขาย / outlet | labelText |  |  |
| outletName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### MaterialtypeItem — `glspecialledgerglspecialledgermaterialtypeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| materialtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialtypeCode | String | varchar(50) | NO |  |  | ประเภทรายการ / materialtype | labelText |  |  |
| materialtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### MaterialgroupItem — `glspecialledgerglspecialledgermaterialgroupitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| materialgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialgroupCode | String | varchar(50) | NO |  |  | กลุ่มรายการ / materialgroup | labelText |  |  |
| materialgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### MaterialItem — `glspecialledgerglspecialledgermaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | ประเภทรายการ / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### DivisionItem — `glspecialledgerglspecialledgerdivisionitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| divisionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| divisionCode | String | varchar(50) | NO |  |  | หน่วยธุรกิจ / division | labelText |  |  |
| divisionName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### DistributionchannelItem — `glspecialledgerglspecialledgerdistributionchannelitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| distributionchannelID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| distributionchannelCode | String | varchar(50) | NO |  |  | ช่องทางจำหน่าย / distributionchannel | labelText |  |  |
| distributionchannelName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### Saleorghierarchyitem — `glspecialledgerglspecialledgersaleorghierarchyitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| saleorghierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorghierarchyCode | String | varchar(50) | NO |  |  | โครงสร้างหน่วยงานขาย / saleorghierarchy | labelText |  |  |
| saleorghierarchyName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### SaleorganizationItem — `glspecialledgerglspecialledgersaleorganizationitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| saleorganizationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| saleorganizationCode | String | varchar(50) | NO |  |  | กลุ่มจุดขาย / saleorganization | labelText |  |  |
| saleorganizationName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### PaymentmethodItem — `glspecialledgerglspecialledgerpaymentmethoditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(50) | NO |  |  | วิธีชำระเงิน / paymentmethod | labelText |  |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### ReceivemethodItem — `glspecialledgerglspecialledgerreceivemethoditem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(50) | NO |  |  | รับชำระโดย / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
,DETAILORDERNO
)

### BankbookItem — `glspecialledgerglspecialledgerbankbookitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| bankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankbookCode | String | varchar(50) | NO |  |  | เลขที่บัญชีธนาคาร / bankbook | labelText |  |  |
| bankbookName | String | varchar(64) | NO |  |  |  |  |  |  |
| specialledgerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| specialledgerCode | String | varchar(50) | NO |  |  | Special Ledger / specialledger | labelText | Y |  |
| specialledgerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLSPECIALLEDGERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLSPECIALLEDGER_UIL(GLSPECIALLEDGERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLSPECIALLEDGERID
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
business-documents type=Glspecialledger
  standard
    states
    task-list
  business-document name=Glspecialledger type=Glspecialledger version=1
    states
    validation enable=true end-date=unbound start-date=17/02/2016 suspend=false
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
      init-attribute-member data-type=red.inf.glspecialledger.glspecialledger.GlspecialledgerModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AC_INITIAL_GLSPECIALLEDGER
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AC_INITIAL_GLSPECIALLEDGER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

