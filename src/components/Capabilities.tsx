import { motion } from '../lib/motion';
import {
  Apple,
  Layers,
  Camera,
  Dumbbell,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Utensils,
  type LucideIcon,
} from 'lucide-react';

type CapabilityGroup = {
  title: string;
  eyebrow: string;
  icon: LucideIcon;
  summary: string;
  items: string[];
};

const groups: CapabilityGroup[] = [
  {
    title: 'Coach, chat & live calls',
    eyebrow: 'COACH',
    icon: Phone,
    summary: 'One coach can use your training, nutrition, progress and saved coaching context instead of treating every conversation like a blank slate.',
    items: [
      'AI text chat plus live two-way voice conversations.',
      'Premium members can start a coach call; optional coach-initiated calls can support workouts and review moments when enabled.',
      'A paid monthly subscription includes up to 300 live voice-coaching minutes per usage cycle, with individual calls capped at 15 minutes.',
      'Coach context can include today’s workout, meal plan, logged meals, recent performance, prior supported call summaries and useful saved preferences.',
      'A user-controlled coaching-intensity setting changes tone, directness, pacing and emotional intensity.',
    ],
  },
  {
    title: 'Training that records what you actually did',
    eyebrow: 'TRAINING',
    icon: Dumbbell,
    summary: 'The workout system is built around an executable weekly plan, not a one-off workout generator.',
    items: [
      'Weekly workout plans use your goals, experience level, available equipment, schedule, session duration and supplied constraints.',
      'Track sets, repetitions and load, with rest guidance and workout history.',
      'Full and partial workout completion can be recorded so the coach does not have to assume a session was all-or-nothing.',
      'Supported exercise swaps and workout-day changes can preserve the intended training target when plans need to change.',
      'Progression suggestions use logged performance and feedback; IZEM does not claim to measure bar speed or provide hands-on form supervision.',
    ],
  },
  {
    title: 'Nutrition, meal changes & grocery list',
    eyebrow: 'NUTRITION',
    icon: Utensils,
    summary: 'Meal planning is connected to the same profile as training and coaching.',
    items: [
      'Personalized meal plans use dietary preferences, allergies, meal count and calorie/macro targets.',
      'Meals can be logged and supported meals can be replaced or adjusted.',
      'A grocery list is generated from the active meal plan and stays in the nutrition workflow.',
      'Food-photo scans can estimate calories and macros; those values are estimates, not laboratory measurements.',
      'If you have an allergy or medical dietary requirement, ingredient labels and professional guidance still take priority over AI estimates.',
    ],
  },
  {
    title: 'Scans, progress & real history',
    eyebrow: 'PROGRESS',
    icon: Camera,
    summary: 'Visual tools add coaching context, while progress is grounded in data you actually log.',
    items: [
      'Food-photo scanning for calorie and macro estimates.',
      'Gym-equipment identification for general setup context and exercise ideas.',
      'Optional body-progress scans provide approximate visual baselines and trends, not medical measurements.',
      'Weight logging includes history/trend views, and the progress experience includes a current training streak.',
      'The coach can use recorded evidence such as completed training and logged nutrition instead of inventing progress that was never recorded.',
    ],
  },
  {
    title: 'Apple Health, only with separate permission',
    eyebrow: 'HEALTH CONTEXT',
    icon: Apple,
    summary: 'On supported iPhones, IZEM can read a bounded Apple Health overview after you separately choose to allow it.',
    items: [
      'Supported Health context includes steps/exercise minutes, sleep, workouts, resting heart rate, HRV and body mass when those data exist.',
      'Health access is read-only and permission-based; missing or denied data is not treated as a zero or a bad day.',
      'A minimized Health summary can support user-started text coaching and explicitly requested workout changes after separate consent. Voice calls do not receive Apple Health context.',
      'Apple Health is context for general fitness coaching, not diagnosis, treatment or emergency monitoring.',
    ],
  },
];

const truthNotes = [
  {
    icon: ShieldCheck,
    title: '7-day trial when eligible',
    text: 'The app reads the introductory offer from the storefront and only shows the free trial when the store confirms a zero-price one-week offer and that account is eligible.',
  },
  {
    icon: SlidersHorizontal,
    title: 'One test call when eligible',
    text: 'When offered during onboarding, an eligible non-subscriber can try one complimentary coach call. It is available once and capped at three connected minutes.',
  },
  {
    icon: Layers,
    title: 'One connected profile',
    text: 'Training, meals, progress, scans, chat and eligible calls can use the same profile so the coach has context instead of asking you to re-explain everything.',
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="editorial-section editorial-capabilities">
      <div className="editorial-container">
        <div className="editorial-capabilities-layout">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="editorial-section-heading"
          >
            <p className="editorial-eyebrow">CURRENT PRODUCT FACTS</p>
            <h2 className="editorial-title">
              Explore IZEM’s Coaching Features.
            </h2>
            <p className="editorial-intro">
              IZEM is available on the App Store for iPhone and on Google Play for Android. These product capabilities depend on platform and account eligibility; current purchase terms are shown in the app and storefront.
            </p>
          </motion.div>

          <div className="editorial-capability-rows">
            {groups.map((group, index) => {
              const Icon = group.icon;
              return (
                <details
                  key={group.title}
                  open={index === 0}
                  className="editorial-capability-row editorial-capability-disclosure"
                >
                  <summary className="editorial-capability-trigger">
                    <Icon size={20} aria-hidden="true" className="editorial-capability-icon" />
                    <h3 className="editorial-capability-title">{group.title}</h3>
                    <svg className="editorial-capability-toggle" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                      <path d="M5 12h14" />
                      <path className="editorial-capability-toggle-vertical" d="M12 5v14" />
                    </svg>
                  </summary>
                  <div className="editorial-capability-body">
                    <p className="editorial-eyebrow editorial-capability-label">
                      {group.eyebrow}
                    </p>
                    <p className="editorial-capability-summary">{group.summary}</p>
                    <ul className="editorial-capability-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </details>
              );
            })}
          </div>
        </div>

        <div className="editorial-product-notes">
          {truthNotes.map((note) => {
            const Icon = note.icon;
            return (
              <div key={note.title} className="editorial-product-note">
                <Icon size={18} aria-hidden="true" />
                <h3>{note.title}</h3>
                <p>{note.text}</p>
              </div>
            );
          })}
        </div>

        <div className="editorial-product-links">
          <a href="/izem-ai-fitness-coach/">Read the full product overview</a>
          <a href="/privacy-policy">Privacy & data controls</a>
          <a href="/terms">Safety & membership terms</a>
        </div>
      </div>
    </section>
  );
}
