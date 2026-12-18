# API / log / scheduler / auto-create

36 ตาราง — โครงสร้างจริงจาก information_schema ของ red2 (UAT) 2026-12-18

### `api_cancel_stx`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | stx_txno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | confirm_status | char(1) | NO | N |  |  | utf8mb4 |   |
| 3 | comfirm_times | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(stx_txno
)

### `api_confirm_pv`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | pv_txno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | confirm_status | char(1) | NO | N |  |  | utf8mb4 |   |
| 3 | comfirm_times | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(pv_txno
)

### `api_confirm_rv`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | rv_txno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | confirm_status | char(1) | NO | N |  |  | utf8mb4 |   |
| 3 | comfirm_times | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(rv_txno
)

### `api_std_tx_ap1`

rows (UAT) ~203 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | h_refdocno | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 2 | h_txdate | date | YES |  |  |  |  |   |
| 3 | h_refdocdate | date | YES |  |  |  |  |   |
| 4 | h_branchcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 5 | h_departmentcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 6 | h_movementtypecode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 7 | h_document_categorycode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 8 | h_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 9 | h_payee_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 10 | h_businesspartner_taxid | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 11 | h_businesspartner_vatbranch | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 12 | h_vat_businesspartnercode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 13 | h_init_type | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 14 | h_remain_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 15 | mat_detailorderno | int | NO |  | PRI |  |  |   |
| 16 | mat_materialcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 17 | mat_quantity | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 18 | mat_price_per_unit | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 19 | mat_discount_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 20 | mat_vat_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 21 | mat_order_unitcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 22 | mat_pay_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 23 | import_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 24 | sent_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 25 | RECEIVED_TIMESTAMP | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 26 | IMPORT_TIMESTAMP | timestamp | YES |  |  |  |  |   |

index: UNIQUE PRIMARY(h_refdocno
,mat_detailorderno
)

### `api_std_tx_ap2`

rows (UAT) ~100 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | h_refdocno | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 2 | h_txdate | date | YES |  |  |  |  |   |
| 3 | h_refdocdate | date | YES |  |  |  |  |   |
| 4 | h_branchcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 5 | h_departmentcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 6 | h_movementtypecode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 7 | h_document_categorycode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 8 | h_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 9 | h_payee_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 10 | h_businesspartner_taxid | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 11 | h_businesspartner_vatbranch | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 12 | h_vat_businesspartnercode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 13 | h_init_type | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 14 | h_remain_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 15 | mat_detailorderno | int | NO |  | PRI |  |  |   |
| 16 | mat_materialcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 17 | mat_quantity | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 18 | mat_price_per_unit | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 19 | mat_discount_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 20 | mat_vat_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 21 | mat_order_unitcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 22 | mat_pay_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 23 | import_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 24 | sent_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 25 | RECEIVED_TIMESTAMP | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 26 | IMPORT_TIMESTAMP | timestamp | YES |  |  |  |  |   |

index: UNIQUE PRIMARY(h_refdocno
,mat_detailorderno
)

### `api_std_tx_ap3`

rows (UAT) ~100 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | h_refdocno | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 2 | h_txdate | date | YES |  |  |  |  |   |
| 3 | h_refdocdate | date | YES |  |  |  |  |   |
| 4 | h_branchcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 5 | h_departmentcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 6 | h_movementtypecode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 7 | h_document_categorycode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 8 | h_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 9 | h_payee_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 10 | h_businesspartner_taxid | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 11 | h_businesspartner_vatbranch | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 12 | h_vat_businesspartnercode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 13 | h_init_type | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 14 | h_remain_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 15 | mat_detailorderno | int | NO |  | PRI |  |  |   |
| 16 | mat_materialcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 17 | mat_quantity | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 18 | mat_price_per_unit | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 19 | mat_discount_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 20 | mat_vat_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 21 | mat_order_unitcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 22 | mat_pay_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 23 | import_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 24 | sent_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 25 | RECEIVED_TIMESTAMP | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 26 | IMPORT_TIMESTAMP | timestamp | YES |  |  |  |  |   |

index: UNIQUE PRIMARY(h_refdocno
,mat_detailorderno
)

### `api_std_tx_ap4`

rows (UAT) ~100 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | h_refdocno | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 2 | h_txdate | date | YES |  |  |  |  |   |
| 3 | h_refdocdate | date | YES |  |  |  |  |   |
| 4 | h_branchcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 5 | h_departmentcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 6 | h_movementtypecode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 7 | h_document_categorycode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 8 | h_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 9 | h_payee_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 10 | h_businesspartner_taxid | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 11 | h_businesspartner_vatbranch | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 12 | h_vat_businesspartnercode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 13 | h_init_type | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 14 | h_remain_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 15 | mat_detailorderno | int | NO |  | PRI |  |  |   |
| 16 | mat_materialcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 17 | mat_quantity | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 18 | mat_price_per_unit | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 19 | mat_discount_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 20 | mat_vat_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 21 | mat_order_unitcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 22 | mat_pay_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 23 | import_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 24 | sent_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 25 | RECEIVED_TIMESTAMP | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 26 | IMPORT_TIMESTAMP | timestamp | YES |  |  |  |  |   |

