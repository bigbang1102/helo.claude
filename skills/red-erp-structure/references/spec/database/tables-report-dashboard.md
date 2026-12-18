# รายงาน / dashboard / KPI

28 ตาราง — โครงสร้างจริงจาก information_schema ของ red2 (UAT) 2026-12-18

### `dsh_role_config`

rows (UAT) ~2 · InnoDB · utf8mb4_0900_ai_ci · Dashboard v2: widget ที่แอดมินเปิดให้แต่ละบทบาทเลือก และค่า default

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | role_code | varchar(10) | NO |  | PRI |  | utf8mb4 | exec, sales, pc, mm, ar, ap  |
| 2 | config_json | mediumtext | NO |  |  |  | utf8mb4 | {slot:{en:[widget…], d:widget\|[4 widget]}} แบบเดียวกับ mocku… |
| 3 | updated_by | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 4 | updated_at | datetime | NO |  |  |  |  |   |

index: UNIQUE PRIMARY(role_code
)

### `dsh_user_pref`

rows (UAT) ~1 · InnoDB · utf8mb4_0900_ai_ci · Dashboard v2: widget ที่ผู้ใช้เลือกเอง

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | user_id | varchar(50) | NO |  | PRI |  | utf8mb4 | users.id  |
| 2 | role_code | varchar(10) | NO |  | PRI |  | utf8mb4 | บทบาท หรือ _last = บทบาทที่เลือกล่าสุด  |
| 3 | pref_json | mediumtext | NO |  |  |  | utf8mb4 | {donut, kpi[4], big, line, fav[4]}  |
| 4 | updated_at | datetime | NO |  |  |  |  |   |

index: UNIQUE PRIMARY(user_id
,role_code
)

### `erp_display_transaction_infotab`

rows (UAT) ~259 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | int | NO |  | PRI | auto_increment |  |   |
| 2 | documenttype | varchar(10) | NO |  | PRI |  | tis620 |   |
| 3 | tabtype | varchar(50) | NO |  | PRI |  | tis620 |   |
| 4 | orderno | int | NO |  | PRI |  |  |   |
| 5 | title | varchar(255) | YES |  |  |  | tis620 |   |
| 6 | parameter | varchar(255) | YES |  |  |  | tis620 |   |
| 7 | childid | int | YES |  |  |  |  |   |
| 8 | expressionid | int | YES |  |  |  |  |   |

index: UNIQUE PRIMARY(id
,documenttype
,tabtype
,orderno
)

### `erp_display_transaction_infotab_expression`

rows (UAT) ~19 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | int | NO |  | PRI | auto_increment |  |   |
| 2 | expression | text | YES |  |  |  | tis620 |   |
| 3 | description | varchar(255) | YES |  |  |  | tis620 |   |

index: UNIQUE PRIMARY(id
)

### `kpichartdata`

rows (UAT) ~44 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | kpicode | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | kpiname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | kpigraphtype | varchar(30) | NO |  |  |  | utf8mb4 |   |
| 4 | kpidata | text | NO |  |  |  | utf8mb4 |   |
| 5 | maindata | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | subdata | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | maintypechart | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | subtypechart | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | orderby | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | maincondition | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 11 | property | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 12 | txtype | varchar(20) | NO |  |  |  | utf8mb4 |   |
| 13 | movementtype | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 14 | unitofchart | decimal(65,0) | NO |  |  |  |  |   |
| 15 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |
| 16 | backup_movementtype | varchar(64) | NO |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(kpicode
)

### `kpiconfigworkchart`

rows (UAT) ~36 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | moduleNo | int | NO |  | PRI |  |  |   |
| 2 | moduleName | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | txtype | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 4 | status | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | statusDisplayname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | tableModule | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |
| 8 | urlPage | text | NO |  |  |  | utf8mb4 |   |
| 9 | transactionHeader | varchar(30) | NO |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(moduleNo
,moduleName
,txtype
,status
)

### `kpifavourite`

rows (UAT) ~2 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | username | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | kpitype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | iframe1url | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | iframe2url | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | iframe3url | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | iframe4url | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | iframe5url | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | iframe6url | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(username
,kpitype
)

### `kpigoldpriceassociation`

rows (UAT) ~1974 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | purchase_price | decimal(22,5) | NO |  |  |  |  |   |
| 2 | selling_price | decimal(22,5) | NO |  |  |  |  |   |
| 3 | pricetimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 4 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 5 | key_value | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | buy_ornament | decimal(22,5) | NO |  |  |  |  |   |
| 7 | sell_ornament | decimal(22,5) | NO |  |  |  |  |   |
| 8 | updatedate | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | updatetime | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | import_status | char(1) | YES | Y |  |  | utf8mb4 |   |

### `kpigoldpricenotify`

