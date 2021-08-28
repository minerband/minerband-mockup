"use strict";
(self["webpackChunk"] = self["webpackChunk"] || []).push([["homepage"],{

/***/ "./assets/js/pages/homepage.js":
/*!*************************************!*\
  !*** ./assets/js/pages/homepage.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var _vue_pages_homepage__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/vue/pages/homepage */ "./assets/vue/pages/homepage.vue");


(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_vue_pages_homepage__WEBPACK_IMPORTED_MODULE_1__.default).mount('#app');

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/layouts/footerLayout.vue?vue&type=script&lang=js":
/*!*************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/layouts/footerLayout.vue?vue&type=script&lang=js ***!
  \*************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: "footerLayout"
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/layouts/navbar.vue?vue&type=script&lang=js":
/*!*******************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/layouts/navbar.vue?vue&type=script&lang=js ***!
  \*******************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _headlessui_vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @headlessui/vue */ "./node_modules/@headlessui/vue/dist/headlessui.esm.js");
/* harmony import */ var _heroicons_vue_outline__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @heroicons/vue/outline */ "./node_modules/@heroicons/vue/outline/esm/index.js");


var navigation = [{
  name: 'Dashboard',
  href: '#',
  current: true
}, {
  name: 'Team',
  href: '#',
  current: false
}, {
  name: 'Projects',
  href: '#',
  current: false
}, {
  name: 'Calendar',
  href: '#',
  current: false
}];
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: 'navbar',
  components: {
    Disclosure: _headlessui_vue__WEBPACK_IMPORTED_MODULE_0__.Disclosure,
    DisclosureButton: _headlessui_vue__WEBPACK_IMPORTED_MODULE_0__.DisclosureButton,
    DisclosurePanel: _headlessui_vue__WEBPACK_IMPORTED_MODULE_0__.DisclosurePanel,
    Menu: _headlessui_vue__WEBPACK_IMPORTED_MODULE_0__.Menu,
    MenuButton: _headlessui_vue__WEBPACK_IMPORTED_MODULE_0__.MenuButton,
    MenuItem: _headlessui_vue__WEBPACK_IMPORTED_MODULE_0__.MenuItem,
    MenuItems: _headlessui_vue__WEBPACK_IMPORTED_MODULE_0__.MenuItems,
    BellIcon: _heroicons_vue_outline__WEBPACK_IMPORTED_MODULE_1__.BellIcon,
    MenuIcon: _heroicons_vue_outline__WEBPACK_IMPORTED_MODULE_1__.MenuIcon,
    XIcon: _heroicons_vue_outline__WEBPACK_IMPORTED_MODULE_1__.XIcon
  },
  setup: function setup() {
    return {
      navigation: navigation
    };
  }
}); //
// let myNav = document.getElementById('nav');
// let first_section = document.getElementById('first-section');
// window.onscroll = function () {
//   "use strict";
//   if (document.body.scrollTop >= 20 || document.documentElement.scrollTop >= 20) {
//     myNav.classList.add('bg-minerband');
//   } else {
//     myNav.classList.remove('bg-minerband')
//   }
// };

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/pages/homepage.vue?vue&type=script&lang=js":
/*!*******************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/pages/homepage.vue?vue&type=script&lang=js ***!
  \*******************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _layouts_navbar__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../layouts/navbar */ "./assets/vue/layouts/navbar.vue");
/* harmony import */ var _template_part_homepageMain__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../template-part/homepageMain */ "./assets/vue/template-part/homepageMain.vue");
/* harmony import */ var _template_part_homepageSoftwares__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../template-part/homepageSoftwares */ "./assets/vue/template-part/homepageSoftwares.vue");
/* harmony import */ var _template_part_homepageActus__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../template-part/homepageActus */ "./assets/vue/template-part/homepageActus.vue");
/* harmony import */ var _layouts_footerLayout__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../layouts/footerLayout */ "./assets/vue/layouts/footerLayout.vue");





/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: "homepage",
  components: {
    navbar: _layouts_navbar__WEBPACK_IMPORTED_MODULE_0__.default,
    homepageMain: _template_part_homepageMain__WEBPACK_IMPORTED_MODULE_1__.default,
    homepageSoftwares: _template_part_homepageSoftwares__WEBPACK_IMPORTED_MODULE_2__.default,
    homepageActus: _template_part_homepageActus__WEBPACK_IMPORTED_MODULE_3__.default,
    footerLayout: _layouts_footerLayout__WEBPACK_IMPORTED_MODULE_4__.default
  }
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageActus.vue?vue&type=script&lang=js":
/*!********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageActus.vue?vue&type=script&lang=js ***!
  \********************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: "homepageActus"
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageMain.vue?vue&type=script&lang=js":
/*!*******************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageMain.vue?vue&type=script&lang=js ***!
  \*******************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: "homepageMain"
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageSoftwares.vue?vue&type=script&lang=js":
/*!************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageSoftwares.vue?vue&type=script&lang=js ***!
  \************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  name: "homepageSoftwares"
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/layouts/footerLayout.vue?vue&type=template&id=ce87c17c&scoped=true":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/layouts/footerLayout.vue?vue&type=template&id=ce87c17c&scoped=true ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var _images_minerband_white_wordmark_svg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/images/minerband_white_wordmark.svg */ "./assets/images/minerband_white_wordmark.svg");



var _withId = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.withScopeId)("data-v-ce87c17c");

(0,vue__WEBPACK_IMPORTED_MODULE_0__.pushScopeId)("data-v-ce87c17c");

var _hoisted_1 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("svg", {
  "class": "wave-top",
  viewBox: "0 0 1439 147",
  version: "1.1",
  xmlns: "http://www.w3.org/2000/svg"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("g", {
  stroke: "none",
  "stroke-width": "1",
  fill: "none",
  "fill-rule": "evenodd"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("g", {
  transform: "translate(-1.000000, -14.000000)",
  "fill-rule": "nonzero"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("g", {
  "class": "wave",
  fill: "#f8fafc"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("path", {
  d: "M1440,84 C1383.555,64.3 1342.555,51.3 1317,45 C1259.5,30.824 1206.707,25.526 1169,22 C1129.711,18.326 1044.426,18.475 980,22 C954.25,23.409 922.25,26.742 884,32 C845.122,37.787 818.455,42.121 804,45 C776.833,50.41 728.136,61.77 713,65 C660.023,76.309 621.544,87.729 584,94 C517.525,105.104 484.525,106.438 429,108 C379.49,106.484 342.823,104.484 319,102 C278.571,97.783 231.737,88.736 205,84 C154.629,75.076 86.296,57.743 0,32 L0,0 L1440,0 L1440,84 Z"
})]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("g", {
  transform: "translate(1.000000, 15.000000)",
  fill: "#FFFFFF"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("g", {
  transform: "translate(719.500000, 68.500000) rotate(-180.000000) translate(-719.500000, -68.500000) "
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("path", {
  d: "M0,0 C90.7283404,0.927527913 147.912752,27.187927 291.910178,59.9119003 C387.908462,81.7278826 543.605069,89.334785 759,82.7326078 C469.336065,156.254352 216.336065,153.6679 0,74.9732496",
  opacity: "0.100000001"
}), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("path", {
  d: "M100,104.708498 C277.413333,72.2345949 426.147877,52.5246657 546.203633,45.5787101 C666.259389,38.6327546 810.524845,41.7979068 979,55.0741668 C931.069965,56.122511 810.303266,74.8455141 616.699903,111.243176 C423.096539,147.640838 250.863238,145.462612 100,104.708498 Z",
  opacity: "0.100000001"
}), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("path", {
  d: "M1046,51.6521276 C1130.83045,29.328812 1279.08318,17.607883 1439,40.1656806 L1439,120 C1271.17211,77.9435312 1140.17211,55.1609071 1046,51.6521276 Z",
  opacity: "0.200000003"
})])])])])], -1
/* HOISTED */
);

var _hoisted_2 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("section", {
  "class": "container mx-auto text-center py-6 mb-12"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("h2", {
  "class": "w-full my-2 text-5xl font-bold leading-tight text-center text-white"
}, " Un problème ? "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "w-full mb-4"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "h-1 mx-auto bg-white w-1/6 opacity-25 my-0 py-0 rounded-t"
})]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("h3", {
  "class": "my-4 text-3xl leading-tight"
}, " Nous tenons compte de tous les messages que vous nous envoyez ! "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "contact.html"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("button", {
  "class": "mx-auto lg:mx-0 hover:underline bg-white text-gray-800 font-bold rounded-full my-6 py-4 px-8 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 ease-in-out"
}, " Nous contacter ")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "text-left h-1/6 px-4 py-4 md:px-12 md:py-12 w-full"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "footer-1 py-8 sm:py-4"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "container mx-auto"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("span", {
  "class": "block mb-12 px-4 md:px-0"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("img", {
  alt: "",
  "class": "h-12",
  src: _images_minerband_white_wordmark_svg__WEBPACK_IMPORTED_MODULE_1__
})]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "sm:flex sm:flex-wrap sm:-mx-4 md:py-4 space-y-8 xl:space-y-0"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "px-4 sm:w-1/2 md:w-1/4 xl:w-1/6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("h4", {
  "class": "text-lg font-medium tracking-wider text-gray-500 mb-4 sm:mb-6"
}, "minerband"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("ul", {
  "class": "list-none footer-links border-b border-solid border-transparent font-light text-gray-300"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "A propos")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Branding")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Pricing")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Fonctionalités")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Connexion/Inscription")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Status des serveurs")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "CGU")])])]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "px-4 sm:w-1/2 md:w-1/4 xl:w-1/6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("h4", {
  "class": "text-lg font-medium tracking-wider text-gray-500 mb-4 sm:mb-6"
}, "Fonctionnalités"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("ul", {
  "class": "list-none footer-links border-b border-solid border-transparent font-light text-gray-300"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Calculatrice hash")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Comparaison hash")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Actualités")])])]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "px-4 sm:w-1/2 md:w-1/4 xl:w-1/6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("h4", {
  "class": "text-lg font-medium tracking-wider text-gray-500 mb-4 sm:mb-6"
}, "Développeurs"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("ul", {
  "class": "list-none footer-links border-b border-solid border-transparent font-light text-gray-300"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "APIs")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Programme bug hunter")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Développement commercial")])])]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "px-4 sm:w-1/2 md:w-1/4 xl:w-1/6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("h4", {
  "class": "text-lg font-medium tracking-wider text-gray-500 mb-4 sm:mb-6"
}, "Collections"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("ul", {
  "class": "list-none footer-links border-b border-solid border-transparent font-light text-gray-300"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Pools")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Coins")])])]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "px-4 sm:w-1/2 md:w-1/4 xl:w-1/6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("h4", {
  "class": "text-lg font-medium tracking-wider text-gray-500 mb-4 sm:mb-6"
}, "Contenu"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("ul", {
  "class": "list-none footer-links border-b border-solid border-transparent font-light text-gray-300"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Blog")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Aide")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Changelog")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Qui sommes-nous ?")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Contactez-nous")])])]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "px-4 sm:w-1/2 md:w-1/4 xl:w-1/6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("h4", {
  "class": "text-lg font-medium tracking-wider text-gray-500 mb-4 sm:mb-6"
}, "Autres liens"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("ul", {
  "class": "list-none footer-links border-b border-solid border-transparent font-light text-gray-300"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Partenaires")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "A quoi sert minerband ?")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Débuter dans le trading")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("li", {
  "class": "mb-2"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "/"
}, "Débuter dans le mining")])])])]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("hr", {
  "class": "mb-5 opacity-25"
}), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex flex-col"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("p", {
  "class": "font-light text-center text-gray-500"
}, " © 2021 minerband. Tous les droits sont réservés. "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex flex-row  align-middle space-x-8 text-2xl text-gray-500 justify-center mt-4"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "mailto:minerband@kellis.fr",
  target: "_blank"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("svg", {
  "class": "h-8 w-8 relative -top-1",
  fill: "currentColor",
  viewBox: "0 0 20 20",
  xmlns: "http://www.w3.org/2000/svg"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("path", {
  d: "M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"
}), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("path", {
  d: "M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"
})])]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "https://discord.gg/kMb3VeV",
  target: "_blank"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("svg", {
  "class": "w-6 h-6",
  fill: "currentColor",
  xmlns: "http://www.w3.org/2000/svg"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("path", {
  d: "M19.54 0c1.356 0 2.46 1.104 2.46 2.472v21.528l-2.58-2.28-1.452-1.344-1.536-1.428.636 2.22h-13.608c-1.356 0-2.46-1.104-2.46-2.472v-16.224c0-1.368 1.104-2.472 2.46-2.472h16.08zm-4.632 15.672c2.652-.084 3.672-1.824 3.672-1.824 0-3.864-1.728-6.996-1.728-6.996-1.728-1.296-3.372-1.26-3.372-1.26l-.168.192c2.04.624 2.988 1.524 2.988 1.524-1.248-.684-2.472-1.02-3.612-1.152-.864-.096-1.692-.072-2.424.024l-.204.024c-.42.036-1.44.192-2.724.756-.444.204-.708.348-.708.348s.996-.948 3.156-1.572l-.12-.144s-1.644-.036-3.372 1.26c0 0-1.728 3.132-1.728 6.996 0 0 1.008 1.74 3.66 1.824 0 0 .444-.54.804-.996-1.524-.456-2.1-1.416-2.1-1.416l.336.204.048.036.047.027.014.006.047.027c.3.168.6.3.876.408.492.192 1.08.384 1.764.516.9.168 1.956.228 3.108.012.564-.096 1.14-.264 1.74-.516.42-.156.888-.384 1.38-.708 0 0-.6.984-2.172 1.428.36.456.792.972.792.972zm-5.58-5.604c-.684 0-1.224.6-1.224 1.332 0 .732.552 1.332 1.224 1.332.684 0 1.224-.6 1.224-1.332.012-.732-.54-1.332-1.224-1.332zm4.38 0c-.684 0-1.224.6-1.224 1.332 0 .732.552 1.332 1.224 1.332.684 0 1.224-.6 1.224-1.332 0-.732-.54-1.332-1.224-1.332z"
})])]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "https://twitter.com/minerbandFR?lang=fr",
  target: "_blank"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("svg", {
  "class": "h-6 w-6",
  fill: "currentColor",
  viewBox: "0 0 24 24",
  xmlns: "http://www.w3.org/2000/svg"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("path", {
  d: "M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"
})])])])])])])])], -1
/* HOISTED */
);

(0,vue__WEBPACK_IMPORTED_MODULE_0__.popScopeId)();

var render = /*#__PURE__*/_withId(function (_ctx, _cache, $props, $setup, $data, $options) {
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)("div", null, [_hoisted_1, _hoisted_2]);
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/layouts/navbar.vue?vue&type=template&id=368b4e26":
/*!***********************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/layouts/navbar.vue?vue&type=template&id=368b4e26 ***!
  \***********************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var core_js_modules_es_function_name_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.function.name.js */ "./node_modules/core-js/modules/es.function.name.js");
/* harmony import */ var core_js_modules_es_function_name_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_function_name_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");


var _hoisted_1 = {
  "class": "max-w-7xl mx-auto px-2 sm:px-6 lg:px-8"
};
var _hoisted_2 = {
  "class": "relative flex items-center justify-between h-16"
};
var _hoisted_3 = {
  "class": "absolute inset-y-0 left-0 flex items-center sm:hidden"
};

var _hoisted_4 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("span", {
  "class": "sr-only"
}, "Open main menu", -1
/* HOISTED */
);

var _hoisted_5 = {
  "class": "flex-1 flex items-center justify-center sm:items-stretch sm:justify-start"
};

var _hoisted_6 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("div", {
  "class": "flex-shrink-0 flex items-center"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("img", {
  "class": "block lg:hidden h-8 w-auto",
  src: "https://tailwindui.com/img/logos/workflow-mark-indigo-500.svg",
  alt: "Workflow"
}), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("img", {
  "class": "hidden lg:block h-8 w-auto",
  src: "https://tailwindui.com/img/logos/workflow-logo-indigo-500-mark-white-text.svg",
  alt: "Workflow"
})], -1
/* HOISTED */
);

var _hoisted_7 = {
  "class": "hidden sm:block sm:ml-6"
};
var _hoisted_8 = {
  "class": "flex space-x-4"
};
var _hoisted_9 = {
  "class": "absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0"
};
var _hoisted_10 = {
  type: "button",
  "class": "bg-gray-800 p-1 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
};

var _hoisted_11 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("span", {
  "class": "sr-only"
}, "View notifications", -1
/* HOISTED */
);

var _hoisted_12 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("span", {
  "class": "sr-only"
}, "Open user menu", -1
/* HOISTED */
);

var _hoisted_13 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("img", {
  "class": "h-8 w-8 rounded-full",
  src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  alt: ""
}, null, -1
/* HOISTED */
);

var _hoisted_14 = {
  "class": "px-2 pt-2 pb-3 space-y-1"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _component_MenuIcon = (0,vue__WEBPACK_IMPORTED_MODULE_1__.resolveComponent)("MenuIcon");

  var _component_XIcon = (0,vue__WEBPACK_IMPORTED_MODULE_1__.resolveComponent)("XIcon");

  var _component_DisclosureButton = (0,vue__WEBPACK_IMPORTED_MODULE_1__.resolveComponent)("DisclosureButton");

  var _component_BellIcon = (0,vue__WEBPACK_IMPORTED_MODULE_1__.resolveComponent)("BellIcon");

  var _component_MenuButton = (0,vue__WEBPACK_IMPORTED_MODULE_1__.resolveComponent)("MenuButton");

  var _component_MenuItem = (0,vue__WEBPACK_IMPORTED_MODULE_1__.resolveComponent)("MenuItem");

  var _component_MenuItems = (0,vue__WEBPACK_IMPORTED_MODULE_1__.resolveComponent)("MenuItems");

  var _component_Menu = (0,vue__WEBPACK_IMPORTED_MODULE_1__.resolveComponent)("Menu");

  var _component_DisclosurePanel = (0,vue__WEBPACK_IMPORTED_MODULE_1__.resolveComponent)("DisclosurePanel");

  var _component_Disclosure = (0,vue__WEBPACK_IMPORTED_MODULE_1__.resolveComponent)("Disclosure");

  return (0,vue__WEBPACK_IMPORTED_MODULE_1__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createBlock)(_component_Disclosure, {
    as: "nav",
    "class": "fixed z-30 w-full transition duration-200",
    id: "nav"
  }, {
    "default": (0,vue__WEBPACK_IMPORTED_MODULE_1__.withCtx)(function (_ref) {
      var open = _ref.open;
      return [(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("div", _hoisted_1, [(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("div", _hoisted_2, [(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("div", _hoisted_3, [(0,vue__WEBPACK_IMPORTED_MODULE_1__.createCommentVNode)(" Mobile menu button"), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)(_component_DisclosureButton, {
        "class": "inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
      }, {
        "default": (0,vue__WEBPACK_IMPORTED_MODULE_1__.withCtx)(function () {
          return [_hoisted_4, !open ? ((0,vue__WEBPACK_IMPORTED_MODULE_1__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createBlock)(_component_MenuIcon, {
            key: 0,
            "class": "block h-6 w-6",
            "aria-hidden": "true"
          })) : ((0,vue__WEBPACK_IMPORTED_MODULE_1__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createBlock)(_component_XIcon, {
            key: 1,
            "class": "block h-6 w-6",
            "aria-hidden": "true"
          }))];
        }),
        _: 2
        /* DYNAMIC */

      }, 1024
      /* DYNAMIC_SLOTS */
      )]), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("div", _hoisted_5, [_hoisted_6, (0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("div", _hoisted_7, [(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("div", _hoisted_8, [((0,vue__WEBPACK_IMPORTED_MODULE_1__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createBlock)(vue__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_1__.renderList)($setup.navigation, function (item) {
        return (0,vue__WEBPACK_IMPORTED_MODULE_1__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createBlock)("a", {
          key: item.name,
          href: item.href,
          "class": [item.current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white', 'px-3 py-2 rounded-md text-sm font-medium'],
          "aria-current": item.current ? 'page' : undefined
        }, (0,vue__WEBPACK_IMPORTED_MODULE_1__.toDisplayString)(item.name), 11
        /* TEXT, CLASS, PROPS */
        , ["href", "aria-current"]);
      }), 128
      /* KEYED_FRAGMENT */
      ))])])]), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("div", _hoisted_9, [(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("button", _hoisted_10, [_hoisted_11, (0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)(_component_BellIcon, {
        "class": "h-6 w-6",
        "aria-hidden": "true"
      })]), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createCommentVNode)(" Profile dropdown "), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)(_component_Menu, {
        as: "div",
        "class": "ml-3 relative"
      }, {
        "default": (0,vue__WEBPACK_IMPORTED_MODULE_1__.withCtx)(function () {
          return [(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("div", null, [(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)(_component_MenuButton, {
            "class": "bg-gray-800 flex text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
          }, {
            "default": (0,vue__WEBPACK_IMPORTED_MODULE_1__.withCtx)(function () {
              return [_hoisted_12, _hoisted_13];
            }),
            _: 1
            /* STABLE */

          })]), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)(vue__WEBPACK_IMPORTED_MODULE_1__.Transition, {
            "enter-active-class": "transition ease-out duration-100",
            "enter-from-class": "transform opacity-0 scale-95",
            "enter-to-class": "transform opacity-100 scale-100",
            "leave-active-class": "transition ease-in duration-75",
            "leave-from-class": "transform opacity-100 scale-100",
            "leave-to-class": "transform opacity-0 scale-95"
          }, {
            "default": (0,vue__WEBPACK_IMPORTED_MODULE_1__.withCtx)(function () {
              return [(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)(_component_MenuItems, {
                "class": "origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none"
              }, {
                "default": (0,vue__WEBPACK_IMPORTED_MODULE_1__.withCtx)(function () {
                  return [(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)(_component_MenuItem, null, {
                    "default": (0,vue__WEBPACK_IMPORTED_MODULE_1__.withCtx)(function (_ref2) {
                      var active = _ref2.active;
                      return [(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("a", {
                        href: "#",
                        "class": [active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']
                      }, "Your Profile", 2
                      /* CLASS */
                      )];
                    }),
                    _: 1
                    /* STABLE */

                  }), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)(_component_MenuItem, null, {
                    "default": (0,vue__WEBPACK_IMPORTED_MODULE_1__.withCtx)(function (_ref3) {
                      var active = _ref3.active;
                      return [(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("a", {
                        href: "#",
                        "class": [active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']
                      }, "Settings", 2
                      /* CLASS */
                      )];
                    }),
                    _: 1
                    /* STABLE */

                  }), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)(_component_MenuItem, null, {
                    "default": (0,vue__WEBPACK_IMPORTED_MODULE_1__.withCtx)(function (_ref4) {
                      var active = _ref4.active;
                      return [(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("a", {
                        href: "#",
                        "class": [active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']
                      }, "Sign out", 2
                      /* CLASS */
                      )];
                    }),
                    _: 1
                    /* STABLE */

                  })];
                }),
                _: 1
                /* STABLE */

              })];
            }),
            _: 1
            /* STABLE */

          })];
        }),
        _: 1
        /* STABLE */

      })])])]), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)(_component_DisclosurePanel, {
        "class": "sm:hidden"
      }, {
        "default": (0,vue__WEBPACK_IMPORTED_MODULE_1__.withCtx)(function () {
          return [(0,vue__WEBPACK_IMPORTED_MODULE_1__.createVNode)("div", _hoisted_14, [((0,vue__WEBPACK_IMPORTED_MODULE_1__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createBlock)(vue__WEBPACK_IMPORTED_MODULE_1__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_1__.renderList)($setup.navigation, function (item) {
            return (0,vue__WEBPACK_IMPORTED_MODULE_1__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_1__.createBlock)("a", {
              key: item.name,
              href: item.href,
              "class": [item.current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white', 'block px-3 py-2 rounded-md text-base font-medium'],
              "aria-current": item.current ? 'page' : undefined
            }, (0,vue__WEBPACK_IMPORTED_MODULE_1__.toDisplayString)(item.name), 11
            /* TEXT, CLASS, PROPS */
            , ["href", "aria-current"]);
          }), 128
          /* KEYED_FRAGMENT */
          ))])];
        }),
        _: 1
        /* STABLE */

      })];
    }),
    _: 1
    /* STABLE */

  });
}

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/pages/homepage.vue?vue&type=template&id=31cd46f0&scoped=true":
/*!***********************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/pages/homepage.vue?vue&type=template&id=31cd46f0&scoped=true ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");


var _withId = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.withScopeId)("data-v-31cd46f0");

var render = /*#__PURE__*/_withId(function (_ctx, _cache, $props, $setup, $data, $options) {
  var _component_navbar = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("navbar");

  var _component_homepage_main = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("homepage-main");

  var _component_homepage_softwares = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("homepage-softwares");

  var _component_homepage_actus = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("homepage-actus");

  var _component_footer_layout = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)("footer-layout");

  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, [(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_navbar), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_homepage_main), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_homepage_softwares), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_homepage_actus), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_footer_layout)], 64
  /* STABLE_FRAGMENT */
  );
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageActus.vue?vue&type=template&id=612137f2&scoped=true":
/*!************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageActus.vue?vue&type=template&id=612137f2&scoped=true ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var _images_23c7ff1dfd4e681507472ef2adcc6b1b0a7956252f6a6fa44c852fb04015b2cb_jpg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/images/23c7ff1dfd4e681507472ef2adcc6b1b0a7956252f6a6fa44c852fb04015b2cb.jpg */ "./assets/images/23c7ff1dfd4e681507472ef2adcc6b1b0a7956252f6a6fa44c852fb04015b2cb.jpg");
/* harmony import */ var _images_b6b467179fe8c7000f3129a2f8b234afb99dc6d4f9dae2743314a10347ba8dae_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/images/b6b467179fe8c7000f3129a2f8b234afb99dc6d4f9dae2743314a10347ba8dae.jpg */ "./assets/images/b6b467179fe8c7000f3129a2f8b234afb99dc6d4f9dae2743314a10347ba8dae.jpg");
/* harmony import */ var _images_c29ba5eecb065f6537b2507c80d35ebb8f048f114a896d0f3189acfda25600b8_jpg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/images/c29ba5eecb065f6537b2507c80d35ebb8f048f114a896d0f3189acfda25600b8.jpg */ "./assets/images/c29ba5eecb065f6537b2507c80d35ebb8f048f114a896d0f3189acfda25600b8.jpg");