index: UNIQUE PRIMARY(h_refdocno
,mat_detailorderno
)

### `api_std_tx_ap5`

rows (UAT) ~100 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | h_refdocno | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 2 | h_txdate | date | YES |  |  |  |  |   |
| 3 | h_refdocdate | date | YES |  |  |  |  |   |
| 4 | h_branchcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 5 | h_departmentcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 6 | h_movementtypecode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 7 | h_document_categorycode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 8 | h_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 9 | h_payee_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 10 | h_businesspartner_taxid | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 11 | h_businesspartner_vatbranch | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 12 | h_vat_businesspartnercode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 13 | h_init_type | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 14 | h_remain_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 15 | mat_detailorderno | int | NO |  | PRI |  |  |   |
| 16 | mat_materialcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 17 | mat_quantity | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 18 | mat_price_per_unit | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 19 | mat_discount_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 20 | mat_vat_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 21 | mat_order_unitcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 22 | mat_pay_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 23 | import_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 24 | sent_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 25 | RECEIVED_TIMESTAMP | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 26 | IMPORT_TIMESTAMP | timestamp | YES |  |  |  |  |   |

index: UNIQUE PRIMARY(h_refdocno
,mat_detailorderno
)

### `api_std_tx_ap6`

rows (UAT) ~100 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | h_refdocno | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 2 | h_txdate | date | YES |  |  |  |  |   |
| 3 | h_refdocdate | date | YES |  |  |  |  |   |
| 4 | h_branchcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 5 | h_departmentcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 6 | h_movementtypecode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 7 | h_document_categorycode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 8 | h_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 9 | h_payee_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 10 | h_businesspartner_taxid | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 11 | h_businesspartner_vatbranch | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 12 | h_vat_businesspartnercode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 13 | h_init_type | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 14 | h_remain_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 15 | mat_detailorderno | int | NO |  | PRI |  |  |   |
| 16 | mat_materialcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 17 | mat_quantity | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 18 | mat_price_per_unit | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 19 | mat_discount_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 20 | mat_vat_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 21 | mat_order_unitcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 22 | mat_pay_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 23 | import_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 24 | sent_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 25 | RECEIVED_TIMESTAMP | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 26 | IMPORT_TIMESTAMP | timestamp | YES |  |  |  |  |   |

index: UNIQUE PRIMARY(h_refdocno
,mat_detailorderno
)

### `api_std_tx_ap7`

rows (UAT) ~100 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | h_refdocno | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 2 | h_txdate | date | YES |  |  |  |  |   |
| 3 | h_refdocdate | date | YES |  |  |  |  |   |
| 4 | h_branchcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 5 | h_departmentcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 6 | h_movementtypecode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 7 | h_document_categorycode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 8 | h_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 9 | h_payee_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 10 | h_businesspartner_taxid | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 11 | h_businesspartner_vatbranch | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 12 | h_vat_businesspartnercode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 13 | h_init_type | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 14 | h_remain_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 15 | mat_detailorderno | int | NO |  | PRI |  |  |   |
| 16 | mat_materialcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 17 | mat_quantity | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 18 | mat_price_per_unit | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 19 | mat_discount_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 20 | mat_vat_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 21 | mat_order_unitcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 22 | mat_pay_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 23 | import_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 24 | sent_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 25 | RECEIVED_TIMESTAMP | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 26 | IMPORT_TIMESTAMP | timestamp | YES |  |  |  |  |   |

index: UNIQUE PRIMARY(h_refdocno
,mat_detailorderno
)

### `api_std_tx_ar1`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | h_refdocno | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 2 | h_txdate | date | YES |  |  |  |  |   |
| 3 | h_refdocdate | date | YES |  |  |  |  |   |
| 4 | h_branchcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 5 | h_departmentcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 6 | h_movementtypecode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 7 | h_document_categorycode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 8 | h_businesspartnercode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 9 | h_businesspartner_taxid | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 10 | h_businesspartner_vatbranch | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 11 | h_vat_businesspartnercode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 12 | mat_detailorderno | int | NO |  | PRI |  |  |   |
| 13 | mat_materialcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 14 | mat_quantity | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 15 | mat_price_per_unit | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 16 | mat_discount_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 17 | mat_vat_value | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 18 | mat_order_unitcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 19 | mat_pay_amount | decimal(18,4) | YES | 0.0000 |  |  |  |   |
| 20 | import_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 21 | sent_status | varchar(1) | YES | N |  |  | utf8mb4 |   |
| 22 | RECEIVED_TIMESTAMP | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 23 | IMPORT_TIMESTAMP | timestamp | YES |  |  |  |  |   |
| 24 | h_storagelocationcode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 25 | h_payee_businesspartnercode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 26 | h_outletcode | varchar(255) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(h_refdocno
,mat_detailorderno
)

