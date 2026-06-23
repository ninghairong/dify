import type { SlashCommandHandler } from './types'
import { RiFeedbackLine } from '@remixicon/react'
import * as React from 'react'
import { getI18n } from 'react-i18next'
import { registerCommands, unregisterCommands } from './command-bus'

// Forum command dependency types
type ForumDeps = Record<string, never>

/**
 * Forum command - disabled (external link removed)
 */
export const forumCommand: SlashCommandHandler<ForumDeps> = {
  name: 'forum',
  description: 'Community forum',
  mode: 'direct',

  execute: () => {},

  async search(_args: string, _locale: string = 'en') {
    return []
  },

  register(_deps: ForumDeps) {},

  unregister() {
    unregisterCommands(['navigation.forum'])
  },
}
