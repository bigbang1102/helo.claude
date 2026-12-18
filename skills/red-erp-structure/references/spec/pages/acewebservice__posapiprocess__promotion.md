# หน้า JSP: `acewebservice/posapiprocess/promotion`

3 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `acewebservice/posapiprocess/promotion/pos_apply_promotion.jsp`

- 3 บรรทัด
- include: `pos_get_promotion_item.jsp?auto=Y`
- เรียกหน้าอื่น: `pos_get_promotion_item.jsp`

## `acewebservice/posapiprocess/promotion/pos_get_promotion_item.jsp`

- 803 บรรทัด · ตอบ JSON
- พารามิเตอร์: `auto`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialviewmaterialview`, `materialviewmaterialviewmaterialitem`, `membermember`, `membertypemembertype`, `promotionpromotion`, `promotionpromotionitemdiscountamountbyquantityitem`, `promotionpromotionitemdiscountamountbyvalueitem`, `promotionpromotionitemdiscountratebyquantityitem`, `promotionpromotionitemdiscountratebyvalueitem`, `promotionpromotionmaterialconditionitem`, `promotionpromotionmembertypeconditionitem`, `promotionpromotionoutletconditionitem`, `promotionpromotionpricebyquantityitem`, `promotionpromotionpricebyvalueitem`, `promotiontypepromotiontype`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`, `PromotionFunction.getConditiondataByCode`
- include: `../pos_apifunction.jsp`
- เรียกหน้าอื่น: `../pos_apifunction.jsp`, `pos_get_promotion.jsp`
- URL ภายนอก: `https://acedemo.acecloud.co.th:52313/red/acewebservice/posgoldapiprocess/pos_get_promotion.jsp`

## `acewebservice/posapiprocess/promotion/pos_get_promotion_item2.jsp`

- 465 บรรทัด · ตอบ JSON
- พารามิเตอร์: `nameSpace`, `material`, `outletCode`, `memberCode`, `auto`
- อ่านตาราง: `materialgroupmaterialgroup`, `materialmaterial`, `materialviewmaterialview`, `materialviewmaterialviewmaterialitem`, `promotionpromotion`, `promotionpromotionitemdiscountamountbyquantityitem`, `promotionpromotionitemdiscountamountbyvalueitem`, `promotionpromotionitemdiscountratebyquantityitem`, `promotionpromotionitemdiscountratebyvalueitem`, `promotionpromotionmaterialconditionitem`, `promotionpromotionpricebyquantityitem`, `promotionpromotionpricebyvalueitem`, `promotiontypepromotiontype`
- ฟังก์ชันที่เรียก: `REDScriptCalculate.toSQLMasterFilter`
- include: `../pos_apifunction.jsp`
- เรียกหน้าอื่น: `../pos_apifunction.jsp`, `pos_get_promotion.jsp`
- URL ภายนอก: `https://acedemo.acecloud.co.th:52313/red/acewebservice/posgoldapiprocess/pos_get_promotion.jsp`

