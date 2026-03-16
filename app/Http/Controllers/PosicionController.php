<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PosicionController extends Controller
{
    /**
     * Devuelve la última posición por cada pechera (JSON).
     * Observación: en tu dump la tabla 'posiciones' usa columna `create_at`.
     */
    public function latest()
    {
        $rows = DB::select("
            SELECT p.id_pechera, p.latitud, p.longitud, p.create_at AS fecha, pe.codigo
            FROM posiciones p
            JOIN pecheras pe ON pe.id = p.id_pechera
            WHERE p.id IN (
                SELECT MAX(id) FROM posiciones GROUP BY id_pechera
            )
        ");
        return response()->json($rows);
    }
}
