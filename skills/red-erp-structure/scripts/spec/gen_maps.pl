#!/usr/bin/perl
# Re-render every predefinemapping card: schema part (attribute-member) + the actual fill formulas (init-attribute: header, child tables, sub-attribute groups, lookups, conditions) + reference-data
use strict; use warnings; use utf8; binmode STDOUT,':utf8';
my ($OLD,$SP,$K)=@ARGV; require "$SP/lib.pl";
my $W="$OLD/erp233/workflow"; my $MD="$K/references/spec/mappings"; mkdir $MD;
sub attrs { my $a=shift//''; my %h; while($a=~/([\w-]+)="([^"]*)"/g){ $h{$1}=dec($2) } %h }
sub q1 { my $s=shift//''; $s=~s/\s+/ /g; $s=~s/^ | $//g; $s eq '' ? '' : '`'.esc($s).'`' }
sub schema { my ($x)=@_; my @L;
  return @L unless $x=~/<attribute-member([^>]*)>(.*?)<\/attribute-member>/s; my $body=$2; my @blocks;
  my @k; while($body=~/<attributes(\s[^>]*)>(.*?)<\/attributes>/gs){ push @k,[$1,$2] } (my $hb=$body)=~s/<attributes\s.*?<\/attributes>//gs;
  push @blocks,['หัวเอกสาร','',$hb]; for my $c (@k){ my %a=attrs($c->[0]); push @blocks,[$a{name}//'?',$c->[0],$c->[1]] }
  for my $b (@blocks){ my ($bn,$ba,$bd)=@$b; my %ba=attrs($ba); my @rows;
    while($bd=~/<attribute\s([^>]*)>([^<]*)<\/attribute>/g){ my %h=attrs($1); my $v=dec($2); my $n=$h{name}//next; $v=~s/^\s+|\s+$//g;
      my @ex=map {"$_=$h{$_}"} grep { !/^(name|data-type|issvc|default|isrequire)$/ && $h{$_} ne '' } sort keys %h;
      next if $v eq $n && ($h{default}//'') eq '' && ($h{isrequire}//'') ne 'true' && !@ex;
      push @rows,"| $n | ".esc($v eq $n ? '(ชื่อเดียวกัน)' : $v)." | ".esc($h{default}//'')." | ".(($h{isrequire}//'') eq 'true'?'Y':'')." | ".esc(join(' ',@ex))." |" }
    my $bah=join(' ',map {"$_=$ba{$_}"} grep { !/^(class-name|data-type|name|tableName)$/ && $ba{$_} ne '' } sort keys %ba);
    next unless @rows || $bah; push @L,"","**$bn**".($bah?" — $bah":""),"";
    push @L,"| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |","|---|---|---|---|---|",@rows if @rows }
  return @L }
sub init { my ($x)=@_; my @L; my $n=0;
  while($x=~/<init-attribute(\s[^>]*)?>(.*?)<\/init-attribute>/gs){ my %ia=attrs($1); my $body=$2; $n++;
    push @L,"","## สูตรเติมค่า #$n — ต้นทาง `".($ia{'businessdocument-from'}//'')."`","";
    my @tbl; my $flush=sub { if(@tbl){ push @L,"| ฟิลด์ | สูตร (process-expression) | default | data-from |","|---|---|---|---|",@tbl,""; @tbl=() } };
    my $depth=0;
    while($body=~/<(\/?)([\w-]+)((?:\s+[\w-]+="[^"]*")*)\s*(\/?)>/g){ my ($close,$tag,$at,$self)=($1,$2,$3,$4); my %a=attrs($at);
      if($tag eq 'attribute' && !$close){ next unless defined $a{'data-to'}; my $pe=$a{'process-expression'}//'';
        next if $pe eq '' && ($a{'default-value'}//'') eq '' && (($a{'data-from'}//'') eq '' || $a{'data-from'} eq $a{'data-to'});
        push @tbl,"| ".esc($a{'data-to'})." | ".q1($pe)." | ".q1($a{'default-value'})." | ".q1(($a{'data-from'}//'') eq $a{'data-to'} ? '' : $a{'data-from'})." |"; next }
      if($tag eq 'attributes'){ $flush->(); if($close){ $depth-- if $depth>0; next }
        my $ind='  ' x $depth; my $to=$a{'data-to'}//$a{name}//'?';
        my @p; push @p,"จาก ".q1($a{'data-from'}) if ($a{'data-from'}//'') ne ''; push @p,"แถวต้นทาง = ".q1($a{'data-from-expression'}) if ($a{'data-from-expression'}//'') ne '';
        push @L,"$ind- **ตารางลูก `".esc($to)."`**".(@p?" ← ".join(' ; ',@p):'')." ".($self?'(คัดลอกทั้งตาราง)':''); $depth++ unless $self; next }
      if($tag eq 'sub-attribute'){ $flush->(); next if $close; my $ind='  ' x $depth;
        my @p; for my $k ('order-no','condition','condition-type','lookup','cache-lookup'){ push @p,"$k ".q1($a{$k}) if ($a{$k}//'') ne '' }
        push @L,"$ind- กลุ่ม `".esc($a{name}//'')."`".(@p?" — ".join(' ; ',@p):''),""; next }
      if($tag eq 'condition' && !$close){ $flush->(); if($body=~/\G([^<]*)/){ my $c=dec($1); $c=~s/\s+/ /g; push @L,"- เงื่อนไข: ".q1($c) if $c=~/\S/ } next }
    }
    $flush->() }
  if($x=~/<reference-data>(.*?)<\/reference-data>/s){ my $rd=$1; my @f;
    while($rd=~/<facade\s+name="([^"]*)"\s*>(.*?)<\/facade>/gs){ my ($fn,$fb)=($1,$2); my @a=map { dec($_) } $fb=~/<attribute\s+name="([^"]*)"/g; push @f,"- `$fn`: ".join(', ',map { q1($_) } @a) }
    push @L,"","## reference-data (ข้อมูลอ้างอิงที่โหลดล่วงหน้า)","",@f if @f }
  return @L }
my $nm=0; my $nf=0;
for my $f (sort glob "$W/predefinemapping/*.xml"){ (my $real=$f)=~s{.*/}{}; $real=~s/\.xml$//; my $x=slurp($f);
  my ($ft)=$x=~/from-type="([^"]*)"/; my ($tt)=$x=~/<business-documents[^>]*\stype="([^"]*)"/;
  my @H=("# mapping $real","","ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/$real.xml`","","- จาก `".($ft||'-')."` → `".($tt||'-')."`");
  my ($dfe)=$x=~/<data-from-expression>(.*?)<\/data-from-expression>/s; $dfe=dec($dfe//''); $dfe=~s/^\s+|\s+$//g; push @H,"- data-from-expression: ".q1($dfe) if $dfe ne '';
  my ($desc)=$x=~/<description>(.*?)<\/description>/s; $desc=dec($desc//''); $desc=~s/^\s+|\s+$//g; push @H,"- description: ".esc($desc) if $desc ne '';
  push @H,"","ตัวแปร: `\$M` = หัวเอกสารต้นทาง, `\$ITEM` = แถวต้นทาง, `\$DESTITEM` = แถวปลายทาง, `\$P` = พารามิเตอร์ workflow, `\$F.{\"Facade\",\"key\"}` = โหลดเอกสาร/master, `\$VG` = system parameter — ดู `../calculations/04-expression-language.md`";
  my @I=init($x); $nf++ if @I;
  my @S=schema($x);
  open my $o,'>:utf8',"$MD/$real.md" or die; print $o join("\n",@H,@I,(@S?("","## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)",@S):())),"\n"; close $o; $nm++ }
print "mappings $nm with-formulas $nf\n";
