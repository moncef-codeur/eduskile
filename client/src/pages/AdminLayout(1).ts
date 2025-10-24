<template>
  <div class="flex h-screen bg-gray-100">
    <!-- Sidebar Navigation -->
    <div class="w-64 bg-gray-900 text-white shadow-lg">
      <div class="p-6 border-b border-gray-700">
        <h1 class="text-2xl font-bold">Eduskile Admin</h1>
        <p class="text-sm text-gray-400 mt-1">Tableau de bord</p>
      </div>

      <nav class="mt-6">
        <router-link
          to="/admin/dashboard"
          class="flex items-center px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
          active-class="bg-blue-600 text-white"
        >
          <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9m-9 11l4-4m0 0l4 4m-4-4V5"></path>
          </svg>
          Tableau de bord
        </router-link>

        <!-- Formations -->
        <div class="mt-6">
          <p class="px-6 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Contenu</p>
          
          <router-link
            to="/admin/formations"
            class="flex items-center px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
            active-class="bg-blue-600 text-white"
          >
            <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17s4.5 10.747 10 10.747c5.5 0 10-4.998 10-10.747S17.5 6.253 12 6.253z"></path>
            </svg>
            Formations
          </router-link>

          <router-link
            to="/admin/categories"
            class="flex items-center px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
            active-class="bg-blue-600 text-white"
          >
            <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>
            </svg>
            Catégories
          </router-link>
        </div>

        <!-- Utilisateurs -->
        <div class="mt-6">
          <p class="px-6 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Gestion</p>
          
          <router-link
            to="/admin/users"
            class="flex items-center px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
            active-class="bg-blue-600 text-white"
          >
            <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 12H9m6 0a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            Utilisateurs
          </router-link>

          <router-link
            to="/admin/enrollments"
            class="flex items-center px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
            active-class="bg-blue-600 text-white"
          >
            <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            Inscriptions
          </router-link>
        </div>

        <!-- Settings -->
        <div class="mt-6">
          <p class="px-6 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Autres</p>
          
          <router-link
            to="/admin/settings"
            class="flex items-center px-6 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition"
            active-class="bg-blue-600 text-white"
          >
            <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            Paramètres
          </router-link>
        </div>
      </nav>

      <!-- User Profile at Bottom -->
      <div class="absolute bottom-0 w-64 p-4 border-t border-gray-700">
        <div class="flex items-center">
          <div class="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
            <span class="text-white font-bold">A</span>
          </div>
          <div class="ml-3">
            <p class="text-sm font-semibold">Admin</p>
            <p class="text-xs text-gray-400">Administrateur</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Top Bar -->
      <div class="bg-white shadow">
        <div class="px-6 py-4 flex items-center justify-between">
          <h2 class="text-2xl font-bold text-gray-900">
            <slot name="title">Tableau de bord</slot>
          </h2>
          <div class="flex items-center space-x-4">
            <button class="text-gray-600 hover:text-gray-900">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
              </svg>
            </button>
            <router-link to="/" class="text-gray-600 hover:text-gray-900">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
              </svg>
            </router-link>
          </div>
        </div>
      </div>

      <!-- Page Content -->
      <div class="flex-1 overflow-auto bg-gray-100 p-6">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();
</script>

<style scoped>
/* Styles personnalisés si nécessaire */
</style>

