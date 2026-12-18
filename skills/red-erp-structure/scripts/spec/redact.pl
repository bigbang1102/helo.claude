# Redact credentials in-place under a directory. Never prints secret values; prints only counts.
use strict; use warnings; use File::Find;
my ($dir,$qjava)=@ARGV;
my $dbpass=''; if($qjava && open my $q,'<',$qjava){ local $/; my $s=<$q>; ($dbpass)=$s=~/"root",\s*"([^"]+)"/; $dbpass//=''; }
my $K=qr/(?:password|passwd|pwd|passkey|pass|secret|token|apikey|api_key|client_secret|credentials?|access_key|secret_key|private_key|privatekey)/i;
my %n; my $files=0;
find({ no_chdir=>1, wanted=>sub{ my $f=$File::Find::name; return unless -f $f; return if $f=~/\.(gif|jpe?g|png|psd|otf|ttf|ico|class|jar|zip)$/i;
  open my $h,'<:raw',$f or return; local $/; my $x=<$h>; close $h; my $o=$x; my $c=0;
  if($dbpass ne ''){ $c+= ($x=~s/\Q$dbpass\E/[REDACTED]/g) }
  $c+= ($x=~s/(-----BEGIN [A-Z ]*PRIVATE KEY-----).*?(-----END [A-Z ]*PRIVATE KEY-----)/$1\n[REDACTED]\n$2/gs);
  $c+= ($x=~s/AIza[0-9A-Za-z_\-]{30,}/[REDACTED]/g);
  $c+= ($x=~s/(?:AKIA[0-9A-Z]{16}|xox[bp]-[0-9A-Za-z-]{10,}|ghp_[0-9A-Za-z]{30,}|sk_live_[0-9A-Za-z]{20,})/[REDACTED]/g);
  $c+= ($x=~s/(Bearer\s+)[A-Za-z0-9._\-]{20,}/$1\[REDACTED]/g);
  $c+= ($x=~s/(<(?:password|passwd|pwd|secret|token|apikey)>)[^<]{1,}(<\/)/$1\[REDACTED]$2/gi);
  $c+= ($x=~s/([?&;](?:password|pwd|passwd)=)[^&;"'\s<]+/$1\[REDACTED]/gi);
  $c+= ($x=~s/([?&;](?:\w*(?:password|passwd|pwd|passkey|token|secret|apikey|api_key|access_key|client_secret)\w*)=)(?![<$"'+{\s])[^&;"'\s<>+){}]{3,}/$1\[REDACTED]/gi);
  $c+= ($x=~s/((?:notify-api\.line\.me|linenotify\.com)[^"'\s]*?token=)[^&"'\s]+/$1\[REDACTED]/gi);
  $c+= ($x=~s/(getConnection\s*\([^,()]+,[^,()]+,\s*)"[^"]+"/$1"[REDACTED]"/g);
  $c+= ($x=~s/(\w$K\w*\s*(?:=|:|,)\s*|\b$K\w*\s*(?:=|:|,)\s*)(["'])([^"'\r\n<>{}\$]{3,})\2/$1$2\[REDACTED]$2/g);
  $c+= ($x=~s/((["'])$K\2\s*,\s*)(["'])([^"'\r\n]{3,})\3/$1$3\[REDACTED]$3/g);
  $c+= ($x=~s{(://)[^/\s:@"']+:[^/\s@"']+@}{$1\[REDACTED]@}g);
  if($f=~/\.(properties|conf|cfg|ini)$/i){ $c+= ($x=~s/^(\s*[\w.\-]*$K[\w.\-]*\s*[=:]\s*)(\S.*)$/$1\[REDACTED]/gmi) }
  if($c){ open my $w,'>:raw',$f or die; print $w $x; close $w; $files++; (my $top=$f)=~s{^\Q$dir\E/?([^/]+).*}{$1}; $n{$top}+=$c }
}}, $dir);
print "files changed $files\n"; print "$_: $n{$_} replacements\n" for sort keys %n;
