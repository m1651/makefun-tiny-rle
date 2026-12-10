a=require('fs'),[i]=a.globSync('/input/*')
a.writeFileSync(`/output/${i.slice(7,-2)}out`,(a.readFileSync(i)+'').replace(/\d+\n|(.)\1*/g,(m,c)=>m.length+c||''))