export const SPORTS = [
  'Baseball',
  'Basketball',
  'Football',
  'Volleyball',
  'Soccer',
  'Tennis',
  'Frisbee',
  'Ping-pong',
  'Pickleball',
];

const SPORT_EMOJIS = {
  'baseball': '⚾',
  'basketball': '🏀',
  'football': '🏈',
  'volleyball': '🏐',
  'soccer': '⚽',
  'tennis': '🎾',
  'frisbee': '🥏',
  'ping-pong': '🏓',
  'pickleball': '🌕',
};

export function getSportEmoji(sport) {
  return SPORT_EMOJIS[String(sport).toLowerCase()] || '📍';
}