rows (UAT) ~471 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | purchase_price | decimal(22,5) | NO |  |  |  |  |   |
| 2 | selling_price | decimal(22,5) | NO |  |  |  |  |   |
| 3 | pricetimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 4 | notify_status | varchar(1) | NO |  |  |  | utf8mb4 |   |
| 5 | USERNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

### `kpilineuserid`

rows (UAT) ~18 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | USERID | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | NAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | USERNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | USAGESTATUS | varchar(64) | NO | release |  |  | utf8mb4 |   |
| 5 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 6 | first_message | text | YES |  |  |  | utf8mb4 |   |
| 7 | raw_message | text | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(USERID
)

### `kpiprocessdata1`

rows (UAT) ~6 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | kpitype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | processmonth | decimal(2,0) | NO | 0 | PRI |  |  |   |
| 3 | processyear | decimal(4,0) | NO | 0 | PRI |  |  |   |
| 4 | branchcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 5 | branchname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | outletcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 7 | outletname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | customercode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 9 | customername | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | saleorganizationcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 11 | saleorganizationname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 12 | distributionchannelcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 13 | distributionchannelname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 14 | movementtypecode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 15 | movementtypename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 16 | quantity | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 17 | amount | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 18 | nameoutput1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 19 | nameoutput2 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 20 | billcount | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 21 | cost | decimal(22,2) | NO |  |  |  |  |   |
| 22 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 23 | materialgroupcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 24 | materialgroupname | varchar(64) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(kpitype
,processmonth
,processyear
,branchcode
,outletcode
,customercode
,saleorganizationcode
,distributionchannelcode
,movementtypecode
,materialgroupcode
) · idx_kpiprocessdata1_processyear_processmonth(processyear
,processmonth
)

### `kpiprocessdata2`

rows (UAT) ~1 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | kpitype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | processmonth | decimal(2,0) | NO | 0 | PRI |  |  |   |
| 3 | processyear | decimal(4,0) | NO | 0 | PRI |  |  |   |
| 4 | prtxno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 5 | potxno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 6 | approvetime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 7 | successtime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 8 | movementtypecode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 9 | movementtypename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(kpitype
,processmonth
,processyear
,prtxno
,potxno
,movementtypecode
)

### `kpiprocessdata20`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | kpitype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | processmonth | decimal(2,0) | NO | 0 | PRI |  |  |   |
| 3 | processyear | decimal(4,0) | NO | 0 | PRI |  |  |   |
| 4 | customer_count | decimal(22,2) | NO |  |  |  |  |   |
| 5 | saleorder_count | decimal(22,2) | NO |  |  |  |  |   |
| 6 | conveyance_count | decimal(22,2) | NO |  |  |  |  |   |
| 7 | ob_amount | decimal(22,2) | NO |  |  |  |  |   |
| 8 | average_conveyance_day | decimal(22,2) | NO |  |  |  |  |   |
| 9 | marketinggroupcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 10 | marketinggroupname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 11 | marketingchanelcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 12 | marketingchanelname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 13 | occupationcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 14 | occupationname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 15 | districtcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 16 | districtname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 17 | provincecode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 18 | provincename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 19 | salepersoncode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 20 | salepersonname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 21 | salegroupcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 22 | salegroupname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 23 | businesstypecode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 24 | businesstypename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 25 | customertype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 26 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(kpitype
,processmonth
,processyear
,marketinggroupcode
,marketingchanelcode
,occupationcode
,districtcode
,provincecode
,salepersoncode
,salegroupcode
,businesstypecode
,customertype
)

### `kpiprocessdata21`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | kpitype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | processday | decimal(2,0) | NO | 0 | PRI |  |  |   |
| 3 | processmonth | decimal(2,0) | NO | 0 | PRI |  |  |   |
| 4 | processyear | decimal(4,0) | NO | 0 | PRI |  |  |   |
| 5 | amount_ob | decimal(22,2) | NO |  |  |  |  |   |
| 6 | amount_ib_01 | decimal(22,2) | NO |  |  |  |  |   |
| 7 | amount_ib_02 | decimal(22,2) | NO |  |  |  |  |   |
| 8 | amount_so | decimal(22,2) | NO |  |  |  |  |   |
| 9 | materialgroupcode | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 10 | materialgroupname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 11 | divisioncode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 12 | divisionname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 13 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 14 | customer_count | decimal(22,2) | NO |  |  |  |  |   |
| 15 | saleorder_count | decimal(22,2) | NO |  |  |  |  |   |
| 16 | average_conveyance | decimal(22,2) | NO |  |  |  |  |   |
| 17 | marketinggroupcode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 18 | marketinggroupname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 19 | marketingchanelcode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 20 | marketingchanelname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 21 | occupationcode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 22 | occupationname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 23 | districtcode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 24 | districtname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 25 | provincecode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 26 | provincename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 27 | salepersoncode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 28 | salepersonname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 29 | salegroupcode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 30 | salegroupname | varchar(64) | NO |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(kpitype
,processday
,processyear
,processmonth
,materialgroupcode
)

