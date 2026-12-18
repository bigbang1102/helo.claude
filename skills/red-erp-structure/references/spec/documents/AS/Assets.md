# Assets — AS- สินทรัพย์(Assets) / สินทรัพย์

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | AssetsFacade |
| โมดูล | AS |
| ตารางหลัก | `assetsassets` (UAT ~18 แถว) |
| ใช้ใน BP | AA_003_SaleAssets, AA_004_RetireAssets, AA_005_CalculateDepreciation, AA_007_RepairOrderAssets, AA_008_RequestOutAreaAssets, GEN_AS_001_grassets, GEN_AS_002, GEN_AS_003, GEN_AS_003_giassets, GEN_AS_004, GEN_AS_007 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `assetsassets` (UAT ~18 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสสินทรัพย์ / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | assets / Assets | labelTextL | Y |  |
| assets_status | String | varchar(64) | YES |  |  | สถานะสินทรัพย์ / assets_status | labelTextL | Y | opt: assets_status |
| isloan | String | varchar(64) | NO |  |  | สถานะการยืมสินทรัพย์ / isloan | labelTextL | Y | opt: isloan |
| serial_no | String | varchar(64) | YES |  |  | เลขที่สินทรัพย์ / serial_no | text | Y |  |
| pictrue_assets | String | varchar(64) | NO |  |  | รูปถ่ายสินทรัพย์ / pictrue_assets | upload |  |  |
| downloadpictrue_assets | String | varchar(64) | NO |  |  | downloadรูปถ่ายสินทรัพย์ / downloadpictrue_assets | downloadfromupload |  | opt: downloadpictrue_assets |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | select |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / main_assets | text |  |  |
| depreciation_status | String | varchar(64) | NO |  |  | สถานะการคิดค่าเสื่อม / assets_unit | select |  | opt: depreciation_status |
| parent_txno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / parent_txno | text |  |  |
| parent_txtype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / parent_txtype | text |  |  |
| parent_txdate | Date | date | NO |  |  | วันที่เอกสารต้นทาง / parent_txdate | textDate |  |  |
| grassets_txno | String | varchar(64) | NO |  |  | เลขที่เอกสารการซื้อ / grassets_txno | text |  |  |
| grassets_txtype | String | varchar(64) | NO |  |  | ประเภทเอกสารการซื้อ / grassets_txtype | text |  |  |
| grassets_remark | String | varchar(64) | NO |  |  | หมายเหตุการซื้อ / grassets_remark | text |  |  |
| price_assets | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าสินทรัพย์ / price_assets | textNumber2p | Y |  |
| price_depreciation | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าที่คิดค่าเสื่อมได้ / price_depreciation | textNumber2p | Y |  |
| salvage_value | Double | decimal(21,5) | YES | 0.00000 |  | มูลค่าซาก / salvage_value | textNumber2p | Y |  |
| lifetime | Integer | decimal(10,0) | NO | 0 |  | อายุการใช้งาน / lifetime | textNumber |  |  |
| lifetime_depreciation | Integer | decimal(10,0) | NO | 0 |  | อายุการใช้งาน (คำนวณค่าเสื่อม) / lifetime_depreciation | textNumber | Y |  |
| acc_depreciation | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเสื่อมสะสม / acc_depreciation | textNumber2p |  |  |
| startcal_date | Date | date | YES |  |  | วันที่เริ่มคำนวนค่าเสื่อม / startcal_date | textDate | Y |  |
| endcal_date | Date | date | NO |  |  | วันที่สิ้นสุดการคำนวนค่าเสื่อม / endcal_date | textDate | Y |  |
| book_value | Double | decimal(21,5) | YES | 0.00000 |  | มูลค่าปัจจุบัน / book_value | textNumber2p |  |  |
| giassets_txno | String | varchar(64) | NO |  |  | เลขที่เอกสารการขาย / giassets_txno | text |  |  |
| giassets_txtype | String | varchar(64) | NO |  |  | ประเภทเอกสารการขาย / giassets_txtype | text |  |  |
| giassets_txdate | Date | date | NO |  |  | วันที่เอกสารการขาย / giassets_txdate | textDate |  |  |
| giassets_remark | String | varchar(64) | YES |  |  | หมายเหตุการขาย / giassets_remark | text |  |  |
| retirement_txno | String | varchar(64) | NO |  |  | เลขที่เอกสารการยกเลิก / retirement_txno | text |  |  |
| retirement_txtype | String | varchar(64) | NO |  |  | ประเภทเอกสารการยกเลิก / retirement_txtype | text |  |  |
| retirement_txdate | Date | date | NO |  |  | วันที่เอกสารการยกเลิก / retirement_txdate | textDate |  |  |
| retirement_remark | String | varchar(64) | YES |  |  | หมายเหตุการยกเลิก / retirement_remark | text |  |  |
| retirement_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าการยกเลิก / retirement_amount | textNumber2p |  |  |
| adjust_txno | String | varchar(64) | NO |  |  | เลขที่เอกสาร Adjust / adjust_txno | text |  |  |
| adjust_txtype | String | varchar(64) | NO |  |  | ประเภทเอกสาร Adjust / adjust_txtype | text |  |  |
| adjust_txdate | Date | varchar(64) | NO |  |  | วันที่เอกสาร Adjust / adjust_txdate | textDate |  |  |
| adjust_remark | String | varchar(64) | YES |  |  | หมายเหตุ Adjust / adjust_remark | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขา / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| assets_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assets_unitCode | String | varchar(64) | NO |  |  | หน่วยนับสินทรัพย์ / costcenterhierarchy | text |  |  |
| assets_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| employeeCode | String | varchar(64) | NO |  |  | ผู้ถือครองสินทรัพย์ / employee | text | Y |  |
| employeeName | String | varchar(64) | NO |  |  |  |  | Y |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสอ้างอิงสินค้า / material | text | Y |  |
| materialName | String | varchar(64) | NO |  |  |  |  | Y |  |
| assetsgroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsgroupCode | String | varchar(64) | NO |  |  | กลุ่มสินทรัพย์อ้างอิง / assetsgroup | text |  |  |
| assetsgroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchyCode | String | varchar(64) | NO |  |  | โครงสร้างศูนย์ต้นทุน / costcenterhierarchy | text |  |  |
| costcenterhierarchyName | String | varchar(64) | NO |  |  |  |  |  |  |
| assetsclassID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsclassCode | String | varchar(64) | NO |  |  | กลุ่มสินทรัพย์ / assetsclass | text |  |  |
| assetsclassName | String | varchar(64) | NO |  |  |  |  |  |  |
| main_assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| main_assetsCode | String | varchar(64) | NO |  |  | สินทรัพย์หลัก / depreciation_status | text |  |  |
| main_assetsName | String | varchar(64) | NO |  |  |  |  |  |  |
| old_assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| old_assetsCode | String | varchar(64) | NO |  |  | รหัสทรัพย์สินเดิม / old_assets | text |  |  |
| old_assetsName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| storagelocationCode | String | varchar(64) | NO |  |  | สถานที่จัดเก็บ / storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `PRICE` decimal(21,5), `LIFE_TIME` decimal(10,0), `DEPRECIATIONKEYID` decimal(10,0), `DEPRECIATIONKEYCODE` varchar(64), `DEPRECIATIONKEYNAME` varchar(64), `DEPRECIATIONMETHODNAME` varchar(64), `DEPRECIATIONMETHODID` decimal(10,0), `DEPRECIATIONMETHODCODE` varchar(64), `MODIFIEDTIMESTAMP` timestamp, `COSTCENTERCODE` varchar(64), `COSTCENTERNAME` varchar(64), `COSTCENTERID` decimal(10,0)

index: UNIQUE PRIMARY(id
) · UNIQUE assetsassets_UIL(CODE
)

### DepreciationItem — `assetsassetsdepreciationitem` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| year | Integer | decimal(10,0) | NO | 0 |  | ปี / year | eba_labelNumberR |  |  |
| month | Integer | decimal(10,0) | NO | 0 |  | เดือน / month | select |  | opt: month |
| depreciation | Double | decimal(21,5) | NO | 0.00000 |  | ค่าเสื่อมราคา / depreciation | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ASSETSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ASSETS_UIL(ASSETSID
,DETAILORDERNO
) · UNIQUE PRIMARY(ASSETSID
,DETAILORDERNO
)

### OutofareaItem — `assetsassetsoutofareaitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | labelText |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdocdate | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / Status | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ASSETSID` decimal(10,0), `FLOW_REFDOCDATE` date, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ASSETS_UIL(ASSETSID
,DETAILORDERNO
) · UNIQUE PRIMARY(ASSETSID
,DETAILORDERNO
)