### `api_std_tx_gi`

rows (UAT) ~300 · InnoDB · tis620_thai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | h_refdocno | varchar(50) | NO |  | PRI |  | tis620 |   |
| 2 | h_txdate | date | YES |  |  |  |  |   |
| 3 | h_refdocdate | date | YES |  |  |  |  |   |
| 4 | h_movementtypecode | varchar(100) | NO |  |  |  | tis620 |   |
| 5 | h_businesspartnercode | varchar(50) | NO |  |  |  | tis620 |   |
| 6 | h_document_categorycode | varchar(255) | YES |  |  |  | tis620 |   |
| 7 | h_remark | varchar(250) | YES |  |  |  | tis620 |   |
| 8 | mat_detailorderno | bigint | NO |  | PRI |  |  |   |
| 9 | mat_materialcode | varchar(100) | YES |  |  |  | tis620 |   |
| 10 | mat_quantity | decimal(21,5) | YES | 0.00000 |  |  |  |   |
| 11 | mat_price_per_unit | decimal(21,5) | YES | 0.00000 |  |  |  |   |
| 12 | mat_discount_value | varchar(20) | NO |  |  |  | tis620 |   |
| 13 | mat_vat_value | varchar(20) | YES |  |  |  | tis620 |   |
| 14 | import_status | varchar(1) | YES |  |  |  | tis620 |   |
| 15 | sent_status | varchar(1) | YES |  |  |  | tis620 |   |
| 16 | RECEIVED_TIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 17 | IMPORT_TIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP | PRI | DEFAULT_GENERATED |  |   |
| 18 | h_vat_type | bigint | YES |  |  |  |  |   |
| 19 | h_storagelocationcode | varchar(100) | NO |  |  |  | tis620 |   |
| 20 | h_branchcode | varchar(100) | NO |  |  |  | tis620 |   |
| 21 | h_departmentcode | varchar(100) | NO |  |  |  | tis620 |   |
| 22 | h_currencycode | varchar(100) | NO |  |  |  | tis620 |   |
| 23 | h_exchange_rate | decimal(21,5) | NO | 0.00000 |  |  |  |   |
| 24 | mat_order_unitcode | varchar(255) | YES |  |  |  | tis620 |   |
| 25 | h_vat_businesspartnercode | varchar(255) | YES |  |  |  | tis620 |   |
| 26 | mat_stocktypecode | varchar(255) | YES |  |  |  | tis620 |   |
| 27 | mat_stockstatuscode | varchar(255) | YES |  |  |  | tis620 |   |
| 28 | mat_storagelocationcode | varchar(255) | YES |  |  |  | tis620 |   |
| 29 | h_vat_businesspartner_name | varchar(255) | YES |  |  |  | tis620 |   |

index: UNIQUE PRIMARY(h_refdocno
,mat_detailorderno
,IMPORT_TIMESTAMP
)

### `api_std_tx_gr`

rows (UAT) ~300 · InnoDB · tis620_thai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | h_refdocno | varchar(50) | NO |  | PRI |  | tis620 |   |
| 2 | h_txdate | date | YES |  |  |  |  |   |
| 3 | h_refdocdate | date | YES |  |  |  |  |   |
| 4 | h_movementtypecode | varchar(100) | NO |  |  |  | tis620 |   |
| 5 | h_businesspartnercode | varchar(50) | NO |  |  |  | tis620 |   |
| 6 | h_remark | varchar(250) | YES |  |  |  | tis620 |   |
| 7 | mat_detailorderno | bigint | NO |  | PRI |  |  |   |
| 8 | mat_materialcode | varchar(100) | YES |  |  |  | tis620 |   |
| 9 | mat_quantity | decimal(21,5) | YES | 0.00000 |  |  |  |   |
| 10 | mat_price_per_unit | decimal(21,5) | YES | 0.00000 |  |  |  |   |
| 11 | mat_discount_value | varchar(20) | NO |  |  |  | tis620 |   |
| 12 | mat_vat_value | varchar(20) | YES |  |  |  | tis620 |   |
| 13 | import_status | varchar(1) | YES |  |  |  | tis620 |   |
| 14 | sent_status | varchar(1) | YES |  |  |  | tis620 |   |
| 15 | RECEIVED_TIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 16 | IMPORT_TIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 17 | h_vat_type | bigint | YES |  |  |  |  |   |
| 18 | h_storagelocationcode | varchar(100) | NO |  |  |  | tis620 |   |
| 19 | h_branchcode | varchar(100) | NO |  |  |  | tis620 |   |
| 20 | h_departmentcode | varchar(100) | NO |  |  |  | tis620 |   |
| 21 | h_currencycode | varchar(100) | NO |  |  |  | tis620 |   |
| 22 | h_exchange_rate | decimal(21,5) | NO | 0.00000 |  |  |  |   |
| 23 | h_document_categorycode | varchar(255) | YES |  |  |  | tis620 |   |
| 24 | mat_order_unitcode | varchar(255) | YES |  |  |  | tis620 |   |
| 25 | mat_storagelocationcode | varchar(255) | YES |  |  |  | tis620 |   |
| 26 | mat_stocktypecode | varchar(255) | YES |  |  |  | tis620 |   |
| 27 | mat_stockstatuscode | varchar(255) | YES |  |  |  | tis620 |   |
| 28 | h_vat_businesspartnercode | varchar(255) | YES |  |  |  | tis620 |   |

