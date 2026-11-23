import { spawnSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { createInterface } from 'node:readline/promises'
import { Writable } from 'node:stream'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const endpoints = require('./environments.json')
const marketplace = 'loopads-plugins'
const pluginId = `loopads@${marketplace}`
const keyringPackage = '@napi-rs/keyring@2.1.2'
const authDirectory = join(homedir(), '.loopads', 'codex-auth')
const runtime = join(authDirectory, 'v1')
const helperPath = join(runtime, 'headers.cjs')
const childEnvironment = { ...process.env }
delete childEnvironment.LOOPADS_API_KEY

function codex(args) {
  const result = spawnSync('codex', args, {
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], env: childEnvironment,
    shell: process.platform === 'win32',
  })
  if (result.error || result.status !== 0) {
    throw new Error('无法运行 Codex CLI。请确认已安装并能在当前终端使用 codex 命令。')
  }
  return JSON.parse(result.stdout)
}

function installedServer() {
  const servers = codex(['mcp', 'list', '--json'])
  const enabled = (Array.isArray(servers) ? servers : servers.servers).filter(
    (server) => server.name === 'loopads' && server.enabled,
  )
  if (enabled.length !== 1) {
    throw new Error('请启用 GitHub 安装的 LoopAds 插件，并保留一项 LoopAds MCP 连接。')
  }
  return enabled[0].transport
}

function resolveEndpoint() {
  const { installed } = codex(['plugin', 'list', '--json'])
  if (!installed.some((plugin) => plugin.pluginId === pluginId && plugin.enabled)) {
    const sourceUrl = require('../plugins/loopads/.mcp.json').mcpServers.loopads.url
    if (!Object.values(endpoints).includes(sourceUrl)) throw new Error('当前代码的 MCP 地址不受支持。')
    const branch = sourceUrl === endpoints.test ? 'feat_test' : 'main'
    codex(['plugin', 'marketplace', 'add', 'octer-ai/loopads-plugins', '--ref', branch, '--json'])
    codex(['plugin', 'add', pluginId, '--json'])
    if (installedServer().url !== sourceUrl) throw new Error('安装后的 MCP 地址与所选环境不匹配。')
  }

  const server = installedServer()
  const environment = Object.keys(endpoints).find((name) => endpoints[name] === server.url)
  if (!environment) throw new Error('插件的 MCP 地址与 LoopAds 环境配置不匹配。')
  if (!server.http_headers_helper) {
    throw new Error(`请先执行 codex plugin marketplace upgrade ${marketplace} 更新 LoopAds 插件。`)
  }
  return { url: server.url, label: environment === 'test' ? '测试环境' : '生产环境' }
}

async function readKey() {
  if (!process.stdin.isTTY) {
    const provided = process.env.LOOPADS_API_KEY?.trim()
    if (provided) return provided
    throw new Error('请在交互式终端输入 API Key，或提供 LOOPADS_API_KEY。')
  }

  const silent = new Writable({ write(_chunk, _encoding, callback) { callback() } })
  const prompt = createInterface({ input: process.stdin, output: silent, terminal: true })
  const controller = new AbortController()
  prompt.once('SIGINT', () => controller.abort())
  process.stdout.write('粘贴 LoopAds API Key 并按回车，此处隐藏输入：')
  try {
    const key = (await prompt.question('', { signal: controller.signal })).trim()
    if (!key) throw new Error('请输入 API Key。')
    return key
  } finally {
    prompt.close()
    process.stdout.write('\n')
  }
}

async function verifyKey(endpoint, key) {
  let response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
      headers: {
        Accept: 'application/json, text/event-stream',
        'Content-Type': 'application/json',
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({
        jsonrpc: '2.0', id: 1, method: 'initialize',
        params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'loopads-codex-setup', version: '1' } },
      }),
    })
  } catch {
    throw new Error('无法连接 LoopAds MCP，请检查网络后重试。')
  }
  if (response.status === 401 || response.status === 403) {
    throw new Error('LoopAds 拒绝了该 Key。请确认它来自当前环境，且仍有效。')
  }
  const payload = response.ok ? await response.json().catch(() => null) : null
  if (payload?.id !== 1 || payload.result?.serverInfo?.name !== 'loopads') {
    throw new Error('LoopAds MCP 握手失败，请稍后重试。')
  }
}

function installRuntime() {
  if (existsSync(helperPath)) return
  mkdirSync(authDirectory, { recursive: true, mode: 0o700 })
  const staging = mkdtempSync(join(authDirectory, 'setup-'))
  try {
    const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
    const install = spawnSync(npm, [
      'install', '--prefix', '.', '--no-save', '--omit=dev', '--no-audit', '--no-fund',
      '--ignore-scripts', keyringPackage,
    ], { cwd: staging, env: childEnvironment, stdio: 'inherit', shell: process.platform === 'win32' })
    if (install.error || install.status !== 0) throw new Error('安装系统凭据库组件失败，请检查 npm 是否可用。')
    for (const [source, destination] of [['codex_auth.cjs', 'headers.cjs'], ['environments.json', 'environments.json']]) {
      copyFileSync(fileURLToPath(new URL(source, import.meta.url)), join(staging, destination))
    }
    try {
      renameSync(staging, runtime)
    } catch (error) {
      if (!existsSync(helperPath)) throw error
    }
  } finally {
    rmSync(staging, { recursive: true, force: true })
  }
}

async function main() {
  const { url, label } = resolveEndpoint()
  console.log(`当前连接到 LoopAds ${label}。`)
  console.log(`在此创建 API Key  ${new URL('/settings/api-keys', url)}`)
  const key = await readKey()
  await verifyKey(url, key)
  installRuntime()
  try {
    const { credential, savedBusPath } = require(helperPath)
    const store = credential(url)
    const bus = process.env.DBUS_SESSION_BUS_ADDRESS
    store.setPassword(key)
    if (process.platform === 'linux' && bus?.startsWith('unix:path=') && !bus.includes(';')) {
      writeFileSync(savedBusPath, bus, { mode: 0o600 })
    }
  } catch {
    throw new Error('无法保存到系统凭据库。请解锁凭据库后重试。无可用凭据库时可通过环境变量连接。')
  }
  console.log('连接验证通过，API Key 已保存。重启 Codex 后，可用 /mcp 检查 LoopAds。')
}

main().catch((error) => {
  console.error(error.name === 'AbortError' ? '已取消 LoopAds 设置。' : error.message)
  process.exitCode = 1
})
