# mapping GEN_AC_P_GL_016_Update_Pv_Material

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_GL_016_Update_Pv_Material.xml`

- จาก `-` → `Pv`
- description: AC_Update_Pv_GLItem

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Pv`

- **ตารางลูก `GLItem`** ← จาก `InvoiceItem` 
  - กลุ่ม `1` — order-no `1` ; lookup `clear`

  - กลุ่ม `2` — order-no `2` ; condition-type `update` ; lookup `QUERYDATA("select distinct c.code as materialCode, d.code as materialgroupCode, i.valuekey, i.dr, i.cr, j.code as glaccountCode from pvpv a left join pvpvinvoiceitem b on a.id=b.pvid left join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup d on c.materialgroupid=d.id left join businessdocumentattributebusinessdocumentattribute e on a.txtype=e.code left join businessdocumentattributebusinessdocumentattributeattributeitem f on e.id=f.businessdocumentattributeid left join attributenameattributename g on f.attributenameid=g.id left join glprocessformatglprocessformat h on f.value=h.usractivitycode left join glprocessformatglprocessformatglitem i on h.id=i.glprocessformatid and d.code=i.valuekey , glaccountglaccount j where i.glaccountid=j.id and a.txno='"+$M.getProperty("txNo")+"' and g.code='GL_FORMATTYPE' and h.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.formattype=f.value and x.effectivedate<='"+$M.getProperty("postdate")+"') order by i.detailorderno, j.code", "")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dr | `(($ITEM.getProperty("materialCode").equals($RESULT.getProperty("MATERIALCODE")) && $ITEM.getProperty($RESULT.getProperty("DR"))!=null)?($ITEM.getProperty($RESULT.getProperty("DR"))>0?$ITEM.getProperty($RESULT.getProperty("DR")):null):null)` |  |  |
| refdetailorderno | `$ITEM.{"detailOrderNo"}` |  |  |
| glaccountCode | `IF($ITEM.{"materialCode"}.equals($RESULT.{"MATERIALCODE"}), $RESULT.{"GLACCOUNTCODE"}, null)` |  |  |

  - กลุ่ม `3` — order-no `3` ; condition-type `update` ; lookup `QUERYDATA("select distinct c.code as materialCode, d.code as materialgroupCode, i.valuekey, i.dr, i.cr, j.code as glaccountCode from pvpv a left join pvpvinvoiceitem b on a.id=b.pvid left join materialmaterial c on b.materialid=c.id left join materialgroupmaterialgroup d on c.materialgroupid=d.id left join businessdocumentattributebusinessdocumentattribute e on a.txtype=e.code left join businessdocumentattributebusinessdocumentattributeattributeitem f on e.id=f.businessdocumentattributeid left join attributenameattributename g on f.attributenameid=g.id left join glprocessformatglprocessformat h on f.value=h.usractivitycode left join glprocessformatglprocessformatglitem i on h.id=i.glprocessformatid and d.code=i.valuekey , glaccountglaccount j where i.glaccountid=j.id and a.txno='"+$M.getProperty("txNo")+"' and g.code='GL_FORMATTYPE' and h.effectivedate=(select max(x.effectivedate) from glprocessformatglprocessformat x where x.formattype=f.value and x.effectivedate<='"+$M.getProperty("postdate")+"') order by i.detailorderno, j.code", "")`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| cr | `(($ITEM.getProperty("materialCode").equals($RESULT.getProperty("MATERIALCODE")) && $ITEM.getProperty($RESULT.getProperty("CR"))!=null)?($ITEM.getProperty($RESULT.getProperty("CR"))>0?$ITEM.getProperty($RESULT.getProperty("CR")):null):null)` |  |  |
| refdetailorderno | `$ITEM.{"detailOrderNo"}` |  |  |
| glaccountCode | `IF($ITEM.{"materialCode"}.equals($RESULT.{"MATERIALCODE"}), $RESULT.{"GLACCOUNTCODE"}, null)` |  |  |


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
| termofpaymentkeyID | (ชื่อเดียวกัน) |  |  | reference=termofpaymentkeytermofpaymentkey referenceName=termofpaymentkey |
| termofpaymentkeyCode | (ชื่อเดียวกัน) |  |  | reference=termofpaymentkeytermofpaymentkey referenceName=termofpaymentkey |
| termofpaymentkeyName | (ชื่อเดียวกัน) |  |  | reference=termofpaymentkeytermofpaymentkey referenceName=termofpaymentkey |

**PaymentItem** — refMasterField=PVID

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
| payer_bankbookID | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payer_bankbookCode | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payer_bankbookName | (ชื่อเดียวกัน) |  |  | reference=bankbookbankbook referenceName=bankbook |
| payeeID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payee_bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| payee_bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |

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

**PrepaidItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| currencyID | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyCode | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |
| currencyName | (ชื่อเดียวกัน) |  |  | reference=currencycurrency referenceName=currency |

**GLAccountItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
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

**TransportItem** — refMasterField=PVID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| transportID | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
| transportCode | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
| transportName | (ชื่อเดียวกัน) |  |  | reference=transporttransport referenceName=transport |