index: UNIQUE PRIMARY(h_refdocno
,mat_detailorderno
)

### `api_std_tx_ib`

rows (UAT) ~101 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | h_refdocno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | h_txdate | date | YES |  |  |  |  |   |
| 3 | h_refdocdate | date | YES |  |  |  |  |   |
| 4 | h_movementtypecode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | h_businesspartnercode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 6 | h_remark | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 7 | mat_detailorderno | bigint | NO |  | PRI |  |  |   |
| 8 | mat_materialcode | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 9 | mat_quantity | decimal(21,5) | YES | 0.00000 |  |  |  |   |
| 10 | mat_price_per_unit | decimal(21,5) | YES | 0.00000 |  |  |  |   |
| 11 | mat_discount_value | varchar(20) | NO |  |  |  | utf8mb4 |   |
| 12 | mat_vat_value | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 13 | import_status | varchar(1) | YES |  |  |  | utf8mb4 |   |
| 14 | sent_status | varchar(1) | YES |  |  |  | utf8mb4 |   |
| 15 | RECEIVED_TIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 16 | IMPORT_TIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 17 | h_credit_term | bigint | YES |  |  |  |  |   |
| 18 | h_vat_type | bigint | NO |  | PRI |  |  |   |
| 19 | h_storagelocationcode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 20 | h_branchcode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 21 | h_departmentcode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 22 | h_deliveryplacecode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 23 | h_document_categorycode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 24 | mat_order_unitcode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 25 | h_businesspartner_taxid | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 26 | h_businesspartner_vatbranch | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 27 | h_businesspartner_address | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 28 | mat_stockstatusCode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 29 | mat_itemcategoryCode | varchar(255) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(h_refdocno
,mat_detailorderno
,h_vat_type
)

### `api_std_tx_ob`

rows (UAT) ~102 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | h_refdocno | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 2 | h_txdate | date | YES |  |  |  |  |   |
| 3 | h_refdocdate | date | YES |  |  |  |  |   |
| 4 | h_movementtypecode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 5 | h_businesspartnercode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 6 | h_remark | varchar(500) | YES |  |  |  | utf8mb4 |   |
| 7 | h_credit_term | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 8 | h_vat_type | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 9 | h_storagelocationcode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 10 | h_branchcode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 11 | h_departmentcode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 12 | h_deliveryplacecode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 13 | h_document_categorycode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 14 | mat_detailorderno | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 15 | mat_materialcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 16 | mat_quantity | decimal(18,4) | YES |  |  |  |  |   |
| 17 | mat_price_per_unit | decimal(18,4) | YES |  |  |  |  |   |
| 18 | mat_discount_value | decimal(18,4) | YES |  |  |  |  |   |
| 19 | mat_vat_value | decimal(18,4) | YES |  |  |  |  |   |
| 20 | mat_order_unitcode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 21 | import_status | varchar(20) | NO |  |  |  | utf8mb4 |   |
| 22 | sent_status | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 23 | RECEIVED_TIMESTAMP | timestamp | YES |  |  |  |  |   |
| 24 | IMPORT_TIMESTAMP | timestamp | YES |  |  |  |  |   |
| 25 | h_salepersoncode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 26 | h_businesspartner_vatbranch | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 27 | h_businesspartner_address | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 28 | h_businesspartner_city | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 29 | mat_stockstatuscode | varchar(255) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(h_refdocno
,mat_detailorderno
)

### `api_std_tx_po`

