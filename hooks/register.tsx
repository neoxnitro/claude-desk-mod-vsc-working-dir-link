import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

const hasFiles = atom({ plugin: 'ouvrir-vscode', key: 'hasFiles' }, false)

// Le bouton n'existe que si le dossier de travail existe et contient quelque chose.
async function refresh($: EngineInterface) {
  let found = false
  try {
    found = (await $.fs.list(await $.session.root())).length > 0
  } catch {
    // dossier absent ou illisible
  }
  await update($, hasFiles, () => found)
}

async function openInCode($: EngineInterface) {
  try {
    // `.` avec cwd : le chemin ne passe jamais par l'interpréteur cmd.
    // La variable empêche cmd de lancer un `code.cmd` posé dans le dossier de travail.
    const { exitCode } = await $.process.run(['cmd', '/d', '/c', 'code', '.'], {
      cwd: await $.session.root(),
      env: { NoDefaultCurrentDirectoryInExePath: '1' },
    })
    if (exitCode !== 0) $.ui.toast("Impossible d'ouvrir VS Code (commande `code` introuvable ?)")
  } catch {
    $.ui.toast("Impossible d'ouvrir VS Code")
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const result = await next(e)
    await refresh($)
    return result
  })

  // Revérifie le dossier à la fin de chaque réponse de Claude.
  on('turn.complete', async ($, e, next) => {
    const result = await next(e)
    await refresh($)
    return result
  })

  on('ui.render', { component: 'SessionMode' }, async ($, e, next) => {
    if (e.surface !== 'desktop' || !(await read($, hasFiles))) return next(e)
    const { Box, Button, Text } = $.ui.resolve(e)

    return (
      <Box flexDirection="row" gap={1}>
        <Button plain key="vscode" onPress={() => openInCode($)}>
          <Text color="text">⧉</Text>
        </Button>
        {await next(e)}
      </Box>
    )
  })
}
