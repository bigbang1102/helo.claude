# ตาราง runtime ของ workflow engine (wf*)

173 ตาราง — โครงสร้างจริงจาก information_schema ของ red2 (UAT) 2026-12-18

### `wf_config_notification`

rows (UAT) ~9 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | int | NO |  | PRI |  |  |   |
| 2 | keyname | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 3 | keyvalue | varchar(64) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(id
)

### `wfactionlisterrorlog`

rows (UAT) ~172178 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | piid | int | NO | 0 |  |  |  |   |
| 2 | flowid | int | NO | 0 |  |  |  |   |
| 3 | userid | int | NO | 0 |  |  |  |   |
| 4 | action | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | parameterlist | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | param | text | NO |  |  |  | utf8mb4 |   |
| 7 | exception_value | text | NO |  |  |  | utf8mb4 |   |
| 8 | description | text | NO |  |  |  | utf8mb4 |   |
| 9 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

### `wfallmigratetable`

rows (UAT) ~428 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | tablename | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | importtype | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | configtable | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | modifiedtimestamp | datetime | YES |  |  |  |  |   |
| 5 | description | varchar(64) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(tablename
)

### `wfapidatatype`

rows (UAT) ~25 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | reportcode | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 2 | fieldname | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 3 | datatype | varchar(30) | NO |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(reportcode
,fieldname
)

### `wfbpactionlistdesc`

rows (UAT) ~5 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | BPNAME | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | FLOWNAME | varchar(15) | NO |  | PRI |  | utf8mb4 |   |
| 3 | DESCRIPTION | text | NO |  |  |  | utf8mb4 |   |
| 4 | ACTIONNO | varchar(45) | NO |  | PRI |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(BPNAME
,FLOWNAME
,ACTIONNO
)

### `wfbpdescription`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | flowid | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 2 | titletext | text | YES |  |  |  | utf8mb4 |   |
| 3 | description | text | YES |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

### `wfbpflowattribute`

rows (UAT) ~13 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | actionkey | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | bdname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 4 | docstatus | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 5 | movementtypecode | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 6 | collection_type | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 7 | attributevalue | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | description | text | NO |  |  |  | utf8mb4 |   |
| 9 | attributetype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 10 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(bpname
,actionkey
,bdname
,docstatus
,movementtypecode
,collection_type
,attributetype
)

### `wfbpflowvalue`

rows (UAT) ~388 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | actionkey | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | bdname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 4 | docstatus | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 5 | movementtypecode | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 6 | collection_type | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 7 | flowvalue | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | description | text | YES |  |  |  | utf8mb4 |   |
| 9 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(bpname
,actionkey
,bdname
,docstatus
,movementtypecode
,collection_type
)

### `wfbprolelist`

rows (UAT) ~1451 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bpname | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | flowid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | rolename | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | roletype | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 5 | description | text | NO |  |  |  | utf8mb4 |   |
| 6 | module | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | orderno | decimal(10,0) | NO |  |  |  |  |   |
| 8 | canundo | varchar(10) | NO |  |  |  | utf8mb4 |   |
| 9 | sourcebdname | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 10 | sourcebdstate | varchar(30) | NO |  |  |  | utf8mb4 |   |
| 11 | permittype | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 12 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(bpname
,flowid
,rolename
,roletype
)

### `wfbprolelistposition`

rows (UAT) ~4474 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | positionid | decimal(16,0) | NO |  | PRI |  |  |   |
| 2 | bpname | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | flowid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 4 | rolename | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(positionid
,bpname
,flowid
,rolename
)

### `wfcanceldescription`

rows (UAT) ~166 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | txtype | varchar(20) | NO |  |  |  | utf8mb4 |   |
| 3 | userid | decimal(10,0) | NO |  |  |  |  |   |
| 4 | description | text | NO |  |  |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(txno
)

### `wfcheckdataerrorlog`

rows (UAT) ~7 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | errorcode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 2 | errorname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | description | text | YES |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

### `wfcheckuserworklist`

rows (UAT) ~269 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | userid | decimal(16,0) | NO |  | PRI |  |  |   |
| 2 | lastcheck | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(userid
)

### `wfclientvalidation`

rows (UAT) ~5 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | browser_version | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | description | text | NO |  |  |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(browser_version
)

### `wfcountworklist`

rows (UAT) ~222 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | userid | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | key1 | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | keytype1 | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 4 | countvalue | decimal(10,0) | NO | 0 |  |  |  |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(userid
,key1
,keytype1
)

### `wfdi`

rows (UAT) ~966 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | state | varchar(25) | NO |  | MUL |  | utf8mb4 |   |
| 3 | name | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 4 | userid | int unsigned | NO | 0 |  |  |  |   |
| 5 | createbytiid | int | NO | 0 |  |  |  |   |
| 6 | updatetime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 7 | CREATEBY | int unsigned | NO | 0 |  |  |  |   |
| 8 | INSPECT | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 9 | DOCPROPERTY | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 10 | txdate | date | YES |  | MUL |  |  |   |
| 11 | refdocdate | date | YES |  |  |  |  |   |
| 12 | flowlist | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 13 | usagestatus | char(1) | NO | Y | MUL |  | utf8mb4 |   |

index: UNIQUE PRIMARY(txno
,name
) · wfdi_name_idx(name
) · wfdi_name_state_1(name
,state
) · wfdi_state_idx(state
) · wfdi_txdate_index(txdate
) · wfdi_usagestatus_idx(usagestatus
) · wfdi_wfpiwfdilink_1(txno
)

### `wfdidata`

rows (UAT) ~440 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | fromtxno | varchar(50) | NO |  | PRI |  | tis620 |   |
| 2 | fromtxtype | varchar(20) | NO |  | PRI |  | tis620 |   |
| 3 | totxtype | varchar(20) | NO |  | PRI |  | tis620 |   |
| 4 | data | varchar(1000) | YES |  |  |  | tis620 |   |
| 5 | fieldname | varchar(200) | YES |  |  |  | tis620 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(fromtxno
,fromtxtype
,totxtype
) · wfdidatadetail_1(fromtxno
)

### `wfdidatadetail`

rows (UAT) ~360 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | fromtxno | varchar(200) | NO |  | PRI |  | utf8mb4 |   |
| 2 | fromtxtype | varchar(200) | NO |  | PRI |  | utf8mb4 |   |
| 3 | totxtype | varchar(200) | NO |  | PRI |  | utf8mb4 |   |
| 4 | detailorderno | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 5 | itemname | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 6 | data | varchar(1000) | YES |  |  |  | utf8mb4 |   |
| 7 | fieldname | varchar(1000) | YES |  |  |  | utf8mb4 |   |
| 8 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(fromtxno
,fromtxtype
,totxtype
,detailorderno
) · wfdidatadetail_2(fromtxno
)

### `wfdidatalog`

rows (UAT) ~810 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(20,0) | NO |  | PRI |  |  |   |
| 2 | txno | varchar(200) | NO |  | MUL |  | utf8mb4 |   |
| 3 | txtype | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 4 | fieldlist | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 5 | username | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 6 | v1 | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 7 | v2 | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 8 | v3 | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 9 | v4 | varchar(200) | YES |  |  |  | utf8mb4 |   |
| 10 | v5 | varchar(200) | YES |  |  |  | utf8mb4 |   |
| 11 | v6 | varchar(200) | YES |  |  |  | utf8mb4 |   |
| 12 | v7 | varchar(200) | YES |  |  |  | utf8mb4 |   |
| 13 | v8 | varchar(200) | YES |  |  |  | utf8mb4 |   |
| 14 | v9 | varchar(200) | YES |  |  |  | utf8mb4 |   |
| 15 | v10 | varchar(200) | YES |  |  |  | utf8mb4 |   |
| 16 | v11 | varchar(200) | YES |  |  |  | utf8mb4 |   |
| 17 | v12 | varchar(200) | YES |  |  |  | utf8mb4 |   |
| 18 | v13 | varchar(200) | YES |  |  |  | utf8mb4 |   |
| 19 | updatetimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 20 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(id
) · wfdidatadetail_1(txno
)

### `wfdidatalogconfig`

rows (UAT) ~6 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(20,0) | NO | 0 | PRI |  |  |   |
| 2 | tablename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | fieldlist | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(id
)

### `wfdidatalogconfigdetail`

rows (UAT) ~6 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfdidatalogconfigid | decimal(20,0) | NO | 0 | PRI |  |  |   |
| 2 | detailorderno | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | item_name | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | fieldlist | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE DATAMIGRATION_UIL(wfdidatalogconfigid
,detailorderno
) · UNIQUE PRIMARY(wfdidatalogconfigid
,detailorderno
)

### `wfdidatalogdetail`

rows (UAT) ~1336 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfdidatalogid | decimal(20,0) | NO | 0 | PRI |  |  |   |
| 2 | detailorderno | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | itemname | varchar(200) | NO |  | PRI |  | utf8mb4 |   |
| 4 | fieldlist | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 5 | v1 | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 6 | v2 | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 7 | v3 | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 8 | v4 | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 9 | v5 | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 10 | v6 | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 11 | v7 | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 12 | v8 | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 13 | v9 | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 14 | v10 | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 15 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(wfdidatalogid
,detailorderno
,itemname
)

### `wfdiemailstatus`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txtype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | txno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | status | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(txtype
,txno
)

### `wfdilinktemp`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | TXNO | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 2 | STATE | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | NAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | USERID | decimal(10,0) | NO | 0 |  |  |  |   |
| 5 | CREATEBYTIID | decimal(10,0) | NO | 0 |  |  |  |   |
| 6 | WFPIID | decimal(10,0) | NO | 0 |  |  |  |   |
| 7 | WFDITXNO | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | WFDINAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | CREATEBY | decimal(10,0) | NO | 0 |  |  |  |   |
| 10 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

### `wfdilog`

rows (UAT) ~1445 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | piid | int unsigned | NO | 0 | MUL |  |  |   |
| 2 | flowid | mediumint unsigned | NO | 0 |  |  |  |   |
| 3 | actiontype | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 4 | updatetime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 5 | CREATEBY | decimal(10,0) | NO | 0 |  |  |  |   |

index: wfdilog_piid_flowid_idx(piid
,flowid
) · wfdilog_piid_idx(piid
)

### `wfdilogdetail`

rows (UAT) ~1457 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | piid | int unsigned | NO | 0 | PRI |  |  |   |
| 2 | flowid | mediumint unsigned | NO | 0 | PRI |  |  |   |
| 3 | detailorderno | int unsigned | NO | 0 | PRI |  |  |   |
| 4 | userid | int unsigned | NO | 0 |  |  |  |   |
| 5 | updatetime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 6 | CREATEBY | int unsigned | NO | 0 |  |  |  |   |

index: UNIQUE PRIMARY(piid
,flowid
,detailorderno
)

### `wfdilogsubdetail`

