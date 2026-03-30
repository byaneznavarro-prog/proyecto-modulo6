<script setup>
import { ref } from 'vue'
import librosJson from '@/data/libros.json'
import Libro from '@/components/Libro.vue'

// LECCIÓN 2:
// Lista reactiva de libros
const libros = ref([...librosJson])

// LECCIÓN 3:
// Campos del formulario enlazados con v-model
const titulo = ref('')
const autor = ref('')
const categoria = ref('Fantasía')
const descripcion = ref('')
const precio = ref(0)
const stock = ref(0)

// LECCIÓN 4:
// Método para aumentar stock manualmente
const addStock = () => {
  stock.value++
}

// Método para disminuir stock sin bajar de 0
const removeStock = () => {
  if (stock.value > 0) {
    stock.value--
  }
}

// Método para limpiar formulario después de agregar
const limpiarFormulario = () => {
  titulo.value = ''
  autor.value = ''
  categoria.value = 'Fantasía'
  descripcion.value = ''
  precio.value = 0
  stock.value = 0
}

// LECCIÓN 4:
// Agregar libro a la lista con submit del formulario
const handleSubmit = () => {
  const nuevoLibro = {
    id: crypto.randomUUID(),
    title: titulo.value,
    authors: [
      {
        name: autor.value
      }
    ],
    category: categoria.value,
    description: descripcion.value,
    price: Number(precio.value),
    stock: Number(stock.value),
    image: 'https://covers.openlibrary.org/b/id/2520429-M.jpg'
  }

  libros.value.push(nuevoLibro)
  limpiarFormulario()
}

// LECCIÓN 4:
// Eliminar libro por id
const handleDelete = (id) => {
  libros.value = libros.value.filter(libro => libro.id !== id)
}

// LECCIÓN 4:
// Permitir agregar libro con Enter
const agregarConEnter = () => {
  if (titulo.value && autor.value) {
    handleSubmit()
  }
}
</script>

<template>
  <section>
    <div class="card border-0 shadow-sm p-4 mb-4 formulario-card">
      <h2 class="mb-3">Agregar libro</h2>

      <!--
        LECCIÓN 3:
        Formulario reactivo con v-model
      -->
      <form @submit.prevent="handleSubmit">
        <div class="row g-3">
          <div class="col-md-6">
            <label for="titulo" class="form-label">Título</label>
            <input id="titulo" v-model="titulo" @keyup.enter="agregarConEnter" type="text" class="form-control"
              placeholder="Ej: La sombra del viento">
          </div>

          <div class="col-md-6">
            <label for="autor" class="form-label">Autor</label>
            <input id="autor" v-model="autor" @keyup.enter="agregarConEnter" type="text" class="form-control"
              placeholder="Ej: Carlos Ruiz Zafón">
          </div>

          <div class="col-md-6">
            <label for="categoria" class="form-label">Categoría</label>
            <select id="categoria" v-model="categoria" class="form-select">
              <option>Fantasía</option>
              <option>Novela</option>
              <option>Ciencia ficción</option>
              <option>Drama</option>
              <option>Historia</option>
            </select>
          </div>

          <div class="col-md-3">
            <label for="precio" class="form-label">Precio</label>
            <input id="precio" v-model="precio" type="number" min="0" class="form-control">
          </div>

          <div class="col-md-3">
            <label class="form-label">Stock</label>
            <div class="d-flex align-items-center gap-2">
              <button type="button" class="btn btn-outline-secondary" @click="removeStock">
                -
              </button>
              <span class="fw-bold">{{ stock }}</span>
              <!-- LECCIÓN 4: modificador .once -->
              <button type="button" class="btn btn-outline-secondary" @click.once="addStock">
                +
              </button>
            </div>
          </div>

          <div class="col-12">
            <label for="descripcion" class="form-label">Descripción</label>
            <textarea id="descripcion" v-model="descripcion" class="form-control" rows="3"
              placeholder="Escribe una breve descripción del libro"></textarea>
          </div>
        </div>

        <!-- Vista previa en tiempo real -->
        <div class="alert alert-light border mt-4 mb-3">
          <h6 class="fw-bold">Vista previa en tiempo real</h6>
          <p class="mb-1"><strong>Título:</strong> {{ titulo }}</p>
          <p class="mb-1"><strong>Autor:</strong> {{ autor }}</p>
          <p class="mb-1"><strong>Categoría:</strong> {{ categoria }}</p>
          <p class="mb-1"><strong>Descripción:</strong> {{ descripcion }}</p>
          <p class="mb-1"><strong>Precio:</strong> ${{ precio }}</p>
          <p class="mb-0"><strong>Stock:</strong> {{ stock }}</p>
        </div>

        <!-- LECCIÓN 4: modificador .once -->
        <button type="submit" class="btn btn-primary">
          Agregar libro
        </button>
      </form>
    </div>

    <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
      <h2 class="mb-0">Lista de libros</h2>
      <span class="badge rounded-pill text-bg-primary">
        Total: {{ libros.length }}
      </span>
    </div>

    <!--
      LECCIÓN 2: v-show solo se muestra si hay libros disponibles.
    -->
    <p v-show="libros.length > 0" class="fw-semibold mb-2">
      Hay {{ libros.length }} libros disponibles
    </p>

    <!-- LECCIÓN 2: v-if para validar si hay libros -->
    <div v-if="libros.length > 0" class="row g-4">
      <!-- LECCIÓN 2: v-for para recorrer la lista -->
      <div class="col-sm-6 col-lg-4" v-for="libro in libros" :key="libro.id">
        <Libro :libroProp="libro" @delete="handleDelete" />
      </div>
    </div>

    <!-- Mensaje si no hay libros -->
    <div v-else class="alert alert-warning text-center">
      No hay libros disponibles en este momento 📚
    </div>
  </section>
</template>

<style scoped>
.formulario-card {
  border-radius: 20px;
}
</style>