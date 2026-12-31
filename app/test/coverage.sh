# Codes on SDD pages 2, 4, 5, 6, 7 and 8 that no test names
D=/mnt/project-files/sdd/pages; cat $D/02*.md $D/04*.md $D/05*.md $D/06*.md $D/07*.md $D/08*.md | grep -oE '^\| (OPEN|SIGN|HOME|ACCT|SEND|REQ|BILL|CARD|SAFE|BUDG|NOTI|PROF|HELP|PRO|ASK|CURR|INTL|TRAV|POTS|SAVE|SHAR|YOUN|LINK|INVP|INVR|INVE|INVB|INVM|CRED|PART|OVER|LOAN|MORT|INSU|CLAI|REWA)-E?[0-9]+ ' | tr -d '| ' | sort -u > /tmp/want
grep -ohE "^T\('[^']+'" test/cases/*.mjs | grep -oE '[A-Z]+-E?[0-9]+' | sort -u > /tmp/have
echo "$(wc -l < /tmp/want) codes in the spec. Not tested by name: $(comm -23 /tmp/want /tmp/have | tr '\n' ' ')"
