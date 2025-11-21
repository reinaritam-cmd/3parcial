
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/home",
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/home"
  },
  {
    "renderMode": 2,
    "route": "/parcial"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 774, hash: '083bab7577dbec0dc924d5213d362a343dd92e71d098be30bac83b2dd0251032', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1019, hash: '5ac15b92000f4a46ae3ae8bb15319db130ba14f6ee8a3463aa49fab5c8854953', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'parcial/index.html': {size: 6593, hash: '9793a79f2701134576664b1b72d86e8125efe371fa76aca841771a4e6ad7d205', text: () => import('./assets-chunks/parcial_index_html.mjs').then(m => m.default)},
    'home/index.html': {size: 6642, hash: '0c805733b52177deffee3f63e21b86794557fdd69aeef1be74fc127e760b82f8', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'styles-PFVWLYCV.css': {size: 259, hash: 'eW6v8wDzvjU', text: () => import('./assets-chunks/styles-PFVWLYCV_css.mjs').then(m => m.default)}
  },
};
