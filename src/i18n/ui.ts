/** Interface text. Both languages must have the same keys. */
export const ui = {
  en: {
    languageName: 'English',
    siteName: 'Ian Carroll',
    skipToContent: 'Skip to content',
    cv: 'CV',
    blog: 'Blog',
    readCv: 'Read my CV',
    latestPosts: 'Latest posts',
    notFound: {
      heading: 'Page not found',
      text: 'There is no page at this address.',
      homeLink: 'Go to the home page',
    },
    blogDescription: 'Blog posts by Ian Carroll, in English and Irish.',
    // \u00a0 is a space that does not break across lines.
    inLanguage: { en: 'in\u00a0English', ga: 'in\u00a0Irish' },
    cvHeading: 'Curriculum vitae',
    cvDescription: 'The education, teaching, research, publications, and presentations of Ian Carroll.',
    present: 'present',
    inProgress: 'In progress',
    sections: {
      education: 'Education',
      teaching: 'Teaching experience',
      research: 'Research experience',
      publications: 'Peer-reviewed publications',
      technology: 'Educational technology experience',
      volunteering: 'Volunteer experience',
      skills: 'Selected skills',
      certifications: 'Selected certifications and training',
      talks: 'Selected presentations and workshops',
      service: 'Professional service',
      associations: 'Professional associations',
      projects: 'Projects',
    },
    publicationTypes: {
      article: 'Article',
      book: 'Book',
      chapter: 'Chapter',
      proceedings: 'Proceedings',
      report: 'Report',
      thesis: 'Thesis',
    },
    status: {
      accepted: 'accepted',
      'in-press': 'in press',
    },
    talkTypes: {
      keynote: 'Keynote',
      invited: 'Invited talk',
      paper: 'Paper',
      poster: 'Poster',
      panel: 'Panel',
      workshop: 'Workshop',
    },
  },
  ga: {
    languageName: 'Gaeilge',
    siteName: 'Ian Carroll',
    skipToContent: 'Léim chuig an ábhar', // GA-REVIEW
    cv: 'CV', // GA-REVIEW
    blog: 'Blag', // GA-REVIEW
    readCv: 'Léigh mo CV', // GA-REVIEW
    latestPosts: 'Na postálacha is déanaí', // GA-REVIEW
    notFound: {
      heading: 'Níor aimsíodh an leathanach', // GA-REVIEW
      text: 'Níl aon leathanach ag an seoladh seo.', // GA-REVIEW
      homeLink: 'Téigh go dtí an leathanach baile', // GA-REVIEW
    },
    blogDescription: 'Postálacha blag le Ian Carroll, i nGaeilge agus i mBéarla.', // GA-REVIEW
    inLanguage: { en: 'i\u00a0mBéarla', ga: 'i\u00a0nGaeilge' }, // GA-REVIEW
    cvHeading: 'Curriculum vitae', // GA-REVIEW
    cvDescription: 'Oideachas, teagasc, taighde, foilseacháin agus cur i láthair Ian Carroll.', // GA-REVIEW
    present: 'i láthair', // GA-REVIEW
    inProgress: 'Idir lámha', // GA-REVIEW
    sections: {
      education: 'Oideachas', // GA-REVIEW
      teaching: 'Taithí teagaisc', // GA-REVIEW
      research: 'Taithí taighde', // GA-REVIEW
      publications: 'Foilseacháin phiarmheasúnaithe', // GA-REVIEW
      technology: 'Taithí ar theicneolaíocht oideachais', // GA-REVIEW
      volunteering: 'Obair dheonach', // GA-REVIEW
      skills: 'Scileanna roghnaithe', // GA-REVIEW
      certifications: 'Teastais agus oiliúint roghnaithe', // GA-REVIEW
      talks: 'Cur i láthair agus ceardlanna roghnaithe', // GA-REVIEW
      service: 'Seirbhís ghairmiúil', // GA-REVIEW
      associations: 'Cumainn ghairmiúla', // GA-REVIEW
      projects: 'Tionscadail', // GA-REVIEW
    },
    publicationTypes: {
      article: 'Alt', // GA-REVIEW
      book: 'Leabhar', // GA-REVIEW
      chapter: 'Caibidil', // GA-REVIEW
      proceedings: 'Imeachtaí', // GA-REVIEW
      report: 'Tuarascáil', // GA-REVIEW
      thesis: 'Tráchtas', // GA-REVIEW
    },
    status: {
      accepted: 'glactha', // GA-REVIEW
      'in-press': 'i gcló', // GA-REVIEW
    },
    talkTypes: {
      keynote: 'Príomhchaint', // GA-REVIEW
      invited: 'Caint ar cuireadh', // GA-REVIEW
      paper: 'Páipéar', // GA-REVIEW
      poster: 'Póstaer', // GA-REVIEW
      panel: 'Painéal', // GA-REVIEW
      workshop: 'Ceardlann', // GA-REVIEW
    },
  },
} as const;
