# mapping GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue1

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_P_CUSTOMERMarginGroup_createCMGI_Sumvalue1.xml`

- จาก `-` → `Ggwcustomermargin`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Ggwcustomermargin`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| margin_amount | `($P.getBoolean("iscustomer") && ($P.getString("margin_cust_type").equals("deposit") \|\| $P.getString("margin_cust_type").equals("open"))) \|\| ($P.getBoolean("isvendor") && ($P.getString("margin_cust_type").equals("withdraw")))? ((GETSUMVALUE($P.getProperty("RvItem"), "margin_amount")-GETSUMVALUE($P.getProperty("PvItem"), "margin_amount"))+(GETSUMVALUE($P.getProperty("GrItem"), "margin_amount")-GETSUMVALUE($P.getProperty("GiItem"), "margin_amount"))):((GETSUMVALUE($P.getProperty("PvItem"), "margin_amount")-GETSUMVALUE($P.getProperty("RvItem"), "margin_amount"))+(GETSUMVALUE($P.getProperty("GiItem"), "margin_amount")-GETSUMVALUE($P.getProperty("GrItem"), "margin_amount")))` |  |  |
| margin_sum_amount | `($P.getBoolean("iscustomer") && ($P.getString("margin_cust_type").equals("deposit") \|\| $P.getString("margin_cust_type").equals("open"))) \|\| ($P.getBoolean("isvendor") && ($P.getString("margin_cust_type").equals("withdraw"))) ? (GETSUMVALUE($P.getProperty("RvItem"), "margin_amount")-GETSUMVALUE($P.getProperty("PvItem"), "margin_amount")):(GETSUMVALUE($P.getProperty("PvItem"), "margin_amount")-GETSUMVALUE($P.getProperty("RvItem"), "margin_amount"))` |  |  |
| margin_deposit_amount | `GETSUMVALUE($P.getProperty("RvItem"), "amount")` |  |  |
| margin_withdraw_amount | `GETSUMVALUE($P.getProperty("PvItem"), "amount")` |  |  |
| margin_gold | `($P.getBoolean("iscustomer") && ($P.getString("margin_cust_type").equals("deposit") \|\| $P.getString("margin_cust_type").equals("open"))) \|\| ($P.getBoolean("isvendor") && ($P.getString("margin_cust_type").equals("withdraw")))? (GETSUMVALUE($P.getProperty("GrItem"), "gold_qty")-GETSUMVALUE($P.getProperty("GiItem"), "gold_qty")):(GETSUMVALUE($P.getProperty("GiItem"), "gold_qty")-GETSUMVALUE($P.getProperty("GrItem"), "gold_qty"))` |  |  |
| margin_gold_amount | `($P.getBoolean("iscustomer") && ($P.getString("margin_cust_type").equals("deposit") \|\| $P.getString("margin_cust_type").equals("open"))) \|\| ($P.getBoolean("isvendor") && ($P.getString("margin_cust_type").equals("withdraw")))? (GETSUMVALUE($P.getProperty("GrItem"), "margin_amount")-GETSUMVALUE($P.getProperty("GiItem"), "margin_amount")):(GETSUMVALUE($P.getProperty("GiItem"), "margin_amount")-GETSUMVALUE($P.getProperty("GrItem"), "margin_amount"))` |  |  |
| margin_gold965 | `($P.getBoolean("iscustomer") && ($P.getString("margin_cust_type").equals("deposit") \|\| $P.getString("margin_cust_type").equals("open"))) \|\| ($P.getBoolean("isvendor") && ($P.getString("margin_cust_type").equals("withdraw"))) ? (GETSUMVALUE($P.{"GrItem"}.findAll("goldtype","965"),"gold_qty")-GETSUMVALUE($P.{"GiItem"}.findAll("goldtype","965"),"gold_qty")):(GETSUMVALUE($P.{"GiItem"}.findAll("goldtype","965"),"gold_qty")-GETSUMVALUE($P.{"GrItem"}.findAll("goldtype","965"),"gold_qty"))` |  |  |
| margin_gold999 | `($P.getBoolean("iscustomer") && ($P.getString("margin_cust_type").equals("deposit") \|\| $P.getString("margin_cust_type").equals("open"))) \|\| ($P.getBoolean("isvendor") && ($P.getString("margin_cust_type").equals("withdraw"))) ? (GETSUMVALUE($P.{"GrItem"}.findAll("goldtype","9999"),"gold_qty")-GETSUMVALUE($P.{"GiItem"}.findAll("goldtype","9999"),"gold_qty")):(GETSUMVALUE($P.{"GiItem"}.findAll("goldtype","9999"),"gold_qty")-GETSUMVALUE($P.{"GrItem"}.findAll("goldtype","9999"),"gold_qty"))` |  |  |
| margin_gold_other | `($P.getBoolean("iscustomer") && ($P.getString("margin_cust_type").equals("deposit") \|\| $P.getString("margin_cust_type").equals("open"))) \|\| ($P.getBoolean("isvendor") && ($P.getString("margin_cust_type").equals("withdraw"))) ? (GETSUMVALUE($P.{"GrItem"}.findAll("goldtype","other"),"gold_qty")-GETSUMVALUE($P.{"GiItem"}.findAll("goldtype","other"),"gold_qty")):(GETSUMVALUE($P.{"GiItem"}.findAll("goldtype","other"),"gold_qty")-GETSUMVALUE($P.{"GrItem"}.findAll("goldtype","other"),"gold_qty"))` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GiItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `RvItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PvItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `GrItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| ggwcustomerid | (ชื่อเดียวกัน) |  | Y |  |
| movementtypeID | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  | Y | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| customergroupID | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupCode | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupName | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customertypeID | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| customertypeCode | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| customertypeName | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| vendortypeID | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| vendortypeCode | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| vendortypeName | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| storagelocationID | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  |  | reference=storagelocationstoragelocation referenceName=storagelocation |
| document_categoryID | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  | Y | reference=documentcategorydocumentcategory referenceName=documentcategory |
| vendorgroupID | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupCode | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupName | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |

