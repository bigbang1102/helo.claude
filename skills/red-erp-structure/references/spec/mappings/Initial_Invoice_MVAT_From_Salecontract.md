# mapping Initial_Invoice_MVAT_From_Salecontract

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/Initial_Invoice_MVAT_From_Salecontract.xml`

- จาก `-` → `Invoice`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Invoice`

- **ตารางลูก `MaterialItem`** ← แถวต้นทาง = `QUERYDATA("select group_concat(distinct c.code order by c.code separator ', ') as room_list, if(a.rental_contract_current_period<12,rental_contract_rate1, if(a.rental_contract_current_period<24,rental_contract_rate2, rental_contract_rate3)) as rental_rate from salecontractsalecontract a left join salecontractsalecontractroomitem b on a.id=b.salecontractid left join roomroom c on b.roomid=c.id where a.txno='"+$M.{"flow_refdocno"}+"'","")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| quantity |  | `1` |  |
| price_per_unit | `$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=0 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<12?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate1"):$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=12 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<24?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate2"):$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=24 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<36?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate3"):-1` |  |  |
| amount | `$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=0 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<12?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate1"):$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=12 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<24?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate2"):$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=24 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<36?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate3"):-1` |  |  |
| exchangerate |  | `1` |  |
| netamount_before_vat | `$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=0 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<12?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate1"):$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=12 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<24?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate2"):$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=24 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<36?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate3"):-1` |  |  |
| after_exchange_netamount_before_vat | `$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=0 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<12?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate1"):$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=12 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<24?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate2"):$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=24 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<36?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate3"):-1` |  |  |
| vat_rate |  | `0` |  |
| vat_amount |  | `0` |  |
| after_exchange_vat_amount | `$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=0 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<12?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate1"):$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=12 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<24?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate2"):$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=24 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<36?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate3"):-1` |  |  |
| netamount_after_vat | `$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=0 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<12?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate1"):$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=12 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<24?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate2"):$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=24 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<36?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate3"):-1` |  |  |
| after_exchange_netamount_after_vat | `$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=0 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<12?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate1"):$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=12 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<24?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate2"):$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")>=24 && $F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_current_period")<36?$F.{"SalecontractFacade",$M.{"flow_refdocno"}}.getProperty("rental_contract_rate3"):-1` |  |  |
| remark | `$ITEM.{"ROOM_LIST"}` |  |  |
| materialCode |  | `41-11-11-001` |  |
| materialName |  | `ค่าเช่าพื้นที่` |  |


## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)

- `SalecontractFacade`: `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate1`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate2`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate3`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate1`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate2`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate3`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate1`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate2`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate3`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate1`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate2`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate3`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate1`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate2`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate3`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate1`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate2`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate3`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate1`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate2`, `rental_contract_current_period`, `rental_contract_current_period`, `rental_contract_rate3`

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnertypeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| businesspartnertypeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| businesspartnertypeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**MaterialItem** — refMasterField=INVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| order_unitID | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitCode | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| order_unitName | (ชื่อเดียวกัน) |  |  | reference=unitofmeasureunitofmeasure referenceName=unitofmeasure |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| vatID | (ชื่อเดียวกัน) |  |  | reference=vatvat referenceName=vat |
| vatCode | (ชื่อเดียวกัน) |  |  | reference=vatvat referenceName=vat |
| vatName | (ชื่อเดียวกัน) |  |  | reference=vatvat referenceName=vat |
| termofpaymentkeyID | (ชื่อเดียวกัน) |  |  | reference=termofpaymentkeytermofpaymentkey referenceName=termofpaymentkey |
| termofpaymentkeyCode | (ชื่อเดียวกัน) |  |  | reference=termofpaymentkeytermofpaymentkey referenceName=termofpaymentkey |
| termofpaymentkeyName | (ชื่อเดียวกัน) |  |  | reference=termofpaymentkeytermofpaymentkey referenceName=termofpaymentkey |

**GLItem** — refMasterField=INVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| posting_typeID | (ชื่อเดียวกัน) |  |  | reference=postingtypepostingtype referenceName=postingtype |
| posting_typeCode | (ชื่อเดียวกัน) |  |  | reference=postingtypepostingtype referenceName=postingtype |
| posting_typeName | (ชื่อเดียวกัน) |  |  | reference=postingtypepostingtype referenceName=postingtype |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |

**AROpenItem** — refMasterField=INVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**APOpenItem** — refMasterField=INVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**ArapRoomItem** — refMasterField=INVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**VatItem** — refMasterField=INVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| vatID | (ชื่อเดียวกัน) |  |  | reference=vatvat referenceName=vat |
| vatCode | (ชื่อเดียวกัน) |  |  | reference=vatvat referenceName=vat |
| vatName | (ชื่อเดียวกัน) |  |  | reference=vatvat referenceName=vat |

**WitholdingTaxItem** — refMasterField=INVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |

**CenterItem** — refMasterField=INVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| centerID | (ชื่อเดียวกัน) |  |  | reference=centercenter referenceName=center |
| centerCode | (ชื่อเดียวกัน) |  |  | reference=centercenter referenceName=center |
| centerName | (ชื่อเดียวกัน) |  |  | reference=centercenter referenceName=center |

**ApproveItem** — refMasterField=INVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| release_profileID | (ชื่อเดียวกัน) |  |  | reference=releaseprofilereleaseprofile referenceName=releaseprofile |
| release_profileCode | (ชื่อเดียวกัน) |  |  | reference=releaseprofilereleaseprofile referenceName=releaseprofile |
| release_profileName | (ชื่อเดียวกัน) |  |  | reference=releaseprofilereleaseprofile referenceName=releaseprofile |
| approve_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| approve_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| approve_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**PrintItem** — refMasterField=INVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| print_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| print_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| print_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**TransportItem** — refMasterField=INVOICEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| transportID | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
| transportCode | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
| transportName | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