var _withId = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.withScopeId)("data-v-612137f2");

(0,vue__WEBPACK_IMPORTED_MODULE_0__.pushScopeId)("data-v-612137f2");

var _hoisted_1 = {
  "class": "bg-white border-b py-8"
};

var _hoisted_2 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "container mx-auto flex flex-wrap py-4"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("h2", {
  "class": "w-full my-2 text-5xl font-bold leading-tight text-center text-gray-800"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Dernières "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("span", {
  "class": "text-minerband-cyan"
}, "actualités")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "w-full mb-4"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "h-1 mx-auto gradient w-64 opacity-25 my-0 py-0 rounded-t"
})]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "w-full md:w-1/3 p-6 flex flex-col flex-grow flex-shrink"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "article.html"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex-1 bg-white rounded-t rounded-b-none overflow-hidden shadow"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("img", {
  src: _images_23c7ff1dfd4e681507472ef2adcc6b1b0a7956252f6a6fa44c852fb04015b2cb_jpg__WEBPACK_IMPORTED_MODULE_1__,
  alt: ""
})]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow py-6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex flex-wrap no-underline hover:no-underline"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("p", {
  "class": "w-full text-gray-600 text-xs md:text-sm px-6"
}, " Gagner de la crypto, Bitcoin "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "w-full font-bold text-xl text-gray-800 px-6"
}, " Gagne 10€ en Bitcoin "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("p", {
  "class": "text-gray-800 text-base px-6"
}, " Invite un ami à s'inscrire sur Minerband et vous deux allés recevoir gratuitement 10€ en Bitcoin quand vous allez acheter votre première carte graphique sur une de nos boutiques partenaires ! ")])]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow py-6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex flex-wrap no-underline hover:no-underline"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("p", {
  "class": "w-full text-gray-600 text-xs md:text-sm px-6"
}, " Lire la suite de l'article ")])])])]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "w-full md:w-1/3 p-6 flex flex-col flex-grow flex-shrink"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "article.html"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex-1 bg-white rounded-t rounded-b-none overflow-hidden shadow"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("img", {
  src: _images_b6b467179fe8c7000f3129a2f8b234afb99dc6d4f9dae2743314a10347ba8dae_jpg__WEBPACK_IMPORTED_MODULE_2__,
  alt: ""
})]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow py-6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex flex-wrap no-underline hover:no-underline"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("p", {
  "class": "w-full text-gray-600 text-xs md:text-sm px-6"
}, " News "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "w-full font-bold text-xl text-gray-800 px-6"
}, " PayPal lance sa propre crypto ! "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("p", {
  "class": "text-gray-800 text-base px-6"
}, " PayPal permettra désormais à ses utilisateurs au Royaume-Uni d'acheter, de vendre et de conserver des cryptos à partir de la semaine prochaine. Le post PayPal lance un service de crypto trading au Royaume-Uni est apparu en premier sur The Block. ")])]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow py-6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex flex-wrap no-underline hover:no-underline"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("p", {
  "class": "w-full text-gray-600 text-xs md:text-sm px-6"
}, " Lire la suite de l'article ")])])])]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "w-full md:w-1/3 p-6 flex flex-col flex-grow flex-shrink"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "article.html"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex-1 bg-white rounded-t rounded-b-none overflow-hidden shadow"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("img", {
  src: _images_c29ba5eecb065f6537b2507c80d35ebb8f048f114a896d0f3189acfda25600b8_jpg__WEBPACK_IMPORTED_MODULE_3__,
  alt: ""
})]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow py-6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex flex-wrap no-underline hover:no-underline"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("p", {
  "class": "w-full text-gray-600 text-xs md:text-sm px-6"
}, " Bitcoin, Ethereum "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "w-full font-bold text-xl text-gray-800 px-6"
}, " Bitcoin et Ethereum poursuivent leur récupération depuis le crash du marché de mai "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("p", {
  "class": "text-gray-800 text-base px-6"
}, " Les principales crypto-monnaies ont terminé la semaine en force, alors que les fondamentaux solides pour Bitcoin et Ethereum reviennent. ")])]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow py-6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex flex-wrap no-underline hover:no-underline"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("p", {
  "class": "w-full text-gray-600 text-xs md:text-sm px-6"
}, " Lire la suite de l'article ")])])])])], -1
/* HOISTED */
);

var _hoisted_3 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "justify-center flex"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "articles.html",
  "class": "bg-minerband text-white mx-auto lg:mx-0 hover:underline font-bold rounded-full my-6 py-4 px-8 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 ease-in-out"
}, " Parcourir tous les articles ")], -1
/* HOISTED */
);

(0,vue__WEBPACK_IMPORTED_MODULE_0__.popScopeId)();

var render = /*#__PURE__*/_withId(function (_ctx, _cache, $props, $setup, $data, $options) {
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)("section", _hoisted_1, [_hoisted_2, _hoisted_3]);
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageMain.vue?vue&type=template&id=2e82f832&scoped=true":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageMain.vue?vue&type=template&id=2e82f832&scoped=true ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var _images_cryptomining_svg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/images/cryptomining.svg */ "./assets/images/cryptomining.svg");



var _withId = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.withScopeId)("data-v-2e82f832");

(0,vue__WEBPACK_IMPORTED_MODULE_0__.pushScopeId)("data-v-2e82f832");

var _hoisted_1 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "pt-24",
  id: "first-section"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "container px-3 mx-auto flex flex-wrap flex-col md:flex-row items-center"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex flex-col w-full md:w-2/5 justify-center items-start text-center md:text-left"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("h1", {
  "class": "lowercase my-4 text-center w-full md:text-left text-6xl md:text-7xl font-bold leading-tight"
}, " Minerband "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("p", {
  "class": "leading-normal text-2xl mb-8"
}, " Calculer votre hash et informez vous sur les dernières nouveautés de la crypto ! "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "hash.html",
  "class": "mx-auto lg:mx-0 hover:underline bg-white text-gray-800 font-bold rounded-full my-6 py-4 px-8 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 ease-in-out"
}, " Calculer votre hash ")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)("Right Col"), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "w-full md:w-3/5 py-6 text-center"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("img", {
  "class": "w-full md:w-4/5 z-50",
  src: _images_cryptomining_svg__WEBPACK_IMPORTED_MODULE_1__,
  alt: "Cartes graphiques minant du Bitcoin"
})])])], -1
/* HOISTED */
);

var _hoisted_2 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "relative -mt-12 lg:-mt-24"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("svg", {
  viewBox: "0 0 1428 174",
  version: "1.1",
  xmlns: "http://www.w3.org/2000/svg"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("g", {
  stroke: "none",
  "stroke-width": "1",
  fill: "none",
  "fill-rule": "evenodd"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("g", {
  transform: "translate(-2.000000, 44.000000)",
  fill: "#FFFFFF",
  "fill-rule": "nonzero"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("path", {
  d: "M0,0 C90.7283404,0.927527913 147.912752,27.187927 291.910178,59.9119003 C387.908462,81.7278826 543.605069,89.334785 759,82.7326078 C469.336065,156.254352 216.336065,153.6679 0,74.9732496",
  opacity: "0.100000001"
}), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("path", {
  d: "M100,104.708498 C277.413333,72.2345949 426.147877,52.5246657 546.203633,45.5787101 C666.259389,38.6327546 810.524845,41.7979068 979,55.0741668 C931.069965,56.122511 810.303266,74.8455141 616.699903,111.243176 C423.096539,147.640838 250.863238,145.462612 100,104.708498 Z",
  opacity: "0.100000001"
}), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("path", {
  d: "M1046,51.6521276 C1130.83045,29.328812 1279.08318,17.607883 1439,40.1656806 L1439,120 C1271.17211,77.9435312 1140.17211,55.1609071 1046,51.6521276 Z",
  id: "Path-4",
  opacity: "0.200000003"
})]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("g", {
  transform: "translate(-4.000000, 76.000000)",
  fill: "#FFFFFF",
  "fill-rule": "nonzero"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("path", {
  d: "M0.457,34.035 C57.086,53.198 98.208,65.809 123.822,71.865 C181.454,85.495 234.295,90.29 272.033,93.459 C311.355,96.759 396.635,95.801 461.025,91.663 C486.76,90.01 518.727,86.372 556.926,80.752 C595.747,74.596 622.372,70.008 636.799,66.991 C663.913,61.324 712.501,49.503 727.605,46.128 C780.47,34.317 818.839,22.532 856.324,15.904 C922.689,4.169 955.676,2.522 1011.185,0.432 C1060.705,1.477 1097.39,3.129 1121.236,5.387 C1161.703,9.219 1208.621,17.821 1235.4,22.304 C1285.855,30.748 1354.351,47.432 1440.886,72.354 L1441.191,104.352 L1.121,104.031 L0.457,34.035 Z"
})])])])], -1
/* HOISTED */
);

(0,vue__WEBPACK_IMPORTED_MODULE_0__.popScopeId)();

var render = /*#__PURE__*/_withId(function (_ctx, _cache, $props, $setup, $data, $options) {
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, [_hoisted_1, _hoisted_2], 64
  /* STABLE_FRAGMENT */
  );
});

/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageSoftwares.vue?vue&type=template&id=1aa21dee&scoped=true":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageSoftwares.vue?vue&type=template&id=1aa21dee&scoped=true ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* binding */ render)
/* harmony export */ });
/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ "./node_modules/vue/dist/vue.esm-bundler.js");
/* harmony import */ var _images_undraw_Calculator_0evy_svg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/images/undraw_Calculator_0evy.svg */ "./assets/images/undraw_Calculator_0evy.svg");
/* harmony import */ var _images_undraw_split_testing_l1uw_svg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/images/undraw_split_testing_l1uw.svg */ "./assets/images/undraw_split_testing_l1uw.svg");




var _withId = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.withScopeId)("data-v-1aa21dee");

(0,vue__WEBPACK_IMPORTED_MODULE_0__.pushScopeId)("data-v-1aa21dee");

var _hoisted_1 = {
  "class": "bg-white border-b py-8"
};

var _hoisted_2 = /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "container max-w-5xl mx-auto m-8"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("h2", {
  "class": "w-full my-2 text-5xl font-bold leading-tight text-center text-gray-800"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(" Calculatrice "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("span", {
  "class": "text-minerband-cyan"
}, "hash")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "w-full mb-4"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "h-1 mx-auto gradient w-64 opacity-25 my-0 py-0 rounded-t"
})]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex flex-wrap"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "w-5/6 sm:w-1/2 p-6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("h3", {
  "class": "text-3xl text-gray-800 font-bold leading-none mb-3"
}, " Vérifiez "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("p", {
  "class": "text-gray-600 mb-8"
}, " Vérifiez les gains potentiels de votre matériel grâce à notre calculateur de hash mis à jour en temps réel "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "hash.html",
  "class": "bg-minerband text-white mx-auto lg:mx-0 hover:underline font-bold rounded-full my-6 py-4 px-8 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 ease-in-out"
}, " Calculer votre hash ")]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "w-full sm:w-1/2 p-6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("img", {
  src: _images_undraw_Calculator_0evy_svg__WEBPACK_IMPORTED_MODULE_1__,
  alt: "Calculatrice"
})])]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "flex flex-wrap flex-col-reverse sm:flex-row"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "w-full sm:w-1/2 p-6 mt-6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("img", {
  src: _images_undraw_split_testing_l1uw_svg__WEBPACK_IMPORTED_MODULE_2__,
  alt: "Comparaison"
})]), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "w-full sm:w-1/2 p-6 mt-6"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("div", {
  "class": "align-middle"
}, [/*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("h3", {
  "class": "text-3xl text-gray-800 font-bold leading-none mb-3"
}, " Comparez "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("p", {
  "class": "text-gray-600 mb-8"
}, " Comparez les gains potentiels de votre matériel avec d'autres composants "), /*#__PURE__*/(0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)("a", {
  href: "comparer.html",
  "class": "bg-minerband text-white mx-auto lg:mx-0 hover:underline font-bold rounded-full my-6 py-4 px-8 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 ease-in-out"
}, " Comparez votre matériel ")])])])], -1
/* HOISTED */
);

(0,vue__WEBPACK_IMPORTED_MODULE_0__.popScopeId)();

var render = /*#__PURE__*/_withId(function (_ctx, _cache, $props, $setup, $data, $options) {
  return (0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createBlock)("section", _hoisted_1, [_hoisted_2]);
});

/***/ }),

/***/ "./assets/vue/layouts/footerLayout.vue":
/*!*********************************************!*\
  !*** ./assets/vue/layouts/footerLayout.vue ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _footerLayout_vue_vue_type_template_id_ce87c17c_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./footerLayout.vue?vue&type=template&id=ce87c17c&scoped=true */ "./assets/vue/layouts/footerLayout.vue?vue&type=template&id=ce87c17c&scoped=true");
/* harmony import */ var _footerLayout_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./footerLayout.vue?vue&type=script&lang=js */ "./assets/vue/layouts/footerLayout.vue?vue&type=script&lang=js");



_footerLayout_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.render = _footerLayout_vue_vue_type_template_id_ce87c17c_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render
_footerLayout_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.__scopeId = "data-v-ce87c17c"
/* hot reload */
if (false) {}

_footerLayout_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.__file = "assets/vue/layouts/footerLayout.vue"

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_footerLayout_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default);

/***/ }),

/***/ "./assets/vue/layouts/navbar.vue":
/*!***************************************!*\
  !*** ./assets/vue/layouts/navbar.vue ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _navbar_vue_vue_type_template_id_368b4e26__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./navbar.vue?vue&type=template&id=368b4e26 */ "./assets/vue/layouts/navbar.vue?vue&type=template&id=368b4e26");
/* harmony import */ var _navbar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./navbar.vue?vue&type=script&lang=js */ "./assets/vue/layouts/navbar.vue?vue&type=script&lang=js");



_navbar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.render = _navbar_vue_vue_type_template_id_368b4e26__WEBPACK_IMPORTED_MODULE_0__.render
/* hot reload */
if (false) {}

_navbar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.__file = "assets/vue/layouts/navbar.vue"

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_navbar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default);

/***/ }),

/***/ "./assets/vue/pages/homepage.vue":
/*!***************************************!*\
  !*** ./assets/vue/pages/homepage.vue ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _homepage_vue_vue_type_template_id_31cd46f0_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./homepage.vue?vue&type=template&id=31cd46f0&scoped=true */ "./assets/vue/pages/homepage.vue?vue&type=template&id=31cd46f0&scoped=true");
/* harmony import */ var _homepage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./homepage.vue?vue&type=script&lang=js */ "./assets/vue/pages/homepage.vue?vue&type=script&lang=js");



_homepage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.render = _homepage_vue_vue_type_template_id_31cd46f0_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render
_homepage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.__scopeId = "data-v-31cd46f0"
/* hot reload */
if (false) {}

_homepage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.__file = "assets/vue/pages/homepage.vue"

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_homepage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default);

/***/ }),

/***/ "./assets/vue/template-part/homepageActus.vue":
/*!****************************************************!*\
  !*** ./assets/vue/template-part/homepageActus.vue ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _homepageActus_vue_vue_type_template_id_612137f2_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./homepageActus.vue?vue&type=template&id=612137f2&scoped=true */ "./assets/vue/template-part/homepageActus.vue?vue&type=template&id=612137f2&scoped=true");
/* harmony import */ var _homepageActus_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./homepageActus.vue?vue&type=script&lang=js */ "./assets/vue/template-part/homepageActus.vue?vue&type=script&lang=js");



_homepageActus_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.render = _homepageActus_vue_vue_type_template_id_612137f2_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render
_homepageActus_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.__scopeId = "data-v-612137f2"
/* hot reload */
if (false) {}

_homepageActus_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.__file = "assets/vue/template-part/homepageActus.vue"

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_homepageActus_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default);

/***/ }),

/***/ "./assets/vue/template-part/homepageMain.vue":
/*!***************************************************!*\
  !*** ./assets/vue/template-part/homepageMain.vue ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _homepageMain_vue_vue_type_template_id_2e82f832_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./homepageMain.vue?vue&type=template&id=2e82f832&scoped=true */ "./assets/vue/template-part/homepageMain.vue?vue&type=template&id=2e82f832&scoped=true");
/* harmony import */ var _homepageMain_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./homepageMain.vue?vue&type=script&lang=js */ "./assets/vue/template-part/homepageMain.vue?vue&type=script&lang=js");



_homepageMain_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.render = _homepageMain_vue_vue_type_template_id_2e82f832_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render
_homepageMain_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.__scopeId = "data-v-2e82f832"
/* hot reload */
if (false) {}

_homepageMain_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.__file = "assets/vue/template-part/homepageMain.vue"

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_homepageMain_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default);

/***/ }),

/***/ "./assets/vue/template-part/homepageSoftwares.vue":
/*!********************************************************!*\
  !*** ./assets/vue/template-part/homepageSoftwares.vue ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _homepageSoftwares_vue_vue_type_template_id_1aa21dee_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./homepageSoftwares.vue?vue&type=template&id=1aa21dee&scoped=true */ "./assets/vue/template-part/homepageSoftwares.vue?vue&type=template&id=1aa21dee&scoped=true");
/* harmony import */ var _homepageSoftwares_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./homepageSoftwares.vue?vue&type=script&lang=js */ "./assets/vue/template-part/homepageSoftwares.vue?vue&type=script&lang=js");



_homepageSoftwares_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.render = _homepageSoftwares_vue_vue_type_template_id_1aa21dee_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render
_homepageSoftwares_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.__scopeId = "data-v-1aa21dee"
/* hot reload */
if (false) {}

_homepageSoftwares_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default.__file = "assets/vue/template-part/homepageSoftwares.vue"

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_homepageSoftwares_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__.default);

/***/ }),

/***/ "./assets/vue/layouts/footerLayout.vue?vue&type=script&lang=js":
/*!*********************************************************************!*\
  !*** ./assets/vue/layouts/footerLayout.vue?vue&type=script&lang=js ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_footerLayout_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__.default)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_footerLayout_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./footerLayout.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/layouts/footerLayout.vue?vue&type=script&lang=js");
 

/***/ }),

/***/ "./assets/vue/layouts/navbar.vue?vue&type=script&lang=js":
/*!***************************************************************!*\
  !*** ./assets/vue/layouts/navbar.vue?vue&type=script&lang=js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_navbar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__.default)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_navbar_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./navbar.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/layouts/navbar.vue?vue&type=script&lang=js");
 

/***/ }),

/***/ "./assets/vue/pages/homepage.vue?vue&type=script&lang=js":
/*!***************************************************************!*\
  !*** ./assets/vue/pages/homepage.vue?vue&type=script&lang=js ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__.default)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepage_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./homepage.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/pages/homepage.vue?vue&type=script&lang=js");
 

/***/ }),

/***/ "./assets/vue/template-part/homepageActus.vue?vue&type=script&lang=js":
/*!****************************************************************************!*\
  !*** ./assets/vue/template-part/homepageActus.vue?vue&type=script&lang=js ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepageActus_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__.default)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepageActus_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./homepageActus.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageActus.vue?vue&type=script&lang=js");
 

/***/ }),