rows (UAT) ~3000 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | state | varchar(25) | NO |  | PRI |  | utf8mb4 |   |
| 3 | name | varchar(20) | YES |  | MUL |  | utf8mb4 |   |
| 4 | createbytiid | int unsigned | NO | 0 |  |  |  |   |
| 5 | piid | int unsigned | NO | 0 | PRI |  |  |   |
| 6 | flowid | mediumint unsigned | NO | 0 | PRI |  |  |   |
| 7 | wfdilogdetailorderno | int unsigned | NO | 0 | PRI |  |  |   |
| 8 | statetype | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 9 | CREATEBY | int unsigned | NO | 0 |  |  |  |   |
| 10 | orderno | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 11 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(piid
,flowid
,txno
,state
,wfdilogdetailorderno
,statetype
) · wfdilogsubdetail_flowid_idx(flowid
) · wfdilogsubdetail_index_ui1(piid
,flowid
,statetype
,name
,txno
) · wfdilogsubdetail_name_idx(name
) · wfdilogsubdetail_piid_idx(piid
) · wfdilogsubdetail_statetype_idx(statetype
) · wfdilogsubdetail_txno_idx(txno
)

### `wfdisplay_displayattributebdconf`

rows (UAT) ~64 · MyISAM · tis620_thai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | BDNAME | varchar(30) | NO |  |  |  | tis620 |   |
| 2 | ATTRIBUTE_TYPE | varchar(60) | NO |  |  |  | tis620 |   |
| 3 | MASTER_TABNAME | text | NO |  |  |  | tis620 |   |
| 4 | MASTER_SUBTABNAME | text | NO |  |  |  | tis620 |   |
| 5 | ITEM_TABNAME | text | NO |  |  |  | tis620 |   |
| 6 | ITEM_SUBTABNAME | text | NO |  |  |  | tis620 |   |
| 7 | ITEM_NAME | text | NO |  |  |  | tis620 |   |
| 8 | FIELD_NAME | text | NO |  |  |  | tis620 |   |
| 9 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 10 | DATA_HASH_KEY | char(64) | NO |  | PRI |  | tis620 |   |

index: UNIQUE PRIMARY(DATA_HASH_KEY
) · UNIQUE UK_YOUR_TABLE_DATA_HASH(DATA_HASH_KEY
)

### `wfdisplay_displayattributeconf`

rows (UAT) ~370 · MyISAM · tis620_thai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | BDNAME | varchar(30) | NO |  | PRI |  | tis620 |   |
| 2 | ITEM_NAME | varchar(200) | NO |  | PRI |  | tis620 |   |
| 3 | ATTRIBUTE_TYPE | varchar(20) | NO |  | PRI |  | tis620 |   |
| 4 | FIELDLIST | text | NO |  |  |  | tis620 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(BDNAME
,ITEM_NAME
,ATTRIBUTE_TYPE
)

### `wfdisplay_displayattributemainconf`

rows (UAT) ~1 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | BDNAME | varchar(255) | NO |  | PRI |  | utf8mb4 |   |
| 2 | APP_NAME | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 3 | ATTRIBUTE_TYPE | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 4 | FIELDLIST | varchar(255) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(BDNAME
)

### `wfdisplay_displaymainconf`

rows (UAT) ~231 · MyISAM · tis620_thai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | requestname | varchar(150) | NO |  | PRI |  | tis620 |   |
| 2 | orderno | int | NO |  |  |  |  |   |
| 3 | fieldname | varchar(150) | NO |  | PRI |  | tis620 |   |
| 4 | user_name | varchar(100) | YES |  |  |  | tis620 |   |

index: UNIQUE PRIMARY(requestname
,fieldname
)

### `wfdisplay_displaymasterconf`

rows (UAT) ~19171 · MyISAM · tis620_thai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | requestname | varchar(150) | NO |  | PRI |  | tis620 |   |
| 2 | orderno | int | NO |  |  |  |  |   |
| 3 | fieldname | varchar(150) | NO |  | PRI |  | tis620 |   |
| 4 | user_name | varchar(100) | YES |  |  |  | tis620 |   |
| 5 | defaultfield_list | text | YES |  |  |  | tis620 |   |
| 6 | add_newline | varchar(5) | YES |  |  |  | tis620 |   |
| 7 | display_field | varchar(100) | YES |  |  |  | tis620 |   |
| 8 | extend_tab | varchar(5) | YES |  |  |  | tis620 |   |
| 9 | icon | varbinary(150) | YES |  |  |  |  |   |
| 10 | info_icon | varchar(5) | YES |  |  |  | tis620 |   |
| 11 | info_desc | varchar(255) | YES |  |  |  | tis620 |   |
| 12 | field_subtab | varchar(50) | YES |  |  |  | tis620 |   |
| 13 | add_newline_quick | varchar(5) | YES |  |  |  | tis620 |   |

index: UNIQUE PRIMARY(requestname
,fieldname
)

### `wfdisplay_displayoptionconf`

rows (UAT) ~941 · MyISAM · tis620_thai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | BDNAME | varchar(30) | NO |  | PRI |  | tis620 |   |
| 2 | OPTION_TYPE | varchar(100) | NO |  | PRI |  | tis620 |   |
| 3 | MASTER_TABNAME | varchar(200) | NO |  | PRI |  | tis620 |   |
| 4 | MASTER_SUBTABNAME | varchar(200) | NO |  | PRI |  | tis620 |   |
| 5 | ITEM_TABNAME | varchar(200) | NO |  | PRI |  | tis620 |   |
| 6 | ITEM_SUBTABNAME | varchar(200) | NO |  | PRI |  | tis620 |   |
| 7 | EXTEND_MAIN_FIELDLIST | text | YES |  |  |  | tis620 |   |
| 8 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(BDNAME
,OPTION_TYPE
,MASTER_TABNAME
,MASTER_SUBTABNAME
,ITEM_TABNAME
,ITEM_SUBTABNAME
)

### `wfdisplay_displaytabconf`

rows (UAT) ~1723 · MyISAM · tis620_thai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | requestname | varchar(150) | NO |  | PRI |  | tis620 |   |
| 2 | itemname | varchar(200) | NO |  | PRI |  | tis620 |   |
| 3 | tabname | varchar(200) | NO |  | PRI |  | tis620 |   |
| 4 | user_name | varchar(100) | NO |  | PRI |  | tis620 |   |
| 5 | extend_tab | varchar(5) | YES |  |  |  | tis620 |   |
| 6 | icon | varchar(150) | YES |  |  |  | tis620 |   |

index: UNIQUE PRIMARY(requestname
,itemname
,tabname
,user_name
)

### `wfdisplayfieldattribute`

rows (UAT) ~192 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | BDNAME | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 2 | ITEMNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | FIELDNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | FIELDWIDTH | decimal(10,0) | NO | 0 |  |  |  |   |
| 5 | FIELDFORMAT | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(BDNAME
,ITEMNAME
,FIELDNAME
)

### `wfdisplayitemcategory`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | BDNAME | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 2 | ITEM_TABNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | ORDERNO | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 4 | ITEM_CATEGORYTABNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | SHOW_ITEM_SUBTABNAMELIST | text | YES |  |  |  | utf8mb4 |   |
| 6 | SHOW_FIELDLIST | text | YES |  |  |  | utf8mb4 |   |
| 7 | INIT_VALUE_LIST | text | YES |  |  |  | utf8mb4 |   |
| 8 | FILTER_VALUE_LIST | text | YES |  |  |  | utf8mb4 |   |
| 9 | HIDDEN_CONDITION | text | YES |  |  |  | utf8mb4 |   |
| 10 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(BDNAME
,ITEM_TABNAME
,ORDERNO
,ITEM_CATEGORYTABNAME
)

### `wfdisplayitemdisplaytab`

rows (UAT) ~57 · InnoDB · tis620_thai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | BDNAME | varchar(30) | NO |  | PRI |  | tis620 |   |
| 2 | DISPLAYITEMLIST | text | NO |  |  |  | tis620 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(BDNAME
)

### `wfdisplayitemmode`

rows (UAT) ~20 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | BDNAME | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | DISPLAYITEMNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | DISPLAYITEMMODE | varchar(30) | NO |  |  |  | utf8mb4 |   |
| 4 | DISPLAYITEMMAXROW | decimal(16,0) | NO |  |  |  |  |   |
| 5 | DISPLAYITEMMAXROW_PERPAGE | decimal(16,0) | NO |  |  |  |  |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(BDNAME
,DISPLAYITEMNAME
)

### `wfdisplayitemsubtab`

rows (UAT) ~1931 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | BDNAME | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 2 | ITEM_TABNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | ITEM_SUBTABNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | ORDERNO | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 5 | SHOW_FIELDLIST | text | YES |  |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(BDNAME
,ITEM_TABNAME
,ITEM_SUBTABNAME
,ORDERNO
)

### `wfdisplaymap`

rows (UAT) ~624 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | doctype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | value | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | display | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | displaygroup | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(doctype
,value
,displaygroup
)

### `wfdisplaymapundobutton`

rows (UAT) ~2 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txtype | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 2 | status | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 3 | displayvalue | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(txtype
,status
)

### `wfdisplaymultilang`

rows (UAT) ~3122 · InnoDB · tis620_thai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | BDNAME | varchar(50) | NO |  | MUL |  | tis620 |   |
| 3 | DISPLAYPAGE | varchar(50) | NO |  |  |  | tis620 |   |
| 4 | DISPLAYTYPE | varchar(50) | NO |  |  |  | tis620 |   |
| 5 | LANG_KEY | varchar(191) | NO |  |  |  | tis620 |   |
| 6 | LANG_TH | varchar(191) | NO |  |  |  | tis620 |   |
| 7 | LANG_EN | varchar(191) | NO |  |  |  | tis620 |   |
| 8 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE BDNAME(BDNAME
,DISPLAYTYPE
,LANG_KEY
,DISPLAYPAGE
) · UNIQUE PRIMARY(ID
)

### `wfdisplaymultilang_beforeupdate_16_04_2020`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | BDNAME | varchar(50) | NO |  | MUL |  | utf8mb4 |   |
| 3 | DISPLAYTYPE | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 4 | LANG_KEY | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | LANG_TH | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | LANG_EN | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE BDNAME(BDNAME
,DISPLAYTYPE
,LANG_KEY
) · UNIQUE PRIMARY(ID
)

### `wfdocconstrain`

rows (UAT) ~8 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | movementtypecode | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 2 | stockstatuscode | varchar(40) | NO |  |  |  | utf8mb4 |   |
| 3 | createtime | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |
| 4 | validate_type | varchar(40) | NO |  |  |  | utf8mb4 |   |
| 5 | from_stockstatuscode | varchar(40) | NO |  |  |  | utf8mb4 |   |
| 6 | to_stockstatuscode | varchar(40) | NO |  |  |  | utf8mb4 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(movementtypecode
) · movmenttypecode_idx(movementtypecode
)

### `wfdoccontrolconf`

rows (UAT) ~10 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | movementtypecode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | initstatuslist | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | donestatuslist | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | completestatuslist | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(bpname
,movementtypecode
) · wfdidatadetail_1(bpname
)

### `wfdocperiodcounter`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txtype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | processmonth | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | processyear | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 4 | lastcount | decimal(10,0) | NO | 0 |  |  |  |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(txtype
,processmonth
,processyear
)

### `wfdocumenttypeinfodetail`

rows (UAT) ~19 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bdname | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | detailorderno | decimal(16,0) | NO | 0 | PRI |  |  |   |
| 3 | caption | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | fieldname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(bdname
,detailorderno
)

### `wfdocumenttypereference`

rows (UAT) ~84 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | documenttype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | item_name | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | refdoctype_field | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | refdocno_field | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(documenttype
,item_name
)

