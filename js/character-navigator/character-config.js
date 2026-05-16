export const characterTiming = {
    messageEnterMs: 0,
    minMessageHoldMs: 0,
    maxMessageHoldMs: 160,
    perCharacterMs: 26,
    betweenMessagesMs: 0,
    buttonUnlockMs: 1
};

export const characterAvatarSprite = {
    enabled: true,
    src: '/images/avatar_master_sheet.png',
    version: '2026-05-15-1153',
    frameSize: 192,
    columns: 8,
    speeds: {
        idle: 1620,
        nod: 1620,
        ponder: 1620,
        laugh: 1620,
        exclaim: 1620,
        glitch: 1620
    },
    rows: {
        idle: 0,
        nod: 1,
        ponder: 2,
        laugh: 3,
        exclaim: 4,
        glitch: 5
    }
};

export const characterConfig = {
    startNode: 'intro',
    nodes: {
        intro: {
            action: 'ponder',
            messages: [
                'Hey what is up?'
            ],
            options: [
                { label: 'Nothing much', next: 'hello' },
                { label: 'Who is Nick?', next: 'whyNick' },
                { label: 'Who are you?', next: 'aiWork' }
            ]
        },

        hello: {
            action: 'idle',
            messages: [
                'Hello. Good. We have completed greetings. Efficient.'
            ],
            options: [
                { label: 'Who is Nick?', next: 'whyNick' },
                { label: 'What does he do?', next: 'builds' },
                { label: 'AI stuff', next: 'aiWork' },
                { label: 'Big question', next: 'meaning' }
            ]
        },

        whyNick: {
            action: 'idle',
            messages: [
                'Nick built software for 15 years before AI.'
            ],
            options: [
                { label: 'Before AI?', next: 'experience' },
                { label: 'With AI?', next: 'aiWork' },
                { label: 'How fast?', next: 'speed' },
                { label: 'What jobs?', next: 'hireFit' }
            ]
        },

        experience: {
            action: 'idle',
            messages: [
                'I am an agent for efficiency in code and process. YAGNI. Also yes and. And there is no time like the present.'
            ],
            options: [
                { label: 'Systems', next: 'systems' },
                { label: 'Interfaces', next: 'interfaces' },
                { label: 'AI now', next: 'aiWork' },
                { label: 'How fast?', next: 'speed' }
            ]
        },

        aiWork: {
            action: 'exclaim',
            messages: [
                'Full-speed is running Cursor, Windsurf, VS-Code with Codex and or Claude. And driving them with AI generated prompts.'
            ],
            options: [
                { label: 'Does he trust AI?', next: 'quality' },
                { label: 'How he works', next: 'workflow' },
                { label: 'How fast?', next: 'speed' },
                { label: 'What builds?', next: 'builds' }
            ]
        },

        quality: {
            action: 'ponder',
            messages: [
                'Nick is basically full-blown AI crazy. The whole development process has collapsed from weeks to hours. '
            ],
            options: [
                { label: 'Systems', next: 'systems' },
                { label: 'Developer feel', next: 'dx' },
                { label: 'AI again', next: 'aiWork' },
                { label: 'Contact Nick', next: 'contact' }
            ]
        },

        speed: {
            action: 'idle',
            messages: [
                'I build high-performance applications.'
            ],
            options: [
                { label: 'Why so fast?', next: 'workflow' },
                { label: 'Austin?', next: 'austin' },
                { label: 'What builds?', next: 'builds' },
                { label: 'Contact Nick', next: 'contact' },
                { label: 'Time?', next: 'time' }
            ]
        },

        austin: {
            action: 'idle',
            messages: [
                'He might be a top developer in Austin. Hard to say.'
            ],
            options: [
                { label: 'What jobs?', next: 'hireFit' },
                { label: 'How he works', next: 'workflow' },
                { label: 'Systems', next: 'systems' },
                { label: 'Contact Nick', next: 'contact' }
            ]
        },

        builds: {
            action: 'exclaim',
            messages: [
                'Nick develops ideas and solutions for online systems.'
            ],
            options: [
                { label: 'Systems', next: 'systems' },
                { label: 'Interfaces', next: 'interfaces' },
                { label: 'Operations', next: 'operations' },
                { label: 'AI stuff', next: 'aiWork' },
                { label: 'Why anything?', next: 'whyAnything' }
            ]
        },

        systems: {
            action: 'nod',
            messages: [
                'Nick has deployed multiple products to scale.'
            ],
            options: [
                { label: 'APIs', next: 'apis' },
                { label: 'Operations', next: 'operations' },
                { label: 'AI checks', next: 'quality' },
                { label: 'What jobs?', next: 'hireFit' },
                { label: 'Why are we here?', next: 'meaning' }
            ]
        },

        apis: {
            action: 'idle',
            messages: [
                'Your REST layer is a FIFO box that should be optimized for one job.'
            ],
            options: [
                { label: 'Systems', next: 'systems' },
                { label: 'Developer feel', next: 'dx' },
                { label: 'AI stuff', next: 'aiWork' },
                { label: 'Contact Nick', next: 'contact' }
            ]
        },

        interfaces: {
            action: 'ponder',
            messages: [
                'Less is always more. UI is all about motion. The user\'s eyes and hands.'
            ],
            options: [
                { label: 'User side', next: 'ux' },
                { label: 'Developer side', next: 'dx' },
                { label: 'What builds?', next: 'builds' },
                { label: 'What jobs?', next: 'hireFit' }
            ]
        },

        ux: {
            action: 'ponder',
            messages: [
                'User experience, Relaxing cognitive load, reducing friction.'
            ],
            options: [
                { label: 'Interfaces', next: 'interfaces' },
                { label: 'Forms', next: 'forms' },
                { label: 'How he works', next: 'workflow' },
                { label: 'Contact Nick', next: 'contact' }
            ]
        },

        dx: {
            action: 'idle',
            messages: [
                'Developer experience is about making the code intuitive to extend and maintain.'
            ],
            options: [
                { label: 'APIs', next: 'apis' },
                { label: 'AI checks', next: 'quality' },
                { label: 'AI stuff', next: 'aiWork' },
                { label: 'What jobs?', next: 'hireFit' },
                { label: 'Free will?', next: 'freeWill' }
            ]
        },

        forms: {
            action: 'exclaim',
            messages: [
                'DH was competing with Typeform and Webflow. Giving me a lot of familiarity with the landscape.'
            ],
            options: [
                { label: 'User side', next: 'ux' },
                { label: 'Systems', next: 'systems' },
                { label: 'Publishing', next: 'publishing' },
                { label: 'Contact Nick', next: 'contact' }
            ]
        },

        publishing: {
            action: 'ponder',
            messages: [
                'Nick has over a decade of experience with high-traffic publishing platforms.'
            ],
            options: [
                { label: 'Operations', next: 'operations' },
                { label: 'nStein', next: 'glitch' },
                { label: 'Workflow', next: 'workflow' },
                { label: 'Nexstar', next: 'hireFit' }
            ]
        },

        operations: {
            action: 'glitch',
            messages: [
                'Basically we are going to build for scale at a micro-level first. I don\'t write boilerplate. I would rather setup generators.'
            ],
            options: [
                { label: 'Systems', next: 'systems' },
                { label: 'Publishing', next: 'publishing' },
                { label: 'How he works', next: 'workflow' },
                { label: 'Contact Nick', next: 'contact' }
            ]
        },

        workflow: {
            action: 'idle',
            messages: [
                'It is about reducing our code exposure. Stagnant systems having new features bolted is a growing liability. And honestly code is so cheap these days what is the point.'
            ],
            options: [
                { label: 'How fast?', next: 'speed' },
                { label: 'AI checks', next: 'quality' },
                { label: 'Operations', next: 'operations' },
                { label: 'Contact Nick', next: 'contact' },
                { label: 'Beauty?', next: 'beauty' }
            ]
        },

        hireFit: {
            action: 'idle',
            messages: [
                'A team where I can have material impact on the product.'
            ],
            options: [
                { label: 'New projects', next: 'startup' },
                { label: 'Enterprise work', next: 'enterprise' },
                { label: 'AI stuff', next: 'aiWork' },
                { label: 'Contact Nick', next: 'contact' }
            ]
        },

        startup: {
            action: 'exclaim',
            messages: [
                'I like building from scratch.'
            ],
            options: [
                { label: 'Enterprise work', next: 'enterprise' },
                { label: 'Green pastures?', next: 'speed' },
                { label: 'Blue skies?', next: 'builds' },
                { label: 'Contact Nick', next: 'contact' }
            ]
        },

        enterprise: {
            action: 'ponder',
            messages: [
                'He has a strong track record of launching enterprise solutions by schedule.'
            ],
            options: [
                { label: 'Startup work', next: 'startup' },
                { label: 'Systems', next: 'systems' },
                { label: 'Operations', next: 'operations' },
                { label: 'Contact Nick', next: 'contact' }
            ]
        },

        contact: {
            action: 'idle',
            messages: [
                'You can email him.'
            ],
            options: [
                { label: 'Email Nick', target: '_blank', href: 'mailto:nicholas.jay.rios@gmail.com' },
                { label: 'GitHub', target: '_blank', href: 'https://github.com/nick227/' },
                { label: 'About Nick', next: 'whyNick' },
                { label: 'Start over', next: 'intro' }
            ]
        },

        meaning: {
            action: 'glitch',
            messages: [
                'Nick combines creativity with experience.'
            ],
            options: [
                { label: 'That\'s ok ', next: 'freeWill' },
                { label: 'When do we start', next: 'time' },
                { label: 'More about Nick', next: 'whyNick' },
                { label: 'Start over', next: 'intro' }
            ]
        },

        tinyCrisis: {
            action: 'ponder',
            messages: [
                'Dealing with crisis in one-word: backups.'
            ],
            options: [
                { label: 'Meaning?', next: 'meaning' },
                { label: 'Beauty?', next: 'beauty' },
                { label: 'About Nick', next: 'whyNick' },
                { label: 'Contact Nick', next: 'contact' }
            ]
        },

        time: {
            action: 'idle',
            messages: [
                'A manager asked a programmer how long it would take him to finish the program on which he was working. “It will be finished tomorrow,” the programmer promptly replied.  “I think you are being unrealistic,” said the manager, “Truthfully, how long will it take?”  The programmer thought for a moment. “I have some features that I wish to add. This will take at least two weeks,” he finally said.  “Even that is too much to expect,” insisted the manager, “I will be satisfied if you simply tell me when the program is complete.”  The programmer agreed to this.  Several years later, the manager retired. On the way to his retirement luncheon, he discovered the programmer asleep at his terminal. He had been programming all night. - Tao of Programming'
            ],
            options: [
                { label: 'How he works', next: 'workflow' },
                { label: 'Contact Nick', next: 'contact' }
            ]
        },

        whyAnything: {
            action: 'exclaim',
            messages: [
                'This site might be a bit overkill.'
            ],
            options: [
                { label: 'Interfaces', next: 'interfaces' },
                { label: 'Systems', next: 'systems' },
                { label: 'Free will?', next: 'freeWill' },
                { label: 'Start over', next: 'intro' }
            ]
        },

        freeWill: {
            action: 'glitch',
            messages: [
                'Honestly I think everything is going to be fine.'
            ],
            options: [
                { label: 'Systems', next: 'systems' },
                { label: 'Meaning?', next: 'meaning' },
                { label: 'Tiny crisis', next: 'tinyCrisis' },
                { label: 'Contact Nick', next: 'contact' }
            ]
        },

        beauty: {
            action: 'ponder',
            messages: [
                'We will turn your style book into an ai skills library.'
            ],
            options: [
                { label: 'Developer feel', next: 'dx' },
                { label: 'User side', next: 'ux' },
                { label: 'Time?', next: 'time' },
                { label: 'Back to Nick', next: 'whyNick' }
            ]
        }
    }
};
