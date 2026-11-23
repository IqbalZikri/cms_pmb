<?php

namespace App\Http\Controllers;

use App\Models\Brosur;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class BrosurController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $brosur = Brosur::latest()->paginate(10)->withQueryString();
        return Inertia::render('admin/brosur/index', [
            'brosur' => $brosur
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validate = $request->validate([
            'nm_brosur' => 'required',
            'gambar' => 'nullable|mimes:png,jpg,jpeg|max:2048',
            'file' => 'required|mimes:pdf|max:2048',
        ]);

        try {
            if ($request->hasFile('file') && $request->hasFile('gambar')) {
                $validate['gambar'] = $request->file('gambar')->storeAs('brosur', 'public');
                $validate['file'] = $request->file('file')->storeAs('brosur', 'public');
            }

            Brosur::create($validate);

            return back()->with('success', 'Berhasil menambahkan brosur');
        } catch (\Throwable $th) {
            Log::info($th->getMessage());
            return back()->with('error', 'Terjadi Kesalahan');
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Brosur $brosur)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Brosur $brosur)
    {
        //
    }
}