### `wfdocumenttyperule`

rows (UAT) ~170 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | from_documenttype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | to_documenttype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(from_documenttype
,to_documenttype
)

### `wfdownloadexcel`

rows (UAT) ~1363 · InnoDB · tis620_thai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | REPORTCODE | varchar(100) | NO |  | PRI |  | tis620 |   |
| 2 | REPORTNAME | varchar(100) | NO |  |  |  | tis620 |   |
| 3 | EXPRESSION | text | NO |  |  |  | tis620 |   |
| 4 | PARAMETERFIELDNAME | varchar(191) | NO |  |  |  | tis620 |   |
| 5 | KEYVALUES | varchar(10000) | NO |  |  |  | tis620 |   |
| 6 | HEADERCAPTION | varchar(10000) | NO |  |  |  | tis620 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |
| 8 | backup_reportcode | varchar(100) | NO |  |  |  | tis620 |   |
| 9 | backup_reportname | varchar(100) | NO |  |  |  | tis620 |   |

index: UNIQUE PRIMARY(REPORTCODE
)

### `wfdownloadexceldatatype`

rows (UAT) ~702 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | reportcode | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 2 | fieldname | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 3 | datatype | varchar(30) | NO |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(reportcode
,fieldname
)

### `wfdownloadexcelmultisheet`

rows (UAT) ~10 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | REPORTCODE | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | REPORTNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | DETAILORDERNO | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 4 | SHEETNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | EXPRESSION | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | PARAMETERFIELDNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | KEYVALUES | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | HEADERCAPTION | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(REPORTCODE
,DETAILORDERNO
)

### `wfdraft`

rows (UAT) ~7 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | usertxno | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 2 | main_wfpiid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | main_flowid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 4 | main_txtype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | draft_wfpiid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 6 | draft_flowid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 7 | draft_txtype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 8 | userid | decimal(10,0) | NO | 0 |  |  |  |   |
| 9 | status | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | createtime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 11 | main_bpname | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 12 | draft_bpname | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 13 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(main_wfpiid
,main_flowid
,main_txtype
,draft_wfpiid
,draft_flowid
,draft_txtype
)

### `wfdrilldownreport`

rows (UAT) ~673 · InnoDB · tis620_thai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | CODE | varchar(100) | NO |  | PRI |  | tis620 |   |
| 2 | level1 | text | NO |  |  |  | tis620 |   |
| 3 | level2 | text | NO |  |  |  | tis620 |   |
| 4 | level3 | text | NO |  |  |  | tis620 |   |
| 5 | drilldowntype | varchar(30) | NO | standard |  |  | tis620 |   |
| 6 | Level1_HeaderCaption | text | NO |  |  |  | tis620 |   |
| 7 | level1_KeyValues | text | NO |  |  |  | tis620 |   |
| 8 | Level2_HeaderCaption | text | NO |  |  |  | tis620 |   |
| 9 | level2_KeyValues | text | NO |  |  |  | tis620 |   |
| 10 | Level3_HeaderCaption | text | NO |  |  |  | tis620 |   |
| 11 | level3_KeyValues | text | NO |  |  |  | tis620 |   |
| 12 | level1_ClickField | text | NO |  |  |  | tis620 |   |
| 13 | level2_ClickField | text | NO |  |  |  | tis620 |   |
| 14 | level1_primarykey | text | NO |  |  |  | tis620 |   |
| 15 | level3_ClickField | text | NO |  |  |  | tis620 |   |
| 16 | level2_primarykey | text | NO |  |  |  | tis620 |   |
| 17 | level3_primarykey | text | NO |  |  |  | tis620 |   |
| 18 | level2_parameters | text | NO |  |  |  | tis620 |   |
| 19 | level3_parameters | text | NO |  |  |  | tis620 |   |
| 20 | level2_ExternalWhereClause | text | NO |  |  |  | tis620 |   |
| 21 | level3_ExternalWhereClause | text | NO |  |  |  | tis620 |   |
| 22 | level1_filtersummary | text | NO |  |  |  | tis620 |   |
| 23 | Header_detail_level1 | text | NO |  |  |  | tis620 |   |
| 24 | Header_detail_level2 | text | NO |  |  |  | tis620 |   |
| 25 | Header_detail_level3 | text | NO |  |  |  | tis620 |   |
| 26 | level2_filtersummary | text | NO |  |  |  | tis620 |   |
| 27 | level3_filtersummary | text | NO |  |  |  | tis620 |   |
| 28 | level2_ExternalWhereClauseExtend | text | NO |  |  |  | tis620 |   |
| 29 | level3_ExternalWhereClauseExtend | text | NO |  |  |  | tis620 |   |
| 30 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(CODE
)

### `wfdrilldownreportitems`

rows (UAT) ~182 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | drilldownReportCode | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | fieldtype | varchar(50) | NO | drilldown |  |  | utf8mb4 |   |
| 3 | level | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 4 | fieldname | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | reportcode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | HeaderCaption | text | NO |  |  |  | utf8mb4 |   |
| 7 | KeyValues | text | NO |  |  |  | utf8mb4 |   |
| 8 | parameters | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | ExternalWhereClause | text | NO |  |  |  | utf8mb4 |   |
| 10 | ExternalWhereClauseExtend | text | NO |  |  |  | utf8mb4 |   |
| 11 | filtersummary | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 12 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(drilldownReportCode
,level
,fieldname
)

### `wfdrilldownreportlinkconf`

rows (UAT) ~45 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | int | NO |  | PRI |  |  |   |
| 2 | linktype | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | url | text | NO |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(id
)

### `wferrormessagemap`

rows (UAT) ~205 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | code | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | name | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 3 | messagemap | text | YES |  |  |  | utf8mb4 |   |
| 4 | responsible | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 5 | contact | text | YES |  |  |  | utf8mb4 |   |
| 6 | description | text | YES |  |  |  | utf8mb4 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(code
)

### `wferrormessagenexttime`

rows (UAT) ~24 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | user_name | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | txtype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | error_type | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 4 | error_code | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 5 | error_message | varchar(500) | NO |  | PRI |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(user_name
,txtype
,error_type
,error_code
,error_message
)

### `wferrormessagenexttime_reserve`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txtype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | error_type | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | error_code | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 4 | error_message | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(txtype
,error_type
,error_code
,error_message
)

### `wffacadedisplaycaption`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | facadename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 2 | fieldname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | caption_th | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | caption_en | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

### `wffacadename`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | facadename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 2 | caption_th | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | caption_en | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

### `wffilterdisplaymain`

rows (UAT) ~19 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | REQUESTNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | EXPRESSION | text | YES |  |  |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(REQUESTNAME
)

### `wffilterdisplaymain_customize`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | REQUESTNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | EXPRESSION | text | YES |  |  |  | utf8mb4 |   |
| 3 | BY_USERNAME | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(REQUESTNAME
)

### `wfformapproveconf`

rows (UAT) ~20 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | txtype | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | usagestatus | varchar(50) | NO | release |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(id
)

### `wfformapproveconfitem`

rows (UAT) ~77 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfformapproveconfid | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | refdocno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | usagestatus | varchar(50) | NO | release |  |  | utf8mb4 |   |
| 4 | formtype | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | expression | text | YES |  |  |  | utf8mb4 |   |
| 6 | parameters | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 7 | modifytimestamp | timestamp | YES |  |  | on update CURRENT_TIMESTAMP |  |   |
| 8 | keyvalues | text | YES |  |  |  | utf8mb4 |   |
| 9 | headercaption | text | YES |  |  |  | utf8mb4 |   |
| 10 | condition_update | varchar(64) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(wfformapproveconfid
,refdocno
)

### `wfinputvalidation`

rows (UAT) ~157 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | SCREEN_TYPE | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | SCREEN_NAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | BDNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | BPNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | FLOWID | decimal(10,0) | NO | 0 |  |  |  |   |
| 7 | EXTENDED_FROM_BDNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(ID
)

### `wfinputvalidation_customize`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | SCREEN_TYPE | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | SCREEN_NAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | BDNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | BPNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | FLOWID | decimal(10,0) | NO | 0 |  |  |  |   |
| 7 | EXTENDED_FROM_BDNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | BY_USERNAME | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 9 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(ID
)

### `wfinputvalidationexp`

rows (UAT) ~15 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | CODE | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | NAME | varchar(64) | NO |  | UNI |  | utf8mb4 |   |
| 4 | DESCRIPTION | text | YES |  |  |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(ID
) · UNIQUE wfinputvalidationexpUNIQUE(NAME
)

### `wfinputvalidationexp_customize`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | CODE | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | NAME | varchar(64) | NO |  | UNI |  | utf8mb4 |   |
| 4 | DESCRIPTION | text | YES |  |  |  | utf8mb4 |   |
| 5 | BY_USERNAME | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(ID
) · UNIQUE wfinputvalidationexpUNIQUE(NAME
)

### `wfinputvalidationexpitem`

rows (UAT) ~389 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | WFINPUTVALIDATIONEXPID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | FIELDNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | HEADER_TABNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | ITEM_TABNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | READONLY_CONDITION | text | NO |  |  |  | utf8mb4 |   |
| 6 | HIDDEN_CONDITION | text | NO |  |  |  | utf8mb4 |   |
| 7 | ERROR_CONDITION | text | NO |  |  |  | utf8mb4 |   |
| 8 | ERROR_CONDITION_MESSAGE | text | NO |  |  |  | utf8mb4 |   |
| 9 | ERROR_CONDITION_TYPE | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | DESCRIPTION | text | NO |  |  |  | utf8mb4 |   |
| 11 | ERROR_CONDITION_EXPRESSION_TYPE | varchar(20) | NO |  |  |  | utf8mb4 |   |
| 12 | DEPEND_ON_FIELDNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 13 | ITEM_TABNAME_DEPEND_ON | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 14 | DEPEND_ON_MESSAGE | text | NO |  |  |  | utf8mb4 |   |
| 15 | ITEM_TABNAME_ADD_BUTTON | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 16 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(WFINPUTVALIDATIONEXPID
,FIELDNAME
,HEADER_TABNAME
,ITEM_TABNAME
,ITEM_TABNAME_ADD_BUTTON
)

### `wfinputvalidationexpitem_customize`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | WFINPUTVALIDATIONEXPID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | FIELDNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | HEADER_TABNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | ITEM_TABNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | READONLY_CONDITION | text | NO |  |  |  | utf8mb4 |   |
| 6 | HIDDEN_CONDITION | text | NO |  |  |  | utf8mb4 |   |
| 7 | ERROR_CONDITION | text | NO |  |  |  | utf8mb4 |   |
| 8 | ERROR_CONDITION_MESSAGE | text | NO |  |  |  | utf8mb4 |   |
| 9 | ERROR_CONDITION_TYPE | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | DESCRIPTION | text | NO |  |  |  | utf8mb4 |   |
| 11 | ERROR_CONDITION_EXPRESSION_TYPE | varchar(20) | NO |  |  |  | utf8mb4 |   |
| 12 | DEPEND_ON_FIELDNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 13 | ITEM_TABNAME_DEPEND_ON | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 14 | DEPEND_ON_MESSAGE | text | NO |  |  |  | utf8mb4 |   |
| 15 | ITEM_TABNAME_ADD_BUTTON | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 16 | BY_USERNAME | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 17 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(WFINPUTVALIDATIONEXPID
,FIELDNAME
,HEADER_TABNAME
,ITEM_TABNAME
,ITEM_TABNAME_ADD_BUTTON
)

