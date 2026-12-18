#!/usr/bin/perl
# Dump configuration tables that drive calculations/posting/behaviour (read-only SELECT), with secrets/personal data redacted
use strict; use warnings; use utf8; binmode STDOUT,':utf8';
my ($OLD,$SP,$K,$MY)=@ARGV; require "$SP/lib.pl"; my $Q="$OLD/q"; my $OUT="$K/references/spec/config-data"; mkdir $OUT;
my %docs=(
 AC=>[qw(Accountingformular Fistatement Fistatementrep Fistatementrepfmt Glaccount Glaccountgroup Glaccounttype Glcostcenter Glprocessformat Glprofitcenter Glspecialledger Gltxtemplate Gltype Incometax Journal Lockdata Periodendconfig Specialledger Taxform)],
 AS=>[qw(Assetsclass Assetsgroup Depreciationkey Depreciationmethod Matgroupasasset)],
 CO=>[qw(Bankreconcileconfig Costcenter Costcenterhierarchy Costcenterkey Costcenterview Costallocation Costcenterallocation Profitcenter Profitcenterhierarchy Profitcenterkey Profitcenterview Centerplan)],
 CR=>[qw(Attachfiletype Attributename Businessdocumentattribute Businesspartnertype Businesspartnerview Businesstype Businessunit Businessunitgroup Branch Businessplace Characteristicclass Colletioncategory Currency Customergroup Customertype Datamigration Dataviewtype Division Documentcategory Exchangerate Fiscalyears Formconfig Itemcategory Itemcategoryconfig Materialcategory Materialgroup Materialmovingtype Materialsubgroupcondition Materialtype Materialview Movementtype Movementtypeemployee Movementtypegroup Movementtyperule Propertygroup Reportfilterconfig Serialprofile Settlementconfig Stockstatus Storagelocation Systemparameter Titletype Toleranceassign Tolerancegroup Txtypecounter Unitconvert Unitofmeasure Vendorgroup Vendortype Vouchertype Warrantytype Worktype Country Geography Province)],
 FI=>[qw(Bank Creditcardtype Masterconfiglimitadjust Paymentmethod Receivemethod Taxtype Witholdingtax Witholdingtaxformat)],
 GOLD=>[qw(Configfeedprice Consignmentgoldconfig Goldinstallmentconfig Markupfeedprice Posdiscounttype Associatefeedprice Goldassociationprice Goldtraderprice Companyprice)],
 HR=>[qw(Holidaytype Leavetype Leaveprofile Incometype Socialsecurity Payrollarea Payrollperiod Welfare Timeattendanceconfig Patternworkday Employeetype)],
 MM=>[qw(Standardcost Stocktype Mrpview)],
 PC=>[qw(Purchasegroup)],
 POS=>[qw(Coupontype Membertype Promotion Promotiontype Promotioncreditcard)],
 PROJECT=>[qw(Projecttype Tasktype Testtype)],
 SD=>[qw(Agreementgroup Agreementmaster Agreementprocedure Agreementtype Conditiondata Conditiongroup Conditionmaster Conditiontype Discountformula Discounttype Distributionchannel Pricingprocedure Rebate Salegroup Saleorganization Saleorghierarchy Specialcondition Tolerance)],
 CRM=>[qw(Activityconfig Activitystep Activitygroup Activitystatus Communicationtype Contacttype Loantype Insurancetype Marketingchanel Satisfaction Slaterms Slatopic Slavalue)],
);
my %extra=(SYSTEM=>[qw(redsystemtxnopattern redsystemtxnopatternmapvalue wfdisplay_displayoptionconf erp_display_transaction_infotab_expression approve approvedetail approveroledetail outstandingconfig redconfigautorunmastercode)]);
my %rows; { open my $h,'<:utf8',"$SP/db/tables.tsv"; <$h>; while(<$h>){ chomp; my @c=split /\t/; $rows{lc $c[0]}=$c[4] } }
my %dt; { open my $h,'<:utf8',"$Q/doctypes.tsv"; <$h>; while(<$h>){ chomp; my @c=split /\t/,$_,-1; $dt{$c[1]}=[$c[5], grep { $_ && !/(attach|history|print|doclog|changestate|approve|pistatus)item$/ } split /,/,$c[7]] } }
my $noise=qr/^(activityid|securityaccesskey|createby|createtime|createdate|modifiedby|modifiedtimestamp|modifytime|isconfirm|confirmby|confirmtime|isapprove|approveby|approvetime|islock|lockby|locktime|user_owner|role_owner|user_destination|role_destination|flow_refdoctype|flow_refdocno|parent_refdoctype|parent_refdocno|init_type|internal_refdoctype|internal_refdocno|external_refdoctype|external_refdocno|external_refdocdate)$/i;
my $secretcol=qr/(pass|pwd|secret|token|apikey|api_key|privatekey|credential)/i;
my $personcol=qr/(email|e_mail|phone|mobile|telephone|^tel|fax|idcard|citizen|passport|bankaccount|accountno$|account_no)/i;
for my $mod (sort(keys %docs), 'SYSTEM'){
  my @tables = $mod eq 'SYSTEM' ? @{$extra{SYSTEM}} : map { @{$dt{$_}//[]} } @{$docs{$mod}};
  @tables = grep { defined $rows{lc $_} && $rows{lc $_} ne '' && $rows{lc $_} > 0 } @tables;
  next unless @tables;
  open my $s,'>:utf8',"$SP/db/cfg_$mod.sql"; print $s join(";\n", map {"SELECT * FROM `$_`"} @tables),"\n"; close $s;
  system("java","-cp","$OLD/q:$MY","Q","$SP/db/cfg_$mod.sql","$SP/db/cfg_$mod.out") == 0 or warn "query $mod failed\n";
  open my $h,'<:utf8',"$SP/db/cfg_$mod.out" or next; my @L=("# ค่าตั้งค่า (config data) — $mod","","ข้อมูลจริงจาก DB red2 (UAT) 2026-12-18 · SELECT อย่างเดียว · ตัดคอลัมน์ระบบ (createby/approve/lock ฯลฯ) · ค่าที่เป็นรหัสผ่าน/token และข้อมูลติดต่อบุคคลถูกปิดเป็น `[REDACTED]`","","> ค่าเหล่านี้คือ config ของ UAT ไม่ใช่ production — ใช้เป็นตัวอย่าง/ค่าเริ่มต้น ต้องยืนยันกับลูกค้าก่อนใช้จริง","");
  my ($tbl,@hdr,@keep,$n,$secretrow);
  while(<$h>){ chomp;
    if(/^### SELECT \* FROM `([^`]+)`/){ $tbl=$1; my $hl=<$h>; chomp $hl; @hdr=split /\t/,$hl,-1; @keep=grep { $hdr[$_]!~$noise } 0..$#hdr; $n=0;
      push @L,"## `$tbl`","","| ".join(" | ",map {$hdr[$_]} @keep)." |","|".join("|",map {"---"} @keep)."|"; next }
    if(/^---ROWS: (\d+)/){ push @L,"","($1 แถว)",""; next }
    next unless $tbl; my @c=split /\t/,$_,-1;
    my $rowsecret = join(' ',@c) =~ /(pass|pwd|secret|token|apikey|api_key|private|credential|client_id|clientid|linelogin|auth_key|authkey|signature)/i;
    for my $i (0..$#c){ my $col=$hdr[$i]//''; if($col=~$secretcol || $col=~$personcol){ $c[$i]='[REDACTED]' if $c[$i] ne '' }
      $c[$i]=~s/[\w.+-]+@[\w-]+\.[\w.-]+/[email]/g; }
    if($rowsecret){ for my $i (@keep){ next if $hdr[$i]=~/^(id|code|name|paramname|parametername|description|.*name|.*id|orderno|lineno)$/i; next if $c[$i]=~/^[A-Z0-9_]+$/ && $c[$i]=~/(PASS|SECRET|TOKEN|KEY|LOGIN|AUTH)/; $c[$i]='[REDACTED]' if $c[$i] ne '' && $c[$i]!~/^\d{1,3}$/ } }
    push @L,"| ".join(" | ",map { esc(cut($c[$_],200)) } @keep)." |" }
  open my $o,'>:utf8',"$OUT/$mod.md"; print $o join("\n",@L),"\n"; close $o; print "$mod: ".scalar(@tables)." tables\n" }