### transferItem — `assetsassetstransferitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | labelText |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdocdate | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / Status | labelText |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| storagelocationCode | String | varchar(64) | NO |  |  | สถานที่จัดเก็บ / storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | ผู้ถือครองสินทรัพย์ / employee | text | Y |  |
| employeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ASSETSID` decimal(10,0), `FLOW_REFDOCDATE` date, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ASSETS_UIL(ASSETSID
,DETAILORDERNO
) · UNIQUE PRIMARY(ASSETSID
,DETAILORDERNO
)

### repairItem — `assetsassetsrepairitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | labelText |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdocdate | eba_labelNumberR |  |  |
| value | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าการซ่อม / value | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / Status | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ASSETSID` decimal(10,0), `FLOW_REFDOCDATE` date, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ASSETS_UIL(ASSETSID
,DETAILORDERNO
) · UNIQUE PRIMARY(ASSETSID
,DETAILORDERNO
)

### AttachItem — `assetsassetsattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / main_assets | text |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ASSETSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ASSETS_UIL(ASSETSID
,DETAILORDERNO
) · UNIQUE PRIMARY(ASSETSID
,DETAILORDERNO
)

### DistributeprofitcenterItem — `assetsassetsdistributeprofitcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refitemdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refitemdetailorderno | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| profit_ratio | Double | decimal(21,5) | NO | 0.00000 |  | Profit Ratio / profit_ratio | eba_labelNumber2pR |  |  |
| profitcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterviewCode | String | varchar(64) | NO |  |  | ProfitCenter View / profitcenterview | labelText |  |  |
| profitcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterCode | String | varchar(64) | NO |  |  | ProfitCenter / profitcenter | labelText |  |  |
| profitcenterName | String | varchar(64) | NO |  |  |  |  |  |  |
| profitcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| profitcenterhierarchy1Code | String | varchar(64) | NO |  |  | profitcenter 1 / profitcenterhierarchy1 | labelText |  |  |
| profitcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ASSETSID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ASSETS_UIL(ASSETSID
,DETAILORDERNO
) · UNIQUE PRIMARY(ASSETSID
,DETAILORDERNO
)

