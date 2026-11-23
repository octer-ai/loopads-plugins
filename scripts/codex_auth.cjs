const { existsSync, readFileSync } = require('node:fs')
const { join } = require('node:path')
const endpoints = require('./environments.json')

const savedBusPath = join(__dirname, 'secret-service-address')

function credential(endpoint) {
  if (!Object.values(endpoints).includes(endpoint)) {
    throw new Error('Unexpected LoopAds MCP endpoint')
  }
  if (process.platform === 'linux' && !process.env.DBUS_SESSION_BUS_ADDRESS) {
    // Codex starts header helpers with an allowlisted environment. Recover the
    // local Secret Service socket used by setup while that session is active.
    const savedBus = existsSync(savedBusPath) ? readFileSync(savedBusPath, 'utf8') : ''
    const socket = /^unix:path=([^,;]+)/.exec(savedBus)?.[1]
    if (socket && existsSync(socket)) process.env.DBUS_SESSION_BUS_ADDRESS = savedBus
    else process.env.DBUS_SESSION_BUS_ADDRESS = `unix:path=/run/user/${process.getuid()}/bus`
  }
  const { Entry } = require('@napi-rs/keyring')
  return new Entry('LoopAds Codex', endpoint, { linux: { store: 'secret-service' } })
}

function savedKey(endpoint) {
  try {
    return credential(endpoint).getPassword()
  } catch {
    console.error('LoopAds 无法读取系统凭据库，请解锁后重新运行 setup。')
    return null
  }
}

module.exports = { credential, savedBusPath, savedKey }
