import { expect, test } from 'claude-code/testing'

const FOOTER = { plugin: 'ouvrir-vscode', surface: 'desktop', component: 'SessionMode', props: { modes: [] } } as const

for (const [label, entries, shown] of [
  ['dossier vide : pas de bouton', [], false],
  ['dossier avec fichier : bouton, puis lance code', [{ name: 'a', kind: 'file', size: 1, mtimeMs: 0, isLink: false }], true],
] as const) {
  test(label, async ($, on) => {
    const runs: (readonly string[])[] = []
    on('session.start', (_, e) => ({ cwd: e.cwd }))
    on('session.root', () => ({ value: '/w' }))
    on('fs.list', () => ({ value: [...entries] }))
    on('process.run', (_, e) => {
      runs.push(e.argv)
      return { value: { exitCode: 0, stdout: '', stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }
    })
    on('ui.render', ($, e) => {
      const { Text } = $.ui.resolve(e)
      return <Text>barre</Text>
    })

    await $.session.start({ cwd: '/w', surface: 'desktop', isInteractive: true })
    const ui = await $.ui.mount(FOOTER)

    expect((await ui.find({ type: 'Button' })) !== undefined).toBe(shown)
    if (shown) {
      await ui.press({ key: 'vscode' })
      expect(runs).toEqual([['cmd', '/d', '/c', 'code', '.']])
    }
    await ui.unmount()
  })
}

test('le bouton apparaît après une réponse de Claude, sans minuterie', async ($, on) => {
  let entries: { name: string; kind: 'file'; size: number; mtimeMs: number; isLink: boolean }[] = []
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.root', () => ({ value: '/w' }))
  on('fs.list', () => ({ value: entries }))
  on('turn.complete', () => ({ text: '' }))
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)
    return <Text>barre</Text>
  })

  await $.session.start({ cwd: '/w', surface: 'desktop', isInteractive: true })
  const ui = await $.ui.mount(FOOTER)
  expect(await ui.find({ type: 'Button' })).toBeUndefined()

  entries = [{ name: 'a', kind: 'file', size: 1, mtimeMs: 0, isLink: false }]
  await $.turn.complete({ reason: 'answer', answer: 'ok' } as never)
  expect(await ui.find({ type: 'Button' })).toBeDefined()
  await ui.unmount()
})
