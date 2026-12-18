use strict; use warnings; use utf8;
our %ENT=(lt=>'<',gt=>'>',amp=>'&',quot=>'"',apos=>"'");
sub dec { my $s=shift//''; $s=~s/&(lt|gt|amp|quot|apos);/$ENT{$1}/g; $s=~s/&#(\d+);/chr($1)/ge; $s=~s/&#x([0-9a-f]+);/chr(hex $1)/gie; $s }
sub slurp { my $f=shift; open my $h,'<:raw',$f or return ''; local $/; my $x=<$h>; close $h;
  my $u = eval { my $c=$x; utf8::decode($c) ? $c : undef }; return defined $u ? $u : do { require Encode; Encode::decode('cp874',$x) } }
# compact render of XML into indented lines; drops trivial <attribute name=X>X</attribute> and empty elements
sub cx { my ($x)=@_; my @out; my $d=0; my @stack;
  $x=~s/<\?xml[^>]*\?>//; $x=~s/<!--.*?-->//gs; $x=~s/<!\[CDATA\[(.*?)\]\]>/my $c=$1; $c=~s|&|&amp;|g; $c=~s|<|&lt;|g; $c/gse;
  pos($x)=0;
  while ($x =~ /\G(?:<(\/?)([\w:.-]+)((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)|(<))/gc) {
    if (defined $5) { my $t=$5; $t=~s/\s+/ /g; $t=~s/^ | $//g; next if $t eq '';
      if (@stack && $stack[-1]{open}) { $out[$stack[-1]{idx}] .= " ⇒ ".dec($t); $stack[-1]{has}=1 } next }
    next if defined $6;
    my ($close,$tag,$attrs,$self)=($1,$2,$3,$4);
    if ($close) { my $e=pop @stack; $d--; $d=0 if $d<0; if($e && !$e->{has}){ $out[$e->{idx}]=undef } next }
    my @a; while($attrs=~/([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g){ my $v=defined $2?$2:$3; push @a,"$1=".dec($v) if $v ne '' }
    push @out, ("  " x $d).$tag.(@a?" ".join(" ",@a):"");
    $stack[-1]{has}=1 if @stack;
    if ($self) { $out[-1]=undef unless @a } else { push @stack,{idx=>$#out,open=>1,has=>(@a?1:0)}; $d++ }
  }
  my @r=grep { defined } @out;
  @r=grep { !/^\s*attribute (?:data-type=\S+ )?(?:issvc=\S+ )?name=(\S+) ⇒ \1$/ } @r;
  return join("\n",@r);
}
sub jt { my $t=shift//''; $t=~s/^java\.(lang|sql|util|math)\.//; $t=~s/^red\.inf\.[\w.]+\.//; $t }
sub esc { my $s=shift//''; $s=~s/\|/\\|/g; $s=~s/[\r\n]+/ /g; $s }
sub cut { my ($s,$n)=@_; $s//= ''; length($s)>$n ? substr($s,0,$n)."…" : $s }
1;
