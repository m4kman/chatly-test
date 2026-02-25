import { getCDNUrl } from '@repo/utils/cdn';

export const MOCKUP_DATA = [
  {
    title: 'Topic Research and Brainstorming',
    description:
      'Provides structured idea exploration and targeted concept development to help refine direction, positioning, and creative strategy effectively.',
    chat: [
      {
        id: '1',
        isSystem: false,
        message: (
          <>
            <p>Can you brainstorm potential ideas for this app name?</p>
            <br />
            <p>
              I am starting a new product company in UK market that connects
              users with electricians, plumbers, car mechanics incase of of a
              need/emergency through a mobile app.
            </p>
          </>
        ),
      },
      {
        id: '2',
        icon: getCDNUrl('images/model-icons/chatly.svg'),
        isSystem: true,
        message: (
          <>
            <p className="mb-2">
              Absolutely! Here are a few potential app name ideas for your
              UK-based service-provider connector:
            </p>
            <ol className="ml-6 list-decimal">
              <li>FixIt UK (simple, straightforward, and country-specific)</li>
              <li>OnCall (emphasises the on-demand nature of the service)</li>
              <li>HandyHelper UK (friendly and approachable)</li>
              <li>
                ServiceSquad (suggests a team of professionals at your service)
              </li>
              <li>
                Sparky & Spanner (a playful reference to electricians and
                mechanics)
              </li>
            </ol>
            <br />
            <p className="mb-2">
              For a more modern and tech-savvy feel, you could consider names
              like:
            </p>
            <ol className="mb-2 ml-6 list-decimal">
              <li>Tap & Fix</li>
              <li>Wrench It</li>
              <li>ServiceLink</li>
            </ol>
            <p>
              Ultimately, the best name will depend on your branding and target
              audience. Consider what kind of image you want to project and what
              will resonate with UK users. Let me know if you&apos;d like to
              brainstorm further!
            </p>
          </>
        ),
      },
    ],
  },
  {
    title: 'Files, Documents, and Image Intelligence',
    description:
      'Analyzes documents and visuals to extract insights, summarize key details, and support informed decision-making with clarity.',
    chat: [
      {
        id: '3',
        isSystem: false,
        message: 'Please help me understand the assignment and how to do it.',
        file: {
          name: 'Assignment.pdf',
          extension: 'PDF',
          icon: getCDNUrl('web/image_pdf.svg'),
        },
      },
      {
        id: '4',
        icon: getCDNUrl('images/model-icons/chatly.svg'),
        isSystem: true,
        message: (
          <>
            <p className="mb-2">
              Let’s start with the topic. The Roman Empire! The Roman Empire is
              a fascinating topic with a rich history. Let&apos;s dive into some
              questions about it.
            </p>
            <ol className="mb-2 ml-6 list-decimal">
              <li>
                Founding of Rome: According to legend, who were the twin
                brothers who founded Rome, and what is the significance of their
                story?
              </li>
              <li>
                Roman Government: How did the Roman Republic&apos;s government
                differ from the later Roman Empire in terms of political
                structure and power distribution?
              </li>
              <li>
                Pax Romana: What was the Pax Romana, and why is it considered a
                significant period in Roman history?
              </li>
              <li>
                Julius Caesar: What were some of the key reforms Julius Caesar
                implemented during his rule, and how did his assassination
                impact the Roman Republic?
              </li>
              <li>
                Engineering and Architecture: Name two significant engineering
                or architectural achievements of the Roman Empire and explain
                their importance.
              </li>
              <li>
                Fall of Rome: What are some of the main factors that contributed
                to the decline and fall of the Western Roman Empire?
              </li>
            </ol>
            <p>Feel free to answer any or all of these questions!</p>
          </>
        ),
      },
    ],
  },
  {
    title: 'Writing and Content Assistance',
    description:
      'Delivers precise writing support tailored to context, ensuring clear communication, consistent structure, and high-quality content output.',
    chat: [
      {
        id: '4',
        isSystem: false,
        message: (
          <>
            <p>Help me write an essay on global warming.</p>
            <br />
            <p>
              Identify and evaluate potential solutions to global warming,
              focusing on their feasibility, effectiveness, and potential
              drawbacks.
            </p>
          </>
        ),
      },
      {
        id: '5',
        icon: getCDNUrl('images/model-icons/chatly.svg'),
        isSystem: true,
        message: (
          <>
            <p className="mb-3">
              Global Warming: Challenges and Potential Solutions
            </p>
            <p>
              Global warming, the gradual increase in Earth&apos;s average
              temperature, poses one of the most significant challenges of our
              time. This phenomenon is primarily caused by the increasing
              concentration of greenhouse gases in the atmosphere, resulting
              from human activities such as burning fossil fuels and
              deforestation. The effects of global warming are far-reaching,
              including rising sea levels, extreme weather events, and
              disruptions to ecosystems. While the issue is complex, several
              potential solutions exist, each with its own feasibility,
              effectiveness, and potential drawbacks.
            </p>
            <br />
            <p>
              One promising solution is transitioning to renewable energy
              sources such as solar, wind, and hydropower. These sources
              generate electricity without emitting greenhouse gases, thus
              mitigating the root cause of global warming. The feasibility of
              this transition is increasing as technology improves and costs
              decrease. However, challenges remain in terms of energy storage
              and grid integration, particularly for intermittent sources like
              solar and wind......
            </p>
          </>
        ),
      },
    ],
  },
];
