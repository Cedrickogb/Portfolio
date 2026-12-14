import type { Translated } from '@/i18n/lang';

/* Contenu de la landing MusicHopper, dans les deux langues du portfolio.
   Tout ce qui change à chaque version (numéro, fichiers, tailles) est dans
   RELEASE : pour une nouvelle release, il suffit de le mettre à jour. */

export const REPO_URL = 'https://github.com/Cedrickogb/MusicHopper';

export const RELEASE = {
  version: '2.0.1',
  tag: 'v2.0.1',
  files: {
    deb: { name: 'MusicHopper-2.0.1-amd64.deb', sizeMb: 93 },
    appImage: { name: 'MusicHopper-2.0.1-x86_64.AppImage', sizeMb: 132 },
    macArm: { name: 'MusicHopper-2.0.1-arm64.zip', sizeMb: 123 },
    macIntel: { name: 'MusicHopper-2.0.1-x64.zip', sizeMb: 127 },
    /* À renseigner quand l'installateur Windows sera dans la release, par ex.
       { name: 'MusicHopper-Setup-2.0.1.exe', sizeMb: 95 } */
    windows: null as null | { name: string; sizeMb: number },
  },
} as const;

export const downloadUrl = (file: string) => `${REPO_URL}/releases/download/${RELEASE.tag}/${file}`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const RELEASE_URL = `${REPO_URL}/releases/tag/${RELEASE.tag}`;

/** La commande à lancer une fois sur Mac (app non signée par Apple). */
export const MAC_COMMAND =
  'xattr -cr /Applications/MusicHopper.app && codesign --force --deep --sign - /Applications/MusicHopper.app';

type T = Translated<string>;
const t = (fr: string, en: string): T => ({ fr, en });

/** Le bandeau du hero : des « paroles » horodatées qui défilent. */
export const heroBand: Translated<string[]> = {
  fr: ['En rythme', 'Hors ligne', 'Sans compte', 'Sans pub'],
  en: ['In time', 'Offline', 'No account', 'No ads'],
};

/** La bande qui défile sous les captures. */
export const tickerWords = ['Linux', 'macOS', 'Windows', 'Lrclib', 'FLAC', 'MP3', 'M4A', 'OGG', 'WAV'];

/** Paroles inventées pour la carte animée de la section Paroles. */
export const demoLyrics: { time: string; line: T }[] = [
  { time: '00:19.50', line: t('La nuit déroule ses lignes', 'The night rolls out its lines') },
  { time: '00:26.00', line: t('Orange sanguine au bord des toits', 'Blood orange on the rooftops') },
  { time: '00:32.50', line: t('On danse au ralenti', 'We dance in slow motion') },
  { time: '00:39.00', line: t('Chaque mot tombe à son heure', 'Every word lands right on time') },
  { time: '00:45.50', line: t('Et la chanson se souvient de nous', 'And the song remembers us') },
];

