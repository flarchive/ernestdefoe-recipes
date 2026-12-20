import Routes from 'flarum/common/extenders/Routes';

export default [
  // The recipe directory. The page is its own chunk: only its visitors load it.
  new Routes().add('recipes', '/recipes', () => import('./components/RecipesPage').then(async (page) => (await page.loadCore(), page))),
];