/***/ "./assets/vue/template-part/homepageMain.vue?vue&type=script&lang=js":
/*!***************************************************************************!*\
  !*** ./assets/vue/template-part/homepageMain.vue?vue&type=script&lang=js ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepageMain_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__.default)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepageMain_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./homepageMain.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageMain.vue?vue&type=script&lang=js");
 

/***/ }),

/***/ "./assets/vue/template-part/homepageSoftwares.vue?vue&type=script&lang=js":
/*!********************************************************************************!*\
  !*** ./assets/vue/template-part/homepageSoftwares.vue?vue&type=script&lang=js ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepageSoftwares_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__.default)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepageSoftwares_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./homepageSoftwares.vue?vue&type=script&lang=js */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageSoftwares.vue?vue&type=script&lang=js");
 

/***/ }),

/***/ "./assets/vue/layouts/footerLayout.vue?vue&type=template&id=ce87c17c&scoped=true":
/*!***************************************************************************************!*\
  !*** ./assets/vue/layouts/footerLayout.vue?vue&type=template&id=ce87c17c&scoped=true ***!
  \***************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_footerLayout_vue_vue_type_template_id_ce87c17c_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_footerLayout_vue_vue_type_template_id_ce87c17c_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./footerLayout.vue?vue&type=template&id=ce87c17c&scoped=true */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/layouts/footerLayout.vue?vue&type=template&id=ce87c17c&scoped=true");


/***/ }),

/***/ "./assets/vue/layouts/navbar.vue?vue&type=template&id=368b4e26":
/*!*********************************************************************!*\
  !*** ./assets/vue/layouts/navbar.vue?vue&type=template&id=368b4e26 ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_navbar_vue_vue_type_template_id_368b4e26__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_navbar_vue_vue_type_template_id_368b4e26__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./navbar.vue?vue&type=template&id=368b4e26 */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/layouts/navbar.vue?vue&type=template&id=368b4e26");


/***/ }),

/***/ "./assets/vue/pages/homepage.vue?vue&type=template&id=31cd46f0&scoped=true":
/*!*********************************************************************************!*\
  !*** ./assets/vue/pages/homepage.vue?vue&type=template&id=31cd46f0&scoped=true ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepage_vue_vue_type_template_id_31cd46f0_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepage_vue_vue_type_template_id_31cd46f0_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./homepage.vue?vue&type=template&id=31cd46f0&scoped=true */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/pages/homepage.vue?vue&type=template&id=31cd46f0&scoped=true");


/***/ }),

/***/ "./assets/vue/template-part/homepageActus.vue?vue&type=template&id=612137f2&scoped=true":
/*!**********************************************************************************************!*\
  !*** ./assets/vue/template-part/homepageActus.vue?vue&type=template&id=612137f2&scoped=true ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepageActus_vue_vue_type_template_id_612137f2_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepageActus_vue_vue_type_template_id_612137f2_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./homepageActus.vue?vue&type=template&id=612137f2&scoped=true */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageActus.vue?vue&type=template&id=612137f2&scoped=true");


/***/ }),

/***/ "./assets/vue/template-part/homepageMain.vue?vue&type=template&id=2e82f832&scoped=true":
/*!*********************************************************************************************!*\
  !*** ./assets/vue/template-part/homepageMain.vue?vue&type=template&id=2e82f832&scoped=true ***!
  \*********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepageMain_vue_vue_type_template_id_2e82f832_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepageMain_vue_vue_type_template_id_2e82f832_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./homepageMain.vue?vue&type=template&id=2e82f832&scoped=true */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageMain.vue?vue&type=template&id=2e82f832&scoped=true");


/***/ }),

/***/ "./assets/vue/template-part/homepageSoftwares.vue?vue&type=template&id=1aa21dee&scoped=true":
/*!**************************************************************************************************!*\
  !*** ./assets/vue/template-part/homepageSoftwares.vue?vue&type=template&id=1aa21dee&scoped=true ***!
  \**************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "render": () => (/* reexport safe */ _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepageSoftwares_vue_vue_type_template_id_1aa21dee_scoped_true__WEBPACK_IMPORTED_MODULE_0__.render)
/* harmony export */ });
/* harmony import */ var _node_modules_babel_loader_lib_index_js_clonedRuleSet_1_use_0_node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_0_use_0_homepageSoftwares_vue_vue_type_template_id_1aa21dee_scoped_true__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./homepageSoftwares.vue?vue&type=template&id=1aa21dee&scoped=true */ "./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use[0]!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./assets/vue/template-part/homepageSoftwares.vue?vue&type=template&id=1aa21dee&scoped=true");


/***/ }),

/***/ "./assets/images/23c7ff1dfd4e681507472ef2adcc6b1b0a7956252f6a6fa44c852fb04015b2cb.jpg":
/*!********************************************************************************************!*\
  !*** ./assets/images/23c7ff1dfd4e681507472ef2adcc6b1b0a7956252f6a6fa44c852fb04015b2cb.jpg ***!
  \********************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "images/23c7ff1dfd4e681507472ef2adcc6b1b0a7956252f6a6fa44c852fb04015b2cb.b7735ef3.jpg";

/***/ }),

/***/ "./assets/images/b6b467179fe8c7000f3129a2f8b234afb99dc6d4f9dae2743314a10347ba8dae.jpg":
/*!********************************************************************************************!*\
  !*** ./assets/images/b6b467179fe8c7000f3129a2f8b234afb99dc6d4f9dae2743314a10347ba8dae.jpg ***!
  \********************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "images/b6b467179fe8c7000f3129a2f8b234afb99dc6d4f9dae2743314a10347ba8dae.bb351a68.jpg";

/***/ }),

/***/ "./assets/images/c29ba5eecb065f6537b2507c80d35ebb8f048f114a896d0f3189acfda25600b8.jpg":
/*!********************************************************************************************!*\
  !*** ./assets/images/c29ba5eecb065f6537b2507c80d35ebb8f048f114a896d0f3189acfda25600b8.jpg ***!
  \********************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "images/c29ba5eecb065f6537b2507c80d35ebb8f048f114a896d0f3189acfda25600b8.468916af.jpg";

/***/ }),

/***/ "./assets/images/cryptomining.svg":
/*!****************************************!*\
  !*** ./assets/images/cryptomining.svg ***!
  \****************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "images/cryptomining.62baba56.svg";

/***/ }),

/***/ "./assets/images/minerband_white_wordmark.svg":
/*!****************************************************!*\
  !*** ./assets/images/minerband_white_wordmark.svg ***!
  \****************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "images/minerband_white_wordmark.388a8956.svg";

/***/ }),

/***/ "./assets/images/undraw_Calculator_0evy.svg":
/*!**************************************************!*\
  !*** ./assets/images/undraw_Calculator_0evy.svg ***!
  \**************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "images/undraw_Calculator_0evy.2fd866ee.svg";

/***/ }),

