# หน้า JSP: `eba`

7 ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`

## `WEB-INF/jsp/eba/errorReport.jsp`

- ชื่อ/หัวข้อ: Error Report · 50 บรรทัด

## `WEB-INF/jsp/eba/fielder.jsp`

- ชื่อ/หัวข้อ: Fielder · 56 บรรทัด
- พารามิเตอร์: `format`, `data`
- include: `/WEB-INF/jsp/util/display/displayFunction.jsp`
- เรียกหน้าอื่น: `/WEB-INF/jsp/util/display/displayFunction.jsp`

## `WEB-INF/jsp/eba/lookup.jsp`

- 94 บรรทัด
- พารามิเตอร์: `viewType`, `viewKey`, `dataName`, `dataValue`, `fieldLookup`
- Facade: `MaterialFacade`

## `WEB-INF/jsp/eba/lookup_autocomplete.jsp`

- 164 บรรทัด
- พารามิเตอร์: `viewType`, `viewKey`, `dataName`, `dataValue`, `fieldLookup`, `itemName`, `dispModelKey`, `requestName`

## `WEB-INF/jsp/eba/lookuptest.jsp`

- 69 บรรทัด
- พารามิเตอร์: `viewType`, `viewKey`, `dataName`, `dataValue`, `fieldLookup`, `itemName`, `dispModelKey`, `requestName`
- Facade: `InbounddeliveryFacade`
- เรียกหน้าอื่น: `eba/lookup_autocomplete.jsp`, `lookup_autocomplete.jsp`

## `WEB-INF/jsp/eba/savehandler.jsp`

- 381 บรรทัด
- พารามิเตอร์: `url_update`, `userKey`, `fieldName`, `url_delete`, `url_insert`, `realDataToSave`, `itemNo`, `countOldData`

## `WEB-INF/jsp/eba/savehandlerFielder.jsp`

- 145 บรรทัด
- พารามิเตอร์: `url_update`, `userKey`, `fieldName`, `url_delete`, `url_insert`, `countOldData`

