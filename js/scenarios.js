const scenarios = [
    {
        id:1,
        category:"Cybersecurity",
        title:"Suspicious Bank Email",
        description:"You receive an email claiming to be from your bank.It says your account will be blocked unless you verify your details within 10 minutes.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Click the link and verify immediately."
            },
            {
                value:"B",
                text:"Visit the official bank website independently."
            },
            {
                value:"C",
                text:"Forward the Email to your friends."
            }
        ],
        correctAnswer:"B",
        points:10,
        explanation:"Excellent decision Always access your bank through its official website or app instead of suspicious email links."
        
    },
    {
        id:2,
        category:"Cybersecurity",
        title:"Suspicious Phone Call",
        description:"You receive a phone call from someone claiming to be a bank employee. They ask you to share your OTP to prevent your account from being blocked.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Refuse to share the OTP and end the call."
            },
            {
                value:"B",
                text:"Share the OTP because they claim to be from the bank."
            },
            {
                value:"C",
                text:"Ask the caller to contact you again later"
            }
        ],
        correctAnswer:"A",
        points:10,
        explanation:"Excellent decision! Never share your OTP with anyone, including someone claiming to represent your bank."
    },
    {
        id:3,
        category:"Cybersecurity",
        title:"Suspicious File Download",
        description:"You receive an email attachment from an unknown sender. The sender claims it contains an important document that you must open immediately.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Download and open the attachment immediately."
            },
            {
                value:"B",
                text:"Verify the sender and avoid opening the suspicious attachment."
            },
            {
                value:"C",
                text:"Forward the attachment to your colleagues."
            }
        ],
        correctAnswer:"B",
        points:10,
        explanation:"Excellent decision! Verify unknown senders and avoid suspicious attachments because they may contain malware."
    },
    {
        id:4,
        category:"Cybersecurity",
        title:"Password Security Alert",
        description:"You receive a security notification that your account password may have been exposed in a data breach.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Ignore the notification."
            },
            {
                value:"B",
                text:"Share your password with your friends for help."
            },
            {
                value:"C",
                text:"Visit the official website, change your password and enable two-factor authentication."
            }
        ],
        correctAnswer:"C",
        points:10,
        explanation:"Excellent decision! Change compromised passwords through the official website and enable two-factor authentication."
    },
    {
        id:5,
        category:"Cybersecurity",
        title:"Fake Job Offer",
        description:"You receive a job offer from an unknown company. They promise a high salary but ask you to pay a registration fee before attending the interview.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Pay the registration fee immediately."
            },
            {
                value:"B",
                text:"Verify the company through its official website and avoid paying suspicious fees."
            },
            {
                value:"C",
                text:"Share your banking details to confirm your application."
            }
        ],
        correctAnswer:"C",
        points:10,
        explanation:"Excellent decision! Verify job offers independently and never pay suspicious recruitment fees or share banking credentials."
    },
    {
         id:6,
        category:"Road Safety",
        title:"Road Accident Response",
        description:"While travelling, you witness a road accident. A person is injured and several vehicles have stopped nearby.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Move the injured person immediately without checking their condition."
            },
            {
                value:"B",
                text:"Call emergency services, secure the area if safe, and avoid moving the injured person unless there is immediate danger."
            },
            {
                value:"C",
                text:"Leave the location without informing anyone."
            }
        ],
        correctAnswer:"B",
        points:10,
        explanation:"Good decision! Contact emergency services and avoid unnecessary movement of an injured person."
    },
    {
         id:7,
        category:"Road Safety",
        title:"Traffic Signal Failure",
        description:"You approach a busy intersection where the traffic signals have suddenly stopped working. Vehicles are approaching from different directions.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Drive through quickly before other vehicles arrive."
            },
            {
                value:"B",
                text:"Follow the vehicle ahead without checking."
            },
            {
                value:"C",
                text:"Slow down, stop when required, observe other traffic and proceed only when safe."
            }
        ],
        correctAnswer:"C",
        points:10,
        explanation:"Good decision! Treat a failed signal cautiously, follow applicable road rules and proceed only when safe."
    },
    {
         id:8,
        category:"Road Safety",
        title:"Distracted Driving",
        description:"While driving, your phone receives an important message. You feel tempted to check it immediately.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Ignore the phone until you reach a safe destination or stop legally in a safe place."
            },
            {
                value:"B",
                text:"Read the message while driving slowly."
            },
            {
                value:"C",
                text:"Hold the phone with one hand and continue driving."
            }
        ],
        correctAnswer:"A",
        points:10,
        explanation:"Good decision! Avoid phone distractions while driving. Stop safely before using your phone."
    },
    {
         id:9,
        category:"Road Safety",
        title:"Pedestrain Crossing",
        description:"You are approaching a pedestrian crossing. You notice people waiting to cross the road.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Increase speed and pass before they cross."
            },
            {
                value:"B",
                text:"Slow down and stop to allow pedestrians to cross safely when required."
            },
            {
                value:"C",
                text:"Sound the horn continuously and continue."
            }
        ],
        correctAnswer:"B",
        points:10,
        explanation:"Good decision! Respect pedestrian crossings and give pedestrians the right of way as required by road rules."
    },
    {
         id:10,
        category:"Road Safety",
        title:"Vehicle Breakdown",
        description:"Your vehicle suddenly develops a mechanical problem on a busy highway. You notice that the engine is losing power.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Stop immediately in the middle of the driving lane."
            },
            {
                value:"B",
                text:"Continue driving at high speed to reach the nearest exit."
            },
            {
                value:"C",
                text:"Move to a safe location if possible, activate hazard lights and seek roadside assistance."
            }
        ],
        correctAnswer:"C",
        points:10,
        explanation:"Good decision! Move away from moving traffic when possible, make your vehicle visible and request assistance."
    },
    {
        id:11,
        category:"Workplace",
        title:"Workplace conflict",
        description:"Two team members are arguing during an important project meeting. Their disagreement is affecting the team's progress.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Take one person's side without understanding the issue."
            },
            {
                value:"B",
                text:"Listen to both sides calmly and encourage a professional discussion."
            },
            {
                value:"C",
                text:"Ignore the situation and leave the meeting."
            }
        ],
        correctAnswer:"B",
        points:10,
        explanation:"Good decision! Listening to both sides and encouraging respectful communication helps resolve workplace conflicts."
    },
    {
        id:12,
        category:"Workplace",
        title:"Missed Project Deadline",
        description:"You realize that an important task assigned to you will not be completed before the project deadline.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Hide the delay and hope nobody notices."
            },
            {
                value:"B",
                text:"Blame another team member for the delay."
            },
            {
                value:"C",
                text:"Inform your manager early, explain the situation and suggest a recovery plan."
            }
        ],
        correctAnswer:"C",
        points:10,
        explanation:"Good decision! Early communication and a practical recovery plan demonstrate accountability."
    },
    {
        id:13,
        category:"Workplace",
        title:"Suspicious Workplace Email",
        description:"You receive an unexpected email appearing to come from your manager. It asks you to download an unfamiliar attachment urgently.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Download and open the attachment immediately."
            },
            {
                value:"B",
                text:"Verify the request through a trusted communication channel and report the suspicious email."
            },
            {
                value:"C",
                text:"Forward the attachment to your colleagues."
            }
        ],
        correctAnswer:"B",
        points:10,
        explanation:"Good decision! Verify unusual requests independently and report suspicious messages to your IT or security team."
    },
    {
        id:14,
        category:"Workplace",
        title:"Confidential Data Exposure",
        description:"You accidentally send a document containing confidential company information to the wrong external email address.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Immediately report the incident to the appropriate manager or security team and follow their instructions."
            },
            {
                value:"B",
                text:"Ignore the mistake because it has already happened."
            },
            {
                value:"C",
                text:"Delete the email from your sent folder and tell nobody."
            }
        ],
        correctAnswer:"A",
        points:10,
        explanation:"Good decision! Verify unusual requests independently and report suspicious messages to your IT or security team."
    },
    {
        id:15,
        category:"Workplace",
        title:"Unexpected Workload",
        description:"Your manager assigns you several urgent tasks while you are already handling multiple important responsibilities.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Accept everything without discussing your existing workload."
            },
            {
                value:"B",
                text:"Refuse all new tasks immediately."
            },
            {
                value:"C",
                text:"Discuss priorities, deadlines and available capacity with your manager."
            }
        ],
        correctAnswer:"C",
        points:10,
        explanation:"Good decision! Clear communication about priorities and capacity helps maintain productivity and work quality."
    },
    {
        id:16,
        category:"Personal",
        title:"Lost Wallet",
        description:"You realize that your wallet containing cash, identification cards and bank cards is missing while travelling.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Wait several days before taking any action."
            },
            {
                value:"B",
                text:"Block or freeze your bank cards, report the loss where appropriate and secure your identification documents."
            },
            {
                value:"C",
                text:"Share your card details online asking people to help."
            }
        ],
        correctAnswer:"B",
        points:10,
        explanation:"Good decision! Quickly securing your financial accounts and reporting lost identification can reduce the risk of misuse."
    },
    {
        id:17,
        category:"Personal",
        title:"Online Shopping Fraud",
        description:"You purchase a product from an unfamiliar online store. After making payment, the seller stops responding and the product never arrives.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Pay the seller again to speed up delivery."
            },
            {
                value:"B",
                text:"Delete all payment messages and ignore the issue."
            },
            {
                value:"C",
                text:"Save transaction evidence, contact your payment provider and report the suspected fraud through official channels."
            }
        ],
        correctAnswer:"C",
        points:10,
        explanation:"Good decision! Preserve evidence and contact your bank or payment provider promptly to understand your options."
    },
    {
        id:18,
        category:"Personal",
        title:"Personal Data Privacy",
        description:"An unknown person messages you on social media and asks for your address, phone number and identity documents to offer you a special benefit.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Avoid sharing sensitive information and verify the offer through official sources."
            },
            {
                value:"B",
                text:"Send all requested documents immediately."
            },
            {
                value:"C",
                text:"Share your information publicly to check whether the offer is genuine."
            }
        ],
        correctAnswer:"A",
        points:10,
        explanation:"Good decision! Protect personal information and verify unfamiliar offers before sharing sensitive details."
    },
    {
        id:19,
        category:"Personal",
        title:"Financial Emergency",
        description:"An unexpected expense arises, and you realize that your current savings may not cover the entire amount.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Borrow money immediately from an unknown online lender."
            },
            {
                value:"B",
                text:"Review essential expenses, available savings and safe financial options before making a decision."
            },
            {
                value:"C",
                text:"Ignore the expense and make no financial plan."
            }
        ],
        correctAnswer:"B",
        points:10,
        explanation:"Good decision! Assess your financial situation and compare safe, legitimate options before borrowing."
    },
    {
        id:20,
        category:"Personal",
        title:"Suspicious Job Offer",
        description:"You receive a job offer through a messaging app. The recruiter promises a high salary but asks you to pay a registration fee before the interview.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Pay the registration fee immediately."
            },
            {
                value:"B",
                text:"Share your bank details to confirm your application."
            },
            {
                value:"C",
                text:"Verify the company and recruiter independently and avoid paying suspicious recruitment fees."
            }
        ],
        correctAnswer:"C",
        points:10,
        explanation:"Good decision! Verify job offers through official company channels and be cautious of recruitment payment requests."
    },
    {
        id:21,
        category:"Emergency Response",
        title:"Fire Emergency",
        description:"You notice smoke coming from an office room. A few people nearby are unaware of the situation.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Try to investigate the fire alone before alerting anyone."
            },
            {
                value:"B",
                text:"Raise the alarm, evacuate using a safe exit and contact emergency services."
            },
            {
                value:"C",
                text:"Use the elevator to leave quickly."
            }
        ],
        correctAnswer:"B",
        points:10,
        explanation:"Good decision! Raise the alarm, evacuate safely using stairs and contact emergency services. Never use elevators during a fire."
    },
    {
        id:22,
        category:"Emergency Response",
        title:"Medical Emergency",
        description:"A person nearby suddenly collapses and appears unresponsive. People around you are confused about what to do.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Check responsiveness, ask someone to call emergency services and follow the dispatcher's instructions."
            },
            {
                value:"B",
                text:"Give the person food or water immediately."
            },
            {
                value:"C",
                text:"Leave the person alone until they recover."
            }
        ],
        correctAnswer:"A",
        points:10,
        explanation:"Good decision! Get emergency medical help immediately and follow the dispatcher's guidance. Do not give an unconscious person food or water."
    },
    {
        id:23,
        category:"Emergency Response",
        title:"Flood Warning",
        description:"Heavy rainfall has caused water levels to rise in your area. Authorities issue a flood warning and advise residents to move to safer locations.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Walk through rapidly moving floodwater to reach home."
            },
            {
                value:"B",
                text:"Stay near rivers and low-lying areas to monitor the water."
            },
            {
                value:"C",
                text:"Follow official evacuation instructions and move to higher, safer ground."
            }
        ],
        correctAnswer:"C",
        points:10,
        explanation:"Good decision! Follow official warnings, move to safer ground and never walk or drive through floodwater."
    },
    {
        id:24,
        category:"Emergency Response",
        title:"Earthquake Safety",
        description:".",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Run towards the elevator immediately."
            },
            {
                value:"B",
                text:"Drop, cover and hold on, protecting your head and neck until the shaking stops."
            },
            {
                value:"C",
                text:"Stand beside glass windows and watch outside."
            }
        ],
        correctAnswer:"B",
        points:10,
        explanation:"Good decision! Drop, cover and hold on during shaking. After it stops, follow official evacuation guidance and avoid damaged structures."
    },
    {
        id:25,
        category:"Emergency Response",
        title:"Electrical Hazard",
        description:"You notice a damaged electrical wire lying on a wet floor in a public building. People are walking nearby.",
        question:"What would you do?",
        options:[
            {
                value:"A",
                text:"Touch the wire carefully and move it away."
            },
            {
                value:"B",
                text:"Pour water on the area to reduce the electrical risk."
            },
            {
                value:"C",
                text:"Keep people away, avoid touching the wire or wet area, and alert emergency or qualified electrical personnel."
            }
        ],
        correctAnswer:"C",
        points:10,
        explanation:"Good decision! Stay away from the electrical hazard, warn others and contact qualified professionals."
    }
]