/***/ "./assets/images/undraw_split_testing_l1uw.svg":
/*!*****************************************************!*\
  !*** ./assets/images/undraw_split_testing_l1uw.svg ***!
  \*****************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "images/undraw_split_testing_l1uw.ed89c5e0.svg";

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendors-node_modules_headlessui_vue_dist_headlessui_esm_js-node_modules_heroicons_vue_outline-a373b7"], () => (__webpack_exec__("./assets/js/pages/homepage.js")));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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O0FBQ1Y7QUFDTDtBQUNwRCwrRUFBYSxHQUFHLDZFQUFNO0FBQ3RCO0FBQ0EsSUFBSSxLQUFVLEVBQUUsRUFZZjs7QUFFRCwrRUFBYTs7QUFFYixpRUFBZTs7Ozs7Ozs7Ozs7Ozs7OztBQ3JCa0U7QUFDdEI7QUFDTDtBQUN0RCxpRkFBYSxHQUFHLDJGQUFNO0FBQ3RCLG9GQUFnQjtBQUNoQjtBQUNBLElBQUksS0FBVSxFQUFFLEVBWWY7O0FBRUQsaUZBQWE7O0FBRWIsaUVBQWU7Ozs7Ozs7Ozs7Ozs7Ozs7QUN0QnVFO0FBQ3RCO0FBQ0w7QUFDM0Qsc0ZBQWEsR0FBRyxnR0FBTTtBQUN0Qix5RkFBZ0I7QUFDaEI7QUFDQSxJQUFJLEtBQVUsRUFBRSxFQVlmOztBQUVELHNGQUFhOztBQUViLGlFQUFlOzs7Ozs7Ozs7Ozs7Ozs7O0FDdEJzRTtBQUN0QjtBQUNMO0FBQzFELHFGQUFhLEdBQUcsK0ZBQU07QUFDdEIsd0ZBQWdCO0FBQ2hCO0FBQ0EsSUFBSSxLQUFVLEVBQUUsRUFZZjs7QUFFRCxxRkFBYTs7QUFFYixpRUFBZTs7Ozs7Ozs7Ozs7Ozs7OztBQ3RCMkU7QUFDdEI7QUFDTDtBQUMvRCwwRkFBYSxHQUFHLG9HQUFNO0FBQ3RCLDZGQUFnQjtBQUNoQjtBQUNBLElBQUksS0FBVSxFQUFFLEVBWWY7O0FBRUQsMEZBQWE7O0FBRWIsaUVBQWU7Ozs7Ozs7Ozs7Ozs7OztBQ3RCa007Ozs7Ozs7Ozs7Ozs7OztBQ0FOOzs7Ozs7Ozs7Ozs7Ozs7QUNBRTs7Ozs7Ozs7Ozs7Ozs7O0FDQUs7Ozs7Ozs7Ozs7Ozs7OztBQ0FEOzs7Ozs7Ozs7Ozs7Ozs7QUNBSyIsInNvdXJjZXMiOlsid2VicGFjazovLy8uL2Fzc2V0cy9qcy9wYWdlcy9ob21lcGFnZS5qcyIsIndlYnBhY2s6Ly8vLi9hc3NldHMvdnVlL2xheW91dHMvZm9vdGVyTGF5b3V0LnZ1ZSIsIndlYnBhY2s6Ly8vLi9hc3NldHMvdnVlL2xheW91dHMvbmF2YmFyLnZ1ZSIsIndlYnBhY2s6Ly8vLi9hc3NldHMvdnVlL3BhZ2VzL2hvbWVwYWdlLnZ1ZSIsIndlYnBhY2s6Ly8vLi9hc3NldHMvdnVlL3RlbXBsYXRlLXBhcnQvaG9tZXBhZ2VBY3R1cy52dWUiLCJ3ZWJwYWNrOi8vLy4vYXNzZXRzL3Z1ZS90ZW1wbGF0ZS1wYXJ0L2hvbWVwYWdlTWFpbi52dWUiLCJ3ZWJwYWNrOi8vLy4vYXNzZXRzL3Z1ZS90ZW1wbGF0ZS1wYXJ0L2hvbWVwYWdlU29mdHdhcmVzLnZ1ZSIsIndlYnBhY2s6Ly8vLi9hc3NldHMvdnVlL2xheW91dHMvZm9vdGVyTGF5b3V0LnZ1ZT80Y2ViIiwid2VicGFjazovLy8uL2Fzc2V0cy92dWUvbGF5b3V0cy9uYXZiYXIudnVlPzEzYTIiLCJ3ZWJwYWNrOi8vLy4vYXNzZXRzL3Z1ZS9wYWdlcy9ob21lcGFnZS52dWU/ZWNlMSIsIndlYnBhY2s6Ly8vLi9hc3NldHMvdnVlL3RlbXBsYXRlLXBhcnQvaG9tZXBhZ2VBY3R1cy52dWU/OTk3MCIsIndlYnBhY2s6Ly8vLi9hc3NldHMvdnVlL3RlbXBsYXRlLXBhcnQvaG9tZXBhZ2VNYWluLnZ1ZT9jZTE0Iiwid2VicGFjazovLy8uL2Fzc2V0cy92dWUvdGVtcGxhdGUtcGFydC9ob21lcGFnZVNvZnR3YXJlcy52dWU/NGVlNSIsIndlYnBhY2s6Ly8vLi9hc3NldHMvdnVlL2xheW91dHMvZm9vdGVyTGF5b3V0LnZ1ZT9lNThjIiwid2VicGFjazovLy8uL2Fzc2V0cy92dWUvbGF5b3V0cy9uYXZiYXIudnVlP2MwOTAiLCJ3ZWJwYWNrOi8vLy4vYXNzZXRzL3Z1ZS9wYWdlcy9ob21lcGFnZS52dWU/NTgxNiIsIndlYnBhY2s6Ly8vLi9hc3NldHMvdnVlL3RlbXBsYXRlLXBhcnQvaG9tZXBhZ2VBY3R1cy52dWU/Y2MwYiIsIndlYnBhY2s6Ly8vLi9hc3NldHMvdnVlL3RlbXBsYXRlLXBhcnQvaG9tZXBhZ2VNYWluLnZ1ZT9kODA0Iiwid2VicGFjazovLy8uL2Fzc2V0cy92dWUvdGVtcGxhdGUtcGFydC9ob21lcGFnZVNvZnR3YXJlcy52dWU/YTQzYiIsIndlYnBhY2s6Ly8vLi9hc3NldHMvdnVlL2xheW91dHMvZm9vdGVyTGF5b3V0LnZ1ZT9kNDgxIiwid2VicGFjazovLy8uL2Fzc2V0cy92dWUvbGF5b3V0cy9uYXZiYXIudnVlPzUwODIiLCJ3ZWJwYWNrOi8vLy4vYXNzZXRzL3Z1ZS9wYWdlcy9ob21lcGFnZS52dWU/MWJkYiIsIndlYnBhY2s6Ly8vLi9hc3NldHMvdnVlL3RlbXBsYXRlLXBhcnQvaG9tZXBhZ2VBY3R1cy52dWU/NWY1NSIsIndlYnBhY2s6Ly8vLi9hc3NldHMvdnVlL3RlbXBsYXRlLXBhcnQvaG9tZXBhZ2VNYWluLnZ1ZT9iMTM1Iiwid2VicGFjazovLy8uL2Fzc2V0cy92dWUvdGVtcGxhdGUtcGFydC9ob21lcGFnZVNvZnR3YXJlcy52dWU/MjE5NiJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge2NyZWF0ZUFwcH0gZnJvbSBcInZ1ZVwiO1xyXG5pbXBvcnQgaG9tZXBhZ2UgZnJvbSBcIkAvdnVlL3BhZ2VzL2hvbWVwYWdlXCI7XHJcblxyXG5jcmVhdGVBcHAoaG9tZXBhZ2UpLm1vdW50KCcjYXBwJylcclxuIiwiPHRlbXBsYXRlPlxyXG4gIDxkaXY+XHJcbiAgICA8c3ZnIGNsYXNzPVwid2F2ZS10b3BcIiB2aWV3Qm94PVwiMCAwIDE0MzkgMTQ3XCIgdmVyc2lvbj1cIjEuMVwiIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIlxyXG4gICAgPlxyXG4gICAgICA8ZyBzdHJva2U9XCJub25lXCIgc3Ryb2tlLXdpZHRoPVwiMVwiIGZpbGw9XCJub25lXCIgZmlsbC1ydWxlPVwiZXZlbm9kZFwiPlxyXG4gICAgICAgIDxnIHRyYW5zZm9ybT1cInRyYW5zbGF0ZSgtMS4wMDAwMDAsIC0xNC4wMDAwMDApXCIgZmlsbC1ydWxlPVwibm9uemVyb1wiPlxyXG4gICAgICAgICAgPGcgY2xhc3M9XCJ3YXZlXCIgZmlsbD1cIiNmOGZhZmNcIj5cclxuICAgICAgICAgICAgPHBhdGhcclxuICAgICAgICAgICAgICAgIGQ9XCJNMTQ0MCw4NCBDMTM4My41NTUsNjQuMyAxMzQyLjU1NSw1MS4zIDEzMTcsNDUgQzEyNTkuNSwzMC44MjQgMTIwNi43MDcsMjUuNTI2IDExNjksMjIgQzExMjkuNzExLDE4LjMyNiAxMDQ0LjQyNiwxOC40NzUgOTgwLDIyIEM5NTQuMjUsMjMuNDA5IDkyMi4yNSwyNi43NDIgODg0LDMyIEM4NDUuMTIyLDM3Ljc4NyA4MTguNDU1LDQyLjEyMSA4MDQsNDUgQzc3Ni44MzMsNTAuNDEgNzI4LjEzNiw2MS43NyA3MTMsNjUgQzY2MC4wMjMsNzYuMzA5IDYyMS41NDQsODcuNzI5IDU4NCw5NCBDNTE3LjUyNSwxMDUuMTA0IDQ4NC41MjUsMTA2LjQzOCA0MjksMTA4IEMzNzkuNDksMTA2LjQ4NCAzNDIuODIzLDEwNC40ODQgMzE5LDEwMiBDMjc4LjU3MSw5Ny43ODMgMjMxLjczNyw4OC43MzYgMjA1LDg0IEMxNTQuNjI5LDc1LjA3NiA4Ni4yOTYsNTcuNzQzIDAsMzIgTDAsMCBMMTQ0MCwwIEwxNDQwLDg0IFpcIlxyXG4gICAgICAgICAgICA+PC9wYXRoPlxyXG4gICAgICAgICAgPC9nPlxyXG4gICAgICAgICAgPGcgdHJhbnNmb3JtPVwidHJhbnNsYXRlKDEuMDAwMDAwLCAxNS4wMDAwMDApXCIgZmlsbD1cIiNGRkZGRkZcIj5cclxuICAgICAgICAgICAgPGcgdHJhbnNmb3JtPVwidHJhbnNsYXRlKDcxOS41MDAwMDAsIDY4LjUwMDAwMCkgcm90YXRlKC0xODAuMDAwMDAwKSB0cmFuc2xhdGUoLTcxOS41MDAwMDAsIC02OC41MDAwMDApIFwiPlxyXG4gICAgICAgICAgICAgIDxwYXRoXHJcbiAgICAgICAgICAgICAgICAgIGQ9XCJNMCwwIEM5MC43MjgzNDA0LDAuOTI3NTI3OTEzIDE0Ny45MTI3NTIsMjcuMTg3OTI3IDI5MS45MTAxNzgsNTkuOTExOTAwMyBDMzg3LjkwODQ2Miw4MS43Mjc4ODI2IDU0My42MDUwNjksODkuMzM0Nzg1IDc1OSw4Mi43MzI2MDc4IEM0NjkuMzM2MDY1LDE1Ni4yNTQzNTIgMjE2LjMzNjA2NSwxNTMuNjY3OSAwLDc0Ljk3MzI0OTZcIlxyXG4gICAgICAgICAgICAgICAgICBvcGFjaXR5PVwiMC4xMDAwMDAwMDFcIj48L3BhdGg+XHJcbiAgICAgICAgICAgICAgPHBhdGhcclxuICAgICAgICAgICAgICAgICAgZD1cIk0xMDAsMTA0LjcwODQ5OCBDMjc3LjQxMzMzMyw3Mi4yMzQ1OTQ5IDQyNi4xNDc4NzcsNTIuNTI0NjY1NyA1NDYuMjAzNjMzLDQ1LjU3ODcxMDEgQzY2Ni4yNTkzODksMzguNjMyNzU0NiA4MTAuNTI0ODQ1LDQxLjc5NzkwNjggOTc5LDU1LjA3NDE2NjggQzkzMS4wNjk5NjUsNTYuMTIyNTExIDgxMC4zMDMyNjYsNzQuODQ1NTE0MSA2MTYuNjk5OTAzLDExMS4yNDMxNzYgQzQyMy4wOTY1MzksMTQ3LjY0MDgzOCAyNTAuODYzMjM4LDE0NS40NjI2MTIgMTAwLDEwNC43MDg0OTggWlwiXHJcbiAgICAgICAgICAgICAgICAgIG9wYWNpdHk9XCIwLjEwMDAwMDAwMVwiXHJcbiAgICAgICAgICAgICAgPjwvcGF0aD5cclxuICAgICAgICAgICAgICA8cGF0aFxyXG4gICAgICAgICAgICAgICAgICBkPVwiTTEwNDYsNTEuNjUyMTI3NiBDMTEzMC44MzA0NSwyOS4zMjg4MTIgMTI3OS4wODMxOCwxNy42MDc4ODMgMTQzOSw0MC4xNjU2ODA2IEwxNDM5LDEyMCBDMTI3MS4xNzIxMSw3Ny45NDM1MzEyIDExNDAuMTcyMTEsNTUuMTYwOTA3MSAxMDQ2LDUxLjY1MjEyNzYgWlwiXHJcbiAgICAgICAgICAgICAgICAgIG9wYWNpdHk9XCIwLjIwMDAwMDAwM1wiPjwvcGF0aD5cclxuICAgICAgICAgICAgPC9nPlxyXG4gICAgICAgICAgPC9nPlxyXG4gICAgICAgIDwvZz5cclxuICAgICAgPC9nPlxyXG4gICAgPC9zdmc+XHJcbiAgICA8c2VjdGlvbiBjbGFzcz1cImNvbnRhaW5lciBteC1hdXRvIHRleHQtY2VudGVyIHB5LTYgbWItMTJcIj5cclxuICAgICAgPGgyIGNsYXNzPVwidy1mdWxsIG15LTIgdGV4dC01eGwgZm9udC1ib2xkIGxlYWRpbmctdGlnaHQgdGV4dC1jZW50ZXIgdGV4dC13aGl0ZVwiPlxyXG4gICAgICAgIFVuIHByb2Jsw6htZSA/XHJcbiAgICAgIDwvaDI+XHJcbiAgICAgIDxkaXYgY2xhc3M9XCJ3LWZ1bGwgbWItNFwiPlxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJoLTEgbXgtYXV0byBiZy13aGl0ZSB3LTEvNiBvcGFjaXR5LTI1IG15LTAgcHktMCByb3VuZGVkLXRcIj48L2Rpdj5cclxuICAgICAgPC9kaXY+XHJcbiAgICAgIDxoMyBjbGFzcz1cIm15LTQgdGV4dC0zeGwgbGVhZGluZy10aWdodFwiPlxyXG4gICAgICAgIE5vdXMgdGVub25zIGNvbXB0ZSBkZSB0b3VzIGxlcyBtZXNzYWdlcyBxdWUgdm91cyBub3VzIGVudm95ZXogIVxyXG4gICAgICA8L2gzPlxyXG4gICAgICA8YSBocmVmPVwiY29udGFjdC5odG1sXCI+XHJcbiAgICAgICAgPGJ1dHRvblxyXG4gICAgICAgICAgICBjbGFzcz1cIm14LWF1dG8gbGc6bXgtMCBob3Zlcjp1bmRlcmxpbmUgYmctd2hpdGUgdGV4dC1ncmF5LTgwMCBmb250LWJvbGQgcm91bmRlZC1mdWxsIG15LTYgcHktNCBweC04IHNoYWRvdy1sZyBmb2N1czpvdXRsaW5lLW5vbmUgZm9jdXM6c2hhZG93LW91dGxpbmUgdHJhbnNmb3JtIHRyYW5zaXRpb24gaG92ZXI6c2NhbGUtMTA1IGR1cmF0aW9uLTMwMCBlYXNlLWluLW91dFwiPlxyXG4gICAgICAgICAgTm91cyBjb250YWN0ZXJcclxuICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgPC9hPlxyXG5cclxuXHJcbiAgICAgIDxkaXYgY2xhc3M9XCJ0ZXh0LWxlZnQgaC0xLzYgcHgtNCBweS00IG1kOnB4LTEyIG1kOnB5LTEyIHctZnVsbFwiPlxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJmb290ZXItMSBweS04IHNtOnB5LTRcIj5cclxuXHJcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29udGFpbmVyIG14LWF1dG9cIj5cclxuICAgICAgICA8c3BhbiBjbGFzcz1cImJsb2NrIG1iLTEyIHB4LTQgbWQ6cHgtMFwiPlxyXG4gICAgICAgICAgPGltZyBhbHQ9XCJcIiBjbGFzcz1cImgtMTJcIiBzcmM9XCJAL2ltYWdlcy9taW5lcmJhbmRfd2hpdGVfd29yZG1hcmsuc3ZnXCIvPlxyXG4gICAgICAgIDwvc3Bhbj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNtOmZsZXggc206ZmxleC13cmFwIHNtOi1teC00IG1kOnB5LTQgc3BhY2UteS04IHhsOnNwYWNlLXktMFwiPlxyXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJweC00IHNtOnctMS8yIG1kOnctMS80IHhsOnctMS82XCI+XHJcbiAgICAgICAgICAgICAgICA8aDQgY2xhc3M9XCJ0ZXh0LWxnIGZvbnQtbWVkaXVtIHRyYWNraW5nLXdpZGVyIHRleHQtZ3JheS01MDAgbWItNCBzbTptYi02XCI+bWluZXJiYW5kPC9oND5cclxuICAgICAgICAgICAgICAgIDx1bCBjbGFzcz1cImxpc3Qtbm9uZSBmb290ZXItbGlua3MgYm9yZGVyLWIgYm9yZGVyLXNvbGlkIGJvcmRlci10cmFuc3BhcmVudCBmb250LWxpZ2h0IHRleHQtZ3JheS0zMDBcIj5cclxuICAgICAgICAgICAgICAgICAgPGxpIGNsYXNzPVwibWItMlwiPlxyXG4gICAgICAgICAgICAgICAgICAgIDxhIGhyZWY9XCIvXCI+QSBwcm9wb3M8L2E+XHJcbiAgICAgICAgICAgICAgICAgIDwvbGk+XHJcbiAgICAgICAgICAgICAgICAgIDxsaSBjbGFzcz1cIm1iLTJcIj5cclxuICAgICAgICAgICAgICAgICAgICA8YSBocmVmPVwiL1wiPkJyYW5kaW5nPC9hPlxyXG4gICAgICAgICAgICAgICAgICA8L2xpPlxyXG4gICAgICAgICAgICAgICAgICA8bGkgY2xhc3M9XCJtYi0yXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPGEgaHJlZj1cIi9cIj5QcmljaW5nPC9hPlxyXG4gICAgICAgICAgICAgICAgICA8L2xpPlxyXG4gICAgICAgICAgICAgICAgICA8bGkgY2xhc3M9XCJtYi0yXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPGEgaHJlZj1cIi9cIj5Gb25jdGlvbmFsaXTDqXM8L2E+XHJcbiAgICAgICAgICAgICAgICAgIDwvbGk+XHJcbiAgICAgICAgICAgICAgICAgIDxsaSBjbGFzcz1cIm1iLTJcIj5cclxuICAgICAgICAgICAgICAgICAgICA8YSBocmVmPVwiL1wiPkNvbm5leGlvbi9JbnNjcmlwdGlvbjwvYT5cclxuICAgICAgICAgICAgICAgICAgPC9saT5cclxuICAgICAgICAgICAgICAgICAgPGxpIGNsYXNzPVwibWItMlwiPlxyXG4gICAgICAgICAgICAgICAgICAgIDxhIGhyZWY9XCIvXCI+U3RhdHVzIGRlcyBzZXJ2ZXVyczwvYT5cclxuICAgICAgICAgICAgICAgICAgPC9saT5cclxuICAgICAgICAgICAgICAgICAgPGxpIGNsYXNzPVwibWItMlwiPlxyXG4gICAgICAgICAgICAgICAgICAgIDxhIGhyZWY9XCIvXCI+Q0dVPC9hPlxyXG4gICAgICAgICAgICAgICAgICA8L2xpPlxyXG4gICAgICAgICAgICAgICAgPC91bD5cclxuICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHgtNCBzbTp3LTEvMiBtZDp3LTEvNCB4bDp3LTEvNlwiPlxyXG4gICAgICAgICAgICAgICAgPGg0IGNsYXNzPVwidGV4dC1sZyBmb250LW1lZGl1bSB0cmFja2luZy13aWRlciB0ZXh0LWdyYXktNTAwIG1iLTQgc206bWItNlwiPkZvbmN0aW9ubmFsaXTDqXM8L2g0PlxyXG4gICAgICAgICAgICAgICAgPHVsIGNsYXNzPVwibGlzdC1ub25lIGZvb3Rlci1saW5rcyBib3JkZXItYiBib3JkZXItc29saWQgYm9yZGVyLXRyYW5zcGFyZW50IGZvbnQtbGlnaHQgdGV4dC1ncmF5LTMwMFwiPlxyXG4gICAgICAgICAgICAgICAgICA8bGkgY2xhc3M9XCJtYi0yXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPGEgaHJlZj1cIi9cIj5DYWxjdWxhdHJpY2UgaGFzaDwvYT5cclxuICAgICAgICAgICAgICAgICAgPC9saT5cclxuICAgICAgICAgICAgICAgICAgPGxpIGNsYXNzPVwibWItMlwiPlxyXG4gICAgICAgICAgICAgICAgICAgIDxhIGhyZWY9XCIvXCI+Q29tcGFyYWlzb24gaGFzaDwvYT5cclxuICAgICAgICAgICAgICAgICAgPC9saT5cclxuICAgICAgICAgICAgICAgICAgPGxpIGNsYXNzPVwibWItMlwiPlxyXG4gICAgICAgICAgICAgICAgICAgIDxhIGhyZWY9XCIvXCI+QWN0dWFsaXTDqXM8L2E+XHJcbiAgICAgICAgICAgICAgICAgIDwvbGk+XHJcbiAgICAgICAgICAgICAgICA8L3VsPlxyXG4gICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJweC00IHNtOnctMS8yIG1kOnctMS80IHhsOnctMS82XCI+XHJcbiAgICAgICAgICAgICAgICA8aDQgY2xhc3M9XCJ0ZXh0LWxnIGZvbnQtbWVkaXVtIHRyYWNraW5nLXdpZGVyIHRleHQtZ3JheS01MDAgbWItNCBzbTptYi02XCI+RMOpdmVsb3BwZXVyczwvaDQ+XHJcbiAgICAgICAgICAgICAgICA8dWwgY2xhc3M9XCJsaXN0LW5vbmUgZm9vdGVyLWxpbmtzIGJvcmRlci1iIGJvcmRlci1zb2xpZCBib3JkZXItdHJhbnNwYXJlbnQgZm9udC1saWdodCB0ZXh0LWdyYXktMzAwXCI+XHJcbiAgICAgICAgICAgICAgICAgIDxsaSBjbGFzcz1cIm1iLTJcIj5cclxuICAgICAgICAgICAgICAgICAgICA8YSBocmVmPVwiL1wiPkFQSXM8L2E+XHJcbiAgICAgICAgICAgICAgICAgIDwvbGk+XHJcbiAgICAgICAgICAgICAgICAgIDxsaSBjbGFzcz1cIm1iLTJcIj5cclxuICAgICAgICAgICAgICAgICAgICA8YSBocmVmPVwiL1wiPlByb2dyYW1tZSBidWcgaHVudGVyPC9hPlxyXG4gICAgICAgICAgICAgICAgICA8L2xpPlxyXG4gICAgICAgICAgICAgICAgICA8bGkgY2xhc3M9XCJtYi0yXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPGEgaHJlZj1cIi9cIj5Ew6l2ZWxvcHBlbWVudCBjb21tZXJjaWFsPC9hPlxyXG4gICAgICAgICAgICAgICAgICA8L2xpPlxyXG4gICAgICAgICAgICAgICAgPC91bD5cclxuICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHgtNCBzbTp3LTEvMiBtZDp3LTEvNCB4bDp3LTEvNlwiPlxyXG4gICAgICAgICAgICAgICAgPGg0IGNsYXNzPVwidGV4dC1sZyBmb250LW1lZGl1bSB0cmFja2luZy13aWRlciB0ZXh0LWdyYXktNTAwIG1iLTQgc206bWItNlwiPkNvbGxlY3Rpb25zPC9oND5cclxuICAgICAgICAgICAgICAgIDx1bCBjbGFzcz1cImxpc3Qtbm9uZSBmb290ZXItbGlua3MgYm9yZGVyLWIgYm9yZGVyLXNvbGlkIGJvcmRlci10cmFuc3BhcmVudCBmb250LWxpZ2h0IHRleHQtZ3JheS0zMDBcIj5cclxuICAgICAgICAgICAgICAgICAgPGxpIGNsYXNzPVwibWItMlwiPlxyXG4gICAgICAgICAgICAgICAgICAgIDxhIGhyZWY9XCIvXCI+UG9vbHM8L2E+XHJcbiAgICAgICAgICAgICAgICAgIDwvbGk+XHJcbiAgICAgICAgICAgICAgICAgIDxsaSBjbGFzcz1cIm1iLTJcIj5cclxuICAgICAgICAgICAgICAgICAgICA8YSBocmVmPVwiL1wiPkNvaW5zPC9hPlxyXG4gICAgICAgICAgICAgICAgICA8L2xpPlxyXG4gICAgICAgICAgICAgICAgPC91bD5cclxuICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHgtNCBzbTp3LTEvMiBtZDp3LTEvNCB4bDp3LTEvNlwiPlxyXG4gICAgICAgICAgICAgICAgPGg0IGNsYXNzPVwidGV4dC1sZyBmb250LW1lZGl1bSB0cmFja2luZy13aWRlciB0ZXh0LWdyYXktNTAwIG1iLTQgc206bWItNlwiPkNvbnRlbnU8L2g0PlxyXG4gICAgICAgICAgICAgICAgPHVsIGNsYXNzPVwibGlzdC1ub25lIGZvb3Rlci1saW5rcyBib3JkZXItYiBib3JkZXItc29saWQgYm9yZGVyLXRyYW5zcGFyZW50IGZvbnQtbGlnaHQgdGV4dC1ncmF5LTMwMFwiPlxyXG4gICAgICAgICAgICAgICAgICA8bGkgY2xhc3M9XCJtYi0yXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPGEgaHJlZj1cIi9cIj5CbG9nPC9hPlxyXG4gICAgICAgICAgICAgICAgICA8L2xpPlxyXG4gICAgICAgICAgICAgICAgICA8bGkgY2xhc3M9XCJtYi0yXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPGEgaHJlZj1cIi9cIj5BaWRlPC9hPlxyXG4gICAgICAgICAgICAgICAgICA8L2xpPlxyXG4gICAgICAgICAgICAgICAgICA8bGkgY2xhc3M9XCJtYi0yXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPGEgaHJlZj1cIi9cIj5DaGFuZ2Vsb2c8L2E+XHJcbiAgICAgICAgICAgICAgICAgIDwvbGk+XHJcbiAgICAgICAgICAgICAgICAgIDxsaSBjbGFzcz1cIm1iLTJcIj5cclxuICAgICAgICAgICAgICAgICAgICA8YSBocmVmPVwiL1wiPlF1aSBzb21tZXMtbm91cyA/PC9hPlxyXG4gICAgICAgICAgICAgICAgICA8L2xpPlxyXG4gICAgICAgICAgICAgICAgICA8bGkgY2xhc3M9XCJtYi0yXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPGEgaHJlZj1cIi9cIj5Db250YWN0ZXotbm91czwvYT5cclxuICAgICAgICAgICAgICAgICAgPC9saT5cclxuICAgICAgICAgICAgICAgIDwvdWw+XHJcbiAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInB4LTQgc206dy0xLzIgbWQ6dy0xLzQgeGw6dy0xLzZcIj5cclxuICAgICAgICAgICAgICAgIDxoNCBjbGFzcz1cInRleHQtbGcgZm9udC1tZWRpdW0gdHJhY2tpbmctd2lkZXIgdGV4dC1ncmF5LTUwMCBtYi00IHNtOm1iLTZcIj5BdXRyZXMgbGllbnM8L2g0PlxyXG4gICAgICAgICAgICAgICAgPHVsIGNsYXNzPVwibGlzdC1ub25lIGZvb3Rlci1saW5rcyBib3JkZXItYiBib3JkZXItc29saWQgYm9yZGVyLXRyYW5zcGFyZW50IGZvbnQtbGlnaHQgdGV4dC1ncmF5LTMwMFwiPlxyXG4gICAgICAgICAgICAgICAgICA8bGkgY2xhc3M9XCJtYi0yXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPGEgaHJlZj1cIi9cIj5QYXJ0ZW5haXJlczwvYT5cclxuICAgICAgICAgICAgICAgICAgPC9saT5cclxuICAgICAgICAgICAgICAgICAgPGxpIGNsYXNzPVwibWItMlwiPlxyXG4gICAgICAgICAgICAgICAgICAgIDxhIGhyZWY9XCIvXCI+QSBxdW9pIHNlcnQgbWluZXJiYW5kID88L2E+XHJcbiAgICAgICAgICAgICAgICAgIDwvbGk+XHJcbiAgICAgICAgICAgICAgICAgIDxsaSBjbGFzcz1cIm1iLTJcIj5cclxuICAgICAgICAgICAgICAgICAgICA8YSBocmVmPVwiL1wiPkTDqWJ1dGVyIGRhbnMgbGUgdHJhZGluZzwvYT5cclxuICAgICAgICAgICAgICAgICAgPC9saT5cclxuICAgICAgICAgICAgICAgICAgPGxpIGNsYXNzPVwibWItMlwiPlxyXG4gICAgICAgICAgICAgICAgICAgIDxhIGhyZWY9XCIvXCI+RMOpYnV0ZXIgZGFucyBsZSBtaW5pbmc8L2E+XHJcbiAgICAgICAgICAgICAgICAgIDwvbGk+XHJcbiAgICAgICAgICAgICAgICA8L3VsPlxyXG4gICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPGhyIGNsYXNzPVwibWItNSBvcGFjaXR5LTI1XCIvPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBmbGV4LWNvbFwiPlxyXG4gICAgICAgICAgICAgIDxwIGNsYXNzPVwiZm9udC1saWdodCB0ZXh0LWNlbnRlciB0ZXh0LWdyYXktNTAwXCI+XHJcbiAgICAgICAgICAgICAgICDCqSAyMDIxIG1pbmVyYmFuZC4gVG91cyBsZXMgZHJvaXRzIHNvbnQgcsOpc2VydsOpcy5cclxuICAgICAgICAgICAgICA8L3A+XHJcbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImZsZXggZmxleC1yb3cgIGFsaWduLW1pZGRsZSBzcGFjZS14LTggdGV4dC0yeGwgdGV4dC1ncmF5LTUwMCBqdXN0aWZ5LWNlbnRlciBtdC00XCI+XHJcbiAgICAgICAgICAgICAgICA8YSBocmVmPVwibWFpbHRvOm1pbmVyYmFuZEBrZWxsaXMuZnJcIiB0YXJnZXQ9XCJfYmxhbmtcIj5cclxuICAgICAgICAgICAgICAgICAgPHN2ZyBjbGFzcz1cImgtOCB3LTggcmVsYXRpdmUgLXRvcC0xXCIgZmlsbD1cImN1cnJlbnRDb2xvclwiIHZpZXdCb3g9XCIwIDAgMjAgMjBcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIj5cclxuICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPVwiTTIuMDAzIDUuODg0TDEwIDkuODgybDcuOTk3LTMuOTk4QTIgMiAwIDAwMTYgNEg0YTIgMiAwIDAwLTEuOTk3IDEuODg0elwiLz5cclxuICAgICAgICAgICAgICAgICAgICA8cGF0aCBkPVwiTTE4IDguMTE4bC04IDQtOC00VjE0YTIgMiAwIDAwMiAyaDEyYTIgMiAwIDAwMi0yVjguMTE4elwiLz5cclxuICAgICAgICAgICAgICAgICAgPC9zdmc+XHJcbiAgICAgICAgICAgICAgICA8L2E+XHJcbiAgICAgICAgICAgICAgICA8YSBocmVmPVwiaHR0cHM6Ly9kaXNjb3JkLmdnL2tNYjNWZVZcIiB0YXJnZXQ9XCJfYmxhbmtcIj5cclxuICAgICAgICAgICAgICAgICAgPHN2ZyBjbGFzcz1cInctNiBoLTZcIiBmaWxsPVwiY3VycmVudENvbG9yXCIgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiPlxyXG4gICAgICAgICAgICAgICAgICAgIDxwYXRoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGQ9XCJNMTkuNTQgMGMxLjM1NiAwIDIuNDYgMS4xMDQgMi40NiAyLjQ3MnYyMS41MjhsLTIuNTgtMi4yOC0xLjQ1Mi0xLjM0NC0xLjUzNi0xLjQyOC42MzYgMi4yMmgtMTMuNjA4Yy0xLjM1NiAwLTIuNDYtMS4xMDQtMi40Ni0yLjQ3MnYtMTYuMjI0YzAtMS4zNjggMS4xMDQtMi40NzIgMi40Ni0yLjQ3MmgxNi4wOHptLTQuNjMyIDE1LjY3MmMyLjY1Mi0uMDg0IDMuNjcyLTEuODI0IDMuNjcyLTEuODI0IDAtMy44NjQtMS43MjgtNi45OTYtMS43MjgtNi45OTYtMS43MjgtMS4yOTYtMy4zNzItMS4yNi0zLjM3Mi0xLjI2bC0uMTY4LjE5MmMyLjA0LjYyNCAyLjk4OCAxLjUyNCAyLjk4OCAxLjUyNC0xLjI0OC0uNjg0LTIuNDcyLTEuMDItMy42MTItMS4xNTItLjg2NC0uMDk2LTEuNjkyLS4wNzItMi40MjQuMDI0bC0uMjA0LjAyNGMtLjQyLjAzNi0xLjQ0LjE5Mi0yLjcyNC43NTYtLjQ0NC4yMDQtLjcwOC4zNDgtLjcwOC4zNDhzLjk5Ni0uOTQ4IDMuMTU2LTEuNTcybC0uMTItLjE0NHMtMS42NDQtLjAzNi0zLjM3MiAxLjI2YzAgMC0xLjcyOCAzLjEzMi0xLjcyOCA2Ljk5NiAwIDAgMS4wMDggMS43NCAzLjY2IDEuODI0IDAgMCAuNDQ0LS41NC44MDQtLjk5Ni0xLjUyNC0uNDU2LTIuMS0xLjQxNi0yLjEtMS40MTZsLjMzNi4yMDQuMDQ4LjAzNi4wNDcuMDI3LjAxNC4wMDYuMDQ3LjAyN2MuMy4xNjguNi4zLjg3Ni40MDguNDkyLjE5MiAxLjA4LjM4NCAxLjc2NC41MTYuOS4xNjggMS45NTYuMjI4IDMuMTA4LjAxMi41NjQtLjA5NiAxLjE0LS4yNjQgMS43NC0uNTE2LjQyLS4xNTYuODg4LS4zODQgMS4zOC0uNzA4IDAgMC0uNi45ODQtMi4xNzIgMS40MjguMzYuNDU2Ljc5Mi45NzIuNzkyLjk3MnptLTUuNTgtNS42MDRjLS42ODQgMC0xLjIyNC42LTEuMjI0IDEuMzMyIDAgLjczMi41NTIgMS4zMzIgMS4yMjQgMS4zMzIuNjg0IDAgMS4yMjQtLjYgMS4yMjQtMS4zMzIuMDEyLS43MzItLjU0LTEuMzMyLTEuMjI0LTEuMzMyem00LjM4IDBjLS42ODQgMC0xLjIyNC42LTEuMjI0IDEuMzMyIDAgLjczMi41NTIgMS4zMzIgMS4yMjQgMS4zMzIuNjg0IDAgMS4yMjQtLjYgMS4yMjQtMS4zMzIgMC0uNzMyLS41NC0xLjMzMi0xLjIyNC0xLjMzMnpcIi8+XHJcbiAgICAgICAgICAgICAgICAgIDwvc3ZnPlxyXG4gICAgICAgICAgICAgICAgPC9hPlxyXG4gICAgICAgICAgICAgICAgPGEgaHJlZj1cImh0dHBzOi8vdHdpdHRlci5jb20vbWluZXJiYW5kRlI/bGFuZz1mclwiIHRhcmdldD1cIl9ibGFua1wiPlxyXG4gICAgICAgICAgICAgICAgICA8c3ZnIGNsYXNzPVwiaC02IHctNlwiIGZpbGw9XCJjdXJyZW50Q29sb3JcIiB2aWV3Qm94PVwiMCAwIDI0IDI0XCJcclxuICAgICAgICAgICAgICAgICAgICAgICB4bWxucz1cImh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPHBhdGhcclxuICAgICAgICAgICAgICAgICAgICAgICAgZD1cIk0yNCA0LjU1N2MtLjg4My4zOTItMS44MzIuNjU2LTIuODI4Ljc3NSAxLjAxNy0uNjA5IDEuNzk4LTEuNTc0IDIuMTY1LTIuNzI0LS45NTEuNTY0LTIuMDA1Ljk3NC0zLjEyNyAxLjE5NS0uODk3LS45NTctMi4xNzgtMS41NTUtMy41OTQtMS41NTUtMy4xNzkgMC01LjUxNSAyLjk2Ni00Ljc5NyA2LjA0NS00LjA5MS0uMjA1LTcuNzE5LTIuMTY1LTEwLjE0OC01LjE0NC0xLjI5IDIuMjEzLS42NjkgNS4xMDggMS41MjMgNi41NzQtLjgwNi0uMDI2LTEuNTY2LS4yNDctMi4yMjktLjYxNi0uMDU0IDIuMjgxIDEuNTgxIDQuNDE1IDMuOTQ5IDQuODktLjY5My4xODgtMS40NTIuMjMyLTIuMjI0LjA4NC42MjYgMS45NTYgMi40NDQgMy4zNzkgNC42IDMuNDE5LTIuMDcgMS42MjMtNC42NzggMi4zNDgtNy4yOSAyLjA0IDIuMTc5IDEuMzk3IDQuNzY4IDIuMjEyIDcuNTQ4IDIuMjEyIDkuMTQyIDAgMTQuMzA3LTcuNzIxIDEzLjk5NS0xNC42NDYuOTYyLS42OTUgMS43OTctMS41NjIgMi40NTctMi41NDl6XCIvPlxyXG4gICAgICAgICAgICAgICAgICA8L3N2Zz5cclxuICAgICAgICAgICAgICAgIDwvYT5cclxuICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPC9kaXY+XHJcblxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgIDwvZGl2PlxyXG4gICAgPC9zZWN0aW9uPlxyXG4gIDwvZGl2PlxyXG48L3RlbXBsYXRlPlxyXG5cclxuPHNjcmlwdD5cclxuZXhwb3J0IGRlZmF1bHQge1xyXG4gIG5hbWU6IFwiZm9vdGVyTGF5b3V0XCJcclxufVxyXG48L3NjcmlwdD5cclxuXHJcbjxzdHlsZSBzY29wZWQ+XHJcblxyXG48L3N0eWxlPlxyXG4iLCI8IS0tPHRlbXBsYXRlPi0tPlxyXG48IS0tICA8bmF2IGNsYXNzPVwiZml4ZWQgei0zMCB3LWZ1bGwgdHJhbnNpdGlvbiBkdXJhdGlvbi0yMDBcIiBpZD1cIm5hdlwiPi0tPlxyXG48IS0tICAgIDxkaXYgY2xhc3M9XCJtYXgtdy03eGwgbXgtYXV0byBweC0yIHNtOnB4LTYgbGc6cHgtOFwiPi0tPlxyXG48IS0tICAgICAgPGRpdiBjbGFzcz1cInJlbGF0aXZlIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktYmV0d2VlbiBoLTE2XCI+LS0+XHJcbjwhLS0gICAgICAgIDxkaXYgY2xhc3M9XCJhYnNvbHV0ZSBpbnNldC15LTAgbGVmdC0wIGZsZXggaXRlbXMtY2VudGVyIG1kOmhpZGRlblwiPi0tPlxyXG48IS0tICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiLS0+XHJcbjwhLS0gICAgICAgICAgICAgICAgICBjbGFzcz1cImlubGluZS1mbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBwLTIgcm91bmRlZC1tZCB0ZXh0LWdyYXktNDAwIGhvdmVyOnRleHQtd2hpdGUgaG92ZXI6YmctZ3JheS03MDAgZm9jdXM6b3V0bGluZS1ub25lIGZvY3VzOnJpbmctMiBmb2N1czpyaW5nLWluc2V0IGZvY3VzOnJpbmctd2hpdGVcIi0tPlxyXG48IS0tICAgICAgICAgICAgICAgICAgYXJpYS1jb250cm9scz1cIm1vYmlsZS1tZW51XCIgYXJpYS1leHBhbmRlZD1cImZhbHNlXCI+LS0+XHJcbjwhLS0gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInNyLW9ubHlcIj5PcGVuIG1haW4gbWVudTwvc3Bhbj4tLT5cclxuPCEtLSAgICAgICAgICAgIDxzdmcgY2xhc3M9XCJibG9jayBoLTYgdy02XCIgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIGZpbGw9XCJub25lXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiLS0+XHJcbjwhLS0gICAgICAgICAgICAgICAgIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPi0tPlxyXG48IS0tICAgICAgICAgICAgICA8cGF0aCBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIiBzdHJva2Utd2lkdGg9XCIyXCItLT5cclxuPCEtLSAgICAgICAgICAgICAgICAgICAgZD1cIk00IDZoMTZNNCAxMmgxNk00IDE4aDE2XCIvPi0tPlxyXG48IS0tICAgICAgICAgICAgPC9zdmc+LS0+XHJcblxyXG48IS0tICAgICAgICAgICAgPHN2ZyBjbGFzcz1cImhpZGRlbiBoLTYgdy02XCIgeG1sbnM9XCJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Z1wiIGZpbGw9XCJub25lXCIgdmlld0JveD1cIjAgMCAyNCAyNFwiLS0+XHJcbjwhLS0gICAgICAgICAgICAgICAgIHN0cm9rZT1cImN1cnJlbnRDb2xvclwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPi0tPlxyXG48IS0tICAgICAgICAgICAgICA8cGF0aCBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIiBzdHJva2Utd2lkdGg9XCIyXCIgZD1cIk02IDE4TDE4IDZNNiA2bDEyIDEyXCIvPi0tPlxyXG48IS0tICAgICAgICAgICAgPC9zdmc+LS0+XHJcbjwhLS0gICAgICAgICAgPC9idXR0b24+LS0+XHJcbjwhLS0gICAgICAgIDwvZGl2Pi0tPlxyXG48IS0tICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleC0xIGZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIG1kOml0ZW1zLXN0cmV0Y2ggbWQ6anVzdGlmeS1zdGFydFwiPi0tPlxyXG48IS0tICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4LXNocmluay0wIGZsZXggaXRlbXMtY2VudGVyXCI+LS0+XHJcbjwhLS0gICAgICAgICAgICA8YSBocmVmPVwiL1wiPi0tPlxyXG48IS0tICAgICAgICAgICAgICA8aW1nIGNsYXNzPVwiYmxvY2sgbGc6aGlkZGVuIGgtOCB3LWF1dG9cIi0tPlxyXG48IS0tICAgICAgICAgICAgICAgICAgIHNyYz1cIkAvaW1hZ2VzL21pbmVyYmFuZF93aGl0ZV93b3JkbWFyay5zdmdcIiBhbHQ9XCJXb3JrZmxvd1wiPi0tPlxyXG48IS0tICAgICAgICAgICAgICA8aW1nIGNsYXNzPVwiaGlkZGVuIGxnOmJsb2NrIGgtOCB3LWF1dG9cIi0tPlxyXG48IS0tICAgICAgICAgICAgICAgICAgIHNyYz1cIkAvaW1hZ2VzL21pbmVyYmFuZF93aGl0ZV93b3JkbWFyay5zdmdcIi0tPlxyXG48IS0tICAgICAgICAgICAgICAgICAgIGFsdD1cIldvcmtmbG93XCI+LS0+XHJcbjwhLS0gICAgICAgICAgICA8L2E+LS0+XHJcbjwhLS0gICAgICAgICAgPC9kaXY+LS0+XHJcbjwhLS0gICAgICAgICAgPGRpdiBjbGFzcz1cImhpZGRlbiBtZDpibG9jayBtZDptbC02XCI+LS0+XHJcbjwhLS0gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBzcGFjZS14LTQgdGV4dC1zbVwiPi0tPlxyXG48IS0tICAgICAgICAgICAgICA8YSBocmVmPVwiI1wiIGNsYXNzPVwidGV4dC13aGl0ZSBib3JkZXItYi0yIHB4LTMgcHktMiBmb250LW1lZGl1bVwiPkNhbGN1bGF0cmljZTwvYT4tLT5cclxuXHJcbjwhLS0gICAgICAgICAgICAgIDxhIGhyZWY9XCIjXCItLT5cclxuPCEtLSAgICAgICAgICAgICAgICAgY2xhc3M9XCJ0ZXh0LWdyYXktMzAwIHRyYW5zaXRpb24gZHVyYXRpb24tMjAwIGhvdmVyOmJvcmRlci1iLTIgaG92ZXI6dGV4dC13aGl0ZSBweC0zIHB5LTIgZm9udC1tZWRpdW1cIj5Db21wYXJhdGV1cjwvYT4tLT5cclxuXHJcbjwhLS0gICAgICAgICAgICAgIDxhIGhyZWY9XCIjXCItLT5cclxuPCEtLSAgICAgICAgICAgICAgICAgY2xhc3M9XCJ0ZXh0LWdyYXktMzAwIHRyYW5zaXRpb24gZHVyYXRpb24tMjAwIGhvdmVyOmJvcmRlci1iLTIgaG92ZXI6dGV4dC13aGl0ZSBweC0zIHB5LTIgZm9udC1tZWRpdW1cIj5CbG9nPC9hPi0tPlxyXG48IS0tICAgICAgICAgICAgPC9kaXY+LS0+XHJcbjwhLS0gICAgICAgICAgPC9kaXY+LS0+XHJcbjwhLS0gICAgICAgIDwvZGl2Pi0tPlxyXG48IS0tICAgICAgICA8ZGl2LS0+XHJcbjwhLS0gICAgICAgICAgICBjbGFzcz1cImFic29sdXRlIGluc2V0LXktMCByaWdodC0wIGZsZXggaXRlbXMtY2VudGVyIHByLTIgc206c3RhdGljIHNtOmluc2V0LWF1dG8gc206bWwtNiBzbTpwci0wIHNwYWNlLXgtNCBoaWRkZW4gbWQ6ZmxleFwiPi0tPlxyXG48IS0tICAgICAgICAgIDxhIGhyZWY9XCJjb25uZXhpb24uaHRtbFwiIGNsYXNzPVwicm91bmRlZC1tZCBweS0yIHB4LTQgdGV4dC13aGl0ZVwiPi0tPlxyXG48IS0tICAgICAgICAgICAgU2UgY29ubmVjdGVyLS0+XHJcbjwhLS0gICAgICAgICAgPC9hPi0tPlxyXG48IS0tICAgICAgICAgIDxhIGhyZWY9XCJjb25uZXhpb24uaHRtbFwiIGNsYXNzPVwicm91bmRlZC1tZCBiZy13aGl0ZSBweS0yIHB4LTQgdGV4dC1ibGFja1wiPi0tPlxyXG48IS0tICAgICAgICAgICAgUydpbnNjcmlyZS0tPlxyXG48IS0tICAgICAgICAgIDwvYT4tLT5cclxuPCEtLSAgICAgICAgPC9kaXY+LS0+XHJcbjwhLS0gICAgICA8L2Rpdj4tLT5cclxuPCEtLSAgICA8L2Rpdj4tLT5cclxuXHJcbjwhLS0gICAgJmx0OyEmbmRhc2g7ICAgIDxkaXYgY2xhc3M9XCJtZDpoaWRkZW5cIiBpZD1cIm1vYmlsZS1tZW51XCI+Jm5kYXNoOyZndDstLT5cclxuPCEtLSAgICAmbHQ7ISZuZGFzaDsgICAgICAgIDxkaXYgY2xhc3M9XCJweC0yIHB0LTQgcGItMyBzcGFjZS15LTQgYmctbWluZXJiYW5kIGJnLW9wYWNpdHktOTAgYmFja2Ryb3AtZmlsdGVyIGJhY2tkcm9wLWJsdXItc20gcm91bmRlZC1iLW1kXCI+Jm5kYXNoOyZndDstLT5cclxuPCEtLSAgICAmbHQ7ISZuZGFzaDsgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBpdGVtcy1jZW50ZXIgcmVsYXRpdmUgc3BhY2UteC00IGp1c3RpZnktY2VudGVyIFwiPiZuZGFzaDsmZ3Q7LS0+XHJcbjwhLS0gICAgJmx0OyEmbmRhc2g7ICAgICAgICAgICAgICAgIDxhIGhyZWY9XCJjb25uZXhpb24uaHRtbFwiIGNsYXNzPVwicm91bmRlZC1tZCBiZy13aGl0ZSBweS0yIHB4LTQgdGV4dC1ibGFja1wiPiZuZGFzaDsmZ3Q7LS0+XHJcbjwhLS0gICAgJmx0OyEmbmRhc2g7ICAgICAgICAgICAgICAgICAgICBTZSBjb25uZWN0ZXImbmRhc2g7Jmd0Oy0tPlxyXG48IS0tICAgICZsdDshJm5kYXNoOyAgICAgICAgICAgICAgICA8L2E+Jm5kYXNoOyZndDstLT5cclxuPCEtLSAgICAmbHQ7ISZuZGFzaDsgICAgICAgICAgICAgICAgPGEgaHJlZj1cImNvbm5leGlvbi5odG1sXCIgY2xhc3M9XCJyb3VuZGVkLW1kIGJnLXdoaXRlIHB5LTIgcHgtNCB0ZXh0LWJsYWNrXCI+Jm5kYXNoOyZndDstLT5cclxuPCEtLSAgICAmbHQ7ISZuZGFzaDsgICAgICAgICAgICAgICAgICAgIFMnaW5zY3JpcmUmbmRhc2g7Jmd0Oy0tPlxyXG48IS0tICAgICZsdDshJm5kYXNoOyAgICAgICAgICAgICAgICA8L2E+Jm5kYXNoOyZndDstLT5cclxuPCEtLSAgICAmbHQ7ISZuZGFzaDsgICAgICAgICAgICA8L2Rpdj4mbmRhc2g7Jmd0Oy0tPlxyXG48IS0tICAgICZsdDshJm5kYXNoOyAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3LWZ1bGwgcHktMlwiPiZuZGFzaDsmZ3Q7LS0+XHJcbjwhLS0gICAgJmx0OyEmbmRhc2g7ICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJoLTAuNSBvcGFjaXR5LTI1IG14LWF1dG8gdy02NCBteS0wIHB5LTAgYmctbWluZXJiYW5kLWN5YW5cIj48L2Rpdj4mbmRhc2g7Jmd0Oy0tPlxyXG48IS0tICAgICZsdDshJm5kYXNoOyAgICAgICAgICAgIDwvZGl2PiZuZGFzaDsmZ3Q7LS0+XHJcbjwhLS0gICAgJmx0OyEmbmRhc2g7ICAgICAgICAgICAgPGRpdiBjbGFzcz1cInNwYWNlLXktMVwiPiZuZGFzaDsmZ3Q7LS0+XHJcbjwhLS0gICAgJmx0OyEmbmRhc2g7ICAgICAgICAgICAgICAgIDxhIGhyZWY9XCIjXCIgY2xhc3M9XCJ0ZXh0LXdoaXRlIGJsb2NrIHB4LTMgcHktMSB0ZXh0LWJhc2UgZm9udC1tZWRpdW1cIiZuZGFzaDsmZ3Q7LS0+XHJcbjwhLS0gICAgJmx0OyEmbmRhc2g7ICAgICAgICAgICAgICAgICAgIGFyaWEtY3VycmVudD1cInBhZ2VcIiZuZGFzaDsmZ3Q7LS0+XHJcbjwhLS0gICAgJmx0OyEmbmRhc2g7ICAgICAgICAgICAgICAgID5DYWxjdWxhdGV1cjwvYT4mbmRhc2g7Jmd0Oy0tPlxyXG5cclxuPCEtLSAgICAmbHQ7ISZuZGFzaDsgICAgICAgICAgICAgICAgPGEgaHJlZj1cIiNcIiZuZGFzaDsmZ3Q7LS0+XHJcbjwhLS0gICAgJmx0OyEmbmRhc2g7ICAgICAgICAgICAgICAgICAgIGNsYXNzPVwidGV4dC1ncmF5LTMwMCBob3Zlcjp0ZXh0LXdoaXRlIGJsb2NrIHB4LTMgcHktMSByb3VuZGVkLW1kIHRleHQtYmFzZSBmb250LW1lZGl1bVwiPkNhbGN1bGF0cmljZTwvYT4mbmRhc2g7Jmd0Oy0tPlxyXG5cclxuPCEtLSAgICAmbHQ7ISZuZGFzaDsgICAgICAgICAgICAgICAgPGEgaHJlZj1cIiNcIiZuZGFzaDsmZ3Q7LS0+XHJcbjwhLS0gICAgJmx0OyEmbmRhc2g7ICAgICAgICAgICAgICAgICAgIGNsYXNzPVwidGV4dC1ncmF5LTMwMCBob3Zlcjp0ZXh0LXdoaXRlIGJsb2NrIHB4LTMgcHktMSByb3VuZGVkLW1kIHRleHQtYmFzZSBmb250LW1lZGl1bVwiPkJsb2c8L2E+Jm5kYXNoOyZndDstLT5cclxuPCEtLSAgICAmbHQ7ISZuZGFzaDsgICAgICAgICAgICA8L2Rpdj4mbmRhc2g7Jmd0Oy0tPlxyXG48IS0tICAgICZsdDshJm5kYXNoOyAgICAgICAgPC9kaXY+Jm5kYXNoOyZndDstLT5cclxuPCEtLSAgICAmbHQ7ISZuZGFzaDsgICAgPC9kaXY+Jm5kYXNoOyZndDstLT5cclxuPCEtLSAgPC9uYXY+LS0+XHJcblxyXG48IS0tPC90ZW1wbGF0ZT4tLT5cclxuPHRlbXBsYXRlPlxyXG4gIDxEaXNjbG9zdXJlIGFzPVwibmF2XCIgY2xhc3M9XCJmaXhlZCB6LTMwIHctZnVsbCB0cmFuc2l0aW9uIGR1cmF0aW9uLTIwMFwiIGlkPVwibmF2XCIgdi1zbG90PVwieyBvcGVuIH1cIj5cclxuICAgIDxkaXYgY2xhc3M9XCJtYXgtdy03eGwgbXgtYXV0byBweC0yIHNtOnB4LTYgbGc6cHgtOFwiPlxyXG4gICAgICA8ZGl2IGNsYXNzPVwicmVsYXRpdmUgZmxleCBpdGVtcy1jZW50ZXIganVzdGlmeS1iZXR3ZWVuIGgtMTZcIj5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwiYWJzb2x1dGUgaW5zZXQteS0wIGxlZnQtMCBmbGV4IGl0ZW1zLWNlbnRlciBzbTpoaWRkZW5cIj5cclxuICAgICAgICAgIDwhLS0gTW9iaWxlIG1lbnUgYnV0dG9uLS0+XHJcbiAgICAgICAgICA8RGlzY2xvc3VyZUJ1dHRvblxyXG4gICAgICAgICAgICAgIGNsYXNzPVwiaW5saW5lLWZsZXggaXRlbXMtY2VudGVyIGp1c3RpZnktY2VudGVyIHAtMiByb3VuZGVkLW1kIHRleHQtZ3JheS00MDAgaG92ZXI6dGV4dC13aGl0ZSBob3ZlcjpiZy1ncmF5LTcwMCBmb2N1czpvdXRsaW5lLW5vbmUgZm9jdXM6cmluZy0yIGZvY3VzOnJpbmctaW5zZXQgZm9jdXM6cmluZy13aGl0ZVwiPlxyXG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInNyLW9ubHlcIj5PcGVuIG1haW4gbWVudTwvc3Bhbj5cclxuICAgICAgICAgICAgPE1lbnVJY29uIHYtaWY9XCIhb3BlblwiIGNsYXNzPVwiYmxvY2sgaC02IHctNlwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiLz5cclxuICAgICAgICAgICAgPFhJY29uIHYtZWxzZSBjbGFzcz1cImJsb2NrIGgtNiB3LTZcIiBhcmlhLWhpZGRlbj1cInRydWVcIi8+XHJcbiAgICAgICAgICA8L0Rpc2Nsb3N1cmVCdXR0b24+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPGRpdiBjbGFzcz1cImZsZXgtMSBmbGV4IGl0ZW1zLWNlbnRlciBqdXN0aWZ5LWNlbnRlciBzbTppdGVtcy1zdHJldGNoIHNtOmp1c3RpZnktc3RhcnRcIj5cclxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4LXNocmluay0wIGZsZXggaXRlbXMtY2VudGVyXCI+XHJcbiAgICAgICAgICAgIDxpbWcgY2xhc3M9XCJibG9jayBsZzpoaWRkZW4gaC04IHctYXV0b1wiIHNyYz1cImh0dHBzOi8vdGFpbHdpbmR1aS5jb20vaW1nL2xvZ29zL3dvcmtmbG93LW1hcmstaW5kaWdvLTUwMC5zdmdcIlxyXG4gICAgICAgICAgICAgICAgIGFsdD1cIldvcmtmbG93XCIvPlxyXG4gICAgICAgICAgICA8aW1nIGNsYXNzPVwiaGlkZGVuIGxnOmJsb2NrIGgtOCB3LWF1dG9cIlxyXG4gICAgICAgICAgICAgICAgIHNyYz1cImh0dHBzOi8vdGFpbHdpbmR1aS5jb20vaW1nL2xvZ29zL3dvcmtmbG93LWxvZ28taW5kaWdvLTUwMC1tYXJrLXdoaXRlLXRleHQuc3ZnXCIgYWx0PVwiV29ya2Zsb3dcIi8+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJoaWRkZW4gc206YmxvY2sgc206bWwtNlwiPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBzcGFjZS14LTRcIj5cclxuICAgICAgICAgICAgICA8YSB2LWZvcj1cIml0ZW0gaW4gbmF2aWdhdGlvblwiIDprZXk9XCJpdGVtLm5hbWVcIiA6aHJlZj1cIml0ZW0uaHJlZlwiXHJcbiAgICAgICAgICAgICAgICAgOmNsYXNzPVwiW2l0ZW0uY3VycmVudCA/ICdiZy1ncmF5LTkwMCB0ZXh0LXdoaXRlJyA6ICd0ZXh0LWdyYXktMzAwIGhvdmVyOmJnLWdyYXktNzAwIGhvdmVyOnRleHQtd2hpdGUnLCAncHgtMyBweS0yIHJvdW5kZWQtbWQgdGV4dC1zbSBmb250LW1lZGl1bSddXCJcclxuICAgICAgICAgICAgICAgICA6YXJpYS1jdXJyZW50PVwiaXRlbS5jdXJyZW50ID8gJ3BhZ2UnIDogdW5kZWZpbmVkXCI+e3sgaXRlbS5uYW1lIH19PC9hPlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJhYnNvbHV0ZSBpbnNldC15LTAgcmlnaHQtMCBmbGV4IGl0ZW1zLWNlbnRlciBwci0yIHNtOnN0YXRpYyBzbTppbnNldC1hdXRvIHNtOm1sLTYgc206cHItMFwiPlxyXG4gICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCJcclxuICAgICAgICAgICAgICAgICAgY2xhc3M9XCJiZy1ncmF5LTgwMCBwLTEgcm91bmRlZC1mdWxsIHRleHQtZ3JheS00MDAgaG92ZXI6dGV4dC13aGl0ZSBmb2N1czpvdXRsaW5lLW5vbmUgZm9jdXM6cmluZy0yIGZvY3VzOnJpbmctb2Zmc2V0LTIgZm9jdXM6cmluZy1vZmZzZXQtZ3JheS04MDAgZm9jdXM6cmluZy13aGl0ZVwiPlxyXG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cInNyLW9ubHlcIj5WaWV3IG5vdGlmaWNhdGlvbnM8L3NwYW4+XHJcbiAgICAgICAgICAgIDxCZWxsSWNvbiBjbGFzcz1cImgtNiB3LTZcIiBhcmlhLWhpZGRlbj1cInRydWVcIi8+XHJcbiAgICAgICAgICA8L2J1dHRvbj5cclxuXHJcbiAgICAgICAgICA8IS0tIFByb2ZpbGUgZHJvcGRvd24gLS0+XHJcbiAgICAgICAgICA8TWVudSBhcz1cImRpdlwiIGNsYXNzPVwibWwtMyByZWxhdGl2ZVwiPlxyXG4gICAgICAgICAgICA8ZGl2PlxyXG4gICAgICAgICAgICAgIDxNZW51QnV0dG9uXHJcbiAgICAgICAgICAgICAgICAgIGNsYXNzPVwiYmctZ3JheS04MDAgZmxleCB0ZXh0LXNtIHJvdW5kZWQtZnVsbCBmb2N1czpvdXRsaW5lLW5vbmUgZm9jdXM6cmluZy0yIGZvY3VzOnJpbmctb2Zmc2V0LTIgZm9jdXM6cmluZy1vZmZzZXQtZ3JheS04MDAgZm9jdXM6cmluZy13aGl0ZVwiPlxyXG4gICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzci1vbmx5XCI+T3BlbiB1c2VyIG1lbnU8L3NwYW4+XHJcbiAgICAgICAgICAgICAgICA8aW1nIGNsYXNzPVwiaC04IHctOCByb3VuZGVkLWZ1bGxcIlxyXG4gICAgICAgICAgICAgICAgICAgICBzcmM9XCJodHRwczovL2ltYWdlcy51bnNwbGFzaC5jb20vcGhvdG8tMTQ3MjA5OTY0NTc4NS01NjU4YWJmNGZmNGU/aXhsaWI9cmItMS4yLjEmaXhpZD1leUpoY0hCZmFXUWlPakV5TURkOSZhdXRvPWZvcm1hdCZmaXQ9ZmFjZWFyZWEmZmFjZXBhZD0yJnc9MjU2Jmg9MjU2JnE9ODBcIlxyXG4gICAgICAgICAgICAgICAgICAgICBhbHQ9XCJcIi8+XHJcbiAgICAgICAgICAgICAgPC9NZW51QnV0dG9uPlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPHRyYW5zaXRpb24gZW50ZXItYWN0aXZlLWNsYXNzPVwidHJhbnNpdGlvbiBlYXNlLW91dCBkdXJhdGlvbi0xMDBcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBlbnRlci1mcm9tLWNsYXNzPVwidHJhbnNmb3JtIG9wYWNpdHktMCBzY2FsZS05NVwiIGVudGVyLXRvLWNsYXNzPVwidHJhbnNmb3JtIG9wYWNpdHktMTAwIHNjYWxlLTEwMFwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGxlYXZlLWFjdGl2ZS1jbGFzcz1cInRyYW5zaXRpb24gZWFzZS1pbiBkdXJhdGlvbi03NVwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGxlYXZlLWZyb20tY2xhc3M9XCJ0cmFuc2Zvcm0gb3BhY2l0eS0xMDAgc2NhbGUtMTAwXCJcclxuICAgICAgICAgICAgICAgICAgICAgICAgbGVhdmUtdG8tY2xhc3M9XCJ0cmFuc2Zvcm0gb3BhY2l0eS0wIHNjYWxlLTk1XCI+XHJcbiAgICAgICAgICAgICAgPE1lbnVJdGVtc1xyXG4gICAgICAgICAgICAgICAgICBjbGFzcz1cIm9yaWdpbi10b3AtcmlnaHQgYWJzb2x1dGUgcmlnaHQtMCBtdC0yIHctNDggcm91bmRlZC1tZCBzaGFkb3ctbGcgcHktMSBiZy13aGl0ZSByaW5nLTEgcmluZy1ibGFjayByaW5nLW9wYWNpdHktNSBmb2N1czpvdXRsaW5lLW5vbmVcIj5cclxuICAgICAgICAgICAgICAgIDxNZW51SXRlbSB2LXNsb3Q9XCJ7IGFjdGl2ZSB9XCI+XHJcbiAgICAgICAgICAgICAgICAgIDxhIGhyZWY9XCIjXCIgOmNsYXNzPVwiW2FjdGl2ZSA/ICdiZy1ncmF5LTEwMCcgOiAnJywgJ2Jsb2NrIHB4LTQgcHktMiB0ZXh0LXNtIHRleHQtZ3JheS03MDAnXVwiPllvdXJcclxuICAgICAgICAgICAgICAgICAgICBQcm9maWxlPC9hPlxyXG4gICAgICAgICAgICAgICAgPC9NZW51SXRlbT5cclxuICAgICAgICAgICAgICAgIDxNZW51SXRlbSB2LXNsb3Q9XCJ7IGFjdGl2ZSB9XCI+XHJcbiAgICAgICAgICAgICAgICAgIDxhIGhyZWY9XCIjXCJcclxuICAgICAgICAgICAgICAgICAgICAgOmNsYXNzPVwiW2FjdGl2ZSA/ICdiZy1ncmF5LTEwMCcgOiAnJywgJ2Jsb2NrIHB4LTQgcHktMiB0ZXh0LXNtIHRleHQtZ3JheS03MDAnXVwiPlNldHRpbmdzPC9hPlxyXG4gICAgICAgICAgICAgICAgPC9NZW51SXRlbT5cclxuICAgICAgICAgICAgICAgIDxNZW51SXRlbSB2LXNsb3Q9XCJ7IGFjdGl2ZSB9XCI+XHJcbiAgICAgICAgICAgICAgICAgIDxhIGhyZWY9XCIjXCIgOmNsYXNzPVwiW2FjdGl2ZSA/ICdiZy1ncmF5LTEwMCcgOiAnJywgJ2Jsb2NrIHB4LTQgcHktMiB0ZXh0LXNtIHRleHQtZ3JheS03MDAnXVwiPlNpZ25cclxuICAgICAgICAgICAgICAgICAgICBvdXQ8L2E+XHJcbiAgICAgICAgICAgICAgICA8L01lbnVJdGVtPlxyXG4gICAgICAgICAgICAgIDwvTWVudUl0ZW1zPlxyXG4gICAgICAgICAgICA8L3RyYW5zaXRpb24+XHJcbiAgICAgICAgICA8L01lbnU+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgIDwvZGl2PlxyXG4gICAgPC9kaXY+XHJcblxyXG4gICAgPERpc2Nsb3N1cmVQYW5lbCBjbGFzcz1cInNtOmhpZGRlblwiPlxyXG4gICAgICA8ZGl2IGNsYXNzPVwicHgtMiBwdC0yIHBiLTMgc3BhY2UteS0xXCI+XHJcbiAgICAgICAgPGEgdi1mb3I9XCJpdGVtIGluIG5hdmlnYXRpb25cIiA6a2V5PVwiaXRlbS5uYW1lXCIgOmhyZWY9XCJpdGVtLmhyZWZcIlxyXG4gICAgICAgICAgIDpjbGFzcz1cIltpdGVtLmN1cnJlbnQgPyAnYmctZ3JheS05MDAgdGV4dC13aGl0ZScgOiAndGV4dC1ncmF5LTMwMCBob3ZlcjpiZy1ncmF5LTcwMCBob3Zlcjp0ZXh0LXdoaXRlJywgJ2Jsb2NrIHB4LTMgcHktMiByb3VuZGVkLW1kIHRleHQtYmFzZSBmb250LW1lZGl1bSddXCJcclxuICAgICAgICAgICA6YXJpYS1jdXJyZW50PVwiaXRlbS5jdXJyZW50ID8gJ3BhZ2UnIDogdW5kZWZpbmVkXCI+e3sgaXRlbS5uYW1lIH19PC9hPlxyXG4gICAgICA8L2Rpdj5cclxuICAgIDwvRGlzY2xvc3VyZVBhbmVsPlxyXG4gIDwvRGlzY2xvc3VyZT5cclxuPC90ZW1wbGF0ZT5cclxuXHJcblxyXG48c2NyaXB0PlxyXG5pbXBvcnQge0Rpc2Nsb3N1cmUsIERpc2Nsb3N1cmVCdXR0b24sIERpc2Nsb3N1cmVQYW5lbCwgTWVudSwgTWVudUJ1dHRvbiwgTWVudUl0ZW0sIE1lbnVJdGVtc30gZnJvbSAnQGhlYWRsZXNzdWkvdnVlJ1xyXG5pbXBvcnQge0JlbGxJY29uLCBNZW51SWNvbiwgWEljb259IGZyb20gJ0BoZXJvaWNvbnMvdnVlL291dGxpbmUnXHJcblxyXG5jb25zdCBuYXZpZ2F0aW9uID0gW1xyXG4gIHtuYW1lOiAnRGFzaGJvYXJkJywgaHJlZjogJyMnLCBjdXJyZW50OiB0cnVlfSxcclxuICB7bmFtZTogJ1RlYW0nLCBocmVmOiAnIycsIGN1cnJlbnQ6IGZhbHNlfSxcclxuICB7bmFtZTogJ1Byb2plY3RzJywgaHJlZjogJyMnLCBjdXJyZW50OiBmYWxzZX0sXHJcbiAge25hbWU6ICdDYWxlbmRhcicsIGhyZWY6ICcjJywgY3VycmVudDogZmFsc2V9LFxyXG5dXHJcblxyXG5leHBvcnQgZGVmYXVsdCB7XHJcbiAgbmFtZTogJ25hdmJhcicsXHJcbiAgY29tcG9uZW50czoge1xyXG4gICAgRGlzY2xvc3VyZSxcclxuICAgIERpc2Nsb3N1cmVCdXR0b24sXHJcbiAgICBEaXNjbG9zdXJlUGFuZWwsXHJcbiAgICBNZW51LFxyXG4gICAgTWVudUJ1dHRvbixcclxuICAgIE1lbnVJdGVtLFxyXG4gICAgTWVudUl0ZW1zLFxyXG4gICAgQmVsbEljb24sXHJcbiAgICBNZW51SWNvbixcclxuICAgIFhJY29uLFxyXG4gIH0sXHJcbiAgc2V0dXAoKSB7XHJcbiAgICByZXR1cm4ge1xyXG4gICAgICBuYXZpZ2F0aW9uLFxyXG4gICAgfVxyXG4gIH0sXHJcbn1cclxuLy9cclxuLy8gbGV0IG15TmF2ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ25hdicpO1xyXG4vLyBsZXQgZmlyc3Rfc2VjdGlvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmaXJzdC1zZWN0aW9uJyk7XHJcbi8vIHdpbmRvdy5vbnNjcm9sbCA9IGZ1bmN0aW9uICgpIHtcclxuLy8gICBcInVzZSBzdHJpY3RcIjtcclxuLy8gICBpZiAoZG9jdW1lbnQuYm9keS5zY3JvbGxUb3AgPj0gMjAgfHwgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnNjcm9sbFRvcCA+PSAyMCkge1xyXG4vLyAgICAgbXlOYXYuY2xhc3NMaXN0LmFkZCgnYmctbWluZXJiYW5kJyk7XHJcbi8vICAgfSBlbHNlIHtcclxuLy8gICAgIG15TmF2LmNsYXNzTGlzdC5yZW1vdmUoJ2JnLW1pbmVyYmFuZCcpXHJcbi8vICAgfVxyXG4vLyB9O1xyXG48L3NjcmlwdD5cclxuIiwiPHRlbXBsYXRlPlxyXG4gIDxuYXZiYXIvPlxyXG4gIDxob21lcGFnZS1tYWluLz5cclxuICA8aG9tZXBhZ2Utc29mdHdhcmVzLz5cclxuICA8aG9tZXBhZ2UtYWN0dXMvPlxyXG4gIDxmb290ZXItbGF5b3V0Lz5cclxuPC90ZW1wbGF0ZT5cclxuXHJcbjxzY3JpcHQ+XHJcbmltcG9ydCBuYXZiYXIgZnJvbSBcIi4uL2xheW91dHMvbmF2YmFyXCI7XHJcbmltcG9ydCBob21lcGFnZU1haW4gZnJvbSBcIi4uL3RlbXBsYXRlLXBhcnQvaG9tZXBhZ2VNYWluXCI7XHJcbmltcG9ydCBob21lcGFnZVNvZnR3YXJlcyBmcm9tIFwiLi4vdGVtcGxhdGUtcGFydC9ob21lcGFnZVNvZnR3YXJlc1wiO1xyXG5pbXBvcnQgaG9tZXBhZ2VBY3R1cyBmcm9tIFwiLi4vdGVtcGxhdGUtcGFydC9ob21lcGFnZUFjdHVzXCI7XHJcbmltcG9ydCBmb290ZXJMYXlvdXQgZnJvbSBcIi4uL2xheW91dHMvZm9vdGVyTGF5b3V0XCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCB7XHJcbiAgbmFtZTogXCJob21lcGFnZVwiLFxyXG4gIGNvbXBvbmVudHM6IHtcclxuICAgIG5hdmJhcixcclxuICAgIGhvbWVwYWdlTWFpbixcclxuICAgIGhvbWVwYWdlU29mdHdhcmVzLFxyXG4gICAgaG9tZXBhZ2VBY3R1cyxcclxuICAgIGZvb3RlckxheW91dCxcclxuICB9XHJcbn1cclxuPC9zY3JpcHQ+XHJcblxyXG48c3R5bGUgc2NvcGVkPlxyXG5cclxuPC9zdHlsZT5cclxuIiwiPHRlbXBsYXRlPlxyXG4gIDxzZWN0aW9uIGNsYXNzPVwiYmctd2hpdGUgYm9yZGVyLWIgcHktOFwiPlxyXG4gICAgPGRpdiBjbGFzcz1cImNvbnRhaW5lciBteC1hdXRvIGZsZXggZmxleC13cmFwIHB5LTRcIj5cclxuICAgICAgPGgyIGNsYXNzPVwidy1mdWxsIG15LTIgdGV4dC01eGwgZm9udC1ib2xkIGxlYWRpbmctdGlnaHQgdGV4dC1jZW50ZXIgdGV4dC1ncmF5LTgwMFwiPlxyXG4gICAgICAgIERlcm5pw6hyZXMgPHNwYW4gY2xhc3M9XCJ0ZXh0LW1pbmVyYmFuZC1jeWFuXCI+YWN0dWFsaXTDqXM8L3NwYW4+XHJcbiAgICAgIDwvaDI+XHJcbiAgICAgIDxkaXYgY2xhc3M9XCJ3LWZ1bGwgbWItNFwiPlxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJoLTEgbXgtYXV0byBncmFkaWVudCB3LTY0IG9wYWNpdHktMjUgbXktMCBweS0wIHJvdW5kZWQtdFwiPjwvZGl2PlxyXG4gICAgICA8L2Rpdj5cclxuICAgICAgPGRpdiBjbGFzcz1cInctZnVsbCBtZDp3LTEvMyBwLTYgZmxleCBmbGV4LWNvbCBmbGV4LWdyb3cgZmxleC1zaHJpbmtcIj5cclxuICAgICAgICA8YSBocmVmPVwiYXJ0aWNsZS5odG1sXCI+XHJcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleC0xIGJnLXdoaXRlIHJvdW5kZWQtdCByb3VuZGVkLWItbm9uZSBvdmVyZmxvdy1oaWRkZW4gc2hhZG93XCI+XHJcbiAgICAgICAgICAgIDxpbWcgc3JjPVwiQC9pbWFnZXMvMjNjN2ZmMWRmZDRlNjgxNTA3NDcyZWYyYWRjYzZiMWIwYTc5NTYyNTJmNmE2ZmE0NGM4NTJmYjA0MDE1YjJjYi5qcGdcIlxyXG4gICAgICAgICAgICAgICAgIGFsdD1cIlwiPlxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleC1ub25lIG10LWF1dG8gYmctd2hpdGUgcm91bmRlZC1iIHJvdW5kZWQtdC1ub25lIG92ZXJmbG93LWhpZGRlbiBzaGFkb3cgcHktNlwiPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBmbGV4LXdyYXAgbm8tdW5kZXJsaW5lIGhvdmVyOm5vLXVuZGVybGluZVwiPlxyXG4gICAgICAgICAgICAgIDxwIGNsYXNzPVwidy1mdWxsIHRleHQtZ3JheS02MDAgdGV4dC14cyBtZDp0ZXh0LXNtIHB4LTZcIj5cclxuICAgICAgICAgICAgICAgIEdhZ25lciBkZSBsYSBjcnlwdG8sIEJpdGNvaW5cclxuICAgICAgICAgICAgICA8L3A+XHJcbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInctZnVsbCBmb250LWJvbGQgdGV4dC14bCB0ZXh0LWdyYXktODAwIHB4LTZcIj5cclxuICAgICAgICAgICAgICAgIEdhZ25lIDEw4oKsIGVuIEJpdGNvaW5cclxuICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICA8cCBjbGFzcz1cInRleHQtZ3JheS04MDAgdGV4dC1iYXNlIHB4LTZcIj5cclxuICAgICAgICAgICAgICAgIEludml0ZSB1biBhbWkgw6AgcydpbnNjcmlyZSBzdXIgTWluZXJiYW5kIGV0IHZvdXMgZGV1eCBhbGzDqXMgcmVjZXZvaXIgZ3JhdHVpdGVtZW50IDEw4oKsIGVuXHJcbiAgICAgICAgICAgICAgICBCaXRjb2luXHJcbiAgICAgICAgICAgICAgICBxdWFuZCB2b3VzIGFsbGV6IGFjaGV0ZXIgdm90cmUgcHJlbWnDqHJlIGNhcnRlIGdyYXBoaXF1ZSBzdXIgdW5lIGRlIG5vcyBib3V0aXF1ZXMgcGFydGVuYWlyZXNcclxuICAgICAgICAgICAgICAgICFcclxuICAgICAgICAgICAgICA8L3A+XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleC1ub25lIG10LWF1dG8gYmctd2hpdGUgcm91bmRlZC1iIHJvdW5kZWQtdC1ub25lIG92ZXJmbG93LWhpZGRlbiBzaGFkb3cgcHktNlwiPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmxleCBmbGV4LXdyYXAgbm8tdW5kZXJsaW5lIGhvdmVyOm5vLXVuZGVybGluZVwiPlxyXG4gICAgICAgICAgICAgIDxwIGNsYXNzPVwidy1mdWxsIHRleHQtZ3JheS02MDAgdGV4dC14cyBtZDp0ZXh0LXNtIHB4LTZcIj5cclxuICAgICAgICAgICAgICAgIExpcmUgbGEgc3VpdGUgZGUgbCdhcnRpY2xlXHJcbiAgICAgICAgICAgICAgPC9wPlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvYT5cclxuICAgICAgPC9kaXY+XHJcbiAgICAgIDxkaXYgY2xhc3M9XCJ3LWZ1bGwgbWQ6dy0xLzMgcC02IGZsZXggZmxleC1jb2wgZmxleC1ncm93IGZsZXgtc2hyaW5rXCI+XHJcbiAgICAgICAgPGEgaHJlZj1cImFydGljbGUuaHRtbFwiPlxyXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImZsZXgtMSBiZy13aGl0ZSByb3VuZGVkLXQgcm91bmRlZC1iLW5vbmUgb3ZlcmZsb3ctaGlkZGVuIHNoYWRvd1wiPlxyXG4gICAgICAgICAgICA8aW1nIHNyYz1cIkAvaW1hZ2VzL2I2YjQ2NzE3OWZlOGM3MDAwZjMxMjlhMmY4YjIzNGFmYjk5ZGM2ZDRmOWRhZTI3NDMzMTRhMTAzNDdiYThkYWUuanBnXCJcclxuICAgICAgICAgICAgICAgICBhbHQ9XCJcIj5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImZsZXgtbm9uZSBtdC1hdXRvIGJnLXdoaXRlIHJvdW5kZWQtYiByb3VuZGVkLXQtbm9uZSBvdmVyZmxvdy1oaWRkZW4gc2hhZG93IHB5LTZcIj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImZsZXggZmxleC13cmFwIG5vLXVuZGVybGluZSBob3Zlcjpuby11bmRlcmxpbmVcIj5cclxuICAgICAgICAgICAgICA8cCBjbGFzcz1cInctZnVsbCB0ZXh0LWdyYXktNjAwIHRleHQteHMgbWQ6dGV4dC1zbSBweC02XCI+XHJcbiAgICAgICAgICAgICAgICBOZXdzXHJcbiAgICAgICAgICAgICAgPC9wPlxyXG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3LWZ1bGwgZm9udC1ib2xkIHRleHQteGwgdGV4dC1ncmF5LTgwMCBweC02XCI+XHJcbiAgICAgICAgICAgICAgICBQYXlQYWwgbGFuY2Ugc2EgcHJvcHJlIGNyeXB0byAhXHJcbiAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgPHAgY2xhc3M9XCJ0ZXh0LWdyYXktODAwIHRleHQtYmFzZSBweC02XCI+XHJcbiAgICAgICAgICAgICAgICBQYXlQYWwgcGVybWV0dHJhIGTDqXNvcm1haXMgw6Agc2VzIHV0aWxpc2F0ZXVycyBhdSBSb3lhdW1lLVVuaSBkJ2FjaGV0ZXIsIGRlIHZlbmRyZSBldCBkZVxyXG4gICAgICAgICAgICAgICAgY29uc2VydmVyIGRlcyBjcnlwdG9zIMOgIHBhcnRpciBkZSBsYSBzZW1haW5lIHByb2NoYWluZS4gTGUgcG9zdCBQYXlQYWwgbGFuY2UgdW4gc2VydmljZSBkZVxyXG4gICAgICAgICAgICAgICAgY3J5cHRvIHRyYWRpbmcgYXUgUm95YXVtZS1VbmkgZXN0IGFwcGFydSBlbiBwcmVtaWVyIHN1ciBUaGUgQmxvY2suXHJcbiAgICAgICAgICAgICAgPC9wPlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImZsZXgtbm9uZSBtdC1hdXRvIGJnLXdoaXRlIHJvdW5kZWQtYiByb3VuZGVkLXQtbm9uZSBvdmVyZmxvdy1oaWRkZW4gc2hhZG93IHB5LTZcIj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImZsZXggZmxleC13cmFwIG5vLXVuZGVybGluZSBob3Zlcjpuby11bmRlcmxpbmVcIj5cclxuICAgICAgICAgICAgICA8cCBjbGFzcz1cInctZnVsbCB0ZXh0LWdyYXktNjAwIHRleHQteHMgbWQ6dGV4dC1zbSBweC02XCI+XHJcbiAgICAgICAgICAgICAgICBMaXJlIGxhIHN1aXRlIGRlIGwnYXJ0aWNsZVxyXG4gICAgICAgICAgICAgIDwvcD5cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICA8L2E+XHJcbiAgICAgIDwvZGl2PlxyXG4gICAgICA8ZGl2IGNsYXNzPVwidy1mdWxsIG1kOnctMS8zIHAtNiBmbGV4IGZsZXgtY29sIGZsZXgtZ3JvdyBmbGV4LXNocmlua1wiPlxyXG4gICAgICAgIDxhIGhyZWY9XCJhcnRpY2xlLmh0bWxcIj5cclxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4LTEgYmctd2hpdGUgcm91bmRlZC10IHJvdW5kZWQtYi1ub25lIG92ZXJmbG93LWhpZGRlbiBzaGFkb3dcIj5cclxuICAgICAgICAgICAgPGltZyBzcmM9XCJAL2ltYWdlcy9jMjliYTVlZWNiMDY1ZjY1MzdiMjUwN2M4MGQzNWViYjhmMDQ4ZjExNGE4OTZkMGYzMTg5YWNmZGEyNTYwMGI4LmpwZ1wiXHJcbiAgICAgICAgICAgICAgICAgYWx0PVwiXCI+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4LW5vbmUgbXQtYXV0byBiZy13aGl0ZSByb3VuZGVkLWIgcm91bmRlZC10LW5vbmUgb3ZlcmZsb3ctaGlkZGVuIHNoYWRvdyBweS02XCI+XHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtd3JhcCBuby11bmRlcmxpbmUgaG92ZXI6bm8tdW5kZXJsaW5lXCI+XHJcbiAgICAgICAgICAgICAgPHAgY2xhc3M9XCJ3LWZ1bGwgdGV4dC1ncmF5LTYwMCB0ZXh0LXhzIG1kOnRleHQtc20gcHgtNlwiPlxyXG4gICAgICAgICAgICAgICAgQml0Y29pbiwgRXRoZXJldW1cclxuICAgICAgICAgICAgICA8L3A+XHJcbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInctZnVsbCBmb250LWJvbGQgdGV4dC14bCB0ZXh0LWdyYXktODAwIHB4LTZcIj5cclxuICAgICAgICAgICAgICAgIEJpdGNvaW4gZXQgRXRoZXJldW0gcG91cnN1aXZlbnQgbGV1ciByw6ljdXDDqXJhdGlvbiBkZXB1aXMgbGUgY3Jhc2ggZHUgbWFyY2jDqSBkZSBtYWlcclxuICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICA8cCBjbGFzcz1cInRleHQtZ3JheS04MDAgdGV4dC1iYXNlIHB4LTZcIj5cclxuICAgICAgICAgICAgICAgIExlcyBwcmluY2lwYWxlcyBjcnlwdG8tbW9ubmFpZXMgb250IHRlcm1pbsOpIGxhIHNlbWFpbmUgZW4gZm9yY2UsIGFsb3JzIHF1ZSBsZXMgZm9uZGFtZW50YXV4XHJcbiAgICAgICAgICAgICAgICBzb2xpZGVzIHBvdXIgQml0Y29pbiBldCBFdGhlcmV1bSByZXZpZW5uZW50LlxyXG4gICAgICAgICAgICAgIDwvcD5cclxuICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4LW5vbmUgbXQtYXV0byBiZy13aGl0ZSByb3VuZGVkLWIgcm91bmRlZC10LW5vbmUgb3ZlcmZsb3ctaGlkZGVuIHNoYWRvdyBweS02XCI+XHJcbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtd3JhcCBuby11bmRlcmxpbmUgaG92ZXI6bm8tdW5kZXJsaW5lXCI+XHJcbiAgICAgICAgICAgICAgPHAgY2xhc3M9XCJ3LWZ1bGwgdGV4dC1ncmF5LTYwMCB0ZXh0LXhzIG1kOnRleHQtc20gcHgtNlwiPlxyXG4gICAgICAgICAgICAgICAgTGlyZSBsYSBzdWl0ZSBkZSBsJ2FydGljbGVcclxuICAgICAgICAgICAgICA8L3A+XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9hPlxyXG4gICAgICA8L2Rpdj5cclxuICAgIDwvZGl2PlxyXG4gICAgPGRpdiBjbGFzcz1cImp1c3RpZnktY2VudGVyIGZsZXhcIj5cclxuICAgICAgPGEgaHJlZj1cImFydGljbGVzLmh0bWxcIlxyXG4gICAgICAgICBjbGFzcz1cImJnLW1pbmVyYmFuZCB0ZXh0LXdoaXRlIG14LWF1dG8gbGc6bXgtMCBob3Zlcjp1bmRlcmxpbmUgZm9udC1ib2xkIHJvdW5kZWQtZnVsbCBteS02IHB5LTQgcHgtOCBzaGFkb3ctbGcgZm9jdXM6b3V0bGluZS1ub25lIGZvY3VzOnNoYWRvdy1vdXRsaW5lIHRyYW5zZm9ybSB0cmFuc2l0aW9uIGhvdmVyOnNjYWxlLTEwNSBkdXJhdGlvbi0zMDAgZWFzZS1pbi1vdXRcIj5cclxuICAgICAgICBQYXJjb3VyaXIgdG91cyBsZXMgYXJ0aWNsZXNcclxuICAgICAgPC9hPlxyXG4gICAgPC9kaXY+XHJcbiAgPC9zZWN0aW9uPlxyXG48L3RlbXBsYXRlPlxyXG5cclxuPHNjcmlwdD5cclxuZXhwb3J0IGRlZmF1bHQge1xyXG4gIG5hbWU6IFwiaG9tZXBhZ2VBY3R1c1wiXHJcbn1cclxuPC9zY3JpcHQ+XHJcblxyXG48c3R5bGUgc2NvcGVkPlxyXG5cclxuPC9zdHlsZT5cclxuIiwiPHRlbXBsYXRlPlxyXG4gIDxkaXYgY2xhc3M9XCJwdC0yNFwiIGlkPVwiZmlyc3Qtc2VjdGlvblwiPlxyXG4gICAgPGRpdiBjbGFzcz1cImNvbnRhaW5lciBweC0zIG14LWF1dG8gZmxleCBmbGV4LXdyYXAgZmxleC1jb2wgbWQ6ZmxleC1yb3cgaXRlbXMtY2VudGVyXCI+XHJcbiAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtY29sIHctZnVsbCBtZDp3LTIvNSBqdXN0aWZ5LWNlbnRlciBpdGVtcy1zdGFydCB0ZXh0LWNlbnRlciBtZDp0ZXh0LWxlZnRcIj5cclxuICAgICAgICA8aDEgY2xhc3M9XCJsb3dlcmNhc2UgbXktNCB0ZXh0LWNlbnRlciB3LWZ1bGwgbWQ6dGV4dC1sZWZ0IHRleHQtNnhsIG1kOnRleHQtN3hsIGZvbnQtYm9sZCBsZWFkaW5nLXRpZ2h0XCI+XHJcbiAgICAgICAgICBNaW5lcmJhbmRcclxuICAgICAgICA8L2gxPlxyXG4gICAgICAgIDxwIGNsYXNzPVwibGVhZGluZy1ub3JtYWwgdGV4dC0yeGwgbWItOFwiPlxyXG4gICAgICAgICAgQ2FsY3VsZXIgdm90cmUgaGFzaCBldCBpbmZvcm1leiB2b3VzIHN1ciBsZXMgZGVybmnDqHJlcyBub3V2ZWF1dMOpcyBkZSBsYSBjcnlwdG8gIVxyXG4gICAgICAgIDwvcD5cclxuICAgICAgICA8YSBocmVmPVwiaGFzaC5odG1sXCJcclxuICAgICAgICAgICBjbGFzcz1cIm14LWF1dG8gbGc6bXgtMCBob3Zlcjp1bmRlcmxpbmUgYmctd2hpdGUgdGV4dC1ncmF5LTgwMCBmb250LWJvbGQgcm91bmRlZC1mdWxsIG15LTYgcHktNCBweC04IHNoYWRvdy1sZyBmb2N1czpvdXRsaW5lLW5vbmUgZm9jdXM6c2hhZG93LW91dGxpbmUgdHJhbnNmb3JtIHRyYW5zaXRpb24gaG92ZXI6c2NhbGUtMTA1IGR1cmF0aW9uLTMwMCBlYXNlLWluLW91dFwiPlxyXG4gICAgICAgICAgQ2FsY3VsZXIgdm90cmUgaGFzaFxyXG4gICAgICAgIDwvYT5cclxuICAgICAgPC9kaXY+XHJcbiAgICAgIDwhLS1SaWdodCBDb2wtLT5cclxuICAgICAgPGRpdiBjbGFzcz1cInctZnVsbCBtZDp3LTMvNSBweS02IHRleHQtY2VudGVyXCI+XHJcbiAgICAgICAgPGltZyBjbGFzcz1cInctZnVsbCBtZDp3LTQvNSB6LTUwXCIgc3JjPVwiQC9pbWFnZXMvY3J5cHRvbWluaW5nLnN2Z1wiXHJcbiAgICAgICAgICAgICBhbHQ9XCJDYXJ0ZXMgZ3JhcGhpcXVlcyBtaW5hbnQgZHUgQml0Y29pblwiLz5cclxuICAgICAgPC9kaXY+XHJcbiAgICA8L2Rpdj5cclxuICA8L2Rpdj5cclxuICA8ZGl2IGNsYXNzPVwicmVsYXRpdmUgLW10LTEyIGxnOi1tdC0yNFwiPlxyXG4gICAgPHN2ZyB2aWV3Qm94PVwiMCAwIDE0MjggMTc0XCIgdmVyc2lvbj1cIjEuMVwiIHhtbG5zPVwiaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmdcIlxyXG4gICAgPlxyXG4gICAgICA8ZyBzdHJva2U9XCJub25lXCIgc3Ryb2tlLXdpZHRoPVwiMVwiIGZpbGw9XCJub25lXCIgZmlsbC1ydWxlPVwiZXZlbm9kZFwiPlxyXG4gICAgICAgIDxnIHRyYW5zZm9ybT1cInRyYW5zbGF0ZSgtMi4wMDAwMDAsIDQ0LjAwMDAwMClcIiBmaWxsPVwiI0ZGRkZGRlwiIGZpbGwtcnVsZT1cIm5vbnplcm9cIj5cclxuICAgICAgICAgIDxwYXRoIGQ9XCJNMCwwIEM5MC43MjgzNDA0LDAuOTI3NTI3OTEzIDE0Ny45MTI3NTIsMjcuMTg3OTI3IDI5MS45MTAxNzgsNTkuOTExOTAwMyBDMzg3LjkwODQ2Miw4MS43Mjc4ODI2IDU0My42MDUwNjksODkuMzM0Nzg1IDc1OSw4Mi43MzI2MDc4IEM0NjkuMzM2MDY1LDE1Ni4yNTQzNTIgMjE2LjMzNjA2NSwxNTMuNjY3OSAwLDc0Ljk3MzI0OTZcIlxyXG4gICAgICAgICAgICAgICAgb3BhY2l0eT1cIjAuMTAwMDAwMDAxXCI+PC9wYXRoPlxyXG4gICAgICAgICAgPHBhdGhcclxuICAgICAgICAgICAgICBkPVwiTTEwMCwxMDQuNzA4NDk4IEMyNzcuNDEzMzMzLDcyLjIzNDU5NDkgNDI2LjE0Nzg3Nyw1Mi41MjQ2NjU3IDU0Ni4yMDM2MzMsNDUuNTc4NzEwMSBDNjY2LjI1OTM4OSwzOC42MzI3NTQ2IDgxMC41MjQ4NDUsNDEuNzk3OTA2OCA5NzksNTUuMDc0MTY2OCBDOTMxLjA2OTk2NSw1Ni4xMjI1MTEgODEwLjMwMzI2Niw3NC44NDU1MTQxIDYxNi42OTk5MDMsMTExLjI0MzE3NiBDNDIzLjA5NjUzOSwxNDcuNjQwODM4IDI1MC44NjMyMzgsMTQ1LjQ2MjYxMiAxMDAsMTA0LjcwODQ5OCBaXCJcclxuICAgICAgICAgICAgICBvcGFjaXR5PVwiMC4xMDAwMDAwMDFcIlxyXG4gICAgICAgICAgPjwvcGF0aD5cclxuICAgICAgICAgIDxwYXRoIGQ9XCJNMTA0Niw1MS42NTIxMjc2IEMxMTMwLjgzMDQ1LDI5LjMyODgxMiAxMjc5LjA4MzE4LDE3LjYwNzg4MyAxNDM5LDQwLjE2NTY4MDYgTDE0MzksMTIwIEMxMjcxLjE3MjExLDc3Ljk0MzUzMTIgMTE0MC4xNzIxMSw1NS4xNjA5MDcxIDEwNDYsNTEuNjUyMTI3NiBaXCJcclxuICAgICAgICAgICAgICAgIGlkPVwiUGF0aC00XCIgb3BhY2l0eT1cIjAuMjAwMDAwMDAzXCI+PC9wYXRoPlxyXG4gICAgICAgIDwvZz5cclxuICAgICAgICA8ZyB0cmFuc2Zvcm09XCJ0cmFuc2xhdGUoLTQuMDAwMDAwLCA3Ni4wMDAwMDApXCIgZmlsbD1cIiNGRkZGRkZcIiBmaWxsLXJ1bGU9XCJub256ZXJvXCI+XHJcbiAgICAgICAgICA8cGF0aFxyXG4gICAgICAgICAgICAgIGQ9XCJNMC40NTcsMzQuMDM1IEM1Ny4wODYsNTMuMTk4IDk4LjIwOCw2NS44MDkgMTIzLjgyMiw3MS44NjUgQzE4MS40NTQsODUuNDk1IDIzNC4yOTUsOTAuMjkgMjcyLjAzMyw5My40NTkgQzMxMS4zNTUsOTYuNzU5IDM5Ni42MzUsOTUuODAxIDQ2MS4wMjUsOTEuNjYzIEM0ODYuNzYsOTAuMDEgNTE4LjcyNyw4Ni4zNzIgNTU2LjkyNiw4MC43NTIgQzU5NS43NDcsNzQuNTk2IDYyMi4zNzIsNzAuMDA4IDYzNi43OTksNjYuOTkxIEM2NjMuOTEzLDYxLjMyNCA3MTIuNTAxLDQ5LjUwMyA3MjcuNjA1LDQ2LjEyOCBDNzgwLjQ3LDM0LjMxNyA4MTguODM5LDIyLjUzMiA4NTYuMzI0LDE1LjkwNCBDOTIyLjY4OSw0LjE2OSA5NTUuNjc2LDIuNTIyIDEwMTEuMTg1LDAuNDMyIEMxMDYwLjcwNSwxLjQ3NyAxMDk3LjM5LDMuMTI5IDExMjEuMjM2LDUuMzg3IEMxMTYxLjcwMyw5LjIxOSAxMjA4LjYyMSwxNy44MjEgMTIzNS40LDIyLjMwNCBDMTI4NS44NTUsMzAuNzQ4IDEzNTQuMzUxLDQ3LjQzMiAxNDQwLjg4Niw3Mi4zNTQgTDE0NDEuMTkxLDEwNC4zNTIgTDEuMTIxLDEwNC4wMzEgTDAuNDU3LDM0LjAzNSBaXCJcclxuICAgICAgICAgID48L3BhdGg+XHJcbiAgICAgICAgPC9nPlxyXG4gICAgICA8L2c+XHJcbiAgICA8L3N2Zz5cclxuICA8L2Rpdj5cclxuPC90ZW1wbGF0ZT5cclxuXHJcbjxzY3JpcHQ+XHJcbmV4cG9ydCBkZWZhdWx0IHtcclxuICBuYW1lOiBcImhvbWVwYWdlTWFpblwiXHJcbn1cclxuPC9zY3JpcHQ+XHJcblxyXG48c3R5bGUgc2NvcGVkPlxyXG5cclxuPC9zdHlsZT5cclxuIiwiPHRlbXBsYXRlPlxyXG4gIDxzZWN0aW9uIGNsYXNzPVwiYmctd2hpdGUgYm9yZGVyLWIgcHktOFwiPlxyXG4gICAgPGRpdiBjbGFzcz1cImNvbnRhaW5lciBtYXgtdy01eGwgbXgtYXV0byBtLThcIj5cclxuICAgICAgPGgyIGNsYXNzPVwidy1mdWxsIG15LTIgdGV4dC01eGwgZm9udC1ib2xkIGxlYWRpbmctdGlnaHQgdGV4dC1jZW50ZXIgdGV4dC1ncmF5LTgwMFwiPlxyXG4gICAgICAgIENhbGN1bGF0cmljZSA8c3BhbiBjbGFzcz1cInRleHQtbWluZXJiYW5kLWN5YW5cIj5oYXNoPC9zcGFuPlxyXG4gICAgICA8L2gyPlxyXG4gICAgICA8ZGl2IGNsYXNzPVwidy1mdWxsIG1iLTRcIj5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwiaC0xIG14LWF1dG8gZ3JhZGllbnQgdy02NCBvcGFjaXR5LTI1IG15LTAgcHktMCByb3VuZGVkLXRcIj48L2Rpdj5cclxuICAgICAgPC9kaXY+XHJcbiAgICAgIDxkaXYgY2xhc3M9XCJmbGV4IGZsZXgtd3JhcFwiPlxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJ3LTUvNiBzbTp3LTEvMiBwLTZcIj5cclxuICAgICAgICAgIDxoMyBjbGFzcz1cInRleHQtM3hsIHRleHQtZ3JheS04MDAgZm9udC1ib2xkIGxlYWRpbmctbm9uZSBtYi0zXCI+XHJcbiAgICAgICAgICAgIFbDqXJpZmllelxyXG4gICAgICAgICAgPC9oMz5cclxuICAgICAgICAgIDxwIGNsYXNzPVwidGV4dC1ncmF5LTYwMCBtYi04XCI+XHJcbiAgICAgICAgICAgIFbDqXJpZmlleiBsZXMgZ2FpbnMgcG90ZW50aWVscyBkZSB2b3RyZSBtYXTDqXJpZWwgZ3LDomNlIMOgIG5vdHJlIGNhbGN1bGF0ZXVyIGRlIGhhc2ggbWlzIMOgIGpvdXIgZW5cclxuICAgICAgICAgICAgdGVtcHMgcsOpZWxcclxuICAgICAgICAgIDwvcD5cclxuICAgICAgICAgIDxhIGhyZWY9XCJoYXNoLmh0bWxcIlxyXG4gICAgICAgICAgICAgY2xhc3M9XCJiZy1taW5lcmJhbmQgdGV4dC13aGl0ZSBteC1hdXRvIGxnOm14LTAgaG92ZXI6dW5kZXJsaW5lIGZvbnQtYm9sZCByb3VuZGVkLWZ1bGwgbXktNiBweS00IHB4LTggc2hhZG93LWxnIGZvY3VzOm91dGxpbmUtbm9uZSBmb2N1czpzaGFkb3ctb3V0bGluZSB0cmFuc2Zvcm0gdHJhbnNpdGlvbiBob3ZlcjpzY2FsZS0xMDUgZHVyYXRpb24tMzAwIGVhc2UtaW4tb3V0XCI+XHJcbiAgICAgICAgICAgIENhbGN1bGVyIHZvdHJlIGhhc2hcclxuICAgICAgICAgIDwvYT5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwidy1mdWxsIHNtOnctMS8yIHAtNlwiPlxyXG4gICAgICAgICAgPGltZyBzcmM9XCJAL2ltYWdlcy91bmRyYXdfQ2FsY3VsYXRvcl8wZXZ5LnN2Z1wiIGFsdD1cIkNhbGN1bGF0cmljZVwiPlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgICA8L2Rpdj5cclxuICAgICAgPGRpdiBjbGFzcz1cImZsZXggZmxleC13cmFwIGZsZXgtY29sLXJldmVyc2Ugc206ZmxleC1yb3dcIj5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwidy1mdWxsIHNtOnctMS8yIHAtNiBtdC02XCI+XHJcbiAgICAgICAgICA8aW1nIHNyYz1cIkAvaW1hZ2VzL3VuZHJhd19zcGxpdF90ZXN0aW5nX2wxdXcuc3ZnXCIgYWx0PVwiQ29tcGFyYWlzb25cIj5cclxuICAgICAgICA8L2Rpdj5cclxuICAgICAgICA8ZGl2IGNsYXNzPVwidy1mdWxsIHNtOnctMS8yIHAtNiBtdC02XCI+XHJcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiYWxpZ24tbWlkZGxlXCI+XHJcbiAgICAgICAgICAgIDxoMyBjbGFzcz1cInRleHQtM3hsIHRleHQtZ3JheS04MDAgZm9udC1ib2xkIGxlYWRpbmctbm9uZSBtYi0zXCI+XHJcbiAgICAgICAgICAgICAgQ29tcGFyZXpcclxuICAgICAgICAgICAgPC9oMz5cclxuICAgICAgICAgICAgPHAgY2xhc3M9XCJ0ZXh0LWdyYXktNjAwIG1iLThcIj5cclxuICAgICAgICAgICAgICBDb21wYXJleiBsZXMgZ2FpbnMgcG90ZW50aWVscyBkZSB2b3RyZSBtYXTDqXJpZWwgYXZlYyBkJ2F1dHJlcyBjb21wb3NhbnRzXHJcbiAgICAgICAgICAgIDwvcD5cclxuICAgICAgICAgICAgPGEgaHJlZj1cImNvbXBhcmVyLmh0bWxcIlxyXG4gICAgICAgICAgICAgICBjbGFzcz1cImJnLW1pbmVyYmFuZCB0ZXh0LXdoaXRlIG14LWF1dG8gbGc6bXgtMCBob3Zlcjp1bmRlcmxpbmUgZm9udC1ib2xkIHJvdW5kZWQtZnVsbCBteS02IHB5LTQgcHgtOCBzaGFkb3ctbGcgZm9jdXM6b3V0bGluZS1ub25lIGZvY3VzOnNoYWRvdy1vdXRsaW5lIHRyYW5zZm9ybSB0cmFuc2l0aW9uIGhvdmVyOnNjYWxlLTEwNSBkdXJhdGlvbi0zMDAgZWFzZS1pbi1vdXRcIj5cclxuICAgICAgICAgICAgICBDb21wYXJleiB2b3RyZSBtYXTDqXJpZWxcclxuICAgICAgICAgICAgPC9hPlxyXG4gICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICAgIDwvZGl2PlxyXG4gICAgPC9kaXY+XHJcbiAgPC9zZWN0aW9uPlxyXG48L3RlbXBsYXRlPlxyXG5cclxuPHNjcmlwdD5cclxuZXhwb3J0IGRlZmF1bHQge1xyXG4gIG5hbWU6IFwiaG9tZXBhZ2VTb2Z0d2FyZXNcIlxyXG59XHJcbjwvc2NyaXB0PlxyXG5cclxuPHN0eWxlIHNjb3BlZD5cclxuXHJcbjwvc3R5bGU+XHJcbiIsImltcG9ydCB7IHJlbmRlciB9IGZyb20gXCIuL2Zvb3RlckxheW91dC52dWU/dnVlJnR5cGU9dGVtcGxhdGUmaWQ9Y2U4N2MxN2Mmc2NvcGVkPXRydWVcIlxuaW1wb3J0IHNjcmlwdCBmcm9tIFwiLi9mb290ZXJMYXlvdXQudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzXCJcbmV4cG9ydCAqIGZyb20gXCIuL2Zvb3RlckxheW91dC52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anNcIlxuc2NyaXB0LnJlbmRlciA9IHJlbmRlclxuc2NyaXB0Ll9fc2NvcGVJZCA9IFwiZGF0YS12LWNlODdjMTdjXCJcbi8qIGhvdCByZWxvYWQgKi9cbmlmIChtb2R1bGUuaG90KSB7XG4gIHNjcmlwdC5fX2htcklkID0gXCJjZTg3YzE3Y1wiXG4gIGNvbnN0IGFwaSA9IF9fVlVFX0hNUl9SVU5USU1FX19cbiAgbW9kdWxlLmhvdC5hY2NlcHQoKVxuICBpZiAoIWFwaS5jcmVhdGVSZWNvcmQoJ2NlODdjMTdjJywgc2NyaXB0KSkge1xuICAgIGFwaS5yZWxvYWQoJ2NlODdjMTdjJywgc2NyaXB0KVxuICB9XG4gIFxuICBtb2R1bGUuaG90LmFjY2VwdChcIi4vZm9vdGVyTGF5b3V0LnZ1ZT92dWUmdHlwZT10ZW1wbGF0ZSZpZD1jZTg3YzE3YyZzY29wZWQ9dHJ1ZVwiLCAoKSA9PiB7XG4gICAgYXBpLnJlcmVuZGVyKCdjZTg3YzE3YycsIHJlbmRlcilcbiAgfSlcblxufVxuXG5zY3JpcHQuX19maWxlID0gXCJhc3NldHMvdnVlL2xheW91dHMvZm9vdGVyTGF5b3V0LnZ1ZVwiXG5cbmV4cG9ydCBkZWZhdWx0IHNjcmlwdCIsImltcG9ydCB7IHJlbmRlciB9IGZyb20gXCIuL25hdmJhci52dWU/dnVlJnR5cGU9dGVtcGxhdGUmaWQ9MzY4YjRlMjZcIlxuaW1wb3J0IHNjcmlwdCBmcm9tIFwiLi9uYXZiYXIudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzXCJcbmV4cG9ydCAqIGZyb20gXCIuL25hdmJhci52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anNcIlxuc2NyaXB0LnJlbmRlciA9IHJlbmRlclxuLyogaG90IHJlbG9hZCAqL1xuaWYgKG1vZHVsZS5ob3QpIHtcbiAgc2NyaXB0Ll9faG1ySWQgPSBcIjM2OGI0ZTI2XCJcbiAgY29uc3QgYXBpID0gX19WVUVfSE1SX1JVTlRJTUVfX1xuICBtb2R1bGUuaG90LmFjY2VwdCgpXG4gIGlmICghYXBpLmNyZWF0ZVJlY29yZCgnMzY4YjRlMjYnLCBzY3JpcHQpKSB7XG4gICAgYXBpLnJlbG9hZCgnMzY4YjRlMjYnLCBzY3JpcHQpXG4gIH1cbiAgXG4gIG1vZHVsZS5ob3QuYWNjZXB0KFwiLi9uYXZiYXIudnVlP3Z1ZSZ0eXBlPXRlbXBsYXRlJmlkPTM2OGI0ZTI2XCIsICgpID0+IHtcbiAgICBhcGkucmVyZW5kZXIoJzM2OGI0ZTI2JywgcmVuZGVyKVxuICB9KVxuXG59XG5cbnNjcmlwdC5fX2ZpbGUgPSBcImFzc2V0cy92dWUvbGF5b3V0cy9uYXZiYXIudnVlXCJcblxuZXhwb3J0IGRlZmF1bHQgc2NyaXB0IiwiaW1wb3J0IHsgcmVuZGVyIH0gZnJvbSBcIi4vaG9tZXBhZ2UudnVlP3Z1ZSZ0eXBlPXRlbXBsYXRlJmlkPTMxY2Q0NmYwJnNjb3BlZD10cnVlXCJcbmltcG9ydCBzY3JpcHQgZnJvbSBcIi4vaG9tZXBhZ2UudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzXCJcbmV4cG9ydCAqIGZyb20gXCIuL2hvbWVwYWdlLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qc1wiXG5zY3JpcHQucmVuZGVyID0gcmVuZGVyXG5zY3JpcHQuX19zY29wZUlkID0gXCJkYXRhLXYtMzFjZDQ2ZjBcIlxuLyogaG90IHJlbG9hZCAqL1xuaWYgKG1vZHVsZS5ob3QpIHtcbiAgc2NyaXB0Ll9faG1ySWQgPSBcIjMxY2Q0NmYwXCJcbiAgY29uc3QgYXBpID0gX19WVUVfSE1SX1JVTlRJTUVfX1xuICBtb2R1bGUuaG90LmFjY2VwdCgpXG4gIGlmICghYXBpLmNyZWF0ZVJlY29yZCgnMzFjZDQ2ZjAnLCBzY3JpcHQpKSB7XG4gICAgYXBpLnJlbG9hZCgnMzFjZDQ2ZjAnLCBzY3JpcHQpXG4gIH1cbiAgXG4gIG1vZHVsZS5ob3QuYWNjZXB0KFwiLi9ob21lcGFnZS52dWU/dnVlJnR5cGU9dGVtcGxhdGUmaWQ9MzFjZDQ2ZjAmc2NvcGVkPXRydWVcIiwgKCkgPT4ge1xuICAgIGFwaS5yZXJlbmRlcignMzFjZDQ2ZjAnLCByZW5kZXIpXG4gIH0pXG5cbn1cblxuc2NyaXB0Ll9fZmlsZSA9IFwiYXNzZXRzL3Z1ZS9wYWdlcy9ob21lcGFnZS52dWVcIlxuXG5leHBvcnQgZGVmYXVsdCBzY3JpcHQiLCJpbXBvcnQgeyByZW5kZXIgfSBmcm9tIFwiLi9ob21lcGFnZUFjdHVzLnZ1ZT92dWUmdHlwZT10ZW1wbGF0ZSZpZD02MTIxMzdmMiZzY29wZWQ9dHJ1ZVwiXG5pbXBvcnQgc2NyaXB0IGZyb20gXCIuL2hvbWVwYWdlQWN0dXMudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzXCJcbmV4cG9ydCAqIGZyb20gXCIuL2hvbWVwYWdlQWN0dXMudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzXCJcbnNjcmlwdC5yZW5kZXIgPSByZW5kZXJcbnNjcmlwdC5fX3Njb3BlSWQgPSBcImRhdGEtdi02MTIxMzdmMlwiXG4vKiBob3QgcmVsb2FkICovXG5pZiAobW9kdWxlLmhvdCkge1xuICBzY3JpcHQuX19obXJJZCA9IFwiNjEyMTM3ZjJcIlxuICBjb25zdCBhcGkgPSBfX1ZVRV9ITVJfUlVOVElNRV9fXG4gIG1vZHVsZS5ob3QuYWNjZXB0KClcbiAgaWYgKCFhcGkuY3JlYXRlUmVjb3JkKCc2MTIxMzdmMicsIHNjcmlwdCkpIHtcbiAgICBhcGkucmVsb2FkKCc2MTIxMzdmMicsIHNjcmlwdClcbiAgfVxuICBcbiAgbW9kdWxlLmhvdC5hY2NlcHQoXCIuL2hvbWVwYWdlQWN0dXMudnVlP3Z1ZSZ0eXBlPXRlbXBsYXRlJmlkPTYxMjEzN2YyJnNjb3BlZD10cnVlXCIsICgpID0+IHtcbiAgICBhcGkucmVyZW5kZXIoJzYxMjEzN2YyJywgcmVuZGVyKVxuICB9KVxuXG59XG5cbnNjcmlwdC5fX2ZpbGUgPSBcImFzc2V0cy92dWUvdGVtcGxhdGUtcGFydC9ob21lcGFnZUFjdHVzLnZ1ZVwiXG5cbmV4cG9ydCBkZWZhdWx0IHNjcmlwdCIsImltcG9ydCB7IHJlbmRlciB9IGZyb20gXCIuL2hvbWVwYWdlTWFpbi52dWU/dnVlJnR5cGU9dGVtcGxhdGUmaWQ9MmU4MmY4MzImc2NvcGVkPXRydWVcIlxuaW1wb3J0IHNjcmlwdCBmcm9tIFwiLi9ob21lcGFnZU1haW4udnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzXCJcbmV4cG9ydCAqIGZyb20gXCIuL2hvbWVwYWdlTWFpbi52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anNcIlxuc2NyaXB0LnJlbmRlciA9IHJlbmRlclxuc2NyaXB0Ll9fc2NvcGVJZCA9IFwiZGF0YS12LTJlODJmODMyXCJcbi8qIGhvdCByZWxvYWQgKi9cbmlmIChtb2R1bGUuaG90KSB7XG4gIHNjcmlwdC5fX2htcklkID0gXCIyZTgyZjgzMlwiXG4gIGNvbnN0IGFwaSA9IF9fVlVFX0hNUl9SVU5USU1FX19cbiAgbW9kdWxlLmhvdC5hY2NlcHQoKVxuICBpZiAoIWFwaS5jcmVhdGVSZWNvcmQoJzJlODJmODMyJywgc2NyaXB0KSkge1xuICAgIGFwaS5yZWxvYWQoJzJlODJmODMyJywgc2NyaXB0KVxuICB9XG4gIFxuICBtb2R1bGUuaG90LmFjY2VwdChcIi4vaG9tZXBhZ2VNYWluLnZ1ZT92dWUmdHlwZT10ZW1wbGF0ZSZpZD0yZTgyZjgzMiZzY29wZWQ9dHJ1ZVwiLCAoKSA9PiB7XG4gICAgYXBpLnJlcmVuZGVyKCcyZTgyZjgzMicsIHJlbmRlcilcbiAgfSlcblxufVxuXG5zY3JpcHQuX19maWxlID0gXCJhc3NldHMvdnVlL3RlbXBsYXRlLXBhcnQvaG9tZXBhZ2VNYWluLnZ1ZVwiXG5cbmV4cG9ydCBkZWZhdWx0IHNjcmlwdCIsImltcG9ydCB7IHJlbmRlciB9IGZyb20gXCIuL2hvbWVwYWdlU29mdHdhcmVzLnZ1ZT92dWUmdHlwZT10ZW1wbGF0ZSZpZD0xYWEyMWRlZSZzY29wZWQ9dHJ1ZVwiXG5pbXBvcnQgc2NyaXB0IGZyb20gXCIuL2hvbWVwYWdlU29mdHdhcmVzLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qc1wiXG5leHBvcnQgKiBmcm9tIFwiLi9ob21lcGFnZVNvZnR3YXJlcy52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anNcIlxuc2NyaXB0LnJlbmRlciA9IHJlbmRlclxuc2NyaXB0Ll9fc2NvcGVJZCA9IFwiZGF0YS12LTFhYTIxZGVlXCJcbi8qIGhvdCByZWxvYWQgKi9cbmlmIChtb2R1bGUuaG90KSB7XG4gIHNjcmlwdC5fX2htcklkID0gXCIxYWEyMWRlZVwiXG4gIGNvbnN0IGFwaSA9IF9fVlVFX0hNUl9SVU5USU1FX19cbiAgbW9kdWxlLmhvdC5hY2NlcHQoKVxuICBpZiAoIWFwaS5jcmVhdGVSZWNvcmQoJzFhYTIxZGVlJywgc2NyaXB0KSkge1xuICAgIGFwaS5yZWxvYWQoJzFhYTIxZGVlJywgc2NyaXB0KVxuICB9XG4gIFxuICBtb2R1bGUuaG90LmFjY2VwdChcIi4vaG9tZXBhZ2VTb2Z0d2FyZXMudnVlP3Z1ZSZ0eXBlPXRlbXBsYXRlJmlkPTFhYTIxZGVlJnNjb3BlZD10cnVlXCIsICgpID0+IHtcbiAgICBhcGkucmVyZW5kZXIoJzFhYTIxZGVlJywgcmVuZGVyKVxuICB9KVxuXG59XG5cbnNjcmlwdC5fX2ZpbGUgPSBcImFzc2V0cy92dWUvdGVtcGxhdGUtcGFydC9ob21lcGFnZVNvZnR3YXJlcy52dWVcIlxuXG5leHBvcnQgZGVmYXVsdCBzY3JpcHQiLCJleHBvcnQgeyBkZWZhdWx0IH0gZnJvbSBcIi0hLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/P2Nsb25lZFJ1bGVTZXQtMS51c2VbMF0hLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3Z1ZS1sb2FkZXIvZGlzdC9pbmRleC5qcz8/cnVsZVNldFswXS51c2VbMF0hLi9mb290ZXJMYXlvdXQudnVlP3Z1ZSZ0eXBlPXNjcmlwdCZsYW5nPWpzXCI7IGV4cG9ydCAqIGZyb20gXCItIS4uLy4uLy4uL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzPz9jbG9uZWRSdWxlU2V0LTEudXNlWzBdIS4uLy4uLy4uL25vZGVfbW9kdWxlcy92dWUtbG9hZGVyL2Rpc3QvaW5kZXguanM/P3J1bGVTZXRbMF0udXNlWzBdIS4vZm9vdGVyTGF5b3V0LnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qc1wiIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCItIS4uLy4uLy4uL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzPz9jbG9uZWRSdWxlU2V0LTEudXNlWzBdIS4uLy4uLy4uL25vZGVfbW9kdWxlcy92dWUtbG9hZGVyL2Rpc3QvaW5kZXguanM/P3J1bGVTZXRbMF0udXNlWzBdIS4vbmF2YmFyLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qc1wiOyBleHBvcnQgKiBmcm9tIFwiLSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcz8/Y2xvbmVkUnVsZVNldC0xLnVzZVswXSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvdnVlLWxvYWRlci9kaXN0L2luZGV4LmpzPz9ydWxlU2V0WzBdLnVzZVswXSEuL25hdmJhci52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anNcIiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcz8/Y2xvbmVkUnVsZVNldC0xLnVzZVswXSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvdnVlLWxvYWRlci9kaXN0L2luZGV4LmpzPz9ydWxlU2V0WzBdLnVzZVswXSEuL2hvbWVwYWdlLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qc1wiOyBleHBvcnQgKiBmcm9tIFwiLSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcz8/Y2xvbmVkUnVsZVNldC0xLnVzZVswXSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvdnVlLWxvYWRlci9kaXN0L2luZGV4LmpzPz9ydWxlU2V0WzBdLnVzZVswXSEuL2hvbWVwYWdlLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qc1wiIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCItIS4uLy4uLy4uL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzPz9jbG9uZWRSdWxlU2V0LTEudXNlWzBdIS4uLy4uLy4uL25vZGVfbW9kdWxlcy92dWUtbG9hZGVyL2Rpc3QvaW5kZXguanM/P3J1bGVTZXRbMF0udXNlWzBdIS4vaG9tZXBhZ2VBY3R1cy52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anNcIjsgZXhwb3J0ICogZnJvbSBcIi0hLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/P2Nsb25lZFJ1bGVTZXQtMS51c2VbMF0hLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3Z1ZS1sb2FkZXIvZGlzdC9pbmRleC5qcz8/cnVsZVNldFswXS51c2VbMF0hLi9ob21lcGFnZUFjdHVzLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qc1wiIiwiZXhwb3J0IHsgZGVmYXVsdCB9IGZyb20gXCItIS4uLy4uLy4uL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzPz9jbG9uZWRSdWxlU2V0LTEudXNlWzBdIS4uLy4uLy4uL25vZGVfbW9kdWxlcy92dWUtbG9hZGVyL2Rpc3QvaW5kZXguanM/P3J1bGVTZXRbMF0udXNlWzBdIS4vaG9tZXBhZ2VNYWluLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qc1wiOyBleHBvcnQgKiBmcm9tIFwiLSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcz8/Y2xvbmVkUnVsZVNldC0xLnVzZVswXSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvdnVlLWxvYWRlci9kaXN0L2luZGV4LmpzPz9ydWxlU2V0WzBdLnVzZVswXSEuL2hvbWVwYWdlTWFpbi52dWU/dnVlJnR5cGU9c2NyaXB0Jmxhbmc9anNcIiIsImV4cG9ydCB7IGRlZmF1bHQgfSBmcm9tIFwiLSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcz8/Y2xvbmVkUnVsZVNldC0xLnVzZVswXSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvdnVlLWxvYWRlci9kaXN0L2luZGV4LmpzPz9ydWxlU2V0WzBdLnVzZVswXSEuL2hvbWVwYWdlU29mdHdhcmVzLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qc1wiOyBleHBvcnQgKiBmcm9tIFwiLSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcz8/Y2xvbmVkUnVsZVNldC0xLnVzZVswXSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvdnVlLWxvYWRlci9kaXN0L2luZGV4LmpzPz9ydWxlU2V0WzBdLnVzZVswXSEuL2hvbWVwYWdlU29mdHdhcmVzLnZ1ZT92dWUmdHlwZT1zY3JpcHQmbGFuZz1qc1wiIiwiZXhwb3J0ICogZnJvbSBcIi0hLi4vLi4vLi4vbm9kZV9tb2R1bGVzL2JhYmVsLWxvYWRlci9saWIvaW5kZXguanM/P2Nsb25lZFJ1bGVTZXQtMS51c2VbMF0hLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3Z1ZS1sb2FkZXIvZGlzdC90ZW1wbGF0ZUxvYWRlci5qcz8/cnVsZVNldFsxXS5ydWxlc1syXSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvdnVlLWxvYWRlci9kaXN0L2luZGV4LmpzPz9ydWxlU2V0WzBdLnVzZVswXSEuL2Zvb3RlckxheW91dC52dWU/dnVlJnR5cGU9dGVtcGxhdGUmaWQ9Y2U4N2MxN2Mmc2NvcGVkPXRydWVcIiIsImV4cG9ydCAqIGZyb20gXCItIS4uLy4uLy4uL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzPz9jbG9uZWRSdWxlU2V0LTEudXNlWzBdIS4uLy4uLy4uL25vZGVfbW9kdWxlcy92dWUtbG9hZGVyL2Rpc3QvdGVtcGxhdGVMb2FkZXIuanM/P3J1bGVTZXRbMV0ucnVsZXNbMl0hLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3Z1ZS1sb2FkZXIvZGlzdC9pbmRleC5qcz8/cnVsZVNldFswXS51c2VbMF0hLi9uYXZiYXIudnVlP3Z1ZSZ0eXBlPXRlbXBsYXRlJmlkPTM2OGI0ZTI2XCIiLCJleHBvcnQgKiBmcm9tIFwiLSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcz8/Y2xvbmVkUnVsZVNldC0xLnVzZVswXSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvdnVlLWxvYWRlci9kaXN0L3RlbXBsYXRlTG9hZGVyLmpzPz9ydWxlU2V0WzFdLnJ1bGVzWzJdIS4uLy4uLy4uL25vZGVfbW9kdWxlcy92dWUtbG9hZGVyL2Rpc3QvaW5kZXguanM/P3J1bGVTZXRbMF0udXNlWzBdIS4vaG9tZXBhZ2UudnVlP3Z1ZSZ0eXBlPXRlbXBsYXRlJmlkPTMxY2Q0NmYwJnNjb3BlZD10cnVlXCIiLCJleHBvcnQgKiBmcm9tIFwiLSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcz8/Y2xvbmVkUnVsZVNldC0xLnVzZVswXSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvdnVlLWxvYWRlci9kaXN0L3RlbXBsYXRlTG9hZGVyLmpzPz9ydWxlU2V0WzFdLnJ1bGVzWzJdIS4uLy4uLy4uL25vZGVfbW9kdWxlcy92dWUtbG9hZGVyL2Rpc3QvaW5kZXguanM/P3J1bGVTZXRbMF0udXNlWzBdIS4vaG9tZXBhZ2VBY3R1cy52dWU/dnVlJnR5cGU9dGVtcGxhdGUmaWQ9NjEyMTM3ZjImc2NvcGVkPXRydWVcIiIsImV4cG9ydCAqIGZyb20gXCItIS4uLy4uLy4uL25vZGVfbW9kdWxlcy9iYWJlbC1sb2FkZXIvbGliL2luZGV4LmpzPz9jbG9uZWRSdWxlU2V0LTEudXNlWzBdIS4uLy4uLy4uL25vZGVfbW9kdWxlcy92dWUtbG9hZGVyL2Rpc3QvdGVtcGxhdGVMb2FkZXIuanM/P3J1bGVTZXRbMV0ucnVsZXNbMl0hLi4vLi4vLi4vbm9kZV9tb2R1bGVzL3Z1ZS1sb2FkZXIvZGlzdC9pbmRleC5qcz8/cnVsZVNldFswXS51c2VbMF0hLi9ob21lcGFnZU1haW4udnVlP3Z1ZSZ0eXBlPXRlbXBsYXRlJmlkPTJlODJmODMyJnNjb3BlZD10cnVlXCIiLCJleHBvcnQgKiBmcm9tIFwiLSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvYmFiZWwtbG9hZGVyL2xpYi9pbmRleC5qcz8/Y2xvbmVkUnVsZVNldC0xLnVzZVswXSEuLi8uLi8uLi9ub2RlX21vZHVsZXMvdnVlLWxvYWRlci9kaXN0L3RlbXBsYXRlTG9hZGVyLmpzPz9ydWxlU2V0WzFdLnJ1bGVzWzJdIS4uLy4uLy4uL25vZGVfbW9kdWxlcy92dWUtbG9hZGVyL2Rpc3QvaW5kZXguanM/P3J1bGVTZXRbMF0udXNlWzBdIS4vaG9tZXBhZ2VTb2Z0d2FyZXMudnVlP3Z1ZSZ0eXBlPXRlbXBsYXRlJmlkPTFhYTIxZGVlJnNjb3BlZD10cnVlXCIiXSwibmFtZXMiOlsiY3JlYXRlQXBwIiwiaG9tZXBhZ2UiLCJtb3VudCJdLCJzb3VyY2VSb290IjoiIn0=