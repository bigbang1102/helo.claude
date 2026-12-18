# gen_pages.pl <SP> <war-stage-dir> <skill-dir>
# แคตตาล็อกหน้า JSP ที่เขียนเอง (API, POS front, customize interface, admin, wf, util ...)
# ต่อไฟล์: พารามิเตอร์ที่รับ, ตารางที่อ่าน/เขียน, Facade/ฟังก์ชันที่เรียก, BP ที่อ้าง, include, หน้าที่เรียกต่อ, URL ภายนอก
use strict; use warnings; use utf8; binmode STDOUT,':utf8';
use File::Find;
my ($SP,$W,$K)=@ARGV; require "$SP/lib.pl";
my $OUT="$K/references/spec/pages"; mkdir $OUT;
# known tables (lowercase)
my %tbl; open my $t,'<:utf8',"$SP/db/tables.tsv" or die; <$t>; while(<$t>){ my ($n)=split /\t/; $tbl{lc $n}=1 if $n } close $t;
# known BP names
my %bp; for my $f (glob "$K/references/spec/processes/*/*.md"){ (my $n=$f)=~s{.*/}{}; $n=~s/\.md$//; $bp{$n}=1 }
my @roots=qw(acewebservice aceservice plus login myreport reportattendance mainreport
  WEB-INF/jsp/wfgui3 WEB-INF/jsp/wf WEB-INF/jsp/wfgui WEB-INF/jsp/wfgui2 WEB-INF/jsp/util WEB-INF/jsp/posfront WEB-INF/jsp/posfront2
  WEB-INF/jsp/posfrontbarcode WEB-INF/jsp/posfronthandheld WEB-INF/jsp/foodcourtfront WEB-INF/jsp/planworkschedule WEB-INF/jsp/eba
  WEB-INF/jsp/auth WEB-INF/jsp/generic WEB-INF/jsp/scheme WEB-INF/jsp/tabview);
my %group; my $nfiles=0;
for my $r (@roots){ next unless -d "$W/$r";
  find({no_chdir=>1, wanted=>sub{ my $f=$File::Find::name; return unless -f $f && $f=~/\.jsp$/i; return if $f=~m{\.bak|backup|/old/|_old\b}i;
    (my $rel=$f)=~s{^\Q$W\E/}{};
    my @p=split m{/},$rel; pop @p;
    my $g=join('/',@p); $g=~s{^WEB-INF/jsp/}{};
    if($g eq 'wfgui3/customizeinterface'){ my ($c)=$p[-1] eq 'customizeinterface' ? ($rel=~m{/([^/])[^/]*$}) : ('_'); $g.="/".uc($c) }
    push @{$group{$g}},$rel; $nfiles++ }}, "$W/$r") }
sub uniq { my %s; grep { !$s{$_}++ } @_ }
sub lst { my ($n,@a)=@_; @a=uniq(@a); return '' unless @a; my $more=@a>$n ? " … (+".(@a-$n).")" : ''; join(', ',map{"`$_`"} @a[0..($#a<$n-1?$#a:$n-1)]).$more }
my $total=0; my @index;
for my $g (sort keys %group){
  (my $fn=$g)=~s{/}{__}g; $fn=~s/[^\w.-]/_/g;
  open my $o,'>:utf8',"$OUT/$fn.md" or die "$fn: $!";
  print $o "# หน้า JSP: `$g`\n\n".scalar(@{$group{$g}})." ไฟล์ · ต้นฉบับเต็มใน `../../raw/red-war-sources.tar.gz`\n\n";
  for my $rel (sort @{$group{$g}}){
    my $x=slurp("$W/$rel"); my $lines=($x=~tr/\n//)+1;
    my @par = $x=~/getParameter(?:Values)?\(\s*"([^"]+)"/g;
    my @cap = $x=~/getCaptionValue\(\s*"([^"]{2,60})"/g;
    my ($title)= $x=~/<title>\s*([^<]{2,80}?)\s*<\/title>/i;
    my (%rd,%wr);
    while($x=~/\b(?:from|join)\s+`?([a-z_][a-z0-9_]*)`?/gi){ my $n=lc $1; $rd{$n}=1 if $tbl{$n} }
    while($x=~/\binsert\s+(?:ignore\s+)?into\s+`?([a-z_][a-z0-9_]*)/gi){ my $n=lc $1; $wr{"insert $n"}=1 if $tbl{$n} }
    while($x=~/\bupdate\s+`?([a-z_][a-z0-9_]*)`?\s+(?:\w+\s+)?set\b/gi){ my $n=lc $1; $wr{"update $n"}=1 if $tbl{$n} }
    while($x=~/\bdelete\s+(?:\w+\s+)?from\s+`?([a-z_][a-z0-9_]*)/gi){ my $n=lc $1; $wr{"delete $n"}=1 if $tbl{$n} }
    while($x=~/\breplace\s+into\s+`?([a-z_][a-z0-9_]*)/gi){ my $n=lc $1; $wr{"replace $n"}=1 if $tbl{$n} }
    my @fac = $x=~/\b([A-Z][A-Za-z0-9]*Facade)\b/g; @fac=grep{ $_!~/^(RED|WF)?(Business)?(Document)?Facade$/ } @fac;
    my @fn  = $x=~/\b([A-Z][A-Za-z0-9]*(?:Function|Calculate|Util|Process|Service|Connector))\.([A-Za-z_]\w*)\s*\(/g;
    my @fnc; while(@fn){ my ($c,$m)=splice(@fn,0,2); push @fnc,"$c.$m" }
    my @bps = grep { $bp{$_} } ($x=~/["'=]((?:GEN|AA|FT|F|CRM|CLT|SUN|GOLD|POS|HR|PM|PJ|CO|AC|FI|MM|SD|PC|AS)_[A-Za-z0-9_]+)/g);
    my @inc = ($x=~/<%@\s*include\s+file\s*=\s*"([^"]+)"/g, $x=~/<jsp:include\s+page\s*=\s*"([^"]+)"/g);
    my @call = map { s/\?.*//r } ($x=~/["'(]\s*((?:\/|\.\.\/|<%=\s*context\w*\s*%>\/)?[\w\/.\-]+\.jsp(?:\?[^"'\s)]*)?)/g);
    @call = grep { $_ ne '' } map { s/<%=\s*context\w*\s*%>//r } @call;
    { (my $me=$rel)=~s{.*/}{}; @call = grep { !m{^//} && $_ ne $me && !m{/\Q$me\E$} } @call; }
    my @ext = $x=~/(https?:\/\/[^"'\s<>;)\\]+)/g; @ext=grep{ $_!~/w3\.org|apache\.org|sun\.com|jquery|googleapis\.com\/ajax|cdn/i } @ext;
    my $json = $x=~/application\/json|JSONObject|JSONArray|new\s+Gson|ObjectMapper/ ? ' · ตอบ JSON' : '';
    my $tx = $x=~/setAutoCommit\(\s*false\s*\)/ ? ' · ใช้ transaction (autocommit=false)' : '';
    print $o "## `$rel`\n\n";
    my $lab = $title // ($cap[0] // '');
    print $o "- ".($lab ne '' ? "ชื่อ/หัวข้อ: ".esc(cut($lab,80))." · " : '')."$lines บรรทัด$json$tx\n";
    print $o "- พารามิเตอร์: ".lst(40,@par)."\n" if @par;
    print $o "- อ่านตาราง: ".lst(30,sort keys %rd)."\n" if %rd;
    print $o "- เขียนตาราง: ".lst(30,sort keys %wr)."\n" if %wr;
    print $o "- Facade: ".lst(20,@fac)."\n" if @fac;
    print $o "- ฟังก์ชันที่เรียก: ".lst(25,@fnc)."\n" if @fnc;
    print $o "- BP ที่อ้าง: ".lst(20,@bps)."\n" if @bps;
    print $o "- include: ".lst(15,@inc)."\n" if @inc;
    print $o "- เรียกหน้าอื่น: ".lst(20,@call)."\n" if @call;
    print $o "- URL ภายนอก: ".lst(10,@ext)."\n" if @ext;
    print $o "\n"; $total++ }
  close $o; push @index,[$g,scalar(@{$group{$g}}),"$fn.md"] }
open my $ix,'>:utf8',"$OUT/INDEX.md" or die;
print $ix "# pages/ — หน้า JSP ที่เขียนเอง (ไม่ใช่หน้าที่ generate จาก documenttype)\n\n";
print $ix "สกัดอัตโนมัติจาก red.war บน 233 (2026-12-18) ด้วย `scripts/spec/gen_pages.pl` — บอกว่าแต่ละหน้ารับพารามิเตอร์อะไร อ่าน/เขียนตารางไหน เรียก Facade/ฟังก์ชัน/BP อะไร และเรียกหน้าไหนต่อ\n";
print $ix "ตรรกะเต็มต้องเปิดซอร์สใน `../../raw/red-war-sources.tar.gz` · ตารางที่นับเฉพาะชื่อที่มีจริงใน DB · ข้ามโฟลเดอร์ backup (`.bak*`)\n\n";
print $ix "| กลุ่ม | ไฟล์ | การ์ด |\n|---|---|---|\n"; print $ix "| `$_->[0]` | $_->[1] | `$_->[2]` |\n" for @index; close $ix;
print "groups ".scalar(@index)." files $total\n";
