import fs from 'node:fs'

const input = process.env.MAKEFUN_INPUT_DIR || '/input'
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output'
const file = fs.readdirSync(input).find(name => name.endsWith('.in'))!
const text = fs.readFileSync(input + '/' + file, 'utf8')

const rows = text.split('\n').filter(Boolean).map(line => ({
  line,
  key: line.split('\t')[1].replace(/\d+/g, digits => digits.padStart(100, '0'))
}))
rows.sort((a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : 0)

const result = rows.map(row => row.line).join('\n')
const ending = text.endsWith('\n') ? '\n' : ''
fs.writeFileSync(output + '/' + file.slice(0, -3) + '.out', result + ending)
