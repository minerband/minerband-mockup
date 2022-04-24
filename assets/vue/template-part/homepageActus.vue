<template>
  <section>
    <div class="container mx-auto flex flex-wrap py-4">
       <span
           class="top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-900 opacity-30 font-grandis-bold lowercase text-center w-full md:text-left hidden md:block lg:text-9xl text-8xl font-bold leading-tight absolute">
          minerband</span>

      <h2 class="text-white font-grandis capitalize text-center w-full text-3xl md:text-5xl font-bold leading-tight relative z-10">
        Les dernières <span
          class="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-indigo-600 font-grandis-bold">actualités</span> crypto !
      </h2>
      <div class="w-full mb-4">
        <div class="h-1 mx-auto gradient w-64 opacity-25 my-0 py-0 rounded-t"></div>
      </div>
      <div class="w-full md:w-1/3 p-6 flex flex-col flex-grow flex-shrink">
        <router-link to="article.html">
          <div class="flex-1 bg-white rounded-t rounded-b-none overflow-hidden shadow">
            <img src="@/images/23c7ff1dfd4e681507472ef2adcc6b1b0a7956252f6a6fa44c852fb04015b2cb.jpg"
                 alt="">
          </div>
          <div class="flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow py-6">
            <div class="flex flex-wrap no-underline hover:no-underline">
              <p class="w-full text-gray-600 text-xs md:text-sm px-6">
                Gagner de la crypto, Bitcoin
              </p>
              <div class="w-full font-bold text-xl text-gray-800 px-6">
                Gagne 10€ en Bitcoin
              </div>
              <p class="text-gray-800 text-base px-6">
                Invite un ami à s'inscrire sur Minerband et vous deux allés recevoir gratuitement 10€ en
                Bitcoin
                quand vous allez acheter votre première carte graphique sur une de nos boutiques partenaires
                !
              </p>
            </div>
          </div>
          <div class="flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow py-6">
            <div class="flex flex-wrap no-underline hover:no-underline">
              <p class="w-full text-gray-600 text-xs md:text-sm px-6">
                Lire la suite de l'article
              </p>
            </div>
          </div>
        </router-link>
      </div>
      <div class="w-full md:w-1/3 p-6 flex flex-col flex-grow flex-shrink">
        <router-link to="article.html">
          <div class="flex-1 bg-white rounded-t rounded-b-none overflow-hidden shadow">
            <img src="@/images/b6b467179fe8c7000f3129a2f8b234afb99dc6d4f9dae2743314a10347ba8dae.jpg"
                 alt="">
          </div>
          <div class="flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow py-6">
            <div class="flex flex-wrap no-underline hover:no-underline">
              <p class="w-full text-gray-600 text-xs md:text-sm px-6">
                News
              </p>
              <div class="w-full font-bold text-xl text-gray-800 px-6">
                PayPal lance sa propre crypto !
              </div>
              <p class="text-gray-800 text-base px-6">
                PayPal permettra désormais à ses utilisateurs au Royaume-Uni d'acheter, de vendre et de
                conserver des cryptos à partir de la semaine prochaine. Le post PayPal lance un service de
                crypto trading au Royaume-Uni est apparu en premier sur The Block.
              </p>
            </div>
          </div>
          <div class="flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow py-6">
            <div class="flex flex-wrap no-underline hover:no-underline">
              <p class="w-full text-gray-600 text-xs md:text-sm px-6">
                Lire la suite de l'article
              </p>
            </div>
          </div>
        </router-link>
      </div>
      <div class="w-full md:w-1/3 p-6 flex flex-col flex-grow flex-shrink">
        <router-link to="article.html">
          <div class="flex-1 bg-white rounded-t rounded-b-none overflow-hidden shadow">
            <img src="@/images/c29ba5eecb065f6537b2507c80d35ebb8f048f114a896d0f3189acfda25600b8.jpg"
                 alt="">
          </div>
          <div class="flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow py-6">
            <div class="flex flex-wrap no-underline hover:no-underline">
              <p class="w-full text-gray-600 text-xs md:text-sm px-6">
                Bitcoin, Ethereum
              </p>
              <div class="w-full font-bold text-xl text-gray-800 px-6">
                Bitcoin et Ethereum poursuivent leur récupération depuis le crash du marché de mai
              </div>
              <p class="text-gray-800 text-base px-6">
                Les principales crypto-monnaies ont terminé la semaine en force, alors que les fondamentaux
                solides pour Bitcoin et Ethereum reviennent.
              </p>
            </div>
          </div>
          <div class="flex-none mt-auto bg-white rounded-b rounded-t-none overflow-hidden shadow py-6">
            <div class="flex flex-wrap no-underline hover:no-underline">
              <p class="w-full text-gray-600 text-xs md:text-sm px-6">
                Lire la suite de l'article
              </p>
            </div>
          </div>
        </router-link>
      </div>
    </div>
    <div class="justify-center flex">
      <router-link to="articles.html"
                   class="bg-minerband text-white mx-auto lg:mx-0 hover:underline font-bold rounded-full my-6 py-4 px-8 shadow-lg focus:outline-none focus:shadow-outline transform transition hover:scale-105 duration-300 ease-in-out">
        Parcourir tous les articles
      </router-link>
    </div>
  </section>
</template>

<script>
export default {
  name: "homepageActus"
}
</script>

<style scoped>

</style>
