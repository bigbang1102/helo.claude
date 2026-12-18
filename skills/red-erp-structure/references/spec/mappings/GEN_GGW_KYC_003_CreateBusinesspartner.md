# mapping GEN_GGW_KYC_003_CreateBusinesspartner

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_KYC_003_CreateBusinesspartner.xml`

- จาก `-` → `Businesspartner`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Businesspartner`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| code | `$M.getString("businesspartner_code")` |  |  |
| name | `$M.getString("kyc_type").equals("juristic")?$M.getString("juristic_name"):($M.getString("first_name_thai")+" "+$M.getString("last_name_thai"))` |  |  |
| usagestatus |  | `release` |  |
| reportname | `$M.getString("kyc_type").equals("juristic")?$M.getString("juristic_name"):($M.getString("first_name_thai")+" "+$M.getString("last_name_thai"))` |  |  |
| taxid | `$M.getString("kyc_type").equals("juristic")?$M.getString("juristic_tax_id"):$M.getString("tax_id_no")` |  |  |
| phone | `$M.getString("kyc_type").equals("juristic")?$M.getString("kyc_juristic_contact_tel"):$M.getString("mobile_no")` |  |  |
| mobile | `$M.getString("kyc_type").equals("juristic")?$M.getString("kyc_juristic_contact_tel"):$M.getString("mobile_no")` |  |  |
| fax | `$M.getString("kyc_type").equals("juristic")?"":$M.getString("fax")` |  |  |
| email | `$M.getString("kyc_type").equals("juristic")?$M.getString("kyc_juristic_contact_email"):$M.getString("email")` |  |  |
| address | `$M.getString("kyc_type").equals("juristic")?(QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.juristic_addr_no,' ',b.juristic_addr_m,' ',b.juristic_addr_building,' ',b.juristic_addr_alley,' ',b.juristic_addr_road) as address, b.juristic_addr_zip_code as zipcode, b.JURISTIC_ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.juristic_addr_no,' ',b.juristic_addr_m,' ',b.juristic_addr_building,' ',b.juristic_addr_alley,' ',b.juristic_addr_road) as address, b.juristic_addr_zip_code as zipcode, b.JURISTIC_ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("address")):""):(QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.addr_no,' ',b.addr_no,' ',b.addr_m,' ',b.addr_building,' ',b.addr_alley,' ',b.addr_road) as address, b.addr_zip_code, b.ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").size()!=0?(((Model)QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.addr_no,' ',b.addr_no,' ',b.addr_m,' ',b.addr_building,' ',b.addr_alley,' ',b.addr_road) as address, b.addr_zip_code, b.ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("address")):"")` |  |  |
| zipcode | `$M.getString("kyc_type").equals("juristic")?(QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.juristic_addr_no,' ',b.juristic_addr_m,' ',b.juristic_addr_building,' ',b.juristic_addr_alley,' ',b.juristic_addr_road) as address, b.juristic_addr_zip_code as zipcode, b.JURISTIC_ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.juristic_addr_no,' ',b.juristic_addr_m,' ',b.juristic_addr_building,' ',b.juristic_addr_alley,' ',b.juristic_addr_road) as address, b.juristic_addr_zip_code as zipcode, b.JURISTIC_ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("zipcode")):""):(QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.addr_no,' ',b.addr_no,' ',b.addr_m,' ',b.addr_building,' ',b.addr_alley,' ',b.addr_road) as address, b.addr_zip_code, b.ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").size()!=0?(((Model)QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.addr_no,' ',b.addr_no,' ',b.addr_m,' ',b.addr_building,' ',b.addr_alley,' ',b.addr_road) as address, b.addr_zip_code, b.ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("addr_zip_code")):"")` |  |  |
| city | `$M.getString("kyc_type").equals("juristic")?(QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.juristic_addr_no,' ',b.juristic_addr_m,' ',b.juristic_addr_building,' ',b.juristic_addr_alley,' ',b.juristic_addr_road) as address, b.juristic_addr_zip_code as zipcode, b.JURISTIC_ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.juristic_addr_no,' ',b.juristic_addr_m,' ',b.juristic_addr_building,' ',b.juristic_addr_alley,' ',b.juristic_addr_road) as address, b.juristic_addr_zip_code as zipcode, b.JURISTIC_ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("city")):""):(QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.addr_no,' ',b.addr_no,' ',b.addr_m,' ',b.addr_building,' ',b.addr_alley,' ',b.addr_road) as address, b.addr_zip_code, b.ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").size()!=0?(((Model)QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.addr_no,' ',b.addr_no,' ',b.addr_m,' ',b.addr_building,' ',b.addr_alley,' ',b.addr_road) as address, b.addr_zip_code, b.ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("city")):"")` |  |  |
| country | `"ประเทศไทย"` |  |  |
| branchno | `"00000"` |  |  |
| branchname | `"สำนักงานใหญ่"` |  |  |
| iscustomer | `true` |  |  |
| isvendor | `true` |  |  |
| is_vatregistration | `"Y"` |  |  |
| tax_firstname | `$M.getString("kyc_type").equals("juristic")?$M.getString("juristic_name"):($M.getString("first_name_thai"))` |  |  |
| tax_lastname | `$M.getString("kyc_type").equals("juristic")?"":($M.getString("last_name_thai"))` |  |  |
| tax_subdistrict | `$M.getString("kyc_type").equals("juristic")?(QUERYDATA("select b.juristic_addr_s_districtName as s_district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.juristic_addr_s_districtName as s_district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").get(0)).getString("s_district")):""):(QUERYDATA("select b.addr_s_districtName as s_district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.addr_s_districtName as s_district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("s_district")):"")` |  |  |
| tax_district | `$M.getString("kyc_type").equals("juristic")?(QUERYDATA("select b.juristic_addr_districtName as district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.juristic_addr_districtName as district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").get(0)).getString("district")):""):(QUERYDATA("select b.addr_districtName as district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.addr_districtName as district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("district")):"")` |  |  |
| tax_city | `$M.getString("kyc_type").equals("juristic")?(QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.juristic_addr_no,' ',b.juristic_addr_m,' ',b.juristic_addr_building,' ',b.juristic_addr_alley,' ',b.juristic_addr_road) as address, b.juristic_addr_zip_code as zipcode, b.JURISTIC_ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.juristic_addr_no,' ',b.juristic_addr_m,' ',b.juristic_addr_building,' ',b.juristic_addr_alley,' ',b.juristic_addr_road) as address, b.juristic_addr_zip_code as zipcode, b.JURISTIC_ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").get(0)).getString("city")):""):(QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.addr_no,' ',b.addr_no,' ',b.addr_m,' ',b.addr_building,' ',b.addr_alley,' ',b.addr_road) as address, b.addr_zip_code, b.ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.addr_no,' ',b.addr_no,' ',b.addr_m,' ',b.addr_building,' ',b.addr_alley,' ',b.addr_road) as address, b.addr_zip_code, b.ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("city")):"")` |  |  |
| tax_zipcode | `$M.getString("kyc_type").equals("juristic")?(QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.juristic_addr_no,' ',b.juristic_addr_m,' ',b.juristic_addr_building,' ',b.juristic_addr_alley,' ',b.juristic_addr_road) as address, b.juristic_addr_zip_code as zipcode, b.JURISTIC_ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.juristic_addr_no,' ',b.juristic_addr_m,' ',b.juristic_addr_building,' ',b.juristic_addr_alley,' ',b.juristic_addr_road) as address, b.juristic_addr_zip_code as zipcode, b.JURISTIC_ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").get(0)).getString("zipcode")):""):(QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.addr_no,' ',b.addr_no,' ',b.addr_m,' ',b.addr_building,' ',b.addr_alley,' ',b.addr_road) as address, b.addr_zip_code as zipcode, b.ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.ADDRESS_TYPE,CON"+"CAT(b.addr_no,' ',b.addr_no,' ',b.addr_m,' ',b.addr_building,' ',b.addr_alley,' ',b.addr_road) as address, b.addr_zip_code as zipcode, b.ADDR_PROVINCENAME as city from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("zipcode")):"")` |  |  |
| tax_district_Code | `$M.getString("kyc_type").equals("juristic")?(QUERYDATA("select b.juristic_addr_districtCode as district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").size()!=0?(((Model)QUERYDATA("select b.juristic_addr_districtCode as district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("district")):""):(QUERYDATA("select b.addr_districtCode as district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.addr_districtCode as district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("district")):"")` |  |  |
| tax_subdistrict_Code | `$M.getString("kyc_type").equals("juristic")?(QUERYDATA("select b.juristic_addr_s_districtCode as s_district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").size()!=0?(((Model)QUERYDATA("select b.juristic_addr_s_districtCode as s_district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("s_district")):""):(QUERYDATA("select b.addr_s_districtCode as s_district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.addr_s_districtCode as s_district from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("s_district")):"")` |  |  |
| cityCode | `$M.getString("kyc_type").equals("juristic")?(QUERYDATA("select b.juristic_addr_provinceCode as province from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").size()!=0?(((Model)QUERYDATA("select b.juristic_addr_provinceCode as province from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("province")):""):(QUERYDATA("select b.addr_provinceCode as province from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.addr_provinceCode as province from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("province")):"")` |  |  |
| tax_city_Code | `$M.getString("kyc_type").equals("juristic")?(QUERYDATA("select b.juristic_addr_provinceCode as province from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").size()!=0?(((Model)QUERYDATA("select b.juristic_addr_provinceCode as province from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressjuristicitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("province")):""):(QUERYDATA("select b.addr_provinceCode as province from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1","").size()!=0?(((Model)QUERYDATA("select b.addr_provinceCode as province from ggwkyccorporationggwkyccorporation a left join ggwkyccorporationggwkyccorporationaddressnormalitem b on a.id=b.GGWKYCCORPORATIONID where a.txno='"+$M.getProperty("txNo")+"' order by b.DETAILORDERNO limit 1 ","").get(0)).getString("province")):"")` |  |  |
| customergroupCode | `$M.{"customergroupCode"}` |  |  |
| customertypeCode | `$M.{"customertypeCode"}` |  |  |
| vendortypeCode | `$M.{"vendortypeCode"}` |  |  |
| vendorgroupCode | `$M.{"vendorgroupCode"}` |  |  |

