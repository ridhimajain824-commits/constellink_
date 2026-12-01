import type { AvatarId } from '@/types/game';

export const AVATAR_OPTIONS: { id: AvatarId; label: string }[] = [
  { id: 'moon', label: 'Moon' },
  { id: 'saturn', label: 'Saturn' },
  { id: 'eclipse', label: 'Eclipse' },
  { id: 'comet', label: 'Comet' },
  { id: 'nebula', label: 'Nebula' },
  { id: 'orbit', label: 'Orbit' },
  { id: 'star', label: 'Star' },
  { id: 'meteor', label: 'Meteor' },
];

export const PLAYER_ACCENTS: { value: string; label: string }[] = [
  { value: '#42E8F5', label: 'Stellar Cyan' },
  { value: '#FF6EC7', label: 'Nebula Pink' },
  { value: '#9B7CFF', label: 'Cosmic Violet' },
  { value: '#FFD166', label: 'Stardust Gold' },
  { value: '#7165FF', label: 'Indigo Pulse' },
  { value: '#75C9A5', label: 'Aurora Mint' },
];