### `wfinputvalidationitem`

rows (UAT) ~7183 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | WFINPUTVALIDATIONID | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | FIELDNAME | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 3 | HEADER_TABNAME | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 4 | ITEM_TABNAME | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 5 | READONLY_CONDITION | text | YES |  |  |  | utf8mb4 |   |
| 6 | HIDDEN_CONDITION | text | YES |  |  |  | utf8mb4 |   |
| 7 | ERROR_CONDITION | text | YES |  |  |  | utf8mb4 |   |
| 8 | ERROR_CONDITION_MESSAGE | text | YES |  |  |  | utf8mb4 |   |
| 9 | ERROR_CONDITION_TYPE | varchar(191) | YES |  |  |  | utf8mb4 |   |
| 10 | DESCRIPTION | text | YES |  |  |  | utf8mb4 |   |
| 11 | ERROR_CONDITION_EXPRESSION_TYPE | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 12 | DEPEND_ON_FIELDNAME | varchar(191) | YES |  |  |  | utf8mb4 |   |
| 13 | ITEM_TABNAME_DEPEND_ON | varchar(191) | YES |  |  |  | utf8mb4 |   |
| 14 | DEPEND_ON_MESSAGE | text | YES |  |  |  | utf8mb4 |   |
| 15 | ITEM_TABNAME_ADD_BUTTON | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 16 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(WFINPUTVALIDATIONID
,ITEM_TABNAME_ADD_BUTTON
,FIELDNAME
,HEADER_TABNAME
,ITEM_TABNAME
) · UNIQUE wfinputvalidationUNIQUE(WFINPUTVALIDATIONID
,FIELDNAME
,HEADER_TABNAME
,ITEM_TABNAME
)

### `wfinputvalidationitem_baitong`

rows (UAT) ~7176 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | WFINPUTVALIDATIONID | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | FIELDNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | HEADER_TABNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | ITEM_TABNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | READONLY_CONDITION | text | YES |  |  |  | utf8mb4 |   |
| 6 | HIDDEN_CONDITION | text | YES |  |  |  | utf8mb4 |   |
| 7 | ERROR_CONDITION | text | YES |  |  |  | utf8mb4 |   |
| 8 | ERROR_CONDITION_MESSAGE | text | YES |  |  |  | utf8mb4 |   |
| 9 | ERROR_CONDITION_TYPE | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 10 | DESCRIPTION | text | YES |  |  |  | utf8mb4 |   |
| 11 | ERROR_CONDITION_EXPRESSION_TYPE | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 12 | DEPEND_ON_FIELDNAME | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 13 | ITEM_TABNAME_DEPEND_ON | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 14 | DEPEND_ON_MESSAGE | text | YES |  |  |  | utf8mb4 |   |
| 15 | ITEM_TABNAME_ADD_BUTTON | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 16 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(WFINPUTVALIDATIONID
,ITEM_TABNAME_ADD_BUTTON
,FIELDNAME
,HEADER_TABNAME
,ITEM_TABNAME
) · UNIQUE wfinputvalidationUNIQUE(WFINPUTVALIDATIONID
,FIELDNAME
,HEADER_TABNAME
,ITEM_TABNAME
)

### `wfinputvalidationitem_customize`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | WFINPUTVALIDATIONID | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | FIELDNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | HEADER_TABNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | ITEM_TABNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | READONLY_CONDITION | text | YES |  |  |  | utf8mb4 |   |
| 6 | HIDDEN_CONDITION | text | NO |  |  |  | utf8mb4 |   |
| 7 | ERROR_CONDITION | text | NO |  |  |  | utf8mb4 |   |
| 8 | ERROR_CONDITION_MESSAGE | text | NO |  |  |  | utf8mb4 |   |
| 9 | ERROR_CONDITION_TYPE | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | DESCRIPTION | text | NO |  |  |  | utf8mb4 |   |
| 11 | ERROR_CONDITION_EXPRESSION_TYPE | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 12 | DEPEND_ON_FIELDNAME | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 13 | ITEM_TABNAME_DEPEND_ON | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 14 | DEPEND_ON_MESSAGE | text | YES |  |  |  | utf8mb4 |   |
| 15 | ITEM_TABNAME_ADD_BUTTON | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 16 | BY_USERNAME | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 17 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(WFINPUTVALIDATIONID
,FIELDNAME
,HEADER_TABNAME
,ITEM_TABNAME
,ITEM_TABNAME_ADD_BUTTON
) · UNIQUE wfinputvalidationUNIQUE(WFINPUTVALIDATIONID
,FIELDNAME
,HEADER_TABNAME
,ITEM_TABNAME
)

### `wfinputvalidationitemrelate`

rows (UAT) ~4 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | BDNAME | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 2 | ITEMNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | FIELDLIST | text | YES |  |  |  | utf8mb4 |   |
| 4 | MESSAGE | text | YES |  |  |  | utf8mb4 |   |
| 5 | MESSAGE_DISPLAY | varchar(1) | NO | Y |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(BDNAME
,ITEMNAME
)

### `wfinputvalidationitemrelate_customize`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | BDNAME | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 2 | ITEMNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | FIELDLIST | text | YES |  |  |  | utf8mb4 |   |
| 4 | MESSAGE | text | YES |  |  |  | utf8mb4 |   |
| 5 | MESSAGE_DISPLAY | varchar(1) | NO | Y |  |  | utf8mb4 |   |
| 6 | BY_USERNAME | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(BDNAME
,ITEMNAME
)

### `wfinputvalidationrefexpitem`

rows (UAT) ~124 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | WFINPUTVALIDATIONID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | WFINPUTVALIDATIONEXPID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(WFINPUTVALIDATIONID
,WFINPUTVALIDATIONEXPID
)

### `wfjobscheduling`

rows (UAT) ~2 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | name | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | enable | char(1) | NO |  |  |  | utf8mb4 |   |
| 3 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | process_type | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | process_value | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | process_value1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | process_nexttime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 8 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(name
)

### `wfloginmessage`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | name | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | enable | char(1) | NO |  |  |  | utf8mb4 |   |
| 3 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | process_type | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | process_value | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(name
)

### `wflogintracking`

rows (UAT) ~177837 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | userid | int unsigned | NO |  | PRI |  |  |   |
| 2 | actiontype | varchar(1) | NO |  | PRI |  | utf8mb4 |   |
| 3 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP | PRI | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 4 | username | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 5 | employeecode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | employeename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | identityuser | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | idsession | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | ipaddress | varchar(64) | NO |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(userid
,actiontype
,modifiedtimestamp
) · wflogintracking_actiontype_idx(actiontype
) · wflogintracking_modifiedtimestamp_idx(modifiedtimestamp
) · wflogintracking_userid_idx(userid
)

### `wflookupautofillconf`

rows (UAT) ~240 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | BDNAME | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 2 | FIELDNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | AUTOFILL_FILENAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | AUTOFILL_TYPE | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(BDNAME
,FIELDNAME
,AUTOFILL_FILENAME
,AUTOFILL_TYPE
)

### `wfmanageprintform`

rows (UAT) ~1608 · InnoDB · tis620_thai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bdname | varchar(100) | NO |  | PRI |  | tis620 |   |
| 2 | state | varchar(100) | NO |  | PRI |  | tis620 |   |
| 3 | movementtypeCode | varchar(100) | NO |  | PRI |  | tis620 |   |
| 4 | displaytype | varchar(50) | NO |  | PRI |  | tis620 |   |
| 5 | displaypage | varchar(50) | NO |  | PRI |  | tis620 |   |
| 6 | formcode | varchar(100) | NO |  | PRI |  | tis620 |   |
| 7 | formname | text | YES |  |  |  | tis620 |   |
| 8 | usersid | text | YES |  |  |  | tis620 |   |
| 9 | rolesid | text | YES |  |  |  | tis620 |   |
| 10 | maximum | decimal(10,0) | YES | 0 |  |  |  |   |
| 11 | formpath | text | YES |  |  |  | tis620 |   |
| 12 | exportto | varchar(191) | NO | pdf |  |  | tis620 |   |
| 13 | enable | char(1) | NO | N |  |  | tis620 |   |
| 14 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |
| 15 | showform | char(1) | NO | Y |  |  | tis620 |   |

index: UNIQUE PRIMARY(bdname
,state
,formcode
,movementtypeCode
,displaypage
,displaytype
)

### `wfmanageprintform_ep`

rows (UAT) ~126 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bdname | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | state | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | formcode | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | formname | text | YES |  |  |  | utf8mb4 |   |
| 5 | usersid | text | YES |  |  |  | utf8mb4 |   |
| 6 | rolesid | text | YES |  |  |  | utf8mb4 |   |
| 7 | maximum | decimal(10,0) | YES | 0 |  |  |  |   |
| 8 | formpath | text | YES |  |  |  | utf8mb4 |   |
| 9 | movementtypeCode | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 10 | exportto | varchar(64) | NO | pdf |  |  | utf8mb4 |   |
| 11 | enable | char(1) | NO | N |  |  | utf8mb4 |   |
| 12 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 13 | showform | char(1) | NO | Y |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(bdname
,state
,formcode
,movementtypeCode
)

### `wfmanageprintformhistory`

rows (UAT) ~521 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | txtype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | status | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | formcode | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | userid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 6 | printtimestamp | timestamp | NO | CURRENT_TIMESTAMP | PRI | DEFAULT_GENERATED |  |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 8 | movementtypecode | varchar(64) | NO |  | PRI |  | utf8mb4 |   |

index: UNIQUE PRIMARY(txno
,txtype
,status
,formcode
,userid
,printtimestamp
,movementtypecode
)

### `wfmigratecustomize`

rows (UAT) ~25 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | tablegroup | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | worktype | varchar(25) | YES |  |  |  | utf8mb4 |   |
| 3 | sequence | int | YES |  |  |  |  |   |
| 4 | subsequence | int | YES |  |  |  |  |   |
| 5 | tablename | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 6 | tabletype | varchar(25) | YES |  |  |  | utf8mb4 |   |
| 7 | fieldtable | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 8 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(tablegroup
,tablename
)

### `wfmigratecustomize_`

rows (UAT) ~25 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | tablegroup | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | worktype | varchar(25) | YES |  |  |  | utf8mb4 |   |
| 3 | sequence | int | YES |  |  |  |  |   |
| 4 | subsequence | int | YES |  |  |  |  |   |
| 5 | tablename | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 6 | tabletype | varchar(25) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(tablegroup
,tablename
)

### `wfmigratetable`

rows (UAT) ~344 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | tablegroup | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 2 | importtype | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 3 | sequence | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 4 | subsequence | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 5 | tablename | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 6 | tabletype | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 7 | description | varchar(0) | NO |  |  |  | utf8mb4 |   |
| 8 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(tablename
)