### `kpiprocessdata22`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | kpitype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | processday | decimal(2,0) | NO | 0 | PRI |  |  |   |
| 3 | processmonth | decimal(2,0) | NO | 0 | PRI |  |  |   |
| 4 | processyear | decimal(4,0) | NO | 0 | PRI |  |  |   |
| 5 | income_sale | decimal(22,2) | NO |  |  |  |  |   |
| 6 | income_order | decimal(22,2) | NO |  |  |  |  |   |
| 7 | income_consignment | decimal(22,2) | NO |  |  |  |  |   |
| 8 | income_interest | decimal(22,2) | NO |  |  |  |  |   |
| 9 | income_other | decimal(22,2) | NO |  |  |  |  |   |
| 10 | expenses_buy | decimal(22,2) | NO |  |  |  |  |   |
| 11 | expenses_consignment | decimal(22,2) | NO |  |  |  |  |   |
| 12 | expenses_other | decimal(22,2) | NO |  |  |  |  |   |
| 13 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 14 | customer_count | decimal(22,2) | NO |  |  |  |  |   |
| 15 | saleorder_count | decimal(22,2) | NO |  |  |  |  |   |
| 16 | average_conveyance | decimal(22,2) | NO |  |  |  |  |   |
| 17 | marketinggroupcode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 18 | marketinggroupname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 19 | marketingchanelcode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 20 | marketingchanelname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 21 | occupationcode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 22 | occupationname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 23 | districtcode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 24 | districtname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 25 | provincecode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 26 | provincename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 27 | salepersoncode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 28 | salepersonname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 29 | salegroupcode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 30 | salegroupname | varchar(64) | NO |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(kpitype
,processday
,processmonth
,processyear
)

### `kpiprocessdata3`

rows (UAT) ~23 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | kpitype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | processmonth | decimal(2,0) | NO | 0 | PRI |  |  |   |
| 3 | processyear | decimal(4,0) | NO | 0 | PRI |  |  |   |
| 4 | processweek | decimal(4,0) | NO |  | PRI |  |  |   |
| 5 | branchcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 6 | branchname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | vendorcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 8 | vendorname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | storagelocationcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 10 | storagelocationname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 11 | deliveryplacecode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 12 | deliveryplacename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 13 | movementtypecode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 14 | movementtypename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 15 | quantity | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 16 | amount | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 17 | billcount | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 18 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 19 | materialgroupcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 20 | materialgroupname | varchar(64) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(kpitype
,processmonth
,processyear
,processweek
,branchcode
,vendorcode
,storagelocationcode
,deliveryplacecode
,movementtypecode
,materialgroupcode
)

### `kpiprocessdata4`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | kpitype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | processmonth | decimal(2,0) | NO | 0 | PRI |  |  |   |
| 3 | processyear | decimal(4,0) | NO | 0 | PRI |  |  |   |
| 4 | txdate | date | NO |  |  |  |  |   |
| 5 | materialcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 6 | materialname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | materialgroupcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 8 | materialgroupname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | materialtypecode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 10 | materialtypename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 11 | stockstatustype | varchar(50) | NO | 0 | PRI |  | utf8mb4 |   |
| 12 | total | decimal(22,2) | NO |  |  |  |  |   |
| 13 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(kpitype
,processmonth
,processyear
,materialcode
,materialgroupcode
,materialtypecode
,stockstatustype
)

### `kpiprocessdata5`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | kpitype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | processmonth | decimal(2,0) | NO | 0 | PRI |  |  |   |
| 3 | processyear | decimal(4,0) | NO | 0 | PRI |  |  |   |
| 4 | amount | decimal(22,2) | NO |  |  |  |  |   |
| 5 | stockamount | decimal(22,2) | NO |  |  |  |  |   |
| 6 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(kpitype
,processmonth
,processyear
)

### `kpiprocessdata6`

rows (UAT) ~136 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | kpitype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | processmonth | decimal(2,0) | NO | 0 | PRI |  |  |   |
| 3 | processyear | decimal(4,0) | NO | 0 | PRI |  |  |   |
| 4 | glaccounttypecode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 5 | glaccounttypename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | balance | decimal(22,2) | NO |  |  |  |  |   |
| 7 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(kpitype
,processmonth
,processyear
,glaccounttypecode
)

