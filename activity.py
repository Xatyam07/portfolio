"""Refresh the profile from GitHub GraphQL using the workflow token."""
import json, os, urllib.request
from pathlib import Path

def render(user):
    calendar = user['contributionsCollection']['contributionCalendar']
    days = [day for week in calendar['weeks'] for day in week['contributionDays']]
    active = sum(day['contributionCount'] > 0 for day in days)
    stats = [('Contributions', calendar['totalContributions']), ('Active days',active),
             ('Public repos',user['repositories']['totalCount']), ('Followers',user['followers']['totalCount'])]
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 370" width="1100" height="370" font-family="DejaVu Sans,sans-serif" fill="#eefdf8"><rect width="1100" height="370" rx="22" fill="#091a20"/>']
    for i,(label,value) in enumerate(stats):
        x=44+260*i
        svg.append(f'<text x="{x}" y="51" font-size="21">{label}</text><text x="{x}" y="107" font-weight="bold" font-size="44" fill="#60f7be">{int(value):,}</text>')
    colors=['#193336','#215e54','#289476','#38c494','#75ffd0']
    for col,week in enumerate(calendar['weeks']):
        for day in week['contributionDays']:
            count=day['contributionCount']
            color=colors[sum(count>=level for level in [1,3,6,10])]
            svg.append(f'<rect x="{44+19*col}" y="{141+23*day["weekday"]}" width="16" height="19" rx="3" fill="{color}"/>')
    svg.append(f'<text x="44" y="340" font-size="18" fill="#b5cec9">{days[0]["date"]}  —  {days[-1]["date"]}</text><text x="1055" y="340" text-anchor="end" font-size="18" fill="#b5cec9">Contributions per day   /   0   ·   1+   ·   3+   ·   6+   ·   10+</text></svg>')
    return ''.join(svg)

def dashboard(user):
    weeks=user['contributionsCollection']['contributionCalendar']['weeks']
    days=[d['contributionCount'] for w in weeks for d in w['contributionDays']]
    run=best=0
    for n in days:
        run=run+1 if n else 0
        best=max(best,run)
    s='<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="490" viewBox="0 0 1100 490" font-family="DejaVu Sans,sans-serif" fill="white"><rect width="1100" height="490" rx="25" fill="#121932"/>'
    s+='<text x="35" y="54" font-size="29" font-weight="bold">GitHub stats   /   past year</text>'
    for i,(label,n) in enumerate([('Contributions',sum(days)),('Streak through today',run),('Longest streak',best)]):
        x=35+i*349
        s+=f'<rect x="{x}" y="80" width="328" height="140" rx="14" fill="#21294b"/><text x="{x+20}" y="120" font-size="21">{label}</text><text x="{x+20}" y="187" font-size="42" fill="#72edda">{n}{(" day" if n==1 else " days") if i else ""}</text>'
    totals=[sum(d['contributionCount'] for d in w['contributionDays']) for w in weeks[-24:]]
    s+='<text x="35" y="277" font-size="22">Contributions by week   /   latest 24 weeks</text>'
    for i,n in enumerate(totals):
        h=135*n/max(1,max(totals))
        s+=f'<rect x="{36+43*i}" y="{453-h}" width="31" height="{h}" rx="5" fill="#918cff"/><text x="{38+43*i}" y="{445-h}" font-size="14">{n}</text>'
    return s+'</svg>'

def ribbon(user):
    weeks=user['contributionsCollection']['contributionCalendar']['weeks']
    s='<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="162" viewBox="0 0 1100 162">'
    for i,w in enumerate(weeks):
        for d in w['contributionDays']:
            color=['#263451','#466997','#8c7bfa','#54dfca'][sum(d['contributionCount']>=j for j in [1,3,7])]
            s+=f'<rect x="{20+i*20}" y="{8+20*d["weekday"]}" width="16" height="16" rx="4" fill="{color}"/>'
    return s+'<rect x="0" y="150" width="90" height="4" fill="#51dcbe"><animate attributeName="x" values="0;1010;0" dur="14s" repeatCount="indefinite"/></rect></svg>'

if __name__=='__main__':
    query='''{ user(login:"Xatyam07") { followers { totalCount }
      repositories(privacy:PUBLIC,ownerAffiliations:[OWNER]) { totalCount }
      contributionsCollection { contributionCalendar { totalContributions
        weeks { contributionDays { weekday date contributionCount } } } } } }'''
    request=urllib.request.Request('https://api.github.com/graphql',json.dumps({'query':query}).encode(),
        headers={'Authorization':'Bearer '+os.environ['GH_TOKEN'],'Content-Type':'application/json'})
    with urllib.request.urlopen(request, timeout=25) as response:
        result=json.load(response)
    if result.get('errors'):
        raise RuntimeError(result['errors'])
    Path('assets/activity.svg').write_text(render(result['data']['user']),encoding='utf-8')
    for name,func in [('stats',dashboard),('ribbon',ribbon)]:
        Path('assets/'+name+'.svg').write_text(func(result['data']['user']),encoding='utf-8')

    Path('assets/badge-github.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" width="183" height="32"><rect width="183" height="32" rx="5" fill="#253244"/><path fill="#3068b1" d="M78 0h100q5 0 5 5v22q0 5 -5 5H78Z"/><g fill="white" font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle"><text x="39.0" y="21">GITHUB</text><text x="130.5" y="21">FOLLOWERS</text></g></svg>'.replace('GITHUB','FOLLOWERS').replace('font-size="13"','font-size="11"').replace('FOLLOWERS',str(int(result['data']['user']['followers']['totalCount']))),encoding='utf-8')