### `wfmonitoring`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | maxdoccount | decimal(10,0) | NO | 0 |  |  |  |   |
| 2 | expiretime | decimal(10,0) | NO | 0 |  |  |  |   |
| 3 | positionid | decimal(10,0) | NO | 0 |  |  |  |   |
| 4 | email | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 5 | subject | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 6 | detail | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 7 | sms | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 8 | priority | decimal(10,0) | NO | 0 |  |  |  |   |
| 9 | bpname | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 10 | piid | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 11 | flowid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 12 | type | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 13 | isacknowledge | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 14 | CREATEBY | decimal(10,0) | NO | 0 |  |  |  |   |
| 15 | monitoringgroup | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 16 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(piid
,flowid
,type
) · UNIQUE wfmonitoring(piid
,flowid
,type
)

### `wfmonitoring_docstatusconf`

rows (UAT) ~34 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | TXTYPE | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | STATUSLIST | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 3 | TABLENAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 5 | STATUS | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 6 | DETAILORDERNO | int | NO |  | PRI |  |  |   |

index: UNIQUE PRIMARY(TXTYPE
,DETAILORDERNO
)

### `wfmonitoringconf`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | bdname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | state | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 4 | fromflowid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 5 | toflowid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 6 | maxdoccount | decimal(10,0) | NO | 0 |  |  |  |   |
| 7 | expiretimevalue | decimal(10,0) | NO | 0 |  |  |  |   |
| 8 | expiretimemeasure | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 9 | positionid | decimal(10,0) | NO | 0 |  |  |  |   |
| 10 | email | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 11 | subject | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 12 | detail | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 13 | sms | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 14 | conditiontype | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 15 | priority | decimal(10,0) | NO | 0 |  |  |  |   |
| 16 | CREATEBY | decimal(10,0) | NO | 0 |  |  |  |   |
| 17 | expiretimevaluetype | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 18 | monitoringgroup | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 19 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(bpname
,bdname
,state
,fromflowid
,toflowid
) · UNIQUE wfmonitoring(bpname
,bdname
,state
,fromflowid
,toflowid
)

### `wfmonitoringdilog`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | state | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | name | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 4 | flowid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 5 | begintimestamp | timestamp | NO | CURRENT_TIMESTAMP | PRI | DEFAULT_GENERATED |  |   |
| 6 | endtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 7 | expiretimevalue | decimal(10,0) | NO | 0 |  |  |  |   |
| 8 | monitoringgroup | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 9 | isverify | varchar(1) | NO |  |  |  | utf8mb4 |   |
| 10 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(txno
,state
,name
,flowid
,begintimestamp
) · UNIQUE wfmonitoringdilog(txno
,state
,name
,flowid
,begintimestamp
)

### `wfmonitoringgroup`

rows (UAT) ~1 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | code | varchar(50) | NO |  | UNI |  | utf8mb4 |   |
| 3 | name | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 4 | description | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(id
) · UNIQUE wfmonitoringgroup(code
)

### `wfmonitoringkey`

rows (UAT) ~2 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | code | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 2 | name | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 3 | description | text | YES |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

### `wfmonitoringstandardchkconf`

rows (UAT) ~152 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | REPORTCODE | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | REPORTNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | EXPRESSION | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | PARAMETERFIELDNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | KEYVALUES | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | HEADERCAPTION | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |
| 8 | REPORTGROUPCODE | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | ERROR_TYPE | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 10 | TX_TYPE | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 11 | STATUS | varchar(10) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(REPORTCODE
)

### `wfmonitoringstandardchkconf_api`

rows (UAT) ~16 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | REPORTCODE | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | REPORTNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | EXPRESSION_1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | PARAMETERFIELDNAME_1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | KEYVALUES_1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | HEADERCAPTION_1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | DATABASE_1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | EXPRESSION_FINAL | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | PARAMETERFIELDNAME_FINAL | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | KEYVALUES_FINAL | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 11 | HEADERCAPTION_FINAL | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 12 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 13 | REPORTGROUPCODE | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 14 | ERROR_TYPE | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 15 | TX_TYPE | varchar(64) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(REPORTCODE
)

### `wfmonitoringstandardchkconf_txdate`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | monitoring_txdatecode | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | monitoring_txdatename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | txdate | date | NO |  |  |  |  |   |

index: UNIQUE PRIMARY(monitoring_txdatecode
)

### `wfmonitoringstandardusageconf`

rows (UAT) ~3 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | REPORTCODE | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | REPORTNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | EXPRESSION | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | PARAMETERFIELDNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | KEYVALUES | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | HEADERCAPTION | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(REPORTCODE
)

### `wfmoreinfocondition`

rows (UAT) ~46 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | BPNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | FLOWID | decimal(10,0) | NO | 0 |  |  |  |   |
| 4 | MIN_ITEM | decimal(10,0) | NO | 0 |  |  |  |   |
| 5 | MAX_ITEM | decimal(10,0) | NO | 0 |  |  |  |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(ID
)

### `wfmoreinfocondition_customize`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | BPNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | FLOWID | decimal(10,0) | NO | 0 |  |  |  |   |
| 4 | MIN_ITEM | decimal(10,0) | NO | 0 |  |  |  |   |
| 5 | MAX_ITEM | decimal(10,0) | NO | 0 |  |  |  |   |
| 6 | BY_USERNAME | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(ID
)

### `wfmoreinfoconditionitem`

rows (UAT) ~149 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | WFMOREINFOCONDITIONID | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | DETAILORDERNO | decimal(5,0) | NO |  | PRI |  |  |   |
| 3 | FIELDNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | ERROR_CONDITION_MESSAGE | text | NO |  |  |  | utf8mb4 |   |
| 5 | DESCRIPTION | text | NO |  |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |
| 7 | FUNCTION_LIST | varchar(64) | NO |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(WFMOREINFOCONDITIONID
,DETAILORDERNO
) · UNIQUE wfinputvalidationUNIQUE(WFMOREINFOCONDITIONID
,FIELDNAME
)

### `wfmoreinfoconditionitem_customize`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | WFMOREINFOCONDITIONID | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | DETAILORDERNO | decimal(5,0) | NO |  | PRI |  |  |   |
| 3 | FIELDNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | ERROR_CONDITION_MESSAGE | text | NO |  |  |  | utf8mb4 |   |
| 5 | DESCRIPTION | text | NO |  |  |  | utf8mb4 |   |
| 6 | BY_USERNAME | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 8 | MOVEMENTTYPECODE | varchar(64) | YES | * |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(WFMOREINFOCONDITIONID
,DETAILORDERNO
) · UNIQUE wfinputvalidationUNIQUE(WFMOREINFOCONDITIONID
,FIELDNAME
)

### `wfmoreinfoselected`

rows (UAT) ~1 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txtype | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 2 | txno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | itemname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 4 | detailorderno | decimal(21,0) | NO | 0 | PRI |  |  |   |
| 5 | username | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 6 | idsession | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 7 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 8 | status | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 9 | reservestatus | varchar(10) | NO |  |  |  | utf8mb4 |   |
| 10 | reservetimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 11 | expiretimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 12 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(txtype
,txno
,itemname
,detailorderno
,username
,idsession
,bpname
,status
)

### `wfmoreinfoselected_conf`

rows (UAT) ~29 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | bpflowid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | source_bdname | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 4 | source_bdstatus | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 5 | value_conf | varchar(30) | NO |  |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(bpname
,bpflowid
,source_bdname
,source_bdstatus
)

### `wfmoreinfoselected_conf_customize`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | bpflowid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | source_bdname | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 4 | source_bdstatus | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 5 | value_conf | varchar(30) | NO |  |  |  | utf8mb4 |   |
| 6 | BY_USERNAME | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(bpname
,bpflowid
,source_bdname
,source_bdstatus
)

### `wfmoreinfoselected_mass`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txtype | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 2 | txno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | itemname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 4 | detailorderno | decimal(21,0) | NO | 0 | PRI |  |  |   |
| 5 | username | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 6 | idsession | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 7 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 8 | status | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 9 | reservestatus | varchar(10) | NO |  |  |  | utf8mb4 |   |
| 10 | reservetimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 11 | expiretimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 12 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(txtype
,txno
,itemname
,detailorderno
,username
,idsession
,bpname
,status
)

### `wfmoreinfoselected_pos`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txtype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | txno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | stocktype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 4 | use_cancel_count | decimal(3,0) | NO |  |  |  |  |   |
| 5 | reservetimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 6 | expiretimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(txtype
,txno
,stocktype
)

### `wfmoreinfoselected_pos_item`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txtype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | txno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | detailorderno | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 4 | use_cancel_count | decimal(3,0) | NO |  |  |  |  |   |
| 5 | reservetimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 6 | expiretimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(txtype
,txno
,detailorderno
)

### `wfpi`

rows (UAT) ~2600 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | int unsigned | NO |  | PRI | auto_increment |  |   |
| 2 | state | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 3 | processtype | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 4 | name | varchar(50) | NO |  | MUL |  | utf8mb4 |   |
| 5 | CREATEBY | decimal(10,0) | NO | 0 |  |  |  |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(ID
) · wfpi_name(name
)

### `wfpibpkey`

rows (UAT) ~281 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | piid | int unsigned | NO | 0 | MUL |  |  |   |
| 2 | value | varchar(64) | NO |  | MUL |  | utf8mb4 |   |
| 3 | createtime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 4 | CREATEBY | int unsigned | NO | 0 |  |  |  |   |
| 5 | v1 | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 6 | v2 | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 7 | v3 | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 8 | v4 | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 9 | v5 | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 10 | v6 | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 11 | v7 | decimal(21,5) | YES |  | MUL |  |  |   |
| 12 | v8 | decimal(21,5) | YES |  | MUL |  |  |   |
| 13 | v9 | decimal(21,5) | YES |  | MUL |  |  |   |
| 14 | v10 | decimal(21,5) | YES |  | MUL |  |  |   |
| 15 | v12 | date | YES |  | MUL |  |  |   |
| 16 | v11 | date | YES |  | MUL |  |  |   |

index: wfpibpkey_v10_idx(v10
) · wfpibpkey_v11_idx(v11
) · wfpibpkey_v12_idx(v12
) · wfpibpkey_v1_idx(v1
) · wfpibpkey_v2_idx(v2
) · wfpibpkey_v3_idx(v3
) · wfpibpkey_v4_idx(v4
) · wfpibpkey_v5_idx(v5
) · wfpibpkey_v6_idx(v6
) · wfpibpkey_v7_idx(v7
) · wfpibpkey_v8_idx(v8
) · wfpibpkey_v9_idx(v9
) · wfpibpkey_value_idx(value
) · wfworklist_wfpibpkey_2(piid
)

### `wfpiflowkey`

rows (UAT) ~881 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | piid | int unsigned | NO | 0 | PRI |  |  |   |
| 2 | flowid | mediumint unsigned | NO | 0 | PRI |  |  |   |
| 3 | value | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | createtime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 6 | CREATEBY | decimal(10,0) | NO | 0 |  |  |  |   |
| 7 | v1 | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 8 | v2 | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 9 | v3 | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 10 | v4 | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 11 | v5 | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 12 | v6 | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 13 | v7 | decimal(21,5) | YES |  | MUL |  |  |   |
| 14 | v8 | decimal(21,5) | YES |  | MUL |  |  |   |
| 15 | v9 | decimal(21,5) | YES |  | MUL |  |  |   |
| 16 | v10 | decimal(21,5) | YES |  | MUL |  |  |   |
| 17 | v12 | date | YES |  | MUL |  |  |   |
| 18 | v11 | date | YES |  | MUL |  |  |   |
| 19 | txtype | char(10) | NO |  | PRI |  | utf8mb4 |   |
| 20 | txno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |

