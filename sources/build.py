# Reconstruit ../index.html à partir des sources : python3 build.py
import os
d=os.path.dirname(os.path.abspath(__file__))
r=lambda f:open(os.path.join(d,f),encoding='utf-8').read()
js='\n'.join(r(f) for f in ['helpers.js','m1.js','m2.js','m3.js','m4.js','m5.js','m6.js','m7.js','m8.js','cert.js','practice.js','app.js'])
out=r('head.html')+'<style>\n'+r('views.css')+'</style>\n<script>\n'+js+'\n</script>\n</body>\n</html>\n'
open(os.path.join(d,'..','index.html'),'w',encoding='utf-8').write(out)
print('index.html reconstruit')
