({readdirSync:a,readFileSync:b,writeFileSync:c}=require('fs'));n=a('/input')[0];
c(`/output/${n.slice(0,-2)}out`,(b('/input/'+n)+'').replace(/.*\n/,'').replace(/(.)\1*/g,s=>s.length+s[0]))