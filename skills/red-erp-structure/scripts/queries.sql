-- s6: menu rows for roles 285 (master/transaction) and 5 (reports) -> menu_tree.pl
SELECT roleid, id, IFNULL(groupid,'') groupid, orderno, menutype, worktype, displayname, bp, bd, ir, initpibpname, pathurl FROM usermenu WHERE roleid IN (285,5,306,308) ORDER BY roleid, orderno, id
;
-- s7: every screen (requestName) + special pages
SELECT LOWER(SUBSTRING_INDEX(SUBSTRING_INDEX(pathurl,'requestName=',-1),'&',1)) rq, COUNT(*) n, COUNT(DISTINCT roleid) roles, GROUP_CONCAT(DISTINCT worktype) wt, MIN(displayname) dn, MAX(displayname) dn2 FROM usermenu WHERE pathurl LIKE '%requestName=%' GROUP BY rq ORDER BY rq;
SELECT LOWER(SUBSTRING_INDEX(SUBSTRING_INDEX(pathurl,'?',1),'/',-1)) pg, LEFT(SUBSTRING_INDEX(pathurl,'?',1),90) p, COUNT(*) n, MIN(displayname) dn FROM usermenu WHERE pathurl NOT LIKE '%requestName=%' AND pathurl<>'' AND pathurl NOT LIKE '%reportdefault%' AND pathurl NOT LIKE '%report%' GROUP BY pg, p ORDER BY n DESC LIMIT 150
;
-- s8: every report page under reportdefault
SELECT SUBSTRING_INDEX(SUBSTRING_INDEX(pathurl,'reportdefault/',-1),'?',1) rp, MIN(TRIM(displayname)) dn, MAX(TRIM(displayname)) dn2, COUNT(*) n FROM usermenu WHERE pathurl LIKE '%reportdefault/%' GROUP BY rp ORDER BY rp
;
-- s10: approx row count per table
SELECT TABLE_NAME, TABLE_ROWS, UPDATE_TIME FROM information_schema.TABLES WHERE TABLE_SCHEMA='red2' AND TABLE_TYPE='BASE TABLE'
