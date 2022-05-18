<template>
  <div class="space-y-24 py-24">
    <div class="container px-4 mx-auto space-y-16 pt-12">
      <div class="space-y-8">
        <div class="relative w-full">
          <span
              class="top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-900 opacity-30 font-grandis-bold lowercase text-center w-full hidden md:block lg:text-9xl text-8xl font-bold leading-tight absolute">
          comparateur</span>

          <h1 class="text-white font-grandis capitalize text-center w-full text-3xl md:text-5xl font-bold leading-tight relative z-10">
            Comparateur de <span
              class="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-indigo-600 font-grandis-bold">matériel</span>
          </h1>
        </div>
      </div>

      <div>
        <div class="w-full grid grid-cols-2 md:grid-cols-5 gap-4">
          <div class="md:col-span-2">
            <div class="rounded-xl p-4 md:p-8 space-y-4 bg-slate-900">
              <h2 class="text-white capitalize w-full text-xl md:text-2xl font-bold leading-tight">
                GPU1
              </h2>
              <select
                  class="border text-sm focus:outline-none rounded-lg block p-3 bg-gray-700 border-gray-600 placeholder-gray-400 text-white w-full"
                  name="gpu1" id="gpu1">
                <option value="aaa">Gigabyte RTX 3070 Windforce 8Go</option>
                <option value="bbb">Nvidia FE 1660S</option>
                <option value="ccc">Nvidia FE 4070</option>
                <option value="ddd">MSI GTX 970</option>
                <option value="eee">ATI Technologies F400 256Mo</option>
              </select>
              <img src="@/images/Nvidia-GTX-1660-Super.jpg" alt="" class="rounded-xl w-1/2 mx-auto">
              <div class="w-full py-2">
                <div class="h-0.5 mx-auto w-full bg-lime-600"></div>
              </div>
              <div>
                <p><span class="font-bold">Marque: </span>
                  <router-link class="hover:underline" :to="{name: 'singleBrand', params: {slug: 'gigabyte'}}">Gigabyte
                  </router-link>
                </p>
                <p><span class="font-bold">Puce: </span>
                  <router-link class="hover:underline" :to="{name: 'singlePuce', params: {slug: 'gtx-1660'}}">GTX 1660
                  </router-link>
                  (
                  <router-link class="hover:underline" :to="{name: 'singleConstructor', params: {slug: 'nvidia'}}">
                    Nvidia
                  </router-link>
                  )
                </p>
              </div>
            </div>

          </div>
          <div class="hidden md:grid col-span-1 place-content-center">
            <span
                class="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-indigo-600 font-grandis-bold text-7xl">VS</span>
          </div>
          <div class="md:col-span-2">
            <div class="rounded-xl p-4 md:p-8 space-y-4 bg-slate-900">
              <h2 class="text-white capitalize w-full text-xl md:text-2xl font-bold leading-tight">
                GPU2
              </h2>
              <select
                  class="border text-sm focus:outline-none rounded-lg block p-3 bg-gray-700 border-gray-600 placeholder-gray-400 text-white w-full"
                  name="gpu2" id="gpu2">
                <option value="aaa">Gigabyte RTX 3070 Windforce 8Go</option>
                <option value="bbb">Nvidia FE 1660S</option>
                <option value="ccc">Nvidia FE 4070</option>
                <option value="ddd">MSI GTX 970</option>
                <option value="eee">ATI Technologies F400 256Mo</option>
              </select>
              <img src="@/images/Nvidia-GTX-1660-Super.jpg" alt="" class="rounded-xl w-1/2 mx-auto">
              <div class="w-full py-2">
                <div class="h-0.5 mx-auto w-full bg-lime-600"></div>
              </div>
              <div>
                <p><span class="font-bold">Marque: </span>
                  <router-link class="hover:underline" :to="{name: 'singleBrand', params: {slug: 'gigabyte'}}">Gigabyte
                  </router-link>
                </p>
                <p><span class="font-bold">Puce: </span>
                  <router-link class="hover:underline" :to="{name: 'singlePuce', params: {slug: 'gtx-1660'}}">GTX 1660
                  </router-link>
                  (
                  <router-link class="hover:underline" :to="{name: 'singleConstructor', params: {slug: 'nvidia'}}">
                    Nvidia
                  </router-link>
                  )
                </p>
                <p><span class="font-bold">Date de création: </span>17 avril 2021</p>
                <p><span class="font-bold">Fréquence OC/Base: </span>2500MHz/1900MHz</p>
                <p><span class="font-bold">Bande passante: </span>360Go/s</p>
                <p><span class="font-bold">Interface mémoire: </span>192 bit(s)</p>
                <p><span class="font-bold">Consommation: </span>125 W</p>
                <p><span class="font-bold">Hash moyen: </span>50MH/s</p>
                <p><span class="font-bold">Nombre de benchmarks: </span>1.021.360</p>
                <p><span class="font-bold">Prix: </span>250€</p>
              </div>
            </div>
          </div>
        </div>
        <div class="overflow-x-auto relative">
          <table class="table-auto w-full text-sm text-left text-gray-400">
            <thead class="text-xs uppercase text-gray-400 border-b border-gray-800">
            <tr>
              <th scope="col" class="p-3">
                Id
              </th>
              <th scope="col" class="p-3">
                Carte graphique
              </th>
              <th scope="col" class="p-3">
                Marque
              </th>
              <th scope="col" class="p-3">
                Puce
              </th>
              <th scope="col" class="p-3">
                Hash moyen
              </th>
            </tr>
            </thead>
            <tbody>
            <tr
                v-for="(index, n) in benchmarks"
                :key="index"
                class="border-b border-gray-700 hover:bg-slate-900"
            >
              <th scope="row" class="p-4 font-medium text-white whitespace-nowrap">
                <router-link
                    :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                    class="hover:underline"
                >
                  <p>2k54Sld5</p>
                </router-link>
              </th>
              <td class="p-4">
                <router-link
                    :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                    class="hover:underline"
                >
                  <h3>Gigabyte RTX 3070 Windforce 8Go</h3>
                </router-link>
              </td>
              <td class="p-4">
                <router-link
                    :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                    class="hover:underline"
                >
                  <h3>Gigabyte</h3>
                </router-link>
              </td>
              <td class="p-4">
                <router-link
                    :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                    class="hover:underline"
                >
                  <h3>RTX 3070</h3>
                </router-link>
              </td>
              <td class="p-4">
                <router-link
                    :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                    class="hover:underline"
                >
                  <p>17MH/s</p>
                </router-link>
              </td>
            </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "compare"
}
</script>

<style scoped>

</style>