rows (UAT) ~101 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | h_refdocno | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 2 | h_txdate | date | YES |  |  |  |  |   |
| 3 | h_refdocdate | date | YES |  |  |  |  |   |
| 4 | h_movementtypecode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 5 | h_businesspartnercode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 6 | h_remark | varchar(500) | YES |  |  |  | utf8mb4 |   |
| 7 | h_credit_term | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 8 | h_vat_type | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 9 | h_storagelocationcode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 10 | h_branchcode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 11 | h_departmentcode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 12 | h_deliveryplacecode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 13 | h_document_categorycode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 14 | h_businesspartner_taxid | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 15 | h_businesspartner_vatbranch | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 16 | h_businesspartner_address | varchar(500) | YES |  |  |  | utf8mb4 |   |
| 17 | mat_detailorderno | varchar(100) | NO |  | PRI |  | utf8mb4 |   |
| 18 | mat_materialcode | varchar(100) | YES |  |  |  | utf8mb4 |   |
| 19 | mat_quantity | decimal(18,4) | YES |  |  |  |  |   |
| 20 | mat_price_per_unit | decimal(18,4) | YES |  |  |  |  |   |
| 21 | mat_discount_value | decimal(18,4) | YES |  |  |  |  |   |
| 22 | mat_vat_value | decimal(18,4) | YES |  |  |  |  |   |
| 23 | mat_order_unitcode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 24 | import_status | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 25 | sent_status | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 26 | RECEIVED_TIMESTAMP | timestamp | YES |  |  |  |  |   |
| 27 | IMPORT_TIMESTAMP | timestamp | YES |  |  |  |  |   |
| 28 | pay_detailorderno | int | NO |  | PRI |  |  |   |
| 29 | pay_materialcode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 30 | pay_duedate | date | YES |  |  |  |  |   |
| 31 | pay_netamount_before_vat | decimal(50,0) | YES |  |  |  |  |   |
| 32 | pay_vat_rate | decimal(50,0) | YES |  |  |  |  |   |
| 33 | pay_vat_amount | decimal(50,0) | YES |  |  |  |  |   |
| 34 | pay_instalment | decimal(50,0) | YES |  |  |  |  |   |
| 35 | pay_amount | decimal(50,0) | YES |  |  |  |  |   |
| 36 | pay_remark | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 37 | pay_itemcategorycode | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 38 | pay_is_settlement | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 39 | pay_arap_status | varchar(255) | YES |  |  |  | utf8mb4 |   |
| 40 | h_request_personcode | varchar(255) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(h_refdocno
,mat_detailorderno
,pay_detailorderno
)

### `api_std_tx_so`

rows (UAT) ~600 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | h_refdocno | varchar(50) | NO |  | PRI |  | utf8mb4 |   |
| 2 | h_txdate | date | YES |  |  |  |  |   |
| 3 | h_refdocdate | date | YES |  |  |  |  |   |
| 4 | h_movementtypecode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | h_businesspartnercode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 6 | h_salepersoncode | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 7 | h_remark | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 8 | mat_detailorderno | bigint | NO |  | PRI |  |  |   |
| 9 | mat_materialcode | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 10 | mat_quantity | decimal(21,5) | YES | 0.00000 |  |  |  |   |
| 11 | mat_price_per_unit | decimal(21,5) | YES | 0.00000 |  |  |  |   |
| 12 | mat_discount_value | varchar(20) | NO |  |  |  | utf8mb4 |   |
| 13 | mat_vat_value | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 14 | import_status | varchar(1) | YES |  |  |  | utf8mb4 |   |
| 15 | sent_status | varchar(1) | YES |  |  |  | utf8mb4 |   |
| 16 | RECEIVED_TIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 17 | IMPORT_TIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 18 | h_credit_term | bigint | YES |  |  |  |  |   |
| 19 | h_vat_type | bigint | YES |  |  |  |  |   |
| 20 | h_businesspartner_vatbranch | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 21 | h_shippingpoint_name | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 22 | h_storagelocationcode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 23 | h_branchcode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 24 | h_outletcode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 25 | h_salegroupcode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 26 | h_collection_type | varchar(10) | NO |  |  |  | utf8mb4 |   |
| 27 | h_departmentcode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 28 | h_present_tocode | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 29 | pay_detailorderno | bigint | NO |  | PRI |  |  |   |
| 30 | pay_instalment | bigint | YES |  |  |  |  |   |
| 31 | pay_duedate | date | YES |  |  |  |  |   |
| 32 | pay_materialcode | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 33 | pay_netamount_before_vat | decimal(21,5) | YES | 0.00000 |  |  |  |   |
| 34 | pay_vat_rate | decimal(21,5) | YES | 0.00000 |  |  |  |   |
| 35 | pay_vat_amount | decimal(21,5) | YES | 0.00000 |  |  |  |   |
| 36 | pay_amount | decimal(21,5) | YES | 0.00000 |  |  |  |   |
| 37 | pay_remark | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 38 | h_customer_shippingcode | varchar(255) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(h_refdocno
,mat_detailorderno
,pay_detailorderno
)

