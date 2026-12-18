# mapping FI_Initial_Rv_PayAmount_By_Reservation

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/FI_Initial_Rv_PayAmount_By_Reservation.xml`

- จาก `-` → `Rv`
- description: FI_Initial_Rv_PayAmount_By_Reservation

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Rv`

- **ตารางลูก `APOpenItem`** 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

- **ตารางลูก `ApproveItem`** 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

- **ตารางลูก `PrintItem`** 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

- **ตารางลูก `CenterItem`** 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

- **ตารางลูก `GLItem`** 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

- **ตารางลูก `WitholdingTaxItem`** 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

- **ตารางลูก `OtherpaymentItem`** 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

- **ตารางลูก `GLAccountItem`** 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

- **ตารางลูก `PaymentItem`** 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

- **ตารางลูก `AROpenItem`** 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

- **ตารางลูก `CreditNoteItem`** 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

- **ตารางลูก `InvoiceItem`** ← แถวต้นทาง = `QUERYDATA("select f.code as roomcode,e.detailorderno,c.code as materialcode,a.name,h.payamount,c.code from receivelistreceivelist as a, receivelistreceivelistreceivelistreservation as b, materialmaterial as c, materialroommapmaterialroommap as d, materialroommapmaterialroommapmaterialroomitem as e,roomroom f ,reservationreservation as g ,reservationreservationreservationroomitem as h where a.id=b.receivelistid and b.materialid=d.materialid and e.materialid=c.id and d.id=e.materialroommapid and f.id=e.roomid and g.txno='"+$M.{"flow_refdocno"}+"' and g.id=h.reservationid and h.roomid=e.roomid","")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| refdetailorderno | `$ITEM.{"detailOrderNo"}` |  |  |
| amount | `$ITEM.{"payamount"}` |  |  |
| debitamount | `$ITEM.{"payamount"}` |  |  |
| payamount | `$ITEM.{"payamount"}` |  |  |
| materialCode | `$ITEM.{"materialcode"}` |  |  |

- **ตารางลูก `VatItem`** 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

- **ตารางลูก `TransportItem`** 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`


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
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**InvoiceItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| termofpaymentkeyID | (ชื่อเดียวกัน) |  |  | reference=termofpaymentkeytermofpaymentkey referenceName=termofpaymentkey |
| termofpaymentkeyCode | (ชื่อเดียวกัน) |  |  | reference=termofpaymentkeytermofpaymentkey referenceName=termofpaymentkey |
| termofpaymentkeyName | (ชื่อเดียวกัน) |  |  | reference=termofpaymentkeytermofpaymentkey referenceName=termofpaymentkey |

**PaymentItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| creditcardbankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| creditcardbankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| creditcardbankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payer_bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payer_bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payer_bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payee_bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payee_bankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payee_bankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |

**OtherpaymentItem** — refMasterField=RVID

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
| payee_bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payee_bankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payee_bankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |

**GLAccountItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**GLItem** — refMasterField=RVID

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

**CenterItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| centerID | (ชื่อเดียวกัน) |  |  | reference=centercenter referenceName=center |
| centerCode | (ชื่อเดียวกัน) |  |  | reference=centercenter referenceName=center |
| centerName | (ชื่อเดียวกัน) |  |  | reference=centercenter referenceName=center |

**AROpenItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**APOpenItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| businesspartnerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| businesspartnerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |

**CreditNoteItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| meterialID | (ชื่อเดียวกัน) |  |  | reference=meterialmeterial referenceName=meterial |
| meterialCode | (ชื่อเดียวกัน) |  |  | reference=meterialmeterial referenceName=meterial |
| meterialName | (ชื่อเดียวกัน) |  |  | reference=meterialmeterial referenceName=meterial |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |

**VatItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| vatID | (ชื่อเดียวกัน) |  |  | reference=vatvat referenceName=vat |
| vatCode | (ชื่อเดียวกัน) |  |  | reference=vatvat referenceName=vat |
| vatName | (ชื่อเดียวกัน) |  |  | reference=vatvat referenceName=vat |

**WitholdingTaxItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| witholdingtaxID | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxCode | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |
| witholdingtaxName | (ชื่อเดียวกัน) |  |  | reference=witholdingtaxwitholdingtax referenceName=witholdingtax |

**TransportItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| transportID | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
| transportCode | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
| transportName | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |

**ApproveItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| release_profileID | (ชื่อเดียวกัน) |  |  | reference=releaseprofilereleaseprofile referenceName=releaseprofile |
| release_profileCode | (ชื่อเดียวกัน) |  |  | reference=releaseprofilereleaseprofile referenceName=releaseprofile |
| release_profileName | (ชื่อเดียวกัน) |  |  | reference=releaseprofilereleaseprofile referenceName=releaseprofile |
| approve_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| approve_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| approve_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**PrintItem** — refMasterField=RVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| print_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| print_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| print_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
