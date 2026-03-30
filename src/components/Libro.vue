<script setup>
// LECCIÓN 2:
// Recibimos el libro desde el componente padre (LibrosView)
const props = defineProps({
  libroProp: {
    type: Object,
    required: true
  }
})

// LECCIÓN 4:
// Creamos un evento para eliminar el libro
const emit = defineEmits(['delete'])

// Método que envía el id al padre para eliminar
const eliminarLibro = () => {
  emit('delete', props.libroProp.id)
}
</script>

<template>
  <!-- Tarjeta del libro -->
  <div class="card shadow-sm border-0 libro-card h-100">

    <!-- Imagen del libro -->
    <!-- LECCIÓN 2: uso de v-bind -->
    <img :src="libroProp.image || 'https://covers.openlibrary.org/b/id/2520429-M.jpg'" class="card-img-top"
      alt="Portada libro" />

    <div class="card-body">
      <!-- Título -->
      <h5 class="card-title">
        {{ libroProp.title }}
      </h5>

      <!-- Autor -->
      <p class="card-text">
        <strong>Autor:</strong> {{ libroProp.authors[0].name }}
      </p>

      <!-- Categoría -->
      <p class="card-text">
        <strong>Categoría:</strong> {{ libroProp.category }}
      </p>

      <!-- Precio -->
      <p class="card-text">
        <strong>Precio:</strong> ${{ libroProp.price }}
      </p>

      <!-- LECCIÓN 2: v-if -->
      <p v-if="libroProp.stock > 0" class="text-success">
        Stock disponible: {{ libroProp.stock }}
      </p>

      <p v-else class="text-danger">
        Sin stock
      </p>
    </div>

    <div class="card-footer bg-white border-0 d-flex gap-2">

      <!-- LECCIÓN 5: ruta dinámica -->
      <RouterLink :to="{ name: 'DetalleLibro', params: { id: libroProp.id } }" class="btn btn-outline-primary w-100">
        Ver detalle
      </RouterLink>

      <!-- LECCIÓN 4: evento click -->
      <button class="btn btn-outline-danger" @click="eliminarLibro">
        ❌
      </button>

    </div>
  </div>
</template>

<style scoped>
.libro-card {
  border-radius: 15px;
  overflow: hidden;
}

.card-img-top {
  height: 250px;
  object-fit: cover;
}
</style>