### `auto_create_gireward`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | membercode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 2 | flow_refdocno | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 3 | flow_refdoctype | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 4 | createtime | decimal(16,0) | YES |  |  |  |  |   |
| 5 | posttime | timestamp | YES |  |  |  |  |   |
| 6 | status | varchar(5) | YES |  | MUL |  | utf8mb4 | N:new,I:inprocess,E:ERROR,S:success  |
| 7 | modifiedtimestamp | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 8 | txno | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 9 | uiid | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 10 | storagelocationcode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 11 | movementtypecode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 12 | uid_member | varchar(40) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(uiid
) · auto_create_gireward_status_idx(status
) · auto_create_gireward_uiid_idx(uiid
)

### `auto_create_gireward_error`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | membercode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 2 | flow_refdocno | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 3 | flow_refdoctype | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 4 | createtime | decimal(16,0) | YES |  |  |  |  |   |
| 5 | posttime | timestamp | YES |  |  |  |  |   |
| 6 | status | varchar(5) | YES |  | MUL |  | utf8mb4 | N:new,I:inprocess,E:ERROR,S:success  |
| 7 | modifiedtimestamp | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 8 | txno | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 9 | uiid | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 10 | storagelocationcode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 11 | movementtypecode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 12 | uid_member | varchar(40) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(uiid
) · auto_create_gireward_status_idx(status
) · auto_create_gireward_uiid_idx(uiid
)

### `auto_create_gireward_success`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | membercode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 2 | flow_refdocno | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 3 | flow_refdoctype | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 4 | createtime | decimal(16,0) | YES |  |  |  |  |   |
| 5 | posttime | timestamp | YES |  |  |  |  |   |
| 6 | status | varchar(5) | YES |  | MUL |  | utf8mb4 | N:new,I:inprocess,E:ERROR,S:success  |
| 7 | modifiedtimestamp | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 8 | txno | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 9 | uiid | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 10 | storagelocationcode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 11 | movementtypecode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 12 | uid_member | varchar(40) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(uiid
) · auto_create_gireward_status_idx(status
) · auto_create_gireward_uiid_idx(uiid
)

### `auto_create_girewarditem`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | uiid | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 2 | detailorderno | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | modifiedtimestamp | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 4 | qty | decimal(10,0) | YES |  |  |  |  |   |
| 5 | materialcode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 6 | price_per_unit | decimal(21,6) | YES |  |  |  |  |   |
| 7 | status | varchar(5) | YES |  | MUL |  | utf8mb4 |   |

index: UNIQUE PRIMARY(uiid
,detailorderno
) · auto_create_gireward_status_idx(status
) · auto_create_gireward_uiid_idx(uiid
)

### `auto_create_girewarditem_error`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | uiid | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 2 | detailorderno | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | modifiedtimestamp | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 4 | qty | decimal(10,0) | YES |  |  |  |  |   |
| 5 | materialcode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 6 | price_per_unit | decimal(21,6) | YES |  |  |  |  |   |
| 7 | status | varchar(5) | YES |  | MUL |  | utf8mb4 |   |

index: UNIQUE PRIMARY(uiid
,detailorderno
) · auto_create_gireward_status_idx(status
) · auto_create_gireward_uiid_idx(uiid
)

### `auto_create_girewarditem_success`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | uiid | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 2 | detailorderno | decimal(10,0) | NO | 0 | PRI |  |  |   |
| 3 | modifiedtimestamp | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 4 | qty | decimal(10,0) | YES |  |  |  |  |   |
| 5 | materialcode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 6 | price_per_unit | decimal(21,6) | YES |  |  |  |  |   |
| 7 | status | varchar(5) | YES |  | MUL |  | utf8mb4 |   |

index: UNIQUE PRIMARY(uiid
,detailorderno
) · auto_create_gireward_status_idx(status
) · auto_create_gireward_uiid_idx(uiid
)

### `auto_create_member`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | taxid | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 2 | uiid | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 3 | code | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 4 | name | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 5 | posttime | timestamp | YES |  |  |  |  |   |
| 6 | modifiedtimestamp | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 7 | status | varchar(5) | YES |  | MUL |  | utf8mb4 |   |
| 8 | phone | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 9 | email | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 10 | address | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 11 | zipcode | varchar(10) | YES |  |  |  | utf8mb4 |   |
| 12 | sex | varchar(10) | YES |  |  |  | utf8mb4 |   |
| 13 | birthdate | date | YES |  |  |  |  |   |
| 14 | expire_date | date | YES |  |  |  |  |   |
| 15 | taxid_expire_date | date | YES |  |  |  |  |   |
| 16 | flow_refdoctype | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 17 | flow_refdocno | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 18 | citycode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 19 | countrycode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 20 | occupationCode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 21 | customergroupid_notused | decimal(10,0) | YES |  |  |  |  |   |
| 22 | customergroupcode | varchar(50) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(uiid
) · auto_create_member_status_idx(status
)

