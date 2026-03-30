<script setup>
import librosJson from '@/data/libros.json'
import { computed } from 'vue'

// LECCIÓN 5:
// Recibimos el id desde la ruta dinámica
const props = defineProps({
  id: String
})

// Buscamos el libro que coincida con el id recibido
const libro = computed(() => {
  return librosJson.find(item => item.id == props.id)
})
</script>

<template>
  <section v-if="libro" class="card border-0 shadow-sm p-4 detalle-card">
    <div class="row align-items-center g-4">
      <div class="col-md-4">
        <img :src="libro.image || 'https://covers.openlibrary.org/b/id/2520429-M.jpg'" :alt="libro.title"
          class="img-fluid rounded shadow-sm">
      </div>

      <div class="col-md-8">
        <span class="badge text-bg-light mb-2">{{ libro.category || 'Sin categoría' }}</span>
        <h1 class="mb-3">{{ libro.title }}</h1>
        <p><strong>Autor:</strong> {{ libro.authors[0].name }}</p>
        <p><strong>Precio:</strong> ${{ libro.price }}</p>
        <p><strong>Stock:</strong> {{ libro.stock }}</p>
        <p>
          <strong>Descripción:</strong>
          {{ libro.description || 'Este libro no tiene descripción registrada.' }}
        </p>

        <RouterLink class="btn btn-primary mt-2" :to="{ name: 'Libros' }">
          Volver a la lista
        </RouterLink>
      </div>
    </div>
  </section>

  <div v-else class="alert alert-danger">
    No se encontró el libro solicitado.
  </div>
</template>

<style scoped>
.detalle-card {
  border-radius: 20px;
}
</style>