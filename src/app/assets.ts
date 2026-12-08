// Asset registry — all images imported here, referenced via ART.*
import heroScene from "../imports/site/image-1.webp";
import shield from "../imports/site/shield.webp";
import henry from "../imports/site/henry.webp";
import island from "../imports/site/island.webp";
import hamster from "../imports/site/hamster.webp";
import banner from "../imports/site/banner.webp";
import bridglyIcon from "../imports/bridgly/bridgly-icon.webp";
import bridgeScene from "../imports/site/bridge-scene.webp";

// Projects ~ About Me section art
import shield2 from "../imports/site/shield-2.webp";
import briefcaseIcon from "../imports/site/briefcase-icon.webp";
import bridglyIcon2 from "../imports/bridgly/bridgly-icon-2.webp";
import bridglyScene2 from "../imports/bridgly/bridgly-scene-2.webp";
import greenpathIcon from "../imports/greenpath/greenpath-icon.png";
import greenpathScene from "../imports/greenpath/greenpath-scene.png";
import studyflowIcon from "../imports/studyflow/studyflow-icon.png";
import studyflowScene from "../imports/studyflow/studyflow-scene.png";
import aboutHenry from "../imports/site/about-henry.webp";

// Bridgly case study art
import bridglyCoupleCloud from "../imports/bridgly/bridgly-couple-cloud.webp";
import iconBrokenHeart from "../imports/bridgly/icon-broken-heart.webp";
import iconClock from "../imports/bridgly/icon-clock.webp";
import iconCalendar from "../imports/bridgly/icon-calendar.webp";
import iconHeartChat from "../imports/bridgly/icon-heart-chat.webp";
import iconInterview from "../imports/bridgly/icon-interview.webp";
import iconSurvey from "../imports/bridgly/icon-survey.webp";
import iconCompetitive from "../imports/bridgly/icon-competitive.webp";
import bridglyOnboarding1 from "../imports/bridgly/bridgly-v2-onboarding-1.webp";
import bridglyOnboarding2 from "../imports/bridgly/bridgly-v2-onboarding-2.webp";
import bridglyOnboarding3 from "../imports/bridgly/bridgly-v2-onboarding-3.webp";
import bridglyOnboarding4 from "../imports/bridgly/bridgly-v2-onboarding-4.webp";
import bridglyHome from "../imports/bridgly/bridgly-v2-home.webp";
import bridglyChat from "../imports/bridgly/bridgly-v2-chat.webp";
import bridglyBlueprint from "../imports/bridgly/bridgly-v2-blueprint.webp";
import bridglyMoments from "../imports/bridgly/bridgly-v2-moments.webp";
import bridglyProfile from "../imports/bridgly/bridgly-v2-profile.webp";
import bridglyHomeProcess from "../imports/bridgly/bridgly-home-process.webp";
import bridglyDirections from "../imports/bridgly/bridgly-directions.webp";
import bridglyCover from "../imports/bridgly/bridgly-cover.webp";
import bridglyProblemTime from "../imports/bridgly/bridgly-problem-time.webp";
import bridglyWireframesV1 from "../imports/bridgly/bridgly-wireframes-v1.webp";
import greenpath01Welcome from "../imports/greenpath/greenpath-01-welcome.png";
import greenpath02Today from "../imports/greenpath/greenpath-02-today.png";
import greenpath03QuickLog from "../imports/greenpath/greenpath-03-quick-log.png";
import greenpath04Explore from "../imports/greenpath/greenpath-04-explore.png";
import greenpath05Challenges from "../imports/greenpath/greenpath-05-challenges.png";
import greenpath06ChallengeDetail from "../imports/greenpath/greenpath-06-challenge-detail.png";
import greenpath07Impact from "../imports/greenpath/greenpath-07-impact.png";
import greenpath08Profile from "../imports/greenpath/greenpath-08-profile.png";
import studyflow01Welcome from "../imports/studyflow/studyflow-01-welcome.png";
import studyflow02Today from "../imports/studyflow/studyflow-02-today.png";
import studyflow03TaskPicker from "../imports/studyflow/studyflow-03-task-picker.png";
import studyflow04Duration from "../imports/studyflow/studyflow-04-duration.png";
import studyflow05Focus from "../imports/studyflow/studyflow-05-focus.png";
import studyflow06Summary from "../imports/studyflow/studyflow-06-summary.png";
import studyflow07Tasks from "../imports/studyflow/studyflow-07-tasks.png";
import studyflow08Progress from "../imports/studyflow/studyflow-08-progress.png";
import studyflow09Settings from "../imports/studyflow/studyflow-09-settings.png";

// Resume
import resumePdf from "../imports/site/Resume-designer.pdf";

export const ART = {
  heroScene,
  shield,
  shield2,
  henry,
  island,
  hamster,
  banner,
  bridglyIcon,
  bridgeScene,
  briefcaseIcon,
  bridglyIcon2,
  bridglyScene2,
  greenpathIcon,
  greenpathScene,
  studyflowIcon,
  studyflowScene,
  aboutHenry,
  bridglyCoupleCloud,
  iconBrokenHeart,
  iconClock,
  iconCalendar,
  iconHeartChat,
  iconInterview,
  iconSurvey,
  iconCompetitive,
  bridglyOnboarding1,
  bridglyOnboarding2,
  bridglyOnboarding3,
  bridglyOnboarding4,
  bridglyHome,
  bridglyChat,
  bridglyBlueprint,
  bridglyMoments,
  bridglyProfile,
  bridglyHomeProcess,
  bridglyDirections,
  bridglyCover,
  bridglyProblemTime,
  bridglyWireframesV1,
  greenpath01Welcome,
  greenpath02Today,
  greenpath03QuickLog,
  greenpath04Explore,
  greenpath05Challenges,
  greenpath06ChallengeDetail,
  greenpath07Impact,
  greenpath08Profile,
  studyflow01Welcome,
  studyflow02Today,
  studyflow03TaskPicker,
  studyflow04Duration,
  studyflow05Focus,
  studyflow06Summary,
  studyflow07Tasks,
  studyflow08Progress,
  studyflow09Settings,
  resumePdf,
};

// Contact email used across the site
export const CONTACT_EMAIL = "henrywu0829@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/min-tzu-wu-7910851b4/";
const HAS_REAL_EMAIL = !CONTACT_EMAIL.toLowerCase().endsWith("@example.com");

export function openContact(subject?: string) {
  if (HAS_REAL_EMAIL) {
    const q = subject ? `?subject=${encodeURIComponent(subject)}` : "";
    window.location.href = `mailto:${CONTACT_EMAIL}${q}`;
  } else {
    window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer");
  }
}
