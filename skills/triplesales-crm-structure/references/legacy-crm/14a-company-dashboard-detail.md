# 14a · Dashboard บริษัท (`dashboard_company.xhtml`) + frame KPI-EventMovement + frame ปฏิทิน — รายละเอียดทีละบรรทัด

> ภาคต่อของ `14-dashboard-drilldown-report.md` ส่วน 7.2 · เขียน 18 ธ.ค. 2569 จากการอ่านซอร์สอย่างเดียว (`triplesale-crm` `develop-v3` @ `7c282c0`)
> ผู้ช่วยย่อย 6 ตัวอ่านไฟล์แบ่งช่วง แต่ผลไม่ถึงผู้เขียนไฟล์ 14 → ผู้ตรวจรวมผลเข้าไฟล์นี้ · สุ่มเทียบซอร์สแล้ว 3 จุด ตรง (`openFilterModalBtn` มีแค่ใน JS `:2403` ไม่มีใน markup · KPI frame `perPage=20` `:2485` · `CalendarDashboardView` ใช้ `new URL(url)` `:200,249,288`)
> เนื้อหาด้านล่างเป็น**ภาษาอังกฤษตามที่ผู้ช่วยเขียน** (ตาราง/สูตร/`file:line`) · ไม่มีค่า secret · ชื่อคนจริงแทนด้วย `<PERSON_NAME>` · ไม่ใส่ IP/host ภายใน
> ระบบใหม่: อย่าลอกพฤติกรรมในหัวข้อ "Bugs and oddities" — เป็นของเสียของระบบเดิม

## สรุปภาษาไทย (อ่านก่อน)

- **สูตรธุรกิจไม่อยู่ในหน้านี้** — จำนวนวัน / ค่าเฉลี่ย / ยอดรวม / SLA / KPI มาจาก `dashboard-triplesale-service` (ไม่มีซอร์ส) ผ่าน proxy `<ctx>/dashboard/api/v1/sundashboard/*` และ `<ctx>/dashboard/chart-single` · หน้าทำแค่จัดรูปแบบ เรียง แบ่งหน้า
- **สูตรฝั่งหน้าที่ต้องเก็บ** — success rate = success×100/lead (ใช้เมื่อ API ไม่ส่ง `successRate`) · funnel แท่ง = total×100/max · share = total×100/grand (source funnel ใช้ % จาก API) · ปิดสำเร็จ % = closed/total ปัด 1 ตำแหน่ง (เมื่อ API ไม่ส่ง) · pipeline หน้า n = ปีปัจจุบัน − (n−1)
- **datebasis** `contact` / `lead` / `wfs` (= `ggwprospect.contact_date` / `lead.txdate` / `workflowstep.txdate` แรก) · แท็บสถานะล็อก `contact` · customerGroup / statusByCustomer = contact+wfs · อื่น = contact+lead
- **ตัวกรอง** อยู่ใน `FILTERS` (หน่วยความจำ ไม่เก็บถาวร) · debounce 300 ms · โหลดเฉพาะแท็บที่เปิด · ทุกแท็บดึงใหม่ทุกครั้งที่เปิด · ช่วงวันที่รีเซ็ตทุกครั้งที่สลับแท็บ · `activity_group` ใช้ร่วมทุกแท็บ (เลือกแผนกแท็บหนึ่ง ติดไปอีกแท็บ)
- **แท็บ KPI-EventMovement** = ตารางเพิ่ม/แก้/ลบ EventMovement ในตาราง (ไม่ใช่กราฟ) · วันเป้าหมาย = วันเริ่ม + SLA ของระดับงาน (`Hour` / `Day` ตัวพิมพ์ตรง) · หลังค้นหา/กรองเหลือ 20 แถวไปหน้าถัดไปไม่ได้ · create ส่ง id/code/name · update ส่งแค่ name + PATCH
- **แท็บปฏิทิน** = ปฏิทินเดือน + รายการงาน · ดึง 20 รายการแรกทุกเดือน (เลื่อนเดือนไม่ดึงใหม่) · ปุ่มวัน/สัปดาห์/ปี และปุ่มลบไม่ทำงาน · ชื่อช่องสะกดผิดใน request (`user_ownser`, `stop_repat`)
- **สิทธิ์** — ไม่มีการตรวจ role / feature ในทั้ง 3 ไฟล์ · ขอบเขตข้อมูลมีแค่ `ggwBranch` ที่ส่งจากเบราว์เซอร์ · ผู้สร้าง / เวลาสร้างมาจาก client · ไม่มีการจัดการ 401 · ไม่มีการกันผลเก่าทับผลใหม่ (ยกเว้นกราฟ overview ที่มี AbortController)
- **ใช้ไม่ได้จริง** — modal ตัวกรอง (จังหวัด) เปิดไม่ได้ · ปุ่มเรียง 3 ปุ่ม + หัวตาราง popup + ช่องค้นหา popup ไม่มี handler · ตัวกรองฝั่ง client (`RAW_DATA = []`) ไม่มีผล

## สารบัญ