### `auto_create_member_error`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | taxid | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 2 | uiid | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 3 | code | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 4 | name | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 5 | posttime | timestamp | YES |  |  |  |  |   |
| 6 | modifiedtimestamp | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 7 | status | varchar(5) | YES |  | MUL |  | utf8mb4 |   |
| 8 | phone | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 9 | email | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 10 | address | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 11 | zipcode | varchar(10) | YES |  |  |  | utf8mb4 |   |
| 12 | sex | varchar(10) | YES |  |  |  | utf8mb4 |   |
| 13 | birthdate | date | YES |  |  |  |  |   |
| 14 | expire_date | date | YES |  |  |  |  |   |
| 15 | taxid_expire_date | date | YES |  |  |  |  |   |
| 16 | flow_refdoctype | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 17 | flow_refdocno | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 18 | citycode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 19 | countrycode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 20 | occupationCode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 21 | customergroupcode | varchar(50) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(uiid
) · auto_create_member_status_idx(status
)

### `auto_create_member_success`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | taxid | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 2 | uiid | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 3 | code | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 4 | name | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 5 | posttime | timestamp | YES |  |  |  |  |   |
| 6 | modifiedtimestamp | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 7 | status | varchar(5) | YES |  | MUL |  | utf8mb4 |   |
| 8 | phone | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 9 | email | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 10 | address | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 11 | zipcode | varchar(10) | YES |  |  |  | utf8mb4 |   |
| 12 | sex | varchar(10) | YES |  |  |  | utf8mb4 |   |
| 13 | birthdate | date | YES |  |  |  |  |   |
| 14 | expire_date | date | YES |  |  |  |  |   |
| 15 | taxid_expire_date | date | YES |  |  |  |  |   |
| 16 | flow_refdoctype | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 17 | flow_refdocno | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 18 | citycode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 19 | countrycode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 20 | occupationCode | varchar(50) | YES |  |  |  | utf8mb4 |   |
| 21 | customergroupcode | varchar(50) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(uiid
) · auto_create_member_status_idx(status
)

### `auto_create_memberpoint`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | uiid | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 2 | membercode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 3 | flow_refdocno | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 4 | flow_refdoctype | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 5 | actiontype | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 6 | createtime | decimal(16,0) | YES |  |  |  |  |   |
| 7 | promotioncode | text | YES |  |  |  | utf8mb4 |   |
| 8 | point | text | YES |  |  |  | utf8mb4 |   |
| 9 | posttime | timestamp | YES |  |  |  |  |   |
| 10 | status | varchar(5) | YES |  | MUL |  | utf8mb4 | N:new,I:inprocess,E:ERROR,S:success  |
| 11 | modifiedtimestamp | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 12 | txno | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 13 | countitem | decimal(10,0) | YES |  |  |  |  |   |
| 14 | flow_refdetailorderno | text | YES |  |  |  | utf8mb4 |   |
| 15 | total_point | decimal(21,6) | YES |  |  |  |  |   |

index: UNIQUE PRIMARY(uiid
) · auto_create_memberpoint_status_idx(status
)

### `auto_create_memberpoint_error`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | uiid | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 2 | membercode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 3 | flow_refdocno | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 4 | flow_refdoctype | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 5 | actiontype | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 6 | createtime | decimal(16,0) | YES |  |  |  |  |   |
| 7 | promotioncode | text | YES |  |  |  | utf8mb4 |   |
| 8 | point | text | YES |  |  |  | utf8mb4 |   |
| 9 | posttime | timestamp | YES |  |  |  |  |   |
| 10 | status | varchar(5) | YES |  | MUL |  | utf8mb4 | N:new,I:inprocess,E:ERROR,S:success  |
| 11 | modifiedtimestamp | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 12 | txno | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 13 | countitem | decimal(10,0) | YES |  |  |  |  |   |
| 14 | flow_refdetailorderno | text | YES |  |  |  | utf8mb4 |   |
| 15 | total_point | decimal(21,6) | YES |  |  |  |  |   |

index: UNIQUE PRIMARY(uiid
) · auto_create_memberpoint_status_idx(status
)

### `auto_create_memberpoint_success`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | uiid | varchar(40) | NO |  | PRI |  | utf8mb4 |   |
| 2 | membercode | varchar(50) | NO |  |  |  | utf8mb4 |   |
| 3 | flow_refdocno | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 4 | flow_refdoctype | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 5 | actiontype | varchar(20) | YES |  |  |  | utf8mb4 |   |
| 6 | createtime | decimal(16,0) | YES |  |  |  |  |   |
| 7 | promotioncode | text | YES |  |  |  | utf8mb4 |   |
| 8 | point | text | YES |  |  |  | utf8mb4 |   |
| 9 | posttime | timestamp | YES |  |  |  |  |   |
| 10 | status | varchar(5) | YES |  |  |  | utf8mb4 | N:new,I:inprocess,E:ERROR,S:success  |
| 11 | modifiedtimestamp | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |
| 12 | txno | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 13 | countitem | decimal(10,0) | YES |  |  |  |  |   |
| 14 | flow_refdetailorderno | text | YES |  |  |  | utf8mb4 |   |
| 15 | total_point | decimal(21,6) | YES |  |  |  |  |   |

