<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\ZonaAsignada;

class ZonaAsignadaController extends Controller
{
    /*public function __construct()
    {
        $this->middleware('auth'); // tu app ya usa middleware rol en las rutas
    }*/

    /**
     * Admin: muestra todas las zonas
     */
    public function mostrarZona()
    {
        $zonas = ZonaAsignada::all();
        return view('zonas.index', compact('zonas'));
    }

    /**
     * Adoptante/usuario: muestra su(s) zona(s)
     * Por ahora devuelve todas; luego filtrarás por usuario/mascota si lo deseas.
     */
    public function mine()
    {
        $zonas = ZonaAsignada::all();
        return view('zonas.mine', compact('zonas'));
    }

    /**
     * Guardar zona (si más adelante quieres permitir crear desde UI).
     * Recibe JSON o form-data.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nombre_zona' => 'required|string|max:45',
            'latitud_centro' => 'required|numeric',
            'longitud_centro' => 'required|numeric',
            'radio' => 'required|integer|min:10',
        ]);

        $zona = ZonaAsignada::create($request->only(['nombre_zona','latitud_centro','longitud_centro','radio']));

        return response()->json(['success' => true, 'zona' => $zona]);
    }
}