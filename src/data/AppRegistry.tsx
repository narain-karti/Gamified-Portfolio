import { lazy } from 'react';
import type { AppDefinition } from '@interfaces/types';

import iconCalculator from '@assets/icons/icon-calculator.png';
import iconPaint from '@assets/icons/icon-paint.png';
import iconClip from '@assets/icons/icon-clip.png';
import iconFile from 'pixelarticons/svg/file.svg';
import iconBug from 'pixelarticons/svg/bug.svg';
import iconTrophy from 'pixelarticons/svg/trophy.svg';
import iconTerminal from 'pixelarticons/svg/command.svg';
import iconBook from 'pixelarticons/svg/book-open.svg';
import iconCode from 'pixelarticons/svg/code.svg';
import iconGamepad from 'pixelarticons/svg/gamepad.svg';

import internetExploreIcon from '@assets/icons/icon-internet-explorer.png';
import folderFullIcon from '@assets/icons/icon-folder.png';
import computerIcon from '@assets/icons/icon-computer.png';
import recycleBinIcon from '@assets/icons/icon-recycle-bin.png';
import notepadIcon from '@assets/icons/icon-text-file.png';
import webcamIcon from '@assets/icons/icon-webcam.png';
import mensagerIcon from '@assets/icons/icon-messenger.png';
import welcomeIcon from '@assets/icons/icon_information.png';

const CalculatorApp = lazy(() => import('@features/Calculator/Calculator').then((m) => ({ default: m.CalculatorApp })));
const FileExplorer = lazy(() => import('@features/FileExplorer/FileExplorer').then((m) => ({ default: m.FileExplorer })));
const InternetExplorer = lazy(() => import('@features/InternetExplorer/InternetExplorer').then((m) => ({ default: m.InternetExplorer })));
const Notepad = lazy(() => import('@features/Notepad/Notepad').then((m) => ({ default: m.Notepad })));
const Welcome = lazy(() => import('@features/Welcome/Welcome').then((m) => ({ default: m.Welcome })));
const Paint = lazy(() => import('@features/Paint/Paint').then((m) => ({ default: m.Paint })));
const PDFViewer = lazy(() => import('@features/PDFViewer/PDFViewer').then((m) => ({ default: m.PDFViewer })));
const Messenger = lazy(() => import('@features/Messenger/Messenger').then((m) => ({ default: m.Messenger })));
const CameraApp = lazy(() => import('@features/Camera/Camera').then((m) => ({ default: m.CameraApp })));
const VirtualAssistantApp = lazy(() => import('@/features/VirtualAssistantApp/VirtualAssistantApp').then((m) => ({ default: m.VirtualAssistantApp })));
const FakeVirusPayload = lazy(() => import('@/features/FakePath/FakePath').then((m) => ({ default: m.FakePath })));
const ProjectsVault = lazy(() => import('@/features/ProjectsVault/ProjectsVault').then((m) => ({ default: m.ProjectsVault })));
const AwardsHall = lazy(() => import('@/features/AwardsHall/AwardsHall').then((m) => ({ default: m.AwardsHall })));
const DevLogs = lazy(() => import('@/features/DevLogs/DevLogs').then((m) => ({ default: m.DevLogs })));
const TerminalApp = lazy(() => import('@/features/Terminal/Terminal').then((m) => ({ default: m.TerminalApp })));
const HairlineLab = lazy(() => import('@/features/HairlineLab/HairlineLab').then((m) => ({ default: m.HairlineLab })));
const ResumeHub = lazy(() => import('@/features/ResumeHub/ResumeHub').then((m) => ({ default: m.ResumeHub })));
const ArcadeHub = lazy(() => import('@/features/Arcade/ArcadeHub').then((m) => ({ default: m.ArcadeHub })));

import { APP_IDS } from './appIds';
export { APP_IDS };