index: UNIQUE PRIMARY(uiid
)

### `log_create_gltx`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | id | decimal(20,0) | NO |  |  |  |  |   |
| 2 | txno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | txdate | date | YES |  |  |  |  |   |
| 4 | status | varchar(10) | YES |  |  |  | utf8mb4 |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |
| 6 | txtype | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 7 | create_status | char(1) | NO | N |  |  | utf8mb4 |   |
| 8 | movementtypecode | varchar(10) | YES |  |  |  | utf8mb4 |   |
| 9 | businesspartnercode | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 10 | currencycode | varchar(10) | YES |  |  |  | utf8mb4 |   |
| 11 | gl_txno | varchar(64) | YES |  |  |  | utf8mb4 |   |

index: UNIQUE PRIMARY(txno
,txtype
)

### `log_crm_create_task_birthdate`

rows (UAT) ~0 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | lead_txno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | birthdate | date | YES |  |  |  |  |   |
| 3 | year | int | NO |  | PRI |  |  |   |
| 4 | month | int | NO |  | PRI |  |  |   |
| 5 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(lead_txno
,month
,year
)

### `log_netting_updatepo`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | pv_txno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | pv_document_categorycode | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | quantity | decimal(21,5) | YES |  |  |  |  |   |
| 4 | status | char(1) | YES |  |  |  | utf8mb4 |   |
| 5 | delivery_unit | decimal(21,5) | YES |  |  |  |  |   |
| 6 | delivery_document_unit | decimal(21,5) | YES |  |  |  |  |   |
| 7 | delivery_value | decimal(21,5) | YES |  |  |  |  |   |
| 8 | return_status | char(1) | YES |  |  |  | utf8mb4 |   |
| 9 | delivery_unit_amount | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 10 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(pv_txno
,pv_document_categorycode
)

### `log_netting_updateso`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | rv_txno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | rv_document_categorycode | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 3 | quantity | decimal(21,5) | YES |  |  |  |  |   |
| 4 | status | char(1) | YES |  |  |  | utf8mb4 |   |
| 5 | delivery_unit | decimal(21,5) | YES |  |  |  |  |   |
| 6 | delivery_document_unit | decimal(21,5) | YES |  |  |  |  |   |
| 7 | delivery_value | decimal(21,5) | YES |  |  |  |  |   |
| 8 | return_status | char(1) | YES |  |  |  | utf8mb4 |   |
| 9 | delivery_unit_amount | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 10 | MODIFIEDTIMESTAMP | timestamp | NO | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED |  |   |

index: UNIQUE PRIMARY(rv_txno
,rv_document_categorycode
)

### `log_register_o2o`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | api_name | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 2 | response | text | YES |  |  |  | utf8mb4 |   |
| 3 | data | text | NO |  |  |  | utf8mb4 |   |
| 4 | txno | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 5 | modifiedtime | timestamp | YES | CURRENT_TIMESTAMP |  | DEFAULT_GENERATED on update CURRENT_TIMESTAMP |  |   |

### `log_rv_return_maginsell`

rows (UAT) ~0 · InnoDB · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | rv_txno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | margin_amount | decimal(21,5) | YES |  |  |  |  |   |
| 3 | topup_type | varchar(10) | YES |  |  |  | utf8mb4 |   |
| 4 | cmgt_txno | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 5 | cmgt_amount | decimal(21,5) | YES |  |  |  |  |   |

index: UNIQUE PRIMARY(rv_txno
,cmgt_txno
)

### `wsdownloadexcel`

rows (UAT) ~16 · MyISAM · utf8mb4_0900_ai_ci

| # | column | type | null | default | key | extra | charset | comment |
|---|---|---|---|---|---|---|---|---|
| 1 | REPORTCODE | varchar(64) | NO |  | PRI |  | utf8mb4 |   |
| 2 | REPORTNAME | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 3 | EXPRESSION | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 4 | PARAMETERFIELDNAME | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 5 | KEYVALUES | varchar(64) | NO |  |  |  | utf8mb4 |   |
| 6 | HEADERCAPTION | varchar(64) | YES |  |  |  | utf8mb4 |   |
| 7 | MODIFIEDTIMESTAMP | timestamp | NO | 0000-00-00 00:00:00 |  | on update CURRENT_TIMESTAMP |  |   |

index: UNIQUE PRIMARY(REPORTCODE
)

