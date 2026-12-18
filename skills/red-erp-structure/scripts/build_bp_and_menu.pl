use strict; use warnings; use utf8; binmode STDOUT,':utf8';
my ($S,$K)=@ARGV;
sub rd { my $f=shift; open my $h,'<:utf8',$f or die "$f: $!"; my @l=<$h>; chomp @l; s/\r$// for @l; return @l }
sub wr { my ($f,$t)=@_; open my $h,'>:utf8',$f or die; print $h $t; close $h }
my (@bps,%fl,%ind); my $cur;
for (rd("$S/bp_flows.txt")){ if(/^== (\S+)(?: \[(.*)\])?/){ $cur=$1; push @bps,$cur; $ind{$cur}=$2//''; next } push @{$fl{$cur}},$_ if $cur }
sub grp { my $b=shift; return $1 if $b=~/^(GEN_[A-Za-z]+|API_[A-Za-z]+|QUICK_[A-Za-z]+|CLT|AA|CRM|CO|PM|POS|TRADE_MM)(?:_|$)/; return 'อื่นๆ' }
my %g; push @{$g{grp($_)}},$_ for @bps;
my $o="# Business Process (flow) ทั้งหมดบน 233\n\nที่มา: `redjaka.ear/conf/red/workflow/businessprocess/*.xml` บน 233 (".scalar(@bps)." ไฟล์, ดึง 2026-12-18) แปลงด้วย `scripts/bp_flows.pl`\n\n".
"รูปแบบแต่ละบรรทัด: `[flow-id] คำอธิบาย | act=<action-type> | src=<BusinessDocument>(<state>)[@<BP ต้นทาง>] | scr=<requestName>/<callPage> | ejb=<Facade.method ที่ถูกเรียก (สูงสุด 4)>`\n\n".
"- `src=X([INITIAL])` = flow เริ่มสร้างเอกสาร X ใหม่; `src=Y(active)\@BP_B` = สร้างต่อจากเอกสาร Y สถานะ active ของ process BP_B (= ลูกศรข้าม process)\n".
"- action-type: newFrom (สร้าง/สร้างจากเอกสารอื่น), update, confirm (ยืนยัน/เปลี่ยนสถานะ), approve, waitstate (จุดรอ), cancel, undo, print ฯลฯ\n".
"- `[ind]` = industry-sector ที่ระบุใน XML (ส่วนใหญ่ null/GEN)\n\n## สารบัญกลุ่ม\n\n".join("\n",map {"- $_ (".scalar(@{$g{$_}}).")"} sort keys %g)."\n\n";
for my $k (sort keys %g){ $o.="## $k\n\n"; for my $b (@{$g{$k}}){ $o.="### $b".($ind{$b} ne '' && $ind{$b} ne 'null'?" [$ind{$b}]":'')."\n```\n".join("\n",map { s/^\s+//r } @{$fl{$b}||[]})."\n```\n" } }
wr("$K/references/data/business-processes.md",$o);
my @e=rd("$S/bp_graph.txt");
$o="# กราฟเชื่อม process (process ไหนส่งเอกสารให้ process ไหน)\n\nที่มา: ดึงจาก `src=…\@BP` ใน business-processes.md — `A -> B (DOC)` แปลว่า flow ใน B สร้างเอกสารต่อจากเอกสาร DOC ที่อยู่ใน process A\n\n```\n".join("\n",@e)."\n```\n";
wr("$K/references/data/process-graph.md",$o);
for my $p (['285','menu-master-transaction.md','เมนู Master/Transaction (role 285 Super_SUPER_MENU)','role 285 คือเมนูรวม Master+Transaction ที่ครบที่สุดใน red2; ลูกค้าแต่ละรายมี role ของตัวเองที่เลือกบางส่วนไปใช้ (ดู screens-and-menu-pages.md สำหรับหน้าจอทุกตัวจากทุก role)'],['5','menu-reports-standard.md','เมนูรายงานมาตรฐาน (role 5 Super_all_report_for_admin)','role 5 = ชุดรายงานมาตรฐาน namespace `standard` + กลุ่มรายงานเฉพาะลูกค้า; ดูรายงานครบทุกตัวที่ reports-catalog.md']){
  my ($r,$f,$t,$n)=@$p; my @l=rd("$S/tree_$r.md"); @l=grep { !/^\s*-\s*$/ } @l;
  wr("$K/references/data/$f","# $t\n\nที่มา: ตาราง `usermenu` (red2) แปลงเป็นต้นไม้ตาม `groupid` ด้วย `scripts/menu_tree.pl`. $n\n\nรูปแบบ: **กลุ่ม** wt=<worktype> และรายการลูกพร้อม path (ตัดยาว 110 ตัวอักษร)\n\n".join("\n",@l)."\n") }
