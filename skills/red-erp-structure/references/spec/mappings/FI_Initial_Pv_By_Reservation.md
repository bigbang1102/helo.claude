# mapping FI_Initial_Pv_By_Reservation

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/FI_Initial_Pv_By_Reservation.xml`

- จาก `-` → `Pv`
- data-from-expression: `$F.getFacade().getModels("RvFacade","flow_refdocno="+$M.{"refDocNo"})`
- description: FI_Initial_Pv_By_Reservation

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Pv`

- **ตารางลูก `InvoiceItem`** ← แถวต้นทาง = `$MITEM.getProperty("InvoiceItem")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| flow_refdoctype | `$MITEM.getProperty("txType")` |  |  |
| flow_refdocno | `$MITEM.getProperty("txNo")` |  |  |
| flow_refdocdate | `$MITEM.getProperty("txDate")` |  |  |
| refdetailorderno | `$ITEM.{"detailOrderNo"}` |  |  |
| amount | `$ITEM.{"amount"}` |  |  |
| exchangerate | `$ITEM.{"exchangerate"}` |  |  |
| fixrate | `$ITEM.{"fixrate"}` |  |  |
| after_exchange_amount | `$ITEM.{"after_exchange_amount"}` |  |  |
| prepaidamount | `$ITEM.{"prepaidamount"}` |  |  |
| debitamount | `$ITEM.{"debitamount"}` |  |  |
| payamount | `$ITEM.{"payamount"}` |  |  |
| discountamount | `$ITEM.{"discountamount"}` |  |  |
| cashdiscount_rate | `$ITEM.{"cashdiscount_rate"}` |  |  |
| cashdiscount_amount | `$ITEM.{"cashdiscount_amount"}` |  |  |
| vat_rate | `$ITEM.{"vat_rate"}` |  |  |
| vat_amount | `$ITEM.{"vat_amount"}` |  |  |
| after_exchange_vat_amount | `$ITEM.{"after_exchange_vat_amount"}` |  |  |
| witholdingtax_rate | `$ITEM.{"witholdingtax_rate"}` |  |  |
| witholdingtax_amount | `$ITEM.{"witholdingtax_amount"}` |  |  |
| accumulate_witholdingtax | `$ITEM.{"accumulate_witholdingtax"}` |  |  |
| tolerantamount | `$ITEM.{"tolerantamount"}` |  |  |
| materialCode | `$ITEM.{"materialCode"}` |  |  |
| materialName | `$ITEM.{"materialName"}` |  |  |
| currencyCode | `$ITEM.{"currencyCode"}` |  |  |
| currencyName | `$ITEM.{"currencyName"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| branchID | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchCode | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| branchName | (ชื่อเดียวกัน) |  |  | reference=branchbranch referenceName=branch |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**InvoiceItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |

**PaymentItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| payerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payer_bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payer_bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payer_bankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payer_bankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payer_bankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payee_bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| creditcardbankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| creditcardbankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| creditcardbankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |

**GLItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| posting_typeID | (ชื่อเดียวกัน) |  |  | reference=postingtypepostingtype referenceName=postingtype |
| posting_typeCode | (ชื่อเดียวกัน) |  |  | reference=postingtypepostingtype referenceName=postingtype |
| posting_typeName | (ชื่อเดียวกัน) |  |  | reference=postingtypepostingtype referenceName=postingtype |
| vendor_accountID | (ชื่อเดียวกัน) |  |  | reference=glaccountgroupglaccountgroup referenceName=glaccountgroup |
| vendor_accountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountgroupglaccountgroup referenceName=glaccountgroup |
| vendor_accountName | (ชื่อเดียวกัน) |  |  | reference=glaccountgroupglaccountgroup referenceName=glaccountgroup |
| customer_accountID | (ชื่อเดียวกัน) |  |  | reference=glaccountgroupglaccountgroup referenceName=glaccountgroup |
| customer_accountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountgroupglaccountgroup referenceName=glaccountgroup |
| customer_accountName | (ชื่อเดียวกัน) |  |  | reference=glaccountgroupglaccountgroup referenceName=glaccountgroup |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |

**CenterItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| centerID | (ชื่อเดียวกัน) |  |  | reference=centercenter referenceName=center |
| centerCode | (ชื่อเดียวกัน) |  |  | reference=centercenter referenceName=center |
| centerName | (ชื่อเดียวกัน) |  |  | reference=centercenter referenceName=center |

**AROpenItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**APOpenItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**CreditNoteItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| meterialID | (ชื่อเดียวกัน) |  |  | reference=meterialmeterial referenceName=meterial |
| meterialCode | (ชื่อเดียวกัน) |  |  | reference=meterialmeterial referenceName=meterial |
| meterialName | (ชื่อเดียวกัน) |  |  | reference=meterialmeterial referenceName=meterial |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |

**VatItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| vatID | (ชื่อเดียวกัน) |  |  | reference=vatvat referenceName=vat |
| vatCode | (ชื่อเดียวกัน) |  |  | reference=vatvat referenceName=vat |
| vatName | (ชื่อเดียวกัน) |  |  | reference=vatvat referenceName=vat |

**WitholdingTaxItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |

**TransportItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| transportID | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
| transportCode | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
| transportName | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |

**OtherpaymentItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| payer_bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payer_bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payer_bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payer_bankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payer_bankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payer_bankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payee_bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payee_bankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payee_bankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |

**GLAccountItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**ApproveItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| release_profileID | (ชื่อเดียวกัน) |  |  | reference=releaseprofilereleaseprofile referenceName=releaseprofile |
| release_profileCode | (ชื่อเดียวกัน) |  |  | reference=releaseprofilereleaseprofile referenceName=releaseprofile |
| release_profileName | (ชื่อเดียวกัน) |  |  | reference=releaseprofilereleaseprofile referenceName=releaseprofile |
| approve_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| approve_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| approve_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**PrintItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| print_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| print_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| print_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
