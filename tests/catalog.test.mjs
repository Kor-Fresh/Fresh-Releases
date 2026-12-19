import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, readFileSync, rmSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const program = fileURLToPath(new URL('../scripts/catalog.mjs', import.meta.url))
function release(tag_name, names, flags = {}) {
  return {tag_name, assets:names.map(name=>({name, size:10, state:'uploaded', digest:'sha256:'+'1'.repeat(64)})), ...flags}
}
test('제품별로 정식 버전을 숫자로 정렬하고 영어와 한국어를 함께 갱신한다', t => {
  const dir=mkdtempSync(join(tmpdir(),'fresh-catalog-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  mkdirSync(join(dir,'docs'))
  const read = file => readFileSync(join(dir,file),'utf8')
  const write = (file, data) => writeFileSync(join(dir,file),data)
  for (const name of ['README.md','README.ko.md']) {
    write(name,'<!-- downloads:start -->\n<!-- downloads:end -->\n<!-- history:start -->\n<!-- history:end -->')
  }
  const data=[
    release('celiflow-v0.0.10',['CeliFlow-v0.0.10-win-x64.zip']),
    release('celiflow-v0.0.9',['CeliFlow-v0.0.9-win-x64.zip']),
    release('celiflow-v0.0.20',[],{draft:true}),
    release('celiflow-v0.0.30',[],{prerelease:true}),
    release('celiflow-v0.0.40-rc.1',[]),
    release('third-party-v99.0.0',[]),
    release('aion2configswitcher-v1.0.3',['Aion2ConfigSwitcher.exe']),
    release('keyro-v0.1.8',['Keyro-0.1.8-win-x64.exe','Keyro-0.1.8-mac-arm64.dmg']),
    release('fresh-kids-pay-v0.11.0',['Fresh-Kids-Pay-v0.11.apk']),
    release('celiq-v1.0.0',['CeliQ-v1.0.0-unsigned.ipa'])
  ]
  const run=()=>execFileSync(process.execPath,[program,'data.json'],{cwd:dir,stdio:'pipe'})
  write('data.json', JSON.stringify(data))
  run()
  const page=read('README.md')
  assert.match(page,/download\/celiflow-v0\.0\.10\//)
  assert.doesNotMatch(page,/download\/celiflow-v0\.0\.9\/|third-party|0\.0\.[234]0/)
  assert.match(read('README.ko.md'),/미서명 IPA/)
  assert.equal(read('docs/checksums.csv').trim().split('\n').length,8)
  run()
  assert.equal(read('README.md'),page)
  data[0].assets[0].name='Aion2ConfigSwitcher.exe'
  write('data.json',JSON.stringify(data))
  assert.throws(run)
  assert.equal(read('README.md'),page)
})
