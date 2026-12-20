import json,re,sys
Q=json.load(open('/home/user/citizenship-app/q.json'))
LOCAL={23:['Maria Cantwell','Patty Murray'],29:['Suzan DelBene'],38:['Donald Trump'],39:['J D Vance'],57:['John Roberts'],61:['Bob Ferguson'],62:['Olympia'],
 30:['Mike Johnson. A new Speaker is chosen on January 3rd, 2027, so check for the new name after that date']}
def clean(s):
    s=re.sub(r'\[.*?\]','',s); s=re.sub(r'\(\d+\)','',s); s=s.replace('(','').replace(')','')
    s=s.replace('“','').replace('”','').replace('’',"'")
    return re.sub(r'\s+',' ',s).strip().rstrip('.')
def ans(q):
    a=LOCAL.get(q['n']) or [clean(x) for x in q['a']]
    if q['n']==23: return 'Answer: Maria Cantwell, or Patty Murray.'
    if q['n']==29: return 'Answer: Suzan DelBene.'
    if len(a)==1: return 'Answer: '+a[0]+'.'
    k=5 if q['n']==81 else 4
    if len(a)<=k: return 'Answers: '+', or, '.join(a[:-1])+', or, '+a[-1]+'.'
    return 'Some answers are: '+'. '.join(a[:k])+'. And there are others.'
out=[{'n':q['n'],'sec':q['sec'],'q':'Question '+str(q['n'])+'. '+q['q'].replace('’',"'").replace('“','').replace('”',''),'a':ans(q)} for q in Q]
json.dump(out,open(sys.argv[1],'w'),indent=0)
for o in out[:3]+[out[22],out[29],out[47],out[80],out[116]]: print(o)
