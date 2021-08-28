<!--<template>-->
<!--  <nav class="fixed z-30 w-full transition duration-200" id="nav">-->
<!--    <div class="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">-->
<!--      <div class="relative flex items-center justify-between h-16">-->
<!--        <div class="absolute inset-y-0 left-0 flex items-center md:hidden">-->
<!--          <button type="button"-->
<!--                  class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"-->
<!--                  aria-controls="mobile-menu" aria-expanded="false">-->
<!--            <span class="sr-only">Open main menu</span>-->
<!--            <svg class="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"-->
<!--                 stroke="currentColor" aria-hidden="true">-->
<!--              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"-->
<!--                    d="M4 6h16M4 12h16M4 18h16"/>-->
<!--            </svg>-->

<!--            <svg class="hidden h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"-->
<!--                 stroke="currentColor" aria-hidden="true">-->
<!--              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>-->
<!--            </svg>-->
<!--          </button>-->
<!--        </div>-->
<!--        <div class="flex-1 flex items-center justify-center md:items-stretch md:justify-start">-->
<!--          <div class="flex-shrink-0 flex items-center">-->
<!--            <a href="/">-->
<!--              <img class="block lg:hidden h-8 w-auto"-->
<!--                   src="@/images/minerband_white_wordmark.svg" alt="Workflow">-->
<!--              <img class="hidden lg:block h-8 w-auto"-->
<!--                   src="@/images/minerband_white_wordmark.svg"-->
<!--                   alt="Workflow">-->
<!--            </a>-->
<!--          </div>-->
<!--          <div class="hidden md:block md:ml-6">-->
<!--            <div class="flex space-x-4 text-sm">-->
<!--              <a href="#" class="text-white border-b-2 px-3 py-2 font-medium">Calculatrice</a>-->

<!--              <a href="#"-->
<!--                 class="text-gray-300 transition duration-200 hover:border-b-2 hover:text-white px-3 py-2 font-medium">Comparateur</a>-->

<!--              <a href="#"-->
<!--                 class="text-gray-300 transition duration-200 hover:border-b-2 hover:text-white px-3 py-2 font-medium">Blog</a>-->
<!--            </div>-->
<!--          </div>-->
<!--        </div>-->
<!--        <div-->
<!--            class="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0 space-x-4 hidden md:flex">-->
<!--          <a href="connexion.html" class="rounded-md py-2 px-4 text-white">-->
<!--            Se connecter-->
<!--          </a>-->
<!--          <a href="connexion.html" class="rounded-md bg-white py-2 px-4 text-black">-->
<!--            S'inscrire-->
<!--          </a>-->
<!--        </div>-->
<!--      </div>-->
<!--    </div>-->

<!--    &lt;!&ndash;    <div class="md:hidden" id="mobile-menu">&ndash;&gt;-->
<!--    &lt;!&ndash;        <div class="px-2 pt-4 pb-3 space-y-4 bg-minerband bg-opacity-90 backdrop-filter backdrop-blur-sm rounded-b-md">&ndash;&gt;-->
<!--    &lt;!&ndash;            <div class="flex items-center relative space-x-4 justify-center ">&ndash;&gt;-->
<!--    &lt;!&ndash;                <a href="connexion.html" class="rounded-md bg-white py-2 px-4 text-black">&ndash;&gt;-->
<!--    &lt;!&ndash;                    Se connecter&ndash;&gt;-->
<!--    &lt;!&ndash;                </a>&ndash;&gt;-->
<!--    &lt;!&ndash;                <a href="connexion.html" class="rounded-md bg-white py-2 px-4 text-black">&ndash;&gt;-->
<!--    &lt;!&ndash;                    S'inscrire&ndash;&gt;-->
<!--    &lt;!&ndash;                </a>&ndash;&gt;-->
<!--    &lt;!&ndash;            </div>&ndash;&gt;-->
<!--    &lt;!&ndash;            <div class="w-full py-2">&ndash;&gt;-->
<!--    &lt;!&ndash;                <div class="h-0.5 opacity-25 mx-auto w-64 my-0 py-0 bg-minerband-cyan"></div>&ndash;&gt;-->
<!--    &lt;!&ndash;            </div>&ndash;&gt;-->
<!--    &lt;!&ndash;            <div class="space-y-1">&ndash;&gt;-->
<!--    &lt;!&ndash;                <a href="#" class="text-white block px-3 py-1 text-base font-medium"&ndash;&gt;-->
<!--    &lt;!&ndash;                   aria-current="page"&ndash;&gt;-->
<!--    &lt;!&ndash;                >Calculateur</a>&ndash;&gt;-->