index: UNIQUE PRIMARY(piid
,flowid
,txtype
,txno
) · piid(piid
,flowid
,txtype
,txno
) · wfpiflowkey_flowid_idx(flowid
) · wfpiflowkey_idx_piid(piid
) · wfpiflowkey_idx_txno(txno
) · wfpiflowkey_v10_idx(v10
) · wfpiflowkey_v11_idx(v11
) · wfpiflowkey_v12_idx(v12
) · wfpiflowkey_v1_idx(v1
) · wfpiflowkey_v2_idx(v2
) · wfpiflowkey_v3_idx(v3
) · wfpiflowkey_v4_idx(v4
) · wfpiflowkey_v5_idx(v5
) · wfpiflowkey_v6_idx(v6
) · wfpiflowkey_v7_idx(v7
) · wfpiflowkey_v8_idx(v8
) · wfpiflowkey_v9_idx(v9
)

### `wfpiwfdilink`

rows (UAT) ~968 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfpiid | int unsigned | NO | 0 | PRI |  |  |   |
| 2 | wfditxno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | wfdiname | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 4 | CREATEBY | int unsigned | NO | 0 |  |  |  |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(wfpiid
,wfditxno
,wfdiname
) · wfpiwfdilink_wfdiname_idx(wfdiname
) · wfpiwfdilink_wfditxno_idx(wfditxno
) · wfpiwfdilink_wfpiid_idx(wfpiid
)

### `wfpiwfpilink`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | towfpiid | int unsigned | NO | 0 | PRI |  |  |   |
| 2 | fromwfpiid | int unsigned | NO | 0 | PRI |  |  |   |
| 3 | fromwfditxno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 4 | fromwfdiname | varchar(20) | NO |  |  |  | utf8mb4 |   |
| 5 | fromwfdistate | varchar(25) | NO |  |  |  | utf8mb4 |   |
| 6 | fromwfflowid | mediumint unsigned | NO | 0 |  |  |  |   |
| 7 | CREATEBY | int unsigned | NO | 0 |  |  |  |   |
| 8 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(towfpiid
,fromwfpiid
,fromwfditxno
)

### `wfpossavedatalog`

rows (UAT) ~1 · MyISAM · tis620_thai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | bigint | NO |  | PRI |  |  |   |
| 2 | USERNAME | varchar(50) | NO |  |  |  | tis620 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 4 | TIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |
| 5 | POS_TIMESTAMP | varchar(50) | NO |  |  |  | tis620 |   |
| 6 | VARIABLE_GROUP | varchar(50) | NO |  |  |  | tis620 |   |
| 7 | FILESAVE_NAME | varchar(100) | NO |  |  |  | tis620 |   |
| 8 | PARAMVALUES | text | NO |  |  |  | tis620 |   |
| 9 | TXNO | varchar(50) | NO |  |  |  | tis620 |   |

index: UNIQUE PRIMARY(ID
)

### `wfpredefineconfig`

rows (UAT) ~1167 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | predefinename | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | updatemodifiedonly | varchar(1) | NO | N |  |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(predefinename
) · wfdidatadetail_1(predefinename
)

### `wfpredefinerunning`

rows (UAT) ~290 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | module | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 2 | usecase_no | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | usecase_name | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | function_no | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | function_name | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 6 | implement_method | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | function_no_backup | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | function_name_backup | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(function_name
)

### `wfprocesserrorlog`

rows (UAT) ~4205 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | txtype | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 3 | wfpiid | decimal(16,0) | NO | 0 | PRI |  |  |   |
| 4 | flowid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 5 | errortype | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 6 | createtime | timestamp | NO | CURRENT_TIMESTAMP | PRI | DEFAULT_GENERATED |  |   |
| 7 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(txno
,txtype
,wfpiid
,flowid
,errortype
,createtime
) · wfworklist_wfpibpkey_1(wfpiid
) · wfworklist_wfpiflowkey_1(wfpiid
,flowid
)

### `wfprocesstimelog`

rows (UAT) ~487 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfpiid | decimal(16,0) | NO | 0 |  |  |  |   |
| 2 | flowid | decimal(10,0) | NO | 0 |  |  |  |   |
| 3 | bpname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | description | text | NO |  |  |  | utf8mb4 |   |
| 5 | logtype | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | processstatus | varchar(64) | NO | error |  |  | utf8mb4 |   |
| 7 | starttime | decimal(16,0) | NO | 0 |  |  |  |   |
| 8 | endtime1 | decimal(16,0) | NO | 0 |  |  |  |   |
| 9 | endtime2 | decimal(16,0) | NO | 0 |  |  |  |   |
| 10 | endtime3 | decimal(16,0) | NO | 0 |  |  |  |   |
| 11 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

### `wfquerydataexp`

rows (UAT) ~1 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | CODE | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | EXPRESSION | text | YES |  |  |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(CODE
)

### `wfrecordurlcall`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | urlcall | text | NO |  |  |  | utf8mb4 |   |
| 2 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

### `wfredocleardatapostingconf`

rows (UAT) ~6 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | postinggroup | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | orderno | decimal(16,0) | NO | 0 | PRI |  |  |   |
| 3 | enable | varchar(1) | NO |  |  |  | utf8mb4 |   |
| 4 | movement_table | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | summary_table | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | doc_id_fieldname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | doc_table | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | doc_itemlist_table | text | NO |  |  |  | utf8mb4 |   |
| 9 | modifiedtimestamp | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(postinggroup
,orderno
)

### `wfredocleardatapostingconf_transaction`

rows (UAT) ~30 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | postinggroup | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | orderno | decimal(16,0) | NO | 0 | PRI |  |  |   |
| 3 | enable | varchar(1) | NO |  |  |  | utf8mb4 |   |
| 4 | movement_table | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | summary_table | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | doc_id_fieldname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | doc_table | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | doc_itemlist_table | text | NO |  |  |  | utf8mb4 |   |
| 9 | modifiedtimestamp | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(postinggroup
,orderno
)

### `wfredopostingconf`

rows (UAT) ~24 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | postinggroup | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | orderno | decimal(16,0) | NO | 0 | PRI |  |  |   |
| 3 | enable | varchar(1) | NO |  |  |  | utf8mb4 |   |
| 4 | bp_name | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | bp_flowid | int | NO | 0 |  |  |  |   |
| 6 | flow_orderno | int | NO | 0 |  |  |  |   |
| 7 | documenttype | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | predefine_action | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | skip_action | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | doc_table | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 11 | doc_txtype | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 12 | doc_status_list | text | NO |  |  |  | utf8mb4 |   |
| 13 | doc_movementtype_list | text | YES |  |  |  | utf8mb4 |   |
| 14 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(postinggroup
,orderno
)

### `wfredopostinglog`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | reftxno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | postinggroup | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | orderno | decimal(16,0) | NO | 0 | PRI |  |  |   |
| 4 | status | varchar(20) | NO |  |  |  | utf8mb4 |   |
| 5 | modifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 6 | processmonth | decimal(3,0) | NO | 0 | PRI |  |  |   |
| 7 | processyear | decimal(5,0) | NO | 0 | PRI |  |  |   |

index: UNIQUE PRIMARY(reftxno
,postinggroup
,orderno
,processmonth
,processyear
)

### `wfreferencesvcfilter`

rows (UAT) ~1132 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | BDNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | FIELDNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | EXPRESSION | text | YES |  |  |  | utf8mb4 |   |
| 4 | PARAMETERFIELDNAME | text | YES |  |  |  | utf8mb4 |   |
| 5 | EXPRESSIONTYPE | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 6 | EXPRESSIONID | decimal(10,0) | NO | 0 |  |  |  |   |
| 7 | MAXROW | decimal(10,0) | NO | 0 |  |  |  |   |
| 8 | MINCHAR | decimal(10,0) | NO | 0 |  |  |  |   |
| 9 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |
| 10 | backup_expression | text | YES |  |  |  | utf8mb4 |   |
| 11 | backup_expression_filter | text | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(BDNAME
,FIELDNAME
)

### `wfreferencesvcfilterexpression`

rows (UAT) ~130 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | NAME | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 3 | EXPRESSION | text | YES |  |  |  | utf8mb4 |   |
| 4 | DESCRIPTION | text | YES |  |  |  | utf8mb4 |   |
| 5 | PARAMETERFIELDNAME | text | YES |  |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |
| 7 | backup_expression | text | YES |  |  |  | utf8mb4 |   |
| 8 | backup_expression_filter | text | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(ID
) · UNIQUE wfinputvalidationUNIQUE(ID
)

### `wfreleasemywork`

rows (UAT) ~4 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | DISPLAYNAME | varchar(64) | YES |  | UNI |  | utf8mb4 |   |
| 3 | ORDERNO | decimal(10,0) | NO | 0 |  |  |  |   |
| 4 | DESCRIPTION | text | YES |  |  |  | utf8mb4 |   |
| 5 | myworktype | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(ID
) · UNIQUE wfreleasemyworkUNIQUE(DISPLAYNAME
)

### `wfreleasemyworkdetail`

rows (UAT) ~87 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | WFRELEASEMYWORKID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | FLOWID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | BPNAME | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | DESCRIPTION | text | YES |  |  |  | utf8mb4 |   |
| 5 | emaildescription | text | YES |  |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(WFRELEASEMYWORKID
,FLOWID
,BPNAME
) · UNIQUE wfreleasemyworkdetailUNIQUE(WFRELEASEMYWORKID
,FLOWID
,BPNAME
) · wfreleasemyworkdetail_index_ui2(WFRELEASEMYWORKID
,BPNAME
,FLOWID
)

### `wfreleasemyworkvisit`

rows (UAT) ~3 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | userid | decimal(21,0) | NO | 0 | PRI |  |  |   |
| 2 | piid | decimal(21,0) | NO | 0 | PRI |  |  |   |
| 3 | flowid | decimal(21,0) | NO | 0 | PRI |  |  |   |
| 4 | ditxno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | diname | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(userid
,piid
,flowid
,ditxno
,diname
)

### `wfreportbyposition`

rows (UAT) ~1186 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | erppositionid | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | erppositionname | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 3 | reportid | decimal(10,0) | NO |  | PRI |  |  |   |
| 4 | reportname | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(erppositionid
,reportid
)

### `wfreportfilterexpression`

rows (UAT) ~9 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | tablename | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | expression | text | NO |  |  |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(tablename
)

### `wfreportlimit`

rows (UAT) ~6 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | reportcode | varchar(30) | NO |  | PRI |  | utf8mb4 |   |
| 2 | expression | text | NO |  |  |  | utf8mb4 |   |
| 3 | parameterfieldname | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 4 | maxrowpdf | decimal(16,0) | NO |  |  |  |  |   |
| 5 | maxrowdownloadexcel | decimal(16,0) | NO |  |  |  |  |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(reportcode
)

### `wfretailreportmenu`

rows (UAT) ~32 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | int | NO |  | PRI |  |  |   |
| 2 | orderno | int | NO |  |  |  |  |   |
| 3 | filterheader | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | pathreport | text | NO |  |  |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(id
)

### `wfsaasmonitorlog`

rows (UAT) ~3471 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | TXNO | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 2 | TXTYPE | char(20) | NO |  |  |  | utf8mb4 |   |
| 3 | STATUS | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | ERRORTYPE | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

