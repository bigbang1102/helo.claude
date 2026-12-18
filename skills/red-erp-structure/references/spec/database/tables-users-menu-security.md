# ผู้ใช้ / role / เมนู / ค่าระบบ

15 ตาราง — โครงสร้างจริงจาก information_schema ของ red2 (UAT) 2026-12-18

### `redsystemterminal`

rows (UAT) ~11 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | name | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 3 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | status | varchar(10) | NO |  |  |  | utf8mb4 |   |
| 5 | createtime | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 6 | expiredate | date | YES |  |  |  |  |   |
| 7 | terminalgroupid | decimal(10,0) | NO | 0 |  |  |  |   |
| 8 | terminaltype | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 9 | verificationvalue1 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | verificationvalue2 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 11 | verificationvalue3 | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 12 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(id
)

### `redsystemterminalgroup`

rows (UAT) ~4 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | name | varchar(45) | NO |  |  |  | utf8mb4 |   |
| 3 | status | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(id
)

### `redsystemtxnopattern`

rows (UAT) ~28 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bdname | varchar(191) | NO |  | PRI |  | tis620 |   |
| 2 | txnopattern | varchar(191) | NO |  |  |  | tis620 |   |
| 3 | txnofieldname | varchar(191) | NO |  |  |  | tis620 |   |
| 4 | usemapvaluefieldname | varchar(191) | NO |  |  |  | tis620 |   |
| 5 | description | text | NO |  |  |  | tis620 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(bdname
)

### `redsystemtxnopattern_error`

rows (UAT) ~28 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | bdname | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | txnopattern | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | txnofieldname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | usemapvaluefieldname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | description | text | NO |  |  |  | utf8mb4 |   |
| 6 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(bdname
)

### `redsystemtxnopatternmapvalue`

rows (UAT) ~1102 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | keyname | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | keytype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | keyvalue | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | description | text | NO |  |  |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(keyname
,keytype
)

### `user_roles`

rows (UAT) ~7 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | user_name | varchar(18) | NO |  | PRI |  | utf8mb4 |   |
| 2 | role_name | varchar(18) | NO |  | PRI |  | utf8mb4 |   |
| 3 | CREATEBY | decimal(10,0) | NO | 0 |  |  |  |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(user_name
,role_name
)

### `usermenu`

rows (UAT) ~15565 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | bigint | NO | 0 | PRI |  |  |   |
| 2 | groupid | bigint | YES |  | MUL |  |  |   |
| 3 | orderno | bigint | YES |  | MUL |  |  |   |
| 4 | displayname | varchar(100) | NO |  | MUL |  | utf8mb4 |   |
| 5 | menutype | varchar(50) | NO |  | MUL |  | utf8mb4 |   |
| 6 | pathurl | text | NO |  |  |  | utf8mb4 |   |
| 7 | vsctaskname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | groupname | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 9 | roleid | bigint | YES |  | MUL |  |  |   |
| 10 | CREATEBY | bigint | YES |  |  |  |  |   |
| 11 | displayname2 | varchar(100) | NO |  |  |  | utf8mb4 |   |
| 12 | iconfile | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 13 | wfkeysearch | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 14 | wffromsearch | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 15 | isopennewpage | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 16 | bd | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 17 | bp | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 18 | ir | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 19 | displayimg | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 20 | displaytype | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 21 | x_position | bigint | YES |  |  |  |  |   |
| 22 | y_position | bigint | YES |  |  |  |  |   |
| 23 | map_width | bigint | YES |  |  |  |  |   |
| 24 | map_height | bigint | YES |  |  |  |  |   |
| 25 | initpibpname | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 26 | wfworklisttemplate | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 27 | worktype | varchar(64) | NO |  | MUL |  | utf8mb4 |   |
| 28 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |
| 29 | namespace | varchar(64) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(id
) · displayname(displayname
,roleid
,groupid
,menutype
) · usermenu_displayname_idx(displayname
) · usermenu_groupid_idx(groupid
) · usermenu_menutype_idx(menutype
) · usermenu_orderno_idx(orderno
) · usermenu_roleid_idx(roleid
) · usermenu_worktype_idx(worktype
)

### `usermenu_report_item`

