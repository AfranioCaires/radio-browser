import { z } from 'zod'

const channelSchema = z.number().min(0).max(255)

export const tintSchema = z
  .tuple([channelSchema, channelSchema, channelSchema])
  .nullable()

export type Rgb = [red: number, green: number, blue: number]

export function hslToRgb(color: string): Rgb {
  const [hue = 0, saturation = 0, lightness = 0] = (color.match(/\d+/g) ?? []).map(Number)
  const light = lightness / 100
  const spread = (saturation / 100) * Math.min(light, 1 - light)
  const getChannel = (offset: number) => {
    const sector = (offset + hue / 30) % 12
    return (light - spread * Math.max(-1, Math.min(sector - 3, 9 - sector, 1))) * 255
  }

  return [getChannel(0), getChannel(8), getChannel(4)]
}