### `wfsearchinitdisplaymain`

rows (UAT) ~8 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | REQUESTNAME | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | FIELDNAME1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | FIND_FIELDNAME1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | FIND_FIELDFORMAT1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | FIND_EXPRESSION1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | FIELDNAME2 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | FIND_FIELDNAME2 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | FIND_FIELDFORMAT2 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | FIND_EXPRESSION2 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(REQUESTNAME
)

### `wfsearchinitdisplaymain_customize`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | REQUESTNAME | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | FIELDNAME1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | FIND_FIELDNAME1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | FIND_FIELDFORMAT1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | FIND_EXPRESSION1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | FIELDNAME2 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | FIND_FIELDNAME2 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | FIND_FIELDFORMAT2 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | FIND_EXPRESSION2 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | BY_USERNAME | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 11 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(REQUESTNAME
)

### `wfsynchronizedprocess`

rows (UAT) ~23 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | name | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | lockstatus | char(1) | NO |  |  |  | utf8mb4 |   |
| 3 | locktimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 4 | last_endmodifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 5 | last_endmodifiedtimestamp1 | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 6 | last_endmodifiedtimestamp2 | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 7 | last_startmodifiedtimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 8 | last_startmodifiedtimestamp1 | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 9 | last_startmodifiedtimestamp2 | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 10 | limit_row | decimal(10,0) | NO |  |  |  |  |   |
| 11 | call_type | char(15) | NO |  |  |  | utf8mb4 |   |
| 12 | process_type | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 13 | process_when | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 14 | enable | char(1) | NO |  |  |  | utf8mb4 |   |
| 15 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(name
) · name_idx(name
)

### `wftabledescription`

rows (UAT) ~1233 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | table_name | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | table_type | varchar(20) | NO |  |  |  | utf8mb4 |   |
| 3 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 5 | system_type | varchar(64) | NO |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(table_name
)

### `wftabledescription_`

rows (UAT) ~1146 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | table_name | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | table_type | varchar(20) | NO |  |  |  | utf8mb4 |   |
| 3 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(table_name
)

### `wftaskreturnvalue`

rows (UAT) ~5612 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | WFPIID | int unsigned | NO | 0 |  |  |  |   |
| 2 | FLOWID | mediumint unsigned | NO | 0 |  |  |  |   |
| 3 | TASKORDERNO | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | RETURNKEY | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | RETURNVALUE | text | YES |  |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

### `wfti`

rows (UAT) ~1898 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | int unsigned | NO |  | PRI | auto_increment |  |   |
| 2 | userid | int unsigned | NO | 0 |  |  |  |   |
| 3 | wfpiid | int | NO | 0 | MUL |  |  |   |
| 4 | flowid | mediumint unsigned | NO | 0 |  |  |  |   |
| 5 | state | varchar(25) | YES |  |  |  | utf8mb4 |   |
| 6 | starttime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 7 | endtime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 8 | CREATEBY | int unsigned | NO | 0 |  |  |  |   |
| 9 | flowdescription | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 10 | status | varchar(10) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(ID
) · wfpiwfdilink_wfti_1(wfpiid
) · wfti_wfpi_flowid_idx(wfpiid
,flowid
)

### `wftisubtask`

rows (UAT) ~17439 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wftiid | int unsigned | NO | 0 | MUL |  |  |   |
| 2 | orderno | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | facade | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 4 | action | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 5 | state | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 6 | starttime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 7 | endtime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 8 | CREATEBY | int unsigned | NO | 0 |  |  |  |   |

index: wftisubtask_wftiid_idx(wftiid
)

### `wftisubtaskdilink`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wftiid | int unsigned | NO | 0 | PRI |  |  |   |
| 2 | orderno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | wfditxno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 4 | wfdiname | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 5 | state | varchar(25) | YES |  |  |  | utf8mb4 |   |
| 6 | docobject | text | YES |  |  |  | utf8mb4 |   |
| 7 | CREATEBY | int unsigned | NO | 0 |  |  |  |   |
| 8 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(wftiid
,orderno
,wfditxno
,wfdiname
)

### `wftransactionname`

rows (UAT) ~2 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | MOVEMENTTYPECODE | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | TXTYPE | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 3 | TRANSACTION_NAME | varchar(64) | NO |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(TXTYPE
,MOVEMENTTYPECODE
)

### `wfundoworklistroles`

rows (UAT) ~2570 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfpiid | int unsigned | NO | 0 | PRI |  |  |   |
| 2 | flowid | mediumint unsigned | NO | 0 | PRI |  |  |   |
| 3 | rolename | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | permittype | varchar(20) | NO | role | PRI |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(wfpiid
,flowid
,rolename
,permittype
) · wfundoworklistroles_1(rolename
) · wfundoworklistroles_2(permittype
)

### `wfundoworkliststatemap`

rows (UAT) ~53 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bpname | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | flowid | decimal(10,0) | NO |  | PRI |  |  |   |
| 3 | bdname | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | fromstate | char(15) | NO |  | PRI |  | utf8mb4 |   |
| 5 | tostate | char(15) | NO |  | PRI |  | utf8mb4 |   |
| 6 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(bpname
,flowid
,bdname
,fromstate
,tostate
)

### `wfupdatecostlog`

rows (UAT) ~7400 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | processyear | decimal(10,0) | YES | 0 | MUL |  |  |   |
| 2 | processmonth | decimal(10,0) | YES | 0 | MUL |  |  |   |
| 3 | material | decimal(10,0) | YES | 0 | MUL |  |  |   |
| 4 | stockstatus | decimal(10,0) | YES | 0 | MUL |  |  |   |
| 5 | dr | decimal(21,5) | YES | 0.00000 |  |  |  |   |
| 6 | cr | decimal(21,5) | YES | 0.00000 |  |  |  |   |
| 7 | createby | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 8 | createtime | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 9 | modifiedtime | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: mat_idx(material
) · processmonth_idx(processmonth
) · processyear_idx(processyear
) · stockstatus_idx(stockstatus
)

### `wfupdatedatalog`

rows (UAT) ~20975 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | int unsigned | NO |  | PRI | auto_increment |  |   |
| 2 | dataid | decimal(21,0) | NO | 0 |  |  |  |   |
| 3 | datakey | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | facadename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | datavalueold | text | NO |  |  |  | utf8mb4 |   |
| 6 | datavaluenew | text | NO |  |  |  | utf8mb4 |   |
| 7 | datavaluediff | text | NO |  |  |  | utf8mb4 |   |
| 8 | username | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(id
)

### `wfuploadtransactionconf`

rows (UAT) ~87 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(10,0) | NO | 0 |  |  |  |   |
| 2 | code | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | name | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | group_by_fieldlist | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | prefix_refno | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 6 | bd_name | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 7 | bp_name | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 8 | documenttype | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 9 | process_function_list | text | YES |  |  |  | utf8mb4 |   |
| 10 | beforesave_function_list | text | YES |  |  |  | utf8mb4 |   |
| 11 | table_name | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 12 | header_fieldlist | text | NO |  |  |  | utf8mb4 |   |
| 13 | item_name | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 14 | item_fieldlist | text | NO |  |  |  | utf8mb4 |   |
| 15 | facade_name | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 16 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 17 | usagestatus | varchar(50) | NO | release |  |  | utf8mb4 |   |
| 18 | header_fieldlist_require | text | NO |  |  |  | utf8mb4 |   |
| 19 | item_fieldlist_require | text | YES |  |  |  | utf8mb4 |   |
| 20 | upload_type | varchar(50) | NO | csv |  |  | utf8mb4 |   |
| 21 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(code
) · UNIQUE datamigrationdatamigration_UIL(code
)

### `wfuploadtransactionconf_bf_block`

rows (UAT) ~81 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(10,0) | NO | 0 |  |  |  |   |
| 2 | code | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | name | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | group_by_fieldlist | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | prefix_refno | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 6 | bd_name | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 7 | bp_name | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 8 | documenttype | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 9 | process_function_list | text | YES |  |  |  | utf8mb4 |   |
| 10 | beforesave_function_list | text | YES |  |  |  | utf8mb4 |   |
| 11 | table_name | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 12 | header_fieldlist | text | NO |  |  |  | utf8mb4 |   |
| 13 | item_name | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 14 | item_fieldlist | text | NO |  |  |  | utf8mb4 |   |
| 15 | facade_name | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 16 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 17 | usagestatus | varchar(50) | NO | release |  |  | utf8mb4 |   |
| 18 | header_fieldlist_require | text | NO |  |  |  | utf8mb4 |   |
| 19 | item_fieldlist_require | text | YES |  |  |  | utf8mb4 |   |
| 20 | upload_type | varchar(50) | NO | csv |  |  | utf8mb4 |   |
| 21 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(code
) · UNIQUE datamigrationdatamigration_UIL(code
)

### `wfuploadtransactionconf_variable`

rows (UAT) ~43 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | VARIABLE_NAME | varchar(64) | NO |  | UNI |  | utf8mb4 |   |
| 3 | VARIABLE_VALUE | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(ID
) · UNIQUE btncvariable(VARIABLE_NAME
)

### `wfuploadtransactionconffieldmapitem`

rows (UAT) ~196 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfuploadtransactionconfid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | maptype | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 3 | tablename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | facadename | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | defaultvalue | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | delimiter | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | fromfieldname | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 8 | tofieldname | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 9 | detailorderno_check_field | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | orderno | decimal(10,0) | NO | 0 |  |  |  |   |
| 11 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(wfuploadtransactionconfid
,fromfieldname
,tofieldname
)

### `wfuploadtransactionconfitem`

rows (UAT) ~41 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfuploadtransactionconfid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | detailorderno | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | prefix | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 4 | item_name | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | item_fieldlist | text | NO |  |  |  | utf8mb4 |   |
| 6 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | usagestatus | varchar(50) | NO | release |  |  | utf8mb4 |   |
| 8 | item_fieldlist_require | text | NO |  |  |  | utf8mb4 |   |
| 9 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(wfuploadtransactionconfid
,detailorderno
,item_name
)

### `wfuploadtransactionconfreportitem`

rows (UAT) ~186 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfuploadtransactionconfid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | reporttype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | drilldownlevel | char(3) | YES |  |  |  | utf8mb4 |   |
| 4 | reportoption | varchar(30) | NO | standard |  |  | utf8mb4 |   |
| 5 | usagestatus | varchar(30) | NO | release |  |  | utf8mb4 |   |
| 6 | orderno | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 7 | reportcode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 8 | reportname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | reportpath | text | NO |  |  |  | utf8mb4 |   |
| 10 | reffieldname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 11 | expwhere | text | YES |  |  |  | utf8mb4 |   |
| 12 | expsort_order_1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 13 | expsort_order_2 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 14 | expsort_order_3 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 15 | expsort_order_4 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 16 | exportto | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 17 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(wfuploadtransactionconfid
,reporttype
,orderno
)

### `wfvalidateutil_error_log`

rows (UAT) ~3 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txno | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 2 | txtype | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 3 | movementtypecode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 4 | validatefunction | text | NO |  |  |  | utf8mb4 |   |
| 5 | description | text | NO |  |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

### `wfvalidateutilconf`

