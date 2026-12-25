import { filledList, isFilled } from '../lib/content'

export type SkillGroup = {
  group: string
  items: string[]
}

const rawSkills: SkillGroup[] = [
  {
    group: 'Mobile Development',
    items: [
      'React Native',
      'React Navigation',
      'Bluetooth Low Energy (BLE)',
      'Native Android & iOS integrations',
      'Performance Optimization',
      'OTA Updates',
      'Mobile App Architecture',
    ],
  },
  {
    group: 'Frontend',
    items: ['React.js', 'JavaScript (ES6+)', 'TypeScript', 'Redux / Recoil'],
  },
  {
    group: 'Backend Integration',
    items: ['REST APIs / GraphQL', 'Firebase', 'Socket.IO'],
  },
  {
    group: 'Tools',
    items: [
      'Git / GitHub / GitLab',
      'Android Studio',
      'Xcode',
      'Cursor',
      'GitHub Copilot',
      'Claude',
      'ChatGPT',
    ],
  },
]

export const skills: SkillGroup[] = rawSkills
  .map((group) => ({
    group: group.group,
    items: filledList(group.items),
  }))
  .filter((group) => isFilled(group.group) && group.items.length > 0)