<!--    &lt;!&ndash;                <a href="#"&ndash;&gt;-->
<!--    &lt;!&ndash;                   class="text-gray-300 hover:text-white block px-3 py-1 rounded-md text-base font-medium">Calculatrice</a>&ndash;&gt;-->

<!--    &lt;!&ndash;                <a href="#"&ndash;&gt;-->
<!--    &lt;!&ndash;                   class="text-gray-300 hover:text-white block px-3 py-1 rounded-md text-base font-medium">Blog</a>&ndash;&gt;-->
<!--    &lt;!&ndash;            </div>&ndash;&gt;-->
<!--    &lt;!&ndash;        </div>&ndash;&gt;-->
<!--    &lt;!&ndash;    </div>&ndash;&gt;-->
<!--  </nav>-->

<!--</template>-->
<template>
  <Disclosure as="nav" class="fixed z-30 w-full transition duration-200" id="nav" v-slot="{ open }">
    <div class="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
      <div class="relative flex items-center justify-between h-16">
        <div class="absolute inset-y-0 left-0 flex items-center sm:hidden">
          <!-- Mobile menu button-->
          <DisclosureButton
              class="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
            <span class="sr-only">Open main menu</span>
            <MenuIcon v-if="!open" class="block h-6 w-6" aria-hidden="true"/>
            <XIcon v-else class="block h-6 w-6" aria-hidden="true"/>
          </DisclosureButton>
        </div>
        <div class="flex-1 flex items-center justify-center sm:items-stretch sm:justify-start">
          <div class="flex-shrink-0 flex items-center">
            <img class="block lg:hidden h-8 w-auto" src="https://tailwindui.com/img/logos/workflow-mark-indigo-500.svg"
                 alt="Workflow"/>
            <img class="hidden lg:block h-8 w-auto"
                 src="https://tailwindui.com/img/logos/workflow-logo-indigo-500-mark-white-text.svg" alt="Workflow"/>
          </div>
          <div class="hidden sm:block sm:ml-6">
            <div class="flex space-x-4">
              <a v-for="item in navigation" :key="item.name" :href="item.href"
                 :class="[item.current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white', 'px-3 py-2 rounded-md text-sm font-medium']"
                 :aria-current="item.current ? 'page' : undefined">{{ item.name }}</a>
            </div>
          </div>
        </div>
        <div class="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
          <button type="button"
                  class="bg-gray-800 p-1 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white">
            <span class="sr-only">View notifications</span>
            <BellIcon class="h-6 w-6" aria-hidden="true"/>
          </button>

          <!-- Profile dropdown -->
          <Menu as="div" class="ml-3 relative">
            <div>
              <MenuButton
                  class="bg-gray-800 flex text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white">
                <span class="sr-only">Open user menu</span>
                <img class="h-8 w-8 rounded-full"
                     src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                     alt=""/>
              </MenuButton>
            </div>
            <transition enter-active-class="transition ease-out duration-100"
                        enter-from-class="transform opacity-0 scale-95" enter-to-class="transform opacity-100 scale-100"
                        leave-active-class="transition ease-in duration-75"
                        leave-from-class="transform opacity-100 scale-100"
                        leave-to-class="transform opacity-0 scale-95">
              <MenuItems
                  class="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                <MenuItem v-slot="{ active }">
                  <a href="#" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']">Your
                    Profile</a>
                </MenuItem>
                <MenuItem v-slot="{ active }">
                  <a href="#"
                     :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']">Settings</a>
                </MenuItem>
                <MenuItem v-slot="{ active }">
                  <a href="#" :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']">Sign
                    out</a>
                </MenuItem>
              </MenuItems>
            </transition>
          </Menu>
        </div>
      </div>
    </div>

    <DisclosurePanel class="sm:hidden">
      <div class="px-2 pt-2 pb-3 space-y-1">
        <a v-for="item in navigation" :key="item.name" :href="item.href"
           :class="[item.current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white', 'block px-3 py-2 rounded-md text-base font-medium']"
           :aria-current="item.current ? 'page' : undefined">{{ item.name }}</a>
      </div>
    </DisclosurePanel>
  </Disclosure>
</template>


<script>
import {Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems} from '@headlessui/vue'
import {BellIcon, MenuIcon, XIcon} from '@heroicons/vue/outline'

const navigation = [
  {name: 'Dashboard', href: '#', current: true},
  {name: 'Team', href: '#', current: false},
  {name: 'Projects', href: '#', current: false},
  {name: 'Calendar', href: '#', current: false},
]

export default {
  name: 'navbar',
  components: {
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
    Menu,
    MenuButton,
    MenuItem,
    MenuItems,
    BellIcon,
    MenuIcon,
    XIcon,
  },
  setup() {
    return {
      navigation,
    }
  },
}
//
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
</script>