### DistributecostcenterItem — `assetsassetsdistributecostcenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| distribute_value | String | varchar(64) | NO |  |  | ปันส่วน / distribute_value | labelText |  |  |
| distribute_amount | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าปันส่วน / distribute_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหตุ / remark | labelText |  |  |
| cost_ratio | Double | decimal(21,5) | NO | 0.00000 |  | Cost Ratio / cost_ratio | eba_labelNumber2pR |  |  |
| assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsCode | String | varchar(64) | NO |  |  | สินทรัพย์ / assets | labelText |  |  |
| assetsName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterviewID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterviewCode | String | varchar(64) | NO |  |  | CostCenterView / costcenterview | labelText |  |  |
| costcenterviewName | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterhierarchy1ID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterhierarchy1Code | String | varchar(64) | NO |  |  | costcenterhierarchy1 / costcenterhierarchy1 | labelText |  |  |
| costcenterhierarchy1Name | String | varchar(64) | NO |  |  |  |  |  |  |
| costcenterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| costcenterCode | String | varchar(64) | NO |  |  | CostCenter / costcenter | labelText |  |  |
| costcenterName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `APID` decimal(10,0), `COSTCENTERHIERARCHY12NAME` varchar(64), `COSTCENTERHIERARCHY9CODE` varchar(64), `COSTCENTERHIERARCHY9NAME` varchar(64), `COSTCENTERHIERARCHY3ID` decimal(10,0), `COSTCENTERHIERARCHY15CODE` varchar(64), `COSTCENTERHIERARCHY5ID` decimal(10,0), `COSTCENTERHIERARCHY7ID` decimal(10,0), `COSTCENTERHIERARCHY2ID` decimal(10,0), `COSTCENTERHIERARCHY7CODE` varchar(64), `COSTCENTERHIERARCHY4ID` decimal(10,0), `COSTCENTERHIERARCHY10CODE` varchar(64), `COSTCENTERHIERARCHY3CODE` varchar(64), `COSTCENTERHIERARCHY14ID` decimal(10,0), `COSTCENTERHIERARCHY15NAME` varchar(64), `COSTCENTERHIERARCHY8NAME` varchar(64), `COSTCENTERHIERARCHY15ID` decimal(10,0), `COSTCENTERHIERARCHY6NAME` varchar(64), `COSTCENTERHIERARCHY8CODE` varchar(64), `COSTCENTERHIERARCHY11NAME` varchar(64), `COSTCENTERHIERARCHY11ID` decimal(10,0), `COSTCENTERHIERARCHY13NAME` varchar(64), `COSTCENTERHIERARCHY13ID` decimal(10,0), `COSTCENTERHIERARCHY6CODE` varchar(64), `COSTCENTERHIERARCHY7NAME` varchar(64), `COSTCENTERHIERARCHY4CODE` varchar(64), `COSTCENTERHIERARCHY5CODE` varchar(64), `COSTCENTERHIERARCHY12CODE` varchar(64), `COSTCENTERHIERARCHY14NAME` varchar(64), `COSTCENTERHIERARCHY12ID` decimal(10,0), `COSTCENTERHIERARCHY2NAME` varchar(64), `COSTCENTERHIERARCHY5NAME` varchar(64), `COSTCENTERHIERARCHY2CODE` varchar(64), `COSTCENTERHIERARCHY6ID` decimal(10,0), `COSTCENTERHIERARCHY10NAME` varchar(64), `COSTCENTERHIERARCHY9ID` decimal(10,0), `COSTCENTERHIERARCHY3NAME` varchar(64), `COSTCENTERHIERARCHY4NAME` varchar(64), `COSTCENTERHIERARCHY10ID` decimal(10,0), `COSTCENTERHIERARCHY13CODE` varchar(64), `COSTCENTERHIERARCHY11CODE` varchar(64), `COSTCENTERHIERARCHY14CODE` varchar(64), `COSTCENTERHIERARCHY8ID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE AP_UIL(APID
,DETAILORDERNO
) · UNIQUE PRIMARY(APID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Assetsacc_depreciation(){_setValue_From_Field('acc_depreciation', _get_Summation_Field('depreciation','DeleteItemFormdepreciationItem'));}

/*calculate*/function Assetsbook_value(){_setValue_From_Field('book_value', ((_getValue_From_Field('price_assets')*1.0)-(_getValue_From_Field('salvage_value')*1.0))-((_get_Summation_Field('depreciation','DeleteItemFormdepreciationItem'))*1.0));}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Assetsbook_value(); }catch(Exception){}try {Assetsacc_depreciation(); }catch(Exception){}}if(field == 'DeleteItemFormdepreciationItem.depreciation'){Assetsacc_depreciation();Assetsbook_value();}if(field == 'updateMaster.salvage_value'){Assetsbook_value();}if(field == 'updateMaster.price_assets'){Assetsbook_value();} 
 
 try { flushAllField('DeleteItemFormdepreciationItem'); } catch (Exception){ } 
 try { flushAllField('DeleteItemFormdepreciationItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormdepreciationItem'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormdepreciationItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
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
business-documents type=Assets
  standard
    states
    task-list
  business-document name=Assets type=Assets version=1
    states
    validation enable=true end-date=unbound start-date=19/11/2013 suspend=false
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
      init-attribute-member data-type=red.inf.assets.assets.AssetsModel
        predefine-mappings
          predefine-mapping ⇒ GEN_AS_INITIAL_ASSETS
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`AA_P_001_Create_Assets_By_GrAssets`, `AA_P_001_Undo_Update_Assets_By_Transfer`, `AA_P_001_Update_Assets_By_Retirement`, `AA_P_001_Update_Assets_By_Transfer`, `AA_P_001_Update_Assets_ComponentsItem`, `AA_P_001_Update_Assets_DepreciationItem`, `AA_P_001_Update_Assets_Lifttime`, `AA_P_001_Update_Assets_RepairItem`, `AA_P_001_Update_Assets_locationItem`, `AA_P_002_Undo_Update_Assets_By_Transfer`, `AA_P_002_Update_Assets_By_Transfer`, `AA_P_002_Update_Assets_DepreciationItem`, `AA_P_002_Update_Assets_Sale`, `AA_P_003_ASP_Undo_UpdateAssets`, `AA_P_011_Update_Assets_By_RequestOutAreaAssets`, `AA_P_012_Update_StatusAssets_loan`, `AS_P_001_Update_Assets_GR_By_AST`, `AS_P_003_Update_Assets_Adjust`, `AS_P_003_Update_Assets_Sale`, `AS_P_003_Update_Assets_Transfer`, `AS_P_004_Update_Assets_By_Retirement`, `AS_P_007_Update_StatusAssets_loan`, `AS_P_007_Update_StatusAssets_loan2`, `F_52_01_Create_Assets_By_Grassets`, `F_52_02_Update_Assets_Lifetime`, `F_52_03_Update_Assets_LocationItem`, `F_67_01_02_Update_AssetDepreciation`, `F_67_01_03_Update_AssetDepreciation_Summary`, `GEN_AS_INITIAL_ASSETS`, `PM_UPDATE_ASSET_ITEMPM`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/assets/form/assets/assets/assetsassets_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  assetsassets A , employeeemployee G, materialgroupmaterialgroup C, depreciationareadepreciationarea H, materialmaterial E, locationlocation F, materialsubgroupmaterialsubgroup D, assetgroupassetgroup B WHERE  A.MATERIALSUBGROUPID = D.ID AND  A.LOCATIONID = F.ID AND  A.DEPRECIATIONAREAID = H.ID AND  A.MATERIALGROUPID = C.ID AND  A.ASSETSGROUPID = B.ID AND  A.EMPLOYEEID = G.ID AND  A.MATERIALID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/assets/form/assets/assets/assetsassets_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/assets/form/assets/assets/assetsassets_L.jrxml`

