<template>
  <div class="space-y-24 py-24">
    <div class="container px-4 mx-auto space-y-16 pt-12">
      <div class="space-y-8">
        <div class="relative w-full">
          <span
              class="top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-900 opacity-30 font-grandis-bold lowercase text-center w-full hidden md:block lg:text-9xl text-8xl font-bold leading-tight absolute">
          marques</span>

          <h1 class="text-white font-grandis capitalize text-center w-full text-3xl md:text-5xl font-bold leading-tight relative z-10">
            <span class="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-indigo-600 font-grandis-bold">Gigabyte GTX 1660 SUPER Windforce 3Go</span>
          </h1>
        </div>
      </div>

      <div class="w-full grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4">
        <div>
          <div class="rounded-xl p-8 space-y-4 bg-slate-900">
            <img src="@/images/Nvidia-GTX-1660-Super.jpg" alt="" class="rounded-xl w-full">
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
            </div>
          </div>
        </div>
        <div class="md:col-span-3 space-y-4">
          <div class="rounded-xl p-4 md:p-8 space-y-4 bg-slate-900">
            <div class="space-y-4">
              <h2 class="text-white capitalize w-full text-xl md:text-2xl font-bold leading-tight">
                Derniers benchmarks avec une carte graphique Gigabyte GTX 1660 SUPER Windforce 3Go
              </h2>
              <div class="h-0.5 mx-auto w-full bg-slate-700"></div>
            </div>

            <div class="relative space-y-4">
              <div class="overflow-x-auto relative">
                <table class="table-auto w-full text-sm text-left text-gray-400">
                  <thead class="text-xs uppercase text-gray-400 border-b border-gray-800">
                  <tr>
                    <th scope="col" class="py-3">
                      Id
                    </th>
                    <th scope="col" class="py-3">
                      Carte Graphique
                    </th>
                    <th scope="col" class="py-3">
                      Puce
                    </th>
                    <th scope="col" class="py-3">
                      Hash moyen
                    </th>
                  </tr>
                  </thead>
                  <tbody>
                  <tr class="border-b border-gray-700 hover:bg-gray-600">
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>2k54Sld5</p>
                      </router-link>
                    </th>
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>Gigabyte GTX 1660 SUPER Windforce 3Go</p>
                      </router-link>
                    </th>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <h3>GTX 1660</h3>
                      </router-link>
                    </td>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>17MH/s</p>
                      </router-link>
                    </td>
                  </tr>
                  <tr class="border-b border-gray-700 hover:bg-gray-600">
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>2k54Sld5</p>
                      </router-link>
                    </th>
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>Gigabyte GTX 1660 SUPER Windforce 3Go</p>
                      </router-link>
                    </th>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <h3>GTX 1660</h3>
                      </router-link>
                    </td>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>17MH/s</p>
                      </router-link>
                    </td>
                  </tr>
                  <tr class="border-b border-gray-700 hover:bg-gray-600">
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>2k54Sld5</p>
                      </router-link>
                    </th>
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>Gigabyte GTX 1660 SUPER Windforce 3Go</p>
                      </router-link>
                    </th>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <h3>GTX 1660</h3>
                      </router-link>
                    </td>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>17MH/s</p>
                      </router-link>
                    </td>
                  </tr>
                  <tr class="border-b border-gray-700 hover:bg-gray-600">
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>2k54Sld5</p>
                      </router-link>
                    </th>
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>Gigabyte GTX 1660 SUPER Windforce 3Go</p>
                      </router-link>
                    </th>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <h3>GTX 1660</h3>
                      </router-link>
                    </td>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>17MH/s</p>
                      </router-link>
                    </td>
                  </tr>
                  <tr class="border-b border-gray-700 hover:bg-gray-600">
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>2k54Sld5</p>
                      </router-link>
                    </th>
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>Gigabyte GTX 1660 SUPER Windforce 3Go</p>
                      </router-link>
                    </th>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <h3>GTX 1660</h3>
                      </router-link>
                    </td>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>17MH/s</p>
                      </router-link>
                    </td>
                  </tr>
                  <tr class="border-b border-gray-700 hover:bg-gray-600">
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>2k54Sld5</p>
                      </router-link>
                    </th>
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>Gigabyte GTX 1660 SUPER Windforce 3Go</p>
                      </router-link>
                    </th>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <h3>GTX 1660</h3>
                      </router-link>
                    </td>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>17MH/s</p>
                      </router-link>
                    </td>
                  </tr>
                  <tr class="border-b border-gray-700 hover:bg-gray-600">
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>2k54Sld5</p>
                      </router-link>
                    </th>
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>Gigabyte GTX 1660 SUPER Windforce 3Go</p>
                      </router-link>
                    </th>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <h3>GTX 1660</h3>
                      </router-link>
                    </td>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>17MH/s</p>
                      </router-link>
                    </td>
                  </tr>
                  <tr class="border-b border-gray-700 hover:bg-gray-600">
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>2k54Sld5</p>
                      </router-link>
                    </th>
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>Gigabyte GTX 1660 SUPER Windforce 3Go</p>
                      </router-link>
                    </th>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <h3>GTX 1660</h3>
                      </router-link>
                    </td>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>17MH/s</p>
                      </router-link>
                    </td>
                  </tr>
                  <tr class="border-b border-gray-700 hover:bg-gray-600">
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>2k54Sld5</p>
                      </router-link>
                    </th>
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>Gigabyte GTX 1660 SUPER Windforce 3Go</p>
                      </router-link>
                    </th>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <h3>GTX 1660</h3>
                      </router-link>
                    </td>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>17MH/s</p>
                      </router-link>
                    </td>
                  </tr>
                  <tr class="border-b border-gray-700 hover:bg-gray-600">
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>2k54Sld5</p>
                      </router-link>
                    </th>
                    <th scope="row" class="py-4 font-medium text-white whitespace-nowrap">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <p>Gigabyte GTX 1660 SUPER Windforce 3Go</p>
                      </router-link>
                    </th>
                    <td class="py-4">
                      <router-link
                          :to="{name: 'singleBenchmark', params: {id: '2k54Sld5'}}"
                          class="hover:underline"
                      >
                        <h3>GTX 1660</h3>
                      </router-link>
                    </td>
                    <td class="py-4">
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
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: "singleComponent"
}
</script>

<style scoped>

</style>