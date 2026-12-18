# หน้า JSP: `wfgui3/util`

16 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/util/confirmPV.jsp`

- 116 บรรทัด
- พารามิเตอร์: `txNo`, `refTxNoList`, `actionType`
- Facade: `WFControllerFacade`, `PvFacade`
- BP ที่อ้าง: `GEN_FI_002_PV`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- URL ภายนอก: `http://192.168.24.202:8080/red/jsp/wfgui3/util/confirmPV.jsp?txNo=GR:M13-1710-00141--`

## `WEB-INF/jsp/wfgui3/util/createGlc.jsp`

- 151 บรรทัด
- พารามิเตอร์: `txNo`, `refTxNoList`, `txType`, `actionType`
- อ่านตาราง: `wfpiwfdilink`
- Facade: `WFControllerFacade`, `GltxFacade`, `GrFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- URL ภายนอก: `http://192.168.24.202:8080/red/jsp/wfgui3/util/postbackoffice.jsp?txNo=GR:M13-1710-00141&facadeName=GrFacade&postType=Stockcompany--`

## `WEB-INF/jsp/wfgui3/util/createGltx.jsp`

- 165 บรรทัด
- พารามิเตอร์: `txNo`, `refTxNoList`, `txType`, `actionType`
- อ่านตาราง: `wfpiwfdilink`
- Facade: `WFControllerFacade`, `GrFacade`, `GiFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- URL ภายนอก: `http://192.168.24.202:8080/red/jsp/wfgui3/util/postbackoffice.jsp?txNo=GR:M13-1710-00141&facadeName=GrFacade&postType=Stockcompany--`

## `WEB-INF/jsp/wfgui3/util/postbackoffice.jsp`

- 137 บรรทัด
- พารามิเตอร์: `txNo`, `facadeName`, `postType`
- อ่านตาราง: `wfpiwfdilink`
- Facade: `WFControllerFacade`, `GrFacade`, `MacostcompanyupdateFacade`, `MacostcompanyFacade`, `StockcompanyupdateFacade`, `PoststockcompanyFacade`, `StockupdateFacade`, `PoststockFacade`
- URL ภายนอก: `http://192.168.24.202:8080/red/jsp/wfgui3/util/postbackoffice.jsp?txNo=GR:M13-1710-00141&facadeName=GrFacade&postType=Stockcompany--`

## `WEB-INF/jsp/wfgui3/util/postbackofficeUndo.jsp`

- 162 บรรทัด
- พารามิเตอร์: `txNo`, `facadeName`, `postType`
- อ่านตาราง: `wfpiwfdilink`
- Facade: `WFControllerFacade`, `GrFacade`, `MacostcompanyupdateFacade`, `MacostcompanyFacade`, `StockcompanyupdateFacade`, `PoststockcompanyFacade`, `StockupdateFacade`, `PoststockFacade`, `GoldsavingupdateFacade`, `PostgoldsavingFacade`, `GoldsavingcompanyupdateFacade`, `PostgoldsavingcompanyFacade`, `GiFacade`
- URL ภายนอก: `http://192.168.24.202:8080/red/jsp/wfgui3/util/postbackofficeUndo.jsp?txNo=GI:M15-2205-00565&facadeName=GiFacade&postType=Macostcompany`

## `WEB-INF/jsp/wfgui3/util/postbackofficecompany_list.jsp`

- 187 บรรทัด
- พารามิเตอร์: `txNo`, `facadeName`, `postType`
- อ่านตาราง: `gigi`, `grgr`, `stockcompanyupdatestockcompanyupdate`, `wfpiwfdilink`
- Facade: `WFControllerFacade`, `WFUtilityFacade`, `GiFacade`, `MacostcompanyupdateFacade`, `MacostcompanyFacade`, `StockcompanyupdateFacade`, `PoststockcompanyFacade`, `GrFacade`, `StockupdateFacade`, `PoststockFacade`
- URL ภายนอก: `http://192.168.24.202:8080/red/jsp/wfgui3/util/postbackoffice.jsp?txNo=GR:M13-1710-00141&facadeName=GrFacade&postType=Stockcompany--`

## `WEB-INF/jsp/wfgui3/util/updateCNfromDC.jsp`

- 173 บรรทัด
- พารามิเตอร์: `txNo`, `refTxNoList`, `actionType`
- เขียนตาราง: `update ararreferencetaxinvoiceitem`, `update outbounddeliveryoutbounddeliveryreferencetaxinvoiceitem`
- Facade: `WFControllerFacade`, `OutbounddeliveryFacade`, `ArFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- URL ภายนอก: `http://192.168.24.202:8080/red/jsp/wfgui3/util/postbackoffice.jsp?txNo=GR:M13-1710-00141--`

## `WEB-INF/jsp/wfgui3/util/updateOBfromPOSOB_notVatbase.jsp`

- 269 บรรทัด
- พารามิเตอร์: `txNo`, `refTxNoList`, `actionType`
- Facade: `WFControllerFacade`, `OutbounddeliveryFacade`
- ฟังก์ชันที่เรียก: `CoreFunction.calculateAndSetItemStandard`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- URL ภายนอก: `http://192.168.24.202:8080/red/jsp/wfgui3/util/updateOBfromPOSOB_notVatbase.jsp--`

