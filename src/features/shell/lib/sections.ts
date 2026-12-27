import { Clock, Compass, Heart } from 'lucide-react'

export const SECTIONS = [
  { to: '/', label: 'discover', Icon: Compass },
  { to: '/favorites', label: 'favorites', Icon: Heart },
  { to: '/history', label: 'recent', Icon: Clock },
] as const