export const copy = {
  meta: {
    title: t('MusicHopper — le lecteur de ta musique locale', 'MusicHopper — a player for the music on your computer'),
    description: t(
      'Lecteur de musique gratuit pour Linux, macOS et bientôt Windows. Il lit les morceaux de ton dossier et affiche leurs paroles synchronisées.',
      'A free music player for Linux, macOS and soon Windows. It plays the songs in your folder and shows their synced lyrics.',
    ),
  },
  ribbon: {
    text: t('Version 2.0.1 : fondu enchaîné, file d’attente, paroles hors ligne', 'Version 2.0.1: crossfade, play queue, offline lyrics'),
    link: t('Notes de version', 'Release notes'),
  },
  nav: {
    features: t('Fonctions', 'Features'),
    lyrics: t('Paroles', 'Lyrics'),
    download: t('Télécharger', 'Download'),
  },
  hero: {
    h1: t('MusicHopper, le lecteur de ta musique locale, avec les paroles synchronisées.', 'MusicHopper, a player for the music on your computer, with synced lyrics.'),
    line1: t('Ta musique,', 'Your music,'),
    lead: t(
      'MusicHopper lit les morceaux déjà sur ton ordinateur et affiche leurs paroles au fil de la chanson. Tu choisis un dossier, il s’occupe du reste.',
      'MusicHopper plays the songs already on your computer and shows their lyrics as the song goes. Pick a folder and it handles the rest.',
    ),
    github: t('Code source', 'Source code'),
    tabs: [
      { id: 'songs', label: t('Morceaux', 'Songs'), alt: t('La liste des morceaux, avec le morceau en cours mis en avant et sa progression.', 'The song list, with the current song highlighted and its progress.') },
      { id: 'albums', label: t('Albums', 'Albums'), alt: t('La grille des albums de la bibliothèque, avec leurs pochettes.', 'The library’s album grid, with their covers.') },
      { id: 'fullscreen-queue', label: t('Plein écran', 'Full screen'), alt: t('Le plein écran : la pochette à gauche qui se fond dans ses couleurs, la file d’attente à droite.', 'Full screen: the cover on the left fading into its colours, the queue on the right.') },
    ],
  },
  cta: {
    linux: t('Télécharger pour Linux', 'Download for Linux'),
    mac: t('Télécharger pour macOS', 'Download for macOS'),
    windows: t('Télécharger pour Windows', 'Download for Windows'),
    windowsSoon: t('Windows : bientôt', 'Windows: coming soon'),
    other: t('Voir les téléchargements', 'See downloads'),
    macHint: t('Mac Apple Silicon. Mac Intel : voir plus bas.', 'Apple Silicon Macs. Intel Macs: see below.'),
    linuxHint: t('Paquet .deb pour Ubuntu et Debian.', '.deb package for Ubuntu and Debian.'),
    allVersions: t('Autres systèmes', 'Other systems'),
  },
  features: {
    eyebrow: t('Fonctions', 'Features'),
    title: t('Pensé pour ceux qui gardent leurs fichiers', 'Built for people who keep their own files'),
    items: [
      {
        icon: 'lyrics',
        title: t('Paroles synchronisées', 'Synced lyrics'),
        text: t('Trouvées sur Lrclib, affichées ligne par ligne et gardées pour l’écoute hors ligne. Un clic sur une ligne t’amène à ce moment du morceau.', 'Found on Lrclib, shown line by line and kept for offline listening. Click a line to jump to that moment.'),
      },
      {
        icon: 'folder',
        title: t('Ton dossier, surveillé', 'Your folder, watched'),
        text: t('Ajoute ou supprime un fichier : il apparaît ou disparaît sans relancer l’app. Sous-dossiers compris.', 'Add or delete a file and it shows up or goes away without restarting. Sub-folders included.'),
      },
      {
        icon: 'queue',
        title: t('File d’attente', 'Play queue'),
        text: t('« Lire ensuite » ou « À la fin de la file » depuis n’importe quel morceau, puis la liste reprend où elle en était.', '“Play next” or “Add to end of queue” from any song, then the list picks up where it left off.'),
      },
      {
        icon: 'resume',
        title: t('Reprise au lancement', 'Picks up where you left off'),
        text: t('Le même morceau, à la même seconde, avec la même file d’attente.', 'The same song, at the same second, with the same queue.'),
      },
      {
        icon: 'keys',
        title: t('Touches multimédia', 'Media keys'),
        text: t('Lecture, pause et suivant depuis le clavier, le casque ou les commandes du système. L’app peut rester dans la zone de notification.', 'Play, pause and next from the keyboard, your headphones or the system controls. The app can stay in the tray.'),
      },
      {
        icon: 'palette',
        title: t('À ton image', 'Make it yours'),
        text: t('Couleur d’accent, lecteur en haut ou en bas, fond animé, fixe ou sobre.', 'Accent colour, player at the top or bottom, animated, still or plain background.'),
      },
    ],
  },
  lyrics: {
    eyebrow: t('Paroles', 'Lyrics'),
    title: t('Chaque mot à son heure', 'Every word right on time'),
    text: t(
      'La ligne chantée s’allume, les autres s’estompent. Les paroles sont enregistrées sur ton disque après la première écoute : elles restent là sans connexion.',
      'The line being sung lights up, the others fade. Lyrics are saved to your disk after the first listen, so they stay there without a connection.',
    ),
    privacy: t('Tu peux couper la recherche en ligne dans les réglages : rien n’est alors envoyé.', 'You can turn off online search in settings: nothing is sent then.'),
    alt: t('Stumblin’ de Iann Stone en plein écran : la pochette à gauche, les paroles synchronisées à droite (floutées).', 'Stumblin’ by Iann Stone in full screen: the cover on the left, synced lyrics on the right (blurred).'),
    note: t('Cautious — Cochise; celles de la carte sont inventées.', 'Cautious — Cochise; the ones in the card are made up.'),
  },
  crossfade: {
    eyebrow: t('Lecture', 'Playback'),
    title: t('Pas une seconde de silence', 'Not a second of silence'),
    text: t(
      'Le fondu enchaîné fait monter le morceau suivant pendant que l’autre s’éteint, sur 0 à 12 secondes. Il se coupe tout seul en mode répétition.',
      'Crossfade brings the next song in while the current one fades out, over 0 to 12 seconds. It turns itself off in repeat mode.',
    ),
    from: t('Morceau en cours', 'Current song'),
    to: t('Morceau suivant', 'Next song'),
  },
  specs: {
    eyebrow: t('Sous le capot', 'Under the hood'),
    title: t('Ton dossier, tes règles', 'Your folder, your rules'),
    rows: [
      { label: t('Version', 'Version'), value: t('2.0.1', '2.0.1') },
      { label: t('Systèmes', 'Systems'), value: t('Linux · macOS · Windows bientôt', 'Linux · macOS · Windows soon') },
      { label: t('Formats', 'Formats'), value: t('MP3 · FLAC · WAV · OGG · M4A · AAC', 'MP3 · FLAC · WAV · OGG · M4A · AAC') },
      { label: t('Paroles', 'Lyrics'), value: t('Lrclib, gardées hors ligne', 'Lrclib, kept offline') },
      { label: t('Compte', 'Account'), value: t('Aucun', 'None') },
      { label: t('Construit avec', 'Built with'), value: t('Electron · Vue 3', 'Electron · Vue 3') },
    ],
    alt: t('Les réglages de MusicHopper : dossier de musique, surveillance, réanalyse et statistiques de la bibliothèque.', 'MusicHopper settings: music folder, watching, rescan and library stats.'),
  },
  download: {
    eyebrow: t('Télécharger', 'Download'),
    title: t('Choisis ta version', 'Pick your version'),
    linux: {
      deb: t('Ubuntu, Debian et dérivées', 'Ubuntu, Debian and derivatives'),
      appImage: t('Toutes les distributions. Demande libfuse2.', 'Any distribution. Needs libfuse2.'),
    },
    mac: {
      arm: t('Apple Silicon (M1, M2, M3…)', 'Apple Silicon (M1, M2, M3…)'),
      intel: t('Mac Intel', 'Intel Macs'),
      noteTitle: t('Premier lancement sur Mac', 'First launch on a Mac'),
      note: t(
        'L’app n’est pas signée par Apple, donc macOS la bloque au début. Glisse MusicHopper.app dans Applications, puis lance une fois dans le Terminal :',
        'The app isn’t signed by Apple, so macOS blocks it at first. Drag MusicHopper.app to Applications, then run this once in Terminal:',
      ),
    },
    windows: {
      soon: t('L’installateur Windows arrive bientôt.', 'The Windows installer is coming soon.'),
      follow: t('Suivre les versions', 'Follow releases'),
    },
    copy: t('Copier', 'Copy'),
    copied: t('Copié', 'Copied'),
    all: t('Toutes les versions', 'All versions'),
  },
  final: {
    title: t('Prêt à écouter ?', 'Ready to listen?'),
    text: t('Gratuit, sans compte, et ta musique reste sur ton ordinateur.', 'Free, no account, and your music stays on your computer.'),
    play: t('Aller aux téléchargements', 'Go to downloads'),
  },
  footer: {
    by: t('Conçu et développé par', 'Designed and built by'),
    covers: t(
      'Les pochettes visibles dans les captures appartiennent à leurs artistes. Les paroles de la carte animée sont inventées pour la démo.',
      'Covers in the screenshots belong to their artists. The lyrics in the animated card are made up for the demo.',
    ),
    top: t('Haut de page', 'Back to top'),
  },
} as const;
