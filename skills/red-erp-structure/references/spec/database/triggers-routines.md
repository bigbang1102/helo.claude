# Trigger / Stored procedure / Event

- stored procedure/function: 0 ตัว
- event: 0 ตัว
- trigger: 9 ตัว ทั้งหมดแค่อัปเดต MODIFIEDTIMESTAMP ของหัวเอกสารเมื่อรายการลูกเปลี่ยน (businesspartnerview, materialview) — ไม่มี logic คำนวณใน DB

- `businesspartnerviewbusinesspartnerviewbusinesspartneritem_insert` AFTER INSERT ON `businesspartnerviewbusinesspartnerviewbusinesspartneritem`: `BEGIN   UPDATE businesspartnerviewbusinesspartnerview   SET MODIFIEDTIMESTAMP = now()     WHERE ID = NEW.BUSINESSPARTNERVIEWID; END `
- `businesspartnerviewbusinesspartnerviewbusinesspartneritem_update` AFTER UPDATE ON `businesspartnerviewbusinesspartnerviewbusinesspartneritem`: `BEGIN   UPDATE businesspartnerviewbusinesspartnerview   SET MODIFIEDTIMESTAMP = now()     WHERE ID = NEW.BUSINESSPARTNERVIEWID; END `
- `businesspartnerviewbusinesspartnerviewbusinesspartneritem_delete` BEFORE DELETE ON `businesspartnerviewbusinesspartnerviewbusinesspartneritem`: `BEGIN   UPDATE businesspartnerviewbusinesspartnerview   SET MODIFIEDTIMESTAMP = now()     WHERE ID = OLD.BUSINESSPARTNERVIEWID; END `
- `materialviewmaterialviewmaterialitem_insert_trigger` AFTER INSERT ON `materialviewmaterialviewmaterialitem`: `BEGIN   UPDATE materialviewmaterialview   SET MODIFIEDTIMESTAMP = now()     WHERE ID = NEW.MATERIALVIEWID; END `
- `materialviewmaterialviewmaterialitem_update_trigger` AFTER UPDATE ON `materialviewmaterialviewmaterialitem`: `BEGIN   UPDATE materialviewmaterialview   SET MODIFIEDTIMESTAMP = now()     WHERE ID = NEW.MATERIALVIEWID; END `
- `materialviewmaterialviewmaterialitem_delete_trigger` BEFORE DELETE ON `materialviewmaterialviewmaterialitem`: `BEGIN   UPDATE materialviewmaterialview   SET MODIFIEDTIMESTAMP = now()     WHERE ID = OLD.MATERIALVIEWID; END `
- `materialviewmaterialviewmaterialitem_insert_trigger_copy1` AFTER INSERT ON `materialviewmaterialviewmaterialitem_p20230403`: `BEGIN   UPDATE materialviewmaterialview   SET MODIFIEDTIMESTAMP = now()     WHERE ID = NEW.MATERIALVIEWID; END `
- `materialviewmaterialviewmaterialitem_update_trigger_copy1` AFTER UPDATE ON `materialviewmaterialviewmaterialitem_p20230403`: `BEGIN   UPDATE materialviewmaterialview   SET MODIFIEDTIMESTAMP = now()     WHERE ID = NEW.MATERIALVIEWID; END `
- `materialviewmaterialviewmaterialitem_delete_trigger_copy1` BEFORE DELETE ON `materialviewmaterialviewmaterialitem_p20230403`: `BEGIN   UPDATE materialviewmaterialview   SET MODIFIEDTIMESTAMP = now()     WHERE ID = OLD.MATERIALVIEWID; END `