- [ส่วน 1 — markup + JS บรรทัด 1–2680 (โครงหน้า · ตัวกรอง · กราฟ overview · widget layout)](#part-1)
- [ส่วน 2 — JS 2680–4720 (renderer กราฟ · funnel · lead breakdown · pipeline · adapter `_sun*`)](#part-2)
- [ส่วน 3 — JS 4711–6100 (customer group · status by customer · popup · KPI สถานะ · ผลงานพนักงาน · ตาราง lead)](#part-3)
- [ส่วน 4 — JS 6096–7541 (สลับแท็บ · ตัวกรองวันที่ · timeline lead · โหลด iframe)](#part-4)
- [ส่วน 5 — `dashboard_kpi_frame.xhtml` (KPI-EventMovement)](#part-5)
- [ส่วน 6 — `dashboard_calendar_frame.xhtml` (ปฏิทิน + งาน)](#part-6)

---

<a id="part-1"></a>

## ส่วน 1

## dashboard_company.xhtml, lines 1–2680: page markup and the JS up to line 2680

**File:** `crm/web/pages/dashboard_company.xhtml`. Citations are `:<line>`.

**Summary of key findings**
- **Filter modal never opens.** The filter modal (`#filterModal`) cannot be opened: no element with id `openFilterModalBtn` exists in the markup (:2403). Province and the group pills can therefore never be changed.
- **Two lookups always fail.** Several helpers (`refreshMonthsDropdown`, `_dbSkel`) are declared inside a `try` block, so code outside cannot reach them. Their `typeof` checks fail silently.
- **Escaping bug.** Month labels are escaped with the wrong regex (:2340).
- **No permission gating.** There is no `commonBean.hasFeature` call and no `rendered=` attribute anywhere in the file. Data is scoped only by the session branch, which is also sent from the client as `ggwBranch`.
- **No filter persistence.** No localStorage, sessionStorage or cookie is used anywhere in the file. Only the widget layout is saved, on the server.

The "Lead" tab title row also has 8 `data-widget-id` cells that no code wires up (see H).

---

### Global variables / objects defined in scope

| Name | Line | Shape / value |
|---|---|---|
| `SUN_API` | :1090 | `'#{dashboardView.dashboardSunUrl}'`, the external SUN service base. Only used by the dead first `_sunEndpoint` (:3942), so it is effectively unused. |
| `DB_API_BASE` | :1092 | `'#{request.contextPath}/dashboard'` (BFF base) |
| `DB_GGWBRANCH` | :1099 | `'#{sessionScope.ss_branch_code}'` (branch code from the login session) |
| `_dbGgwbranchParam(url)` | :1118-1121 | Appends `?`/`&` + `ggwBranch=` + `encodeURIComponent(DB_GGWBRANCH \|\| 'all')` |
| `DBSUN_I18N` | :1126-1178 | 50 keys from `commonBean.msg["label.dbsun.*"]`: `all, year, loading, close, total, totalLeads, allData, days, rank1, sortDesc, sortAsc, colStep, colPending, colAvgPendingDays, colCompleted, colAvgCompletedDays, colContactDate, colCode, colName, colOwner, colCollectionDate, colGroup, colLatestStep, colLatestOwner, colLatestContact, colPosition, colDaysPending, country, occupation, movementtype, employee, searchWord, activityStep, month, source, groupStatus, province, customerName, totalData, noData`. `noData` uses `label.dashboard.no_data` (:1166). The rest: `leadsUnit, closed, totalPending, totalCompleted, avg, avgSla, avgSlaCompleted, loadingEmployeeData, pctOfTotal`. |
| `_sunUnwrap / _sxNum / _sxFmt` | :1186-1193 | Envelope unwrapper and number helpers (see C) |
| `SX.overview(resp)` | :1195-1221 | Raw overview-to-KPI transformer (see D) |
| `window.__apiLoadingPatched__` | :1231 | Guard flag for the fetch monkey-patch |
| `RAW_DATA` (let) | :1270 | `[]`, legacy and unused |
| `META` (let) | :1271 | `{years:["2026"], availableYears:["2026"], sourceColors:{}, generatedAt:<ISO now>}` |
| `INITIAL_ERROR` (let) | :1272 | `null` |
| `ECDATA` (const) | :1275-1285 | `trend, group, cs, topCountries, step, sourceFunnel, csFunnel, countryFunnel` come from EL `#{dashboardView.<x>Json}` (:1276-1283). `leadBreakdown:{}` (:1284). Shape hints from the log line: `trend.xAxis[]`, `cs.yAxis[]`, `topCountries.yAxis[]`, `sourceFunnel` is an array (:1306-1310). |
| `ECDATA4` (const) | :1288-1298 | Dropdown master data, each an array of `{value,label}` (:1287): `years, months, province, occupation, employee, country(countryMasterJson), chanel, activity_group, movementtype` |
| `FILTERS` (var) | :1300-1305 | `{year:'2026', month:'all', employee:'all', chanel:'all', country:'all', occupation:'all', province:'all', activity_group:'all', fromdate:'all', todate:'all', datebasis:'contact', movementtype:'all'}` |
| `window.*` functions | — | `_dbSyncMovementTypeUi` :1390 · `_dbRepopulateHeaderDropdowns` :1440 · `refreshAllChartsFromApi` :1693 · `loadWidgetLayout` :1934 · `toggleWidgetEditMode` :2057 · `cancelWidgetEditMode` :2082 · `saveWidgetLayout` :2092 · `fetchOverviewKpi` :2181 · `applyDashboardFilters` :2372 · `populateFilterModalDropdowns` :2430 · `syncFilterModalToFilters` :2465 |
| Local to the `bulletproofChartRender` IIFE, **not global** | :1314-2678 | `DD_API_MAP` :1330, `populateDropdown` :1342, `_applyChartData` :1629, `_updateKpiCard` :1772, `WIDGET_DEFAULTS` :1803, `_milestoneLayout` :1817, `WIDGET_LAYOUT_ENDPOINT` :1818, `MILESTONE_ICONS/ACCENTS` :2118-2123, `_renderMilestoneCards` :2124, `_ovKpiGen` :2179, `_dbSkel` :2274, `_showChartLoading` :2297, `refreshMonthsDropdown` :2315, `_parseMonthValue` :2597 |

Out-of-scope globals referenced here: `ECDATA2` :4087, `ECDATA3` :4093, `state` :2681, `echartsInstances` :3072, `escapeHtml` :2713, `showToast` :2731.

---

### A. Page structure (display order)

The file is a fragment. The parent `dashboard.xhtml` picks it by session `ss_branch_code` (:6-7). The root is `div.dbsun-root` (:9).

#### A.1 Header (`section.page-header-bar`, :21-191)

| Element | DOM id | Label | Fill |
|---|---|---|---|
| Global loading bar | `globalApiLoading` | — | Toggled by the patched `fetch` (:14-16, :1228-1265) |
| Page title | `dashTitle` | `label.dbsun.title` | static (:24) |
| Date-basis radios | `dbBasisGroup` | `label.dbsun.datebasis*` | See B (:33-46) |
| Year / month / date range / movement type | see B | | :50-123 |
| Source / group / occupation / country / employee | see B | | :126-186 |
| Hidden spans | `lastUpdated`, `totalRecords` | `label.dbsun.loading`, `—` | Kept for JS (:189-190). Written at :4136 and :4149 (out of scope). |

#### A.2 Filter modal `#filterModal` (:195-282)

This is a dialog titled `label.dbsun.search_filter`. It contains:
- selects `fmMonth`, `fmSource`, `fmEmployee`, `fmProvince`, `fmJob`, `fmCountry`
- group pills `#fmGroupPills`
- buttons `fmClearBtn` and `fmApplyBtn`

It is **unreachable**: see H1.

#### A.3 Tab nav (`nav.tab-nav-min`, :285-330)

Buttons appear in this order:

| # | data-tab | Label | Pane id | Pane line |
|---|---|---|---|---|
| 1 | `calendar` | `label.dbsun.tab_calendar` | `tabCalendar` | :988 |
| 2 | `kpi` | literal "KPI-EventMovement" | `tabKpi` | :1007 |
| 3 | `overview` (**default active**) | `label.dbsun.tab_overview` | `tabOverview` | :333 |
| 4 | `lead` | literal "Lead" | `tabLead` | :479 |
| 5 | `steps` | `label.dbsun.tab_steps` | `tabSteps` | :567 |
| 6 | `pipeline` | literal "Pipeline" | `tabPipeline` | :627 |
| 7 | `status` | `label.dbsun.tab_status` | `tabStatus` | :671 |
| 8 | `customerGroup` | `label.dbsun.tab_customer_group` | `tabCustomerGroup` | :820 |
| 9 | `statusByCustomer` | `label.dbsun.tab_status_customer` | `tabStatusByCustomer` | :897 |
| 10 | `table` | `label.dbsun.tab_all_leads` | `tabTable` | :766 |

Pane id is `'tab' + Capitalized(dataTab)` (:7063). Click binding is at :7382-7386 (out of scope).

#### A.4 Tab "Overview" (`#tabOverview`, :333-477)

- A hidden legacy filter bar (`display:none`, :336-344) holds `yearFilters, monthFilters, csFilters, sourceFilters, provinceFilter, jobFilter, groupFilters` for JS references.
- Widget edit toolbar (:349-357): `#btnWidgetEdit` "แก้ไข", and `#widgetEditActions` with "บันทึก" / "ยกเลิก" (hardcoded Thai). See E.
- **Zone A: KPI row `#kpiCardsRow`** (:360-386)

| Widget id | Wrapper id | Label | Value element | Initial EL | Live fill |
|---|---|---|---|---|---|
| `kpiTotal` | `kpiCardWrapTotal` | `kpi_total_leads` | `#kpiTotal`, sub `#kpiTotalSub` = `label.dbsun.all_data` | `#{dashboardView.kpiTotalFmt}` (:365) | overview `totalFmt` (:2237) |
| `ms:<label>` (0..N dynamic) | none (cards are direct children) | `milestones[i].label` | `.kpi-value` = total; `.kpi-sub` = percent + `pctOfTotal` | — | `_renderMilestoneCards` (:2124-2170), inserted before `#kpiCardWrapCountries` |
| `kpiCountries` | `kpiCardWrapCountries` | `kpi_repeat_customers` (icon fa-globe) | `#kpiCountries`; sub `#kpiTopCountry` = `rank1` + topCountry | `#{dashboardView.kpiCountries}`, `#{dashboardView.kpiTopCountry}` (:382-383) | overview `countries`, `topCountry` (:2238, :2247-2248) |

- **Zone B: `#overviewWidgetsGrid`** (:394-474)

| Widget id | Container | Title key / sub | Data | Chart type (renderer) |
|---|---|---|---|---|
| `chartTrend` (col-lg-8) | `#chartTrend` (:402) | `chart_daily_trend` | `ECDATA.trend`, chart `trend` | ECharts line, smooth (`renderTrendChart` :3097, :3116) |
| `chartGroup` (col-lg-4) | `#chartGroup` (:412) | `group_status` / `pct_share` | `ECDATA.group`, chart `group` | ECharts donut pie (:3129, :3152) |
| `chartCS` | `#chartCS` (:422) | `chart_leads_handled` (title and sub both) | `ECDATA.cs`, chart `cs` | ECharts bar (:3160, :3192) |
| `chartCountry` | `#chartCountry` (:432) | `chart_top10_branch` / `most_to_least` | `ECDATA.topCountries`, chart `topCountries` | ECharts bar (:3204, :3230) |
| `funnelSource` | `#funnelView` (:442), sub `#funnelSourceSub` (EL `sourceFunnelSubtitle`) | `funnel_source` | `ECDATA.sourceFunnel`, chart `sourceFunnel`, `resp.subtitle` | HTML funnel rows (`renderFunnel` :3627, `renderFunnelRows` :3596) |
| `chartStep` | `#chartStep` (:451) | `chart_top_steps` | `ECDATA.step`, chart `step` | ECharts bar (:3241, :3271) |
| `funnelCs` | `#funnelCsView` (:461), sub `#funnelCsSub` (EL `csFunnelSubtitle`) | `funnel_cs` | `ECDATA.csFunnel` | HTML funnel (:3659) |
| `funnelCountry` | `#funnelCountryView` (:471), sub `#funnelCountrySub` (EL `countryFunnelSubtitle`) | `funnel_branch` | `ECDATA.countryFunnel` | HTML funnel (:3665) |

Drilldown or click handlers for these charts are not in scope.

#### A.5 Tab "Lead" (`#tabLead`, `#leadWidgetsGrid`, :479-565)

All titles are hardcoded Thai with sub "Lead breakdown". All are filled from one response, `ECDATA.leadBreakdown` (chart-single `leadBreakdown` via `_dbReloadLeadBreakdown` :7343).

| data-widget-id | Chart div id | Title (literal) |
|---|---|---|
| leadBreakdownOccupation | chartLeadBreakdownOccupation (:488) | breakdown by occupation |
| leadBreakdownBusinessType | chartLeadBreakdownBusinessType (:498) | by business type |
| leadBreakdownDistrict | chartLeadBreakdownDistrict (:508) | by district |
| leadBreakdownChannel | chartLeadBreakdownChannel (:518) | by source |
| leadBreakdownTeam | chartLeadBreakdownTeam (:528) | by team |
| leadBreakdownSalePerson | chartLeadBreakdownSalePerson (:538) | by sale person |
| leadSuccessRateSalePerson | chartLeadSuccessRateSalePerson (:551), sub `#leadSuccessRateSalePersonSub` | "Success Rate by salesperson" |
| leadSuccessRateTeam | chartLeadSuccessRateTeam (:561), sub `#leadSuccessRateTeamSub` | "Success Rate by sales team" |

The success-rate subs are filled with totalLead/totalSuccess/totalLost by `renderLeadSuccessRate` (:541-543, :3489).

#### A.6 Tab "Steps" (`#tabSteps`, :567-624)

- Hidden legacy filter bar (:570-602).
- Intro texts: `by_group`, `latest_step_per_group`, `steps_subtitle` (:609-615).
- `#groupPanelsContainer` (:622) is built dynamically from activitygroup data (:621). Rendering is out of scope (:6304).

#### A.7 Tab "Pipeline" (`#tabPipeline`, :627-668)

- Intro: `pipeline_by_month`, `monthly_pending_leads`, and the subtitle prefix/bold/suffix (:634-638).
- `table#pipelineTable`: head row `#pipelineHeadRow` with fixed `month` and `total` columns (:649-652). Further columns are added dynamically.
- `#pipelineBody` starts with a skeleton (:654-658). `#pipelineFoot` (:660).
- `#pipelinePagination` nav (:665). Comment: buttons 1-10 send a `page` param (:664).

#### A.8 Tab "Status" (`#tabStatus`, :671-763)

- Scoped CSS for the `.status-block-toggle` switch (:676-685).
- `#statusKPIs` is filled dynamically (:689; rendered at :5494 from `ECDATA3.statusKpis`).
- Panel `employee_performance_table`:
  - Toggle `#statusIncludeBlockedToggle` "สถานะ block" (:706-710) sends `includeBlocked` to `/employee_performance*` (:699-701).
  - Hidden `#statusDeptSelect` plus button widget `#statusDeptBtn`/`#statusDeptMenu` (:718-734).
  - Sort toggle `#statusSortBtn`/`#statusSortIcon`/`#statusSortLabel` (:735-738).
- `table#statusTable`, 8 columns: `col_step`, `kpi_total_leads`, `col_pending`, "avg pending days" (literal), "pending (SLA)" (literal), `col_completed`, "avg completion days" (literal), "completed (SLA)" (literal) (:746-753). Body `#statusBody` (:756).

#### A.9 Tab "All leads" (`#tabTable`, :766-817)

- Search: `#leadsSearchInput` (Enter key) and `#leadsSearchBtn` both call `applyLeadsSearch()` (:779-782). The label is `#leadsTotalLabel` (:788).
- `table#leadsTable`, 13 columns: `col_contact_date, col_code, col_name, country, occupation, source, col_owner, col_collection_date, col_group, col_latest_step, col_latest_owner, col_latest_contact, col_position` (:796-808).
- Body `#leadsTableBody`; pagination `#leadsTablePagination` (:811, :815).

#### A.10 Tab "Customers by step group" (`#tabCustomerGroup`, :820-894)

- Search `#customerGroupSearchInput` / `#customerGroupSearchBtn` calls `applyCustomerGroupSearch()` (:843-846).
- Hidden `#cgDeptSelect` plus widget `#cgDeptBtn`/`#cgDeptMenu` (:851-869).
- Sort `#cgSortBtn` (:870-873). Total label `#customerGroupTotalLabel` (`total_data`) (:874).
- `table#customerGroupTable` with dynamic head `#customerGroupHead` (first column `customer_name`), body `#customerGroupBody` (skeleton), and pagination `#customerGroupPagination` (:878-891).

#### A.11 Tab "Status by customer" (`#tabStatusByCustomer`, :897-983)

- Search `#statusByCustomerSearchInput`/`Btn` calls `applyStatusByCustomerSearch()` (:919-922).
- Hidden `#sbcDeptSelect` plus widget `#sbcDeptBtn`/`#sbcDeptMenu` (:927-945).
- Multi-select step dropdown `#sbcStepBtn`/`#sbcStepMenu` (:950-958).
- Sort `#sbcSortBtn` (:959-962). Total `#statusByCustomerTotalLabel` (:963).
- `table#statusByCustomerTable`, head `#statusByCustomerHead`, body `#statusByCustomerBody`, pagination `#statusByCustomerPagination` (:967-980).

#### A.12 Tabs "Calendar" and "KPI" (iframes)

- **Calendar:** `#calendarFrame` (src `about:blank`) with loading overlay `#calendarFrameLoading` (:988-1001). It is loaded via `srcdoc` with `dashboard_calendar_frame.xhtml` because the server sends `X-Frame-Options: DENY` (:985-987).
- **KPI:** `#kpiFrame` and `#kpiFrameLoading` (:1007-1018) use `dashboard_kpi_frame.xhtml`. The `__GOLDAPI__` placeholder is replaced before the frame content is set (:1003-1006).
- Both frames are sized `height: calc(100vh - 200px); min-height: 680px` (:999, :1016).

#### A.13 Shared popup `#pipelineModal` (:1028-1074)

- Used by three places: Pipeline month/group, Status "pending", Status "completed" (:1022-1023).
- Header `#pipelineModalTitle` (`list_title`) and `#pipelineModalSub`. Search `#pipelineModalSearch` (`search_name_code_step`) (:1033-1043).
- `table#pipelineListTable` has 9 sortable `th[data-sort-key][data-sort-type]`:

| sort-key | type |
|---|---|
| code | string |
| name | string |
| step | string |
| daysInStep | number |
| assignedTo | string |
| occupation | string |
| country | string |
| date | date |
| lastContactDate | date |

(:1054-1062)
- Body `#pipelineListBody` (:1065). Hidden legacy `ul#pipelineList` (:1069). Pagination `#pipelineModalPagination` (:1072).
- The "days" column switches between `daysPending`, `daysToComplete` and `daysInStep` depending on which popup opened it (:1026-1027).

#### A.14 Toast `#toast` (:1077)

`role=status`, `aria-live=polite`.

---

### B. Filter controls

**How filters reach the API.** Every change writes to `FILTERS`. The debounced dispatcher `_dbApplyFilterChange()` (300 ms, :6486-6489) then reloads the active tab only (:6491-6512):

| Active tab | Reload call |
|---|---|
| overview | `refreshAllChartsFromApi` + `fetchOverviewKpi` |
| lead | `_dbReloadLeadBreakdown` |
| steps | `_dbReloadGroupPanels` |
| customerGroup / statusByCustomer | `_refreshCustomerGroupIfActive` |
| table | `fetchLeadsPage(1)` |
| status | `_refreshStatusIfActive` |
| pipeline | `fetchPipelinePage(1)` |

**Persistence:** none. There is no localStorage, sessionStorage or cookie in the whole file (grep). Filters reset on reload. Switching tabs keeps filters (:7075-7077).

#### B.1 Filter table

| Control | DOM id / data-dd-type | Default | Option source | FILTERS key → URL param | Notes |
|---|---|---|---|---|---|
| Date basis radio | `input[name=dbDateBasis]` in `#dbBasisGroup` | `contact` (:35, :1304) | static: `contact` / `lead` / `wfs` (:34-45) | `datebasis` → `datebasis` | contact = prospect contact date, lead = lead txdate, wfs = workflowstep txdate (:27). Locked and forced to `contact` on tab `status` (`DB_BASIS_LOCKED_TABS` :6451, :6541-6545). Shows contact+wfs on customerGroup/statusByCustomer and contact+lead elsewhere (:28-30, :6452, :6547-6548). Bound at :6714-6720. |
| Year | `#yearPillBtn` / `#yearPillMenu`, type `year` | `FILTERS.year='2026'` (:1301); label "Year `<span id=heroYear>2026</span>`" (:54) | `ECDATA4.years` (DD_API_MAP :1331) plus "all" | `year` → `year` | Non-`all` value triggers `refreshMonthsDropdown(year)` (:1587-1589) and `_dbSyncDateBounds(true)` (:1592-1595). |
| Month | `#monthDropdownBtn` / `#monthDropdownMenu`, type `month` | `all` | `ECDATA4.months`, rebuilt by `/months` (:2315-2361) | `month` → `month` (`"1".."12"` or `all`, per comment :2314) | Change syncs the date bounds (:1592). |
| Date range | text `#hdrFromDate`, `#hdrToDate`; pickers `#hdrFromDateNative`, `#hdrToDateNative`; buttons `#hdrFromDateCal`, `#hdrToDateCal` | Year set: Jan 1 – Dec 31 of that year. Year `all`: disabled and `'all'`. | — | `fromdate`, `todate` → same names, `YYYY-MM-DD` or `all` | Display is DD/MM/YYYY (:82-84). Bounds come from year+month (:79-81, :6612-6672). Typed values are clamped and swapped if out of order (:6676-6707). |
| Movement type | `#hdrMovementTypeBtn` / `#hdrMovementTypeMenu`, type `movementtype` | **First non-"all" item** until the user chooses (:1390-1435) | `ECDATA4.movementtype` | `movementtype` → `movementtype` | User choice is remembered in `wrap.dataset.userSet='1'` (:1577). Comment says it is shown on steps/customerGroup/statusByCustomer only (:113, CSS not in file). |
| Source | `#sourceDropdownBtn` / `#sourceDropdownMenu`, type `source` | `all` | `ECDATA4.chanel` | `chanel` → `chanel` (:1332) | |
| Group status | `#groupDropdownBtn` / `#groupDropdownMenu`, type `group` | `all` | `ECDATA4.activity_group` | `activity_group` → **`activitygroup`** (:1709, :2187) | Hidden on customerGroup/statusByCustomer (:7070-7073). |
| Occupation | `#hdrOccupationBtn` / `#hdrOccupationMenu` | `all` | `ECDATA4.occupation` | `occupation` → `occupation` | |
| Country | `#hdrCountryBtn` / `#hdrCountryMenu` | `all` | `ECDATA4.country` | `country` → `country` | |
| Employee (multi) | `#hdrEmployeeBtn` / `#hdrEmployeeMenu` | `all` | `ECDATA4.employee`; menu built with a search box (:1352-1359, :6781) | `employee` → `employee` = `all` or CSV `A,B,C` (:6802-6821) | Renamed from `cs` (:175). Label shows "employee" for none, the name for one, or "employee (N)" for several (:6824-6832). Search matches label or code (:6835-6844). |
| Province | modal `#fmProvince` only | `all` | `ECDATA4.province`; hardcoded fallback of 5 options (:252-259) | `province` → `province` | No header control exists, and the modal is unreachable (H1). |
| Modal month | `#fmMonth` | `all` | `ECDATA4.months`; hardcoded `2026-05`..`2026-01` fallback (:209-216) | `month` via `_parseMonthValue` (:2552) | |
| Modal group pills | `#fmGroupPills` | `all` | hardcoded CS/PLS/LS/LE (:235-239) | `activity_group` (:2567-2568) | |
| Dept (Status tab) | `#statusDeptSelect` (hidden) + `statusdept` widget | `CS` (first option) | hardcoded 7 options CS, AN, PLS, LS, FI, LE, CRM (:719-725), replaced from `ECDATA4.activity_group` (:713-717, `_populateDeptSelect` :7460) | Handled out of scope | The widget click sets the select value and dispatches `change` (:1489-1510). |
| Dept (CustomerGroup) | `#cgDeptSelect` + `cgdept` | `CS` | same (:851-859) | out of scope | :1502 |
| Dept (StatusByCustomer) | `#sbcDeptSelect` + `sbcdept` | `CS` | same (:927-935) | out of scope | :1502 |
| Step (multi) | `#sbcStepBtn` / `#sbcStepMenu`, type `sbcstep` | `all` | `GET /dashboard/masterdata-activitystep?activitygroup={dept}` (:946-949) | `_sbcStepSel` → `activitystep=all` or CSV (:1517, :6852) | Reuses `_dbEmployeeToggle` (:1517). Triggers the dispatcher (:1522). |
| Include blocked | `#statusIncludeBlockedToggle` | unchecked (false) | — | `includeBlocked` (:699-701) | Bound out of scope |
| Searches | `#leadsSearchInput`, `#customerGroupSearchInput`, `#statusByCustomerSearchInput`, `#pipelineModalSearch` | empty | — | out of scope | Enter or button (:781-782, :845-846, :921-922) |
| Sort toggles | `#statusSortBtn`, `#cgSortBtn`, `#sbcSortBtn` | `sort_desc` | — | out of scope | :735, :870, :959 |
| Branch | none (session) | `ss_branch_code`, else `'all'` | `#{sessionScope.ss_branch_code}` (:1099) | `ggwBranch` on every BFF call except widget-layout (:1118-1121) | Param name history: branch → ggwbranch → ggwBranch (:1097). The server treats the session as the source of truth (comment :1117, unverified). |

#### B.2 Query-string encoding

- `refreshAllChartsFromApi` (:1705-1713) and `fetchOverviewKpi` (:2184-2190) iterate `for (k in FILTERS)`:
  - each pair is `paramName=encodeURIComponent(FILTERS[k] || 'all')`
  - `activity_group` is renamed to `activitygroup`
  - order follows the FILTERS declaration: `year, month, employee, chanel, country, occupation, province, activitygroup, fromdate, todate, datebasis, movementtype`
  - `&ggwBranch=` is appended last.
- `applyDashboardFilters` (fallback, :2372-2380) uses the raw key `activity_group`, applies no `||'all'` default, and navigates to `location.pathname?...`.

#### B.3 Header dropdown behaviour (:1449-1613)

- Click on the button: closes all other open menus and toggles `.show`, `.is-open`, `.hdr-dd-open` and `aria-expanded` (:1458-1478). A click outside closes all menus (:2383-2397).
- Item clicks use event delegation on the menu container, because the menu `innerHTML` is rebuilt (:1481-1485).
- Single-select item flow: mark active, add a check icon, set the label (choosing "all" restores the default label from `defaultLabels`, :1562-1563), close the menu, set `FILTERS[filterKey]`, run the year/month side effects, then call `_dbApplyFilterChange()` (:1541-1611).

---

### C. Client-side calculations in scope

| # | Expression (line) | Purpose |
|---|---|---|
| 1 | `(x==null \|\| isNaN(x)) ? 0 : Number(x)` (:1192) | `_sxNum`: null/NaN become 0 |
| 2 | `Number(n\|\|0).toLocaleString('en-US')` (:1193) | `_sxFmt`: thousands separator "," (used for totalFmt, closedFmt, csCloseFmt) |
| 3 | `if(!closedPct && total>0) closedPct = Math.round(closed/total*1000)/10` (:1203) | Close-success % fallback, 1 decimal. Used only when the API percent is 0 or missing. |
| 4 | `closedPctFmt: String(closedPct)`, `avgDaysFmt: String(avgDays)` (:1214-1215) | No rounding or locale formatting |
| 5 | `Number(resp.closed\|\|0)`, `Number(resp.csClose\|\|0)`, `Number(resp.avgDays\|\|0)` (:2215-2217) | Pre-shaped overview path |
| 6 | `String(data.countries \|\| 0)` (:2238; also :1668) | `#kpiCountries`, raw (no thousands separator) |
| 7 | `DBSUN_I18N.rank1 + ' ' + topCountry` (:2248; :1672) | `#kpiTopCountry`, only if `topCountry` is truthy |
| 8 | `m.total != null ? m.total : 0`; `m.percent != null ? m.percent : 0` (:2142-2143) | Milestone values shown raw via `String()`, with no number formatting (:2155-2156) |
| 9 | `String(percent) + DBSUN_I18N.pctOfTotal` (:2156) | e.g. "0% of total" (the "%" comes from the bundle per comments :1176, :1783, unverified) |
| 10 | `MILESTONE_ACCENTS[idx % 3]`, `MILESTONE_ICONS[idx % 5]` (:2144-2145) | Accent cycle `--c3`, `--c5`, `--c2` (:2119-2123). Icons: check-double, check, hourglass-half, chart-line, star (:2118). |
| 11 | `'delay-' + Math.min(idx + 2, 4)` (:2148) | Fade-in animation class |
| 12 | `rawLabel !== '' ? rawLabel : ('milestone-' + idx)` (:2141) | Empty-label guard |
| 13 | `_getMilestoneEntry(label, 1 + idx)` (:2146) | Default milestone order 1+idx (kpiTotal=0, kpiCountries=9999 at :1804-1805) |
| 14 | `items.sort((a,b)=>order(a)-order(b))` (:1891, :1902) | Widget order ascending |
| 15 | `(ev.clientX - rect.left) < (rect.width / 2)` (:1991) | Drop before or after the target (horizontal half) |
| 16 | `forEach((el, idx) => _widgetOrderSet(id, idx))` (:1994-1996) | Reindex order 0..n from the DOM after a drop |
| 17 | `_inFlightCount = Math.max(0, _inFlightCount - 1)` (:1258) | Fetch counter for the loading bar |
| 18 | `_refreshChartsCompleted >= _refreshChartsTotal` (:1762) | All-charts-done check (total = 8, :1722) |
| 19 | `/^\d{4}-(\d{1,2})$/` → `String(parseInt(m[1],10))`; else `parseInt` 1–12 → `String(n)`; else passthrough (:2597-2606) | `_parseMonthValue` ("2026-05" → "5") |
| 20 | `textContent.trim().replace(/\s+/g,' ')` (:1427, :1496, :1565) | Button label from the chosen item |
| 21 | Skeleton bar widths 38%, flex:1, 82%, 60% (:2284-2288) | Visual only |

There are **no** colour thresholds, top-N or data sorting in scope. Top-10 and other sorting live in the renderers or the server (out of scope).

---

### D. Fetch calls in scope

All in-scope fetches send `Accept: application/json`. None passes a `credentials` option, so the browser default applies (same-origin cookie; unverified). `_sunEndpoint` resolves to the later definition at :7273 (proxy).

| # | Method + URL | Params / body | Response used | Maps to | Errors |
|---|---|---|---|---|---|
| D1 | `GET {ctx}/dashboard/chart-single?chart={trend\|group\|cs\|topCountries\|sourceFunnel\|step\|csFunnel\|countryFunnel}&<FILTERS qs>&ggwBranch=` (:1733-1735) | 8 parallel requests sharing an `AbortController` signal (:1699-1700, :1720-1721) | `resp.data` is the chart payload; `resp.subtitle` the funnel subtitle; `resp.error` is a server error (:1746-1752) | `_applyChartData` stores into `ECDATA.<name>` and calls the renderer (:1629-1673). Funnel subtitles go to `#funnelSourceSub`, `#funnelCsSub`, `#funnelCountrySub` (:1647, :1654, :1658). | Non-OK throws `HTTP n` and logs to console. `AbortError` is silent (:1755). A stale generation is dropped (:1741, :1760). No retry, no toast. |
| D2 | `GET {ctx}/dashboard/api/v1/sundashboard/overview?<FILTERS qs>&ggwBranch=` (:2195 → :7280) | — | Raw envelope (`result` or `alllead` present) goes through `SX.overview` (:2213). Otherwise pre-shaped `{total,totalFmt,closed,closedFmt,closedPct,closedPctFmt,avgDays,avgDaysFmt,countries,topCountry,csClose,csCloseFmt,milestones[]}`, with `milestones` read from `resp.milestones` or the unwrapped `r.milestones` (:2214-2229). | `totalFmt` → `#kpiTotal`; `countries` → `#kpiCountries`; `topCountry` → `#kpiTopCountry`; `milestones[{label,total,percent}]` → dynamic cards. `closed*`, `avgDays*`, `csClose*` are computed but **not displayed**. | Generation guard `_ovKpiGen` (:2183, :2232). Console only. |
| D2a | Raw SX mapping (:1198-1219) | — | `alllead.total`, `close_success.total`, `close_success.percent`, `avgDaysToClose.total`, `country.countryCount`, `country.topCountry`, `cs_close.total`, `milestones` | same as D2 | `_sunUnwrap` returns `result ?? data ?? resp` (:1186-1191) |
| D3 | `GET {ctx}/dashboard/widget-layout?page=overview` (:1818, :1935) | **no ggwBranch** | `{widgets:[{id,visible,order}]}` (:1938-1952) | Layout store | Non-OK is treated as `{widgets:[]}` (:1936). On catch, defaults are applied (:1956-1958). |
| D4 | `POST` same URL (:2101-2105) | `Content-Type: application/json`, body `{widgets:[{id,visible,order}]}` | `{ok:true}` expected (:2108) | — | Console only. Edit mode exits regardless (:2115). |
| D5 | `GET {ctx}/dashboard/months?year={y}&ggwBranch=` (:2318) | — | Array `[{value,label}]` (:2314, :2326) | Rebuilds `ECDATA4.months` and `#monthDropdownMenu`, resets month to `all`, syncs date bounds (:2327-2359) | Non-array warns; errors to console |
| D6 | (fallback) `location.href = pathname?k=v...` (:2377-2379) | FILTERS raw | full page reload | — | Used only if `refreshAllChartsFromApi` is missing |

Feeding this scope from outside (one-liners):
- `GET {ctx}/dashboard/masterdata-all?ggwBranch=` (:3882) overwrites non-empty `ECDATA4` keys, then calls `_dbRepopulateHeaderDropdowns()`, `populateFilterModalDropdowns()` and `_dbRepopulateDeptSelects()` (:3891-3909).
- The initial load is `_dbFireInitialLoad` (:3867-3876) → D1 + D2 + D3. It runs after masterdata resolves, with a 3 s safety timeout (:3811-3825).

---

### E. Widget layout feature (Overview tab only)

**Endpoint:** `DB_API_BASE + '/widget-layout?page=overview'` (:1818). The page key is `overview` only.

**Per user?** A comment says it is saved per employeeId as a JSON file by `DashboardWidgetLayoutServlet.java`, not in the DB (:1790-1792). This is **(unverified)**: no server code is in scope. The request carries no user, branch or ggwBranch id, so identity comes from the session (inferred).

**Defaults** (`WIDGET_DEFAULTS`, :1803-1814):

| Widget id | Zone | Order |
|---|---|---|
| kpiTotal | a | 0 |
| kpiCountries | a | 9999 (always last) |
| chartTrend | b | 0 |
| chartGroup | b | 1 |
| chartCS | b | 2 |
| chartCountry | b | 3 |
| funnelSource | b | 4 |
| chartStep | b | 5 |
| funnelCs | b | 6 |
| funnelCountry | b | 7 |

All default to visible.

**Milestone entries:**
- Stored separately in `_milestoneLayout{label:{order,visible}}` (:1817).
- Widget id is `"ms:" + label` (:1825-1826, :2149). The label is the only stable key because `milestones[]` has no id (:1795-1796).
- First seen: order `1+idx`, visible true (:2146, :1827-1832).
- From the server: missing `order` defaults to 1, missing `visible` to true (:1942-1945).

**Load (`loadWidgetLayout`, :1934-1960):**
- Merges the server values over the defaults. Unknown fixed ids are ignored (:1948).
- Only `boolean` visible and `number` order values are accepted (:1950-1951).
- Then calls `applyWidgetLayoutToDom()`, which re-orders and shows/hides both zones (:1921-1929, :1880-1909) and resizes ECharts on the next tick (:1925, :1911-1919).

**Save (`saveWidgetLayout`, :2092-2116):**
- Sends all 10 fixed widgets plus every known milestone label. `zone` is not sent (:2093-2100).
- There is no resize or size field; S/M/L was removed (:1790, :1798).

**Edit mode UX:**

| Step | Behaviour |
|---|---|
| Enter | `#btnWidgetEdit` → `toggleWidgetEditMode` (:2057-2068): snapshot state (:1850-1861), add `.dash-edit-mode` to `.dbsun-root`, hide the edit button, show `#widgetEditActions`, render overlays |
| Overlays | Each direct `[data-widget-id]` child of `#kpiCardsRow` and `#overviewWidgetsGrid` gets `draggable=true` and a `.widget-edit-overlay` with a drag handle (title "drag to swap") and an eye button (title "hide/show") (:2012-2041). DnD listeners are bound once per node (`dataset.dndBound`, :2021-2028). |
| Hidden widgets | Shown dimmed with `.widget-hidden-preview` while editing; really hidden with `hidden` otherwise (:1865-1874) |
| Drag | Native HTML5. Only within the same parent, so no cross-zone moves (:1988). Uses element references because Thai labels in ids would need escaping (:1963-1967). |
| Eye button | Toggles visible and re-applies (:2005-2008) |
| Cancel | Restores the snapshot and exits (:2082-2090) |
| Exit | Removes overlays and `draggable` and re-applies (:2048-2054, :2070-2080) |
| Re-render during edit | Re-binds overlays when milestones re-render mid-edit (:1928, :2165) |

---

### F. Loading, caching, progressive rendering and errors

**Global loading bar (:1228-1265)**
- `window.fetch` is monkey-patched once (`__apiLoadingPatched__`). An in-flight counter adds `.is-loading` and `aria-hidden=false` on `#globalApiLoading`.
- Hiding is debounced by **180 ms** (:1245-1248). The comment says 200 ms (:12-13).

**Progressive charts**
- No `Promise.all` is used. Each chart renders when its response arrives (:1615-1617, :1727-1728).
- Skeletons: `_showChartLoading(true)` adds a `.db-skel-overlay` on the 5 EC chart wrappers and 3 funnel divs and the `kpi-skel` class on `kpiTotal`, `kpiCountries` and `kpiTopCountry` (:2297-2310).
- Each EC chart's skeleton is removed as soon as its data arrives (:1678-1683). Funnel overlays are cleared by their own `innerHTML` reset (:1682).
- `_showChartLoading(false)` runs once all 8 complete, as a safety net (:1762-1764).

**KPI dimming**
- `fetchOverviewKpi` adds `kpi-skel` (:2199-2202) and removes it in a final `then` (:2254-2259).
- `_updateKpiCard` removes it per card (:1772-1778).

**Static skeletons** in the markup: `#pipelineBody`, `#customerGroupBody`, `#statusByCustomerBody` (:655-658, :883-886, :972-975).

**Iframes:** placeholders `#calendarFrameLoading` and `#kpiFrameLoading` (:992-997, :1009-1014).

**Concurrency control**
- Charts: generation counter plus `AbortController`. A filter change mid-load aborts the old set (:1686-1700).
- Overview: generation counter only (:2179-2183).
- Filter changes: debounced 300 ms (out of scope, :6486).

**Caching and retry:** no client cache and no retries. The server-side masterdata cache of 30 s is mentioned in a comment only (:3861).

**Render lifecycle (:2646-2678)**
- `fireOnce()` runs on DOMContentLoaded, or `setTimeout 0` if already loaded.
- `resizeAllAfterLoad()` runs 100 ms after `window.load`.
- A final fallback after 1500 ms runs both. The `_fireRenderDone` guard prevents double rendering.

**Errors shown to users:** none in scope. Every failure goes to `console.error` or `console.warn`. `#toast` and `showToast` (:2731) are not called in scope.

**401 / auth-expired:** there is no handling anywhere in the file (grep finds no `401`). An expired session would surface as `HTTP 401` thrown or a JSON parse error, logged to console only (inferred).

**Modal close:** the X button and backdrop (`[data-pipeline-close]`) call `closePipelineModal()` (:2612-2618, defined :6271). Escape closes the pipeline modal, the "changelog" and the filter modal (:2628-2641).

---

### G. Permissions and EL beans

- **No `commonBean.hasFeature(...)`, no `rendered=`, and no role names** appear anywhere in the file (grep). Every tab, including KPI-EventMovement, is shown to all users (:292-293).
- Scoping is by session branch only: `#{sessionScope.ss_branch_code}` (:1099), sent as `ggwBranch`, with `'all'` when empty (:1120). An empty value can mean no branch filtering (comment :1115-1116). For a rebuild this must be server-enforced, not client-supplied.

**EL beans and properties used**

| Bean | Properties |
|---|---|
| `commonBean` | `.msg[...]`, the i18n map (`label.dbsun.*` plus `label.dashboard.no_data`) |
| `dashboardView` | `kpiTotalFmt` :365, `kpiCountries` :382, `kpiTopCountry` :383, `sourceFunnelSubtitle` :440, `csFunnelSubtitle` :459, `countryFunnelSubtitle` :469, `dashboardSunUrl` :1090, `trendJson` / `groupJson` / `csJson` / `topCountriesJson` / `stepJson` / `sourceFunnelJson` / `csFunnelJson` / `countryFunnelJson` :1276-1283, `yearsJson` / `monthsJson` / `provinceJson` / `occupationJson` / `employeeJson` / `countryMasterJson` / `chanelJson` / `activityGroupJson` / `movementtypeJson` :1289-1297 |
| `request` | `.contextPath` (:1092) |
| `sessionScope` | `.ss_branch_code` (:1099) |

The `ECDATA4` EL data is an `@ApplicationScoped` snapshot loaded once at startup (comment :3859). That is why `/masterdata-all` re-fetches it on each page load.

---

### H. Bugs and oddities

1. **Filter modal unreachable.** JS binds `#openFilterModalBtn` (:2403-2421), but no such element exists in the markup. This leaves the whole modal (:195-282), `fmApplyBtn` (:2544-2591), `_parseMonthValue` and the pill logic effectively dead. `FILTERS.province` has no other control, so it is always `all` (inferred).
2. **Phantom changelog modal.** `closeChangelog` is called (:2624, :2633) but defined nowhere, and no `[data-close-modal]` element exists (:2620).
3. **Duplicate `_sunEndpoint`.** The definitions at :3942 and :7273 conflict; the later one wins by hoisting (:3939-3941). `SUN_API` is therefore unused. The comment at :2191 ("direct to SUN_API") is wrong: the call goes through the proxy.
4. **Block-scoped function declarations** inside the `try` in `fireRender` are not global, so outside `typeof` checks silently no-op:
   - `refreshMonthsDropdown` from `loadYear` (:2860) and `initDashboard` (:3789). The initial months fetch for 2026 likely never runs (inferred).
   - `_dbSkel` from `_dbReloadLeadBreakdown` (:7345, :7353, :7358). Lead-tab skeletons never show (inferred).
5. **Unreachable branches.** `_applyChartData` has `kpi` and `leadBreakdown` branches (:1659-1673), but its only caller (:1752) uses a chart list without them (:1720-1721).
6. **Escaping bug.** `refreshMonthsDropdown` escapes with the literal regex `/&lt;/g` → `'&amp;lt;'` (:2340). Inside CDATA this does not escape `<`/`>`, unlike :1368 and :2452.
7. **Year "all" label.** Choosing "all" restores the label hardcoded to "Year 2026" (:1562).
8. **Active item ignores FILTERS.** `populateDropdown` always marks "all" active (:1362). The year menu shows "all" while `FILTERS.year='2026'` (:58, :1301). After the masterdata repopulate, checkmarks stop matching FILTERS for every dropdown except movementtype (resynced :1390-1435) and employee.
9. **Year-change race.** The month reset to `all` happens in the async `/months` callback (:2354) after a 300 ms debounced refetch may already have used the old month. There is no refetch after the reset (:2353-2360) (inferred race).
10. **Widget layout skips ggwBranch.** It is the only in-scope call without `ggwBranch` (:1818), despite comments claiming all endpoints add it (:1108-1117).
11. **Save failure is invisible.** It is logged to console only, edit mode exits, and the unsaved layout stays on screen (:2106-2115).
12. **Duplicate milestone labels collide** on the same `ms:` id and layout entry. Only empty labels are guarded (:2140-2149).
13. **Inconsistent param name.** `applyDashboardFilters` emits `activity_group` (no rename, no `'all'` default) (:2375), while other calls use `activitygroup` (:1709, :2187).
14. **Extra filter keys.** `loadYear` (out of scope) adds `FILTERS.source` and `FILTERS.group` (:2844-2845). The `for…in` serializers then send extra `source=` and `group=` params (:1706-1711, :2185-2190).
15. **Comment and code mismatches:**
    - hide debounce 200 vs 180 ms (:13 vs :1248)
    - "keep rule 0 → '-'" is not implemented (:2211)
    - "size" is still mentioned (:3874)
    - "4 dept KPI cards" vs "5 equal columns" (:687-688)
    - movementtype visibility: 3 tabs (:113) vs "steps only" (:7068)
16. **Final-then cleanup.** `fetchOverviewKpi`'s final `then` removes `kpi-skel` without a generation check (:2254-2259). `_showChartLoading(false)` also clears KPI skeletons while the overview may still be loading (:2306-2309).
17. **Lead grid not wired.** The Lead tab cells carry `data-widget-id`/`widget-cell` (:481-561), but no layout code handles `#leadWidgetsGrid`. The edit toolbar exists only in Overview (:349).
18. **Hardcoded strings bypass i18n:**
    - Lead tab titles (:485-558)
    - edit toolbar (:351-355) and overlay titles (:2033-2034)
    - Status headers "avg pending days" / "pending (SLA)" / "avg completion days" / "completed (SLA)" (:749-753) and "สถานะ block" (:709)
    - "Employee" in the modal (:245)
    - legacy filter bars (:336-344, :571-601)
    - tab labels "KPI-EventMovement", "Lead", "Pipeline" (:296, :304, :312)
    - English dept names (:719-725, :852-858, :928-934)
19. **Semantic drift in labels and ids:**
    - `kpiCountries` card (globe icon, countries count) is labelled `kpi_repeat_customers` (:378-383).
    - `chartCountry` is titled `chart_top10_branch` but its aria is `aria_top_countries` (:429-432).
    - `funnelCountry` is titled `funnel_branch` but its aria is `aria_country_funnel` (:468-471).
    - `chartCS` uses the same key for title and sub (:419-420).
20. **Colspan mismatches.** The pipeline skeleton uses `colspan=7` with 2 static header columns (:650-655). A commented status placeholder uses `colspan=6` for 8 columns (:757).
21. **Hardcoded fallbacks and years.**
    - Modal fallbacks: months `2026-05`..`2026-01` (:211-215), 6 source labels (:222-227), 5 provinces (:254-258).
    - Group pills: CS/PLS/LS/LE only, not from master data and missing AN/FI/CRM (:236-239).
    - The default year 2026 is hardcoded, not the current year (:54, :1271, :1301).
22. **Top-level log can crash the script.** It dereferences `ECDATA.trend.xAxis`, `cs.yAxis`, `topCountries.yAxis` and `sourceFunnel.length` (:1306-1310). If the EL emits `null`, this throws and halts the rest of the script, including the render IIFE (unverified).
23. **Unescaped EL in JS strings.** EL values are emitted inside single-quoted JS strings with no JS escaping (:1090, :1092, :1099, :1127-1177). An apostrophe in a translation would break the script (unverified).
24. **Unused variables:** `existingCheck` (:1545); `RAW_DATA` / `META` are legacy (:1270-1271).
25. **Wording.** The "kpi" tab label is the literal "KPI-EventMovement" (:296); the comment says it matches `dashboard_gold.xhtml` (:293).

---

<a id="part-2"></a>

## ส่วน 2

I read all of JS lines 2680–4720 and checked the markup and other code only to resolve DOM ids, globals and callers. No files were changed.

**Citation convention:** `L1234` means `crm/web/pages/dashboard_company.xhtml:1234`.

### 0. Context and globals (one line each)

| Global | Where defined | Note |
|---|---|---|
| `SUN_API` | L1090 | Comes from the server-side config value `dashboardView.dashboardSunUrl`. It holds the external service's absolute URL; the value is not copied here. |
| `DB_API_BASE` | L1092 | `'#{request.contextPath}/dashboard'`, so every BFF call becomes `<ctx>/dashboard/...`. |
| `DB_GGWBRANCH` | L1099 | The session attribute `ss_branch_code`. |
| `_dbGgwbranchParam(url)` | L1118-1121 | Appends `?` or `&` plus `ggwBranch=<encodeURIComponent(DB_GGWBRANCH or 'all')>`. |
| `DBSUN_I18N` | L1126-1178 | i18n strings taken from the bundle (`label.dbsun.*`, plus `noData` = `label.dashboard.no_data`). |
| `_sunUnwrap(resp)` | L1186-1191 | Returns `resp.result`, else `resp.data`, else `resp` (null and undefined are skipped). |
| `_sxNum(x)` | L1192 | Returns 0 when `x == null` or `isNaN(x)`, otherwise `Number(x)`. |
| `SX.overview` | L1198-1220 | The KPI adapter (mapped in section E). |
| Global fetch monkey-patch | L1228-1265 | Every `fetch` (including the ones in scope) toggles `#globalApiLoading`, with a 180 ms hide debounce. |
| `RAW_DATA` | L1270 | Always `[]`. The comment calls it "legacy — no longer used". |
| `META` | L1271 | `{years:["2026"], availableYears:["2026"], sourceColors:{}, generatedAt: now}`. |
| `INITIAL_ERROR` | L1272 | Always `null`. |
| `ECDATA` | L1275-1285 | Server-rendered JSON for `trend, group, cs, topCountries, step, sourceFunnel, csFunnel, countryFunnel`; `leadBreakdown` starts as `{}`. |
| `ECDATA4` | L1288-1298 | Masterdata arrays of `{value,label}`: `years, months, province, occupation, employee, country, chanel, activity_group, movementtype`. |
| `FILTERS` | L1300-1305 | `year:'2026'`, `datebasis:'contact'`, and `month, employee, chanel, country, occupation, province, activity_group, fromdate, todate, movementtype` all `'all'`. |
| `ECDATA` refresh | L1629-1673 | `_applyChartData` (another agent's range) overwrites `ECDATA.<chart>` from `/dashboard/chart-single` and calls the renderers below. `ECDATA.leadBreakdown` is also set at L1660 and L7349. |
| `ECDATA2` | L4087-4091 | Server-rendered: `groupPanels`, `pipelineTable`, `pipelinePeople`. |
| `ECDATA3` | L4093-4098 | Server-rendered: `statusKpis`, `statusEmployees`, `statusPopup`, `leadsTable`. |

---

### A. Widgets rendered by functions in scope

#### A.1 Overview tab: ECharts charts (all go through `_initEC`, L3073)

| Function | Target DOM id | Title (markup) | Series type | Axes | Data, label, tooltip, colour | Limits, legend, click |
|---|---|---|---|---|---|---|
| `renderTrendChart` L3097 | `chartTrend` (L402) | `label.dbsun.chart_daily_trend` (L399) | `line`, `smooth:0.35`, `symbol:'none'`, area gradient from `rgba(79,124,255,0.35)` to 0 (L3115-3123) | x is a category axis of `ECDATA.trend.xAxis` with `boundaryGap:false`; y is a value axis (L3104-3114) | Data is `ECDATA.trend.series`; default when missing is `{xAxis:[],series:[]}` (L3100). Tooltip is `trigger:'axis'` with a dashed line pointer (L3103). Colour is `EC_COLORS.primary` `#4f7cff` (L3117). | No legend, no click. |
| `renderGroupChart` L3129 | `chartGroup` (L412) | `label.dbsun.group_status`, subtitle `pct_share` (L409-410) | `pie` donut, radius `['52%','70%']`, centre `['50%','36%']`, labels hidden (L3151-3155) | none | Data is `ECDATA.group[] {name,value}` (L3132, L3141). Colour is `STATUS_DEPT_COLORS[name.toUpperCase()].col`, falling back to `stepperColor(len,idx)` (L3139-3140). Tooltip reads `name: value (percent%)`; ECharts computes the percent (L3144). | Legend is horizontal at the bottom with circle icons (L3145-3149). No click. |
| `renderCSChart` L3160 | `chartCS` (L422) | `label.dbsun.chart_leads_handled` (L419) | horizontal `bar`, `barMaxWidth 26`, rounded right corners (L3191-3193) | y is a category axis of `ECDATA.cs.yAxis` **reversed**; x is a value axis (L3169, L3180-3190) | Values are `ECDATA.cs.values` reversed (L3170). Colour is `EC_COLORS.bar[(len-1-i)%6]` (L3171). The label on the right shows the percentage of `total` (L3196). Tooltip: `"<name>: <v> ลีด · <pct>%"` (L3177). | No client-side top-N; the server's order is used, with the largest value at index 0 (L3168). No legend, no click. |
| `renderCountryChart` L3204 | `chartCountry` (L432) | `label.dbsun.chart_top10_branch`, subtitle `most_to_least` (L429-430) | horizontal `bar`, `barMaxWidth 22` | y is a category axis of `topCountries.yAxis` reversed; x is a value axis (L3211, L3218-3228) | Values are `topCountries.values` reversed. Colour is `EC_COLORS.country[(len-1-i)%10]`: 10 colours running red to blue (L3040, L3214). The label shows the absolute value `'{c}'` (L3234). The tooltip is the default axis tooltip (L3217). | No client-side slice, even though the title says Top 10. No legend, no click. |
| `renderStepChart` L3241 | `chartStep` (L451) | `label.dbsun.chart_top_steps` (L449); a code comment says "Top 8" (L3240) | horizontal `bar` | y is a category of `step.yAxis` reversed and **truncated**; x is a value axis (L3248, L3259-3269) | Values are `step.values` reversed. Colour is a single pink hue with lightness varying by row (formula C.6) (L3251-3255). The label is `'{c}'` (L3273). | No client-side slice. No legend, no click. |

#### A.2 Overview tab: HTML funnels (no ECharts)

`renderFunnelRows(wrapId, items, palette)` (L3596-3625) builds 4 grid cells per row (L3611-3622):

- `.funnel-label` holds the escaped `name`.
- `.funnel-bar` has `width:<barPct>%` and a `linear-gradient(90deg, palette[i], palette[i+1])` background (L3607-3608).
- `.funnel-bar-text` shows `closedOnly ? "<closed label> <closed>" : "<total> <leadsUnit> · <closed label> <closed>"` (L3606).
- `.funnel-pct` shows `sharePct.toFixed(1)%`.
- The row's `title` attribute is `name — text (sharePct%)` (L3615).
- An empty item list renders `<div>noData</div>` (L3600-3603). There is no click handler.

| Function | Target id | Title (markup) | Data | Palette |
|---|---|---|---|---|
| `renderFunnel` L3627 | `funnelView` (L442) | `label.dbsun.funnel_source` (L439). The subtitle `funnelSourceSub` comes from the server's `resp.subtitle` (L1647). | `ECDATA.sourceFunnel` | 7 fixed colours (L3629) |
| `renderFunnelCS` L3659 | `funnelCsView` (L461) | `label.dbsun.funnel_cs` (L458), subtitle `funnelCsSub` | `ECDATA.csFunnel` | 5 fixed colours (L3662) |
| `renderFunnelCountry` L3665 | `funnelCountryView` (L471) | `label.dbsun.funnel_branch` (L468), subtitle `funnelCountrySub` | `ECDATA.countryFunnel` | Generated HSL gradient (C.7) (L3667-3672) |

Each item has the shape `{name,total,closed,sharePct,barPct,closedOnly}` (L3595).

#### A.3 Lead tab: lead breakdown (`renderLeadBreakdownCharts` L3578-3592)

All six charts read `ECDATA.leadBreakdown[dimension]`, whose shape is `{totalLead,totalSuccess,totalLost,items:[{code,name,lead,success,successRate,lost,lostRate}]}` according to the comment at L3440-3443.

| DOM id | Title (markup) | Dimension | Renderer | Palette |
|---|---|---|---|---|
| `chartLeadBreakdownOccupation` (L488) | "สัดส่วนลูกค้าตามอาชีพ" (L485) | `occupation` | Pie (L3583) | `piePalette`, 7 colours (L3579) |
| `chartLeadBreakdownBusinessType` (L498) | "สัดส่วนลูกค้าตามประเภทธุรกิจ" (L495) | `businesstype` | Pie (L3584) | `businessPalette` (L3580) |
| `chartLeadBreakdownDistrict` (L508) | "สัดส่วนลูกค้าตามอำเภอ" (L505) | `district` | Bar (L3585) | `piePalette` |
| `chartLeadBreakdownChannel` (L518) | "แบ่งลูกค้าตามแหล่งที่มา" (L515) | `channel` | Pie (L3586) | `channelPalette` (L3581) |
| `chartLeadBreakdownTeam` (L528) | "การแบ่งลูกค้าให้แต่ละทีม" (L525) | `team` | Pie (L3587) | `teamPalette` (L3582) |
| `chartLeadBreakdownSalePerson` (L538) | "แบ่งลูกค้าแต่ละ Sale Person" (L535) | `saleperson` | Bar (L3588) | `piePalette` |
| `chartLeadSuccessRateSalePerson` (L551), subtitle `leadSuccessRateSalePersonSub` (L549) | "Success Rate ตามพนักงานขาย" (L548) | `saleperson` | `renderLeadSuccessRate` (L3590) | fixed |
| `chartLeadSuccessRateTeam` (L561), subtitle `leadSuccessRateTeamSub` (L559) | "Success Rate ตามทีมขาย" (L558) | `team` | `renderLeadSuccessRate` (L3591) | fixed |

**Pie (`renderLeadBreakdownPie` L3321):**
- Donut with radius `['48%','70%']`, centre `['50%','39%']`, white 2 px borders (L3349-3354).
- Shows **all** items, sorted descending.
- Legend is a horizontal `scroll` legend at the bottom (L3339-3348).
- Labels and tooltip follow formulas C.8. No click.

**Bar (`renderLeadBreakdownBar` L3372):**
- Horizontal bars, top **12** items (L3375).
- y is a category axis of truncated names (L3382-3384); x is a value axis.
- Label reads `"v (pct%)"`. No legend, no click.

**Success rate (`renderLeadSuccessRate` L3489):**
- **Grouped** horizontal bars (not stacked), two series:
  - `'สำเร็จ'`, colour `#00d4a8`, `barGap:'10%'`
  - `'เสียโอกาส'`, colour `#ff5f6d` (L3561-3574)
- x is a value axis fixed at `max:100` with a `'{value}%'` axis label (L3550-3555); y is a category axis of names.
- Legend is at the top right (L3528-3532).
- Shows the top 12 rows (L3493).
- The subtitle text is written into `subElId` (L3499-3506). No click.

**Empty states:**
- `_renderLeadBreakdownEmpty` (L3306-3319) draws a centred grey title with `DBSUN_I18N.noData` and replaces the whole option (`notMerge=true`).
- `_renderLeadSuccessEmpty` (L3477-3487) does the same with a custom message.

#### A.4 Pipeline tab (`renderPipeline` L4527-4622)

**Target elements:** `pipelineHeadRow`, `pipelineBody`, `pipelineFoot` (L649-660). The function returns early if the body or footer is missing (L4543).

**Data:** `ECDATA2.pipelineTable`, defaulting to `{groups:[],months:[],totals:{},grandTotal:0}` (L4529).

**Header (L4545-4555):**
- First cell is `DBSUN_I18N.month`.
- Then one `<th data-group>` per group. Its text colour is `STATUS_DEPT_COLORS[g].col`, else `pt.deptColors[g]`, else `'var(--ink)'` (L4548-4550).
- Last cell is `DBSUN_I18N.total`.

**Body (L4558-4583):**
- One row per month object.
- First cell is the label: `r.label`, else `r.monthLabel`, else `r.month`, else `'-'` (L4576).
- Then one cell per group:
  - A value of 0 renders `<span class="pipeline-cell empty">0</span>`.
  - A non-zero value renders a clickable span carrying `data-month=r.month` and `data-group=d` (L4565-4569).
- Last cell is the row total.
- If there are no rows, a single `noData` row spans `groups.length+2` columns.

**Footer (L4604-4609):**
- First cell is the hard-coded Thai label `"รวมทั้งปี (unique)"`.
- Then the column totals.
- Last cell is the grand total, styled `color:var(--c5)`.

**Drilldown:** clicking a non-empty cell calls `openPipelineModal(r.month, group)` (L4612-4618). That function (another agent's range, L5171-5238) opens `#pipelineModal` and calls `fetchPipelineDetail(group, year, monthNum, 1)`, which requests `sundashboard/pipeline/detail`. It sends:
- `year` = current browser year − (`_pipelineCurrentPage` − 1) (L5184-5187)
- `month` = the month as an integer
- `group`
- the `FILTERS` values `employee, chanel, country, occupation, province, movementtype, datebasis`
- an empty `search`, and `page`

The response is mapped by `_sunPeopleList` (L5279).

**Pagination (`renderPipelinePagination` L4626-4661):**
- Target is `#pipelinePagination` (L665).
- Shows a `‹` prev button, page buttons `1..min(totalPages,10)`, then `...` plus the last page if `totalPages > 10`, then a `›` next button.
- Prev and next are disabled at the edges (L4637-4650).
- A click calls `fetchPipelinePage(page)`, unless the page is out of range or already current (L4654-4660).

#### A.5 Legacy, unreachable or no-op widgets (documented for completeness)

| Function | Targets | Status |
|---|---|---|
| `renderKPIs(data)` L4120 | `kpiTotal, kpiClosed, kpiClosedPct, kpiAvgDays, kpiCountries, kpiTopCountry, totalRecords, kpiTotalSub, lastUpdated` | No caller. `kpiClosed`, `kpiClosedPct` and `kpiAvgDays` do not exist in the markup; the real KPI cards are set from `SX.overview` at L1666-1672. |
| `renderTable(data)` L4158 + `mkPageBtn` L4208 + `pageNumbersFor` L4217 | `rowCount, tableCount, tableBody, pagination` | Only `renderTable` calls itself, through `mkPageBtn` (L4214). None of these ids exist in the markup, so it returns early (L4169). The real "all leads" table uses `lead_list` and `_sunLeadRows` (L6196-6209). |
| `buildPipelineMatrix(data)` L4230 | — | No caller. |
| `renderStatusYearFilters` L4273 | `#statusYearFilters` | Called when the status tab opens (L7179), but the id is absent, so it does nothing (L4275). |
| `loadStatusForCurrentYear` L4289, `renderStatus` L4364, `openStatusModal` L4442, `renderStatusList` L4493 | `statusYear*, statusTotal…, statusBody, pipelineModal, pipelineList` | Deliberately skipped (L7180-7182). `renderStatus` returns early at L4380; the code after it is labelled DEAD (L4382). |
| `showFunnelLoading` L3640 | overlay `.ec-loading-overlay` showing "กำลังโหลด…" | No caller. |
| `refreshData` L4751 (sic: L2751) | `refreshBtn`, `refreshIcon` | No caller, and both ids are absent. If called, it would `location.reload()` after 200 ms. |

---

### B. Filters handled in scope

#### B.1 Client-side `state` (L2681-2693): in memory only, never sent to any API, never persisted

| Key | Default | Option source | Matching rule in `getFilteredData` (L2762-2792) |
|---|---|---|---|
| `yearFilter` | `'2026'` | `META.availableYears` sorted, else the fallback list `2021`–`2026` (L2806-2808) | `contact_date.slice(0,4) === yearFilter`, unless the value is `'all'` (L2766-2769) |
| `statusYear` | `'2026'` | `STATUS_AVAILABLE_YEARS`, default `['2024','2025','2026']` (L4270) | Used only by the status functions (L4290, L4445) |
| `monthFilter` | `'all'` | Distinct `contact_date.slice(0,7)` values from `RAW_DATA`, sorted. The label is a Thai month abbreviation plus a 2-digit year (L2876-2890). | `monthOf(contact_date) === monthFilter` (L2770) |
| `groupFilter` | `'all'` | Static `['all','PLS','CS','LS','LE']` (L2899) | `r.group ===` (L2771) |
| `csFilter` | `'all'` | Distinct `r.cs`, sorted (L2910) | `r.cs ===` (L2772) |
| `sourceFilter` | `'all'` | Distinct `r.source`, sorted (L2926) | `r.source ===` (L2773) |
| `provinceFilter` | `'all'` | A `<select>` of distinct trimmed provinces sorted with `localeCompare('th')`, each shown with a count, plus a `'(ไม่ระบุ)'` option for empty values (L2943-2975) | trimmed `province` (or `'(ไม่ระบุ)'` when empty) must equal the filter (L2774-2777) |
| `jobFilter` | `'all'` | Same pattern as province, using `r.job` (L2993-3022) | Same as province (L2778-2781) |
| `search` | `''` | `#searchInput` (absent from the markup) | Lower-cased substring match over `firstname lastname code country cs province job position` (L2782-2789) |
| `page` / `pageSize` | `1` / `12` | — | Only `renderTable` uses them (dead) |

**Rendering of the filter controls:**
- Pills are built by `mkPill` (L2795) as `button.filter-pill` with `data-value`.
- Pill containers are duplicated across two tabs, e.g. `monthFilters` and `monthFiltersSteps` (L2881). Both markup sections are `display:none` (L336, L570).
- The two `<select>`s bind their change listener only once, guarded by `dataset.bound` (L2981-2987, L3026-3032).

**Effect of these filters:**
- A click sets the state value and calls `updateAll()` (L2885, L2892, L2904, …).
- `updateAll` only syncs the `.active` classes and select values, then calls `renderAllCharts()`. The charts ignore `state` and read `ECDATA` directly (comment at L3737-3739).
- Since `RAW_DATA` is `[]`, these filters affect nothing visible apart from the record count in `loadYear`'s toast.

**`loadYear(newYear)` (L2825-2873):**
- Resets every `state` filter and clears `#searchInput`.
- Sets `FILTERS.year = newYear` and sets `FILTERS.month`, `FILTERS.source` and `FILTERS.group` to `'all'` (L2841-2846).
- After 80 ms it re-renders all the pills, calls `updateAll`, calls `refreshMonthsDropdown(newYear)` unless the year is `'all'`, then `refreshAllChartsFromApi()` and `fetchOverviewKpi()`, and finally shows the success toast (L2849-2872).
- Its only trigger is a year pill, and those pills are hidden.

#### B.2 API `FILTERS` encoding in scope (`fetchPipelinePage` L4673-4685)

The query string is built in this order:

| # | Param | Value |
|---|---|---|
| 1 | `year` | **Computed**: `new Date().getFullYear() - (page-1)`, so page 1 is the current browser year (L4669-4670). |
| 2 | `month` | `FILTERS.month`, or `'all'` |
| 3 | `fromdate` | `FILTERS.fromdate`, or `'all'` |
| 4 | `todate` | `FILTERS.todate`, or `'all'` |
| 5 | `datebasis` | `FILTERS.datebasis`, or `'contact'` |
| 6 | `employee` | `FILTERS.employee`, or `'all'` |
| 7 | `chanel` | `FILTERS.chanel`, or `'all'` |
| 8 | `country` | `FILTERS.country`, or `'all'` |
| 9 | `occupation` | `FILTERS.occupation`, or `'all'` |
| 10 | `province` | `FILTERS.province`, or `'all'` |
| 11 | `activitygroup` | `FILTERS.activity_group`, or `'all'` (note the key is renamed) |
| 12 | `movementtype` | `FILTERS.movementtype`, or `'all'` |
| 13 | `page` | the page number |
| 14 | `ggwBranch` | Appended last by `_sunEndpoint` (L7280). |

Encoding rules:
- Every value goes through `encodeURIComponent`.
- `'all'` is sent as the literal string `all`.
- Dates are passed through exactly as stored in `FILTERS`; their format is set elsewhere, by `_dbBindBasisAndDateRange` (L3792-3794).

**`initDashboard` forces the year (L3786-3791):** it sets `FILTERS.year='2026'`, `state.yearFilter='2026'` and `#heroYear='2026'`, then calls `refreshMonthsDropdown('2026')`.

**`_dbLoadMasterdataAll` (L3891-3900)** refreshes the option sources: for each `ECDATA4` key it replaces the array only when the response array is non-empty.

---

### C. Client-side calculations (exact expressions)

#### C.1 Helpers

| What | Expression | Line |
|---|---|---|
| Number format | `new Intl.NumberFormat('en-US').format(n)` | L2711 |
| Month key | `(s||'').slice(0,7)` | L2712 |
| Day difference | `Math.round((d2 - d1) / 86400000)`; returns `null` if either date is missing or invalid | L2716-2721 |
| Mode (most common value) | Counts occurrences, keeps the first key with a strictly larger count (ties go to the first seen), returns `{k,v}` or `null` | L2722-2728 |
| Stepper colour | `STEPPER_PALETTE[Math.min(total,12)]` row, then index `Math.min(idx,row.length-1)`, fallback `#0C8E6A` | L3057-3060 |
| Theme ink | `'#E5E7EB'` when `data-theme==='dark'`, else `'#0f172a'` | L3065 |

#### C.2 CS chart (`renderCSChart`)

- `total = d.total || sum(values) || 1`, so a missing total falls back to the sum, and 0 becomes 1 to avoid dividing by zero (L3166).
- x-axis maximum: `Math.ceil(Math.max(...vals, 1) * 1.22)` (L3181).
- Bar label: `(v*100/total).toFixed(1) + '%'` (L3196).
- Tooltip: `v + ' ลีด · ' + (v*100/total).toFixed(1) + '%'` (L3177).

#### C.3 Country chart

x-axis maximum is `Math.ceil(max(vals,1) * 1.18)` (L3219).

#### C.4 Step chart

- x-axis maximum: `Math.ceil(max(vals,1) * 1.15)` (L3260).
- Label truncation: `s.length > 28 ? s.slice(0,26) + '…' : s` (L3248).

#### C.5 Group donut

The tooltip percent is computed by ECharts (`p.percent`) (L3144).

#### C.6 Step bar colour

- `t = i / Math.max(len-1, 1)`
- `lightness = 78 - t*26` (from 78% down to 52%)
- colour is `hsl(340, 88%, <lightness>%)` (L3252-3254)

#### C.7 Country funnel palette

- `t = i / Math.max(n-1, 1)`
- colour is `hsl(350 - t*60, 80%, 60%)`, for `i < Math.max(n,1)` (L3669-3672)

#### C.8 Lead breakdown

| What | Expression | Line |
|---|---|---|
| Item value | `Number(it.lead || it.totalLead || it.total || it.count || 0) || 0`. Uses `||`, so a 0 falls through to the next key. | L3290 |
| Item name | `String(it.name || it.code || noData)` | L3289 |
| Filter and sort | keep `value > 0`, sort descending by value | L3292-3296 |
| Total | `Number(bucket.totalLead || bucket.total || 0)`; if that is ≤ 0, use the sum of `items[].value` | L3301-3303 |
| Pie tooltip % | `total > 0 ? value*100/total : 0`, then `.toFixed(1)` | L3334-3336 |
| Pie slice label | `p.percent >= 6 ? p.percent.toFixed(1) + '%' : ''`. Uses ECharts' own percent, i.e. the share of the plotted sum. | L3357 |
| Bar top-N | `.slice(0,12)` | L3375 |
| Bar total | Same function, but given the **sliced** items, so the sum fallback covers only the top 12 | L3376 |
| Bar label truncation | `name.length > 30 ? name.slice(0,28) + '...' : name` | L3383 |
| Bar x-axis maximum | `Math.ceil(max(vals,1) * 1.15)` | L3400 |
| Bar label and tooltip | `value + ' (' + pct.toFixed(1) + '%)'` with `pct = value*100/total` | L3393-3395, L3424-3425 |
| Empty rule | show the empty state when `!items.length || total <= 0` | L3326, L3377 |

#### C.9 Success rate (`_leadSuccessRows` L3450, `renderLeadSuccessRate` L3489)

| What | Expression | Line |
|---|---|---|
| lead | `Number(it.lead || it.totalLead || it.total || it.count || 0) || 0` | L3455 |
| success / lost | `Number(it.success || 0) || 0`; `Number(it.lost || 0) || 0` | L3456-3457 |
| successRate | If `it.successRate` is null or undefined: `lead > 0 ? success*100/lead : 0`. Otherwise `Number(it.successRate) || 0`. The API's own rate takes priority. | L3460-3461 |
| lostRate | Same pattern with `it.lostRate` and `lost` | L3462-3463 |
| Row filter | keep rows where `lead > 0 || success > 0 || lost > 0` | L3469 |
| Sort | `successRate` descending, then `success` descending, then `lead` descending | L3470-3474 |
| Top-N | `.slice(0,12)` | L3493 |
| Subtitle | If `totalLead > 0`: `'ลีด ' + fmt(totalLead) + ' · สำเร็จ ' + fmt(totalSuccess) + ' (' + (totalSuccess*100/totalLead).toFixed(1) + '%) · เสียโอกาส ' + fmt(totalLost) + ' (…%)'`. Otherwise `'Success vs Lost'`. The totals come from the bucket (`totalLead`, `totalSuccess`, `totalLost`). | L3494-3505 |
| Empty rules | no rows → `noData`; `totalSuccess <= 0 && totalLost <= 0` → `'ยังไม่มีลีดที่ปิดสำเร็จ/เสียโอกาสในช่วงที่เลือก'` | L3510-3514 |
| Bar values | `Number(r.successRate.toFixed(1))` and `Number(r.lostRate.toFixed(1))` | L3565, L3571 |
| Bar labels | `Number(p.value||0).toFixed(1) + '%'` | L3522 |
| Tooltip "in progress" count | `open = Math.max(0, r.lead - r.success - r.lost)` | L3540 |
| Name truncation | `> 26` characters → `slice(0,24) + '...'` | L3518 |

#### C.10 Funnel adapter (`_sunFunnelData` L3991)

- **Parse check:** if every row has `total` = 0 and `closed` = 0, return `[]` (L4001-4003).
- **Totals:** `max` starts at 1 and becomes the largest `total`; `grand` is the sum of `total` (L4004-4005).
- **Share:** if the API percentage is requested and `it.percentage` is truthy, use `it.percentage`; otherwise `grand > 0 ? total*100/grand : 0` (L4007).
  - The source funnel uses the API percentage (`true`, L4046).
  - The CS and country funnels compute the share (`false`, L4047).
- **Rounding:**
  - `sharePct = Math.round(share*10)/10`
  - `barPct = Math.round((total*100/max)*10)/10`, so the largest row gets a 100% bar
  - `closedOnly` is always `false` (L4008)
- The funnel renderer then prints `sharePct.toFixed(1)` (L3615, L3622).

#### C.11 KPI adapter (`SX.overview`, outside scope but it is the `kpi` branch of `_sunChartResponse`)

- `closedPct`: if the API's `percent` is missing or 0 and `total > 0`, use `Math.round(closed/total*1000)/10` (L1203).
- Counts are formatted with `toLocaleString('en-US')` (L1193).

#### C.12 `renderKPIs` (dead)

| What | Expression | Line |
|---|---|---|
| Total | `data.length` | L4121 |
| Closed | rows whose `payment_date` is non-empty after trimming | L4123 |
| Closed % | `data.length ? (closed*100/len).toFixed(1) : '0.0'` | L4125 |
| Average days | mean of `daysBetween(contact_date, payment_date)` over results that are not null and ≥ 0; 0 if none; `.toFixed(1)` | L4127-4129 |
| Countries | size of the set of non-empty `country` values | L4131-4132 |
| Top country | `mostCommon(country)` shown as `rank1 + ' ' + k`, or `'—'` | L4133-4134 |
| "Has filter" | true if month, group, cs or source is not `'all'`; then shows `'ในช่วงที่เลือก'`, else `'ข้อมูลทั้งหมด'` | L4137-4138 |
| "Updated" age | `diff = Math.round((now - generatedAt)/1000)`. Under 60 s: `'อัปเดตเมื่อสักครู่'`. Under 3600 s: `'อัปเดต ' + Math.floor(diff/60) + ' นาทีที่แล้ว'`. Otherwise `'อัปเดต '` + `toLocaleString('th-TH',{hour:'2-digit',minute:'2-digit'})`. | L4144-4148 |

#### C.13 Table pagination (dead)

- `totalPages = Math.max(1, Math.ceil(total/pageSize))`, and the page is clamped to it (L4163-4164).
- `start = (page-1)*pageSize` (L4165).
- Page-number list (L4217-4222):
  - `total ≤ 7`: all pages
  - `current ≤ 4`: `[1..5, '…', total]`
  - `current ≥ total-3`: `[1, '…', total-4 … total]`
  - otherwise: `[1, '…', c-1, c, c+1, '…', total]`
- Clicking a page scrolls to `tableBody.offsetTop - 100` (L4214).

#### C.14 Pipeline table

| What | Expression | Line |
|---|---|---|
| Cell value | `values[d] != null ? parseInt(values[d],10) || 0 : 0` | L4563 |
| Row total | `r.total` if it is not null, otherwise the sum of the parsed cell values | L4571-4573 |
| Column totals | sum of the parsed cell values over all months | L4587-4595 |
| Grand total | `pt.grandTotal` if it is not null, otherwise the sum of the column totals | L4598-4608 |
| Page count | `parseInt(pt.totalPages) || 1` | L4630 |
| Buttons shown | `maxShow = Math.min(totalPages, 10)` | L4632 |
| Current page | `parseInt(pt.currentPage) || 1` | L4633 |
| Page to year | `new Date().getFullYear() - (page-1)` | L4670 |

#### C.15 Legacy status aggregation (`loadStatusForCurrentYear`, skipped)

- Selects rows of the year where `contact_date.slice(0,4) === year` (L4329).
- Per CS employee: `total++`; `completed++` if `payment_date` is set; otherwise `open++` when `group === 'CS'` (L4337-4343).
- Employees are sorted by `total` descending (L4344).
- Year-level counts:
  - `completed` = rows with `payment_date`
  - `openCS` = rows with no `payment_date` and `group === 'CS'`
  - the open and complete averages are hard-coded to 0 (L4345-4350)

#### C.16 Legacy status colour thresholds (dead code)

`warn(avg)` = `avg > 14 ? 'status-avg-warn' : (avg > 0 && avg < 7 ? 'status-avg-ok' : '')` (L4404).

Display rules:
- Average days: `avg > 0 ? avg.toFixed(1) + ' วัน' : '—'` (L4414, L4419).
- Counts greater than 0 are clickable; 0 renders an `empty` span (L4410-4418).

#### C.17 Legacy status popup sort (`openStatusModal`)

- `open`: sorted by `openDays` descending.
- Other types: sorted by `contactdate` descending with `localeCompare` (L4469-4473).

#### C.18 Pipeline matrix (dead)

- Builds a 12-month × 7-group grid of `Map`s (L4232-4236).
- Rows are de-duplicated by the key `trim(first) + '|' + trim(last)`; the first occurrence wins (L4245-4260).
- Rows are skipped when the month or group is invalid, or the key is `''` or `'|'` (L4240-4248).

#### C.19 `_initEC` zero-size retry

If the container has 0 width or height, `resize()` is retried every 100 ms, at most 20 times; the first retry runs after 50 ms (L3082-3092).

---

### D. Fetch and XHR calls in scope

| # | Caller | Method and URL | Query / body | Response fields used, and where they go | Error handling |
|---|---|---|---|---|---|
| 1 | `_dbLoadMasterdataAll` L3880-3925 | `GET <ctx>/dashboard/masterdata-all?ggwBranch=<branch\|all>` with header `Accept: application/json` (L3882-3884) | ggwBranch only, no body | Keys `years, months, province, occupation, employee, country, chanel, activity_group, movementtype`; each **non-empty** array replaces `ECDATA4[k]` (L3891-3900). Then it calls `_dbRepopulateHeaderDropdowns()`, which returns whether `movementtype` changed, plus `populateFilterModalDropdowns()` and `_dbRepopulateDeptSelects()` (L3905-3909). If `movementtype` changed **and** the initial load has already fired, it calls `_dbApplyFilterChange()`, a 300 ms debounced refetch of the active tab (L3917-3920, L6486-6488). | Non-2xx throws `'HTTP '+status`. `.catch` only logs `console.warn` and keeps the server-rendered data (L3922-3924). The promise always resolves. No toast. |
| 2 | `fetchPipelinePage(page)` L4664-4709 | `GET <ctx>/dashboard/api/v1/sundashboard/pipeline?<B.2 params>` built by the **later** `_sunEndpoint` (L7273-7281), header `Accept: application/json` | See B.2; no body | After `_sunUnwrap`, it requires `data.months` or `data.rows`; otherwise it warns and returns with no UI change (L4695-4699). Sets `ECDATA2.pipelineTable = data` and `_pipelineCurrentPage = parseInt(data.currentPage) || page`, then calls `renderPipeline()`. Fields consumed: `groups`/`departments`, `months`/`rows[]` with `{month, label, monthLabel, values{GROUP:n}, total}`, `deptColors`, `grandTotal`, `totalPages`, `currentPage`. `totals` is read but unused. | Non-2xx throws; `.catch` logs `console.error` only. An outer try/catch also logs. No toast and no retry. |
| 3 | `refreshData` L2751 (dead) | `location.reload()` after 200 ms | — | — | — |

Triggers for `fetchPipelinePage`:
- page 1 when the pipeline tab opens (L7125)
- page 1 on a filter change while the pipeline tab is active (L6511)
- a pagination click (L4658)

Calls out to other agents' functions, not fetches in this range:
- `refreshMonthsDropdown` (L2861, L3790)
- `refreshAllChartsFromApi` and `fetchOverviewKpi` (L2864-2867, L3872-3873)
- `loadWidgetLayout` (L3875)
- `_dbPrefetchCalendarFrame` (L3837)
- `_dbBindBasisAndDateRange` (L3794)

**Boot sequence (`initDashboard` L3743-3848, entry point L3928-3935):**
1. Render the pills and call `updateAll` (L3761-3782).
2. Force the year to 2026 (L3786-3791).
3. Start `_dbLoadMasterdataAll()`. When it resolves, call `_dbFireInitialLoad('masterdata พร้อม')` (L3814-3816).
4. A safety `setTimeout` of 3000 ms also calls `_dbFireInitialLoad` (L3825). The `_dbInitialLoadDone` flag makes sure only the first of the two actually fires (L3866-3869).
5. Warm up the calendar frame through `requestIdleCallback` with `timeout 4000`, or `setTimeout 1500` where that is unavailable (L3842-3846).

---

### E. Adapter (`_sun*`) mapping tables

**General rules:**
- `_sunFirst(obj, keys, def)` (L3947-3954) returns the first value that is not `undefined`, `null` or `''`. A **0 counts as present**. The default is `''` when `def` is omitted.
- `_sunArray(resp)` (L3960-3971):
  1. Returns the unwrapped value if it is an array.
  2. Otherwise returns the first array found among the unwrapped keys `result, data, items, rows, list, people`.
  3. Otherwise looks for the same keys on the raw response.
  4. Otherwise returns `[]`.
- `_sunEndpoint` #1 (L3942-3946) builds `SUN_API` (trailing slash removed) + `'/'` + endpoint + qs, plus ggwBranch. It returns `''` with a warning if `SUN_API` is empty. It is **overridden** by #2 (L7273-7281), which builds `DB_API_BASE` (or `'/dashboard'`) + `'/api/v1/sundashboard/'` + endpoint + qs, plus ggwBranch.

#### `_sunChartEndpoint(chartName)` (L3972-3974): chart name to external endpoint

| chartName | external endpoint |
|---|---|
| `kpi` | `overview` |
| `trend` | `daily_trend` |
| `group` | `activitygroup_summary` |
| `cs` | `cs_performance` |
| `topCountries` | `top_countries` |
| `sourceFunnel` | `funnel` |
| `step` | `latest_step` |
| `csFunnel` | `funnel_cs` |
| `countryFunnel` | `funnel_country` |
| `leadBreakdown` | `lead_breakdown` |
| `groupPanels` | `activitygroup` |
| `pipelineTable` | `pipeline` |
| `statusKpis` | `stage_summary` |
| anything else | `''` |

#### `_sunChartResponse(chartName, raw)` (L4038-4052)

Returns `{chart, data}`.

| chart | adapter | output |
|---|---|---|
| `kpi` | `SX.overview` | see the `SX.overview` table below |
| `trend` | `_sunTrendData` | `{xAxis, series}` |
| `group` | `_sunNameValueArray`. Name keys: `group, name, label, step, key, group_step, groupName, stepName, activity_group, activityGroup`. Value keys: `count, value, total, y, amount, leads, leadCount, lead_count, cnt, num`. (L4042) | `[{name,value}]` with empty names dropped |
| `cs` | `_sunBarData`. Name keys: `name, cs, label, employee, emp, csName, cs_name, empName, employeeName, fullname, full_name`. Value keys: `value, count, total, leads, amount, leadCount, lead_count, cnt, num`. (L4043) | `{yAxis, values, total = Σvalues}` |
| `topCountries` | `_sunBarData`. Name keys: `name, country, label, countryName, country_name, nation`. Value keys: same list as `cs`. (L4044) | same |
| `step` | `_sunBarData`. Name keys: `name, step, label, stage, stepName, step_name, latestStep, latest_step`. Value keys: same list as `cs`. (L4045) | same |
| `sourceFunnel` | `_sunFunnelData(raw, true)` | funnel items |
| `csFunnel`, `countryFunnel` | `_sunFunnelData(raw, false)` | funnel items |
| `leadBreakdown` | `_sunFirst(raw, ['result','data'], raw)` | the raw bucket map |
| `statusKpis` | `_sunStatusKpis` | KPI rows |
| anything else | `_sunUnwrap(raw)` | — |

#### `SX.overview` (L1198-1220)

| Output | Source |
|---|---|
| `total` | `alllead.total` |
| `closed` | `close_success.total` |
| `closedPct` | `close_success.percent`, else the C.11 formula |
| `avgDays` | `avgDaysToClose.total` |
| `countries` | `country.countryCount` |
| `topCountry` | `country.topCountry` |
| `csClose` | `cs_close.total` |
| `milestones` | `resp.milestones`, else the unwrapped `r.milestones`, else `[]` |
| `*Fmt` fields | `toLocaleString('en-US')` or `String()` |

#### `_sunTrendData` (L3975-3981)

- If the unwrapped value already has both `xAxis` and `series`, it is passed through.
- Otherwise each element of the array is mapped:
  - **x** ← `date, day, contact_date, x, label, name` (rows with no x are skipped)
  - **y** ← `count, value, y, total, lead, leads, amount`, passed through `_sxNum`

#### `_sunFunnelData` (L3991-4010)

| Output | Keys tried, in order |
|---|---|
| `total` | `total, lead, leads, count, value, amount, leadCount, lead_count, totalLeads, total_leads, totalLead, total_lead, qty, quantity, num` |
| `closed` | `closed, closeAmount, closedCount, success, successCount, closedLeads, closed_leads, close, closeCount, close_count, closedLead, closed_lead, won, wonCount, wonAmount, payment, paid, close_success`; then, if the result is still falsy and `o.closeSuccess != null`, `closeSuccess` |
| `name` | `name, label, source, cs, country, key, chanel, channel, csName, cs_name, countryName, country_name, sourceName, source_name, branch, branchName, branch_name, ggwBranchName, group`, else `'(ไม่ระบุ)'` |
| `percentage` | `percentage, percent, pct, rate, successRate, success_rate, closePercent, close_percent, sharePct` |
| final output | `{name, total, closed, sharePct, barPct, closedOnly:false}` (formulas in C.10) |

#### `_sunStatusKpis` (L4012-4037)

| Output | Keys tried | Conversion |
|---|---|---|
| `code` (also copied to `name`) | `group, code, deptCode, department, name` | rows with an empty code are dropped (L4036) |
| `pending` | `pendingCount, pending, pendingLeads` | `_sxNum` |
| `pendingAvg` | `avgPendingDays, pendingAvg, pendingAverageDays` | `_sxNum` |
| `completed` | `completedCount, completed, completedLeads` | `_sxNum` |
| `completedAvg` | `avgCompletedDays, completedAvg, completedAverageDays` | `_sxNum` |
| `slaDriftPending` | `slaDriftPending, sla_drift_pending` | **null is kept as null**, otherwise `_sxNum` (L4019-4022) |
| `slaDriftCompleted` | `slaDriftCompleted, sla_drift_completed` | null kept |
| `sla` | `sla, slaValue, sla_value` | null kept |

#### `_sunEmployeePerformance(raw, group)` (L4053-4073)

Used by `employee_performance` at L5693-5706.

**Already-grouped response:** if `raw` is an object that has an array under any of `CS, AN, PLS, LS, LE, CRM, FI`, the adapter starts from empty arrays for those 7 departments and copies over **every** array-valued key of `raw` (L4057-4065).

**Flat response:** otherwise each element of `_sunArray(raw)` is placed in the department bucket from `group, dept, department` (default: the `group` argument upper-cased, or `'CS'`). Unknown departments create a new bucket.

| Output | Keys tried | Conversion |
|---|---|---|
| `code` | `employeeCode, csCode, code, empCode, id` | default `'-'` |
| `name` | `employeeName, csName, name, empName, fullName` | default `'-'` |
| `total` | `totalLead, total, leads, leadCount` | `_sxNum` |
| `pending` | `pendingCount, pending` | `_sxNum` |
| `pendingAvg` | `avgPendingDays, pendingAvg` | `_sxNum` |
| `slaDriftPending` | `slaDriftPending, sla_drift_pending` | **raw value**, default null |
| `completed` | `completedCount, completed` | `_sxNum` |
| `completedAvg` | `avgCompletedDays, completedAvg` | `_sxNum` |
| `slaDriftCompleted` | `slaDriftCompleted, sla_drift_completed` | raw value, default null |
| `transition` | `transition, transitionCount` | `_sxNum` |
| `steps` | — | always `[]` |

#### `_sunEmployeeSteps` (L4074)

Used by `employee_performance/steps` at L5755-5764.

| Output | Keys tried |
|---|---|
| `name` | `procedureName, stepName, name, step` (default `'-'`) |
| `total` | `totalLead, total, leads` |
| `pending` | `pendingCount, pending` |
| `pendingAvg` | `avgPendingDays, pendingAvg` |
| `slaDriftPending` | `slaDriftPending, sla_drift_pending` (raw value, default null) |
| `completed` | `completedCount, completed` |
| `completedAvg` | `avgCompletedDays, completedAvg` |
| `slaDriftCompleted` | `slaDriftCompleted, sla_drift_completed` (raw value, default null) |
| `transition` | `transition, transitionCount` |

#### `_sunLeadRows` (L4075-4079)

Used by `lead_list` at L6196-6209.

- The rows array is `r.data` if that is an array, otherwise `_sunArray(raw)`.
- Every string field goes through `clean()`: null or `''` becomes `'-'`, and any value starting with `'0000'` also becomes `'-'` (a zero-date guard) (L4077).
- **Name:** first name from `prospectName, name, firstName`; last name from `prospectLastname, lastName, lastname`. The output is `first + ' ' + last` when both exist and differ, otherwise `first`, else `last`, else `'-'`.

| Output | Keys tried |
|---|---|
| `contact_date` | `contactDate, contact_date, date` |
| `code` | `prospectCode, code, leadCode` |
| `country` | `country, countryName` |
| `province` | `province, provinceName` |
| `source` | `channel, channelName, source` |
| `cs` | `csName, cs` |
| `payment_date` | `collectionDate, paymentDate, payment_date` |
| `group` | `group, dept, department` |
| `last_step` | `latestStep, lastStep, step, procedureName` |
| `job` | `occupation, job` |
| `position` | `workplacePosition, position` |
| `latest_assigned` | `latestAssignToName, latest_assign_to_name, latestAssign, latestOwner` |
| `latest_contact_date` | `latestContactDate, latest_contact_date, latestContact` |
| `totalRows` (paging) | `totalRecords, totalRows` (default 0) |
| `currentPage` (paging) | `currentPage`, falling back to 1 |
| `totalPages` (paging) | `totalPages`, falling back to 1 |
| `pageSize` (paging) | `pageSize`, falling back to 20 |

#### `_sunLeadDetail(raw, prospectCode)` (L4080)

Used by `lead_list/detail?prospectCode=` at L6099-6107. Output is `{prospectCode, count, timeline}`; each timeline entry maps as follows (default `'-'`):

| Output | Keys tried |
|---|---|
| `contact_date` | `contactDate, contact_date, date` |
| `lead_txno` | `leadTxno, lead_txno, txno` |
| `group` | `procedureGroupCode, group, dept, department` |
| `step` | `procedureName, step, stepName, procedure_name` |
| `assigned_to` | `assignToName, assigned_to, assignedTo, owner, responsible` |
| `change_date` | `changeDate, change_date, updateDate` |

#### `_sunPeopleList(raw, group, year, monthNum)` (L4081-4085)

Used by `pipeline/detail` (L5279) and by `pending_list` / `completed_list` (L5901-5915).

**Name:** first name from `prospectName, name, customerName, fullName, leadName, firstName`; last name from `prospectLastname, lastName, lastname, surname`. Combined with the same rule as `_sunLeadRows`.

| Output | Keys tried |
|---|---|
| `code` | `prospectCode, code, leadCode, customerCode, id, leadId` |
| `step` | `procedureName, step, stepName, latestStep, activityName, status` |
| `stepColor` | not a key: the `group` argument lower-cased, default `'cs'` |
| `date` | `stepEntryDate, step_entry_date, date, contactDate, createDate, updateDate` |
| `lastContactDate` | `lastContactDate, last_contact_date, lastContact` |
| `assignedTo` | `assignedTo, assignToName, assigned_to_name, assignTo, assigned_to, csName` |
| `daysInStep` | `daysInStep, days_in_step, days` |
| `daysPending` | `daysPending, days_pending, pendingDays, daysInStep, days` |
| `daysToComplete` | `daysToComplete, days_to_complete, completedDays, daysInStep, days` |
| `occupation` | `occupation, occupationName, job, jobName` |
| `country` | `country, countryName, nationality` |

The three day fields go through `_sxNum`.

Wrapper fields:
- `title` = `group` (or `'?'`) + `' - ' + monthNum` (only if `monthNum` is set and not `'all'`) + `' ' + year`.
- `subtitle` = (`totalRecords`, else `people.length`) + `' รายชื่อ · ปี '` + (`year`, else `'-'`).
- `count` = `people.length`.
- `currentPage`, `totalPages` and `pageSize` default to 1, 1 and 20.
- `totalRecords` falls back to `people.length`.

---

### F. Loading, caching and errors

**Loading indicators:**
- `setLoading` targets `#loadingOverlay` and `#loaderSub` (L2739-2748). Neither id exists in the markup, so it does nothing.
- The visible loading indicator is the global fetch bar `#globalApiLoading` (L14, L1228-1265).
- Skeletons are managed elsewhere (`_dbSkel`, L1664 and L7345).
- `showFunnelLoading` (L3640) has no callers.

**Toasts (`showToast` L2731-2736):**
- Writes to `#toast` (L1077) with the class `toast-bar show <type>` and auto-hides after 2800 ms.
- Uses in scope:
  - success after a year change (L2871)
  - error for `INITIAL_ERROR`, which is always null (L3746-3748)
  - error in the legacy status loader's catch (L4359)

**Caches:**
- `echartsInstances[id]`: the old instance is disposed and a new one is created on every render (L3072-3080).
- `STATUS_CACHE[year]`: client cache used only on the dead path (L4267, L4314-4316, L4354).
- `ECDATA`, `ECDATA2` and `ECDATA4` are overwritten in place.
- Per a comment, the server caches masterdata for 30 s (L3861) (unverified).

**Re-render triggers:**
- Window `resize` resizes every chart instance (L3690-3694).
- A `MutationObserver` on `body[data-theme]` calls `renderAllCharts()` (L3698-3700).

**Auth expiry:** nothing in scope handles 401 or redirects to login. Fetch failures are only logged to the console (L3922, L4705).

### G. Permission and role checks

There are none in scope. The only scoping is by branch: the session's `ss_branch_code`, or `'all'`, is sent as `ggwBranch` on every URL built by `_sunEndpoint` and by `masterdata-all` (L1099, L1118-1121, L3882, L3945, L7280). According to the comment at L1111-1117 the server treats the session as authoritative and uses the URL value only as a fallback (unverified).

### H. Bugs and oddities

1. **`_sunEndpoint` is defined twice** (L3942 and L7273). The later declaration wins. The first targets `SUN_API`, the external service directly; the second goes through the same-origin proxy. The comment at L3939-3941 acknowledges this.
2. **Several adapters are never called in this file:** `_sunChartEndpoint`, `_sunChartResponse`, `_sunTrendData`, `_sunNameValueArray`, `_sunBarData`, `_sunFunnelData` and `_sunStatusKpis` (checked with grep). The live charts are fed through `chart-single` and `_applyChartData` (L1629).
3. **The whole client-side filter system has no visible effect:**
   - `RAW_DATA = []` (L1270), so every pill and option list is empty except groups and years.
   - Both filter bars are `display:none` (L336, L570).
   - `updateAll` ignores `state` when rendering charts (L3737).
4. **`loadYear` writes keys that `FILTERS` does not have.** It sets `FILTERS.source` and `FILTERS.group` (L2844-2845), but the real keys are `chanel` and `activity_group` (L1300-1305), which it never resets. The same goes for `employee`, `country` and the other filters.
5. **The year 2026 is hard-coded** in `state` (L2682-2683), `initDashboard` (L3786-3790), the fallback year list (L2808) and `STATUS_AVAILABLE_YEARS` (L4270). In contrast, the pipeline derives its year from the **browser clock** and the page number (L4669-4670) and ignores `FILTERS.year`.
6. **The pipeline sends filters the API reportedly ignores.** It sends `year`, `month`, `fromdate`, `todate` and `datebasis`, but the comment at L6510 says the pipeline does not support them. `basePath` (L4672) is computed and never used. The `window.ECDATA2 = {}` guard (L4700) cannot work because `ECDATA2` is a `const` (L4087). `totals` (L4539) is unused.
7. **Pipeline footer can be inconsistent.** It is labelled "(unique)" (L4606), but the column totals are plain sums of the monthly cells, while the grand total prefers `pt.grandTotal` (L4608). The column totals and grand total may therefore not add up.
8. **`renderCSChart` has a half-applied null guard.** It checks `d.values` at L3165, then calls `d.yAxis.slice()` and `d.values.slice()` unguarded at L3169-3170, which throws a TypeError if either is missing.
9. **Two different percentage bases in the lead-breakdown pie.** The slice label uses ECharts' percent of the plotted sum (L3357); the tooltip uses the bucket's `totalLead` (L3334). The bar chart's total falls back to the sum of the top 12 only (L3375-3376).
10. **Inconsistent treatment of 0.** `_leadBreakdownItems` and `_leadSuccessRows` use `||`, so a 0 falls through to the next key (L3290, L3455). `_sunFirst` treats 0 as present (L3951). Separately, `_sunFunnelData` ignores an API `percentage` of 0 (L4007).
11. **Titles and comments promise limits the code does not apply.** "Top 10 countries" (L429) and "Top 8 steps" (L3240) are not enforced client-side. The country widgets are keyed `country` in data but labelled "branch" in i18n (`chart_top10_branch`, `funnel_branch`, L429 and L468) (meaning unverified).
12. **The theme observer misses the Lead tab.** `renderAllCharts` (L3678-3687) covers only the 8 overview widgets, so after a theme switch the Lead-tab charts keep the old text colour until their next data load (unverified at runtime).
13. **Unescaped template literal in a facelet.** At L4171, `${DBSUN_I18N.noData}` is not escaped the way everywhere else uses `#{'$'}{…}`. In a facelet this is probably evaluated as server-side EL and rendered empty (unverified; the function is dead anyway).
14. **The legacy status code is broken beyond being skipped:**
    - `renderStatus` returns at L4380.
    - The code after it expects `openCount`, `avgOpenDays`, `completedCount`, `avgCompleteDays` and `transitionCount`, which the aggregation at L4339 never produces.
    - `openStatusModal` reads `openCustomerCodes`, `completedCustomerCodes` and `customerCodes`, which are never built, so its list would always be empty.
    - It sorts by `contactdate` while the field is named `contactDate` (L4472 vs L4333).
    - `loadStatusForCurrentYear` writes to ids that do not exist (`statusYear`, `statusTotal`, …), so it would throw if called.
15. **Group lists disagree.** `badgeClass` knows only PLS, CS, LS and LE (L4155). `renderStatusList`'s badge list has no `an` (L4501). The group pills are static `PLS, CS, LS, LE` (L2899), while the pipeline uses 7 groups (L4225, L4532). The comment "5 กลุ่มหลัก" (L4242) contradicts the 7 groups.
16. **HTML injection risk in tooltips.** The CS and group tooltip formatters return HTML built from unescaped `p.name` / `p[0].name` (L3144, L3177). Pipeline cells insert `r.total` unescaped (L4578). Exploitability is unverified.
17. **`_sunEmployeePerformance` keeps unknown keys.** In the already-grouped case it copies every array-valued key, including non-department ones (L4063).
18. **Unused globals:** `COLORS` (L2695), `charts` (L2707; `refreshAllChartsFromApi` at L1722 uses its own local of the same name), `MONTH_NAMES_TH` (L4226). `EC_COLORS` repeats the colour codes in `COLORS` and `STATUS_DEPT_COLORS` (L3037, L4110-4118); CRM is spelled `#f01685` in one place and `#F01685` in the other.
19. **Hard-coded Thai text in JS**, where the rest of the page uses `DBSUN_I18N`: L3502-3505, L3512, L3542-3547, L3563, L3569, L4606, and `'(ไม่ระบุ)'` at L3998.
20. **Internal hosts in comments.** The comments at L1089 and L7272 contain internal host addresses; they are not reproduced here. The external service path segment is `dashboard-triplesale-service/api/v1/sundashboard`.

---

<a id="part-3"></a>

## ส่วน 3

## `dashboard_company.xhtml`, JS lines 4711–6100: customer-group, status-by-customer, pipeline/status modal, status KPIs, employee performance, leads table

**Citation key:** every `:NNNN` below means `crm/web/pages/dashboard_company.xhtml:NNNN`. I read lines 4711–6110 in full. Globals and helpers defined elsewhere were looked up once and are cited where defined.

**Key findings:**
- **No client-side business maths.** Every day count, total, average and SLA value comes from the API. The client only formats, sorts, falls back and pages.
- **Dead controls.** The three sort buttons, the modal's sortable headers and the modal's search box have no handlers in this file, so sorting is fixed (descending by total) and the modal search does nothing.
- **No stale-request protection.** There is no abort or token check, so a late response can overwrite newer data. No 401 or session-expiry handling.

---

### 0. Shared plumbing (resolved globals)

| Item | Fact |
|---|---|
| URL builder `_sunEndpoint(endpoint, qs)` | Declared twice: `:3942` and `:7273`. The later one wins (the comment at `:3939-3941` says so). The URL is `DB_API_BASE + '/api/v1/sundashboard/' + endpoint + qs` (`:7280`). |
| `DB_API_BASE` | `'#{request.contextPath}/dashboard'` (`:1092`), falling back to `'/dashboard'` (`:7274`). Final URL: `{ctx}/dashboard/api/v1/sundashboard/{endpoint}?…`. |
| `ggwBranch` param | `_dbGgwbranchParam` always appends `ggwBranch=<session ss_branch_code, else 'all'>` (`:1099`, `:1118-1121`). |
| Unused `basePath` | Every fetch in scope computes `basePath` from `location.pathname`, then never uses it (`:4921`, `:5115`, `:5244`, `:5678`, `:5737`, `:5876`, `:6098`). |
| HTTP style | All calls: `fetch(url,{method:'GET',headers:{Accept:'application/json'}})`, no body. `!r.ok` throws `Error('HTTP '+status)` (e.g. `:4940-4943`). |
| `_sunUnwrap(resp)` | Returns `resp.result`, else `resp.data`, else `resp` (`:1186-1191`). |
| `_sxNum(x)` | null or NaN becomes `0`, otherwise `Number(x)` (`:1192`). |
| `fmt(n)` | `Intl.NumberFormat('en-US')`, i.e. thousands separators (`:2711`). |
| `escapeHtml` | Escapes `& < > " '` (`:2713-2715`). |
| `FILTERS` defaults | `year:'2026'`, `month/employee/chanel/country/occupation/province/activity_group/fromdate/todate/movementtype:'all'`, `datebasis:'contact'` (`:1300-1305`). |
| `FILTERS.employee` | Multi-select: `'all'` or a comma list of codes (`:6820`, `:1533`). |
| `datebasis` values | `contact` / `lead` / `wfs`. The `status` tab is locked and forced to `contact` (`:6451`, `:6541-6545`). `customerGroup` and `statusByCustomer` allow contact+wfs; other tabs allow contact+lead (`:6452`, `:6547-6548`). |
| `fromdate` / `todate` | ISO `YYYY-MM-DD` (`:6446`, `:6459`). |
| `STATUS_DEPT_COLORS` | CS `#00d4a8`, AN `#9C6F63`, PLS `#4f7cff`, LS `#ffb84d`, LE `#a26bff`, CRM `#F01685`, FI `#ef4444`, each with a shadow rgba (`:4110-4118`). |
| Status globals | `_statusCurrentDept='CS'` (`:4100`), `_statusFetchedKey=null` (`:4102`), `_statusIncludeBlocked=false` (`:4104`), `_statusSortDir='desc'` (`:4106`). |
| Leads globals | `_leadsTablePage=1`, `_leadsTableSearch=''`, `LEADS_PAGE_SIZE=12` (`:4107-4109`). |
| Data caches | `ECDATA2` (`const`, `:4087-4091`) is seeded from server EL with groupPanels, pipelineTable and pipelinePeople. It has no `customerGroup` or `statusByCustomer` until fetched. `ECDATA3` (`const`, `:4093-4098`) holds statusKpis, statusEmployees, statusPopup and leadsTable. |
| `_sbcStepSel` | `'all'` (`:6852`); set from a multi-select as a csv (`:1517`). |
| `_pipelineCurrentPage` | `1` (`:4625`). |
| Global loading bar | `window.fetch` is monkey-patched with an in-flight counter. It toggles `#globalApiLoading` `.is-loading`, with a 180 ms debounced hide (`:1228-1265`). This applies to every fetch in scope. |

---

### A. Widgets rendered in scope

#### A1. Customer by step group table (`renderCustomerGroup`, `:4791-4884`)
- **Tab:** `customerGroup` (button `:318`, pane `#tabCustomerGroup` `:820`).
- **DOM targets:**
  - `#customerGroupHead` and `#customerGroupBody` (`:879`, `:882`)
  - `#customerGroupTotalLabel` (`:874`)
  - `#customerGroupPagination` (`:891`)
  - search: `#customerGroupSearchInput` plus a button (`:843-846`)
  - department: hidden `#cgDeptSelect` (`:851`) behind a button/menu widget
  - sort pill: `#cgSortBtn` (`:870`)
- **Data:** `ECDATA2.customerGroup`, unwrapped from `.result` if that holds `customerList` or `columnName` (`:4777-4782`).
- **Columns are dynamic** from `data.columnName` (`:4793`). The fallback list is `ติดต่อครั้งแรก, รหัส, ชื่อลูกค้า, อาชีพ, ประเทศ, ผู้รับผิดชอบล่าสุด, CS, AN, PLS, LS, FI, LE, CRM` (`:4795-4796`).
- **Fixed-column count** is the number of leading labels that `_fixedFieldKeys` recognises (`:4765-4772`), falling back to `_CGRP_FIXED.length` = 5 (`:4809`). Labels before that point are fixed; the rest are group keys (`:4810-4811`).

How a fixed column's label maps to a data field (`_fixedFieldKeys`, Thai substring match, checked in this order, `:4752-4763`):

| Label contains | Field keys tried (first non-empty wins, `_pickVal` `:4743-4750`) |
|---|---|
| `ติดต่อครั้งแรก` or `ติดต่อครั้ง` | `firstContact`, `firstcontact`, `first_contact` |
| `รหัส` | `code` |
| `ชื่อ` | `name` |
| `อาชีพ` | `occupation` |
| `ประเทศ` | `country` |
| `ผู้รับผิดชอบ` | `latestAssignToName`, `latestassignToName`, `latestAssignTo`, `latestassignto` |
| anything else | not fixed. Positional fallback `_CGRP_FIXED[idx]` = code, name, occupation, country, latestAssignTo* (`:4729-4735`), then `['code']` (`:4864`) |

Column order and header layout (two header rows):

| # | Header | Data | Formatting |
|---|---|---|---|
| 1..N | fixed labels (`th.csg-fixed`, rowspan 2) (`:4829-4831`) | `_pickVal(row, keys)` (`:4863-4867`) | raw; `'-'` if null or `''` |
| N+1 | `จำนวนวันรวม` (`th.csg-col-total`, rowspan 2). Sticky, per the comment (CSS lives in another file) (`:4832-4835`) | `c.total` (`:4869`) | raw; `'-'` if null |
| then, per group key `g` | `<th colspan=4>` with font colour `STATUS_DEPT_COLORS[g].col`, else `var(--ink)`; no background (`:4836-4841`) | `c[g]` object (`:4871`) | see the sub-columns below |

| Sub-column (row 2, `th.csg-sub`; first one also `csg-sub-start`) (`:4736-4741`, `:4844-4849`) | Field keys |
|---|---|
| วันที่เริ่ม | `dateIn` |
| วันที่สิ้นสุด | `dateout`, `dateOut` |
| ผู้รับผิดชอบ | `assignToName`, `AssignToName` |
| วันที่ใช้ | `dateTotal` |

- **Cells:** class `csg-grp-cell` (the first of each group adds `csg-grp-start`). Values are raw; empty becomes `'-'` (`:4872-4876`). No date or number formatting anywhere.
- **Empty state:** one `<td colspan=totalCols>` showing `DBSUN_I18N.noData` (`:4853-4856`).
- **Total label:** `'ข้อมูลทั้งหมด : ' + fmt(total)` (`:4814-4819`).
- **Sorting:** client-side, on the current page only, by total (`:4799-4806`). Default `'desc'` (`:4775`). Nothing in this file ever changes `_csgSortDir`, so it is always descending.
- **Search:** server-side. `applyCustomerGroupSearch` trims the input, stores it in `_csgSearchTerm` and calls `fetchCustomerGroupPage(1)` (`:4784-4789`). Triggered by Enter or the button (`:845-846`). No client-side case handling.
- **No row click or drilldown.**
- **Pagination:** algorithm P1 (§A9).

#### A2. Status by customer table (`renderStatusByCustomer`, `:4987-5078`)
- **Tab:** `statusByCustomer` (`:322`, `#tabStatusByCustomer` `:897`).
- **DOM targets:**
  - `#statusByCustomerHead` and `#statusByCustomerBody` (`:968`, `:971`)
  - `#statusByCustomerTotalLabel` (`:963`)
  - `#statusByCustomerPagination` (`:980`)
  - search: `#statusByCustomerSearchInput` (`:919-922`)
  - department: `#sbcDeptSelect` (`:927`)
  - step multi-select widget `sbcstep` (`:950-958`)
  - sort pill: `#sbcSortBtn` (`:959`)
- **Data:** `ECDATA2.statusByCustomer`, unwrapped the same way (`:4974-4978`).
- **Fallback columns:** `['ชื่อลูกค้า','รหัส','อาชีพ','ประเทศ']` (`:4989-4991`). Fixed count is `_countFixedCols(...)`, else 4 (`:5004`).
- **Step columns:** the labels are `columnName` after the fixed part (`:5006`). The **data key is positional**, `'step' + (i+1)` (`step1..stepN`), not the label (`:5007`).
- **Fixed cells:** `_fixedFieldKeys(label)`, else positional `_CSG_FIXED_MAP[idx]` = name, code, occupation, country (`:4722`, `:5058`).
- **Header and body otherwise match A1:**
  - `จำนวนวันรวม` comes after the fixed columns and shows `c.total` (`:5031`, `:5063`)
  - step headers are `colspan=4` with no colour (`:5032-5035`)
  - the same four sub-columns, from `_CGRP_SUBS`, read from `c['stepN']` (`:5037-5043`, `:5064-5072`)
- **Empty state:** `DBSUN_I18N.noData` (`:5047-5051`). Total label `'ข้อมูลทั้งหมด : '+fmt(...)` (`:5010-5015`).
- **Sorting:** same comparator as A1, `_sbcSortDir='desc'`, never changed (`:4972`, `:4995-5001`).
- **Search:** server-side via `_sbcSearchTerm` (`:4980-4985`).
- **Step filter:** the multi-select sets `_sbcStepSel` and calls the debounced (300 ms) `_dbApplyFilterChange` (`:1517-1522`, `:6483-6489`). Changing department resets the step to `'all'` and reloads the step list (`:7506-7508`).
- **Pagination:** P1.

#### A3. Shared detail modal `#pipelineModal`, Pipeline mode (`openPipelineModal`, `:5171-5239`)
- **Opened from:** a click on a non-empty Pipeline-matrix cell, calling `openPipelineModal(el.dataset.month /*"01".."12"*/, el.dataset.group)` (`:4612-4616`).
- **Modal markup:** `#pipelineModal` (`:1028`), `#pipelineModalTitle` and `#pipelineModalSub` (`:1033-1034`), `#pipelineModalSearch` (`:1043`), `#pipelineListTable` with tbody `#pipelineListBody` (`:1051-1065`), legacy `<ul id="pipelineList">` hidden (`:1069`), footer `#pipelineModalPagination` (`:1072`).
- **Show:** the modal is re-parented into a body-level host `#dbsunModalHost` so `position:fixed` stays centred (`:7366-7377`). Then class `show` and `aria-hidden=false` are set; the search box gets focus after 100 ms (`:5226-5235`).
- **Close:** any `[data-pipeline-close]` (backdrop or X) or Esc, via `closePipelineModal` (`:2612-2618`, `:2630-2633`, `:6271-6280`).
- **State reset on open:**
  - `_pipelineCtx={group,year,month,page:1,totalPages:1}` and `_statusModalContext=false` (`:5192-5193`)
  - search value cleared; placeholder `'ค้นหาชื่อ / รหัส / ขั้นตอน / ผู้รับผิดชอบ / อาชีพ / ประเทศ...'` (`:5204-5208`)
  - loading rows (`:5211-5214`); the table is shown and the legacy list hidden (`:5216-5219`)
  - the footer is cleared and hidden (`:5221-5223`)
- **Title while loading:** `"<group> - <full Thai month> <year>"` (`:5196-5198`), using `_THAI_MONTHS_FULL` (`:5165-5166`). The sub-title reads `กำลังโหลดข้อมูล…` (`:5199`).
- **Title after load:** the same pattern from `_pipelineCtx` (`:5291-5297`). The sub-title becomes `"<totalRec> รายชื่อ · ปี <year> · หน้า <p>/<tp>"` (`:5298-5302`).

Table columns (`renderPipelineList`, `:5409-5475`; header labels from markup `:1054-1062`):

| # | Header (i18n key) | Field | Format |
|---|---|---|---|
| 1 | col_code | `p.code` | `'-'` if falsy (`:5462`) |
| 2 | col_name | `p.name` | `:5463` |
| 3 | col_latest_step | `p.step` | `:5464` |
| 4 | col_days_pending | `p[dayField]` | `value + ' วัน'`, or `'-'` if null or `''` (`:5458-5459`, `:5465`) |
| 5 | col_owner | `p.assignedTo` | `:5466` |
| 6 | occupation | `p.occupation` | `:5467` |
| 7 | country | `p.country` | `:5468` |
| 8 | col_contact_date | `p.date` | raw string (`:5469`) |
| 9 | col_latest_contact | `p.lastContactDate` | raw string (`:5470`) |

**Which field fills the days column** (`:5421-5424`): Pipeline mode uses `daysInStep`. Status mode uses `daysPending` for pending and `daysToComplete` for completed.

**Row mapping** (`_sunPeopleList`, `:4081-4085`; first non-empty key wins via `_sunFirst` `:3947-3954`):

| Field | Source keys | Default |
|---|---|---|
| code | `prospectCode`, `code`, `leadCode`, `customerCode`, `id`, `leadId` | `-` |
| name | first name from `prospectName`, `name`, `customerName`, `fullName`, `leadName`, `firstName`; last name from `prospectLastname`, `lastName`, `lastname`, `surname`. Shows `first+' '+last` when both exist and differ, else whichever exists, else `-` | `-` |
| step | `procedureName`, `step`, `stepName`, `latestStep`, `activityName`, `status` | `-` |
| date | `stepEntryDate`, `step_entry_date`, `date`, `contactDate`, `createDate`, `updateDate` | `-` |
| lastContactDate | `lastContactDate`, `last_contact_date`, `lastContact` | `-` |
| assignedTo | `assignedTo`, `assignToName`, `assigned_to_name`, `assignTo`, `assigned_to`, `csName` | `-` |
| daysInStep | `daysInStep`, `days_in_step`, `days`, passed through `_sxNum` | 0 |
| daysPending | `daysPending`, `days_pending`, `pendingDays`, `daysInStep`, `days`, passed through `_sxNum` | 0 |
| daysToComplete | `daysToComplete`, `days_to_complete`, `completedDays`, `daysInStep`, `days`, passed through `_sxNum` | 0 |
| occupation | `occupation`, `occupationName`, `job`, `jobName` | `-` |
| country | `country`, `countryName`, `nationality` | `-` |

Envelope fields:
- `currentPage`, `totalPages`, `pageSize`: `_sxNum(...)` or else 1, 1, 20.
- `totalRecords`: `_sxNum(totalRecords)` or else `people.length`.
- `count`: `people.length`.
- Rows come from `r.data` if that is an array, else `_sunArray` (`:4082`, `:4084`).

- **Empty state:** `ไม่พบรายชื่อที่ตรงกับคำค้นหา`, colspan 9 (`:5426-5429`).
- **Sorting (code exists, never triggered):**
  - `_pipelineSortKey=null` and `_pipelineSortDir='asc'` (`:5406-5407`). Neither is set anywhere in the file, and the `th[data-sort-key]` headers have no click handler.
  - If it were active: `daysInStep` sorts numerically on the resolved `dayField` (`:5438-5446`); `date` and `lastContactDate` use a plain `localeCompare` on strings (`:5437`, `:5450`); everything else uses `localeCompare(…,'th',{numeric:true,sensitivity:'base'})` (`:5451`); descending multiplies by -1 (`:5436`).
  - Header arrows: `_updatePipelineSortIcons` toggles `sort-asc` / `sort-desc` on the matching `th` (`:5478-5487`).
- **Search:** the input is reset, but no handler is bound in this file (no listener references `#pipelineModalSearch`). `_pipelineCurrentPeople` is kept "for search" (`:5162`) and never filtered. The API always gets `search=` empty (`:5264`).
- **Pagination:** P2 (§A9).

#### A4. Shared modal, Status mode (`openStatusPopup`, `:5814-5871`)
- **Opened from:** clicking the pending or completed number on an employee master row (A6).
- **Request type:** `typeStr` is `'completed'` or `'pending'` (`:5819`).
- **Title:** `"<emp name or code or '-'> (<empCode>)"` (`:5827`).
- **Sub-title while loading:** `"<typeLabel> (<dept>) · กำลังโหลด… · ปี <year>"` (`:5828`). `typeLabel` is `'ทำต่อแล้ว'` for completed and `'ค้างทำ'` for pending (`:5826`).
- **Year:** `FILTERS.year` unless it is `'all'`, in which case the browser's current year (`:5824-5825`).
- **Context:** `_statusCtx = {group:dept, csCode, empName, type, year, page:1, totalPages:1}` and `_statusModalContext = true` (`:5835-5837`). The same table and loading behaviour as A3 (`:5839-5855`), the same show logic (`:5858-5867`), then `fetchEmployeeLeads(...,1)` (`:5870`).
- **Sub-title after load:** `"<typeLabel> (<group>) · <totalRec> คน · ปี <year>"`, plus `" · หน้า <cur>/<tp>"` only when `totalPages > 1` (`:5927-5934`).
- **Rendered by** `renderPipelineList`, with the days column taken from `daysPending` or `daysToComplete` (`:5935`, `:5422-5423`).

#### A5. Status KPI cards (`renderStatusKPIs`, `:5491-5544`)
- **Target:** `#statusKPIs` (`:689`) in the `status` tab (`#tabStatus` `:671`).
- **Data:** `ECDATA3.statusKpis` (`:5494`). It is loaded by `_dbReloadStatusKpis` from `{ctx}/dashboard/chart-single?chart=statusKpis&<filters>&group=<dept>&ggwBranch=…` (`:6403-6409`, `:7305-7309`, `:7284-7297`). The client maps `statusKpis` to `stage_summary` (`:3973`).
- **Card per `k`:**
  - CSS variables `--sk-col` / `--sk-shadow` from `STATUS_DEPT_COLORS[k.code]`, else `#4f7cff` / `rgba(79,124,255,0.3)` (`:5497`, `:5514`)
  - Header: a badge showing `k.code` (`:5518`), and an `SLA` label with value `String(k.sla)`, or `'-'` if null or undefined (`:5511`, `:5519-5522`)
  - Left column: label `DBSUN_I18N.totalPending`, value `fmt(k.pending)`, sub-line `avg <(k.pendingAvg||0).toFixed(1)> <days> ` plus a red (`#C82909`) `(SLA <slaText(k.slaDriftPending)>)` (`:5525-5532`)
  - Right column: label `totalCompleted`, value `completedDisplay` (class `success`), the same sub-line built from `completedAvg` and `slaDriftCompleted` (`:5533-5539`)
- **Shaping:** if a response passes through `_sunStatusKpis` (`:4012-4037`), these are the key fallbacks:
  - pending: `pendingCount` / `pending` / `pendingLeads`
  - pendingAvg: `avgPendingDays` / `pendingAvg` / `pendingAverageDays`
  - completed: `completedCount` / `completed` / `completedLeads`
  - completedAvg: `avgCompletedDays` / …
  - slaDrift*: null kept as null (`:4019-4022`)
  - sla: `sla` / `slaValue` / `sla_value`
  - code: `group` / `code` / `deptCode` / `department` / `name`

  On the chart-single path `ECDATA3.statusKpis = resp.data` is assigned as-is (`:7313`, `:6406`), so shaping on that path presumably happens server-side **(unverified)**.

#### A6. Employee performance table (`renderStatusTable`, `:5553-5633`)
- **Target:** `#statusTable` / `tbody#statusBody` (`:743`, `:756`). The title uses i18n `employee_performance_table` (`:697`).
- **Controls:**
  - department `#statusDeptSelect`, options CS/AN/PLS/LS/FI/LE/CRM, repopulated from `ECDATA4.activity_group` (`:718-726`, `:7460-7480`)
  - `#statusIncludeBlockedToggle` "สถานะ block" (`:706-710`)
  - `#statusSortBtn` (`:735`)
- **Header** (markup `:746-753`): col_step | kpi_total_leads | col_pending (colour `var(--c2)`) | `เฉลี่ยวันค้าง` | `ค้างอยู่ (SLA)` | col_completed (`var(--c3)`) | `เฉลี่ยวันที่ทำเสร็จ` | `ทำเสร็จ (SLA)`.
- **Department:** `_statusCurrentDept`, else `'CS'` (`:5556`).
- **Loading guard:** while `_statusFetchedKey === null` the table shows a spinner and `DBSUN_I18N.loadingEmployeeData` (`:5559-5564`).
- **Data:** `ECDATA3.statusEmployees[dept]` (`:5565`). Empty shows `ไม่มีพนักงานในแผนกนี้` (`:5567-5570`).
- **Sort:** numeric on `total`, multiplier +1 for `'asc'` and -1 otherwise (`:5573-5578`). `_statusSortDir` is never reassigned, so always descending.

| Col | Master row (`tr.status-row-emp`, `data-emp-idx`, `data-emp-code`) (`:5583-5592`) | Initial sub-row (`tr.status-row-step`, hidden) (`:5594-5606`) | Fetched sub-row (`:5781-5793`) |
|---|---|---|---|
| 1 | `▾` + `code` + `name` | `s.name` | `s.name` or `'-'` |
| 2 | `fmt(total)` | `s.total` raw | `s.total`, or `'-'` if null |
| 3 | `<span.status-num-pending data-dept/emp/emp-code/type=pending>` `fmt(pending)` (clickable) | `s.pending` raw | `s.pending`, or `'-'` if null |
| 4 | `'≈ ' + (pendingAvg\|\|0).toFixed(1) + ' วัน'` | same | `'≈ ' + Number(pendingAvg\|\|0).toFixed(1) + ' วัน'` |
| 5 | `statusSlaCell(slaDriftPending)` | same | same |
| 6 | `<span.status-num-completed … type=completed>` `fmt(completed)` (clickable) | `s.completed` raw | `s.completed`, or `'-'` if null |
| 7 | `'≈ ' + (completedAvg\|\|0).toFixed(1) + ' วัน'` | `'-'` if `completedAvg == null`, else `≈ x.x วัน` (`:5603`) | `'-'` if null **or 0**, else `≈ x.x วัน` (`:5790`) |
| 8 | `statusSlaCell(slaDriftCompleted)` | same | same |

- **Field mapping, master rows** (`_sunEmployeePerformance`, `:4053-4073`):
  - If the response already has department arrays (`CS`, `AN`, `PLS`, `LS`, `LE`, `CRM`, `FI`), those arrays are used **as-is** (`:4057-4065`).
  - Otherwise: code ← `employeeCode` / `csCode` / `code` / `empCode` / `id`; name ← `employeeName` / `csName` / `name` / `empName` / `fullName`; total ← `totalLead` / `total` / `leads` / `leadCount`; pending ← `pendingCount` / `pending`; pendingAvg ← `avgPendingDays` / `pendingAvg`; slaDriftPending raw or null; completed ← `completedCount` / `completed`; completedAvg ← `avgCompletedDays` / `completedAvg`; slaDriftCompleted raw or null; transition; `steps:[]` (`:4070`).
- **Field mapping, steps** (`_sunEmployeeSteps`, `:4074`): name ← `procedureName` / `stepName` / `name` / `step`; the rest as above, with numbers passed through `_sxNum`.
- **Expand / collapse:**
  - Clicking a master row anywhere except the two number spans calls `expandStatusRow`, which toggles class `expanded` and shows or hides `.status-row-step[data-parent=idx]` (`:5610-5619`, `:5635-5655`).
  - The first expand fetches steps by `data-emp-code` (`:5643-5650`). This is guarded by `data-steps-loaded='1'`, which is reset to `'0'` on error so the user can retry (`:5800-5802`).
  - Fetched rows replace the existing sub-rows for that `idx` and are inserted after the master row (`:5775-5796`). The steps are also written into the cache by matching `code` (`:5768-5773`).
  - Rows are not auto-expanded (`:5631-5632`).
- **Drilldown:** clicking a number span stops propagation and calls `openStatusPopup(dept, emp, type, empCode)` (`:5621-5629`). Sub-row spans have no `data-emp`, so they are skipped (`:5623`).
- **Department change:** sets `_statusCurrentDept`, clears `_statusFetchedKey`, re-renders the loading state and refetches (`:7406-7413`).
- **Block toggle:** sets `_statusIncludeBlocked` the same way (`:7430-7437`).

#### A7. Legacy popup list (`renderStatusPopupList`, `:5951-5986`): dead code
- Never called (its name appears only at its declaration).
- Targets `#pipelineList` as `li.status-popup-row`, showing name, code, a badge (`p.badge || p.group`, class `pl-step-<lower>`) and info (class `ok` with a check icon if `p.infoOk`, else `warn` with an hourglass coloured `#d68910`) (`:5966-5983`).

#### A8. All-leads table, start (`renderLeadsTable`, `:5990-6073`; tab `table`, `#tabTable` `:766`)
- **Data:** `ECDATA3.leadsTable`. Rows come from `_sunLeadRows` (`:4075-4078`):
  - `clean(v)`: null or `''` becomes `'-'`, and any value starting with `'0000'` becomes `'-'` (`:4077`)
  - name: `first+' '+last` when both exist and differ
  - envelope: `totalRows` ← `totalRecords` / `totalRows`; `currentPage` default 1; `totalPages` default 1; `pageSize` default 20

| # | Column (markup `:796-808`) | Field (source keys) |
|---|---|---|
| 1 | contact date | `contact_date` (`contactDate`, `contact_date`, `date`) (`:6036`) |
| 2 | code (bold) | `code` (`prospectCode`, `code`, `leadCode`) (`:6037`) |
| 3 | name | `name` (`:6038`) |
| 4 | country | `country` (`:6039`) |
| 5 | occupation | `job` (`occupation`, `job`) (`:6040`) |
| 6 | source | `source` (`channel`, `channelName`, `source`) (`:6041`) |
| 7 | owner | `cs` (`csName`, `cs`) (`:6042`) |
| 8 | collection date | `payment_date` (`collectionDate`, `paymentDate`, `payment_date`) (`:6043`) |
| 9 | group | `group`, rendered as a pill with class `lt-group-pill group-<lowercase group, else cs>` (`:6030`, `:6044`) |
| 10 | latest step | `last_step` (`latestStep`, `lastStep`, `step`, `procedureName`) (`:6045`) |
| 11 | latest owner | `latest_assigned` (`latestAssignToName`, …) (`:6046`) |
| 12 | latest contact | `latest_contact_date` (`:6047`) |
| 13 | position | `position` (`workplacePosition`, `position`) (`:6048`) |

- **Rows:** each main row has `data-lead-code` and `data-lead-idx`. A hidden detail row (colspan 13) contains `div[data-detail-body=idx]` showing `กำลังโหลด...` (`:6050-6057`).
- **Click:** a main row calls `toggleLeadDetail`, which toggles `expanded` and the detail row's visibility (`:6062-6068`, `:6076-6093`). The first expand fetches `lead_list/detail` if the code is present and not `'-'`; otherwise it shows `ไม่มีรหัสลีดสำหรับโหลด timeline` (`:6084-6091`). Guarded by `data-loaded='1'`.
- **Empty state:** `ไม่พบรายการ`, colspan 13 (`:6025-6026`).
- **Total label:** `#leadsTotalLabel` shows `'ข้อมูลทั้งหมด ' + fmt(totalDisplay)` (`:6017-6020`).
- **Pagination:** `renderLeadsPagination(totalPages)` (`:6072`; implemented at `:6229`, which is another agent's scope).

#### A9. Pagination algorithms
- **P1** (customer-group and status-by-customer tables; `:4886-4916`, `:5080-5110`):
  - `totalPages = parseInt(data.totalPages)` or 1; the current page is read from `data.currentPage`.
  - Buttons: prev (`cur-1`, disabled if `cur<=1`), then **pages 1..min(totalPages,10)**. If `totalPages>10`: `…` plus the last page. Then next (`cur+1`, disabled if `cur>=totalPages`). The window is fixed to the first ten pages; it does not slide.
  - Clicks ignore pages below 1, above `totalPages`, or equal to the current page. Otherwise `fetch…Page(page)`. Classes `pg-btn`, `pg-prev`, `pg-next`, `active`, `pg-ellipsis`.
- **P2** (modal; `renderPipelineModalPagination`, `:5321-5403`):
  - Hidden when `tp<=1` (`:5330-5334`).
  - `pageList(cur,total)`:
    - `total<=7`: every page
    - `cur<=4`: `[1,2,3,4,5,…,total]`
    - `cur>=total-3`: `[1,…,total-4..total]`
    - otherwise: `[1,…,cur-1,cur,cur+1,…,total]`
    (`:5346-5355`)
  - Info span: status mode `รวม N รายการ · หน้า p / tp` (`:5360`); Pipeline mode `ปี Y · N รายการ · หน้า p / tp` (`:5373-5375`).
  - Clicks: the same page is ignored. Status mode calls `fetchEmployeeLeads(ctx…, goPage)`; Pipeline mode calls `fetchPipelineDetail(ctx…, goPage)` (`:5389-5402`).

---

### B. Filters and query encoding

All values pass through `encodeURIComponent`. Every URL also gets `&ggwBranch=` (§0). The parameter name `chanel` is spelled that way in the code.

| Param | customer_step_groups `:4922-4936` | customer_status_list `:5116-5132` | pipeline/detail `:5252-5265` | employee_performance `:5679-5692` | employee_performance/steps `:5738-5752` | …/pending_list or …/completed_list `:5882-5899` |
|---|---|---|---|---|---|---|
| year | `FILTERS.year\|\|'2026'` | `\|\|'2026'` | modal year (§C8) | `\|\|'all'` | `\|\|'all'` | `yearSel\|\|FILTERS.year\|\|'all'` |
| month | `\|\|'all'` | same | `monthNum\|\|'all'` (integer 1–12) | `\|\|'all'` | same | same |
| fromdate / todate | `\|\|'all'` | same | **not sent** | sent | sent | sent |
| datebasis | `\|\|'contact'` | same | same (added later, `:5261-5263`) | same (forced to contact on this tab) | same | same |
| employee | `FILTERS.employee\|\|'all'` | same | same | same | same | **row's `csCode`**, else `'all'` (`:5891-5893`) |
| chanel, country, occupation, province, movementtype | each `\|\|'all'` | same | same | same | same | same |
| activitygroup | `FILTERS.activity_group\|\|'all'` | same | **not sent** | sent | sent | **not sent** |
| group | — | — | Pipeline cell's group, else `'all'` | `group\|\|'CS'` | `group` | `group\|\|'CS'` |
| employeeCode | — | — | — | — | `csCode` | — |
| activitystep | — | `_sbcStepSel\|\|'all'` (csv such as `CS01,CS02`) | — | — | — | — |
| search | `_csgSearchTerm` | `_sbcSearchTerm` | always empty `search=` | — | — | omitted (because `searchVal=''`, `:5879-5884`) |
| page | `page` | `page` | `pageNum` | — | — | `pageNum` |
| perPage | `50` | `50` | not sent (server default 20, per the `:4084` fallback) | — | — | `'50'` |
| includeBlocked | — | — | — | `'true'/'false'` | same | same |

**Where `activity_group` and the department come from:**
- The customerGroup tab sets `FILTERS.activity_group` from the `#cgDeptSelect` value, else `'CS'`, when the tab opens (`:7134-7138`) and on change (`:7490`).
- The statusByCustomer tab forces `'CS'` on open (`:7151-7157`); on change it uses the `#sbcDeptSelect` value (`:7503`).
- The status tab uses `_statusCurrentDept` as `group` (`:7186`, `:7408`).
- The cg and sbc selects write the **global** `FILTERS.activity_group`.

**Refresh triggers:**
- The filter modal's apply calls `_refreshCustomerGroupIfActive` (`:2589`).
- A header filter change runs `_dbApplyFilterChange` (300 ms debounce). By active tab it calls `_refreshCustomerGroupIfActive` (refetches page 1 of whichever customer table is active) or `_refreshStatusIfActive` (refetches employee performance and the KPIs) (`:6483-6516`, `:6415-6433`).
- Opening a tab always refetches: customerGroup, statusByCustomer and status (`:7130-7196`); table (`:7208-7211`).

---

### C. Every client-side calculation

Again: nothing in scope computes a day count, average, total, percentage or SLA comparison from raw data. All of those are API values. The list below is everything the client does compute.

| # | Calculation | Expression (short) | Line |
|---|---|---|---|
| C1 | Customer-group row sort | `dir*(Number(a.total\|\|0)-Number(b.total\|\|0))`, `dir = asc?1:-1`; on a copy of the list | `:4801-4805` |
| C2 | Status-by-customer row sort | identical | `:4996-5000` |
| C3 | Fixed-column count | count leading recognised labels; `\|\| 5` (customer group) / `\|\| 4` (status by customer) | `:4765-4772`, `:4809`, `:5004` |
| C4 | Step data keys | `'step'+(i+1)` | `:5007` |
| C5 | Empty-row colspan | `fixed + groups*4 + 1` | `:4825`, `:5021` |
| C6 | "Total records" label | `totalRecords != null ? totalRecords : customerList.length`, then `fmt()` | `:4816-4818`, `:5012-5014` |
| C7 | P1 pagination | `parseInt(totalPages)\|\|1`; `maxShow=Math.min(totalPages,10)`; prev `cur-1` / next `cur+1`; disabled `cur<=1`, `cur>=totalPages`; after fetch `parseInt(currentPage)\|\|page` | `:4890-4906`, `:4951`, `:5084-5100`, `:5147` |
| C8 | Pipeline modal year | `String(new Date().getFullYear() - (pipelinePage-1))`, where `pipelinePage = _pipelineCurrentPage>0 ? it : 1` (browser clock, not `FILTERS.year`) | `:5184-5187` |
| C9 | Modal month | `parseInt(monthKey,10)\|\|0`; label only if 1..12; API gets `monthNum\|\|'all'` | `:5173-5176`, `:5253` |
| C10 | `fetchPipelineDetail` guards | `pageNum = page>0?page:1`; `baseYear = parseInt(year)`, else current year if NaN or 0 | `:5245`, `:5248-5250` |
| C11 | Modal total pages | `data.totalPages!=null ? (parseInt(...)\|\|1) : 1` | `:5286` |
| C12 | Modal record count | `data.totalRecords != null ? data.totalRecords : (data.count\|\|0)`. `_sunPeopleList` always sets `totalRecords = _sxNum(totalRecords)\|\|people.length`, so a server value of 0 becomes the row count | `:5299`, `:5928`, `:4084` |
| C13 | Status popup context | `page = data.currentPage\|\|pageNum`; `totalPages = data.totalPages\|\|1`; page suffix only if `totalPages>1` | `:5922-5923`, `:5932-5933` |
| C14 | Status popup year | `FILTERS.year` if set and not `'all'`, else browser year | `:5824-5825` |
| C15 | P2 page list | §A9; `p = parseInt(cur)\|\|1`; `tp = parseInt(total)\|\|1`; `yearLabel = parseInt(ctx.year)\|\|current year` | `:5324`, `:5328`, `:5346-5355`, `:5373` |
| C16 | Days cell | `v!=null && v!=='' ? v+' วัน' : '-'`. Missing source values are already 0 from `_sxNum`, so they show `0 วัน` | `:5458-5459`, `:4083` |
| C17 | Modal sort comparators (inactive) | numeric `dir*(Number(a[f]\|\|0)-Number(b[f]\|\|0))`; date: string `localeCompare`; text: `localeCompare('th',{numeric:true,sensitivity:'base'})` | `:5443-5451` |
| C18 | KPI "completed" display | `fmt(k.completed)`, then `'-'` if the result is `'0'` (pending has no such rule) | `:5498-5499`, `:5527` |
| C19 | KPI averages | `(k.pendingAvg\|\|0).toFixed(1)`, `(k.completedAvg\|\|0).toFixed(1)` | `:5528`, `:5536` |
| C20 | KPI SLA drift | `slaText(v)`: null or undefined becomes `'-'`, else `Number(v).toFixed(1)+' '+DBSUN_I18N.days` | `:5503-5507`, `:5531`, `:5537` |
| C21 | KPI SLA value | `String(k.sla)` escaped, or `'-'` if null; no unit, no rounding | `:5511` |
| C22 | `statusSlaCell` | null, undefined or `''` becomes `'-'`; `!isFinite(Number(v))` becomes `'-'`; else `'≈ '+num.toFixed(1)+' วัน'` | `:5546-5551` |
| C23 | Employee sort | `(Number(a.total\|\|0)-Number(b.total\|\|0)) * (asc?1:-1)` on a copy | `:5573-5578` |
| C24 | Master-row formatting | `fmt(total/pending/completed)`; `'≈ '+(avg\|\|0).toFixed(1)+' วัน'` | `:5585-5591` |
| C25 | Sub-row formatting | initial: raw numbers, `completedAvg==null` becomes `'-'`; fetched: `null` becomes `'-'`, `Number(pendingAvg\|\|0).toFixed(1)`, `completedAvg` null **or 0** becomes `'-'` | `:5598-5604`, `:5785-5791` |
| C26 | Filter signature | `[year,month,fromdate,todate,datebasis,employee,chanel,country,occupation,province,activity_group,movementtype]` (each `\|\|'all'`, datebasis `\|\|'contact'`) joined with `'\|'`; returns `'default'` if `FILTERS` is missing; fetched key = `group+':'+sig` | `:5658-5674`, `:5721` |
| C27 | Leads paging values | `totalDisplay = lt.totalRows\|\|rows.length`; `currentPage = lt.currentPage\|\|_leadsTablePage\|\|1`; `totalPages = lt.totalPages\|\|1` | `:5995-5998` |
| C28 | Leads client filter (inert) | `q = _leadsTableSearch.trim().toLowerCase()`; haystack = name, code, country, job, cs, latest_assigned, lowercased, matched with `indexOf`; filtered count = `q ? filtered.length : totalDisplay` | `:6002-6015` |
| C29 | Name joins | `(first&&last&&first!==last) ? first+' '+last : (first\|\|last\|\|'-')` | `:4078`, `:4083` |
| C30 | Leads `clean()` | null or `''` becomes `'-'`; a value starting with `'0000'` becomes `'-'` (zero-date guard) | `:4077` |

---

### D. Fetch calls

`{U}` stands for `{ctx}/dashboard/api/v1/sundashboard/` (proxied to the external service; §0). Every call is GET with `Accept: application/json` and `ggwBranch` appended.

| Function | URL | Response consumed | On success | On error |
|---|---|---|---|---|
| `fetchCustomerGroupPage(page)` `:4919-4964` | `{U}customer_step_groups?…` (§B) | `_sunUnwrap`, then `currentPage`, `totalPages`, `totalRecords`, `columnName[]`, `customerList[]` (`code`, `name`, `occupation`, `country`, `firstContact`, `latestAssignToName`, `total`, `<GROUP>:{dateIn, dateout, assignToName, dateTotal}`) | stored in `ECDATA2.customerGroup` (a non-object becomes an empty shell), then `renderCustomerGroup()` (`:4947-4952`) | console only; shell `{currentPage:page,totalPages:1,columnName:[],customerList:[]}`, so the table shows the fallback headers and `noData`. **No error text for the user** (`:4954-4960`) |
| `fetchStatusByCustomerPage(page)` `:5113-5160` | `{U}customer_status_list?…&activitystep=` | same envelope; rows have `step1..stepN:{…}` and `total` | `ECDATA2.statusByCustomer`, then render (`:5141-5148`) | same silent fallback (`:5150-5156`) |
| `fetchPipelineDetail(group,year,month,page)` `:5242-5318` | `{U}pipeline/detail?…` | `_sunPeopleList`, then `people[]`, `totalPages`, `totalRecords` / `count` | sets `_pipelineCtx.page` and `.totalPages`, title, sub-title, table, P2 (`:5278-5307`) | sub-title `โหลดข้อมูลไม่สำเร็จ — <msg>`; table row `โหลดข้อมูลไม่สำเร็จ` (`:5308-5314`) |
| `fetchEmployeePerformanceByGroup(group)` `:5676-5732` | `{U}employee_performance?…` | `_sunEmployeePerformance`, then `data[group]` array | `ECDATA3.statusEmployees[group] = array` (or `[]`), `_statusFetchedKey` set, render (`:5705-5723`) | table row `โหลดข้อมูลไม่สำเร็จ — <msg>`, colspan 8 (`:5724-5728`) |
| `fetchEmployeeSteps(group,csCode,idx,tbody)` `:5735-5807` | `{U}employee_performance/steps?…&employeeCode=` | `_sunEmployeeSteps`, then an array | patches the cache by code; replaces the sub-rows (`:5763-5797`) | console only; unlocks `stepssLoaded='0'` for retry (`:5798-5803`) |
| `fetchEmployeeLeads(group,csCode,empName,type,year,page)` `:5874-5949` | `{U}employee_performance/completed_list` or `/pending_list` (`:5878`) | `_sunPeopleList(data,group,year,'all')`, then `people[]`, `currentPage`, `totalPages`, `totalRecords` / `count` | `_statusCtx`, title, sub-title, table, P2 (`:5914-5938`) | same messages as the Pipeline modal (`:5939-5945`) |
| `fetchLeadDetail(prospectCode, idx)` `:6096-6118` | `{U}lead_list/detail?prospectCode=` | `_sunLeadDetail`, giving a timeline of `contact_date`, `lead_txno`, `group`, `step`, `assigned_to`, `change_date` (`:4080`) | `renderLeadDetail` (`:6107-6108`; rendering is out of scope) | `โหลด timeline ไม่สำเร็จ — <escaped msg>` (`:6110-6114`) |

**Related calls just outside scope (one line each):**
- Status KPIs: `{ctx}/dashboard/chart-single?chart=statusKpis&…&group=` (`:6405-6408`).
- Step master data: `{ctx}/dashboard/masterdata-activitystep?activitygroup=` (`:6948-6967`).
- Leads list: `{U}lead_list?…&perPage=20` (`:6178-6227`).

---

### F. Loading, caching, stale requests, auth

- **Global indicator:** the fetch monkey-patch drives `#globalApiLoading` (`:1228-1265`).
- **Per-widget loading states:**
  - Customer tables: initial skeleton in the markup only (`:883-886`, `:972-975`). No placeholder on page changes; the old rows stay until the response arrives.
  - Modal: a `กำลังโหลด...` row on open and on every page fetch (`:5214`, `:5271`, `:5851`, `:5907`). Pipeline sub-title `กำลังโหลดข้อมูล…` (`:5199`).
  - Employee table: spinner plus i18n text while the key is null (`:5559-5563`); `กำลังโหลด...` while fetching (`:5697-5698`).
  - Steps: no indicator.
  - Lead detail: `กำลังโหลด...` (`:6054`).
- **Caching:**
  - `ECDATA2.customerGroup` / `statusByCustomer` (latest page only).
  - `ECDATA3.statusEmployees[dept]` per department (`:5715`), with steps merged in by code (`:5768-5773`).
  - Per-DOM-row flags `data-steps-loaded` (`:5643-5644`) and `data-loaded` (`:6084-6085`).
  - Opening a tab always refetches, with no cache check (`:7189`).
- **Stale-request guards: none.**
  - `_statusFetchedKey` is only ever compared to `null` (`:5559`). The signature is stored (`:5721`) but never compared, so a late response is never rejected.
  - No AbortController and no request token anywhere in scope.
  - Inferred consequences (unverified): a late response for a previously selected department re-renders the current department's bucket, which can briefly show "no employees" or stale data; a late Pipeline-detail response can overwrite a Status popup that opened afterwards, since both write `#pipelineListBody` and the title.
- **Auth expiry:** no handling of 401 or a login redirect. Any non-OK status becomes a generic `HTTP <status>` error. An HTML login page returned with status 200 would fail in `r.json()` and land in the catch (inferred).
- **Bad-shape guards:** `console.warn` and return, leaving the loading row in place (`:5280-5283`, `:5916-5919`). `_sunPeopleList` always returns an object, so this branch is effectively unreachable.

---

### G. Permissions and roles

- **No role or permission checks in scope.**
- **Branch scoping only:** every call gets `ggwBranch` from the session attribute `ss_branch_code`, or `'all'` (`:1099`, `:1118-1121`).
- **Status popup scoping:** it sets `employee=<row csCode>` and so overrides the header's employee filter (`:5891-5893`).

---

### H. Bugs and oddities (facts unless marked inferred)

1. `_sunEndpoint` is defined twice; the first copy is dead (`:3942`, `:7273`, comment `:3939-3941`).
2. Every fetch computes an unused `basePath` (§0).
3. The sort buttons `#statusSortBtn`, `#cgSortBtn` and `#sbcSortBtn` (`:735`, `:870`, `:959`) have no handler in this file. `_statusSortDir`, `_csgSortDir` and `_sbcSortDir` are never reassigned, so sorting is always descending by total. `DBSUN_I18N.sortAsc` / `sortDesc` are unused (`:1136-1137`).
4. The modal's `th[data-sort-key]` headers (`:1054-1062`) have no click handler and `_pipelineSortKey` stays null (`:5406`), so the sort code at `:5432-5453` is dead.
5. The modal search box has no listener, so it does nothing. `search=` is always sent empty (`:5264`); the popup omits it (`:5881-5884`).
6. The customer tables sort only the 50 rows of the current server page (`:4802`, `:5000`, `perPage=50` at `:4936`), so the order is not global.
7. P1 pagination always shows pages 1–10 plus the last page (`:4897-4904`). Pages 11 to N-1 are reachable only with prev/next, and no button is highlighted while on them.
8. Fixed-column detection depends on Thai substrings in API labels (`:4754-4761`). English or renamed labels drop to positional fallbacks. A non-fixed label containing `รหัส` or `ชื่อ` would be misclassified (inferred).
9. Status-by-customer cells read `step1..N` by position (`:5007`) rather than by header label, so label and data can drift apart (inferred).
10. The comment says `_CSG_SUBS` (three sub-columns, no assignee) is used for status-by-customer (`:4722-4727`), but the code uses the four `_CGRP_SUBS` (`:5021`, `:5039`, `:5066`). `_CSG_SUBS` and `_SBC_PALETTE` (`:4967-4969`) are unused.
11. Positional fallbacks disagree: `_CSG_FIXED_MAP` is name, code (`:4722`) while `_CGRP_FIXED` is code, name (`:4729-4731`).
12. The year default is a hard-coded `'2026'` for the customer tables (`:4922`, `:5116`) but `'all'` for the employee endpoints (`:5679`, `:5738`).
13. The Pipeline modal year comes from the browser clock minus the main Pipeline page index (`:5184-5187`), not from `FILTERS.year`. It does not send `fromdate`, `todate`, `activitygroup` or `perPage` (`:5252-5265`).
14. The modal title shows the raw `monthKey` while loading when the month is out of range (`:5176`) but an empty string after load (`:5294`).
15. The `data.count` fallback is effectively dead, and a real `totalRecords=0` becomes `people.length` (`:4084`, `:5299`).
16. Missing day values show `0 วัน` instead of `-`, because of the `_sxNum` default (`:4083`, `:5459`).
17. KPI zeros are inconsistent: completed 0 shows `-` but pending 0 shows `0` (`:5499` vs `:5527`). `k.sla` is shown without a unit while drift values carry one (`:5511` vs `:5506`).
18. Sub-row `completedAvg` rules differ between the initial render (`:5603`) and fetched rows (`:5790`). Sub-row counts are not passed through `fmt` (`:5598`, `:5785`).
19. `emp.steps.forEach` (`:5594`) throws if a department-grouped response (used as-is, `:4061-4064`) has items without `steps` (inferred).
20. Fetched step rows are inserted visible (`:5783`, no `display:none`) even if the user collapsed the row before the response arrived (inferred).
21. The employee-performance error message puts `err.message` into the HTML unescaped (`:5727`); the lead-detail error escapes it (`:6113`).
22. `ECDATA2` and `ECDATA3` are `const` (`:4087`, `:4093`), so the `window.ECDATA2 = {}` / `window.ECDATA3 = {}` fallbacks (`:4948`, `:4956`, `:5144`, `:5152`, `:5712`) are dead.
23. `renderStatusPopupList` (`:5951`) and `_pipelineModalRenderer` (set at `:5203` and `:5841`, never read in scope) are dead.
24. Leads table:
    - `_leadsTableSearch` is never assigned (`:4108`, `:6002`); the real search variable is `_leadsSearchKeyword`, sent to the server (`:6169-6175`).
    - `#leadsTableCountTop` and `#leadsTableCountFiltered` do not exist in the markup (`:6012-6015`).
    - `LEADS_PAGE_SIZE=12` (`:4109`), the "20 rows" comment (`:5991`) and `perPage=20` (`:6188`) disagree.
25. Hard-coded Thai in JS and markup instead of `DBSUN_I18N`: `ข้อมูลทั้งหมด : ` (`:4818`) vs `ข้อมูลทั้งหมด ` (`:6019`), `จำนวนวันรวม` (`:4835`), `วัน` (`:5459`, `:5550`), `ไม่มีพนักงานในแผนกนี้` (`:5568`), column headers (`:749-753`). The total label overwrites the i18n placeholder text (`:874`).
26. The cg and sbc department selects and the statusByCustomer tab-open write the **global** `FILTERS.activity_group` (`:7490`, `:7503`, `:7153`). That value then leaks into other tabs' requests, for example `lead_list` (`:6194`) (inferred side effect).
27. The two P2 pagination branches are duplicated except for the info text (`:5358-5385`).
28. A comment names the endpoint `/dashboard/employee-leads` (`:5815`), but the code calls `employee_performance/pending_list|completed_list` (`:5878`).
29. The popup labels completed as `ทำต่อแล้ว` and pending as `ค้างทำ` (`:5826`), while the table headers use the `col_completed` / `col_pending` i18n keys (`:748`, `:751`).

---

<a id="part-4"></a>

## ส่วน 4

## Legacy CRM dashboard `dashboard_company.xhtml`, JS lines 6096–7541 (read-only)

I read the whole scope and checked the helpers and globals it uses. I changed and ran nothing.

**Citation key:** `dc:NNNN` means `crm/web/pages/dashboard_company.xhtml:NNNN`. To get the required form, replace `dc:` with `crm/web/pages/dashboard_company.xhtml:`. Where another file is cited, its path is written out.

**Globals used in this scope (defined elsewhere):**
- `DB_API_BASE = contextPath + '/dashboard'` (dc:1092).
- `DB_GGWBRANCH` comes from session attribute `ss_branch_code` (dc:1099).
- `_dbGgwbranchParam(url)` appends `ggwBranch=<branch or 'all'>` using `?` or `&` as needed (dc:1118-1121).
- `FILTERS` defaults (dc:1300-1305): `year:'2026'`, `datebasis:'contact'`, every other key `'all'`.
- `ECDATA4` holds master data from server-side EL (dc:1288-1298) and is refreshed by `/masterdata-all` (dc:3880-3925).
- `ECDATA2` (dc:4087) and `ECDATA3` (dc:4093) hold tab data.
- `_statusCurrentDept='CS'` (dc:4100), `_statusFetchedKey=null` (dc:4102), `_statusIncludeBlocked=false` (dc:4104), `_leadsTablePage=1` (dc:4107).
- `STATUS_DEPT_COLORS` (dc:4110-4118), `fmt` = `Intl.NumberFormat('en-US')` (dc:2711), `escapeHtml` (dc:2713).

---

### A. Tabs

**Tab order in the nav markup:** calendar, kpi, overview (active by default), lead, steps, pipeline, status, customerGroup, statusByCustomer, table (dc:288-326).

**Pane id rule:** `'tab' + first letter upper-cased + rest`, e.g. `tabStatusByCustomer` (dc:7063). All 10 panes exist (dc:333, 479, 567, 627, 671, 766, 820, 897, 988, 1007).

**Steps `switchTab(tabName)` runs for every tab** (dc:7056-7093):
1. Toggles `.active` and `aria-selected` on the buttons and `.active` on the panes (dc:7057-7064).
2. Toggles body classes (dc:7066-7073): `tab-pipeline-active`, `tab-status-active`, `tab-steps-active`, `tab-customer-group-active`, `tab-status-by-customer-active`.
3. Calls `_dbApplyBasisForTab(tab)` then `_dbSyncDateBounds(false)` (dc:7082-7083). They must run before any fetch, because each fetch reads `FILTERS.datebasis` at that moment (dc:7079-7080).
4. Calls `_dbApplyHeaderFilterState(tab)` after those two (dc:7088).
5. Sets `#dbDateRange` to `display:none` only on pipeline (dc:7092-7093).
6. Filters are kept across tab switches (no reset to "all", dc:7075-7077). The date range is the exception: see H11.

**Per-tab behaviour, in the order `switchTab` handles them:**

| Tab | On open | Lazy or eager / reload rule | On filter change (`_dbApplyFilterChangeNow`) |
|---|---|---|---|
| overview | After 80 ms, resizes every ECharts instance (dc:7096-7103). Calls `refreshAllChartsFromApi()` and `fetchOverviewKpi()` (dc:7105-7106). | First load is at boot via `_dbFireInitialLoad` (dc:3867-3876). Refetches on every switch to this tab. | Same two calls (dc:6494-6496). |
| lead | `_dbReloadLeadBreakdown()` → `chart-single?chart=leadBreakdown` (dc:7110-7118, 7343-7362). Falls back to `renderLeadBreakdownCharts()` if the reload function is missing (dc:7114-7115). | Lazy; refetches on every open. | `_dbReloadLeadBreakdown()` (dc:6497-6498). |
| pipeline | `fetchPipelinePage(1)` (dc:7123-7127). A comment says year comes from the page, not `FILTERS.year` (dc:7122). | Lazy; refetches every open. | `fetchPipelinePage(1)`. A comment says pipeline ignores year/month/fromdate/todate/datebasis (dc:6509-6511). |
| customerGroup | Sets `FILTERS.activity_group = #cgDeptSelect.value \|\| 'CS'` (dc:7134-7138), then `fetchCustomerGroupPage(1)`, falling back to `renderCustomerGroup()` (dc:7139-7143). | Lazy; refetches every open. | `_refreshCustomerGroupIfActive()` → `fetchCustomerGroupPage(1)` (dc:6502-6503, 6423-6427). |
| statusByCustomer | Forces `FILTERS.activity_group='CS'` and `#sbcDeptSelect.value='CS'` (dc:7151-7157). Re-renders the dept widget (dc:7159), resets `_sbcStepSel='all'` (dc:7161), calls `_sbcLoadActivitySteps('CS')` (dc:7162), then `fetchStatusByCustomerPage(1)` (dc:7163-7167). | Lazy; refetches every open; dept is reset to CS every time. | `fetchStatusByCustomerPage(1)` (dc:6428-6432). |
| status | `renderStatusYearFilters()` (dc:7179). Then `renderStatusTable()` to show a placeholder (dc:7188). Then `fetchEmployeePerformanceByGroup(dept)` with dept defaulting to CS (dc:7186, 7190-7192). Then `_dbReloadStatusKpis()` (dc:7195). The old mock loader is skipped on purpose (dc:7180-7182). | Lazy; always refetches, no cache check (dc:7189). | `_refreshStatusIfActive()` = employee_performance + statusKpis (dc:6506-6508, 6415-6420). |
| steps | `_dbReloadGroupPanels()` (dc:7201-7205). | Lazy; refetches every open. | `_dbReloadGroupPanels()` (dc:6499-6501). |
| table | `fetchLeadsPage(1)` (dc:7208-7212). | Lazy; refetches every open. | `fetchLeadsPage(1)` (dc:6504-6505). |
| calendar | Puts the prefetched HTML into `#calendarFrame.srcdoc` (dc:7219-7249). See E. | Prefetched at idle on boot; injected once only (`data-loaded` guard). | None (no branch in the dispatcher; header filters are inert). |
| kpi | `_dbLoadKpiFrame('switch-tab')` (dc:7260-7262). See E. | Loaded eagerly at page entry (dc:7390-7391); never reloaded. | None. |

#### Widgets rendered in scope

**1. Group panels (steps tab), `#groupPanelsContainer` (dc:622; renderer dc:6300-6385)**
- Data comes from `ECDATA2.groupPanels`. The function's own `data` argument is ignored (dc:6304).
- Group code `'000'` is removed (dc:6305-6311).
- Empty or not an array: shows an empty-state box with `DBSUN_I18N.noData` (dc:6312-6316).
- Each panel is a `col-12 col-lg-6` card (2 per row on large screens) with class `fade-up delay-(idx%4+1)` (dc:6327, 6365).
- Element ids: `groupPanel-<code>`, `groupCount-<code>`, `groupSteps-<code>` (dc:6366, 6375, 6379).
- Panel fields:

| Visual | Source field | Fallback |
|---|---|---|
| Badge | `p.code` \|\| `p.group` | — (dc:6321, 6369) |
| Title | `p.name` \|\| `p.groupName` | `GROUP_META[code].name`, then code (dc:6323) |
| Subtitle | `p.desc` \|\| `p.subtitle` \|\| `p.groupDescription` | `GROUP_META[code].desc`, then `''` (dc:6324) |
| Count + label "ลีด" | `p.total` | null → 0 (dc:6326, 6375-6376) |
| Colour (CSS vars `--group-color`, `--group-shadow`) | `STATUS_DEPT_COLORS[code]` | `#4f7cff` (dc:6294-6297, 6367) |

- `GROUP_META` fallback names/descriptions exist for CS, AN, PLS, LS, FI, LE, CRM (dc:6283-6291).
- Colour map (dc:4111-4117): CS `#00d4a8`, AN `#9C6F63`, PLS `#4f7cff`, LS `#ffb84d`, LE `#a26bff`, CRM `#F01685`, FI `#ef4444`.
- Step rows, from `p.steps[]`:
  - rank = `s.rank`, else `j+1` (dc:6346)
  - name = `s.name` \|\| `s.step` (dc:6343)
  - number = `fmt(count)` followed by `(pct.toFixed(1)%)` (dc:6354)
  - bar = `.step-bar` with a computed width (dc:6357)
- A group with no steps shows `noData (CODE)` (dc:6331-6333).
- No click or drill-down is bound.

**2. Leads table detail timeline (table tab)**
- Opened by clicking a main row: `toggleLeadDetail` → `fetchLeadDetail` (dc:6062-6067, 6084-6087).
- `renderLeadDetail` (dc:6121-6166) shows a header: clock icon, "ประวัติขั้นตอน ลีด", the code, and "`<count>` รายการ" (dc:6127-6133).
- Six columns: contact date, txn code (monospace 11.5px), group pill, step, assignee, status-change date. Fields: `t.contact_date`, `t.lead_txno`, `t.group`, `t.step`, `t.assigned_to`, `t.change_date`, each with fallback `'-'` (dc:6143-6161).
- Pill class = `lt-group-pill group-<lower(group)>` (dc:6153).
- Empty: "ไม่พบประวัติขั้นตอน" (dc:6136).

**3. Leads pagination `#leadsTablePagination` (dc:815; dc:6229-6269)**
- Hidden when `totalPages <= 1` (dc:6232).
- Buttons: prev/next chevrons (dc:6242, 6256); page 1, last page, and current ±1; a `…` span wherever there is a gap (dc:6245-6254).
- Click → `fetchLeadsPage(n)`, server-side paging (dc:6259-6268).

**4. Lead tab charts.** Ids are listed in `_dbLeadChartIds` (dc:7324-7330):
- `chartLeadBreakdownOccupation`, `…BusinessType`, `…District`, `…Channel`, `…Team`, `…SalePerson`
- `chartLeadSuccessRateSalePerson`, `chartLeadSuccessRateTeam`

Rendering is done by `renderLeadBreakdownCharts`, which is out of scope (dc:3578). Each instance is resized 80 ms after load (dc:7332-7341).

**5. Status KPI cards.** Data goes into `ECDATA3.statusKpis`, then `renderStatusKPIs()` (out of scope, dc:5491) is called (dc:6405-6407).

**6. Dept widgets** (button, menu, search box) proxy a hidden native `<select>`:
- `cgDeptSelect/Menu/Btn`, `sbcDeptSelect/Menu/Btn`, `statusDeptSelect/Menu/Btn` (dc:6913-6915).
- `_dbDeptWidgetRender` builds the menu from the select's options, marks the current value active, and sets the button label to the selected option's text (dc:6917-6944).
- Clicking an item sets the select value and dispatches `change` (out of scope, dc:1502-1508).

**7. Pipeline modal close.** `closePipelineModal` removes `show`, sets `aria-hidden="true"`, and blurs the focused element (dc:6271-6280). Called from dc:2616 and dc:2632.

**8. Modal re-hosting.** `_dbHostModalAtBody(el)` creates `#dbsunModalHost` (class `dbsun-root`, `display:contents`) on `<body>` and moves the modal into it. This escapes transformed ancestors so `position:fixed` centres correctly (dc:7364-7377). Used at dc:2417, 5231, 5863.

---

### B. Filters

#### Query encoding

**Leads table, `lead_list`** (dc:6181-6195). Every value goes through `encodeURIComponent`; missing values fall back as shown:
- `year` (`'all'`), `month` (`'all'`), `fromdate` (`'all'`), `todate` (`'all'`), `datebasis` (`'contact'`)
- `search` (`_leadsSearchKeyword`), `page`, `perPage='20'`
- `employee`, `chanel`, `country`, `occupation`, `province`, `activitygroup` (from `FILTERS.activity_group`), `movementtype` (all `'all'`)
- `ggwBranch` is added by `_sunEndpoint` (dc:7280).

**`chart-single`, built by `_dbTabChartQs`** (dc:7284-7298). Same keys as above, but:
- the `year` fallback is **`'2026'`**, not `'all'`;
- no search or paging;
- extras: `chart=` (dc:7308), `&group=<dept>` for statusKpis only (dc:6408), then `ggwBranch` appended last (dc:7308-7309).

#### Filter keys

| Filter | Default | Values / format | Notes |
|---|---|---|---|
| year | `'2026'`, forced again at init (dc:1301, 3786) | 4-digit string or `'all'` | Not 4 digits → date inputs disabled and from/to = `'all'` (dc:6625-6633). |
| month | `'all'` | `'1'`..`'12'` (months API returns `{value:"1"}`, dc:2314) | Parsed with `parseInt` for the date bounds (dc:6639-6640). |
| fromdate / todate | Bounds of the selected year/month | Sent to the API as ISO `YYYY-MM-DD`; shown on screen as `DD/MM/YYYY` (dc:6459) | Default after boot: full year, `2026-01-01`..`2026-12-31` (dc:6763, 6646-6647). |
| datebasis | `'contact'` | `contact` \| `lead` \| `wfs` | Per a comment: contact = `ggwprospect.contact_date`, lead = `lead.txdate`, wfs = first `workflowstep.txdate` (dc:6438-6440). |
| employee | `'all'` | `'all'` or comma-joined codes, e.g. `NE134,NE107` (dc:6769, 6820) | The comma is sent as `%2C` because of `encodeURIComponent` (dc:6189). Choosing "all" clears every selection (dc:6805-6808). |
| activity_group → `activitygroup` | `'all'` | Uppercase codes such as `CS` (dc:7136, 7152) | One key shared by the header "group" dropdown (dc:1334) and all dept selects (dc:7137, 7153, 7490, 7503). |
| chanel / country / occupation / province / movementtype | `'all'` | Master-data values | Header dropdowns map source→chanel, group→activity_group, and occupation/country/movementtype/employee under the same names (dc:1330-1338). Province has no header mapping (set elsewhere, unverified). |
| search (leads only) | `''` | Trimmed text from `#leadsSearchInput` (dc:6173-6174) | Applied by Enter or the button (dc:781-782); resets to page 1 (dc:6175). |
| group (statusKpis only) | `_statusCurrentDept` \|\| `'CS'` | Dept code | A comment says the backend ignores it and returns all depts (dc:6400-6402). |
| activitystep (statusByCustomer) | `_sbcStepSel='all'` | `'all'` or CSV, e.g. `CS01,CS02` (dc:6850-6852) | Sent by `fetchStatusByCustomerPage` (dc:5132). Reset to `'all'` on tab entry (dc:7161) and on dept change (dc:7506). |
| includeBlocked | `false`; checkbox forced unchecked at bind (dc:7429) | boolean | Sent by employee_performance, its `/steps`, `/pending_list`, `/completed_list` calls (comment dc:7421-7423; encoding is out of scope). |
| ggwBranch | Session branch, or `'all'` | — | Added to every call (dc:1118-1121, 7280, 7308, 6951). |

#### Date bounds (`_dbSyncDateBounds`, dc:6612-6672)
- **Month selected:** min = `Y-MM-01`, max = `Y-MM-<last day>`. **Otherwise:** `Y-01-01`..`Y-12-31` (dc:6642-6648).
- Bounds are stored in `dataset.minIso` / `dataset.maxIso` and copied to the native picker's `min`/`max` (dc:6649-6652).
- **Month = all:** always forces the full year, ignoring earlier values (dc:6654-6658).
- **Specific month:** keeps the current values only if `keepValues` is true and they are inside the new bounds; if from > to after that, both reset to the bounds (dc:6660-6665).
- `keepValues` is `true` when year or month changes (dc:1594, 2359) and `false` on bind and on every tab switch (dc:6763, 7083).

#### Typed or picked dates (`_dbOnDateInputChange`, dc:6676-6707)
1. Parse the input; if invalid, use the bound (from → min, to → max) (dc:6683-6684).
2. Clamp to [min, max] (dc:6685-6686).
3. If from > to, move the other side to match (dc:6691-6693).
4. Write `FILTERS.fromdate/todate = iso || 'all'` (dc:6702-6703), then call the debounced refresh (dc:6706).

Bindings (dc:6710-6765):
- Text inputs: `change` event, and Enter on `keydown` (dc:6723-6731).
- Calendar button, the native input, or the text box: open via `native.showPicker()`, falling back to focus + click (dc:6733-6755).
- Native `change`: copy into the text box as DMY, then run the handler above (dc:6756-6760).
- Each element is bound once, guarded by `dataset.bpBound`.
- Called from `initDashboard` (dc:3794).

#### Date basis per tab (`_dbApplyBasisForTab`, dc:6531-6552)
- `DB_BASIS_LOCKED_TABS=['status']` (dc:6451): radios disabled and value forced to `'contact'` (dc:6538, 6541-6545).
- `DB_BASIS_WFS_TABS=['customerGroup','statusByCustomer']` (dc:6452): `lead` is coerced to `contact`. On all other tabs, `wfs` is coerced to `contact` (dc:6547-6548).
- Which radio options are visible is decided by CSS (`crm/web/pages/dashboard.xhtml:217-221`).
- The radio UI is re-synced afterwards (dc:6519-6523).

#### Header enable/disable (`_dbApplyHeaderFilterState`, dc:6576-6607)
- `DB_FILTER_DISABLED_TABS=['calendar','kpi']` (dc:6574).
- On those tabs, three boxes (`#dbBasisGroup`, `.page-header-left`, `.page-header-right`) get `inert`, `aria-disabled`, opacity `0.45` and `pointer-events:none`. Any open `.hdr-dd-menu.show` is closed (dc:6578-6606).
- It deliberately never touches `.disabled`, which other functions own (dc:6563-6569).
- CSS rules elsewhere (`crm/web/pages/dashboard.xhtml`):
  - pipeline hides daterange, year, month and group (629-632);
  - status hides month and group (633-634);
  - customerGroup and statusByCustomer hide group (635-636);
  - movementtype is visible only on steps, pipeline, status, customerGroup and statusByCustomer (643-650).

#### Debounce and persistence
- `_dbApplyFilterChange` debounces with `setTimeout(..., 300)` and clears the previous timer (dc:6485-6489).
- Callers: header dropdowns (dc:1603), employee toggle (dc:1536), step toggle (dc:1522), date input (dc:6706), basis radio (dc:6719), master-data movementtype (dc:3919).
- **No `localStorage` or `sessionStorage` anywhere in the file** (grep found none). State lives in memory only, and year is forced to 2026 on load (dc:3786).

#### Multi-selects
- **Employee:**
  - Menu = search box + "all" + items (dc:6781-6799).
  - Button label: none selected → `DBSUN_I18N.employee`; one → that name; several → `employee (N)` (dc:6824-6832).
  - Search matches label or code, case-insensitive (dc:6835-6844).
  - Options come from `ECDATA4.employee` (dc:1293, 1352-1359).
- **Step:** same pattern (dc:6855-6901).
  - Options come from `GET /dashboard/masterdata-activitystep?activitygroup=<dept||CS>&ggwBranch=…`, returning `[{value,label}]` (dc:6948-6968).
  - Clicking toggles values without closing the menu (dc:1513-1523).

#### Dept selects
- `_populateDeptSelect` fills options from `ECDATA4.activity_group`. If that is empty, the 7 hard-coded options stay. The previous value is restored if still present, else the first option (dc:7460-7480).
- `#cgDeptSelect` change → `FILTERS.activity_group`, then `fetchCustomerGroupPage(1)` (dc:7488-7494).
- `#sbcDeptSelect` change → activity_group set, step reset to all, steps reloaded, then `fetchStatusByCustomerPage(1)` (dc:7501-7510).
- `#statusDeptSelect` is only populated here (dc:7514-7519). Its change handler is in `_bindStatusDept`: sets `_statusCurrentDept`, clears `_statusFetchedKey`, calls `renderStatusTable()`, then `fetchEmployeePerformanceByGroup(dept)` (dc:7402-7415).
- `#statusIncludeBlockedToggle` change → sets the flag, clears the key, re-renders, refetches (dc:7430-7439).
- `window._dbRepopulateDeptSelects` re-fills all 3 selects and widgets after `/masterdata-all` returns (dc:7522-7533, 3909).

---

### C. Client-side calculations

| # | What | Expression | Line |
|---|---|---|---|
| 1 | Group step bar width (relative to the panel's largest step, not the server %) | `max = max(1, …count)`; `barPct = (sCnt / max) * 100` | dc:6335-6339, 6347 |
| 2 | Step % label (taken from the server) | `Number(s.pct ?? s.percentage ?? 0).toFixed(1)` | dc:6345, 6354 |
| 3 | Null handling | count, total and pct: null → 0; rank: null → `j+1` | dc:6326, 6337, 6344-6346 |
| 4 | Number format | `fmt` = Intl `en-US` grouping | dc:2711, 6354, 6375 |
| 5 | Animation stagger | `'delay-' + ((idx % 4) + 1)` | dc:6327 |
| 6 | Group exclusion | `String(code\|\|group).trim() !== '000'` | dc:6308-6309 |
| 7 | Timeline count | `data.count \|\| timeline.length` (the normalizer always sets count = length, dc:4080) | dc:6125 |
| 8 | Page list | keep `i===1 \|\| i===total \|\| p-1<=i<=p+1`; ellipsis if `i - prev > 1`; prev disabled `p<=1`, next disabled `p>=total`; click accepted if `1<=n<=total` | dc:6247, 6251, 6242, 6256, 6263 |
| 9 | Current page | `parseInt(data.currentPage,10) \|\| page` | dc:6216 |
| 10 | Zero-pad | `(n<10?'0':'')+n` | dc:6454 |
| 11 | Last day of month | `new Date(y, m, 0).getDate()` (m is 1–12) | dc:6457 |
| 12 | Parse DMY | regex `^([0-3]?\d)\/([01]?\d)\/(\d{4})$`; reject month outside 1–12 or day outside 1..last day | dc:6460, 6473 |
| 13 | ISO → DMY | split on `-` and reverse; `''` for empty or `'all'` | dc:6462-6466 |
| 14 | Date comparisons | Plain string comparison of zero-padded ISO dates | dc:6663-6665, 6685-6686, 6691 |
| 15 | Multi-select labels | `label + ' (' + n + ')'` when n > 1 | dc:6831, 6885 |
| 16 | Disabled header | `opacity = '0.45'` | dc:6588 |
| 17 | Lead breakdown guard | `(data && typeof data==='object') ? data : {}` | dc:7349 |

Edge case on #1 and #2: a non-numeric count gives `width: NaN%`, and a non-numeric pct prints `"NaN"`. Neither is guarded (dc:6347, 6354).

---

### D. Fetch calls (all GET, no request body, no explicit `credentials` option)

| Caller | URL template | Response → visual | Error handling |
|---|---|---|---|
| `fetchLeadDetail` (dc:6096-6118) | `{ctx}/dashboard/api/v1/sundashboard/lead_list/detail?prospectCode=<code>&ggwBranch=<b>` (dc:6099, 7280) | `_sunLeadDetail` maps array items: `contactDate`, `leadTxno`, `procedureGroupCode`, `procedureName`, `assignToName`, `changeDate` (dc:4080) → timeline table. | Non-OK → throws `HTTP <status>`; detail body shows "โหลด timeline ไม่สำเร็จ — msg" (dc:6103, 6113). |
| `fetchLeadsPage(page)` (dc:6178-6227) | `…/sundashboard/lead_list?<params from B>&ggwBranch=` (dc:6196) | `_sunLeadRows` (dc:4075-4078) → `ECDATA3.leadsTable`, then `renderLeadsTable()`. Rows come from `data[]`. Field mapping: `contactDate`, `prospectCode`, `prospectName`+`prospectLastname`, `country`, `province`, `channel`, `csName`, `collectionDate`, `group`, `latestStep`, `occupation`, `workplacePosition`, `latestAssignToName`, `latestContactDate`. `clean()` turns null/`''` and values starting with `0000` into `'-'`. Paging fields: `totalRecords`, `currentPage`, `totalPages`, `pageSize`. | Loading row "กำลังโหลด..." (colspan 13, dc:6201); failure row "โหลดข้อมูลไม่สำเร็จ" (dc:6222). |
| `_sbcLoadActivitySteps(group)` (dc:6948-6968) | `{ctx}/dashboard/masterdata-activitystep?activitygroup=<g\|\|CS>&ggwBranch=` | `[{value,label}]` → step menu. | Failure → empty list (only "all" remains) (dc:6963-6967). |
| `_dbLoadTabChart(name, apply, extraQs, onError)` (dc:7305-7322) | `{ctx}/dashboard/chart-single?chart=<name>&<_dbTabChartQs><extraQs>&ggwBranch=` | `resp.data \|\| []` passed to `apply`. `groupPanels` → `ECDATA2.groupPanels` + `renderGroupPanels`. `statusKpis` (+`&group=`) → `ECDATA3.statusKpis` + `renderStatusKPIs`. `leadBreakdown` → `ECDATA.leadBreakdown` + `renderLeadBreakdownCharts`. | Logs to console; calls `onError` only if provided. Only leadBreakdown passes one (dc:7356-7361). |
| `_dbPrefetchCalendarFrame` (dc:6989-6999) | `{ctx}/pages/dashboard_calendar_frame.xhtml`, `Accept: text/html` | HTML text → `srcdoc` | Resets the memoized promise and rethrows (dc:6994-6997). |
| `_dbLoadKpiFrame` (dc:7001-7054) | `{ctx}/pages/dashboard_kpi_frame.xhtml`, `Accept: text/html` | HTML after placeholder substitution → `srcdoc` | Error page inside `srcdoc` (dc:7044-7049). |

Calls into functions that are out of scope: `refreshAllChartsFromApi`, `fetchOverviewKpi`, `fetchPipelinePage`, `fetchCustomerGroupPage`, `fetchStatusByCustomerPage`, `fetchEmployeePerformanceByGroup`.

**Routing.** The second `_sunEndpoint` (dc:7273-7281) builds `DB_API_BASE + '/api/v1/sundashboard/' + endpoint + qs` and adds ggwBranch. This is the same-origin proxy, which forwards the whole query string (dc:7278).

---

### E. KPI frame and calendar frame

**Why srcdoc:** the server sends `X-Frame-Options: DENY`, so `iframe.src` cannot be used. Both frames are fetched as HTML and assigned to `srcdoc`, with `src` removed first (dc:7215-7216, 7234-7235, 7039-7040). Both iframes start as `src="about:blank"` (dc:998, 1015).

**Calendar frame `#calendarFrame`**
- **URL and params:** `#{request.contextPath}/pages/dashboard_calendar_frame.xhtml`. No filters and no branch are passed (dc:6991-6992). The frame has its own filters (dc:6557-6558).
- **Prefetch timing:** at init via `requestIdleCallback(…, {timeout:4000})`, or `setTimeout(1500)` where that API is missing (dc:3834-3847). The promise is memoized so repeated clicks don't refetch (dc:6985-6990).
- **First open:** guarded by `data-loaded` / `data-loading`. The `#calendarFrameLoading` overlay is shown, then hidden on the iframe's first `load` event (dc:7224-7231).
- **Error:** `srcdoc` shows "โหลดปฏิทินไม่สำเร็จ — msg" and `data-loading` is cleared so the next click retries (dc:7239-7244).
- **Reload:** never. Once loaded it stays, and only the overlay is hidden on later visits (dc:7245-7246). Filter changes have no effect.
- **Server-side cost (per comments):** the frame's EL makes blocking remote calls during render; a TTL cache was added server-side (dc:6973-6981).

**KPI frame `#kpiFrame`**
- **URL:** `#{request.contextPath}/pages/dashboard_kpi_frame.xhtml` (dc:7012, 7021).
- **Placeholder substitution:**
  - `__GOLDAPI__` → `<ctx>/goldapi`, the same-origin proxy (dc:7037);
  - `__GGW_BRANCH__` → the raw `DB_GGWBRANCH` value (dc:7038).
- **APIs the frame calls**, as logged (dc:7016-7020), all with `?ggwBranch=`:
  - `/eventmovements?page=1&perPage=20`
  - `/masters/task-types`, `/masters/pillar-tasks`, `/masters/prospects`, `/masters/products`
- **Timing:** eager. Loaded on DOMContentLoaded via `setTimeout(…, 0)` from `_bindDbTabs` (dc:7390-7391). Opening the tab calls it again, which is a no-op once loaded (dc:7260-7262).
- **Guards:** same `data-loaded` / `data-loading` pattern; the overlay is hidden on `load` (dc:7005-7011).
- **Error:** `srcdoc` shows "โหลดรายการงาน KPI ไม่สำเร็จ — msg" (dc:7048).
- **Reload:** never; filters are inert on this tab (dc:6572-6574).

---

### F. Loading, caching, errors, expired auth
- **Loading placeholders:**
  - leads table: text row (dc:6201);
  - lead detail: "กำลังโหลด..." set when the row is created (dc:6054);
  - group panels: "กำลังโหลด..." div (dc:6391);
  - lead charts: skeleton calls (dc:7344-7346), but they likely do nothing (see H7);
  - frames: overlay spinners (dc:992-997, 1009-1014).
- **Caching:**
  - memoized calendar-frame promise (dc:6988-6999);
  - iframe `data-loaded` flags;
  - lead detail fetched once per rendered row, because `dataset.loaded` is set *before* the fetch (dc:6084-6085);
  - nothing else is cached client-side, and every tab refetches on open.
- **Empty states:** `DBSUN_I18N.noData` (dc:6315, 6333); "ไม่พบประวัติขั้นตอน" (dc:6136).
- **Expired auth: no handling in scope.** Every caller only checks `!r.ok` and throws `HTTP <status>` (dc:6103, 6205, 6955, 6993, 7022, 7311). There is no 401 redirect. If an expired session returns a 200 login page to the frame fetches, that page would be injected into `srcdoc` (unverified).
- **No stale-response protection** (no AbortController or generation counter) in `fetchLeadsPage`, `_dbLoadTabChart` or `fetchLeadDetail` (dc:6203, 7310, 6101). Out-of-order responses can overwrite newer ones.

### G. Permission / role checks
None in scope. Data scoping is only the session branch, sent as `ggwBranch` (dc:1099, 1118-1121, 7280, 7308, 6951, 7038). The KPI tab is shown to every branch (markup comment dc:292-293), and there is no branch check in `switchTab` or `_dbLoadKpiFrame` (dc:7260-7262, 7001-7054).

### H. Bugs and oddities (facts)
1. **`_sunEndpoint` is declared twice.** The first (dc:3942-3946) calls the external `SUN_API` base directly. The second (dc:7273-7281) goes through the same-origin proxy. Function hoisting means the last one wins, as a comment admits (dc:3939-3941).
2. `basePath` is computed but never used (dc:6098, 6180).
3. **Client-side leads filter is dead.** `_leadsTableSearch` (dc:4108) is read at dc:6002 but never assigned. The real search uses `_leadsSearchKeyword` (dc:6169) sent to the server.
4. `perPage` is hard-coded to `'20'` (dc:6188), while `LEADS_PAGE_SIZE=12` (dc:4109) is never used here.
5. `renderGroupPanels(data)` ignores its argument and reads `ECDATA2.groupPanels` (dc:6300, 6304). It only works because `_dbReloadGroupPanels` writes `ECDATA2` first (dc:6393).
6. Group panels have no `onError` callback, so a failed request leaves "กำลังโหลด..." on screen permanently (dc:6391-6395).
7. **`_dbSkel` is not visible globally.** It is declared inside `fireRender`, within the IIFE at dc:1314-2678 (declared at dc:2274). The `typeof _dbSkel === 'function'` checks at dc:7345, 7353 and 7358 are therefore false, and lead-chart skeletons never show. This conclusion comes from reading the scopes, not from running it. It contradicts the comment at dc:7327-7328.
8. A comment says "6 lead charts" (dc:7109); the list has 8 (dc:7325-7329).
9. `GROUP_META` names disagree with the hard-coded dept options: PLS "Pre-Loan Stage" vs "Pre Loan Service", LE "Loan Execution" vs "Legal Service" (dc:6286, 6289 vs dc:721, 724). FI's description is a copy of LS's (dc:6287-6288).
10. The detail pill fallback `'cs'` can never apply, because the normalizer defaults to `'-'`. The resulting class is `group--` (dc:6153 vs dc:4080).
11. **Date range is lost on every tab switch.** `switchTab` calls `_dbSyncDateBounds(false)` (dc:7083), resetting from/to to the year or month bounds. This contradicts the "keep filters" comment (dc:7075-7077).
12. statusByCustomer resets the dept to CS on every entry (dc:7153-7157), while customerGroup keeps its select value (dc:7137).
13. **`FILTERS.activity_group` is shared** by the header "group" dropdown (dc:1334) and the dept selects (dc:7137, 7153, 7490, 7503). A dept picked inside a tab leaks into other tabs' queries. No header label sync exists in scope (UI desync unverified).
14. **Hidden filters are still applied.** movementtype is hidden on overview, lead and table (`crm/web/pages/dashboard.xhtml:643-650`) but still sent (dc:6195, 7297). Month and group are hidden on status (`crm/web/pages/dashboard.xhtml:633-634`) but still sent by `_dbTabChartQs` (dc:7287, 7296).
15. The `year` fallback differs: `'2026'` in `_dbTabChartQs` (dc:7286) vs `'all'` in `lead_list` (dc:6181).
16. A comment says the parameter is named `ggwbranch` (dc:7279); the code sends `ggwBranch` (dc:1120).
17. The KPI frame's `__GGW_BRANCH__` gets the raw, possibly empty, branch (dc:7038), while the log line uses `|| 'all'` (dc:7016).
18. Error text is concatenated into `srcdoc` without escaping (dc:7048, 7243).
19. The KPI frame is loaded at page entry even if the tab is never opened (dc:7390-7391). Comments call this tab "Gold-only" (dc:6572, 7253), but the markup shows it to all branches (dc:292).
20. statusKpis sends both `group=` and `activitygroup=` (dc:6408, 7296). The dept-change handler does not reload the KPIs (dc:7413).
21. A comment in the status branch says the table shows "loading" because `_statusFetchedKey` is null (dc:7184-7185). `switchTab` never clears that key, so stale rows may show until the response arrives (unverified; `renderStatusTable` is out of scope).
22. The "bad shape" branch in `fetchLeadsPage` can never run, because `_sunLeadRows` always returns a `rows` array (dc:6210 vs dc:4078).
23. The leads `search` keyword (a customer code or name) travels in the GET query string (dc:6186), and the detail call logs `prospectCode` to the console (dc:6100).
24. Comments in scope contain internal IP addresses and a public demo hostname (dc:7025-7030, 7272). Values are omitted here; they should be scrubbed.
25. The employee, step and dept menus escape `"` in values and `<`/`>` in labels, but not `&` (dc:6794-6795, 6870-6871, 6930-6931).

---

<a id="part-5"></a>

## ส่วน 5

## Legacy CRM page spec: `dashboard_kpi_frame.xhtml` ("KPI-EventMovement" tab frame)

**Citation convention:** a bare `Lnnnn` means `crm/web/pages/dashboard_kpi_frame.xhtml:nnnn`. Other files are cited by short name:
- `company:` = `crm/web/pages/dashboard_company.xhtml`
- `View:` = `crm/src/java/com/ace/manage/content/CalendarDashboardView.java`
- `Bean:` = `crm/src/java/com/ace/manage/bean/CalendarDashboardBean.java`

I read the backing bean only because the first data load comes from it, through `#{calendarDashboardView.kpiListDataJson}` at L1035.

**This page has no charts.** There are no ECharts or other chart libraries (only Bootstrap, Font Awesome and Google Fonts are loaded, L21–24). There are no KPI cards or charts. The page is one editable table, "รายการงาน KPI" (KPI task list), with inline create, edit and delete of EventMovement records (L873, L953). The file's header comment calls it `kpi_list.xhtml` (L3–4).

---

### A. Page structure (display order)

| # | DOM id | Label (literal) | What fills it | Behaviour |
|---|---|---|---|---|
| 1 | `.page-title` / `.page-sub` | "รายการงาน KPI" / "โครงสร้างคอลัมน์อ้างอิงตามสเปค Book1.xlsx" (L873–874) | static | – |
| 2 | `kpiBranchSelect` | "สาขา :" (L878) | **commented out** (L877–882) | dead; see B and H |
| 3 | `kpiListSearchInput` + `kpiListSearchBtn` | placeholder "ค้นหา เลขที่เอกสาร / ประเภทงาน / ลูกค้า / ผู้รับผิดชอบ", button "ค้นหา" (L888–894) | user | Enter or click runs `applyKpiListSearch()` (L890–894, L1727–1734) |
| 4 | `kpiTaskTypeSelect`, `kpiJobTitleSelect`, `kpiProspectSelect`, `kpiProductSelect`, `kpiStatusSelect` | hidden placeholders "ประเภทงานทั้งหมด / หัวข้องานทั้งหมด / ลูกค้าทั้งหมด / บริการทั้งหมด / สถานะทั้งหมด" plus "ทั้งหมด" (L905–924, L1049–1055) | masters and statusOptions (B) | change triggers a server reload (B) |
| 5 | `kpiSortBtn` (`kpiSortIcon`, `kpiSortLabel`) | "เรียงจากมากไปน้อย" / "เรียงจากน้อยไปมาก"; tooltip says it sorts by วันที่เริ่มกิจกรรม (L927–930, L3050–3051) | – | toggles `sortDesc` and goes back to page 1 (L3046–3054) |
| 6 | `kpiListTotalLabel` | "ข้อมูลทั้งหมด : N รายการ" (L931, L1645) | count of the filtered client rows | – |
| 7 | `kpiToolbarActions`: `kpiNewBtn`, `kpiSaveBtn`, `kpiCancelBtn` | "New" / "บันทึก" / "ยกเลิก" (L938–947) | – | New shows when no row is being edited; Save and Cancel show while editing (L2227–2238). Handlers: `onKpiNew` L1794, `onKpiToolbarSave` L2241, `onKpiToolbarCancel` L2249 |
| 8 | `kpiListTable` (`kpiListHead`, `kpiListBody`) | columns below | `KPI_DATA.columns` / `records` | skeleton placeholder until the first render (L957–961) |
| 9 | `kpiListPagination` | prev/next chevrons, page buttons, "…" | client paging | (C) |
| 10 | `kpiRowMenu` | "แก้ไข" / "ลบ" (L970–979) | opened by the ⋮ button | moved under `<body>` (L2987). Positioned next to the button with a flip-up fallback (L2260–2277). Closes on any outside click, scroll or resize (L3010–3018) |
| 11 | `kpiFileInput` (hidden) | accept `image/*,.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt`, no `multiple` (L983–985) | shared by all upload buttons | (D) |
| 12 | `kpiAddMasterModal` | "เพิ่มข้อมูลใหม่", fields "code" / "ชื่อเมนู" (L988–1008) | – | **unreachable** (H) |
| 13 | `kpiAttachModal` (`kpiAttachTitle`, `kpiAttachList`, `kpiAttachAddBtn`, `kpiAttachDoneBtn`) | title = column title; buttons "เพิ่มรายการ", "ปิด", "เสร็จสิ้น" (L1013–1025, L1928–1934) | the row's attachment items | read-only mode hides Add and Done (L1936–1937) |

#### Table columns

- The column spec comes from the server (`View:566-586`). Column titles: txno "เลขที่เอกสาร", pillar "Pillar", kpitasktype "ประเภทงาน", kpijobtitle "หัวข้องาน", kpiproduct "บริการ", prospect "ลูกค้า", startdate "วันที่เริ่มกิจกรรม", detail "รายละเอียด", closedate "วันที่ปิดกิจกรรม", eventstatus "สถานะ", solution "สรุปการดำเนินงาน", channel "ช่องทาง", priority "ระดับ", kpitopic "หัวข้อ KPI", keyfigure "key figure", kpiunit "KPI Unit", responsibleby "ผู้รับผิดชอบ", createby "ผู้จัดทำ", createtime "เวลาที่สร้างเอกสาร".
- The client re-orders the columns using `KPI_COLUMN_ORDER` (L1167–1173, L2688–2706).
- It then injects `targetDate` "เป้าหมายวันที่เสร็จสิ้น" right after `detail` (L2709–2718).
- An untitled action column is prepended (L1191, L1675).
- The first 9 data columns plus the action column are sticky (`KPI_FIXED_COLS=9` L1162; CSS nth-child 1–10, L270–295).
- Each `<th>` tooltip shows "field : type" (L1186–1187).

| Order | Field | Cell type (L1077–1097) | Read mode | Edit mode | API read field (`mapEventToKpiRecord` L2409–2457) |
|---|---|---|---|---|---|
| 0 | (action) | – | ⋮ button opens the row menu (L1669–1675) | same ⋮ button | – |
| 1 | txno | text | text, or "-" | **nothing shown** (L1542–1544) | `txno` \|\| `refDocNo` \|\| `id` (L2413) |
| 2 | pillar | select (master `pillars`, matchKey `code`, L1105) | shows **pillarCode**, not the name (L1318–1319) | master dropdown | `pillar`, `pillarId`, `pillarCode` |
| 3 | kpitasktype | select (master `taskTypes`) | name | master dropdown; a change re-renders the row (L2841–2844) | `kpiTaskTypeName`, `kpiTaskTypeId` |
| 4 | kpijobtitle | select (master `jobTitles`, matchKey `name`) | name | master dropdown | `kpiPilerTaskName`, `kpiPilerTaskId` |
| 5 | kpiproduct | select (master `products`) | name | master dropdown; a change reloads levels (L2835–2837) | `kpiProductName`, `kpiProductId` |
| 6 | prospect | select (master `prospects`) | name | master dropdown | `prospectName`, `prospectId` |
| 7 | channel | select (master `contacts`) | name | master dropdown | `contactChannelName` \|\| `channel`, `contactChannelId` |
| 8 | priority ("ระดับ") | select (master `levels`) | name | master dropdown; a change recomputes the target date (L2846–2850) | `kpiLevelName` \|\| `priority`, `kpiLevelId` |
| 9 | eventstatus | select (no master) | text | plain select of `statusOptions` plus the current value (L1590–1601) | `eventStatus` |
| 10 | startdate | datetime | 2 lines: dd/mm/yyyy, then HH:mm:ss (L1496–1504) | `datetime-local step=1` (L1488–1492) | `startDate` |
| 11 | detail | text-upload | text plus a 📎 button with a file-count badge; "-" if there is no text and no items (L1506–1531) | text input plus 📎 that opens the editable popup (L1614–1634) | `detail`, `createAttachItems[]` |
| 12 | targetDate | (special) | `targetDate` \|\| `targetClose`, shown on 2 lines (L1290–1311) | editable `datetime-local` **only if** `kpitasktypeObj.taskType === 'trackingsetdate'` (L1298–1303); otherwise read-only | `targetClose` (L2437–2438) |
| 13 | closedate | datetime | 2 lines | `datetime-local` | `closeDate` |
| 14 | solution | text-upload | like detail | like detail | `solution`, `successAttachItems[]` |
| 15 | kpitopic | select (master `kpiTasks`) | name | master dropdown | `kpiTopic` (L2445) |
| 16 | keyfigure | text | text | plain text input (no numeric type) (L1635–1636) | `keyFigure` |
| 17 | kpiunit | select (master `units`) | name | master dropdown | `kpiUnit` (L2447) |
| 18 | responsibleby | select (master `employees`) | name | master dropdown | `assingToName` \|\| `responsibleName`, `assingToId` |
| 19 | createby | select (master `employees`) | `createByName` \|\| `createby` (L1320–1322) | **nothing shown** (L1556–1558) | `createByName` \|\| `createBy` |
| 20 | createtime | date | 2 lines | new row: nothing; existing row: read-only (L1547–1552) | `createTime` |

**Master-dropdown rendering (L1562–1589):**
- Option value is `item[matchKey]` (default `id`); the label is `item.name`.
- The selected option is the one where `rec[idKey]` matches. If there is no id, it falls back to matching `item.name === value`.
- If nothing matches, the first option shows the current value with value `''`. Otherwise the first option is "เลือก".
- The selected master object is stored in `rec[field+'Obj']` (L1582).

**Attachment popup (`kpiAttachModal`):**
- Edit mode: one row per item, with a number, a text input ("ข้อความรายการที่ n"), a 📎 upload button with a count, a 🗑 delete-item button, and per-file chips with a × delete (L1998–2030).
- Edit mode always shows at least 2 items, padding with empty ones (L1922–1926).
- Read mode: only non-empty items; text or "-", file chips that open in a new tab (images get thumbnails), or "— ไม่มีไฟล์แนบ —". If nothing is visible it shows "ไม่มีข้อมูล" (L1972–1995).

**Drill-down:** none. File chips open `f.url` in a new tab (`target=_blank`, L1982, L2003). There is no navigation to other pages.

---

### B. Filters

| Control | Default | Option source | Value / label | Query param (L2459–2486) | Client-side filter too |
|---|---|---|---|---|---|
| `kpiListSearchInput` | `''` | – | trimmed text (L1728) | `search=` | case-insensitive substring over every column value, and over attachment item texts for detail/solution (L1197, L1222–1232) |
| `kpiTaskTypeSelect` | `''` (placeholder) | `masters/task-types` (L2140) | `name` as both value and label; trimmed, de-duplicated, blanks skipped (L2627–2647) | `kpiTaskTypeName=` | `r.kpitasktype === value` (L1207) |
| `kpiJobTitleSelect` | `''` | `masters/pillar-tasks` (L2141) | name | `kpiJobTitleName=` | `r.kpijobtitle ===` (L1210) |
| `kpiProspectSelect` | `''` | `masters/prospects` (L2143) | name | `prospectName=` | `r.prospect ===` (L1213) |
| `kpiProductSelect` | `''` | `masters/products` (L2142) | name | `kpiProductName=` | `r.kpiproduct ===` (L1216) |
| `kpiStatusSelect` | `''` | `KPI_DATA.statusOptions` from the server (L3028–3034): distinct `eventStatus` values in the first load, or if none, the defaults "เปิดงาน / กำลังดำเนินการ / รอตรวจสอบ / ปิดงาน" (`View:589-591, 622-633`) | string | `eventStatus=` | `r.eventstatus ===` (L1204) |
| Branch | `KPI_GGW_BRANCH` = session `ss_branch_code`, injected by the parent (L2078; `company:1099, 7038`) | `masters/branches` (L2108) **never called** because the select is commented out | – | `ggwBranch=` | – |

- **Constant query params, always sent empty:** `id=, kpiProductCode=, detail=, solution=, kpiTaskTypeId=, kpiJobTitleId=, prospectId=, kpiProductId=, startDate=, closeDate=`. Paging is fixed at `page=1&perPage=20` (L2468–2485). There is no date-range filter.
- **"All" handling:** "ทั้งหมด" and the placeholder both have value `''`, which is sent as an empty param (comment L2489). The placeholder reappears when the value is `''` (L2621–2625).
- **On change:** sets `kpiState[key]`, sets `page=1`, then `reloadKpiList()`. On failure it logs to the console and re-renders the old data (L2655–2663, L3035–3043). The search and every filter affect the table, the total label and the pagination.
- **Re-fill:** when the masters reload, the current value is kept if it still exists, otherwise it is reset to `''` (L2632, L2648–2651).
- **Persistence:** none. State lives only in the in-memory `kpiState` (L1037–1047). There is no storage or URL state.

---

### C. Client-side calculations

| # | What | Expression / rule | Line |
|---|---|---|---|
| 1 | Filter equality | exact `!==` on names for status, taskType, jobTitle, prospect, product | L1204–1218 |
| 2 | Search | `q.toLowerCase()`; `String(v).toLowerCase().indexOf(q) !== -1` over `KPI_DATA.columns`; attachment items via `it.text` | L1197, L1222–1232 |
| 3 | Sort | by **startdate string**: `sortDesc ? y.localeCompare(x) : x.localeCompare(y)`; missing values become `''`; default is descending | L1044, L1234–1237 |
| 4 | Pending new row | pulled out of filtering and sorting, then `unshift`ed to the top | L1198–1203, L1238–1240 |
| 5 | Total label | `rows.length`, including the pending new row; not the API total | L1645 |
| 6 | Page count | `Math.max(1, Math.ceil(rows.length / 10))`; page size 10 | L1046, L1655 |
| 7 | Page clamp and slice | if `page > totalPages`, then `page = totalPages`; `slice((page-1)*10, +10)` | L1656–1660 |
| 8 | Pager window | show p if `p===1 \|\| p===totalPages \|\| Math.abs(p-cur)<=2`; "…" when `p-prev>1`; pager hidden if `totalPages<=1`; prev/next disabled at the ends | L1685–1712 |
| 9 | File-count badge | `items.reduce((s,it)=>s+(it.files\|\|[]).length,0)`; hidden when 0 | L1511–1513, L1621–1623, L1999 |
| 10 | "Has items" | any item with `text.trim()` or `files.length` | L1514–1516, L1973–1975 |
| 11 | **Target completion date** (`computeTargetDate`) | reads `rec.priorityObj.sla` and `.kpiUnitCode`; returns `''` if either is missing or `sla` is NaN | L1252–1256 |
| 11a | Base date | parse `startdate` (`T` becomes a space; y/m/d h:m:s as **local time**; missing parts default to 1 or 0); if there is no startdate, use `new Date()` | L1258–1269 |
| 11b | Add SLA | `'Hour'`: `+sla*3600*1000` ms; `'Day'`: `+sla*86400*1000` ms; any other unit returns `''` (case-sensitive) | L1271–1273 |
| 11c | Output | `yyyy-MM-dd HH:mm:ss`, zero-padded | L1274–1276 |
| 11d | Triggers | changing priority (L2846–2850); changing startdate when `rec.priorityObj` is set (L2865–2869) | |
| 12 | keyFigure | `parseFloat(rec.keyfigure)`; NaN becomes `0` | L2327, L2355, L2372, L2390 |
| 13 | Reference id in the create payload | `found ? found.id : parseInt(idVal,10)`; NaN becomes `0`; lookup is by id first, then by exact name | L2296–2321 |
| 14 | API id mapping | `parseInt(api[key])`; returns `String(v)` if `v > 0`, else `''` | L2405–2408 |
| 15 | Date display | `"yyyy-MM-dd[ HH:mm:ss]"` becomes `{date:"dd/mm/yyyy", time: substring(11)}`; `null` if shorter than 10 characters | L1406–1415 |
| 16 | Date to input | space becomes `T`; length 10 gets `T00:00:00`, length 16 gets `:00`; cut to 19 | L1451–1462 |
| 17 | Input to record | `T` becomes a space; length 16 gets `:00`; cut to 19 | L1463–1472 |
| 18 | Record to API timestamp | `T` becomes a space; length 10 gets ` 00:00:00`, length 16 gets `:00`; cut to 19; empty stays `''` | L1473–1484 |
| 19 | Now | local `yyyy-MM-dd HH:mm:ss` | L1438–1445 |
| 20 | Attachment payload | drops items with no text and no files; existing files (no `base64`) go to `attachFile: [url]`; new files go to `attachFileBase64List: [base64]` | L1379–1403 |
| 21 | Base64 | `reader.result.split(',')[1]`, which strips the `data:...;base64,` prefix | L2901 |
| 22 | isImage | API files: extension regex `/\.(png\|jpe?g\|gif\|webp\|bmp)$/i` on the decoded last URL segment; new files: MIME `/^image\//` | L1352–1361, L2905 |
| 23 | Master de-duplication | first occurrence by trimmed name wins (filters and `names()`) | L1125–1134, L2636–2647 |
| 24 | Pillar fallback | P1…P10 if `masters.pillars` is empty (effectively dead, see H) | L1139–1142 |

There is **no** rounding (`toFixed`, `Math.round`), no `toLocaleString`/`Intl`, no percentages, averages, target-vs-actual figures, rankings or colour thresholds. The CSS has only dark-theme colours and sticky-column widths, with no status or threshold classes (L726–834, L270–303).

---

### D. API calls and CRUD

#### How the base URL is resolved

- `KPI_GOLD_API = '__GOLDAPI__'` (L2077).
- The parent fetches this page's HTML and runs a global regex replace of `__GOLDAPI__` with `{contextPath}/goldapi` (`company:7037`). That is the same-origin BFF proxy to `dashboard-triplesale-service /api/v1/{path}` (`company:7032-7035`).
- `__GGW_BRANCH__` is replaced with `DB_GGWBRANCH = '#{sessionScope.ss_branch_code}'` (`company:1099, 7038`).
- An older raw private-IP base is still mentioned in comments (L2076, `company:7025`); the value is omitted here.

#### Shared wrapper `kpiApiCall(url, rec, method)` (L2044–2071)

- Default method is POST. Header `Accept: */*`.
- For anything other than GET or DELETE it sends a JSON body made of `rec` minus keys starting with `_`, with `Content-Type: application/json`.
- The response is parsed as text, then JSON. If parsing fails, the result is `{}`.
- It throws `Error(data.message || data.error || 'HTTP '+status)` when `!resp.ok || data.error || data.status >= 400`.

#### Calls

| # | When | Method and path | Params / body | Response used |
|---|---|---|---|---|
| 0 | Server-side, while the frame HTML renders (EL at L1035) | GET `eventmovements?search=&…&eventStatus=&ggwBranch={session or 'all'}&page=1&perPage=200`, plus 10 masters (`View:598-660, 613, 698-716`) | – | `KPI_DATA = {columns, statusOptions, records, total, source, masters}`. Server masters hold only `{id, code, name}` (`Bean:443-449`) |
| 1 | Init (L3060) and on branch change (dead) | GET `{base}/masters/{pillars, task-types, pillar-tasks, products, prospects, contacts, levels, kpi-tasks, employees, kpi-units}?ggwBranch={branch}` (L2138–2149, L2166–2170), all 10 in parallel | – | Array taken from `[]`, `result`, `data` or `result.data` (L2085–2091). Every field is kept; `id`, `code`, `name` are normalised (`id` falls back to `kpiunitId`) (L2153–2162). Extra fields used: levels `sla`, `kpiUnitCode`; task-types `taskType`. A master that fails keeps its server copy. Afterwards the 4 filter selects are filled and the table re-renders (L2179–2186) |
| 2 | Dead (L877–882, L2107) | GET `{base}/masters/branches?ggwBranch=` (L2108) | – | `code`/`branchCode`/`id`, `name`… |
| 3 | Product changed on the row being edited (L2835–2837) | GET `{base}/masters/levels?ggwBranch={branch}[&kpiProductId={selected product id}]` (L2194–2200) | – | replaces the **global** `masters.levels`, then re-renders (L2203–2206) |
| 4 | Search, any filter change, after a successful create | GET `{base}/eventmovements?…&page=1&perPage=20` (L2459–2486) | B | `data.result[]` mapped with `mapEventToKpiRecord`; resets `_rid`, edit state and page (L2491–2506) |
| 5 | Save a new row | POST `{base}/eventmovements` (L2522) | create body (below) | none; on success runs #4 |
| 6 | Save an existing row that has an `eventId` | **PATCH** `{base}/eventmovements/{eventId}` (L2552–2553) | update body (below) | none; on success `finishKpiEdit` (L2554) |
| 7 | Delete a row that has an `eventId` | DELETE `'__GOLDAPI__/eventmovements/{eventId}'` (literal placeholder, L2606) | no body | none; the row is removed locally (L2608–2611) |

#### Create body: `buildKpiCreatePayload` (L2325–2368)

- `ggwBranch`: the injected session branch (L2338, L2341).
- Each reference is sent as `{Id, Code, Name}`, resolved through `kpiRef(master, rec.<id>, rec.<name>)`:
  - `kpiTaskTypeId/Code/Name`
  - `kpiPilerTaskId/Code/Name`
  - `prospectId/Code/Name`
  - `kpiProductId/Code/Name`
  - `kpiId/Code/Name` (from kpitopic)
  - `kpiUnitId/Code/Name`
  - `contactChannelId/Code/Name`
  - `assingToId/Code/Name` (from responsibleby)
  - `kpiLevelId/Code/Name` (from priority)
  - `pillarId/Code/Name`
- Plain fields:
  - `eventStatus`, `detail`, `solution`: strings, default `''`
  - `keyFigure`: number, NaN becomes 0
  - `startDate`, `closeDate`: `yyyy-MM-dd HH:mm:ss`
  - `targetClose`: `rec.targetDate || ''`
  - `createByName`: `rec.createby`, set by New from `sessionStorage 'ts_username'` (own frame first, then parent) (L1419–1435, L1809)
  - `createTime`: client clock at the moment Save is clicked (L2521)
  - `createAttachItems`, `successAttachItems`: arrays of `{description, attachFile:[url], attachFileBase64List:[b64], attachFileTypeId (0), attachFileTypeCode, attachFileTypeName}`

#### Update body: `buildKpiUpdatePayload` (L2370–2401)

- `ggwBranch`
- **Names only:** `kpiTaskTypeName, kpiPilerTaskName, prospectName, kpiProductName, kpiName, kpiUnitName, contactChannelName, assingToName, kpiLevelName`
- `kpiLevelId`: `rec.priorityId || ''` (a string)
- `eventStatus, detail, solution, keyFigure, pillarCode, startDate, targetClose, closeDate, createAttachItems, successAttachItems`
- No `createByName` or `createTime` (L1553–1555).

#### CRUD flow and user feedback

- **New** (L1794–1824):
  - Discards any pending new row and restores any row being edited from its snapshot.
  - Inserts a blank record at the top: `createby = ts_username`, `startdate = closedate = now`, `_rid = 'new'+n`, empty attachment arrays.
  - Enters edit mode and goes to page 1.
- **Edit** (row menu "แก้ไข", L1828–1842): discards the pending new row, restores any other row being edited, then snapshots this row (L1753–1774). Only one row can be edited at a time.
- **Save** (L2508–2559):
  - Creates are POSTed. On failure: `alert('เพิ่มข้อมูลไม่สำเร็จ: '+msg+'\nกรุณาลองใหม่อีกครั้ง')` and the row stays in edit mode (L2535–2538).
  - Rows with no `eventId` are saved **locally only**, without notice (L2542–2546).
  - Existing rows are PATCHed. On failure: `alert('บันทึกไม่สำเร็จ: …')` (L2555–2558).
  - There is no success message.
- **Cancel** (L2562–2574): a new row is removed; an existing row is restored from its snapshot.
- **Delete** (row menu "ลบ", L2579–2618):
  - Confirms with `confirm('ต้องการลบรายการ เลขที่เอกสาร '+txno+' ?')`.
  - Rows with no `eventId` are removed locally. Otherwise it sends DELETE.
  - On failure: `alert('ลบไม่สำเร็จ: …')`. There is no list reload.
- **Attachments:**
  - A 📎 upload clears the item's files (revoking their blob URLs), then stores one file as `{name, url: blob, isImage, base64}` and re-renders the table and the popup (L2879–2919).
  - The popup supports add item, delete item and delete file (L2922–2965). Text is bound live on `change` (L2968–2983).
  - "เสร็จสิ้น" only closes the popup and re-renders (L1952–1955). Nothing is sent until the row is saved.
- **Validation:**
  - There are no required fields, no max lengths, no numeric checks and no date-order checks on save.
  - The only rule is the add-master popup's `alert('กรุณากรอกชื่อเมนู')` (L1883–1885), and that popup is unreachable.
  - `no_autofill.js` (L3078) turns off browser autocomplete.
  - `input_guard.js` (L3081) blocks typing or pasting `<>"'\`\;|{}[]$^~` into text inputs. It skips date, datetime-local, file and similar input types (`resources/js/input_guard.js:~40-56`).
- **Side effects:** no `postMessage` to the parent and no parent refresh.

---

### F. Loading, caching, errors, auth, theme

**Parent loader `_dbLoadKpiFrame`** (`company:7001-7054`):
- Called on page entry via `setTimeout 0` (`company:7390-7391`) and on tab switch (`company:7260-7261`).
- Guarded by `data-loaded` / `data-loading` attributes, so it loads once.
- Fetches `{ctx}/pages/dashboard_kpi_frame.xhtml`, which is JSF-rendered with the user's session, so the EL runs server-side.
- Replaces the placeholders and sets `srcdoc` (needed because of X-Frame-Options DENY, `company:7252`).
- Shows the "loading" overlay until the iframe `load` event (`company:1009-1014, 7009-7011`).
- On failure the frame shows "โหลดรายการงาน KPI ไม่สำเร็จ — {err}" (`company:7048`).

**Inside the frame:**
- The first render is synchronous from the server-provided `KPI_DATA` (L3071), replacing the skeleton (L957–961).
- The 10 masters are then refetched client-side and the table re-renders again (L3060, L2179–2186).
- No client caching. The parent comment says the server has a TTL cache (`company:6980`); whether that covers this endpoint is unverified.

**Errors:**
- GET failures only log to the console and re-render the old data (L1730–1733, L2659–2662, L3039–3042).
- Write failures show `alert()` (D).

**Auth:**
- There is no 401/expired-session handling.
- A 2xx non-JSON body counts as success (L2061–2068).

**Theme sync** (L841–867):
- Reads the parent `body[data-theme]`; falls back to `localStorage 'app-theme'`, then `'light'`.
- Sets `data-theme` on both `body` and `html`.
- A `MutationObserver` on the parent body's `data-theme` keeps it in sync live.
- Dark styles are at L726–834.

---

### G. Permissions

- The frame has **no** permission, role, feature or owner checks. Every user who opens the dashboard can create, edit or delete any row, and the ⋮ menu is rendered for every row (L1669–1674).
- The tab button is always rendered "แสดงเสมอ (ทุกสาขา)" (`company:292-294, 1003`). A later comment says "เฉพาะสาขา Gold" (`company:7253`), which contradicts it.
- The branch (`ggwBranch`) and the creator name (`createByName`) are supplied by the client (L2341, L2363). Any server enforcement is unverified, because the external service's source is unavailable.

---

### H. Bugs and oddities

1. **Stale header comment.** It names `kpi_list.xhtml` and promises a mock fallback (L3–15). The server now returns an empty table instead (`View:596, 616`). Column labels in the comment ("สถานะevents", "ความสำคัญ") differ from the real titles "สถานะ" and "ระดับ" (`View:576, 579`).
2. **Truncated list after any filter.** The first load fetches `perPage=200` (`View:613`). Every client reload uses `page=1&perPage=20` (L2484–2485). After any search, filter or create, at most 20 rows are shown (2 client pages of 10), and there is no way to reach later server pages.
3. **Double filtering.** Results are filtered on the server (query params) and again on the client (exact name match plus substring search over the columns shown), so rows the server returned can be hidden (L1196–1233).
4. **Stale status options.** `statusOptions` come only from the first server load and are never refreshed (L3028–3034).
5. **Sort comment is wrong.** The comment says sorting is by `createtime` (L3045), but the code sorts by `startdate` string (L1235).
6. **First-load records are incomplete:**
   - `startdate` and `closedate` are date-only (`Bean:589-590`). Saving such a row sends `"yyyy-MM-dd 00:00:00"` (L1478–1479), which could overwrite the real time (unverified).
   - The records lack `channelId`, `priorityId`, `kpitopicId`, `kpiunitId` and `createByName` (`Bean:562-610`), so those dropdowns match by name.
7. **KPI topic and unit field mismatch.** They are read from `kpiTopic` / `kpiUnit` (L2445, L2447) but written as `kpiName` / `kpiUnitName` / `kpiId` / `kpiUnitId` (L2346–2347, L2381–2382). The ids are never read. The columns may always show "-" (unverified).
8. **Create and update payloads differ.** Create sends id/code/name triples; update sends names only, plus `kpiLevelId` as a string and `pillarCode`. Comments say PUT (L2220–2221, L2286) and the server helper uses PUT (`View:956-976`), but the code sends **PATCH** (L2553).
9. **Wrong comments about direct calls.** Comments say "direct to API, needs CORS" (L2516–2519, L2548–2551, L2603–2605), but the base URL is the same-origin proxy (`company:7037`).
10. **DELETE uses the raw placeholder** `'__GOLDAPI__'` instead of `KPI_GOLD_API` (L2606). It only works because of the parent's global replace.
11. **Dead branch code.** The branch select is commented out, but code still references it (L2106, L2196, L2460, L3061). `masters/branches` is never called.
12. **Empty branch handling.** An empty session branch sends `ggwBranch=` (empty) from the client, while the server sends `all` (`View:818-822`). The parent logs `|| 'all'` but injects the raw value (`company:7016` vs `7038`).
13. **Unescaped branch value.** The branch value is injected into a JS string literal without escaping (L2078, `company:7038`). A quote in the value would break the script (unverified).
14. **Target date depends on the client master reload.** Server masters have only id/code/name, so SLA, `kpiUnitCode` and `taskType` exist only after the client reload. If that reload fails, the target date stays blank and the trackingsetdate input never appears (L2153–2162, `Bean:443-449`).
15. **Product change affects every row.** It replaces the global levels master for all rows and does not recompute the target date (L2203).
16. **Target date gets overwritten.** `priorityObj` is set during render (L1582), so editing an existing row and changing its startdate recomputes and overwrites the API's `targetClose` (L2865–2869).
17. **Fragile SLA units.** `computeTargetDate` matches `'Hour'` / `'Day'` case-sensitively, "Day" adds a fixed 24 h, and a missing startdate means "now" (L1268–1273).
18. **Dead option lists.** `kpiCellOptions` for pillar, kpitasktype, kpijobtitle, kpiproduct and prospect is never used, because the master branch runs first (L1563), so the P1–P10 fallback is dead (L1139–1149).
19. **Unreachable add-master popup.** The "@add" option was removed (L1587) but the handlers remain (L1844–1900, L2809–2813). It never called an API anyway (TODO at L1847).
20. **Unreachable createtime edit handler** (L2852–2855): createtime is never rendered as an input in edit mode (L1547–1552).
21. **Unused data-acts and risky default.** `edit`, `save` and `cancel` in the tbody handler are never rendered (L2763–2768). Any unknown `data-act` in the tbody falls through to **delete** (L2772–2774).
22. **Delete drops the pending new row even if cancelled.** `onKpiDelete` removes it before the confirm (L2583). The confirm text can show a blank `txno`.
23. **Silent data loss after create.** If the reload after a create fails, the new row stays with no `eventId` (L2526–2533). Saving it again only "saves" locally (L2543–2546).
24. **Possible duplicate uploads.** After a PATCH succeeds there is no reload. New files keep their `blob:` URLs and `base64`, so a second save re-sends them as `attachFileBase64List` (L2554, L2902–2907, L1393–1397).
25. **Blob URL leak.** Blob URLs are revoked only when a file is replaced, not when it is deleted with × (L2892–2894, L2956–2963).
26. **Silent false success.** A 2xx non-JSON response is treated as success (L2061–2068). For example, an HTML login page would be "success", and a GET reload would empty the table (L2495) (unverified that the proxy returns HTML).
27. **Unused fields.** `KPI_DATA.total` and `source` are never used. The total label counts client rows, including the pending new row (L1645).
28. **Header tooltips expose internal names** (field name and type) to users (L1186–1187).
29. **Client-supplied create metadata.** `createTime` is the client clock and `createByName` comes from `sessionStorage`; both can be spoofed (L2521, L1419–1435).
30. **Weak file checks.** Only the `accept` attribute restricts file type (L984). There is no size check, and only one file per item (L982, L2890).
31. **Unclear no_autofill behaviour.** `no_autofill.js` decides by `location.pathname`, which inside `srcdoc` is `about:srcdoc` (exact behaviour unverified).
32. **External CDNs.** Bootstrap, Font Awesome and Google Fonts are loaded from public CDNs (L21–24).

---

<a id="part-6"></a>

## ส่วน 6

## Legacy CRM page spec: `crm/web/pages/dashboard_calendar_frame.xhtml` (calendar and task frame)

I read the whole file, including the full main script (lines 718–2367). I also read the backing bean (`CalendarDashboardView.java`, `CalendarDashboardBean.java`), how the parent dashboard loads this frame, and the header of `input_guard.js`. I changed no files and made no network or DB calls. Hard-coded real person names in the source are shown as `<PERSON_NAME>`. Hosts and IPs are left out.

Path shorthand: **F** = `crm/web/pages/dashboard_calendar_frame.xhtml`, **CDV** = `crm/src/java/com/ace/manage/content/CalendarDashboardView.java`, **CDB** = `crm/src/java/com/ace/manage/bean/CalendarDashboardBean.java`, **DC** = `crm/web/pages/dashboard_company.xhtml`.

---

### 0. How the frame is loaded, and what the server-side EL values contain

| Item | Fact | Cite |
|---|---|---|
| Host tab | The dashboard tab button `data-tab="calendar"` has no `rendered`/feature condition | DC:288-291 |
| Container | `#tabCalendar` holds `iframe#calendarFrame` (src `about:blank`, height `calc(100vh - 200px)`, min 680px) and a loading placeholder `#calendarFrameLoading` | DC:988-999 |
| Prefetch | `_dbPrefetchCalendarFrame()` does `fetch(ctx + '/pages/dashboard_calendar_frame.xhtml')` once and caches the promise. On failure it clears the promise so the next try can retry | DC:6988-6999 |
| Warm-up | The prefetch runs on `requestIdleCallback` (timeout 4000) when the dashboard loads | DC:3831-3844 |
| Injection | On first tab open it removes `src` and sets `srcdoc = html`, then marks `data-loaded=1` so it never reloads. The comment says the reason is the server's `X-Frame-Options: DENY` | DC:7214-7238 |
| Load failure | The iframe shows the inline text "โหลดปฏิทินไม่สำเร็จ — {err}" | DC:7239-7244 |
| Bean scope | `@Named("calendarDashboardView") @ApplicationScoped` | CDV:31-33 |
| Upstream base | config key `triplesale.api.dashboard` + `/dashboard-triplesale-service/api/v1` | CDV:64-70 |
| Proxy base for JS | `<contextPath>/goldapi` | CDV:76-84 |
| Server cache | App-wide TTL cache shared by all users: 60 s on success, 15 s on failure ("[]") | CDV:107-135 |

| EL data island (DOM id) | Bean property | Contents / upstream call | Cite |
|---|---|---|---|
| `gcCalDataJson` (rendered **before** the main script) | `calendarDataJson` | `{defaultYear, defaultMonth, today (server date yyyy-MM-dd), events[], myCalendars (hard-coded mock), otherCalendars (hard-coded mock), taskLists: []}`. `events` comes from `fetchCalendarFromApi("all","all","all",1,20)` (cached) in bean shape `{id,title,date,start,end,allDay,type,color,calendar,reminderMinutes,description}` | F:716; CDV:493-556; CDB:148-162 |
| `gcCalApiUrl` | `calendarApiUrl` | The string `<ctx>/goldapi/calendar` | F:2371; CDV:153-155 |
| `gcEmployeeCode` | `employeeCode` | `employee.code` read from session attribute `ss_user_detail` (the `/auth/user-detail` result), or `""` | F:2372; CDV:137-150 |
| `gcMyTaskJson` | `myTaskListJson` | Server GET `{base}/my-task` → `[{id,code,name}]` (cached). **The client never reads it** (see H) | F:2373; CDV:237-275 |
| `gcTaskCreateUrl` | `calendarTaskCreateUrl` | The string `<ctx>/goldapi/calendar-task` | F:2374; CDV:170-172 |
| `gcMyCalListJson` | `myCalendarListJson` | Server GET `{base}/my-calendar-list` → `[{id,code,name}]` (name falls back to code; rows with no name are dropped) | F:2376; CDV:316-318, 282-313; CDB:169-210 |
| `gcTaskCalListJson` | `myTaskCalendarListJson` | Server GET `{base}/my-task-list` → `[{id,code,name}]` | F:2377; CDV:321-323 |

The islands at the end of the body are placed after the main script on purpose, so that an EL error cannot stop the main script from rendering (F:2369-2370, F:713-715). The script therefore reads them lazily (F:727-744) and waits for `window.load` before using them (F:2351-2353).

---

### A. Page structure (in display order)

#### A1. Top bar `header.gc-top` (F:619-656)

| Element | DOM id | Label | Behaviour | Cite |
|---|---|---|---|---|
| Menu button | – | "เมนู" (bars icon) | **no handler** | F:620 |
| Logo badge | `gcLogoBadge` | default "8"; init sets it to the day of month from `TODAY` | display only | F:622, F:2347-2348 |
| Logo text | – | "ปฏิทิน" | – | F:623 |
| Today | `gcToday` | "วันนี้" | Sets `view` to `TODAY` (or the browser date), re-renders, closes popups | F:625, F:1568-1573 |
| Prev / Next | `gcPrev` / `gcNext` | chevrons, titles "ก่อนหน้า" / "ถัดไป" | `shiftMonth(-1/+1)` (local only, no refetch) | F:627-628, F:1563-1565 |
| Title | `gcTitle` | placeholder "มิถุนายน 2026" | Set to `TH_MONTHS[view.m] + ' ' + view.y` (Gregorian year) | F:630, F:1262 |
| Search | – | "ค้นหา" | **no handler** | F:634 |
| Help | – | "การสนับสนุน" | **no handler** | F:635 |
| Settings | – | "การตั้งค่า" | **no handler** | F:636 |
| View dropdown | `gcViewDropWrap` / `gcViewDropBtn` / `gcViewDropLabel` / `gcViewDropMenu` | items วัน (`day`) / สัปดาห์ (`week`) / **เดือน** (`month`, active) / ปี (`year`) | **Only changes the label and the active class. The page always renders the month grid** | F:637-648, F:2327-2340 |
| Calendar mode | `gcViewCal` (active) | "ปฏิทิน" | `setMode('calendar')` | F:650, F:2305 |
| List mode | `gcViewTasks` | "รายการ" | `setMode('tasks')` | F:651, F:2304 |
| Spaces | – | "Spaces" | **no handler** | F:652 |
| Upgrade button | – | commented out | – | F:654 |
| Apps | – | "แอป Google" | **no handler** | F:655 |

Every element with class `.gc-month-only` (Today, nav, title, search, settings, view dropdown) is hidden in tasks mode (CSS F:222).

#### A2. Calendar view `#gcCalendarView` (F:659-703)

**Sidebar `aside.gc-side`**

| Element | DOM id | Fill / behaviour | Cite |
|---|---|---|---|
| "สร้าง" button | `.gc-create` | Opens the create menu (กิจกรรม / งาน) under the button | F:663, F:2308-2319, F:1579-1591 |
| Mini calendar | `gcMiniTitle`, `gcMiniPrev`, `gcMiniNext`, `gcMiniGrid` | Weekday heads อา จ อ พ พฤ ศ ส, then a fixed 42 day cells. Classes: `muted` (outside the month), `today`, `sel` (= view.d, only when not today). Clicking a day sets `view.y/m/d` and re-renders (no fetch). Prev/next call `shiftMonth` | F:665-674, F:1314-1330, F:1557-1561, F:1566-1567 |
| People search | – (input placeholder "ค้นหาผู้คน") | **no handler** | F:676-679 |
| "หน้าการจอง +" | – | **no handler** | F:681 |
| "ปฏิทินของฉัน" | `gcMyCals` | One checkbox per entry of `my-calendar-list`, class `cb-blue`, `checked` by default, `data-calname=name` | F:683-687, F:1335-1339, F:1361-1370 |
| "ปฏิทินอื่นๆ" | `gcOtherCals` | One checkbox per entry of `my-task-list`, class `cb-orange`, checked by default | F:689-693, F:1361-1370 |
| Checkbox change | – | `applyCalendarFilter()` refetches events (see B) | F:2343-2344 |

The section header chevron and "+" icons have no handlers (F:685, F:691).

**Month grid `section.gc-cal`**

| Element | DOM id | Fill | Cite |
|---|---|---|---|
| Weekday header | `.gc-weekhead` | Static, Sunday first: อาทิตย์ … เสาร์ | F:698-700 |
| Grid | `gcGrid` | `renderMonth()`: one `.gc-cell[data-date=yyyy-MM-dd]` per day. Day number in `.gc-daynum` (class `today` / `muted`). Day 1 also shows the short month (e.g. "1 ก.ค.") | F:701, F:1261-1293 |
| Event chips | `.gc-chip[data-id]` | Up to `MAX_IN_CELL = 4` chips per cell, then "อีก N รายการ" (`.gc-more[data-date]`) | F:750, F:1281-1285 |

**Chip mapping (`chipHtml`, F:1295-1311):**

| Condition | Visual |
|---|---|
| `ev.type==='holiday'` | Purple chip `.holiday` with the title |
| allDay + `type==='task'` | Chip `.task-solid` with a hollow circle and the title |
| allDay, other types | Chip `.event-solid` with background `colorOf(ev.color)` |
| Timed | `.timed` chip: hollow circle (task) or coloured dot (event), then `fmtTime(start,true)` (e.g. "1:30pm"), then the title |

Events from the API are always built with `type:'event'` and `color:'blue'`, which maps to `#4f7cff` (F:841, F:866, F:749). In practice there are only two looks: an all-day blue bar, or a blue dot with the time.

**Field mapping from the API to the calendar event (`transformApiResponse`, F:810-880).** The response is `json.result || json.data || json.events`. Each schedule `sc` has `task_list[] t`. One chip is produced per `task_list` item. A schedule with no `task_list` produces one chip.

| Event field | Source (first non-blank) | Used for |
|---|---|---|
| `id` | `(sc.id \|\| i) + '-' + (t.id \|\| j)`. Without `task_list`: `''+(sc.id\|\|i)` | Chip / popup key (F:836, F:865) |
| `scheduleId`, `taskId` | `sc.id`, `t.id` | PUT id (F:837-838) |
| `title` | `t.title_task` → group (`sc.title_group \|\| sc.movementtype`) → "กิจกรรม" | Chip text, popup title (F:815, F:839) |
| `date` | `t.appointment_date` → `sc.appointment_date` → `t.start_repeat`, cut at `T` or space. Item skipped if empty. No `task_list`: `sc.appointment_date` → `sc.createtime` | Cell placement (F:821-824, F:860-862) |
| `start` | First 5 chars of `t.appointment_time` → `sc.appointment_time` → `t.repeat_time`, else `null` | Chip time; `allDay = start===null` (F:825-826, F:841) |
| `end` | Time part of `t.stop_repat` (after the space, first 5 chars); `null` if it equals `start` | Popup time range (F:827-830) |
| `calendar` / `calendarmastername` | `calendarmastername` / `calendarMasterName` on t then sc → group → hard-coded `<PERSON_NAME>` | Popup "calendar" line (F:816, F:834) |
| `calendarmasterid` / `calendarmastercode` | Same camelCase/lowercase fallbacks | Edit payload (F:832-833) |
| `description` | `t.description_task` | Popup (F:843) |
| `scheduleType` | `t.schedule_type` → `sc.schedule_type` | Picks the edit tab (F:831) |
| `status` | `t.status` → `t.event_status` → `sc.status` → `sc.event_status` | Popup "สถานะ" (F:845) |
| `owner` | `t.user_owner` → `sc.user_owner` | Popup "ผู้ดูแล" (F:846) |
| `assignToId/Code/Name` | `assign_toid/tocode/toname` | Popup "ผู้รับผิดชอบ"; edit (F:850-852) |
| `assigeToShared` | `assige_toshared` array | Edit (F:853) |
| `createAttachItems` / `successAttachItems` | Several key spellings (`createAttachItems` / `createattachItems` / …) | Popup attachments (F:854-855) |
| `parent_refdocno` | t → sc | Edit PUT (F:856) |
| `reminderMinutes` | Always 0 | Bell line never shows (F:842, F:1512) |

**Cell click behaviour (F:1548-1555).** A chip opens the event popup. "อีก N รายการ" opens the day popup. An empty area of a cell also opens the day popup for that date, including days outside the current month (no navigation).

#### A3. Day popup `.gc-pop.gc-daypop` (F:1422-1461)

- Placed next to the clicked element (`placeNear`, width 266). It is the only popup that is not centred (CSS F:457-459).
- Header: full Thai weekday name, then the day number in a blue circle. The circle is always styled like "today" (CSS F:143-145).
- Rows: one per event of that day, in API order: dot or circle mark, time (unless all-day), title. With no events it shows "ไม่มีงานในวันนี้" (F:1428-1434).
- Clicking a row opens the event popup on top of the day popup, which stays open (F:1455-1459, F:1510). The X button closes all popups (F:1444-1454).

#### A4. Event detail popup `.gc-pop.gc-evpop` (F:1508-1541, centred per CSS F:458)

| Part | Content | Cite |
|---|---|---|
| Tools | Edit (`data-edit`, "แก้ไข"); **Delete ("ลบ", no handler)**; Close | F:1525-1529 |
| Colour square | `colorOf(ev.color)` | F:1531 |
| Title | `ev.title` | F:1532 |
| Subtitle | `thaiDateLine(ev)`: "{weekday}, {d} {month}  •  {range}" | F:1532, F:1252-1258 |
| Reminder | Shown only if `reminderMinutes > 0` (never, in practice) | F:1512 |
| Calendar | `ev.calendar` | F:1513 |
| Description | `ev.description` or "-" (multi-line, `pre-line`) | F:1515, CSS F:164-165 |
| Status | "สถานะ: " + `ev.status` or "-" | F:1516 |
| Owner | "ผู้ดูแล: " + `ev.owner` or "-" | F:1517 |
| Assignee | "ผู้รับผิดชอบ: " + `ev.assignToName` or "-" | F:1518 |
| Attachments | "รูปภาพ/เอกสาร การสร้าง" (`createAttachItems`) and "รูปภาพ/เอกสาร เสร็จสิ้น" (`successAttachItems`). Each file is a link (`target=_blank`). Images get a 200px thumbnail, other files a file icon. With no files: "ไม่มีไฟล์แนบ" | F:1520-1521, F:1469-1506 |
| Edit click | `openCreatePopup('task', ev)` opens edit mode (see D) | F:1538 |

#### A5. Create menu `#gcCreateMenu` (F:1579-1591)

Two items: "กิจกรรม" (`data-create="event"`) and "งาน" (`data-create="task"`). Each opens `openCreatePopup(kind)`. In tasks mode, the "สร้าง" button skips the menu and opens the popup on the "task" tab (F:2313-2314).

#### A6. Create / edit popup `.gc-pop.gc-cpop.gc-cpop-center` (F:1598-1612, F:1651-1749, F:2098-2217)

The shell has a bars icon (no handler), a close button, a title input ("เพิ่มชื่อ"), tabs "กิจกรรม" / "งาน", the body `#gcCpopBody`, and the save button "บันทึก". **Both tabs use the same form** (`taskFormHtml`). The tab only changes `schedule_type` (F:1764-1767). Fields are listed under D.

#### A7. Tasks ("รายการ") view `#gcTasksView` (F:706-709, F:2228-2268)

**Side panel `gcTasksSide`:** "สร้าง" button (`gcTasksCreateBtn`), "งานทั้งหมด" (filter `all`), "ติดดาว" (`starred`), the heading "รายการ", one nav item per list (list name and active count), and "สร้างรายการใหม่" (`__new`, opens A8) (F:2234-2240).

**Main panel `gcTasksMain`:** one card `.gc-tlist` per list, 340px wide, 600px high, scrollable (CSS F:235-239).
- Header: list name and an ellipsis button (no handler) (F:2258).
- Rows: title, note, and a due chip with a clock icon. Done tasks get the class `done` (strike-through) (F:2263-2268).
- An empty card shows the icon, "ยังไม่มีงาน" and the text "เพิ่มสิ่งที่ต้องทำ… ใน Google Workspace" (F:2251-2253).

**Field mapping (`transformApiToTaskLists`, F:908-931):** one schedule = one card.

| Card / task field | Source |
|---|---|
| Card name | `sc.name` → `sc.calendarTypeName` → `sc.title_group` → `sc.movementtype` → "My Tasks" (F:914) |
| Card id | `'apilist-'+(sc.id\|\|i)` (F:928) |
| Task title | `t.title_task` → "งาน" (F:921) |
| Note | `t.description_task` (F:922) |
| Due | `fmtDueDate(t.start_repeat)`, e.g. "6 ก.ค." (F:923) |
| starred | always `false` (F:924) |
| completed | `isDoneStatus(t.status)` (F:925) |

Clicking a side item sets `tasksFilter` and re-renders (F:2269-2276). Tasks have no click action and no checkbox.

#### A8. "สร้างรายการใหม่" popup `.gc-newlist` (F:1158-1200)

A modal with a backdrop. Title "สร้างรายการใหม่", input `#gcNewListInput` ("ป้อนชื่อ"), buttons "ยกเลิก" / "เสร็จสิ้น".
- "เสร็จสิ้น" is disabled until the trimmed input is not empty (F:1175).
- Enter submits, Escape closes, clicking the backdrop closes (F:1192-1199).

#### A9. Recurrence block (inside A6)

A pill toggle "ไม่ทำซ้ำ" (default) / "ทำซ้ำ" shows or hides `#gcTfRepeatBlock` (F:1668-1708, F:2110-2118). The CSS for a separate `.gc-recur` popup (F:287-307) and the "rich add-task editor" (F:263-285) has no markup that uses it.

---

### B. Filters and controls

| Control | Default | Options / source | Encoding | Persistence | Cite |
|---|---|---|---|---|---|
| Visible month | `TODAY` from the server (`DATA.today`). Fallback `DATA.defaultYear/defaultMonth`, then the browser date | Prev/Next, Today, mini-calendar click | **Not sent to the API.** Changing the month is local rendering only | None (resets on reload) | F:754-758, F:1563-1573 |
| View dropdown | "เดือน" | day / week / month / year | Not sent, no effect | None | F:2332-2340 |
| Calendar checkboxes | All checked | Names from `my-calendar-list` and `my-task-list` | `calendartype` = checked **names** joined by `,`, or `'all'` when none are checked. The whole value is `encodeURIComponent`'d, so commas become `%2C` | None | F:1372-1386, F:787-789 |
| Employee | `employee` = `gcEmployeeCode` (the logged-in user) | No UI selector | Always appended as `employee=<code>`. `employees=all` and `position=all` are fixed | – | F:781-785 |
| Date params | `date_type=''`, `date_select='all'` | No UI | Fixed | – | F:778-779 |
| Paging | `page=1`, `perPage=20` | No UI, no "load more" | Fixed | – | F:783-784, F:1383, F:2354 |
| Tasks nav filter | `'all'` | `all` / `starred` / list id | Client-side only | `tasksFilter` var | F:2224, F:2244, F:2249 |
| People search, page search | – | – | Not implemented | – | F:634, F:676-679 |

Exact query string: `{gcCalApiUrl}?date_type=&date_select=all&calendartype={…}&employees=all&position=all&page=1&perPage=20&employee={code}`. The parameter order follows `Object.keys` (F:777-790).

The employee master used in the form dropdowns is not `employee-gold`. It is `GET <ctx>/dashboard/masterdata-all?ggwBranch=<sessionScope.ss_branch_code or 'all'>`, using key `employee` `[{value,label}]` (F:1202-1227). The branch code is rendered by EL at the time the frame is fetched (F:1207).

---

### C. Client-side calculations

| # | Calculation | Expression | Cite |
|---|---|---|---|
| 1 | Initial view date | `_tn = TODAY.split('-')`; `view = {y:+_tn[0], m:+_tn[1]-1, d:+_tn[2]}`, else `DATA.defaultYear/Month` or `new Date()` | F:755-758 |
| 2 | ISO date string | `ymd(y,m,d) = y+'-'+pad(m+1)+'-'+pad(d)` | F:760-761 |
| 3 | Month grid leading blanks | `lead = new Date(y,m,1).getDay()` (Sunday = 0) | F:1263-1264 |
| 4 | Days in month | `dim = new Date(y, m+1, 0).getDate()` | F:1265 |
| 5 | Grid cell count | `cells = Math.ceil((lead+dim)/7)*7`; rows = `cells/7` (4–6) | F:1266, F:1270 |
| 6 | First grid date | `new Date(y, m, 1-lead)`, then `+i` days | F:1267, F:1273 |
| 7 | Mini-calendar grid | Always 42 cells from `1-lead` | F:1318, F:1321 |
| 8 | Today / out-of-month flags | `ds===TODAY`; `mo===view.m`. "muted" only if not today | F:1276-1279, F:1326 |
| 9 | Events per day | `EVENTS.filter(e => e.date===ds)`, exact string match, **no sort** | F:764 |
| 10 | Overflow | `shown = Math.min(evs.length, 4)`; "อีก {evs.length-4} รายการ" | F:1283-1285 |
| 11 | Month shift | `new Date(y, m+delta, 1)`, then `view.d = 1` | F:1563 |
| 12 | 12-hour time | `h12 = h%12 \|\| 12`; `ap = h<12?'am':'pm'`; `"h:mm"+ap` | F:1240-1245 |
| 13 | Time range | allDay → "ทั้งวัน"; start+end → `fmtTime(start,false)+' – '+fmtTime(end,true)`; start only → `fmtTime(start,true)` | F:1246-1251 |
| 14 | Popup date line | `TH_DOW_FULL[getDay()] + ', ' + d + ' ' + TH_MONTHS[mo]` (no year) + `'  •  '` + range | F:1252-1258 |
| 15 | Date cut from API | Cut at first `T`, then at first space | F:821-823, F:860-862 |
| 16 | Start time | `rt.length>=5 ? rt.substring(0,5) : (rt\|\|null)` | F:826, F:864 |
| 17 | End time | `stop_repat` after the space, first 5 chars; `null` if `end===start` | F:827-830 |
| 18 | allDay | `start===null` | F:841 |
| 19 | Due-date label | `"yyyy-MM-dd[ hh:mm:ss]"` → `day+' '+TH_MONTHS_SHORT[mo]`. Returns the raw date part if fewer than 3 parts or month is NaN / out of 0–11 | F:895-904 |
| 20 | Done detection | `/done\|complete\|success\|finish\|closed\|เสร็จ\|สำเร็จ\|ปิดงาน/i` on the trimmed status | F:906 |
| 21 | Active count per list | Count of tasks with `!completed` | F:2226 |
| 22 | "Today" due style | `t.due==='วันนี้'` (never true, see H) | F:2264 |
| 23 | schedule_type → tab | `appointment`, `appointment-task`, `appointment-repeat` → event; `task`, `task-task`, `task-repeat`, `ะฟหา`, `ะฟหา-task` → task; otherwise `indexOf('appointment')>=0 ? event : task` | F:794-799 |
| 24 | Date format conversions | `isoToDMY`: `pad(d)/pad(m)/yyyy`; `dmyToIso`: split on `/`, returns the input unchanged if not 3 parts | F:1632-1641 |
| 25 | Time to seconds | If length is 5, append `':00'` | F:988 |
| 26 | Repeat schedule type | `(interval!=='' && endType!=='') ? base+'-repeat' : base` | F:991-992 |
| 27 | End type mapping | `ondate`→`datetoend`, `after`→`amounttoend`, `never`→`''` | F:973 |
| 28 | stop date | Repeat: `dmyToIso(EndDate) \|\| start`; no repeat: `= start` | F:975, F:984 |
| 29 | Weekday flags | 7 × `'N'`, active chip index → `'Y'` (0 = Sunday) | F:995-999, F:1100 |
| 30 | Weekly auto-pick | When unit = week and no chip is active, preselect the weekday of `#gcTfStart` (or today) | F:1887-1904 |
| 31 | Attachment rows | At least 2 rows; at most 1 file per row (`slice(0,1)`) | F:2029-2030, F:2037 |
| 32 | Attachment payload filter | Keep only rows with trimmed text or a file; base64 files go to `attachFileBase64List`, others to `attachFile` URLs | F:2033-2047 |
| 33 | Image detection | `/\.(png\|jpe?g\|gif\|webp\|bmp\|svg)(\?.*)?$/i` on name or URL; video `/\.(mp4\|mov\|webm\|avi)/` or MIME `video/` | F:1469, F:1994, F:2073-2074 |
| 34 | File name from URL | `decodeURIComponent(url.split('/').pop())` | F:1995-1999 |
| 35 | Popup placement | Below the anchor + 6px, clamped to 12px from viewport edges; flips above if it overflows | F:1410-1420 |
| 36 | Logo badge | `+TODAY.split('-')[2]` | F:2348 |

The page computes no percentages, totals, rounding or colour thresholds. There is no overdue detection: there is no comparison of a due date against today anywhere.

---

### D. API calls and CRUD

All calls use `fetch` with `Accept: application/json` (plus `Content-Type: application/json` on writes). No `Authorization` header and no explicit `credentials` option are set, so only same-origin cookies are sent (fetch default). URLs are absolute paths built from EL `contextPath`.

| # | Method + path | When | Query / body | Response fields used | Cite |
|---|---|---|---|---|---|
| 1 | `GET <ctx>/goldapi/calendar?…` (base from `gcCalApiUrl`) | `window.load`; calendar checkbox change; after a save in calendar mode; entering tasks mode; after a save in tasks mode | Query as in B | `result\|data\|events[]` → schedule and `task_list` fields (A2/A7 tables) | F:773-791, F:883-890, F:2354, F:1383, F:1401, F:2293, F:1395 |
| 2 | `GET <ctx>/goldapi/my-calendar-list` (regex-replaces `/calendar` in the base) | Fallback only when the EL island is empty: sidebar "ปฏิทินของฉัน", and the "รายการ" dropdown on the event tab | – | `result\|data[]` → `{id,code,name}` | F:1341, F:1344-1350, F:1368, F:1794-1803 |
| 3 | `GET <ctx>/goldapi/my-task-list` | Same, for "ปฏิทินอื่นๆ" and the task-tab dropdown | – | same | F:1342, F:1369 |
| 4 | `GET <ctx>/dashboard/masterdata-all?ggwBranch=…` | First open of a create/edit popup, then cached in `EMP_CACHE` | – | `employee[] {value,label}` → `{id:value, code:value, name:label}`; rows with blank name dropped | F:1208-1227, F:1879-1885 |
| 5 | `POST <ctx>/goldapi/calendar-task` (`gcTaskCreateUrl`) | Save in create mode | Body below | Only `r.ok` (text is logged) | F:1107-1121 |
| 6 | `PUT <ctx>/goldapi/calendar-task` (same URL, id in body) | Save in edit mode | Body below + edit fields | Only `r.ok` | F:1124-1138 |
| 7 | `POST <ctx>/goldapi/calendar` | "สร้างรายการใหม่" | `{"name": <trimmed input>}` | Only `r.ok` | F:1141-1155 |
| 8 | `GET <ctx>/goldapi/my-task` | **Never called** (dead code) | – | – | F:934-948 |

There is **no DELETE**, no complete-task call, and no `employee-gold` call (F:1202-1206 says it was replaced by masterdata-all).

#### D1. Create/edit form fields (`taskFormHtml`, F:1651-1749)

| Field (id) | Label | Default | Validation | Cite |
|---|---|---|---|---|
| `.gc-cpop-title` | placeholder "เพิ่มชื่อ" | '' (edit: `ev.title`) | **Required** (trimmed): `alert('กรุณากรอกชื่อ')` | F:1604, F:2173 |
| `gcTfDate` (text) + picker button + hidden `gcTfDate_d` (type=date) | – | Today as DD/MM/YYYY | None. The picker syncs to DD/MM/YYYY via `showPicker()`, falling back to focus+click | F:1644-1650, F:1659, F:2120-2130, F:2207-2211 |
| `gcTfTime` (type=time) | – | "14:00" | Browser only | F:1660 |
| `gcTfAllDay` | "ตลอดวัน" | unchecked | Hides the time input; **not sent** | F:1664, F:1906-1910 |
| `gcTfStatusEdit` (edit only) | "แก้ไขทั้งหมด" | unchecked | → `statusedit` | F:1666, F:1971 |
| `gcTfRepeatToggle` | "ไม่ทำซ้ำ" / "ทำซ้ำ" | ไม่ทำซ้ำ | – | F:1668-1671 |
| `gcTfInterval` (number) | "ซ้ำทุก" | 1, `min=1` (HTML attribute only) | none in JS | F:1678 |
| `gcTfUnit` | – | '' "เลือก" / day / week / month / year | none | F:1679-1685 |
| `gcTfDows` chips | อา…ส | Hidden unless unit = week | – | F:1689-1691, F:1750-1758 |
| `gcTfRepeatTime` | – | "14:00" | – | F:1694 |
| `gcTfStart` | "เริ่ม" | Today | none | F:1697-1700 |
| radio `gcTfEnd` | "สิ้นสุด": ไม่ (never, default) / ในวันที่ + `gcTfEndDate` / หลังจาก + `gcTfEndCount` (30, min 1) ครั้ง | never | none; no check that end ≥ start | F:1702-1707 |
| `gcTfDesc` (textarea) | "คำอธิบาย" | '' | input_guard only | F:1710 |
| `gcTfStatus` | "สถานะ" | '' "เลือกสถานะ", `Doing`, `Success`, `Cancel` | none | F:1712-1718 |
| `gcTfList` | "รายการ" | Hard-coded placeholders "My Tasks", "new task", "001", replaced by list data | – | F:1721-1722, F:1777-1804 |
| `gcTfOwner` (readonly) | "ผู้สร้าง" | `sessionStorage['ts_username']` | – | F:1724-1725, F:1627-1630 |
| `gcTfAssignee` | "ผู้รับมอบหมาย" | "เลือกผู้รับมอบหมาย" (or "ไม่มีข้อมูลพนักงาน") | single select | F:1727-1728, F:1809-1821 |
| `gcTfAssign` multi-check | "แชร์ให้พนักงาน" | Placeholder "แชร์ให้พนักงาน…"; the label shows the checked names joined by ", " | – | F:1730-1737, F:1831-1878 |
| Attachments `gcTfAttach` / `gcTfAttachList` | "ไฟล์แนบ" | 2 empty rows: number + text ("ข้อความรายการที่ N") + paperclip upload + trash. "เพิ่มรายการ" adds a row | `accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt"` (hint only); **no size limit**; read as a base64 data URL | F:1739-1747, F:2049-2097, F:2132-2166 |

Trash on an attachment row resets the row if there are 2 or fewer rows, otherwise removes it (F:2161-2162). The × on a file removes that file (F:2146-2153).

`input_guard.js` (F:2382) strips or blocks the characters `<>"'`\;|{}[]$^~` in text inputs and textareas. It hooks `beforeinput` and `input` in the capture phase, shows a tooltip with `role=alert`, and skips readonly, disabled, number, date and time inputs (`crm/web/resources/js/input_guard.js:41, 99, 141, 175, 263`).

#### D2. POST/PUT body (`collectTaskPayload`, F:955-1102)

| JSON key | Value source | Cite |
|---|---|---|
| `title_task` | Trimmed title input | F:957-958, F:1062 |
| `description_task` | `#gcTfDesc` (trimmed) | F:1063 |
| `status` | `#gcTfStatus`. Create: empty → `'doing'` (lowercase). Edit: form → `original.status` → `'doing'` | F:1030, F:1046, F:1058 |
| `schedule_type` | Tab: `task` → `'task'`, `event` → `'appointment'`, plus `-repeat` (C#26). **Edit: the original `scheduleType` wins** | F:991-992, F:1045 |
| `calendarmasterid` / `calendarmastercode` / `calendarmastername` | `#gcTfList` selected option `data-id` / `data-code` / `data-name` (or option text). Edit: the original values win | F:1002-1006, F:1047-1049 |
| `assign_toid` / `assign_tocode` / `assign_toname` | `#gcTfAssignee` option data. id and code are both the masterdata `value`. Edit: original wins | F:1009-1013, F:1050-1052 |
| `assige_toshared` | `[{id,code,name}]` of the checked share boxes. Edit: the original array if present | F:1016-1024, F:1053-1055 |
| `user_ownser` *(sic)* | `#gcTfOwner` → `sessionStorage.ts_username`. Edit: `original.owner` / `user_owner` → … | F:1027, F:1056, F:1075 |
| `repeat_interval` | Unit (`day`/`week`/`month`/`year`) or `''` | F:968, F:980 |
| `repeat_unit` | Interval number string or `''` | F:969, F:981 |
| `repeat_time` | Repeat: `RepeatTime \|\| Time`; else `Time`, normalised to `HH:mm:ss` | F:976, F:985, F:988 |
| `endrepeat_type` | `datetoend` / `amounttoend` / `''` | F:971-973 |
| `repeat_on_date` | ISO end date when "ondate", else `''` | F:1037-1038 |
| `repeat_after_count` | `#gcTfEndCount` when `amounttoend`, else `''` | F:977 |
| `start_repeat` | ISO of `gcTfStart \|\| gcTfDate` (repeat) or `gcTfDate` | F:974, F:983 |
| `stop_repat` *(sic)* | See C#28 | F:975, F:984 |
| `sunday`, `Monday`, `tuesday`, `wednesday`, `thursday`, `Friday`, `saturday` | `'Y'` / `'N'` | F:999, F:1100 |
| `createattachItems` | Create: the attachment editor rows. Edit: the original create attachments, re-serialised as URLs | F:1098, F:1090-1091 |
| `successattachItems` | Edit only: the attachment editor rows (pre-filled from `ev.successAttachItems`) | F:1092, F:1977 |
| `id` | Edit only: `original.taskId \|\| editId.split('-')[1]` | F:1088 |
| `statusedit` | Edit only: boolean from "แก้ไขทั้งหมด" | F:1094-1095 |
| `parent_refdocno` | Edit only, when not empty | F:1096, F:1972 |

Each attachment row is sent as `{description, attachFile:[url…], attachFileBase64List:[dataURL…], attachFileTypeId:0, attachFileTypeCode:'', attachFileTypeName:''}` (F:2038-2045).

#### D3. Edit mode specifics (`fillTaskForm`, F:1936-1989)

- **Tab:** chosen from `scheduleType`, and both tabs are disabled (F:1939-1946).
- **Pre-filled:** title, date and start (= `ev.date`), time and repeat time (= `ev.start`), description, all-day, calendar matched by name, status (a missing option is added, F:1911-1929), assignee by name (deferred if the list is still loading, F:1811, F:1820-1828).
- **Hidden but still sent from the original:** the rows for list, owner, assignee and share (F:1981-1984).
- **Not pre-filled:** recurrence settings.
- **Save button** text becomes "บันทึกการแก้ไข" (F:1987).

#### D4. Save flow (F:2170-2191)

1. Check the title is present.
2. Disable the button and show "กำลังบันทึก...".
3. Call PUT if `payload.id` is non-empty, otherwise POST.
4. **Success:** `closePops()`, then `reloadAfterSave()`. In tasks mode that re-GETs the calendar and re-renders the lists; otherwise it runs `applyCalendarFilter()` (F:1392-1403).
5. **Failure:** re-enable the button and `alert('บันทึกไม่สำเร็จ — ตรวจสอบ API (kpi-gold-service)')` or `'อัปเดตไม่สำเร็จ — …'`.

There is no confirmation dialog, no success toast, and no `postMessage` to the parent (grep found no `postMessage`).

#### D5. New list flow (F:1177-1191)

The button shows "กำลังบันทึก..." while saving. Success closes the popup and calls `reloadAfterSave('calendar')`. Failure shows `alert('สร้างรายการไม่สำเร็จ — ตรวจสอบ API (3302)')`.

---

### F. Loading, caching, errors, theme

| Topic | Fact | Cite |
|---|---|---|
| First paint | `render()` runs immediately using the server-injected `CAL_DATA.events`. A parse failure gives `{}` | F:720-724, F:2349 |
| Live fetch | On `window.load`: `renderSidebar()`, then GET calendar. **The result replaces `EVENTS` only if it is non-empty**; otherwise the server copy is kept | F:2352-2363 |
| Sidebar data | EL islands first ("no CORS"); live fetch only if a list is empty | F:1361-1370 |
| Dropdown data | EL island, then the per-tab `MYLIST_CACHE`, then live fetch | F:1788-1804 |
| Employee cache | `EMP_CACHE` lasts for the life of the frame | F:1807, F:1881-1883 |
| Refetch triggers | Only checkbox change, save/list-create, and entering tasks mode. **Month or date navigation never refetches** | F:2343-2344, F:2283-2303 |
| Server cache | Events and lists cached in the bean for all users: 60 s on success, 15 s on failure. Connect timeout 2 s | CDV:107-135, 252, 291, 390 |
| Frame HTML | Fetched once per dashboard page load, so the EL values are frozen until the dashboard reloads | DC:6989-6998, 7224 |
| Fetch errors | Every GET throws on `!r.ok` and logs `console.warn`, then `cb(null)`. Nothing is shown to the user | F:887-889, F:945-947, F:1216-1226, F:1234-1236, F:1347-1349 |
| Filter fetch failure | `EVENTS = events \|\| []` clears the grid | F:1384 |
| Tasks fetch failure | Keeps the previous `TASKLISTS` | F:2294-2300, F:1396-1398 |
| 401 / expired auth | No special handling: treated like any non-OK response (silent). No redirect to login | (same lines as fetch errors) |
| Theme | Reads parent `body[data-theme]` (same-origin srcdoc), falls back to `localStorage['app-theme']`, default `'light'`. Sets `data-theme` on body and html. A `MutationObserver` follows parent changes. Dark palette in CSS | F:589-615, F:476-581 |
| External assets | Font Awesome 6.5.1 and Google Fonts "Noto Sans Thai" loaded from CDNs | F:8-10 |

---

### G. Permissions and roles

- There are **no** permission or role checks in the frame: no `rendered=`, no `hasFeature`, no role names (whole file read).
- The edit button shows for every event regardless of owner or assignee (F:1526).
- The owner value comes from client `sessionStorage` (F:1627-1630) and is sent as `user_ownser`. Whether the server checks it is unknown (unverified).
- The parent tab has no condition (DC:288-291).
- The only user-scoped inputs are the `employee` query param (session `employee.code`) and `ggwBranch` (session `ss_branch_code`) (F:785, F:1207).

---

### H. Bugs and oddities

1. **Calendar shows at most the first 20 schedules, for all months.** Paging is fixed at `page=1&perPage=20` and `date_select=all`, and navigation never refetches (F:783-784, F:2354, F:1563).
2. **View dropdown is cosmetic.** Day, week and year only change the label (F:2332-2340).
3. **Delete button does nothing.** "ลบ" has no handler (F:1527, F:1537-1540).
4. **Editing a schedule with no `task_list` creates a duplicate.** Its id has no `-` and no `taskId`, so `payload.id` is `undefined`, `isEditMode` is false, and a POST is sent (F:865, F:1088, F:2177).
5. **Key spellings are inconsistent.** The body sends `user_ownser` while responses are read as `user_owner` (F:1075 vs F:846). The body sends `stop_repat` (F:1084). Weekday keys mix `Monday`/`Friday` with lowercase (F:999). The response field is `assige_toshared` (F:853).
6. **Status casing differs.** The options are `Doing`/`Success`/`Cancel`, but the create default is lowercase `doing` (F:1715-1717, F:1058).
7. **Repeat with end "never" is not saved as repeating.** `schedule_type` stays plain because `endType` is `''`, even though `repeat_interval` is set (F:992). Picking "ทำซ้ำ" without a unit also gives a plain type, yet `repeat_unit` is still sent (F:968-969).
8. **"ตลอดวัน" (all-day) is never sent.** `repeat_time` still carries the hidden time, default 14:00 (F:1909, F:985).
9. **No date validation.** `dmyToIso` passes malformed text through as-is (F:1639). End date before start is not checked. `min=1` exists only as HTML attributes (F:1678, F:1706).
10. **Unchecking every calendar shows everything.** `calendartype` falls back to `all` (F:1381). The filter sends names, not ids (F:1337, F:1375).
11. **Error handling is inconsistent.** A failed filter fetch empties the calendar, while a failed initial fetch keeps the server data (F:1384 vs F:2355-2362).
12. **Calendar label fallback is a real person's name.** The client group uses `title_group || movementtype` and ignores `sc.name` (F:815), unlike the bean (CDB:85-87) and the tasks view (F:914). So the hard-coded `<PERSON_NAME>` can appear as the calendar label (F:816). The same name is in the unused `eventFormHtml` (F:1613-1621, dead) and in the server mock `myCalendars` (CDV:533-543, unused by the client).
13. **Server-side events are probably always empty (inferred, not run).** `fetchCalendarFromApi` builds `new URL(getCalendarApiUrl()+…)`, but that URL is the relative proxy path `<ctx>/goldapi/calendar`. `java.net.URL` would throw (no protocol), the exception is caught, the method returns null, and `[]` is cached (CDV:368, 385, 412-414). The log message still mentions the stale key `triplesale.api.calendar` (CDV:370).
14. **Cache comment vs client behaviour.** The bean comment says the cache is safe to share across users because no user params are sent (CDV:103-105). The client adds `employee=<code>` (F:785); the server copy does not (CDV:377-383).
15. **Wasted upstream call.** `gcMyTaskJson` / `my-task` is called on the server on every render (cached) but never used. `getMyTaskDataLazy`, `getMyTaskApiPath` and `fetchMyTaskData` have no callers (F:732-736, F:934-948).
16. **"ติดดาว" (starred) is always empty.** `starred` is hard-coded `false` (F:924).
17. **Due chip styling is wrong.** The "today" style compares `t.due==='วันนี้'` but `fmtDueDate` returns "d เดือน", so it never matches (F:2264, F:903). Every due chip uses the red "overdue" style (CSS F:252-253) with no overdue logic. The due label has no year (F:903).
18. **Tasks list has dead controls.** No completion checkbox is rendered although the CSS exists (F:2263-2268 vs F:245-249). The "เพิ่ม" row is commented out inside the string concatenation (F:2259), so the `.gc-tlist-add` handler is dead (F:2277-2280). The card ellipsis button has no handler (F:2258).
19. **Recurrences are not expanded on the client.** One chip per `task_list` item; no `repeat_*` field is read in the transform (F:810-880).
20. **No time sort inside a day cell or the day popup** (F:764, F:1426).
21. **Year and day-popup styling.** The title year is Gregorian (F:1262). The day popup number is always styled as "today" (CSS F:143-145).
22. **Edit drops recurrence.** Recurrence settings are not pre-filled, so saving an edit sends empty `repeat_*` fields (F:1936-1989).
23. **Stale list data.** The dropdown prefers the EL island data (F:1796-1797), and the frame HTML is fetched once per dashboard load (DC:7224-7238). A newly created list does not appear in the dropdown or the sidebar until the dashboard reloads. The sidebar is not refreshed after creating a list (F:1180-1186).
24. **Switching tabs wipes the form.** Changing between "กิจกรรม" and "งาน" rebuilds the form body, losing everything entered except the title (F:1766). Attachment state on `el._attachItems` survives (F:2025) (inferred).
25. **Misleading comments.** The status row and attachment row are commented as "edit only" but show in create mode too (F:1963, F:1968 vs F:1712, F:1739).
26. **Stale alert texts.** The alerts name `(3302)` and `(kpi-gold-service)` (F:1188, F:2188), but the backend is now `dashboard-triplesale-service` (CDV:59-62).
27. **`scheduleTypeToKind` accepts junk.** It matches `'ะฟหา'`, "task" typed on a Thai keyboard layout, and maps any non-appointment value to `task` (F:797-798).
28. **Large attachments.** Files are sent as base64 data URLs inside the JSON with no size limit (F:2058-2064).
29. **Many controls do nothing.** Menu, search, help, settings, Spaces, apps, people search, "หน้าการจอง", the popup bars icon, and the sidebar section icons (F:620, 634-636, 652, 655, 676-681, 685, 691, F:1601).
30. **Unused helpers and styles.** `setAttachPreviewHtml` (F:1930-1934, CSS `.gc-cpop-attach-preview` F:179-183) has no call site. The `.gc-recur` popup and rich-editor CSS (F:263-307) has no markup.
31. **"Today" comes from the server clock** (`DATA.today`, server timezone; CDV:498). The browser date is used only as a fallback (F:756-758, F:1571).
32. **Possible duplicate ids (inferred).** Compound ids use `sc.id||i` and `t.id||j`. Repeated or duplicated `task_list` items can collide, and `findEvent` returns the first match (F:836, F:1463-1466).
