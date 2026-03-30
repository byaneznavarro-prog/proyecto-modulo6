<template>
  <!--
    VIEW (VISTA)
    Todo lo que el usuario ve en pantalla.
    Aquí mostramos el formulario, el saludo y el contador.
  -->
  <section class="hero card border-0 shadow-sm p-4 p-md-5">
    <h1 class="display-6 fw-bold mb-3">Bienvenidos a Jopy'sBook 📚</h1>
    <p class="lead text-secondary">
      Gestiona tus libros de forma simple e interactiva.
    </p>

    <hr>

    <!--
      VIEW LO QUE EL USUARIO VE+ VIEWMODEL ES LA LÓGICA
      Si no hay usuario logueado, mostramos el formulario.
      v-if depende del model nombreUsuario.
    -->
    <div v-if="!nombreUsuario">
      <label class="form-label fw-semibold">Escribe tu nombre:</label>

      <!--
        VIEWMODEL (LÓGICA)
        v-model conecta el input con el model.
        Lo que el usuario escribe en el input se guarda en nombreInput.
      -->
      <input v-model="nombreInput" type="text" class="form-control mb-2" placeholder="Ingresa tu nombre" />

      <!--
        VIEWMODEL
        @click ejecuta la función guardarNombre.
      -->
      <button class="btn btn-primary w-100" @click="guardarNombre">
        Ingresar
      </button>
    </div>

    <!--
      VIEW 
      Si existe un usuario, mostramos el saludo y el botón de cerrar sesión.
    -->
    <div v-else class="text-center">
      <div class="alert alert-light border">
        Hola, <strong>{{ nombreUsuario }}</strong> 👋
      </div>

      <!--
        VIEWMODEL
        Este botón ejecuta la lógica para cerrar sesión.
      -->
      <button class="btn btn-outline-danger mb-3" @click="cerrarSesion">
        Cerrar sesión
      </button>
    </div>

    <!--
      VIEW + VIEWMODEL
      El contador muestra un dato reactivo y se modifica con eventos click.
    -->
    <div class="d-flex justify-content-center align-items-center gap-2 flex-wrap mt-3">
      <button class="btn btn-outline-primary" @click="contador--">-</button>
      <span class="fw-bold">Contador: {{ contador }}</span>
      <button class="btn btn-primary" @click="contador++">+</button>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

/*
  MODEL (MODELO)
  Aquí se guardan los datos principales de la vista.
  - nombreInput: lo que escribe el usuario en el campo
  - nombreUsuario: el nombre ya confirmado para mostrar en pantalla
  - contador: valor numérico reactivo
*/
const nombreInput = ref('')
const nombreUsuario = ref('')
const contador = ref(0)

/*
  VIEWMODEL (LÓGICA)
  Estas funciones conectan la vista con el modelo.
  Se encargan de guardar, recuperar y eliminar datos.
*/

/*
  Guarda el nombre del usuario:
  1. valida que no esté vacío
  2. lo asigna al modelo nombreUsuario
  3. lo guarda en localStorage
  4. avisa a App.vue para actualizar el navbar
*/
const guardarNombre = () => {
  if (nombreInput.value.trim() !== '') {
    nombreUsuario.value = nombreInput.value.trim()
    localStorage.setItem('usuario', nombreUsuario.value)

    // Avisar a App.vue que el usuario cambió
    window.dispatchEvent(new Event('usuarioActualizado'))
  }
}

/*
  Cierra la sesión del usuario:
  1. limpia nombreUsuario
  2. limpia el input
  3. elimina el dato guardado en localStorage
  4. avisa a App.vue para actualizar el navbar
*/
const cerrarSesion = () => {
  nombreUsuario.value = ''
  nombreInput.value = ''
  localStorage.removeItem('usuario')

  // Avisar a App.vue que el usuario cambió
  window.dispatchEvent(new Event('usuarioActualizado'))
}

/*
  Cuando la vista se carga:
  1. busca si hay un usuario guardado en localStorage
  2. si existe, lo vuelve a mostrar
*/
onMounted(() => {
  const usuarioGuardado = localStorage.getItem('usuario')

  if (usuarioGuardado) {
    nombreUsuario.value = usuarioGuardado
  }
})
</script>

<style scoped>
.hero {
  border-radius: 20px;
  background: #ffffff;
}
</style>