import { Colors as C } from './colors';

export const WF_DATA = [
  { key: 'chat',     icon: 'robot',  bg: 'rgba(0,113,227,.08)',  col: C.blue,   badge: 'green'  as const },
  { key: 'content',  icon: 'pen',    bg: 'rgba(40,199,111,.08)', col: C.green,  badge: 'green'  as const },
  { key: 'analysis', icon: 'chart',  bg: 'rgba(255,159,10,.08)', col: C.orange, badge: 'orange' as const },
  { key: 'notif',    icon: 'bell',   bg: 'rgba(255,59,48,.08)',  col: C.red,    badge: 'red'    as const },
];

export const ACT_DATA = [
  { icon: 'robot',  bg: 'rgba(0,113,227,.08)',  col: C.blue,   time: 'Now', err: false },
  { icon: 'pen',    bg: 'rgba(40,199,111,.08)', col: C.green,  time: '5m',  err: false },
  { icon: 'chart',  bg: 'rgba(255,159,10,.08)', col: C.orange, time: '12m', err: false },
  { icon: 'bell',   bg: 'rgba(255,59,48,.08)',  col: C.red,    time: '1h',  err: true  },
];

export const QUICK_DATA = [
  { key: 'chat',     icon: 'robot',  bg: 'rgba(0,113,227,.08)'  },
  { key: 'content',  icon: 'pen',    bg: 'rgba(40,199,111,.08)' },
  { key: 'analysis', icon: 'chart',  bg: 'rgba(255,159,10,.08)' },
  { key: 'notif',    icon: 'bell',   bg: 'rgba(255,59,48,.08)'  },
  { key: 'email',    icon: 'mail',   bg: 'rgba(0,113,227,.08)'  },
  { key: 'crm',      icon: 'users',  bg: 'rgba(142,68,239,.08)' },
];

export const AGENTS = {
  claude: { icon: 'robot', bg: 'rgba(0,113,227,.1)',  col: C.blue   },
  gemini: { icon: 'star',  bg: 'rgba(40,199,111,.1)', col: C.green  },
  grok:   { icon: 'bolt',  bg: 'rgba(142,68,239,.1)', col: C.purple },
} as const;

export type AgentKey = keyof typeof AGENTS;

export const CHAIN_CONFIG = [
  { id: 'claude' as AgentKey, label: 'Claude', col: C.blue   },
  { id: 'gemini' as AgentKey, label: 'Gemini', col: C.green  },
  { id: 'grok'   as AgentKey, label: 'Grok',   col: C.purple },
];

export const PLAT_DATA = [
  { icon: 'bolt',  bg: 'rgba(234,75,113,.15)', col: '#ea4b71' },
  { icon: 'bolt',  bg: 'rgba(255,89,0,.1)',    col: '#ff5900' },
  { icon: 'globe', bg: 'rgba(0,180,72,.1)',    col: '#00b448' },
  { icon: 'link',  bg: 'rgba(0,113,227,.1)',   col: C.blue    },
];

export const WF_NODES: Record<string, { icon: string; n: string; t: string }[]> = {
  chat: [
    { icon: 'hook',  n: 'Webhook',   t: 'Trigger · POST /chat'    },
    { icon: 'robot', n: 'Claude AI', t: 'AI · claude-sonnet'      },
    { icon: 'send',  n: 'Respond',   t: 'HTTP Response · JSON'    },
  ],
  content: [
    { icon: 'sched', n: 'Schedule',  t: 'Daily 9 AM'              },
    { icon: 'star',  n: 'Gemini AI', t: 'AI · gemini-pro'         },
    { icon: 'mail',  n: 'Instagram', t: 'Auto publish'            },
  ],
  analysis: [
    { icon: 'db',    n: 'Read CSV',  t: 'Supabase Storage'        },
    { icon: 'robot', n: 'Claude AI', t: 'Analyze & summarize'     },
    { icon: 'chart', n: 'Dashboard', t: 'Google Sheets'           },
  ],
  notif: [
    { icon: 'hook',  n: 'Webhook',   t: 'Connection error'        },
    { icon: 'bell',  n: 'Push',      t: 'FCM · Stopped'           },
  ],
};
