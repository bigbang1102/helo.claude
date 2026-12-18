#!/usr/bin/perl
# Database spec: tables not covered by document cards (system/runtime/custom), views, backup list
use strict; use warnings; use utf8; binmode STDOUT,':utf8';
my ($OLD,$SP,$K)=@ARGV; require "$SP/lib.pl"; my $Q="$OLD/q"; my $OUT="$K/references/spec/database"; mkdir $OUT;
my (%col,%idx,%t);
{ open my $h,'<:utf8',"$SP/db/s2.out"; my $blk=0; while(<$h>){ chomp; if(/^###/){$blk++; <$h>; next} next if /^---ROWS/; my @c=split /\t/,$_,-1;
  if($blk==1){ push @{$col{lc $c[0]}},[@c] } elsif($blk==2){ push @{$idx{lc $c[0]}{$c[1]}},$c[4]; $idx{lc $c[0]}{"\0u$c[1]"}=$c[2] } } }
{ open my $h,'<:utf8',"$SP/db/tables.tsv"; <$h>; while(<$h>){ chomp; my @c=split /\t/,$_,-1; $t{lc $c[0]}={name=>$c[0],type=>$c[1],engine=>$c[2],coll=>$c[3],rows=>$c[4],cmt=>$c[5]} } }
# tables covered by document cards
my %doc; { open my $h,'<:utf8',"$Q/doctypes.tsv"; <$h>; while(<$h>){ chomp; my @c=split /\t/,$_,-1; $doc{lc $c[5]}=$c[1]; $doc{lc $_}=$c[1] for grep {$_} split /,/,$c[7] } }
my $bak=qr/(_\d{6,}|_\d{1,2}-\d{1,2}-\d{2,4}|_p\d{8}|copy\d*$|_bak|backup|_old$|_old_|_test$|^test_|_tmp$|^tmp_|^temp_|_temp$|_\d{4}_\d{2}_\d{2}|_v\d+$|_x$|_new$|\d{8}$)/i;
my (%grp,@backup,@views,$covered);
for my $k (sort keys %t){ my $r=$t{$k};
  if($r->{type} eq 'VIEW'){ push @views,$k; next }
  if($k=~$bak){ push @backup,$k; next }
  if($doc{$k}){ $covered++; next }
  my $g = $k=~/^wf/ ? 'wf-runtime' : $k=~/^(usermenu|users|user_|userrole|redsystem|role)/ ? 'users-menu-security' : $k=~/^(erp_|dsh_|kpi|report|rpt)/ ? 'report-dashboard' : $k=~/^(api|ace|ws|log|audit|auto_create|qrtz)/ ? 'integration-log-scheduler' : 'other';
  push @{$grp{$g}},$k }
sub card { my $k=shift; my $r=$t{$k}; my @L=("### `$r->{name}`","","rows (UAT) ~".($r->{rows}//'-')." · $r->{engine} · $r->{coll}".($r->{cmt}?" · ".esc($r->{cmt}):""),"","| # | column | type | null | default | key | extra | charset | comment |","|---|---|---|---|---|---|---|---|---|");
  for my $c (sort { $a->[1] <=> $b->[1] } @{$col{$k}//[]}){ push @L,"| ".join(" | ",map {esc(cut($_//'',60))} @$c[1..9])." |" }
  my $ix=$idx{$k}; if($ix){ push @L,"","index: ".join(" · ",map { my $n=$_; ($ix->{"\0u$n"} eq '0'?'UNIQUE ':'')."$n(".join(",",@{$ix->{$n}}).")" } sort grep {!/^\0/} keys %$ix) }
  return (@L,"") }
my %title=('wf-runtime'=>'ตาราง runtime ของ workflow engine (wf*)','users-menu-security'=>'ผู้ใช้ / role / เมนู / ค่าระบบ','report-dashboard'=>'รายงาน / dashboard / KPI','integration-log-scheduler'=>'API / log / scheduler / auto-create','other'=>'ตารางอื่นที่ไม่ใช่ตารางเอกสาร (custom/เสริม)');
for my $g (sort keys %grp){ open my $o,'>:utf8',"$OUT/tables-$g.md"; print $o "# $title{$g}\n\n".scalar(@{$grp{$g}})." ตาราง — โครงสร้างจริงจาก information_schema ของ red2 (UAT) 2026-12-18\n\n"; print $o join("\n",card($_)),"\n" for @{$grp{$g}}; close $o }
# views
{ my %vd; open my $h,'<:utf8',"$SP/db/s3.out"; my $blk=0; while(<$h>){ chomp; if(/^###/){$blk++; <$h>; next} next if /^---ROWS/; next unless $blk==1; my ($n,$d)=split /\t/,$_,2; $vd{lc $n}=$d }
  open my $o,'>:utf8',"$OUT/views.md"; print $o "# View ใน red2 (".scalar(@views)." ตัว)\n\nSQL จริงจาก information_schema.VIEWS (ใช้เป็นสูตรรวมยอด/มุมมองรายงาน)\n\n";
  for my $v (@views){ my $d=$vd{$v}//''; $d=~s/`red2`\.//g; print $o "## `$t{$v}{name}`\n\n```sql\n$d\n```\n\n" } close $o }
# backups
{ open my $o,'>:utf8',"$OUT/backup-and-temp-tables.md"; print $o "# ตาราง backup / ทดสอบ / ชั่วคราว (".scalar(@backup)." ตาราง)\n\nตัดออกจากสเปก — ไม่ต้องสร้างในระบบใหม่ (ชื่อตรงกับรูปแบบ backup เช่น วันที่ท้ายชื่อ, copy, bak, test, tmp)\n\n| ตาราง | rows |\n|---|---|\n"; print $o "| $t{$_}{name} | ".($t{$_}{rows}//'')." |\n" for @backup; close $o }
# triggers
{ open my $o,'>:utf8',"$OUT/triggers-routines.md"; print $o "# Trigger / Stored procedure / Event\n\n- stored procedure/function: 0 ตัว\n- event: 0 ตัว\n- trigger: 9 ตัว ทั้งหมดแค่อัปเดต MODIFIEDTIMESTAMP ของหัวเอกสารเมื่อรายการลูกเปลี่ยน (businesspartnerview, materialview) — ไม่มี logic คำนวณใน DB\n\n"; my $blk=0; open my $h,'<:utf8',"$SP/db/s3.out"; while(<$h>){ if(/^### SELECT TRIGGER/){$blk=1; <$h>; next} next unless $blk; last if /^---ROWS/; my @c=split /\t/; print $o "- `$c[0]` $c[3] $c[1] ON `$c[2]`: `".esc($c[4])."`\n" } close $o }
print "covered-by-doc $covered, views ".scalar(@views).", backup ".scalar(@backup)."\n"; print "$_ ".scalar(@{$grp{$_}})."\n" for sort keys %grp;