rows (UAT) ~410 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | usermenuid | bigint | NO |  | PRI |  |  |   |
| 2 | orderno | bigint | NO |  | PRI |  |  |   |
| 3 | displayname | varchar(100) | NO |  | MUL |  | utf8mb4 |   |
| 4 | report_code | varchar(100) | NO |  |  |  | utf8mb4 |   |
| 5 | report_name | varchar(250) | NO |  |  |  | utf8mb4 |   |
| 6 | roleid | bigint | YES |  | MUL |  |  |   |
| 7 | displayname2 | varchar(100) | NO |  |  |  | utf8mb4 |   |
| 8 | icon | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | chkpageerror | varchar(250) | NO |  |  |  | utf8mb4 |   |
| 10 | jrqueryclassname | varchar(250) | NO |  |  |  | utf8mb4 |   |
| 11 | xmlfilename | varchar(250) | NO |  |  |  | utf8mb4 |   |
| 12 | reportfilename | varchar(250) | NO |  |  |  | utf8mb4 |   |
| 13 | reportjaspermainpath | varchar(250) | NO |  |  |  | utf8mb4 |   |
| 14 | datasourcetype | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 15 | exportto | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 16 | lang | varchar(5) | NO |  |  |  | utf8mb4 |   |
| 17 | CREATEBY | bigint | YES |  |  |  |  |   |
| 18 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |
| 19 | sort_valuelist1 | varchar(1000) | YES |  |  |  | utf8mb4 |   |
| 20 | sort_valuelist2 | varchar(1000) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(usermenuid
,orderno
) · displayname(displayname
,roleid
,usermenuid
) · usermenu_displayname_idx(displayname
) · usermenu_groupid_idx(usermenuid
) · usermenu_orderno_idx(orderno
) · usermenu_roleid_idx(roleid
)

### `usermenugen`

rows (UAT) ~784 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | displayname | varchar(64) | YES |  | MUL |  | utf8mb4 |   |
| 3 | pathurl | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 4 | vsctaskname | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 5 | groupname | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 6 | CREATEBY | decimal(10,0) | NO | 0 |  |  |  |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  |  |  |   |

index: UNIQUE PRIMARY(id
) · UNIQUE displayname(displayname
,groupname
)

### `userrole`

rows (UAT) ~2246 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | ID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | ROLENAME | varchar(64) | NO |  | MUL |  | utf8mb4 |   |
| 3 | DESCRIPTION | text | YES |  |  |  | utf8mb4 |   |
| 4 | status | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 5 | activityid | decimal(10,0) | YES |  |  |  |  |   |
| 6 | lockstatus | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 7 | CREATEBY | decimal(10,0) | NO | 0 |  |  |  |   |
| 8 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(ID
) · userrole_1(ROLENAME
)

### `users`

rows (UAT) ~14 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | user_name | varchar(50) | NO |  | UNI |  | utf8mb4 |   |
| 3 | user_pass | varchar(200) | NO |  |  |  | utf8mb4 |   |
| 4 | status | varchar(20) | NO |  |  |  | utf8mb4 |   |
| 5 | idcardno | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | name | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 7 | address | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 8 | email | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 9 | mobile | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 10 | internalphone | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 11 | description | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 12 | ACTIVITYID | decimal(10,0) | NO | 0 |  |  |  |   |
| 13 | LOCKSTATUS | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 14 | CREATEBY | decimal(10,0) | NO | 0 |  |  |  |   |
| 15 | user_pin | varchar(6) | NO |  |  |  | utf8mb4 |   |
| 16 | defaultlang | varchar(10) | NO | TH |  |  | utf8mb4 |   |
| 17 | user_status | varchar(50) | YES | disable |  |  | utf8mb4 |   |
| 18 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 19 | defaultreleasepage | varchar(64) | NO | wf-list-approve-taskgui3-mail.jsp |  |  | utf8mb4 |   |
| 20 | APP_EDITION | varchar(10) | NO | PLUS |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(id
) · UNIQUE users_UIL(user_name
)

### `usersaccesskeydetail`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | USERS_ID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | TOKENTYPE | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 3 | TOKENKEY | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 4 | DETAILNO | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(USERS_ID
,DETAILNO
)

### `usersdetail`

rows (UAT) ~311 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | USERS_ID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | POSITION_ID | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | DETAILNO | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 4 | CREATEBY | decimal(10,0) | NO | 0 |  |  |  |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(USERS_ID
,POSITION_ID
,DETAILNO
) · usersdetail_position_id_idx(POSITION_ID
) · usersdetail_users_id_idx(USERS_ID
) · usersdetail_users_position_id_idx(USERS_ID
,POSITION_ID
)

### `usersdetail_superuser`

rows (UAT) ~1 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | users_id | decimal(16,0) | NO |  | PRI |  |  |   |
| 2 | user_name | varchar(50) | NO |  | MUL |  | utf8mb4 |   |
| 3 | remark | varchar(64) | NO |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(users_id
) · user_name_idx(user_name
)

### `usersterminaldetail`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | users_id | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 2 | type | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | terminal_terminalgroup_id | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 4 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(users_id
,type
,terminal_terminalgroup_id
)

