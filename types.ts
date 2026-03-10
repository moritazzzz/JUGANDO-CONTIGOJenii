
export enum ThemeColor {
  SKY = 'Cielo',
  MINT = 'Menta',
  LAVENDER = 'Lavanda',
  PEACH = 'Durazno',
  ROSE = 'Rosa',
  AMBER = 'Ámbar',
  CYAN = 'Cian',
  FUCHSIA = 'Fucsia',
}

export enum AssistantVoice {
  FEMALE = 'Femenina',
  MALE = 'Masculina',
}

export enum FocusArea {
  ADAPTIVE_AUTONOMY = 'Área adaptativa y de autonomía',
  SENSORY_PERCEPTUAL = 'Área sensorial–perceptiva',
  SOCIOEMOTIONAL = 'Área socioemocional',
  COMMUNICATION_LANGUAGE = 'Área comunicativa y del lenguaje',
  COGNITIVE_ACADEMIC = 'Área cognitiva–académica',
}

export enum LearningStyle {
  VISUAL = 'Visual',
  AUDITORY = 'Auditivo',
  READING_WRITING = 'Lectura/Escritura',
  SOCIAL = 'Social',
  INDIVIDUAL = 'Individual',
}

export enum SyllabicLevel {
  PRESILABICO = 'Presilábico',
  SILABICO = 'Silábico',
  ALFABETICO = 'Alfabético',
}

export enum SpecialNeed {
  DYSLEXIA = 'Dislexia',
  PHONOLOGICAL = 'Fonológico',
  SEMANTIC = 'Semántico',
  PRAGMATIC = 'Pragmático',
  TEL = 'TEL (Trastorno Específico del Lenguaje)',
  AUTISM_SPECTRUM = 'Espectro Autista',
  ADHD = 'TDAH',
  MIXED = 'Trastorno Mixto',
  INTELLECTUAL_DISABILITY = 'Discapacidad Intelectual',
  OTHER = 'Otro',
}

export enum Difficulty {
  EASY = 'Fácil',
  MEDIUM = 'Medio',
  HARD = 'Difícil',
}

export enum LevelId {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard',
}

export enum FontSize {
  NORMAL = 'Normal',
  MEDIUM = 'Mediana',
  LARGE = 'Grande',
}

export interface SessionActivityRecord {
    instruction: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
    difficulty?: Difficulty;
}

export interface SessionRecord {
    startTime: string;
    endTime: string;
    activities: SessionActivityRecord[];
}

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: string;
}

export interface UserProfile {
  id: string;
  name: string;
  nickname: string;
  age: number;
  avatar: string;
  themeColor: ThemeColor;
  assistantVoice: AssistantVoice;
  focusAreas: FocusArea[];
  learningStyle: LearningStyle;
  specialNeedType: SpecialNeed;
  favoriteTopics: string[];
  supportStrategies: string[];
  level: SyllabicLevel;
  currentLevel: number;
  score: number;
  correctAnswersStreak: number;
  history: SessionRecord[];
  badges: string[];
  preferredDifficulty?: Difficulty;
  dailySessionDuration?: number;
  favoriteGameTypes?: string;
  fontSize?: FontSize;
  therapistName?: string;
  unlockedLevels: number[];
}

export interface TherapistReport {
  id: string;
  date: string;
  time: string;
  childId: string;
  childName: string;
  therapistName: string;
  levelWorked: Difficulty;
  activityPerformed: string;
  result: string;
  observations: string;
}

export enum GameState {
  WELCOME,
  PROFILE_SELECTION,
  PROFILE_SETUP,
  MANAGE_PROFILES,
  PREFERENCES,
  SESSION_REPORT,
  LOADING,
  ACTIVITY,
  FEEDBACK,
  SESSION_END,
  CREDITS,
  SESSION_HISTORY,
  LEVEL_MAP,
  THERAPIST_DASHBOARD,
}

export interface Activity {
  id: string;
  levelId: LevelId;
  instruction: string;
  options?: string[];
  correctAnswer: string;
  image?: string;
  wordWithGap?: string;
}

export enum AvatarExpression {
    NEUTRAL = 'neutral',
    HAPPY = 'happy',
    ENCOURAGING = 'encouraging',
}
