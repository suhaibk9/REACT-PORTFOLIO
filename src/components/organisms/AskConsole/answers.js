// Scripted answers. `text` streams first, then the tool call, then the
// component named in the call replaces it.
export const ANSWERS = [
    {
        id: 'role',
        question: 'What do you do?',
        text: "I'm the AI Frontend Developer at Fletchers Solicitors, where I own the frontend end-to-end. Most of my time goes into Fletch, an internal AI chatbot.",
        call: {
            tool: 'show_role',
            props: { company: 'Fletchers Solicitors', since: 'June 2025', stack: ['React', 'TypeScript', 'SSE'] },
        },
    },
    {
        id: 'pages',
        question: 'Can you render 50,000 pages?',
        text: 'Yes. The viewer uses virtualisation, rendering only the pages currently in view rather than mounting all 50,000 pages in the DOM.',
        call: { tool: 'open_document', props: { pages: 50000, virtualised: true } },
    },
    {
        id: 'project',
        question: 'Show me a side project',
        text: 'TrainRadar shows live departures for any UK station and plots each train’s route on a map.',
        call: { tool: 'show_project', props: { name: 'TrainRadar', live: true } },
    },
    {
        id: 'contact',
        question: 'How do I reach you?',
        text: "Email is best, and I usually reply within a day. I'm based in Liverpool and open to senior frontend roles in the UK.",
        call: { tool: 'show_contact', props: { email: true, resume: true } },
    },
]
