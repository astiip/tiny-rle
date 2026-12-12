F=require('fs'),N=F.readdirSync('/input')[0]
F.writeFileSync('/output/'+N.slice(0,-2)+'out',(F.readFileSync('/input/'+N)+'').replace(/\d+\n|(.)\1*/g,(R,C)=>R.length+C||''))
