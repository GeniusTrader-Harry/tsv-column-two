import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

function parts(field: string): string[] {
  const tokens = field.match(/\d+|./g) ?? []
  // Keep a single zero for an all-zero run.
  return tokens.map(token => token.replace(/^0+/, '') || '0')
}

function compare(left: string[], right: string[]): number {
  for (let i = 0; i < left.length && i < right.length; i++) {
    const a = left[i]
    const b = right[i]
    if (a === b) continue

    // Significant digit count decides before digit order.
    if (a.length !== b.length && /\d/.test(a) && /\d/.test(b)) {
      return a.length - b.length
    }
    return a < b ? -1 : 1
  }
  return left.length - right.length
}

const input = process.env.MAKEFUN_INPUT_DIR || '/input'
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output'
const file = readdirSync(input).find(name => name.endsWith('.in'))!
const text = readFileSync(join(input, file), 'utf8')
const lines = text.split('\n')
if (lines.at(-1) === '') lines.pop()

const rows = lines.map(line => ({ line, key: parts(line.split('\t')[1]) }))
rows.sort((a, b) => compare(a.key, b.key))

const result = rows.map(row => row.line).join('\n')
const ending = text.endsWith('\n') ? '\n' : ''
writeFileSync(join(output, file.slice(0, -3) + '.out'), result + ending)
