use strict; use warnings; binmode STDOUT,':utf8';
my $dir=shift; opendir my $dh,$dir or die; my @f=sort grep {/\.xml$/i} readdir $dh;
for my $f (@f){ open my $h,'<:raw',"$dir/$f" or next; local $/; my $x=<$h>; close $h;
  utf8::decode($x) or do { $x = $x }; $x=~s/<!--.*?-->//gs;
  my ($bp)= $x=~/<business-process\s+name="([^"]*)"/; $bp=$f if !defined $bp || $bp eq "" || $bp eq "null"; $bp=~s/\.xml$//i;
  my ($ind)= $x=~/<industry-sector>\s*([^<]*?)\s*</; $ind//='';
  print "== $bp".($ind ne ''?" [$ind]":'')."\n";
  while($x=~/<flow\s+flow-id="([^"]*)"(.*?)<\/flow>/gs){ my($id,$b)=($1,$2);
    my ($d)=$b=~/<description>\s*(.*?)\s*<\/description>/s; $d//=''; $d=~s/\s+/ /g;
    my ($a)=$b=~/<action-type[^>]*>\s*(.*?)\s*<\/action-type>/s; $a//='';
    my @src; if($b=~/<sources>(.*?)<\/sources>/s){ my $s=$1; while($s=~/<business-document\s+([^>]*?)\/?>/g){ my $at=$1; my %h; while($at=~/([\w-]+)="([^"]*)"/g){$h{$1}=$2} push @src, ($h{name}//'?').'('.($h{state}//'').')'.(($h{'business-process'}//'') ne ''?'@'.$h{'business-process'}:'') } }
    my ($scr)=$b=~/<screen\s+requestName="([^"]*)"/; $scr//='';
    my ($cp)=$b=~/<screen\s+[^>]*callPage="([^"]*)"/; $cp//='';
    my @tgt; while($b=~/<target[^>]*?business-document="([^"]*)"[^>]*?state="([^"]*)"/g){ push @tgt,"$1→$2" }
    my @facade; while($b=~/facade="([^"]*)"\s+action="([^"]*)"/g){ push @facade,"$1.$2" } my %u; @facade=grep{!$u{$_}++}@facade;
    print "  [$id] $d | act=$a | src=".join(',',@src)." | scr=$scr/$cp".(@facade?" | ejb=".join(',',@facade[0..($#facade<3?$#facade:3)]):'')."\n";
  }
}
