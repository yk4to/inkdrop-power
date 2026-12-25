import type { Extension } from '@codemirror/state'
import type { ConfigSchema, Environment, IInkdropPlugin } from '@inkdropapp/types'
import { powerMode, type PowerModeEffect } from 'codemirror-power-mode'

class PowerPlugin implements IInkdropPlugin {
  config: Record<string, ConfigSchema> = {
    effect: {
      title: 'Effect',
      description: '`spark` throws small squares upwards, `float` scatters shrinking bubbles.',
      type: 'string',
      default: 'spark',
      enum: ['spark', 'float']
    },
    particles: {
      title: 'Particles',
      description: 'Maximum number of particles per keystroke. Set 0 to turn them off.',
      type: 'integer',
      default: 10,
      minimum: 0,
      maximum: 100
    },
    shake: {
      title: 'Shake',
      description: 'Shake distance in pixels. Set 0 to turn it off.',
      type: 'integer',
      default: 0,
      minimum: 0,
      maximum: 50
    }
  }

  active = false
  extension: Extension | null = null
  configSub: { dispose(): void } | null = null

  activate(env: Environment) {
    this.active = true
    env.ensureEditorLoaded(() => {
      if (!this.active) return
      this.extendEditor(env)
      this.configSub = env.config.onDidChange('power', () => this.extendEditor(env))
    })
  }

  deactivate(env: Environment) {
    this.active = false
    this.configSub?.dispose()
    this.configSub = null
    this.unextendEditor(env)
  }

  extendEditor(env: Environment) {
    this.unextendEditor(env)
    this.extension = powerMode({
      effect: env.config.get<PowerModeEffect>('power.effect'),
      particles: env.config.get<number>('power.particles'),
      shake: env.config.get<number>('power.shake')
    })
    env.commands.dispatch(document.body, 'editor:add-extension', { extension: this.extension })
  }

  unextendEditor(env: Environment) {
    if (!this.extension) return
    env.commands.dispatch(document.body, 'editor:remove-extension', { extension: this.extension })
    this.extension = null
  }
}

export default new PowerPlugin()