- **ตารางลูก `ReceiveItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `CustomerContactItem`** ← แถวต้นทาง = `$M.getString("kyc_type").equals("juristic")?((Models)$M.{"AddressJuristicItem"}):((Models)$M.{"AddressNormalItem"})` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| contactname | `$M.getString("kyc_type").equals("juristic")?$M.getString("kyc_juristic_contact_name"):($M.getString("first_name_thai")+" "+$M.getString("last_name_thai"))` |  |  |
| position | `$M.getString("kyc_type").equals("juristic")?$M.getString("kyc_juristic_contact_positionname"):$M.getString("work_positionname")` |  |  |
| tel | `$M.getString("kyc_type").equals("juristic")?$M.getString("kyc_juristic_contact_tel"):$M.getString("mobile_no")` |  |  |
| mobile | `$M.getString("kyc_type").equals("juristic")?$M.getString("kyc_juristic_contact_tel"):$M.getString("mobile_no")` |  |  |
| email | `$M.getString("kyc_type").equals("juristic")?$M.getString("kyc_juristic_contact_email"):$M.getString("email")` |  |  |
| address | `$M.getString("kyc_type").equals("juristic")?("เลขที่ "+$ITEM.getString("juristic_addr_no")+" หมู่ที่ "+$ITEM.getString("juristic_addr_m")+" อาคาร/หมู่บ้าน "+$ITEM.getString("juristic_addr_building")+" ตรอก/ซอย "+$ITEM.getString("juristic_addr_alley")+" ถนน "+$ITEM.getString("juristic_addr_road")+" ตำบล/แขวง "+$ITEM.getString("juristic_addr_s_districtname")+" อำเภอ/เขต "+$ITEM.getString("juristic_addr_districtname")):("เลขที่ "+$ITEM.getString("addr_no")+" หมู่ที่ "+$ITEM.getString("addr_m")+" อาคาร/หมู่บ้าน "+$ITEM.getString("addr_building")+" ตรอก/ซอย "+$ITEM.getString("addr_alley")+" ถนน "+$ITEM.getString("addr_road")+" ตำบล/แขวง "+$ITEM.getString("addr_s_districtname")+" อำเภอ/เขต "+$ITEM.getString("addr_districtname"))` |  |  |
| zipcode | `$M.getString("kyc_type").equals("juristic")?$ITEM.getString("juristic_addr_zip_code"):($ITEM.getString("addr_zip_code"))` |  |  |
| cityCode | `$M.getString("kyc_type").equals("juristic")?$ITEM.getString("juristic_addr_provincecode"):($ITEM.getString("addr_provincecode"))` |  |  |

- **ตารางลูก `ShiptoItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PayeeItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PaymentItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BusinessplaceItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `PayerItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `VendorContactItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BankItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `BilltoItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `ShippingpointItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| taxid | (ชื่อเดียวกัน) |  | Y |  |
| address | (ชื่อเดียวกัน) |  | Y |  |
| branchno | (ชื่อเดียวกัน) |  | Y |  |
| tax_prefix | (ชื่อเดียวกัน) |  | Y |  |
| tax_firstname | (ชื่อเดียวกัน) |  | Y |  |
| tax_lastname | (ชื่อเดียวกัน) |  | Y |  |
| createby_salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| createby_salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| createby_salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonID | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonCode | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| salepersonName | (ชื่อเดียวกัน) |  |  | reference=salepersonsaleperson referenceName=saleperson |
| countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| tax_district_ID | (ชื่อเดียวกัน) |  | Y | reference=districtdistrict referenceName=district |
| tax_district_Code | (ชื่อเดียวกัน) |  | Y | reference=districtdistrict referenceName=district |
| tax_district_Name | (ชื่อเดียวกัน) |  | Y | reference=districtdistrict referenceName=district |
| customer_tolerancegroupID | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| customer_tolerancegroupCode | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| customer_tolerancegroupName | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| vendor_tolerancegroupID | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| vendor_tolerancegroupCode | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| vendor_tolerancegroupName | (ชื่อเดียวกัน) |  |  | reference=tolerancegrouptolerancegroup referenceName=tolerancegroup |
| businesspartnertypeID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| businesspartnertypeCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| businesspartnertypeName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnertypebusinesspartnertype referenceName=businesspartnertype |
| tax_subdistrict_ID | (ชื่อเดียวกัน) |  | Y | reference=subdistrictsubdistrict referenceName=subdistrict |
| tax_subdistrict_Code | (ชื่อเดียวกัน) |  | Y | reference=subdistrictsubdistrict referenceName=subdistrict |
| tax_subdistrict_Name | (ชื่อเดียวกัน) |  | Y | reference=subdistrictsubdistrict referenceName=subdistrict |
| cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| tax_city_ID | (ชื่อเดียวกัน) |  | Y | reference=provinceprovince referenceName=province |
| tax_city_Code | (ชื่อเดียวกัน) |  | Y | reference=provinceprovince referenceName=province |
| tax_city_Name | (ชื่อเดียวกัน) |  | Y | reference=provinceprovince referenceName=province |
| customergroupID | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupCode | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customergroupName | (ชื่อเดียวกัน) |  |  | reference=customergroupcustomergroup referenceName=customergroup |
| customertypeID | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| customertypeCode | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| customertypeName | (ชื่อเดียวกัน) |  |  | reference=customertypecustomertype referenceName=customertype |
| vendortypeID | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| vendortypeCode | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| vendortypeName | (ชื่อเดียวกัน) |  |  | reference=vendortypevendortype referenceName=vendortype |
| maincustomerkeyID | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |
| maincustomerkeyCode | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |
| maincustomerkeyName | (ชื่อเดียวกัน) |  |  | reference=maincustomerkeymaincustomerkey referenceName=maincustomerkey |
| vendorgroupID | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupCode | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |
| vendorgroupName | (ชื่อเดียวกัน) |  |  | reference=vendorgroupvendorgroup referenceName=vendorgroup |

**CustomerContactItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |

**VendorContactItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |

**BusinessplaceItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| vatbranch_code | (ชื่อเดียวกัน) |  | Y |  |
| vatbranch_name | (ชื่อเดียวกัน) |  | Y |  |
| cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| countryID | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryCode | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |
| countryName | (ชื่อเดียวกัน) |  |  | reference=countrycountry referenceName=country |

**ShiptoItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| shiptoID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| shiptoCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| shiptoName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**ShippingpointItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| customershippingID | (ชื่อเดียวกัน) |  |  | reference=customershippingcustomershipping referenceName=customershipping |
| customershippingCode | (ชื่อเดียวกัน) |  |  | reference=customershippingcustomershipping referenceName=customershipping |
| customershippingName | (ชื่อเดียวกัน) |  |  | reference=customershippingcustomershipping referenceName=customershipping |
| cityID | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityCode | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |
| cityName | (ชื่อเดียวกัน) |  |  | reference=provinceprovince referenceName=province |

**BilltoItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| billtoID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| billtoCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| billtoName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**PayerItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| payerID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payerCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payerName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**PayeeItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| payeeID | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeCode | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| payeeName | (ชื่อเดียวกัน) |  | Y | reference=businesspartnerbusinesspartner referenceName=businesspartner |

**BankItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| bookno | (ชื่อเดียวกัน) |  | Y |  |
| bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |

**ReceiveItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |

**PaymentItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| bankID | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankCode | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |
| bankName | (ชื่อเดียวกัน) |  |  | reference=bankbank referenceName=bank |

**AttachItem** — refMasterField=BUSINESSPARTNERID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
