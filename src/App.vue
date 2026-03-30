<template>
  <!--
    LECCIÓN 1:
    Este es el componente principal de la SPA.
    Aquí aplicamos la estructura básica de Vue:
    template + script + style
  -->
  <div class="app">
    <!-- Barra de navegación principal -->
    <nav class="navbar navbar-expand-lg navbar-dark shadow-sm app-navbar">
      <div class="container">
        <!-- Logo o nombre de la aplicación -->
        <RouterLink class="navbar-brand fw-bold" :to="{ name: 'Home' }">
          📚 Jopy'sBook
        </RouterLink>

        <!-- Botón hamburguesa para pantallas pequeñas -->
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menuNav"
          aria-controls="menuNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Menú de navegación -->
        <div class="collapse navbar-collapse" id="menuNav">
          <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li class="nav-item">
              <RouterLink class="nav-link" active-class="active" :to="{ name: 'Home' }">
                Inicio
              </RouterLink>
            </li>

            <li class="nav-item">
              <RouterLink class="nav-link" active-class="active" :to="{ name: 'Libros' }">
                Lista de libros
              </RouterLink>
            </li>

            <!--
              LECCIÓN 1:
              Mostramos el nombre del usuario en toda la app.
            -->
            <li class="nav-item ms-lg-2" v-if="usuario">
              <span class="nav-link user-pill">
                Hola, {{ usuario }} 👋
              </span>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Contenido principal -->
    <main class="container py-4">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

/*
  LECCIÓN 1:
  App.vue funciona como contenedor principal de la aplicación.
  También recupera el usuario guardado para mostrarlo en la barra.
*/

// Variable reactiva para guardar el nombre del usuario
const usuario = ref('')

// Función para actualizar el nombre desde localStorage
const actualizarUsuario = () => {
  usuario.value = localStorage.getItem('usuario') || ''
}

// Cuando carga la app, recuperamos el usuario guardado
onMounted(() => {
  actualizarUsuario()

  // Escucha un evento personalizado para actualizar el navbar
  window.addEventListener('usuarioActualizado', actualizarUsuario)
})

// Limpiamos el evento al salir
onUnmounted(() => {
  window.removeEventListener('usuarioActualizado', actualizarUsuario)
})
</script>

<style scoped>
.app {
  min-height: 100vh;
  background: linear-gradient(180deg, #f7f4ff 0%, #fffafc 100%);
}

.app-navbar {
  background: linear-gradient(90deg, #7c5cff, #a96cf7);
}

.navbar-brand {
  letter-spacing: 0.3px;
}

.nav-link {
  transition: 0.2s ease-in-out;
}

.nav-link:hover {
  opacity: 0.9;
}

.nav-link.active {
  font-weight: bold;
  text-decoration: underline;
}

.user-pill {
  background: rgba(255, 255, 255, 0.18);
  border-radius: 20px;
  padding: 8px 14px !important;
  font-weight: 600;
  white-space: nowrap;
}
</style>