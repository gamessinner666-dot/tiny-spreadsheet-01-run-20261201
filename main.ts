f=require('fs')
z=require('zlib')
b=f.readFileSync('/bot/a')
eval(z.brotliDecompressSync(b)+'')