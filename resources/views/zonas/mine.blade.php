@extends('layouts.adminmaze')

@section('content')
<div class="page-heading">
  <h3>Mi zona (Adoptante)</h3>
</div>

<div class="card">
  <div class="card-body">
    <div id="map" style="height:72vh"></div>
  </div>
</div>

<script>
  var zonas = @json($zonas);
  var mode = 'usuario';
</script>
@endsection
