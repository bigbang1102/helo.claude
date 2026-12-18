# หน้า JSP: `wfgui3/stock`

4 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/wfgui3/stock/checkma.jsp`

- 175 บรรทัด
- พารามิเตอร์: `action_form`, `processyear`, `processmonth`, `txtype`
- อ่านตาราง: `macostcompanymacostcompanymovement`, `poststockcompanypoststockcompanymovement`
- Facade: `WFUtilityFacade`, `MacostcompanyFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `update_macost.jsp`

## `WEB-INF/jsp/wfgui3/stock/checkstock.jsp`

- 281 บรรทัด
- พารามิเตอร์: `action_form`, `processyear`, `processmonth`, `txtype`
- อ่านตาราง: `adjuststockadjuststock`, `gigi`, `grgr`, `poststockcompanypoststockcompanymovement`, `poststockpoststockmovement`, `transferstocktransferstock`
- Facade: `WFUtilityFacade`, `MacostcompanyFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`, `update_macost.jsp`

## `WEB-INF/jsp/wfgui3/stock/update_cost_transaction.jsp`

- 404 บรรทัด
- พารามิเตอร์: `action_form`, `from_date`, `to_date`, `doctype`
- อ่านตาราง: `arar`, `gigi`, `grgr`, `inbounddeliveryinbounddelivery`, `outbounddeliveryoutbounddelivery`, `pricechangepricechange`, `salestaxinvoicesalestaxinvoice`, `transferstocktransferstock`
- Facade: `WFUtilityFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

## `WEB-INF/jsp/wfgui3/stock/update_macost.jsp`

- 285 บรรทัด
- พารามิเตอร์: `action_form`, `processyear`, `processmonth`, `stockstatus`, `count_idx`, `matid_`, `stockstatus_`, `dr_`, `cr_`
- อ่านตาราง: `gigi`, `macostcompanymacostcompanysummary`, `materialmaterial`, `poststockcompanypoststockcompanysummary`, `standardcoststandardcost`
- เขียนตาราง: `insert wfupdatecostlog`, `update macostcompanymacostcompanysummary`
- Facade: `WFUtilityFacade`, `MacostcompanyFacade`
- include: `/WEB-INF/jsp/util/display/theme.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/theme.jsp`

