@extends('layouts.app')

@section('sidebar')
    @include('layouts.sidebar.sideadmin')
@endsection

@section('contenido')





<div class="page-heading">
	<div class="page-title">
		<div class="row">
			<div class="col-12 col-md-6 order-md-1 order-last">
				<h3>Seguimiento de mascotas</h3>
				<!-- <p class="text-subtitle text-muted">an open-source JavaScript library for mobile-friendly interactive maps.</p>-->
        @if(auth()->user()->rol ==='admin')
        <a href="{{route('admin.dashboard')}}">
        Volver al dashboard
        </a>
        @endif
			</div>
			<div class="col-12 col-md-6 order-md-2 order-first">
				<nav aria-label="breadcrumb" class="breadcrumb-header float-start float-lg-end">
					<ol class="breadcrumb">
						<li class="breadcrumb-item"><a href="index.html">Dashboard</a></li>
						<li class="breadcrumb-item active" aria-current="page">Mapa control</li>
					</ol>
				</nav>
			</div>
		</div>
	</div>
	<section class="section">
		<div class="row">
			<div class="col-12">
				<div class="card">
					<div class="card-header">
						<h5 class="card-title">Ubicacion actual</h5>
					</div>
					<div class="card-body">
						<div id="map"></div>
<!--SECCION PARA AGREGAR ZONA Y GUARDARLA-->
            <div class="card">
  <div class="card-body">
    <div class="d-flex mb-3">
      <button id="btn-nueva-zona" class="btn btn-primary me-2">Crear nueva zona (clic en el mapa)</button>
      <small class="text-muted align-self-center">Haz clic en el mapa para seleccionar el centro</small>
    </div>

    <div id="map" style="height:72vh"
         data-zonas='@json($zonas)'
         data-mode="admin"></div>
  </div>
</div>


<!---->
					</div>
				</div>
			</div>
		</div>
	</section>
</div>






<!-- Modal Bootstrap para crear zona -->
<div class="modal fade" id="modalCrearZona" tabindex="-1" aria-labelledby="modalCrearZonaLabel" aria-hidden="true">
  <div class="modal-dialog">
    <form id="formCrearZona" class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title" id="modalCrearZonaLabel">Crear nueva zona</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
      </div>
      <div class="modal-body">
        <input type="hidden" id="zona_lat" name="latitud_centro">
        <input type="hidden" id="zona_lng" name="longitud_centro">

        <div class="mb-3">
          <label for="zona_nombre" class="form-label">Nombre de la zona</label>
          <input type="text" class="form-control" id="zona_nombre" name="nombre_zona" required maxlength="45">
        </div>

        <div class="mb-3">
          <label for="zona_radio" class="form-label">Radio (metros)</label>
          <input type="number" class="form-control" id="zona_radio" name="radio" required min="10" value="500">
          <div class="form-text">Introduce el radio en metros (ej: 500).</div>
        </div>

        <div id="previewInfo" class="small text-muted">Haz clic en el mapa para seleccionar el centro de la zona.</div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancelar</button>
        <button type="submit" class="btn btn-primary">Guardar zona</button>
      </div>
    </form>
  </div>
</div>






<style>
	#map {
		height: 500px;
		width: 50%;
	}
</style>

<script>
  var zonas = @json($zonas);
  var mode = 'usuario';
</script>

    

@endsection