### `kpiprocessdata7`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | kpitype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | processmonth | decimal(2,0) | NO | 0 | PRI |  |  |   |
| 3 | processyear | decimal(4,0) | NO | 0 | PRI |  |  |   |
| 4 | branchcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 5 | branchname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | outletcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 7 | outletname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | customercode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 9 | customername | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | saleorganizationcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 11 | saleorganizationname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 12 | distributionchannelcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 13 | distributionchannelname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 14 | movementtypecode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 15 | movementtypename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 16 | quantity | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 17 | amount | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 18 | nameoutput1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 19 | nameoutput2 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 20 | billcount | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 21 | cost | decimal(22,2) | NO |  |  |  |  |   |
| 22 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(kpitype
,processmonth
,processyear
,branchcode
,outletcode
,customercode
,saleorganizationcode
,distributionchannelcode
)

### `kpiprocessdata9`

rows (UAT) ~135 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | kpitype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | processmonth | decimal(2,0) | NO | 0 | PRI |  |  |   |
| 3 | processyear | decimal(4,0) | NO | 0 | PRI |  |  |   |
| 4 | processweek | decimal(4,0) | NO |  | PRI |  |  |   |
| 5 | branchcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 6 | branchname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | vendorcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 8 | vendorname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | storagelocationcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 10 | storagelocationname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 11 | deliveryplacecode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 12 | deliveryplacename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 13 | movementtypecode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 14 | movementtypename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 15 | quantity | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 16 | amount | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 17 | billcount | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 18 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 19 | description | varchar(30) | NO |  |  |  | utf8mb4 |   |
| 20 | departmentcode | varchar(10) | NO |  | PRI |  | utf8mb4 |   |
| 21 | departmentname | varchar(30) | NO |  |  |  | utf8mb4 |   |
| 22 | materialgroupcode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 23 | materialgroupname | varchar(64) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(kpitype
,processmonth
,processyear
,processweek
,branchcode
,vendorcode
,storagelocationcode
,deliveryplacecode
,movementtypecode
,departmentcode
,materialgroupcode
)

### `kpiprocesstarget1`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | kpitype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | processmonth | decimal(2,0) | NO | 0 | PRI |  |  |   |
| 3 | processyear | decimal(4,0) | NO | 0 | PRI |  |  |   |
| 4 | branchcode | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | branchname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | outletcode | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 7 | outletname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | customercode | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 9 | customername | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | quantity | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 11 | amount | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 12 | billcount | decimal(22,2) | NO | 0.00 |  |  |  |   |
| 13 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(kpitype
,processmonth
,processyear
,branchcode
,outletcode
,customercode
)

### `kpireportconfig`

rows (UAT) ~3 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | kpiandreportgroup | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | movementtypevalue | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 3 | statusvalue | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 4 | mat_type | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(kpiandreportgroup
)

### `kpisystemdata`

rows (UAT) ~3 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | kpiname | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 3 | kpivalue | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(ID
)

### `kpitopickpitopic`

rows (UAT) ~1 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | decimal(10,0) | NO | 0 |  |  |  |   |
| 2 | code | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | name | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

### `kpiworkchartchartdata`

rows (UAT) ~6 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | workchartcode | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | workchartname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | workchartgraphtype | varchar(30) | NO |  |  |  | utf8mb4 |   |
| 4 | workchartdata | text | NO |  |  |  | utf8mb4 |   |
| 5 | maindata | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | subdata | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | maintypechart | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | subtypechart | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | orderby | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | maincondition | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 11 | property | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 12 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(workchartcode
)

### `kpiworkchartprocessdata1`

rows (UAT) ~36 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | moduleNo | int | NO |  | PRI |  |  |   |
| 2 | moduleName | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | txtype | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 4 | statusDisplayname | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | quantity | double(250,2) | NO |  |  |  |  |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |
| 7 | urlPage | text | NO |  |  |  | utf8mb4 |   |
| 8 | transactionHeader | varchar(30) | NO |  |  |  | utf8mb4 |   |
| 9 | statusName | varchar(64) | NO |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(moduleNo
,moduleName
,txtype
,statusDisplayname
)

### `report_consigment_by_gp`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(10,0) | NO |  |  |  |  |   |
| 2 | materialcode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | materialname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | txno_sellin | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | txdate_sellin | datetime | NO |  |  |  |  |   |
| 6 | qty_sellin | decimal(21,5) unsigned zerofill | NO |  |  |  |  |   |
| 7 | txno_sellout | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | txdate_sellout | date | NO |  |  |  |  |   |
| 9 | qty_sellout | decimal(21,5) | NO |  |  |  |  |   |
| 10 | businesspartnercode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 11 | businesspartnername | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 12 | storagelocationcode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 13 | storagelocationname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 14 | gp | varchar(45) | NO |  |  |  | utf8mb4 |   |
| 15 | ob_refdocno | varchar(64) | NO |  |  |  | utf8mb4 |   |