## `WEB-INF/jsp/wfgui3/util/updateRefDetailOrderAR5.jsp`

- 151 บรรทัด
- พารามิเตอร์: `txNo`, `refTxNoList`, `actionType`
- เขียนตาราง: `update ararreferencetaxinvoiceitem`
- Facade: `WFControllerFacade`, `ArFacade`, `OutbounddeliveryFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- URL ภายนอก: `http://192.168.24.202:8080/red/jsp/wfgui3/util/postbackoffice.jsp?txNo=GR:M13-1710-00141--`

## `WEB-INF/jsp/wfgui3/util/updateSTXfromAR5_DC2.jsp`

- 135 บรรทัด
- พารามิเตอร์: `txNo`, `refTxNoList`, `actionType`
- เขียนตาราง: `update salestaxinvoicesalestaxinvoicematerialitem`
- Facade: `WFControllerFacade`, `ArFacade`, `SalestaxinvoiceFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- URL ภายนอก: `http://192.168.24.202:8080/red/jsp/wfgui3/util/postbackoffice.jsp?txNo=GR:M13-1710-00141--`

## `WEB-INF/jsp/wfgui3/util/updateSTXfromOB5.jsp`

- 132 บรรทัด
- พารามิเตอร์: `txNo`, `refTxNoList`, `actionType`
- เขียนตาราง: `update salestaxinvoicesalestaxinvoicematerialitem`
- Facade: `WFControllerFacade`, `OutbounddeliveryFacade`, `SalestaxinvoiceFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- URL ภายนอก: `http://192.168.24.202:8080/red/jsp/wfgui3/util/postbackoffice.jsp?txNo=GR:M13-1710-00141--`

## `WEB-INF/jsp/wfgui3/util/updateSTXtoOTX.jsp`

- 178 บรรทัด
- พารามิเตอร์: `txNo`, `refTxNoList`, `actionType`
- อ่านตาราง: `outputtaxoutputtax`, `outputtaxoutputtaxoutputtaxitem`
- เขียนตาราง: `insert outputtaxoutputtaxoutputtaxitem`
- Facade: `WFControllerFacade`, `SalestaxinvoiceFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- URL ภายนอก: `http://192.168.24.202:8080/red/jsp/wfgui3/util/updateSTXtoOTX.jsp--`

## `WEB-INF/jsp/wfgui3/util/update_cost_STXbymaterial.jsp`

- 228 บรรทัด
- พารามิเตอร์: `action_form`, `from_date`, `doctype`, `refTxNoList`
- อ่านตาราง: `macostcompanymacostcompanysummary`, `poststockcompanypoststockcompanysummary`, `standardcoststandardcost`
- Facade: `WFUtilityFacade`, `SalestaxinvoiceFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- URL ภายนอก: `http://192.168.24.191:8080/red/jsp/wfgui3/util/update_cost_STXbymaterial.jsp`

## `WEB-INF/jsp/wfgui3/util/update_cost_transaction.jsp`

- 404 บรรทัด
- พารามิเตอร์: `action_form`, `from_date`, `to_date`, `doctype`
- อ่านตาราง: `arar`, `gigi`, `grgr`, `inbounddeliveryinbounddelivery`, `outbounddeliveryoutbounddelivery`, `pricechangepricechange`, `salestaxinvoicesalestaxinvoice`, `standardcoststandardcost`, `transferstocktransferstock`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/util/update_serial_by_txno.jsp`

- 400 บรรทัด
- พารามิเตอร์: `txno`, `action`
- อ่านตาราง: `paymentmethodpaymentmethod`, `receivemethodreceivemethod`, `wfpiwfdilink`
- เขียนตาราง: `update gigi`, `update grgr`
- Facade: `WFControllerFacade`, `GiFacade`, `GrFacade`, `AdjuststockFacade`, `WFUtilityFacade`
- ฟังก์ชันที่เรียก: `SerialNumberFunction.checkCreateSerial`, `SerialNumberFunction.checkMovementSerial`, `SerialNumberFunction.updateSerialnumber`, `SerialNumberFunction.undoSerialnumber`, `REDScriptCalculate.toSQLMasterFilter`
- include: `/WEB-INF/jsp/tools.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/tools.jsp`, `bankreconcileoricess.jsp`, `bankreconcileprocess.jsp`

## `WEB-INF/jsp/wfgui3/util/update_settlement_clr.jsp`

- 497 บรรทัด
- อ่านตาราง: `clrclr`, `clrclrreferenceitem`, `consigmentlog`, `consigmentlog_detail`, `salestaxinvoicesalestaxinvoice`, `salestaxinvoicesalestaxinvoicematerialitem`
- เขียนตาราง: `update consigmentlog`
- Facade: `GrFacade`
- include: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/wfgui3/customizeinterface/customize1/customize_interface_function.jsp`
- URL ภายนอก: `http://192.168.24.202:8080/red/jsp/wfgui3/util/postbackoffice.jsp?txNo=GR:M13-1710-00141&facadeName=GrFacade&postType=Stockcompany--`

