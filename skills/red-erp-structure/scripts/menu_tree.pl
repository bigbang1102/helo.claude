use strict; use warnings; binmode STDOUT, ':utf8'; open my $f, '<:utf8', $ARGV[0] or die; my $want=$ARGV[1];
my (%node,%kids,@roots);
while(<$f>){ chomp; next if /^(###|---|roleid)/; my @c=split /\t/,$_,-1; next unless @c>=12; next unless $c[0] eq $want;
  my ($r,$id,$g,$o,$mt,$wt,$dn,$bp,$bd,$ir,$init,$p)=@c; $node{$id}={o=>$o,mt=>$mt,wt=>$wt,dn=>$dn,bp=>$bp,bd=>$bd,ir=>$ir,init=>$init,p=>$p};
  if($g eq '' || $g eq '0'){ push @roots,$id } else { push @{$kids{$g}},$id } }
for my $g (keys %kids){ push @roots,$g unless exists $node{$g} } # orphan parents
my %seen;
sub pr { my($id,$d)=@_; return if $seen{$id}++; my $n=$node{$id}; my $ind='  ' x $d;
  if(!$n){ print "${ind}- [missing parent $id]\n" } else {
    my $extra=''; for my $k (qw(wt bp bd ir init)){ $extra.=" $k=$n->{$k}" if $n->{$k} ne '' && $n->{$k} ne '-' } my $p=$n->{p}; $p=~s/_context_//; $p=substr($p,0,110);
    print "${ind}- ".($n->{mt} eq 'group'?'**':'').$n->{dn}.($n->{mt} eq 'group'?'**':'')."$extra".($p ne ''?"  `$p`":'')."\n"; }
  for my $k (sort { ($node{$a}{o}//0) <=> ($node{$b}{o}//0) or $a <=> $b } @{$kids{$id}||[]}){ pr($k,$d+1) } }
for my $r (sort { ($node{$a}{o}//0) <=> ($node{$b}{o}//0) or $a <=> $b } @roots){ pr($r,0) }
my $tot=scalar keys %node; my $printed=grep { $node{$_} } keys %seen; print STDERR "role $want: nodes=$tot printed=$printed\n";
