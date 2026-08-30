// ==================================================================
// 
// mathjax configuration:
// https://docs.mathjax.org/en/latest/options/index.html
// 
// loading extensions:
// https://docs.mathjax.org/en/latest/input/tex/extensions.html
// 
// list of extensions:
// https://docs.mathjax.org/en/latest/input/tex/extensions/index.html
// 
// 
// to include an extension
// 1. add component to window.Mathjax.loader.load = []
// 2. add extension it to window.Mathjax.tex.packages.[+] = []
//    ( to omit a component extension, add to [-] )
// 
// ==================================================================

window.MathJax = {
  startup: {
    typeset: true
  },
  options: {
    enableMenu: false
  },
  loader: {
    load: [
      // components load
      '[tex]/mathtools',
      '[tex]/tagformat',
      '[tex]/newcommand'
    ]
  },
  tex: {
    tags: 'ams',
    macros: {
      mathtt: ["\\class{mathcode}{\\mathtt{#1}}", 1]
    },
    packages: {
      '[+]': [
        // extension include
        'mathtools',
        'tagformat',
        'newcommand'
      ],
      '[-]': [
        // extension exclude
      ]
    },
  }
};