### `WEB-INF/jsp/assets/form/assets/assets/assetsassetscomponentsitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.assetsID  FROM  assetsassetscomponentsitem A , assetsassets B WHERE  A.COMPONENTSID = B.ID AND ASSETSID=$P{masterid}
```

### `WEB-INF/jsp/assets/form/assets/assets/assetsassetscomponentsitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/assets/form/assets/assets/assetsassetscomponentsitem_L.jrxml`

### `WEB-INF/jsp/assets/form/assets/assets/assetsassetsdepreciationitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.assetsID  FROM  assetsassetsdepreciationitem A  WHERE ASSETSID=$P{masterid}
```

### `WEB-INF/jsp/assets/form/assets/assets/assetsassetsdepreciationitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/assets/form/assets/assets/assetsassetsdepreciationitem_L.jrxml`

### `WEB-INF/jsp/assets/form/assets/assets/assetsassetspmitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.assetsID  FROM  assetsassetspmitem A , employeeemployee C, preventivelistpreventivelist B WHERE  A.EMPLOYEEID = C.ID AND  A.PREVENTIVELISTID = B.ID AND ASSETSID=$P{masterid}
```

### `WEB-INF/jsp/assets/form/assets/assets/assetsassetspmitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/assets/form/assets/assets/assetsassetspmitem_L.jrxml`

### `WEB-INF/jsp/assets/form/assets/assets/assetsassetsrepairitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.assetsID  FROM  assetsassetsrepairitem A  WHERE ASSETSID=$P{masterid}
```

### `WEB-INF/jsp/assets/form/assets/assets/assetsassetsrepairitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/assets/form/assets/assets/assetsassetsrepairitem_L.jrxml`

### `WEB-INF/jsp/assets/form/assets/assets/assetsassetstransferitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.assetsID  FROM  assetsassetstransferitem A , employeeemployee C, locationlocation B WHERE  A.EMPLOYEEID = C.ID AND  A.LOCATIONID = B.ID AND ASSETSID=$P{masterid}
```

### `WEB-INF/jsp/assets/form/assets/assets/assetsassetstransferitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/assets/form/assets/assets/assetsassetstransferitem_L.jrxml`

### `WEB-INF/jsp/assets/report/assets/assets/assetsassets_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/assets/form/assets/assets/assetsassets_L.jrxml`

### `WEB-INF/jsp/assets/report/assets/assets/assetsassets_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/assets/form/assets/assets/assetsassets_L.jrxml`

### `WEB-INF/jsp/assets/report/assets/assets/assetsassetscomponentsitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.ASSETSID  FROM  assetsassetscomponentsitem A , assetsassets B WHERE  A.COMPONENTSID = B.ID AND ASSETSID=$P{masterid}
```

### `WEB-INF/jsp/assets/report/assets/assets/assetsassetscomponentsitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/assets/report/assets/assets/assetsassetscomponentsitem_L.jrxml`

### `WEB-INF/jsp/assets/report/assets/assets/assetsassetsdepreciationitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.ASSETSID  FROM  assetsassetsdepreciationitem A  WHERE ASSETSID=$P{masterid}
```

### `WEB-INF/jsp/assets/report/assets/assets/assetsassetsdepreciationitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/assets/report/assets/assets/assetsassetsdepreciationitem_L.jrxml`

### `WEB-INF/jsp/assets/report/assets/assets/assetsassetspmitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.ASSETSID  FROM  assetsassetspmitem A , employeeemployee C, preventivelistpreventivelist B WHERE  A.EMPLOYEEID = C.ID AND  A.PREVENTIVELISTID = B.ID AND ASSETSID=$P{masterid}
```

### `WEB-INF/jsp/assets/report/assets/assets/assetsassetspmitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/assets/report/assets/assets/assetsassetspmitem_L.jrxml`

### `WEB-INF/jsp/assets/report/assets/assets/assetsassetsrepairitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.ASSETSID  FROM  assetsassetsrepairitem A  WHERE ASSETSID=$P{masterid}
```

### `WEB-INF/jsp/assets/report/assets/assets/assetsassetsrepairitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/assets/report/assets/assets/assetsassetsrepairitem_L.jrxml`

### `WEB-INF/jsp/assets/report/assets/assets/assetsassetstransferitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.ASSETSID  FROM  assetsassetstransferitem A , employeeemployee C, locationlocation B WHERE  A.EMPLOYEEID = C.ID AND  A.LOCATIONID = B.ID AND ASSETSID=$P{masterid}
```

### `WEB-INF/jsp/assets/report/assets/assets/assetsassetstransferitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/assets/report/assets/assets/assetsassetstransferitem_L.jrxml`