rows (UAT) ~3 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | txtype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | movementtypecode | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | validatefunction | text | NO |  |  |  | utf8mb4 |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(txtype
,movementtypecode
)

### `wfworklist`

rows (UAT) ~2401 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfpiid | int unsigned | NO | 0 | PRI |  |  |   |
| 2 | flowid | mediumint unsigned | NO | 0 | PRI |  |  |   |
| 3 | bpprocesstype | varchar(30) | NO |  |  |  | utf8mb4 |   |
| 4 | bpname | varchar(50) | NO |  | MUL |  | utf8mb4 |   |
| 5 | resourceid | decimal(10,0) | YES | 0 |  |  |  |   |
| 6 | resource | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 7 | description | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 8 | txtype | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 9 | txno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 10 | info | text | YES |  |  |  | utf8mb4 |   |
| 11 | url | text | YES |  |  |  | utf8mb4 |   |
| 12 | moreinfourl | text | YES |  |  |  | utf8mb4 |   |
| 13 | locktime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 14 | lockby | varchar(50) | YES | - |  |  | utf8mb4 |   |
| 15 | createtime | timestamp | NO | CURRENT_TIMESTAMP | MUL | DEFAULT_GENERATED |  |   |
| 16 | ischange | char(1) | YES |  |  |  | utf8mb4 |   |
| 17 | CREATEBY | decimal(10,0) | NO | 0 |  |  |  |   |
| 18 | batchprocesstimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 19 | batchprocess | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 20 | actiontype | varchar(30) | YES |  |  |  | utf8mb4 |   |
| 21 | score | decimal(6,0) | NO | 0 |  |  |  |   |
| 22 | scorespecial | decimal(6,0) | NO | 0 |  |  |  |   |

index: UNIQUE PRIMARY(wfpiid
,flowid
,txtype
,txno
) · ix_wfworklist_order(createtime
,description
,flowid
,wfpiid
) · wfworklist_bp_flowid_idx(bpname
,flowid
) · wfworklist_bpname_idx(bpname
) · wfworklist_description_idx(description
) · wfworklist_txno_idx(txno
) · wfworklist_txtype_txno_idx(txno
,txtype
) · wfworklist_wfpibpkey_1(wfpiid
) · wfworklist_wfpiflowkey_1(wfpiid
,flowid
)

### `wfworklistautoactionschedule`

rows (UAT) ~916 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfpiid | int unsigned | NO | 0 | PRI |  |  |   |
| 2 | flowid | mediumint unsigned | NO | 0 | PRI |  |  |   |
| 3 | txtype | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 4 | txno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 5 | createtime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 6 | createby | int unsigned | NO | 0 |  |  |  |   |
| 7 | duetimestamp | timestamp | NO | CURRENT_TIMESTAMP | MUL | DEFAULT_GENERATED |  |   |
| 8 | isdone | char(1) | YES |  | MUL |  | utf8mb4 |   |
| 9 | donetimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 10 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 11 | isactive | char(1) | YES | N | MUL |  | utf8mb4 |   |

index: UNIQUE PRIMARY(wfpiid
,flowid
,txtype
,txno
) · idx_wfaas_active_done_due(isactive
,isdone
,duetimestamp
) · wfworklistautoactionschedule_duetimestamp_idx(duetimestamp
) · wfworklistautoactionschedule_flowid_idx(flowid
) · wfworklistautoactionschedule_idx_txno(txno
) · wfworklistautoactionschedule_isactive_idx(isactive
) · wfworklistautoactionschedule_isdone_idx(isdone
) · wfworklistautoactionschedule_txtype_idx(txtype
) · wfworklistautoactionschedule_wfpiid_idx(wfpiid
)

### `wfworklisterror`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfpiid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | flowid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | bpprocesstype | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | bpname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | resourceid | decimal(10,0) | YES | 0 |  |  |  |   |
| 6 | resource | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 7 | description | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 8 | txtype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 9 | txno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 10 | info | text | YES |  |  |  | utf8mb4 |   |
| 11 | url | text | YES |  |  |  | utf8mb4 |   |
| 12 | moreinfourl | text | YES |  |  |  | utf8mb4 |   |
| 13 | locktime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 14 | lockby | varchar(64) | YES | - |  |  | utf8mb4 |   |
| 15 | createtime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 16 | ischange | char(1) | YES |  |  |  | utf8mb4 |   |
| 17 | CREATEBY | decimal(10,0) | NO | 0 |  |  |  |   |
| 18 | batchprocesstimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 19 | batchprocess | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 20 | actiontype | varchar(64) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(wfpiid
,flowid
,txtype
,txno
) · wfworklist_wfpibpkey_1(wfpiid
) · wfworklist_wfpiflowkey_1(wfpiid
,flowid
)

### `wfworklisthistory`

rows (UAT) ~407 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfpiid | int unsigned | NO | 0 | MUL |  |  |   |
| 2 | flowid | mediumint unsigned | NO | 0 | MUL |  |  |   |
| 3 | bpprocesstype | varchar(20) | NO |  |  |  | utf8mb4 |   |
| 4 | bpname | varchar(50) | NO |  | MUL |  | utf8mb4 |   |
| 5 | resourceid | int | YES | 0 |  |  |  |   |
| 6 | resource | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 7 | description | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 8 | txtype | varchar(20) | NO |  | MUL |  | utf8mb4 |   |
| 9 | txno | varchar(50) | NO |  | MUL |  | utf8mb4 |   |
| 10 | info | text | YES |  |  |  | utf8mb4 |   |
| 11 | url | text | YES |  |  |  | utf8mb4 |   |
| 12 | moreinfourl | text | YES |  |  |  | utf8mb4 |   |
| 13 | locktime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 14 | lockby | varchar(64) | YES | - |  |  | utf8mb4 |   |
| 15 | createtime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 16 | ischange | char(1) | YES |  |  |  | utf8mb4 |   |
| 17 | CREATEBY | decimal(10,0) | NO | 0 |  |  |  |   |
| 18 | batchprocess | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 19 | batchprocesstimestamp | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 20 | actiontype | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 21 | userid | decimal(16,0) | YES |  | MUL |  |  |   |
| 22 | wfdistatus | varchar(64) | YES |  |  |  | utf8mb4 |   |

index: wfworklisthistory_actiontype_idx(actiontype
) · wfworklisthistory_bpname_idx(bpname
) · wfworklisthistory_flowid_idx(flowid
) · wfworklisthistory_index_txtype_txno(txtype
,txno
) · wfworklisthistory_index_ui2(userid
,bpname
,wfpiid
,flowid
,txtype
) · wfworklisthistory_txno_idx(txno
) · wfworklisthistory_txtype_idx(txtype
) · wfworklisthistory_userid_idx(userid
) · wfworklisthistory_wfpibpkey_1(wfpiid
) · wfworklisthistory_wfpiflowkey_1(wfpiid
,flowid
) · wfworklisthistory_wfpiid_idx(wfpiid
)

### `wfworklistjobgroup`

rows (UAT) ~7 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | jobname | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(id
)

### `wfworklistjobgroup_10t`

rows (UAT) ~10 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | jobname | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(id
)

### `wfworklistjobgroup_6t`

rows (UAT) ~6 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | jobname | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(id
)

### `wfworklistjobgroup_7t`

rows (UAT) ~7 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | jobname | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(id
)

### `wfworklistjobgroup_last`

rows (UAT) ~6 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(10,0) | NO |  | PRI |  |  |   |
| 2 | jobname | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(id
)

### `wfworklistjobgroupitem`

rows (UAT) ~47 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfworklistjobgroupid | decimal(10,0) | NO |  | MUL |  |  |   |
| 2 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(bpname
) · wfworklistjobgroupid_idex(wfworklistjobgroupid
)

### `wfworklistjobgroupitem_10t`

rows (UAT) ~47 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfworklistjobgroupid | decimal(10,0) | NO |  |  |  |  |   |
| 2 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(bpname
)

### `wfworklistjobgroupitem_6t`

rows (UAT) ~47 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfworklistjobgroupid | decimal(10,0) | NO |  |  |  |  |   |
| 2 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(bpname
)

### `wfworklistjobgroupitem_7t`

rows (UAT) ~47 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfworklistjobgroupid | decimal(10,0) | NO |  |  |  |  |   |
| 2 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(bpname
)

### `wfworklistjobgroupitem_last`

rows (UAT) ~47 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfworklistjobgroupid | decimal(10,0) | NO |  |  |  |  |   |
| 2 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(bpname
)

### `wfworklistroles`

rows (UAT) ~4425 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | wfpiid | int unsigned | NO | 0 | PRI |  |  |   |
| 2 | flowid | int unsigned | NO | 0 | PRI |  |  |   |
| 3 | rolename | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | permittype | varchar(20) | NO | role | PRI |  | utf8mb4 |   |
| 5 | CREATEBY | int unsigned | NO | 0 |  |  |  |   |
| 6 | txtype | varchar(20) | NO |  | PRI |  | utf8mb4 |   |
| 7 | txno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 8 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(wfpiid
,flowid
,rolename
,permittype
,txtype
,txno
) · wfworklist_wfworklistroles_1(wfpiid
,flowid
,rolename
,permittype
) · wfworklist_wfworklistroles_2(wfpiid
,flowid
) · wfworklistroles_flowid_idx(flowid
) · wfworklistroles_permittype_idx(permittype
) · wfworklistroles_rolename_idx(rolename
) · wfworklistroles_txno_idx(txno
) · wfworklistroles_txtype_txno_idx(txtype
,txno
) · wfworklistroles_wfpiid_idx(wfpiid
)

### `wfxmlbpflowidsources`

rows (UAT) ~5234 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | flowid | mediumint unsigned | NO | 0 | PRI |  |  |   |
| 3 | description | text | YES |  |  |  | utf8mb4 |   |
| 4 | bdname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 5 | bdstate | varchar(25) | NO |  | PRI |  | utf8mb4 |   |
| 6 | parentflowid | mediumint | NO | 0 |  |  |  |   |
| 7 | mincount | decimal(10,0) | NO | 0 |  |  |  |   |
| 8 | maxcount | decimal(10,0) | NO | 0 |  |  |  |   |
| 9 | canundo | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | batchprocess | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 11 | actiontype | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 12 | sourcescategory | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 13 | autoactionvalue | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 14 | autoactiontype | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 15 | autoaction_dynamic_value | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 16 | bdtype | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 17 | sourcebpname | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 18 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(bpname
,flowid
,bdname
,bdstate
) · wfxmlbpflowidsources_bpname_flowid(bpname
,flowid
)

### `wfxmlsecurity`

rows (UAT) ~10853 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bpname | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | securitytype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | rolename | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | flowid | mediumint unsigned | NO | 0 | PRI |  |  |   |
| 5 | fieldname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | permittype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(bpname
,flowid
,rolename
,permittype
,securitytype
) · wfxmlsecurity_ROLENAME_idx(rolename
) · wfxmlsecurity_bpname_flowid_idx(bpname
,flowid
)

### `wfxmlsecurityundo`

rows (UAT) ~4882 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bpname | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | securitytype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 3 | rolename | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 4 | flowid | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 5 | fieldname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | permittype | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(bpname
,securitytype
,rolename
,flowid
,permittype
) · wfxmlsecurity_ROLENAME_idx(rolename
) · wfxmlsecurity_bpname_flowid_idx(bpname
,flowid
)