**RvItem** — refMasterField=GGWCUSTOMERMARGINID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| amount_currencyID | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| amount_currencyCode | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| amount_currencyName | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| margin_currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| margin_currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| margin_currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| receivemethodID | (ชื่อเดียวกัน) |  | Y | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  | Y | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  | Y | reference=receivemethodreceivemethod referenceName=receivemethod |
| bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| deposit_cheque_frombankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| deposit_cheque_frombankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| deposit_cheque_frombankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| paymentcardID | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| paymentcardCode | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| paymentcardName | (ชื่อเดียวกัน) |  |  | reference=paymentcardpaymentcard referenceName=paymentcard |
| issuebankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| issuebankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| issuebankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| receivableID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| receivableCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| receivableName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| creditcardtypeID | (ชื่อเดียวกัน) |  |  | reference=creditcardtypecreditcardtype referenceName=creditcardtype |
| creditcardtypeCode | (ชื่อเดียวกัน) |  |  | reference=creditcardtypecreditcardtype referenceName=creditcardtype |
| creditcardtypeName | (ชื่อเดียวกัน) |  |  | reference=creditcardtypecreditcardtype referenceName=creditcardtype |
| thirdparty_businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| thirdparty_businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| thirdparty_businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**GrItem** — refMasterField=GGWCUSTOMERMARGINID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| goldprice_currencyID | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| goldprice_currencyCode | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| goldprice_currencyName | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| margin_currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| margin_currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| margin_currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| stockstatusID | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusCode | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusName | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| stocktypeID | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| order_unit2ID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Code | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Name | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| price_orderunitID | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| price_orderunitCode | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| price_orderunitName | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**PvItem** — refMasterField=GGWCUSTOMERMARGINID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| amount_currencyID | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| amount_currencyCode | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| amount_currencyName | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| margin_currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| margin_currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| margin_currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| paymentmethodID | (ชื่อเดียวกัน) |  | Y | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  | Y | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  | Y | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| paymedium_booknoID | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| paymedium_booknoCode | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| paymedium_booknoName | (ชื่อเดียวกัน) |  |  | reference=chequebookchequebook referenceName=chequebook |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**GiItem** — refMasterField=GGWCUSTOMERMARGINID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| goldprice_currencyID | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| goldprice_currencyCode | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| goldprice_currencyName | (ชื่อเดียวกัน) |  | Y | reference=currencycurrency referenceName=currency |
| margin_currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| margin_currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| margin_currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| materialID | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  | Y | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  | Y | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| weight_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| stockstatusID | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusCode | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
| stockstatusName | (ชื่อเดียวกัน) |  |  | reference=stockstatusstockstatus referenceName=stockstatus |
| storagelocationID | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationCode | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| storagelocationName | (ชื่อเดียวกัน) |  | Y | reference=storagelocationstoragelocation referenceName=storagelocation |
| stocktypeID | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeCode | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| stocktypeName | (ชื่อเดียวกัน) |  |  | reference=stocktypestocktype referenceName=stocktype |
| order_unit2ID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Code | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unit2Name | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| handling_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| price_orderunitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| price_orderunitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| price_orderunitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |

**AttachItem** — refMasterField=GGWCUSTOMERMARGINID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