// eslint-disable-next-line react-refresh/only-export-components
export const AppRegistry: AppDefinition[] = [
  {
    id: APP_IDS.WELCOME,
    title: 'README.exe',
    icon: welcomeIcon,
    component: Welcome,
    defaultSize: { width: 760, height: 560 },
    system: true,
    visibility: { desktop: true, programs: true },
  },
  {
    id: APP_IDS.PROJECTS,
    title: 'Projects Vault',
    icon: folderFullIcon,
    component: ProjectsVault,
    defaultSize: { width: 840, height: 600 },
    system: true,
    visibility: { desktop: true, programs: true },
  },
  {
    id: APP_IDS.ARCADE,
    title: 'Pixel Arcade',
    icon: iconGamepad,
    component: () => <ArcadeHub compact />,
    defaultSize: { width: 860, height: 640 },
    system: true,
    visibility: { desktop: true, programs: true },
  },
  {
    id: APP_IDS.AWARDS,
    title: 'Awards Hall',
    icon: iconTrophy,
    component: AwardsHall,
    defaultSize: { width: 860, height: 600 },
    system: true,
    visibility: { desktop: true, programs: true },
  },
  {
    id: APP_IDS.LOGS,
    title: 'Dev Logs',
    icon: iconBook,
    component: () => <DevLogs />,
    defaultSize: { width: 820, height: 580 },
    system: true,
    visibility: { desktop: true, programs: true },
  },
  {
    id: APP_IDS.TERMINAL,
    title: 'Terminal',
    icon: iconTerminal,
    component: TerminalApp,
    defaultSize: { width: 680, height: 470 },
    system: true,
    visibility: { desktop: true, programs: true },
  },
  {
    id: APP_IDS.EXPLORER,
    title: 'NarainWeb',
    icon: internetExploreIcon,
    component: InternetExplorer,
    defaultSize: { width: 820, height: 590 },
    system: true,
    visibility: { desktop: true, programs: true },
  },
  {
    id: APP_IDS.HAIRLINE,
    title: 'Hairline Lab',
    icon: iconCode,
    component: HairlineLab,
    defaultSize: { width: 780, height: 560 },
    system: true,
    visibility: { desktop: true, programs: true },
  },
  {
    id: APP_IDS.RESUME,
    title: 'Resume Hub',
    icon: iconFile,
    component: ResumeHub,
    defaultSize: { width: 780, height: 580 },
    system: true,
    visibility: { desktop: true, programs: true },
  },
  {
    id: APP_IDS.MESSENGER,
    title: 'NarainChat',
    icon: mensagerIcon,
    component: Messenger,
    defaultSize: { width: 460, height: 540 },
    system: true,
    visibility: { desktop: true, programs: true },
  },
  {
    id: APP_IDS.COMPUTER,
    title: 'My Computer',
    icon: computerIcon,
    component: () => <FileExplorer folderId="desktop" />,
    defaultSize: { width: 520, height: 400 },
    system: true,
    visibility: { desktop: false, programs: false },
  },
  {
    id: APP_IDS.TRASH,
    title: 'Recycle Bin',
    icon: recycleBinIcon,
    component: () => <FileExplorer folderId="recycle_bin" />,
    defaultSize: { width: 420, height: 340 },
    system: true,
    visibility: { desktop: true, programs: false },
  },
  {
    id: APP_IDS.NOTEPAD,
    title: 'Notepad',
    icon: notepadIcon,
    component: Notepad,
    defaultSize: { width: 520, height: 400 },
    system: true,
    visibility: { desktop: false, programs: true },
  },
  {
    id: APP_IDS.CALCULATOR,
    title: 'Calculator',
    icon: iconCalculator,
    component: CalculatorApp,
    defaultSize: { width: 370, height: 420 },
    visibility: { desktop: false, programs: true },
  },
  {
    id: APP_IDS.PAINT,
    title: 'Paint',
    icon: iconPaint,
    component: Paint,
    defaultSize: { width: 600, height: 450 },
    system: true,
    visibility: { desktop: false, programs: true },
  },
  {
    id: APP_IDS.CAMERA,
    title: 'Camera',
    icon: webcamIcon,
    component: CameraApp,
    defaultSize: { width: 340, height: 480 },
    system: true,
    visibility: { desktop: false, programs: true },
  },
  {
    id: APP_IDS.ASSISTANT,
    title: 'K-Bot Helper',
    icon: iconClip,
    component: VirtualAssistantApp,
    defaultSize: { width: 300, height: 120 },
    system: true,
    visibility: { desktop: false, programs: true },
  },
  {
    id: APP_IDS.PDF_VIEWER,
    title: 'Dossier Reader',
    icon: iconFile,
    component: PDFViewer,
    defaultSize: { width: 640, height: 640 },
    system: true,
    visibility: { desktop: false, programs: false },
  },
  {
    id: APP_IDS.FAKEPATH,
    title: 'hallucination.exe',
    icon: iconBug,
    component: FakeVirusPayload,
    defaultSize: { width: 320, height: 210 },
    visibility: { desktop: false, programs: false },
  },
];
