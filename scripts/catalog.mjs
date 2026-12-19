import {readFileSync, writeFileSync} from 'node:fs'

const root = 'https://github.com/Kor-Fresh/Fresh-Releases/releases'
const products = [
  ['celiflow', 'CeliFlow', v => [['Windows x64 ZIP', 'CeliFlow-v' + v + '-win-x64.zip']]],
  ['aion2configswitcher', 'Aion2ConfigSwitcher', () => [['Windows x64 EXE', 'Aion2ConfigSwitcher.exe']]],
  ['keyro', 'Keyro', v => [['Windows x64 EXE', 'Keyro-' + v + '-win-x64.exe'], ['macOS ARM64 DMG', 'Keyro-' + v + '-mac-arm64.dmg']]],
  ['fresh-kids-pay', 'Fresh Kids Pay', () => [['Android ARM64 APK', /^(?:Fresh-Kids-Pay-v)[0-9.]+\.apk$/]]],
  ['celiq', 'CeliQ', () => [['iPhone · unsigned IPA', /^CeliQ-v[0-9.]+-unsigned\.ipa$/]]]
]
const releases = JSON.parse(readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, ''))
const rows = ['"tag","name","size","sha256"']
// 배포 버전은 게시 시각과 무관하게 제품별 숫자로 정렬한다.
const index = products.map(([id,title,files]) => {
  const versions = []
  for (const r of releases) {
    if (r.draft || r.prerelease || !r.tag_name.startsWith(id+'-v')) continue
    const v=r.tag_name.slice(id.length+2)
    if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(v)) continue
    const links=files(v).map(([name,match])=>{
      const a=r.assets.find(a=>typeof match==='string' ? a.name===match : match.test(a.name))
      if (!a) throw Error('필수 파일 누락 '+r.tag_name)
      return '['+name+']('+root+'/download/'+r.tag_name+'/'+a.name+')'
    })
    for (const a of r.assets) {
      if (a.state!=='uploaded' || !/^sha256:[a-f0-9]{64}$/.test(a.digest) || !/^[a-zA-Z0-9][a-zA-Z0-9._-]+$/.test(a.name) || !(a.size>0)) throw Error('배포 파일 확인 필요 '+a.name)
      rows.push([r.tag_name,a.name,a.size,a.digest.slice(7)].map(f=>'"'+f+'"').join(','))
    }
    versions.push({v,tag:r.tag_name,links})
  }
  versions.sort((a,b)=>b.v.localeCompare(a.v,'en',{numeric:true}))
  if (!versions.length) throw Error('릴리스 없음 '+id)
  return {id,title,versions}
})
const history = index.map(({title,versions})=>'- **'+title+'** · '+versions.map(x=>'['+x.v+']('+root+'/tag/'+x.tag+')').join(' · ')).join('\n')
for (const lang of ['', '.ko']) {
  const file='README'+lang+'.md'
  let page=readFileSync(file,'utf8')
  const table=[lang?'| 제품과 사용법 | 버전 | 다운로드 |':'| Product and guide | Version | Download |','| --- | --- | --- |']
  for(const {id,title,versions:[current]} of index){
    const links=current.links.join(' · ').replace('unsigned IPA',lang?'미서명 IPA':'unsigned IPA')
    table.push('| ['+title+'](docs/'+id+'/'+file+') | ['+current.v+']('+root+'/tag/'+current.tag+') | '+links+' |')
  }
  for(const [key,text] of [['downloads',table.join('\n')],['history',history]]){
    const start='<!-- '+key+':start -->', end='<!-- '+key+':end -->'
    if (!page.includes(start)||!page.includes(end)) throw Error(file)
    page=page.slice(0,page.indexOf(start)+start.length)+'\n\n'+text+'\n\n'+page.slice(page.indexOf(end))
  }
  writeFileSync(file,page)
}
writeFileSync('docs/checksums.csv',rows[0]+'\n'+rows.slice(1).sort().join('\n')+'\n')
